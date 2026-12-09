/// <reference types="node" />
/**
 * Content checks. The game is mostly data, and a typo in the data usually doesn't crash anything:
 * it just leaves a player stuck in a choice they can never get right, or talking to a missing sprite.
 * These tests catch that class of mistake before it ships.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { IMAGES } from "./assets";
import { CASES } from "./content/cases";
import { BLANK_PROMPTS, GAUGE_REPLAY, GUIDED_DOOR, MYSTERIES, OPEN_DOOR, QUIZ, SCAFFOLDS } from "./content/minigames";
import { ALL_DISTRICTS, DISTRICTS, PLACES } from "./content/places";
import { INDUSTRY_MENU, INDUSTRY_ROOMS, QUESTIONS, ROUND } from "./content/formulas";
import { PICK, PLAYERS } from "./content/players";
import { BUCKET_PICKS, DRILLS, DRILL_TYPES, pickDrill } from "./content/drills";
import { parseCase } from "./content/caseFile";
import { shuffledOrder } from "./rng";
import { WORLDS, type WorldDef } from "./content/worlds";
import { caseboundSpeakerDefs } from "./speakerDefs";
import type { Choice, L } from "./types";

/** Vitest runs from the repo root. */
const ROOT = process.cwd();
const SPEAKERS = new Set(Object.keys(caseboundSpeakerDefs()));

/** Keys whose values are lists of dialogue lines. */
const LINE_KEYS = new Set(["prompt", "restate", "reply", "coach", "after", "partner", "intro", "close", "doneLines"]);

/** Every dialogue line anywhere inside a content value, with a path for the error message. */
function linesIn(value: unknown, path: string, out: { path: string; line: L }[] = []): { path: string; line: L }[] {
    if (Array.isArray(value)) {
        value.forEach((v, i) => linesIn(v, `${path}[${i}]`, out));
    } else if (value && typeof value === "object") {
        for (const [k, v] of Object.entries(value)) {
            const p = `${path}.${k}`;
            if ((LINE_KEYS.has(k) || path.endsWith(".tutorial")) && Array.isArray(v) && v.every((x) => Array.isArray(x))) {
                (v as unknown as L[]).forEach((line, i) => out.push({ path: `${p}[${i}]`, line }));
                v.forEach((x, i) => linesIn(x, `${p}[${i}]`, out));
            } else {
                linesIn(v, p, out);
            }
        }
    }
    return out;
}

/** A choice list the game loops on until the player picks a right answer. */
function expectAnswerable(options: Choice[], where: string, allowPartial = true): void {
    const right = options.filter((o) => o.ok || (allowPartial && o.partial));
    expect(right.length, `${where}: no right answer, so the player could never finish it`).toBeGreaterThan(0);
    const best = options.filter((o) => o.ok);
    expect(best.length, `${where}: every option is fully right, so the choice teaches nothing`).toBeLessThan(options.length);
    for (const o of options) expect(o.text.trim().length, `${where}: empty option text`).toBeGreaterThan(0);
}

describe("art", () => {
    it("every image the game loads exists in public/", () => {
        const missing = Object.entries(IMAGES).filter(([, url]) => !existsSync(join(ROOT, "public", url)));
        expect(missing, `missing files: ${missing.map(([k, u]) => `${k} -> public/${u}`).join(", ")}`).toEqual([]);
    });

    it("every texture key a place uses is loaded", () => {
        const bad: string[] = [];
        for (const p of Object.values(PLACES)) {
            if (!IMAGES[p.bg]) bad.push(`${p.id}.bg ${p.bg}`);
            if (p.host && !IMAGES[p.host.key]) bad.push(`${p.id}.host ${p.host.key}`);
            for (const prop of p.props) if (!IMAGES[prop.key]) bad.push(`${p.id}.${prop.id} ${prop.key}`);
        }
        expect(bad).toEqual([]);
    });

    it("every quoted texture key in the game code is loaded", () => {
        const dir = join(ROOT, "src", "casebound");
        const files = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f: string) => f.endsWith(".ts") && !f.endsWith(".test.ts"));
        const bad: string[] = [];
        for (const f of files) {
            const src = readFileSync(join(dir, f), "utf8");
            for (const m of src.matchAll(/["'`]((?:room|char|prop|talk|ui|blank)_[a-z0-9_]+)["'`]/g)) {
                if (!IMAGES[m[1]]) bad.push(`${f}: ${m[1]}`);
            }
        }
        expect(bad).toEqual([]);
    });
});

