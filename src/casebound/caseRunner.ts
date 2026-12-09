import type { BoardHandle, BoardOptions } from "./boardUi";
import type { Beat, CaseData, CaseResult, Choice, Gauges, L } from "./types";
import type { Step } from "./interviewer";
import type { ChooseOptions } from "./ui";

/** Claude as the interviewer for a story case: the player answers in their own words. */
export interface ClaudeTurns {
    /** One typed answer graded against `guide`: 0 to 1, or null to use tiles for this step instead. */
    step(guide: string, step: Step, title: string, question: string): Promise<number | null>;
    /** A typed clarifying question matched to one of `lanterns` (-1 if none), or null to use tiles instead. */
    ask(guide: string, lanterns: readonly string[], title: string, question: string): Promise<{ index: number; feedback: string } | null>;
}

/** What the case loop needs from the scene it runs in. */
export interface CaseCtx {
    talk(lines: readonly L[]): Promise<void>;
    choose(o: ChooseOptions): Promise<number[]>;
    notice(title: string, body: string, button?: string): Promise<void>;
    openBoard(o: BoardOptions): BoardHandle;
    /** Asks "tiles or Claude?" when the page can reach Claude. Resolves null for tiles (always, outside the artifact). */
    claudeMode?(): Promise<ClaudeTurns | null>;
}

const right = (options: Choice[]) => options.find((o) => o.ok) ?? options.find((o) => o.partial);

/** What Claude grades a story step against: the brief, what the player has learned, and the right tiles. */
export function storyGuide(c: CaseData, step: Step | "lanterns"): string {
    const say = (ls: readonly L[]) => ls.map(([who, t]) => `${who}: ${t}`).join("\n");
    const parts = [`# Case: ${c.brief.company} (${c.caseType})`, `## Brief\n${c.brief.text}`, `## Opening\n${say(c.prompt)}`];
    if (step === "objective") {
        parts.push(`## The objective (right tiles, one per row)\n${c.objective.map((r) => `- [x] ${r.label}: ${right(r.options)?.text}`).join("\n")}`);
        return parts.join("\n\n");
    }
    parts.push(`## Objective, as agreed\n${say(c.restate)}`);
    if (step === "lanterns") {
        parts.push(`## Questions worth asking\n${c.lanterns.map((l) => `- [${l.useful ? "x" : " "}] ${l.q}`).join("\n")}`);
        return parts.join("\n\n");
    }
    parts.push(`## Facts learned\n${c.lanterns.filter((l) => l.useful).map((l) => `${l.q}\n${say(l.reply)}`).join("\n\n")}`);
    if (step === "hypothesis") {
        parts.push(`## The hypothesis\nQuestion: ${c.hypothesis.question}\n- [x] ${right(c.hypothesis.options)?.text}`);
        return parts.join("\n\n");
    }
    parts.push(`## Data\n${c.data.card}\nSo what: ${right(c.data.options)?.text}`, `## Math\n${c.math.q}\nAnswer: ${right(c.math.options)?.text}`);
    parts.push(`## The recommendation\n- [x] ${right(c.close.options)?.text}`);
    return parts.join("\n\n");
}

/** One line under the board after Submit, e.g. "2 right, 1 wrong. 1 right card is still in the pile." */
export function boardStatus(good: number, bad: number, missing: number): string {
    const parts = [`${good} right`];
    if (bad) parts.push(`${bad} wrong`);
    let line = `${parts.join(", ")}.`;
    if (missing) line += ` ${missing} right card${missing === 1 ? " is" : "s are"} still in the pile.`;
    return line;
}

/** Typed lantern questions the interviewer can't match before the rest switch to tiles. */
export const MAX_MISSES = 4;

const cap = (n: number) => Math.max(0, Math.min(5, Math.round(n * 2) / 2));

/**
 * The seven-beat case loop: prompt, objective, lanterns, board, flag, drive, close.
 * Wrong picks never end the case: they get a coaching reply and the option is greyed out for a retry.
 */
