/**
 * Checks case files the same way `npm test` does, with readable errors.
 *
 *   npx tsx tools/check-cases.ts                       every file in cases/
 *   npx tsx tools/check-cases.ts cases/ma-pe/foo.md    just these
 */
import fs from "node:fs";
import path from "node:path";
import { parseCase } from "../src/casebound/content/caseFile";
import { BUCKET_PICKS } from "../src/casebound/content/drillTypes";
import { INDUSTRY_MENU } from "../src/casebound/content/formulas";

const ROOMS = INDUSTRY_MENU.map((m) => m.id);
const args = process.argv.slice(2);
const files = args.length
    ? args
    : fs
          .readdirSync("cases", { recursive: true })
          .map(String)
          .filter((f) => f.endsWith(".md") && !f.endsWith("README.md"))
          .map((f) => path.join("cases", f));

const ids = new Map<string, string>();
let bad = 0;
for (const f of files) {
    const problems: string[] = [];
    try {
        const d = parseCase(fs.readFileSync(f, "utf8"), f);
        if (ids.has(d.id)) problems.push(`id "${d.id}" is also used by ${ids.get(d.id)}`);
        ids.set(d.id, f);
        if (d.buckets.filter((b) => b.good).length !== BUCKET_PICKS) problems.push(`Framework needs exactly ${BUCKET_PICKS} checked buckets`);
        if (d.buckets.length <= BUCKET_PICKS) problems.push("Framework needs some decoys");
        for (const b of d.buckets.filter((x) => !x.good)) if (!b.why) problems.push(`decoy "${b.text}" needs an *italic why*`);
        if (!d.industries.length) problems.push("industries is empty");
        for (const i of d.industries) if (!ROOMS.includes(i)) problems.push(`unknown industry "${i}" (use: ${ROOMS.join(", ")})`);
        if (d.facts.length < 2) problems.push("Key facts needs at least 2 bullets");
        if (!d.math.q || !d.math.explain) problems.push("Math needs **Ask:** and **Work:**");
        if (new Set(d.math.options).size !== d.math.options.length) problems.push("Math options repeat");
        if (!d.close.explain) problems.push("Recommendation needs **Why:**");
        const e = d.exhibit;
        if (e) {
            if (!["bar", "line", "table"].includes(e.kind)) problems.push(`exhibit kind "${e.kind}"`);
            for (const s of e.series) {
                if (s.values.length !== e.categories.length) problems.push(`exhibit series "${s.name}" has ${s.values.length} values for ${e.categories.length} categories`);
                if (e.kind !== "table") for (const v of s.values) if (v !== null && typeof v !== "number") problems.push(`exhibit series "${s.name}": bar/line values must be numbers`);
            }
        }
        if (!/\.md$/.test(f) || path.basename(f, ".md") !== d.id.replace(/_/g, "-")) problems.push(`file name should be ${d.id.replace(/_/g, "-")}.md`);
    } catch (err) {
        problems.push((err as Error).message);
    }
    if (problems.length) {
        bad++;
        console.log(`✗ ${f}\n  - ${problems.join("\n  - ")}`);
    }
}
console.log(`${files.length - bad} of ${files.length} case files OK`);
process.exit(bad ? 1 : 0);