describe("speakers", () => {
    it("every talking character's mouth pictures are loaded", () => {
        const bad: string[] = [];
        for (const [id, def] of Object.entries(caseboundSpeakerDefs())) {
            for (const [mouth, key] of Object.entries(def.mouths ?? {})) if (!IMAGES[key as string]) bad.push(`${id}.${mouth}: ${key}`);
        }
        expect(bad).toEqual([]);
    });
});

describe("dialogue", () => {
    it("every line has a registered speaker and some text", () => {
        const all = [
            ...linesIn(CASES, "CASES"),
            ...linesIn(PLACES, "PLACES"),
            ...linesIn({ GUIDED_DOOR, OPEN_DOOR }, "minigames"),
        ];
        expect(all.length).toBeGreaterThan(200);
        const bad = all.filter(({ line }) => !SPEAKERS.has(line[0]) || !line[1]?.trim()).map(({ path, line }) => `${path}: ${JSON.stringify(line)}`);
        expect(bad).toEqual([]);
    });

    it("every speaker written inline in the scene code is registered", () => {
        const dir = join(ROOT, "src", "casebound", "scenes");
        const bad: string[] = [];
        for (const f of readdirSync(dir).filter((x: string) => x.endsWith(".ts"))) {
            const src = readFileSync(join(dir, f), "utf8");
            // A dialogue tuple: ["speaker", "a line with at least one space"].
            for (const m of src.matchAll(/\[\s*"([a-z_]+)",\s*["`][^"`\n]* [^"`\n]*["`]\s*\]/g)) if (!SPEAKERS.has(m[1])) bad.push(`${f}: ${m[1]}`);
        }
        expect(bad).toEqual([]);
    });
});

const SMALL = new Set("a an the of to for in on at and or its it is be by with that this as from their our your his her them they we you i into than then so do does".split(" "));
/** Words that carry meaning, lowercased, in order. */
const briefWords = (t: string) =>
    t
        .toLowerCase()
        .replace(/[^a-z0-9$%. ]/g, " ")
        .split(/\s+/)
        .map((w) => w.replace(/\.$/, ""))
        .filter((w) => w && !SMALL.has(w));
/** The longest run of `tile` words that appears, in the same order, in `text`. */
function longestRun(tile: string[], text: string[]): string[] {
    let best: string[] = [];
    for (let i = 0; i < tile.length; i++)
        for (let j = 0; j < text.length; j++) {
            let k = 0;
            while (i + k < tile.length && tile[i + k] === text[j + k]) k++;
            if (k > best.length) best = tile.slice(i, i + k);
        }
    return best;
}

describe("cases", () => {
    it("ids match their keys", () => {
        for (const [k, c] of Object.entries(CASES)) expect(c.id, k).toBe(k);
    });

    for (const c of Object.values(CASES)) {
        describe(c.id, () => {
            it("host is a registered speaker", () => expect(SPEAKERS.has(c.host), c.host).toBe(true));

            it("opens with a case brief that names the client", () => {
                expect(c.brief.company.trim().length).toBeGreaterThan(0);
                expect(c.brief.text.toLowerCase(), "the brief should name the company").toContain(c.brief.company.toLowerCase());
            });

            it("every number in the right objective tiles was given to the player first", () => {
                // You can't be expected to pick "10x EBITDA" if nobody said 10x. Numbers must appear in the case brief or prompt,
                // or in what an earlier right tile revealed (Helga's target, for example).
                let known = `${c.brief.text} ${c.prompt.map((l) => l[1]).join(" ")}`;
                for (const row of c.objective) {
                    for (const o of row.options.filter((x) => x.ok)) {
                        for (const n of o.text.match(/\$?\d+(?:\.\d+)?[xMB%]?/g) ?? []) {
                            expect(known.includes(n), `${row.label}: "${o.text}" uses ${n}, which the player was never told`).toBe(true);
                        }
                        known += ` ${(o.reply ?? []).map((l) => l[1]).join(" ")}`;
                    }
                }
            });

            it("the brief doesn't give away the right objective tiles", () => {
                // Run of the tile's words, in order, inside the brief and opening lines. Small words don't count, so
                // "whether to buy the pipe at that price" in the brief gives away "buy the Sandy Pipe at that price".
                const said = briefWords(`${c.brief.text} ${c.prompt.map((l) => l[1]).join(" ")}`);
                const echoed = c.objective.flatMap((row) =>
                    row.options
                        .filter((x) => x.ok)
                        .map((o) => ({ row: row.label, tile: o.text, run: longestRun(briefWords(o.text), said) }))
                        .filter((e) => e.run.length >= 3)
                        .map((e) => `${e.row} tile "${e.tile}" is in the brief as "${e.run.join(" ")}"`),
                );
                expect(echoed).toEqual([]);
            });

            it("every objective row is answerable", () => {
                expect(c.objective.length).toBeGreaterThan(0);
                c.objective.forEach((row, i) => expectAnswerable(row.options, `objective[${i}] ${row.label}`));
            });

            it("has enough lanterns to spend and enough useful ones to earn full Judgment", () => {
                expect(c.lanterns.length).toBeGreaterThanOrEqual(3);
                expect(c.lanterns.filter((l) => l.useful).length).toBeGreaterThanOrEqual(2);
            });

            it("board can be completed exactly, and has decoys", () => {
                const critical = c.board.buckets.filter((b) => b.critical).length;
                expect(c.board.min).toBeLessThanOrEqual(c.board.max);
                expect(critical, "critical buckets must fit between min and max picks").toBeGreaterThanOrEqual(c.board.min);
                expect(critical).toBeLessThanOrEqual(c.board.max);
                expect(c.board.buckets.length, "no decoys").toBeGreaterThan(critical);
            });

            it("flag, data, math and close are answerable", () => {
                expectAnswerable(c.start.options, "start");
                expectAnswerable(c.hypothesis.options, "hypothesis");
                expectAnswerable(c.data.options, "data");
                expectAnswerable(c.math.options, "math");
                expectAnswerable(c.close.options, "close");
            });

            it("has three hint levels", () => {
                expect(c.hints).toHaveLength(3);
                for (const h of c.hints) expect(h.trim().length).toBeGreaterThan(0);
            });
        });
    }
});

describe("places", () => {
    it("ids match their keys", () => {
        for (const [k, p] of Object.entries(PLACES)) expect(p.id, k).toBe(k);
    });

    it("every district has a host, a case, a card and an Exhibit A spot", () => {
        for (const d of DISTRICTS) {
            const p = PLACES[d];
            expect(p, d).toBeDefined();
            expect(p.host, `${d} host`).toBeDefined();
            expect(SPEAKERS.has(p.host!.speaker), `${d} host speaker ${p.host!.speaker}`).toBe(true);
            expect(p.caseId && CASES[p.caseId], `${d} case ${p.caseId}`).toBeTruthy();
            expect(p.card, `${d} card`).toBeDefined();
            expect(p.exhibit, `${d} exhibit`).toBeDefined();
        }
    });

    it("a data prop that opens Driver Detective is a real prop in that place", () => {
        for (const p of Object.values(PLACES)) {
            if (p.exhibitProp) expect(p.props.some((x) => x.id === p.exhibitProp), `${p.id}.exhibitProp ${p.exhibitProp}`).toBe(true);
        }
    });

    it("nine Framework Cards in all (the album holds nine)", () => {
        expect(Object.values(PLACES).filter((p) => p.card).length).toBe(9);
    });

    it("everything sits on the 1280x720 screen", () => {
        const off: string[] = [];
        const check = (where: string, x: number, y: number) => {
            if (x < 0 || x > 1280 || y < 0 || y > 720) off.push(`${where} (${x}, ${y})`);
        };
        for (const p of Object.values(PLACES)) {
            check(`${p.id}.wren`, p.wrenX, 700);
            if (p.gusX !== undefined) check(`${p.id}.gus`, p.gusX, 700);
            if (p.host) check(`${p.id}.host`, p.host.x, p.host.y ?? 700);
            for (const prop of p.props) check(`${p.id}.${prop.id}`, prop.x, prop.y);
            if (p.card) {
                check(`${p.id}.card.a`, p.card.a.x, p.card.a.y);
                check(`${p.id}.card.b`, p.card.b.x, p.card.b.y);
            }
            if (p.exhibit) check(`${p.id}.exhibit`, p.exhibit.x, p.exhibit.y);
        }
        expect(off).toEqual([]);
    });

    it("every prop has at least one line", () => {
        for (const p of Object.values(PLACES)) for (const prop of p.props) expect(prop.lines.length, `${p.id}.${prop.id}`).toBeGreaterThan(0);
    });
});

describe("minigames", () => {
    it("Case Quiz has enough questions for a round, each with a valid answer", () => {
        expect(QUIZ.length).toBeGreaterThanOrEqual(4);
        expect(new Set(QUIZ.map((q) => q.id)).size).toBe(QUIZ.length);
        for (const q of QUIZ) {
            expect(q.answer, q.id).toBeGreaterThanOrEqual(0);
            expect(q.answer, q.id).toBeLessThan(q.options.length);
        }
    });

    it("Driver Detective proofs point at a real clue", () => {
        for (const m of MYSTERIES) expect(m.clues[m.proof], m.title).toBeDefined();
    });

    it("both finale doors are answerable (they need a fully right answer, not a partial)", () => {
        GUIDED_DOOR.steps.forEach((s) => expectAnswerable(s.options, `guided ${s.label}`, false));
        expectAnswerable(OPEN_DOOR.ask.options, "open ask", false);
        expectAnswerable(OPEN_DOOR.sowhat.options, "open so-what", false);
    });

    it("every Blank Page prompt has a valid scaffold and at least three good buckets", () => {
        for (const b of BLANK_PROMPTS) {
            expect(SCAFFOLDS[b.scaffold], b.prompt).toBeDefined();
            expect(b.buckets.filter((x) => x.good).length, b.prompt).toBeGreaterThanOrEqual(3);
        }
    });

    it("the rank screen's replay suggestions point at real districts", () => {
        for (const [gauge, id] of Object.entries(GAUGE_REPLAY)) expect(PLACES[id], `${gauge} -> ${id}`).toBeDefined();
    });
});

describe("difficulty", () => {
    /** Every one-right-answer choice except the math steps, where answers are short numbers. */
    function choiceLists(): { where: string; options: Choice[] }[] {
        const out: { where: string; options: Choice[] }[] = [];
        for (const c of Object.values(CASES)) {
            c.objective.forEach((r) => out.push({ where: `${c.id} objective ${r.label}`, options: r.options }));
            out.push({ where: `${c.id} start`, options: c.start.options });
            out.push({ where: `${c.id} hypothesis`, options: c.hypothesis.options });
            out.push({ where: `${c.id} data`, options: c.data.options });
            out.push({ where: `${c.id} close`, options: c.close.options });
        }
        GUIDED_DOOR.steps.filter((s) => s.label !== "Math").forEach((s) => out.push({ where: `guided ${s.label}`, options: s.options }));
        out.push({ where: "open ask", options: OPEN_DOOR.ask.options }, { where: "open so-what", options: OPEN_DOOR.sowhat.options });
        return out;
    }

    it("the right answer can't be spotted by being much longer than the wrong ones", () => {
        // A right answer 15% longer than every wrong one is a giveaway. A few are fine; a pattern is not.
        const lists = choiceLists();
        const tells = lists.filter(({ options }) => {
            const ok = options.find((o) => o.ok)!.text.length;
            const longestWrong = Math.max(...options.filter((o) => !o.ok).map((o) => o.text.length));
            return ok > longestWrong * 1.15;
        });
        expect(tells.length / lists.length, `length giveaways: ${tells.map((t) => t.where).join(", ")}`).toBeLessThanOrEqual(0.1);
    });

    it("every wrong answer explains itself when picked", () => {
        const silent = choiceLists().flatMap(({ where, options }) => options.filter((o) => !o.ok && !o.reply?.length).map((o) => `${where}: ${o.text}`));
        expect(silent).toEqual([]);
    });

    it("answer order is shuffled evenly, and stays put for a retry", () => {
        const counts = [0, 0, 0];
        for (let salt = 0; salt < 3000; salt++) counts[shuffledOrder(3, "a|b|c", salt).indexOf(0)] += 1;
        for (const n of counts) expect(n).toBeGreaterThan(850);
        expect(shuffledOrder(5, "same question", 7)).toEqual(shuffledOrder(5, "same question", 7));
        expect([...shuffledOrder(5, "x", 1)].sort()).toEqual([0, 1, 2, 3, 4]);
    });
});

describe("Quick Math (Industry Wing)", () => {
    it("menu ids are unique, and question lists only exist for menu industries", () => {
        const ids = INDUSTRY_MENU.map((m) => m.id);
        expect(new Set(ids).size).toBe(ids.length);
        for (const id of Object.keys(QUESTIONS)) expect(ids, id).toContain(id);
    });

    it("every industry room is a formula place with a registered host", () => {
        expect(INDUSTRY_ROOMS.length).toBeGreaterThan(0);
        for (const r of INDUSTRY_ROOMS) {
            const p = PLACES[r.id];
            expect(p, r.id).toBeDefined();
            expect(p.formulas, `${r.id}.formulas`).toBe(true);
            expect(p.host && SPEAKERS.has(p.host.speaker), `${r.id} host`).toBe(true);
        }
    });

    it("every industry on the menu has enough questions for a round, each with one valid, unique answer", () => {
        for (const m of INDUSTRY_MENU) {
            const qs = QUESTIONS[m.id] ?? [];
            expect(qs.length, `${m.id}: needs at least ${ROUND} questions`).toBeGreaterThanOrEqual(ROUND);
            for (const q of qs) {
                const where = `${m.id}: ${q.formula}`;
                expect(q.options.length, where).toBeGreaterThanOrEqual(3);
                expect(new Set(q.options).size, `${where}: duplicate options`).toBe(q.options.length);
                expect(q.answer >= 0 && q.answer < q.options.length, `${where}: answer out of range`).toBe(true);
                expect(q.explain.length, `${where}: needs worked math`).toBeGreaterThan(20);
            }
        }
    });
});

describe("Who Does What (Industry Practice)", () => {
    const menu = INDUSTRY_MENU.map((m) => m.id);
    it("every industry on the menu has a round, and every round is on the menu", () => {
        for (const id of menu) expect(PLAYERS[id], id).toBeDefined();
        for (const id of Object.keys(PLAYERS)) expect(menu, id).toContain(id);
    });

    for (const [id, r] of Object.entries(PLAYERS)) {
        describe(id, () => {
            it("setup lines have real speakers", () => {
                for (const [s, t] of r.setup) {
                    expect(s === "host" || SPEAKERS.has(s), `${id} speaker ${s}`).toBe(true);
                    expect(t.trim().length).toBeGreaterThan(0);
                }
            });
            it("role matches each have one valid answer and a reveal", () => {
                expect(r.roles.length).toBeGreaterThanOrEqual(3);
                for (const m of r.roles) {
                    expect(new Set(m.options).size, m.q).toBe(m.options.length);
                    expect(m.answer >= 0 && m.answer < m.options.length, m.q).toBe(true);
                    expect(m.reveal.length, m.q).toBeGreaterThan(10);
                }
            });
            it(`brainstorm has exactly ${PICK} good ideas, each tagged controls or partner, plus decoys`, () => {
                const good = r.brainstorm.ideas.filter((x) => x.good);
                expect(good.length).toBe(PICK);
                for (const g of good) expect(["controls", "partner"]).toContain(g.who);
                expect(r.brainstorm.ideas.length).toBeGreaterThan(PICK);
            });
            it("stamp answers are in range and the stamp company is new to this round", () => {
                const { role, peer } = r.stamp;
                expect(role.answer >= 0 && role.answer < role.options.length).toBe(true);
                expect(peer.answer >= 0 && peer.answer < peer.options.length).toBe(true);
                const revealed = r.roles.map((m) => m.reveal).join(" ");
                expect(revealed.includes(r.stamp.company), `${r.stamp.company} is already revealed in the roles`).toBe(false);
            });
        });
    }
});


describe("Case Drills", () => {
    const rooms = INDUSTRY_MENU.map((m) => m.id);

    it("loads every case file in cases/", () => {
        const files = readdirSync("cases", { recursive: true }).filter((f) => String(f).endsWith(".md") && !String(f).endsWith("README.md"));
        expect(DRILLS.length).toBe(files.length);
        expect(DRILLS.length).toBeGreaterThanOrEqual(30);
    });

    it("explains what's wrong with a broken case file", () => {
        const good = readFileSync("cases/profitability/rubicon.md", "utf8");
        expect(() => parseCase(good.replace("- [x] About $59M", "- [ ] About $59M"), "x.md")).toThrow(/x.md: Math: needs two or more options with exactly one checked/);
        expect(() => parseCase(good.replace("type: Profitability", "type: Profit"), "x.md")).toThrow(/type "Profit"/);
        expect(() => parseCase(good.replace("## Key facts", "## Facts"), "x.md")).toThrow(/missing the "## Key facts" section/);
    });

    it("reads a case's clarifying answers for the restate-and-clarify step", () => {
        const rubicon = parseCase(readFileSync("cases/profitability/rubicon.md", "utf8"), "rubicon.md");
        expect(rubicon.clarify).toContain("Goal: add $100M of profit.");
        expect(rubicon.clarify?.every((c) => !c.includes("**"))).toBe(true);
        const none = parseCase(readFileSync("cases/profitability/maries-cafe.md", "utf8"), "maries-cafe.md");
        expect(none.clarify).toBeUndefined();
    });

    it("has unique ids and a book page for every drill", () => {
        expect(new Set(DRILLS.map((d) => d.id)).size).toBe(DRILLS.length);
        for (const d of DRILLS) expect(d.page, d.id).toBeGreaterThan(0);
    });

    it("tags every drill with real industry rooms and a known type", () => {
        for (const d of DRILLS) {
            expect(DRILL_TYPES, d.id).toContain(d.type);
            expect(d.industries.length, d.id).toBeGreaterThan(0);
            for (const i of d.industries) expect(rooms, `${d.id} industry ${i}`).toContain(i);
        }
    });

    it("has exactly the right number of good buckets, each decoy explained", () => {
        for (const d of DRILLS) {
            expect(d.buckets.filter((b) => b.good).length, d.id).toBe(BUCKET_PICKS);
            expect(d.buckets.length, d.id).toBeGreaterThan(BUCKET_PICKS);
            for (const b of d.buckets.filter((x) => !x.good)) expect(b.why, `${d.id}: ${b.text}`).toBeTruthy();
        }
    });

    it("has valid answers for the math and the recommendation", () => {
        for (const d of DRILLS) {
            expect(d.math.options[d.math.answer], d.id).toBeDefined();
            expect(new Set(d.math.options).size, d.id).toBe(d.math.options.length);
            expect(d.close.options[d.close.answer], d.id).toBeDefined();
            expect(d.facts.length, d.id).toBeGreaterThan(1);
        }
    });

    it("has well-formed exhibits", () => {
        for (const d of DRILLS) {
            const e = d.exhibit;
            if (!e) continue;
            expect(e.options[e.answer], d.id).toBeDefined();
            for (const row of e.series) expect(row.values.length, `${d.id}: ${row.name}`).toBe(e.categories.length);
            if (e.kind !== "table") for (const row of e.series) for (const v of row.values) expect(v === null || typeof v === "number", `${d.id}: ${row.name}`).toBe(true);
        }
        expect(DRILLS.filter((d) => d.exhibit).length).toBeGreaterThanOrEqual(20);
    });

    it("stays in the room's industry and still rolls every type it has", () => {
        let seed = 1;
        const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
        for (const room of ["tech", "airline", "retail"]) {
            const here = DRILLS.filter((d) => d.industries.includes(room));
            expect(here.length, room).toBeGreaterThan(0);
            const seen = new Set<string>();
            for (let i = 0; i < 400; i++) {
                const d = pickDrill(room, [], rnd);
                expect(d.industries, `${room}: ${d.id}`).toContain(room);
                seen.add(d.type);
            }
            expect([...seen].sort(), room).toEqual([...new Set(here.map((d) => d.type))].sort());
        }
    });

    it("plays the room's unplayed drills first, then unplayed ones elsewhere, then repeats the room's own", () => {
        const tech = DRILLS.filter((d) => d.industries.includes("tech"));
        const allButOne = tech.slice(1).map((d) => d.id);
        expect(pickDrill("tech", allButOne).id).toBe(tech[0].id);
        const borrowed = pickDrill("tech", tech.map((d) => d.id));
        expect(borrowed.industries).not.toContain("tech");
        expect(pickDrill("tech", DRILLS.map((d) => d.id)).industries).toContain("tech");
        expect(DRILLS).toContain(pickDrill("no-such-room", []));
    });
});

describe("industry worlds", () => {
    /** Every dialogue line in a world: its story scenes and the finale's lines and replies. */
    function worldLines(w: WorldDef): { path: string; line: L }[] {
        const out: { path: string; line: L }[] = [];
        const add = (path: string, lines: L[]) => lines.forEach((line, i) => out.push({ path: `${path}[${i}]`, line }));
        add(`${w.id}.intro`, w.intro);
        add(`${w.id}.ready`, w.ready);
        for (const [id, lines] of Object.entries(w.lessons)) add(`${w.id}.lessons.${id}`, lines);
        add(`${w.id}.finale.intro`, w.finale.intro);
        add(`${w.id}.finale.outro`, w.finale.outro);
        w.finale.steps.forEach((s, i) => {
            add(`${w.id}.finale.steps[${i}].ask`, s.ask);
            s.options.forEach((o, j) => add(`${w.id}.finale.steps[${i}].options[${j}].reply`, o.reply ?? []));
        });
        w.finale.wrap.options.forEach((o, j) => add(`${w.id}.finale.wrap.options[${j}].reply`, o.reply ?? []));
        return out;
    }

    for (const w of Object.values(WORLDS)) {
        describe(w.id, () => {
            it("opens from a real Industry menu island, and its map is loaded", () => {
                expect(INDUSTRY_MENU.some((m) => m.id === w.industry), w.industry).toBe(true);
                expect(IMAGES[w.map], w.map).toBeDefined();
            });

            it("adds places, cases and art without overwriting anyone else's", () => {
                const story = ["office", "landing", "lobby", "doors", "rooftop", "ending", ...ALL_DISTRICTS];
                for (const id of Object.keys(w.placeDefs)) {
                    expect(story.includes(id), `${id} would replace a story place`).toBe(false);
                    expect(id === w.hq || w.places.includes(id), `${id} is defined but not on the map`).toBe(true);
                    for (const o of Object.values(WORLDS)) if (o !== w) expect(Object.keys(o.placeDefs).includes(id), `${id} also in ${o.id}`).toBe(false);
                }
                for (const id of Object.keys(w.cases)) {
                    expect(w.places.some((p) => PLACES[p].caseId === id), `case ${id} isn't played in any place`).toBe(true);
                    for (const o of Object.values(WORLDS)) if (o !== w) expect(Object.keys(o.cases).includes(id), `case ${id} also in ${o.id}`).toBe(false);
                }
                expect(w.rooms.includes(w.map.replace(/^room_/, "")), "the map is in rooms").toBe(true);
                for (const id of [w.hq, ...w.places]) expect(IMAGES[PLACES[id].bg], `${id} background ${PLACES[id].bg}`).toBeDefined();
            });

            it("its HQ is the industry's practice room", () => {
                expect(PLACES[w.hq]?.formulas, w.hq).toBe(true);
            });

            it("every case place is a real place with a case, a host and a lesson, and no place is in two worlds", () => {
                for (const id of w.places) {
                    expect(PLACES[id]?.caseId && CASES[PLACES[id].caseId!], id).toBeTruthy();
                    expect(PLACES[id].host, `${id} host`).toBeDefined();
                    expect(w.lessons[id]?.length, `${id} lesson`).toBeGreaterThan(0);
                    expect((DISTRICTS as readonly string[]).includes(id), `${id} is still an Undercase district`).toBe(false);
                    expect(Object.values(WORLDS).filter((o) => o.places.includes(id)).length, `${id} in two worlds`).toBe(1);
                }
            });

            it("every place and the HQ has a traced area on the map, inside the 1920x1080 painting", () => {
                for (const id of [w.hq, ...w.places]) {
                    const a = w.areas[id];
                    expect(a, id).toBeDefined();
                    expect(a.outline.length, `${id} outline`).toBeGreaterThanOrEqual(3);
                    for (const [x, y] of [...a.outline, a.label]) {
                        expect(x >= 0 && x <= 1920 && y >= 0 && y <= 1080, `${id} point (${x}, ${y})`).toBe(true);
                    }
                }
            });

            it("every story and finale line has a registered speaker and some text", () => {
                const bad = worldLines(w)
                    .filter(({ line }) => !SPEAKERS.has(line[0]) || !line[1]?.trim())
                    .map(({ path, line }) => `${path}: ${JSON.stringify(line)}`);
                expect(bad).toEqual([]);
            });

            it("the finale pitches every case once, and every pitch is answerable with a reply for each wrong answer", () => {
                expect(w.finale.steps.map((s) => s.caseId).sort()).toEqual(w.places.map((id) => PLACES[id].caseId).sort());
                for (const s of [...w.finale.steps, w.finale.wrap]) {
                    expectAnswerable(s.options, `${w.id} finale`, false);
                    for (const o of s.options.filter((x) => !x.ok)) expect(o.reply?.length, `${w.id} finale: ${o.text}`).toBeGreaterThan(0);
                }
            });
        });
    }
});
