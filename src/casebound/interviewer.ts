/**
 * Claude as the interviewer, for Case Drills.
 *
 * When the game runs as a Claude artifact, the page can ask Claude through `window.claude.use("sample")`, using the
 * player's own Claude login (no API key). The player types or speaks an answer at each step; Claude grades it
 * against the case file, which is the interviewer guide, and may ask one follow-up. Anywhere else (GitHub Pages,
 * tests), `claudeSample()` resolves null and drills stay multiple choice.
 */
import type { Drill } from "./content/drills";
import { AUTO, Leave } from "./ui";

interface SampleResult {
    text: string;
}
type Message = { role: "user" | "assistant"; content: string };
export type Sample = ((input: string | Message[], opts?: Record<string, unknown>) => Promise<SampleResult>) & {
    json: (input: string | Message[], opts?: Record<string, unknown>) => Promise<unknown>;
};
interface Dictation {
    start(): Promise<void>;
    stop(): Promise<void>;
    onPartial(cb: (e: { text: string }) => void): void;
    onFinal(cb: (e: { text: string }) => void): void;
    onState(cb: (e: { state: string; reason?: string }) => void): void;
}
interface ClaudeHost {
    use(name: string): Promise<unknown>;
}

function host(): ClaudeHost | null {
    if (AUTO) return null;
    const c = (window as unknown as { claude?: ClaudeHost }).claude;
    return c && typeof c.use === "function" ? c : null;
}

function within<T>(p: Promise<T>, ms: number): Promise<T | null> {
    return Promise.race([p.catch(() => null), new Promise<null>((r) => setTimeout(() => r(null), ms))]);
}

let sampleP: Promise<Sample | null> | null = null;
/** Claude, if this page can ask it (running as a Claude artifact); otherwise null. */
export function claudeSample(): Promise<Sample | null> {
    const h = host();
    if (!h) return Promise.resolve(null);
    return (sampleP ??= within(h.use("sample") as Promise<Sample | null>, 10000));
}

let dictationP: Promise<Dictation | null> | null = null;
function dictation(): Promise<Dictation | null> {
    const h = host();
    if (!h) return Promise.resolve(null);
    return (dictationP ??= within(h.use("dictation") as Promise<Dictation | null>, 10000));
}

/** Claude's verdict on one answer. */
export interface Verdict {
    /** 0 missed, 1 partly there, 2 strong. */
    score: 0 | 1 | 2;
    feedback: string;
    /** A probing question when the answer is partly there; asked once. */
    followUp?: string;
    /** Opening step only: the interviewer's answers to the candidate's clarifying questions. */
    answers?: string;
}

/** Case Drill steps, then story-case steps. */
export type Step = "opening" | "framework" | "exhibit" | "math" | "recommendation" | "objective" | "hypothesis" | "close";

const STEP_GOAL: Record<Step, string> = {
    opening:
        "This is the first thing the candidate says after hearing the case, before any framework. They should restate the case in their own words, then ask clarifying questions. Strong restatement = names the client, the decision or objective, how success is measured, and any time frame or limit, without adding facts the prompt didn't give. Strong questions = 1 to 3 sharp ones whose answers could change the approach (the objective or how success is measured, the business model, the scope, constraints), not ones the prompt already answered and not requests for detailed data that comes later. Score 2 needs both a sound restatement and at least one good clarifying question. A candidate who skips the restatement or asks no questions is at most partly there.",
    framework:
        "The candidate is laying out their framework (2 to 4 buckets) and, ideally, a hypothesis and where they'd start. Strong = MECE, specific to this case, covers what the guide's checked buckets cover, prioritized. Do not penalize different wording or a reasonable extra bucket.",
    exhibit:
        "The candidate is reading the exhibit and saying what it means for the case (the 'so what'). Strong = names the key insight in the guide's checked answer for that exhibit and ties it back to the client's question.",
    math: "The candidate is solving the math question. Strong = right answer (within rounding) with a clear method. Partly = right method with an arithmetic slip, or right number without saying what it means.",
    recommendation:
        "The candidate is giving the final recommendation to the CEO. Strong = answer first, 2 or 3 reasons backed by the case's numbers, plus risks and next steps, matching the guide's checked recommendation in substance.",
    objective:
        "The candidate is restating the client's objective before starting. Strong = names the decision the client must make, how success is measured, and the time frame or limits, matching the guide's right tiles in substance. Different wording is fine.",
    hypothesis:
        "The candidate is stating an early hypothesis: what they think the answer probably is, and why, to test with data. Strong = a specific, testable guess that matches the guide's right hypothesis in substance. A sensible different hypothesis with good reasoning is partly there.",
    close:
        "The candidate is giving the final recommendation to the CEO. Strong = answer first, backed by the case's numbers, with a risk or next step, matching the guide's right recommendation in substance.",
};

