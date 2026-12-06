/**
 * Writes docs/dialogue-script.md: everything every character says, world by world, pulled straight from the game's
 * content and scene code so it always matches what plays.
 *
 *   npm run dialogue
 *
 * Rerun it after changing any dialogue. Options marked ✓ are the best answer, ~ are partial credit.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CASES } from "../src/casebound/content/cases";
import { INDUSTRY_MENU, QUESTIONS } from "../src/casebound/content/formulas";
import { BLANK_PROMPTS, GUIDED_DOOR, MYSTERIES, OPEN_DOOR, QUIZ, SCAFFOLDS } from "../src/casebound/content/minigames";
import { DISTRICTS, PLACES } from "../src/casebound/content/places";
import { WORLDS } from "../src/casebound/content/worlds";
import { caseboundSpeakerDefs } from "../src/casebound/speakerDefs";
import type { CaseData, Choice, L } from "../src/casebound/types";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const NAMES = caseboundSpeakerDefs();
const out: string[] = [];
const w = (s = "") => out.push(s);

const who = (id: string) => (id === "narrator" ? "*(narration)*" : `**${NAMES[id]?.name || id}**`);
const clean = (t: string) => t.replace(/\*/g, "").replace(/\n/g, " / ");
const lines = (ls: readonly L[] | undefined, indent = "") => ls?.forEach(([s, t]) => w(`${indent}${who(s)}: ${clean(t)}`));
const mark = (c: Choice) => (c.ok ? "✓ " : c.partial ? "~ " : "");

function choices(title: string, options: Choice[]) {
    w(`*${title}*`);
    w();
    for (const o of options) {
        w(`- ${mark(o)}${clean(o.text)}`);
        lines(o.reply, "  - ");
    }
    w();
}

function caseScript(c: CaseData) {
    w(`**Case brief (${c.brief.company}):** ${clean(c.brief.text)}`);
    w();
    w(`*Case type: ${c.caseType}*`);
    w();
    w("#### The prompt");
    w();
    lines(c.tutorial?.objective);
    lines(c.prompt);
    w();
    w("#### Objective");
    w();
    for (const row of c.objective) choices(row.label, row.options);
    lines(c.restate);
    w();
    w("#### Question Lanterns");
    w();
    lines(c.tutorial?.lanterns);
    for (const l of c.lanterns) {
        w(`- ${l.useful ? "✓ " : ""}${clean(l.q)}`);
        lines(l.reply, "  - ");
    }
    w();
    w(`#### Board: ${c.board.title}`);
    w();
    lines(c.tutorial?.board);
    w(`*${clean(c.board.instruction)} (pick ${c.board.min} to ${c.board.max})*`);
    w();
    for (const b of c.board.buckets) {
        w(`- ${b.critical ? "✓ " : ""}${clean(b.text)}`);
        lines(b.coach, "  - ");
    }
    w();
    w("#### Plant your flag");
    w();
    lines(c.tutorial?.flag);
    choices(c.start.question, c.start.options);
    choices(c.hypothesis.question, c.hypothesis.options);
    w("#### Drive the case");
    w();
    lines(c.tutorial?.drive);
    w(`*Data card:* ${clean(c.data.card)}`);
    w();
    choices("So what?", c.data.options);
    choices(`Math: ${clean(c.math.q)}`, c.math.options);
    w("#### Close");
    w();
    lines(c.tutorial?.close);
    choices("Your recommendation", c.close.options);
    lines(c.close.after);
    w();
    w("#### The Partner's debrief");
    w();
    lines(c.partner);
    w();
    w("#### Hints");
    w();
    c.hints.forEach((h, i) => w(`${i + 1}. ${clean(h)}`));
    w();
}

function placeScript(id: string) {
    const p = PLACES[id];
    for (const prop of p.props) {
        w(`*Click ${prop.name}:*`);
        w();
        prop.lines.forEach((t) => w(`- ${t.startsWith("*") ? "*(narration)*" : who(`prop:${prop.id}`)}: ${clean(t)}`));
        w();
    }
    if (p.card) w(`*Framework Card hidden here:* "${p.card.text}"\n`);
    if (p.doneLines) {
        w("*After the case is solved, clicking the host:*");
        w();
        lines(p.doneLines);
        w();
    }
}

