/**
 * Reads a case file (cases/<type>/<id>.md) into a Case Drill.
 *
 * A case file is plain Markdown that reads well on GitHub and doubles as Claude's interviewer guide. See
 * cases/README.md for the format. Only the parts the drill needs are parsed here; the rest (clarifying answers,
 * brainstorm, risks, next steps) stays in the file for live practice and for Claude.
 */
import { DRILL_TYPES, type Drill, type DrillType, type Exhibit } from "./drillTypes";

interface Item {
    text: string;
    checked: boolean;
    /** The italic note at the end of a line: why a decoy is wrong. */
    why?: string;
}

interface Section {
    heading: string;
    lines: string[];
}

export class CaseFileError extends Error {}

function frontMatter(src: string): { meta: Record<string, string>; body: string } {
    const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!m) throw new CaseFileError("missing the --- header block at the top");
    const meta: Record<string, string> = {};
    for (const line of m[1].split(/\r?\n/)) {
        const kv = line.match(/^(\w+):\s*(.*)$/);
        if (kv) meta[kv[1]] = kv[2].trim();
    }
    return { meta, body: m[2] };
}

function sections(body: string): Section[] {
    const out: Section[] = [];
    for (const line of body.split(/\r?\n/)) {
        const h = line.match(/^## (.+)$/);
        if (h) out.push({ heading: h[1].trim(), lines: [] });
        else out.at(-1)?.lines.push(line);
    }
    return out;
}

/** Checklist items (`- [x]` / `- [ ]`), with indented continuation lines joined on. */
function checklist(lines: string[]): Item[] {
    const items: Item[] = [];
    for (const line of lines) {
        const m = line.match(/^- \[( |x)\] (.*)$/);
        if (m) {
            items.push({ text: m[2].trim(), checked: m[1] === "x" });
        } else if (items.length && /^\s{2,}\S/.test(line) && !line.trim().startsWith("-")) {
            items[items.length - 1].text += ` ${line.trim()}`;
        } else if (items.length && line.trim() === "") {
            // A blank line ends continuation but not the list.
        }
    }
    for (const it of items) {
        const why = it.text.match(/^(.*?)\s+\*(.+)\*$/);
        if (why) {
            it.text = why[1].trim();
            it.why = why[2].trim();
        }
    }
    return items;
}

/** Plain bullets (`- text`), with continuation lines joined on. */
function bullets(lines: string[]): string[] {
    const out: string[] = [];
    for (const line of lines) {
        const m = line.match(/^- (?!\[)(.*)$/);
        if (m) out.push(m[1].trim());
        else if (out.length && /^\s{2,}\S/.test(line)) out[out.length - 1] += ` ${line.trim()}`;
    }
    return out;
}

/** Text after a bold label like `**Ask:**`, through the end of its paragraph. */
function labeled(lines: string[], label: string): string | undefined {
    const i = lines.findIndex((l) => l.startsWith(`**${label}:**`));
    if (i < 0) return undefined;
    const parts = [lines[i].slice(label.length + 5).trim()];
    for (let j = i + 1; j < lines.length && lines[j].trim() !== ""; j++) parts.push(lines[j].trim());
    return parts.join(" ");
}

/** The paragraphs of a section, joined (for the prompt). */
function paragraphs(lines: string[]): string {
    return lines
        .join("\n")
        .split(/\n\s*\n/)
        .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
        .filter(Boolean)
        .join("\n\n");
}

function choice(items: Item[], where: string): { options: string[]; answer: number } {
    const answer = items.findIndex((i) => i.checked);
    if (items.length < 2 || answer < 0 || items.filter((i) => i.checked).length !== 1) {
        throw new CaseFileError(`${where}: needs two or more options with exactly one checked [x]`);
    }
    return { options: items.map((i) => i.text), answer };
}

function chart(lines: string[], where: string): Omit<Exhibit, "title" | "q" | "options" | "answer" | "explain"> {
    const start = lines.findIndex((l) => l.trim() === "```chart");
    if (start < 0) throw new CaseFileError(`${where}: missing a \`\`\`chart block`);
    const end = lines.findIndex((l, i) => i > start && l.trim() === "```");
    try {
        return JSON.parse(lines.slice(start + 1, end).join("\n"));
    } catch (e) {
        throw new CaseFileError(`${where}: the chart block isn't valid JSON (${(e as Error).message})`);
    }
}

/** Parses one case file. `path` is only used in error messages. */
export function parseCase(src: string, path = "case"): Drill {
    try {
        const { meta, body } = frontMatter(src);
        const s = sections(body);
        const get = (name: string) => s.find((x) => x.heading.toLowerCase() === name.toLowerCase());
        const need = (name: string) => {
            const x = get(name);
            if (!x) throw new CaseFileError(`missing the "## ${name}" section`);
            return x;
        };

        const src_ = meta.source?.match(/^(.*),\s*page\s+(\d+)$/);
        if (!src_) throw new CaseFileError('source must look like "Darden 2022-23, page 61"');
        const type = meta.type as DrillType;
        if (!DRILL_TYPES.includes(type)) throw new CaseFileError(`type "${meta.type}" must be one of: ${DRILL_TYPES.join(", ")}`);
        const industries = (meta.industries ?? "").replace(/^\[|\]$/g, "").split(",").map((x) => x.trim()).filter(Boolean);

        const buckets = checklist(need("Framework").lines).map((i) => ({ text: i.text, good: i.checked, ...(i.why ? { why: i.why } : {}) }));

        // The drill uses the first exhibit that asks a multiple-choice question.
        let exhibit: Exhibit | undefined;
        for (const x of s.filter((x) => /^Exhibit\b/.test(x.heading))) {
            const items = checklist(x.lines);
            if (!items.length) continue;
            const q = labeled(x.lines, "Ask");
            if (!q) throw new CaseFileError(`${x.heading}: missing **Ask:**`);
            exhibit = {
                title: x.heading.replace(/^Exhibit\s*\d*:\s*/, ""),
                ...chart(x.lines, x.heading),
                q,
                ...choice(items, x.heading),
                explain: labeled(x.lines, "Why") ?? "",
            };
            break;
        }

        const math = need("Math");
        const rec = need("Recommendation");
        // Optional: what the interviewer says if asked. Bold labels like **Goal:** become plain "Goal:".
        const clarify = bullets(get("Clarifying answers")?.lines ?? []).map((b) => b.replace(/\*\*/g, ""));
        const drill: Drill = {
            id: meta.id,
            title: meta.title,
            book: src_[1].trim(),
            page: Number(src_[2]),
            type,
            industries,
            prompt: paragraphs(need("Prompt").lines),
            ...(clarify.length ? { clarify } : {}),
            buckets,
            facts: bullets(need("Key facts").lines),
            ...(exhibit ? { exhibit } : {}),
            math: { q: labeled(math.lines, "Ask") ?? "", ...choice(checklist(math.lines), "Math"), explain: labeled(math.lines, "Work") ?? "" },
            close: { ...choice(checklist(rec.lines), "Recommendation"), explain: labeled(rec.lines, "Why") ?? "" },
            guide: src,
        };
        if (!drill.id || !drill.title) throw new CaseFileError("the header needs id and title");
        return drill;
    } catch (e) {
        throw new CaseFileError(`${path}: ${(e as Error).message}`);
    }
}
