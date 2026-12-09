import { describe, expect, it } from "vitest";
import type { BoardHandle, BoardOptions } from "./boardUi";
import { MAX_MISSES, runCase, storyGuide, type CaseCtx, type ClaudeTurns } from "./caseRunner";
import { CASES } from "./content/cases";
import type { ChooseOptions } from "./ui";

const c = CASES.pump_station ?? Object.values(CASES)[1];

/** A player who tries options top to bottom, and a board that's always right. */
function fakeCtx(claude: ClaudeTurns | null): CaseCtx & { titles: string[] } {
    const titles: string[] = [];
    return {
        titles,
        talk: async () => {},
        notice: async () => {},
        choose: async (o: ChooseOptions) => {
            titles.push(o.title);
            const i = o.options.findIndex((_, n) => !o.disabled?.has(n));
            return [i];
        },
        openBoard: (o: BoardOptions): BoardHandle => {
            const critical = c.board.buckets.flatMap((b, i) => (b.critical ? [i] : []));
            void o;
            return { submit: async () => critical, mark() {}, unplace() {}, show() {}, status() {}, finish: async () => {} };
        },
        claudeMode: async () => claude,
    };
}

describe("story cases with Claude as the interviewer", () => {
    it("without Claude, every step is tiles", async () => {
        const ctx = fakeCtx(null);
        const r = await runCase(ctx, c);
        expect(ctx.titles).toContain("Lock the Objective");
        expect(ctx.titles).toContain("Close the Case");
        expect(r.total).toBeGreaterThan(0);
    });

    it("in Claude mode, the objective, lanterns, hypothesis and close are typed, and strong answers score fully", async () => {
        const steps: string[] = [];
        const guides: Record<string, string> = {};
        let asks = 0;
        const usefulIdx = c.lanterns.flatMap((l, i) => (l.useful ? [i] : []));
        const ctx = fakeCtx({
            step: async (guide, step) => {
                steps.push(step);
                guides[step] = guide;
                return 1;
            },
            ask: async (_guide, lanterns) => {
                expect(lanterns).toEqual(c.lanterns.map((l) => l.q));
                return { index: usefulIdx[asks++ % usefulIdx.length], feedback: "" };
            },
        });
        const r = await runCase(ctx, c);
        expect(steps).toEqual(["objective", "hypothesis", "close"]);
        expect(asks).toBe(3);
        for (const t of ["Lock the Objective", "Spend a Lantern (3 left)", "Close the Case"]) expect(ctx.titles).not.toContain(t);
        // The guide carries the brief and the right tile.
        expect(guides.objective).toContain(c.brief.text);
        for (const row of c.objective) expect(guides.objective).toContain(row.options.find((o) => o.ok)!.text);
        expect(guides.close).toContain(c.close.options.find((o) => o.ok)!.text);
        expect(r.structure).toBeGreaterThan(0);
        expect(r.communication).toBe(5);
    });

    it("a typed question with no answer costs no lantern: you get to ask again", async () => {
        const usefulIdx = c.lanterns.flatMap((l, i) => (l.useful ? [i] : []));
        let asks = 0;
        const ctx = fakeCtx({
            step: async () => 1,
            // First two questions match nothing, then three useful ones.
            ask: async () => ({ index: asks++ < 2 ? -1 : usefulIdx[(asks - 3) % usefulIdx.length], feedback: "" }),
        });
        await runCase(ctx, c);
        expect(asks).toBe(5);
        expect(ctx.titles.some((t) => t.startsWith("Spend a Lantern"))).toBe(false);
    });

    it(`after ${MAX_MISSES} unanswerable questions, the rest of the lanterns are tiles`, async () => {
        let asks = 0;
        const ctx = fakeCtx({ step: async () => 1, ask: async () => (asks++, { index: -1, feedback: "" }) });
        await runCase(ctx, c);
        expect(asks).toBe(MAX_MISSES);
        expect(ctx.titles).toContain("Spend a Lantern (3 left)");
    });

    it("Multiple choice instead (null) falls back to tiles for that step", async () => {
        const ctx = fakeCtx({ step: async () => null, ask: async () => null });
        await runCase(ctx, c);
        expect(ctx.titles).toContain("Lock the Objective");
        expect(ctx.titles.some((t) => t.startsWith("Spend a Lantern"))).toBe(true);
        expect(ctx.titles).toContain("Close the Case");
    });

    it("every case's guides name the right answers", () => {
        for (const k of Object.values(CASES)) {
            expect(storyGuide(k, "hypothesis"), k.id).toContain(k.hypothesis.options.find((o) => o.ok)!.text);
            expect(storyGuide(k, "lanterns"), k.id).toContain(k.lanterns[0].q);
        }
    });
});