const STYLE =
    "Write like a friendly but rigorous Bain interviewer: plain words, short sentences, no em dashes, never the words 'intersection', 'grateful' or 'energized'. 2 to 4 sentences. Say what was good, then what a strong candidate would add. Never reveal the full answer on a first attempt with score 1; give a nudge instead.";

/**
 * Grades one answer against the interviewer guide: a Case Drill's case file, or a story case's brief and right tiles
 * (see storyGuide). `history` holds earlier exchanges in this step (a follow-up).
 */
export async function grade(sample: Sample, guide: Drill | string, step: Step, question: string, answer: string, history: string[] = []): Promise<Verdict> {
    const prompt = [
        "You are interviewing a candidate on a consulting case. Below is the interviewer guide for the case (Markdown). Checked boxes [x] mark the strong answers.",
        "<guide>",
        typeof guide === "string" ? guide : (guide.guide ?? ""),
        "</guide>",
        STEP_GOAL[step],
        `The question asked: ${question}`,
        history.length ? `Earlier in this step:\n${history.join("\n")}` : "",
        `<answer>\n${answer}\n</answer>`,
        STYLE,
        history.length
            ? "This is their second try, so if anything is still missing, say plainly what the strong answer was."
            : "If the answer is partly there (score 1), include one short follow-up question that pushes them toward what's missing.",
        step === "opening"
            ? "Also answer each clarifying question they asked, as the interviewer would, in \"answers\": one short line per question, using only the guide's \"Clarifying answers\" and \"Prompt\" sections. If the guide doesn't cover a question, say it isn't important here or tell them to assume the obvious. If it asks for data the case gives out later, say you'll share the data after their framework. Use null if they asked nothing. Never invent numbers."
            : "",
        step === "opening"
            ? 'Reply with JSON only, no code fences: {"score": 0|1|2, "feedback": "...", "followUp": "..." or null, "answers": "..." or null}'
            : 'Reply with JSON only, no code fences: {"score": 0|1|2, "feedback": "...", "followUp": "..." or null}',
    ]
        .filter(Boolean)
        .join("\n\n");
    const v = (await sample.json(prompt, { modelTier: "default" })) as Partial<Verdict> & { followUp?: string | null; answers?: string | null };
    const score = v.score === 2 ? 2 : v.score === 1 ? 1 : 0;
    const answers = String(v.answers ?? "").trim();
    return {
        score,
        feedback: String(v.feedback ?? "").trim() || "Got it.",
        ...(v.followUp ? { followUp: String(v.followUp) } : {}),
        ...(answers ? { answers } : {}),
    };
}

/**
 * A typed (or spoken) answer box over the game, at the bottom of the screen. Resolves with the text, or null if the
 * player picks multiple choice instead. Its X asks `confirmLeave` (when given) and then rejects with Leave.
 */
