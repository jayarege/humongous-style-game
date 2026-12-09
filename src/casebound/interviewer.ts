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
}

/** Case Drill steps, then story-case steps. */
export type Step = "framework" | "exhibit" | "math" | "recommendation" | "objective" | "hypothesis" | "close";

const STEP_GOAL: Record<Step, string> = {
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
        'Reply with JSON only, no code fences: {"score": 0|1|2, "feedback": "...", "followUp": "..." or null}',
    ]
        .filter(Boolean)
        .join("\n\n");
    const v = (await sample.json(prompt, { modelTier: "default" })) as Partial<Verdict> & { followUp?: string | null };
    const score = v.score === 2 ? 2 : v.score === 1 ? 1 : 0;
    return { score, feedback: String(v.feedback ?? "").trim() || "Got it.", ...(v.followUp ? { followUp: String(v.followUp) } : {}) };
}

/**
 * A typed (or spoken) answer box over the game, at the bottom of the screen. Resolves with the text, or null if the
 * player picks multiple choice instead. Its X asks `confirmLeave` (when given) and then rejects with Leave.
 */
export function askTyped(o: {
    title: string;
    question: string;
    placeholder?: string;
    confirmLeave?: () => Promise<boolean>;
    /** The label of the button that resolves null (default "Multiple choice instead"). */
    alt?: string;
}): Promise<string | null> {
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
        q.style.cssText = "font-size:16px;margin-bottom:8px;white-space:pre-line;max-height:40vh;overflow-y:auto";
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
        const mc = btn(o.alt ?? "Multiple choice instead", "#ffffff");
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

/** One turn of the case opening: the interviewer's reply, whether the candidate is ready to structure, and a score so far. */
export interface OpeningTurn {
    reply: string;
    ready: boolean;
    /** 0 missed, 1 partly there, 2 strong. */
    score: 0 | 1 | 2;
}

/**
 * The case opening as a conversation: the candidate restates the case and asks clarifying questions, and the
 * interviewer answers, corrects a wrong restatement and lets them try again, turn after turn, until they're ready to
 * structure. `history` holds the earlier turns ("Candidate: ...", "Interviewer: ...").
 */
export async function openingTurn(sample: Sample, guide: Drill | string, history: readonly string[], message: string): Promise<OpeningTurn> {
    const prompt = [
        "You are the interviewer on a consulting case, in the opening: the candidate has just heard the case. Before any framework, they should restate the case in their own words and ask clarifying questions. The interviewer guide (Markdown):",
        "<guide>",
        typeof guide === "string" ? guide : (guide.guide ?? ""),
        "</guide>",
        history.length ? `The conversation so far:\n${history.join("\n")}` : "",
        `<candidate>\n${message}\n</candidate>`,
        [
            "Reply as the interviewer, in conversation, 2 to 5 short sentences:",
            "- Answer each clarifying question briefly, using only the guide (its Clarifying answers, Prompt, Brief or Opening). If the guide doesn't cover it, say it isn't important here or to assume the obvious. If it asks for detailed data the case gives out later, say you'll share the data once they've laid out their approach. Never invent numbers.",
            "- If their restatement is wrong or misses the goal, how success is measured, or a time frame or limit, say exactly what's off and ask them to restate it again. Don't give them the full restatement.",
            "- If a question is off target, say why in a few words and suggest the kind of question that would help, so they can ask again.",
            "- Never tell them to stop asking questions, skip ahead or start building buckets while the restatement still needs work.",
            "- Set ready to true only when their restatement is right (in any wording) and they have asked at least one useful clarifying question. Then end your reply by inviting them to lay out their structure.",
        ].join("\n"),
        "Score the opening so far: 2 = right restatement plus a sharp question, 1 = partly there, 0 = missed.",
        "Plain words, short sentences, a friendly but rigorous Bain interviewer. No em dashes, never the words 'intersection', 'grateful' or 'energized'.",
        'Reply with JSON only, no code fences: {"reply": "...", "ready": true|false, "score": 0|1|2}',
    ]
        .filter(Boolean)
        .join("\n\n");
    const v = (await sample.json(prompt, { modelTier: "default" })) as { reply?: string; ready?: boolean; score?: number };
    const score = v.score === 2 ? 2 : v.score === 1 ? 1 : 0;
    return { reply: String(v.reply ?? "").trim() || "Go on.", ready: v.ready === true, score };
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
        "Then the feedback, spoken as the interviewer, one or two short sentences. If you picked a number: whether it was a smart thing to ask at this point and why. If -1: answer it if the guide covers it; otherwise say plainly you don't have that, and nudge toward the kind of question that would help (what drives the numbers, what success means, the constraints), so they can ask again.",
        `Asking clarifying questions is exactly right at this point. Never tell the candidate to stop asking, skip ahead or build their buckets yet. ${STYLE.split(". ")[0]}.`,
        'Reply with JSON only, no code fences: {"index": number, "feedback": "..."}',
    ].join("\n\n");
    const v = (await sample.json(prompt, { modelTier: "default" })) as { index?: number; feedback?: string };
    const index = Number.isInteger(v.index) && (v.index as number) >= 0 && (v.index as number) < lanterns.length ? (v.index as number) : -1;
    return { index, feedback: String(v.feedback ?? "").trim() };
}