export async function runCase(ctx: CaseCtx, c: CaseData): Promise<CaseResult> {
    const g: Gauges = { structure: 0, analytics: 0, judgment: 0, communication: 0, presence: 0 };
    let mistakes = 0;
    let fixes = 0;
    let hintLevel = 0;

    const onHint = async () => {
        const line = c.hints[Math.min(hintLevel, 2)];
        if (hintLevel < 3) hintLevel += 1;
        await ctx.talk([["wren", `(thinking) ${line}`]]);
    };
    const tutorial = async (beat: Beat) => {
        const lines = c.tutorial?.[beat];
        if (lines) await ctx.talk(lines);
    };

    /** Asks until the player finds an ok (or partial) answer. Returns how it went. */
    const untilRight = async (
        base: Omit<ChooseOptions, "options" | "disabled">,
        options: Choice[],
        onPick?: (choice: Choice) => void,
    ): Promise<{ firstTry: boolean; partial: boolean; choice: Choice }> => {
        const disabled = new Set<number>();
        let first = true;
        for (let attempt = 0; ; attempt++) {
            const [i] = await ctx.choose({ ...base, options: options.map((o) => o.text), disabled, onHint });
            const choice = options[i];
            onPick?.(choice);
            if (choice.reply) await ctx.talk(choice.reply);
            if (choice.ok || choice.partial) {
                // Coachable: fixed right after the coaching.
                if (attempt === 1) fixes += 1;
                return { firstTry: first, partial: !choice.ok, choice };
            }
            if (!choice.reply) await ctx.talk([["gus", "Not quite. Try another one."]]);
            if (first) mistakes += 1;
            first = false;
            disabled.add(i);
        }
    };

    // Claude mode (in the Claude artifact only): the key steps are answered in your own words.
    const claude = (await ctx.claudeMode?.()) ?? null;
    await ctx.notice(`Case: ${c.brief.company}`, c.brief.text, "Start the case");
    await ctx.talk(c.prompt);

    // 1. Lock the objective, one tile row at a time (or in one sentence, to Claude).
    await tutorial("objective");
    let lanterns = 3;
    const objective = await claude?.step(
        storyGuide(c, "objective"),
        "objective",
        "Lock the Objective",
        `Before you start: what's the objective? Say what ${c.brief.company} has to decide, how you'll know it worked, and by when or within what limits.`,
    );
    if (objective != null) {
        g.structure += objective;
        if (objective < 0.5) mistakes += 1;
    } else
        for (const row of c.objective) {
            const r = await untilRight({ title: "Lock the Objective", prompt: `${row.label}: pick the tile that fits.`, card: c.brief.text }, row.options, (choice) => {
                if (choice.costsLantern) lanterns -= 1;
            });
            if (r.firstTry) g.structure += 1 / c.objective.length;
        }
    await ctx.talk(c.restate);

    // 2. Spend the Question Lanterns.
    await tutorial("lanterns");
    const asked = new Set<number>();
    let useful = 0;
    let typed = !!claude;
    // A typed question the interviewer has no answer for costs no lantern: you hear why and ask again, up to
    // MAX_MISSES times, then the rest are tiles.
    let misses = 0;
    while (lanterns > 0 && typed && claude) {
        const m = await claude.ask(
            storyGuide(c, "lanterns"),
            c.lanterns.map((l) => l.q),
            `Spend a Lantern (${lanterns} left)`,
            "Ask the interviewer one question the brief doesn't answer.",
        );
        if (m === null) {
            typed = false;
            break;
        }
        if (m.index >= 0 && asked.has(m.index)) {
            await ctx.talk([["gus", "We already asked that one. Try something else."]]);
            continue;
        }
        if (m.index < 0) {
            misses += 1;
            await ctx.talk([["gus", m.feedback || "Nobody here knows that one. Ask about what drives the numbers."]]);
            if (misses >= MAX_MISSES) {
                await ctx.talk([["gus", "Let's use the question cards for the rest."]]);
                typed = false;
            }
            continue;
        }
        lanterns -= 1;
        asked.add(m.index);
        const lantern = c.lanterns[m.index];
        if (lantern.useful) useful += 1;
        await ctx.talk([...lantern.reply, ...(m.feedback ? [["gus", m.feedback] as L] : [])]);
    }
    while (lanterns > 0) {
        const [i] = await ctx.choose({
            title: `Spend a Lantern (${lanterns} left)`,
            prompt: "Ask what the board can't answer by itself.",
            options: c.lanterns.map((l) => l.q),
            disabled: asked,
            onHint,
        });
        asked.add(i);
        lanterns -= 1;
        const lantern = c.lanterns[i];
        if (lantern.useful) useful += 1;
        await ctx.talk([["wren", lantern.q], ...lantern.reply]);
    }
    g.judgment += useful >= 2 ? 0 : -0.5;
    // Later steps lean on these facts, so the ones you skipped are handed over anyway, like an interviewer
    // filling you in. Asking for them yourself is what earns the Judgment star.
    const missed = c.lanterns.filter((l, i) => l.useful && !asked.has(i));
    if (missed.length) {
        await ctx.talk([
            ["gus", missed.length === 1 ? "You didn't ask this one, but you'll need it:" : "You didn't ask these, but you'll need them:"],
            ...missed.flatMap((l) => [["wren", l.q] as L, ...l.reply]),
        ]);
    }

    // 3. Build the board: drag cards into the framework, submit, and see each one turn green or red.
    await tutorial("board");
    const isCritical = (i: number) => c.board.buckets[i].critical;
    const criticalIdx = c.board.buckets.flatMap((b, i) => (b.critical ? [i] : []));
    const ui = ctx.openBoard({
        title: c.board.title,
        instruction: c.board.instruction,
        cards: c.board.buckets.map((b) => b.text),
        min: c.board.min,
        max: c.board.max,
        onHint,
    });
    for (let attempt = 0; ; attempt++) {
        const board = await ui.submit();
        const good = board.filter(isCritical);
        const bad = board.filter((i) => !isCritical(i));
        const missing = criticalIdx.length - good.length;
        ui.mark(new Map(board.map((i) => [i, isCritical(i) ? "good" : "bad"] as const)));
        if (attempt === 0) g.structure += Math.max(0, (4 * good.length) / criticalIdx.length - bad.length);
        if (bad.length === 0 && missing === 0) {
            if (attempt > 0) fixes += 1;
            ui.status("Every bucket is right.");
            await ctx.talk([["gus", "If we answered every bucket, could we answer the question? ...Yes. Lovely board."]]);
            break;
        }
        if (attempt === 0) mistakes += 1;
        ui.status(boardStatus(good.length, bad.length, missing));
        for (const i of bad) {
            const coach = c.board.buckets[i].coach;
            if (coach) await ctx.talk(coach);
        }
        if (missing > 0) {
            await ctx.talk([["gus", "If we answered every bucket, could we answer the question? Something's still missing."]]);
        }
        if (attempt >= 1) {
            ui.show(criticalIdx);
            ui.status("Here's the board to use.");
            await ctx.talk([["gus", "Here's the board I'd use. Study it, then we keep going."]]);
            break;
        }
        ui.unplace(bad);
        ui.status(missing > 0 ? "Red cards went back to the pile. Find what's missing." : "Red cards went back to the pile.");
        await ctx.talk([["gus", "Greens stay. Fix the rest and submit again."]]);
    }
    await ui.finish("Continue");

    // 4. Plant the flag: where to start, and the hypothesis.
    await tutorial("flag");
    const start = await untilRight({ title: "Plant the Flag", prompt: c.start.question }, c.start.options);
    if (start.firstTry) g.judgment += start.partial ? 1 : 2;
    const typedHyp = await claude?.step(storyGuide(c, "hypothesis"), "hypothesis", "Plant the Flag", `${c.hypothesis.question} Say your hypothesis, and why.`);
    if (typedHyp != null) {
        g.judgment += 3 * typedHyp;
        if (typedHyp < 0.5) mistakes += 1;
        await ctx.talk([["gus", `The one I'd test: ${right(c.hypothesis.options)?.text}.`]]);
    } else {
        const hyp = await untilRight({ title: "Plant the Flag", prompt: c.hypothesis.question }, c.hypothesis.options);
        if (hyp.firstTry) g.judgment += 3;
        await ctx.talk([["wren", `My hypothesis: ${hyp.choice.text}.`]]);
    }

    // 5. Drive the case: a data card, then the math.
    await tutorial("drive");
    const data = await untilRight({ title: "Drive the Case", prompt: "New data. What's the so what?", card: c.data.card }, c.data.options);
    if (data.firstTry) {
        g.analytics += 2;
        g.communication += 2;
    }
    const math = await untilRight({ title: "Drive the Case", prompt: "Do the math.", card: c.math.q }, c.math.options);
    if (math.firstTry) g.analytics += 3;
    await ctx.talk([["wren", `That's ${math.choice.text}.`]]);

    // 6. Close: answer first.
    await tutorial("close");
    const typedClose = await claude?.step(
        storyGuide(c, "close"),
        "close",
        "Close the Case",
        `The CEO of ${c.brief.company} walks in. What do you recommend? Answer first, then why, then what to watch.`,
    );
    if (typedClose != null) {
        g.communication += 1 + 2 * typedClose;
        if (typedClose < 0.5) mistakes += 1;
        await ctx.talk([["gus", `How I'd put it: ${right(c.close.options)?.text}`], ...c.close.after]);
    } else {
        const close = await untilRight(
            { title: "Close the Case", prompt: "Pick the recommendation you'd give. Answer first.", width: 760 },
            c.close.options,
        );
        g.communication += close.firstTry ? 3 : 1;
        await ctx.talk([["wren", close.choice.text], ...c.close.after]);
    }

    // 7. The Partner's Question.
    await ctx.talk(c.partner);

    // Presence: every mistake that wasn't fixed on the very next try costs a star.
    g.presence = 5 - (mistakes - fixes);
    const gauges: Gauges = {
        structure: cap(g.structure),
        analytics: cap(g.analytics),
        judgment: cap(g.judgment),
        communication: cap(g.communication),
        presence: cap(g.presence),
    };
    const hints = hintLevel;
    const total = Math.max(
        0,
        gauges.structure + gauges.analytics + gauges.judgment + gauges.communication + gauges.presence - hints * 0.5,
    );
    return { ...gauges, total, hints };
}