/** Lines written straight into scene code: ["speaker", "text"] pairs, grouped by the function they sit in. */
function inlineLines(file: string): Map<string, L[]> {
    const src = readFileSync(join(ROOT, file), "utf8");
    const groups = new Map<string, L[]>();
    const fn = /(?:async\s+function\s+|private\s+async\s+|async\s+)(\w+)\s*\(/g;
    const starts: { at: number; name: string }[] = [];
    for (const m of src.matchAll(fn)) starts.push({ at: m.index ?? 0, name: m[1] });
    const pair = /\[\s*"([a-z_:]+)",\s*(["`])((?:\\.|(?!\2)[^\\])*)\2\s*\]/g;
    for (const m of src.matchAll(pair)) {
        if (!NAMES[m[1]] && m[1] !== "narrator") continue;
        const at = m.index ?? 0;
        const owner = [...starts].reverse().find((s) => s.at < at)?.name ?? "other";
        const text = m[3].replace(/\$\{[^}]+\}/g, "…");
        if (!groups.has(owner)) groups.set(owner, []);
        groups.get(owner)!.push([m[1], text]);
    }
    return groups;
}

const placeLines = inlineLines("src/casebound/scenes/PlaceScene.ts");
const finaleLines = inlineLines("src/casebound/scenes/finale.ts");

w("# Casebound: dialogue script");
w();
w("Everything every character says, world by world. Generated from the game's code by `npm run dialogue`, so it matches what plays; rerun it after editing dialogue. In choices, ✓ is the best answer and ~ is partial credit. Indented lines are the reply to that choice. … stands for a number the game fills in.");
w();
w("Where it lives in the code: cases in `src/casebound/content/cases.ts`; rooms, props and hidden cards in `content/places.ts`; minigames and the finale's doors in `content/minigames.ts`; Industry Practice questions in `content/formulas.ts`; each industry world (its story, places, cases and finale) in `content/worlds/<industry>.ts`; scene lines in `scenes/PlaceScene.ts` and `scenes/finale.ts`.");
w();

w("## 1. Opening: the office and the Undercase");
w();
for (const name of ["officeIntro", "landing"]) lines(placeLines.get(name));
w();
placeScript("office");

w("## 2. The Lobby: The Vending Oracle (tutorial)");
w();
lines(placeLines.get("onEnter")?.slice(0, 3));
w();
placeScript("lobby");
caseScript(CASES.lobby);
lines(placeLines.get("talkToHost"));
w();

DISTRICTS.forEach((d, i) => {
    const c = CASES[PLACES[d].caseId!];
    w(`## ${i + 3}. ${PLACES[d].title} (${c.caseType})`);
    w();
    w(`*Host: ${NAMES[c.host]?.name ?? c.host}*`);
    w();
    placeScript(d);
    caseScript(c);
});

let n = DISTRICTS.length + 3;

// Industry worlds: one per Industry menu island, in story order.
for (const world of Object.values(WORLDS)) {
    w(`## ${n++}. ${world.name}: the ${INDUSTRY_MENU.find((i) => i.id === world.industry)?.name ?? world.industry} world`);
    w();
    w(`*${world.tagline}*`);
    w();
    w(`### ${PLACES[world.hq]?.title ?? world.hq} (the world's HQ)`);
    w();
    lines(world.intro);
    w();
    for (const id of world.places) {
        const p = PLACES[id];
        const c = CASES[p.caseId!];
        w(`### ${p.title} (${c.caseType})`);
        w();
        w(`*Host: ${NAMES[c.host]?.name ?? c.host}*`);
        w();
        w("*What this place teaches:*");
        w();
        lines(world.lessons[id]);
        w();
        placeScript(id);
        caseScript(c);
    }
    w("*Every case solved:*");
    w();
    lines(world.ready);
    w();
    const f = world.finale;
    w(`### Finale: ${f.title}`);
    w();
    lines(f.intro);
    w();
    f.steps.forEach((step, i) => {
        lines(step.ask);
        w();
        choices(`Pitch ${i + 1} of ${f.steps.length} (${PLACES[world.places.find((id) => PLACES[id].caseId === step.caseId) ?? ""]?.title ?? step.caseId})`, step.options);
    });
    choices(f.wrap.question, f.wrap.options);
    lines(f.outro);
    w();
}

w(`## ${n++}. Finale: the Two Doors, the rooftop and the Blank Page`);
w();
const FINALE_PARTS: Record<string, string> = {
    runDoors: "Arriving at the Two Doors",
    doorsMenu: "Clicking a door before it's open",
    caseQuiz: "Case Quiz (the doors' game show)",
    finale: "The finale case",
    runRooftop: "The rooftop: the Blank Page",
    runEnding: "Back at the office: the ending",
    rankScreen: "Your rank",
    untilRight: "Retrying a step",
};
for (const [fnName, ls] of finaleLines) {
    w(`### ${FINALE_PARTS[fnName] ?? fnName}`);
    w();
    lines(ls);
    w();
}
w("### The Guided Door");
w();
lines(GUIDED_DOOR.intro);
w();
for (const s of GUIDED_DOOR.steps) choices(`${s.label}: ${clean(s.q)}`, s.options);
w("### The Open Door");
w();
lines(OPEN_DOOR.prompt);
w();
choices(clean(OPEN_DOOR.ask.q), OPEN_DOOR.ask.options);
w(`*Data:* ${clean(OPEN_DOOR.data)}`);
w();
choices("So what?", OPEN_DOOR.sowhat.options);
lines(OPEN_DOOR.close);
w();
w("### The Blank Page's prompts");
w();
for (const b of BLANK_PROMPTS) {
    w(`- **${clean(b.prompt)}** (suggested scaffold: ${SCAFFOLDS[b.scaffold]})`);
    b.buckets.forEach((k) => w(`  - ${k.good ? "✓ " : ""}${clean(k.text)}`));
}
w();

w(`## ${n++}. Minigames`);
w();
w("### Case Quiz");
w();
for (const q of QUIZ) {
    w(`- *${q.category}:* ${clean(q.q)}`);
    q.options.forEach((o, i) => w(`  - ${i === q.answer ? "✓ " : ""}${clean(o)}`));
    w(`  - *Why:* ${clean(q.explain)}`);
}
w();
w("### Driver Detective");
w();
lines(placeLines.get("detective"));
w();
for (const m of MYSTERIES) {
    w(`- **${m.title}** (culprit: ${m.culprit})`);
    m.clues.forEach((c, i) => w(`  - Clue ${i + 1}${i === m.proof ? " (the proof)" : ""}: ${clean(c)}`));
}
w();

w(`## ${n++}. Industry Practice (Quick Math)`);
w();
w("*Gus, on entering a room for the first time:*");
w();
lines(placeLines.get("onEnter")?.filter(([, t]) => t.includes("Quick Math")));
w();
w("*The host, before and after each round:*");
w();
lines(placeLines.get("quickMath"));
w();
for (const ind of INDUSTRY_MENU) {
    const host = PLACES[ind.id]?.host?.speaker;
    w(`### ${ind.name}${host ? ` (host: ${NAMES[host]?.name})` : " (room not built yet)"}`);
    w();
    for (const q of QUESTIONS[ind.id] ?? []) {
        w(`- **${q.formula}:** ${clean(q.q)}`);
        q.options.forEach((o, i) => w(`  - ${i === q.answer ? "✓ " : ""}${o}`));
        w(`  - *Worked math:* ${clean(q.explain)}`);
    }
    w();
}

writeFileSync(join(ROOT, "docs/dialogue-script.md"), out.join("\n"));
console.log(`docs/dialogue-script.md: ${out.length} lines`);