export function askTyped(o: { title: string; question: string; placeholder?: string; confirmLeave?: () => Promise<boolean> }): Promise<string | null> {
    return new Promise((resolve, reject) => {
        const game = document.getElementById("game") ?? document.body;
        const wrap = document.createElement("div");
        wrap.style.cssText =
            "position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:min(860px,94%);z-index:50;" +
            "background:#fff6e0;border:4px solid #3b2a5c;border-radius:18px;padding:14px 16px;box-shadow:0 8px 0 rgba(0,0,0,.3);" +
            'font-family:"Trebuchet MS",Verdana,sans-serif;color:#2b1d3a;';
        const h = document.createElement("div");
        h.style.cssText = "font-weight:bold;font-size:18px;margin-bottom:4px";
        h.style.paddingRight = "48px";
        h.textContent = o.title;
        const x = document.createElement("button");
        x.textContent = "✕";
        x.title = "Leave";
        x.style.cssText =
            "position:absolute;top:10px;right:12px;width:40px;height:40px;font-size:20px;font-weight:bold;border:3px solid #3b2a5c;" +
            "border-radius:10px;background:#ffffff;cursor:pointer;font-family:inherit;color:#2b1d3a";
        const q = document.createElement("div");
        q.style.cssText = "font-size:16px;margin-bottom:8px";
        q.textContent = o.question;
        const ta = document.createElement("textarea");
        ta.rows = 4;
        ta.placeholder = o.placeholder ?? "Type your answer, or press the mic and say it.";
        ta.style.cssText =
            "width:100%;box-sizing:border-box;font-size:16px;padding:8px;border:2px solid #3b2a5c;border-radius:10px;resize:vertical;font-family:inherit";
        const row = document.createElement("div");
        row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;margin-top:8px;align-items:center";
        const btn = (label: string, fill: string) => {
            const b = document.createElement("button");
            b.textContent = label;
            b.style.cssText = `font-size:16px;padding:8px 16px;border:3px solid #3b2a5c;border-radius:12px;background:${fill};cursor:pointer;font-family:inherit`;
            return b;
        };
        const mc = btn("Multiple choice instead", "#ffffff");
        const mic = btn("🎤 Speak", "#ffffff");
        mic.style.display = "none";
        const send = btn("Send to Claude", "#c9f0c0");
        row.append(mc, mic, send);
        wrap.append(x, h, q, ta, row);
        if (getComputedStyle(game).position === "static") game.style.position = "relative";
        game.append(wrap);
        // Keep the game's keyboard shortcuts out of the text box.
        for (const ev of ["keydown", "keyup", "keypress"]) ta.addEventListener(ev, (e) => e.stopPropagation());
        ta.focus();

        let d: Dictation | null = null;
        let listening = false;
        let base = "";
        void dictation().then((x) => {
            if (!x || !wrap.isConnected) return;
            d = x;
            mic.style.display = "";
            x.onPartial(({ text }) => (ta.value = `${base}${text}`));
            x.onFinal(({ text }) => {
                base = `${base}${text} `;
                ta.value = base;
            });
            x.onState(({ state }) => {
                listening = state === "listening";
                mic.textContent = listening ? "■ Stop" : "🎤 Speak";
            });
        });
        mic.onclick = () => {
            if (!d) return;
            if (listening) {
                void d.stop();
                return;
            }
            base = ta.value ? `${ta.value.trimEnd()} ` : "";
            d.start().catch(() => (mic.style.display = "none"));
        };
        const done = (v: string | null) => {
            if (listening) void d?.stop();
            wrap.remove();
            resolve(v);
        };
        send.onclick = () => {
            const v = ta.value.trim();
            if (v) done(v);
            else ta.focus();
        };
        mc.onclick = () => done(null);
        x.onclick = async () => {
            wrap.style.visibility = "hidden";
            if (o.confirmLeave && !(await o.confirmLeave())) {
                wrap.style.visibility = "";
                return ta.focus();
            }
            if (listening) void d?.stop();
            wrap.remove();
            reject(new Leave());
        };
        // Escape in the box does the same as the X.
        ta.addEventListener("keydown", (e) => {
            if (e.key === "Escape") x.click();
        });
    });
}

/**
 * Matches a question the player typed to the closest of the case's lanterns (questions the interviewer has answers
 * for), so the game can give that answer. Returns the lantern's index, or -1 if none fits, plus a one-line comment.
 */
export async function matchQuestion(sample: Sample, guide: string, lanterns: readonly string[], question: string): Promise<{ index: number; feedback: string }> {
    const prompt = [
        "You are interviewing a candidate on a consulting case. The candidate asked you a clarifying question. The interviewer guide:",
        "<guide>",
        guide,
        "</guide>",
        "These are the questions you have answers for, numbered:",
        lanterns.map((q, i) => `${i}. ${q}`).join("\n"),
        `<question>\n${question}\n</question>`,
        "Pick the numbered question that asks for the same information (a loose match is fine). If none does, use -1.",
        `Then one short sentence on whether it was a smart thing to ask at this point and why. ${STYLE.split(". ")[0]}.`,
        'Reply with JSON only, no code fences: {"index": number, "feedback": "..."}',
    ].join("\n\n");
    const v = (await sample.json(prompt, { modelTier: "default" })) as { index?: number; feedback?: string };
    const index = Number.isInteger(v.index) && (v.index as number) >= 0 && (v.index as number) < lanterns.length ? (v.index as number) : -1;
    return { index, feedback: String(v.feedback ?? "").trim() };
}
