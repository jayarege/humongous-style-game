#!/usr/bin/env node
/**
 * Makes every missing face frame for every character in one go, in parallel, and picks automatically.
 *
 *   npm run art:faces                  make everything that's missing, then commit and push
 *   npm run art:faces -- --list        show what's missing and the estimated credits, make nothing
 *   npm run art:faces -- --only reel,wren   just these characters
 *   npm run art:faces -- --force       redo frames that already exist
 *   npm run art:faces -- --no-push     don't commit or push
 *
 * Frames per character (only the ones it doesn't have yet):
 *   eyes closed  (<id>-blink.png)       mouth closed, for blinking
 *   eyes half    (<id>-blink-half.png)  mouth closed, for a smooth blink
 *   mouth half   (<id>-half.png)        eyes open, for talking
 *   mouth wide   (<id>-wide.png)        eyes open, for talking
 * Other mixes (eyes shut while talking) never show in the game, so they aren't made.
 *
 * Each frame is one Nano Banana edit on APIFRAME of the character's closed-mouth picture (uploaded from this checkout). Midjourney's
 * API can only repaint pictures it generated itself in the same API session, so it can't edit these characters.
 * Every result is lined up with the original and only the eyes or mouth are copied in, so the rest of the character
 * never moves. A result is accepted automatically if the change lands in the right place and isn't too big;
 * otherwise it tries again (up to 3 times). Rejected pictures are saved in art-review/faces/ in case you're curious.
 *
 * Needs APIFRAME_API_KEY (the Codespace secret). The key is never printed or written anywhere.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { blendBlink, readList, writeLists } from "./add-blink.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHARS = path.join(ROOT, "public/characters");
const MOUTH_LIST = path.join(ROOT, "src/casebound/mouthFrames.generated.ts");
const REVIEW = path.join(ROOT, "art-review/faces");
const API = "https://api.apiframe.ai/v2";
const MODEL = "nano-banana";
const CREDITS_PER_EDIT = 8;
const ATTEMPTS = 3;
const PARALLEL = 8;
const POLL_MS = Number(process.env.FACES_POLL_MS ?? 3000);
const TIMEOUT_MS = 5 * 60 * 1000;
/** Not characters, or not edited this way. */
const SKIP = new Set(["blank_page"]);

const KEEP =
    "Keep everything else exactly the same: same character, same pose, same outline, same colors, same size and " +
    "position in the frame, plain white background. Only change what is described.";
export const FRAMES = {
    blink: {
        file: (id) => `${id}-blink.png`,
        prompt: `Close the character's eyes completely, as if in the middle of a blink. Keep the mouth exactly as it is. ${KEEP}`,
        region: { from: 0, to: 0.6, what: "eyes" },
    },
    "blink-half": {
        file: (id) => `${id}-blink-half.png`,
        prompt: `Make the character's eyelids half closed, halfway through a blink. Keep the mouth exactly as it is. ${KEEP}`,
        region: { from: 0, to: 0.6, what: "eyes" },
    },
    half: {
        file: (id) => `${id}-half.png`,
        prompt: `Open the character's mouth slightly, as if in the middle of saying a word. Keep the eyes open exactly as they are. ${KEEP}`,
        region: { from: 0.05, to: 0.8, what: "mouth" },
    },
    wide: {
        file: (id) => `${id}-wide.png`,
        prompt: `Open the character's mouth wide, as if saying "ah" while talking. Keep the eyes open exactly as they are. ${KEEP}`,
        region: { from: 0.05, to: 0.8, what: "mouth" },
    },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function readMouthList() {
    const m = fs.readFileSync(MOUTH_LIST, "utf8").match(/=\s*\[([^\]]*)\]/);
    return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
}

function writeMouthList(ids) {
    fs.writeFileSync(
        MOUTH_LIST,
        "// Written by tools/generate-assets.mjs. Do not edit by hand.\n" +
            "// Characters listed here have generated half and wide mouth frames, so they lip-flap instead of bobbing.\n" +
            `export const GENERATED_MOUTH_FRAMES: readonly string[] = ${JSON.stringify([...new Set(ids)].sort())};\n`,
    );
}

/** Every [character, frame] that's missing (or all of them with --force). */
export function plan({ only, force }) {
    const jobs = [];
    for (const id of fs.readdirSync(CHARS).sort()) {
        if (SKIP.has(id) || (only && !only.includes(id))) continue;
        if (!fs.existsSync(path.join(CHARS, id, `${id}-closed.png`))) continue;
        for (const [kind, f] of Object.entries(FRAMES)) {
            if (force || !fs.existsSync(path.join(CHARS, id, f.file(id)))) jobs.push({ id, kind });
        }
    }
    return jobs;
}

async function api(method, url, key, body) {
    for (let attempt = 1; ; attempt++) {
        const res = await fetch(url, {
            method,
            headers: { "X-API-Key": key, "Content-Type": "application/json" },
            body: body ? JSON.stringify(body) : undefined,
        });
        const text = await res.text();
        if ((res.status === 429 || res.status >= 500) && attempt <= 5) {
            await sleep(3000 * attempt);
            continue;
        }
        if (!res.ok) throw new Error(`APIFRAME said ${res.status}: ${text.slice(0, 300)}`);
        try {
            return JSON.parse(text);
        } catch {
            return { raw: text };
        }
    }
}

/**
 * Uploads the character's local closed-mouth picture (on white, as the model expects) once per run, so frames always
 * match the picture in this checkout, even before it's pushed. APIFRAME deletes uploads after 1-2 hours.
 */
const uploads = new Map();
function sourceUrl(key, id) {
    if (!uploads.has(id))
        uploads.set(
            id,
            (async () => {
                const png = await sharp(path.join(CHARS, id, `${id}-closed.png`)).flatten({ background: "#ffffff" }).png().toBuffer();
                const fd = new FormData();
                fd.append("file", new Blob([png], { type: "image/png" }), `${id}.png`);
                const res = await fetch(`${API}/uploads`, { method: "POST", headers: { "X-API-Key": key }, body: fd });
                const j = await res.json().catch(() => ({}));
                if (!res.ok || !j.url) throw new Error(`Upload of ${id} failed (${res.status})`);
                return j.url;
            })(),
        );
    return uploads.get(id);
}

/** One Nano Banana edit. Returns the image URLs. */
async function edit(key, id, prompt) {
    const job = await api("POST", `${API}/images/generate`, key, {
        model: MODEL,
        prompt,
        nanoBananaParams: { image_input: [await sourceUrl(key, id)], output_format: "png" },
    });
    const jobId = job.jobId || job.id;
    if (!jobId) throw new Error(`No job id in the reply: ${JSON.stringify(job).slice(0, 300)}`);
    const started = Date.now();
    while (Date.now() - started < TIMEOUT_MS) {
        await sleep(POLL_MS);
        const j = await api("GET", `${API}/jobs/${jobId}`, key);
        if (j.status === "COMPLETED") {
            const urls = j.result?.images || (j.result?.image ? [j.result.image] : []);
            if (!urls.length) throw new Error(`Finished with no image: ${JSON.stringify(j).slice(0, 300)}`);
            return urls;
        }
        if (j.status === "FAILED") throw new Error(`Job failed: ${JSON.stringify(j.error || j).slice(0, 300)}`);
    }
    throw new Error("Timed out after 5 minutes");
}

/** Makes one frame: edit, line up, check, retry. Returns true if it was accepted. */
async function makeFrame(key, { id, kind }, log) {
    const f = FRAMES[kind];
    const original = fs.readFileSync(path.join(CHARS, id, `${id}-closed.png`));
    for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
        try {
            const urls = await edit(key, id, f.prompt);
            // Random pick: try the returned pictures in shuffled order, keep the first that passes.
            for (const url of urls.sort(() => Math.random() - 0.5)) {
                const img = Buffer.from(await (await fetch(url)).arrayBuffer());
                try {
                    const { png, box } = await blendBlink(original, img, f.region);
                    fs.writeFileSync(path.join(CHARS, id, f.file(id)), png);
                    log(`✓ ${id} ${kind} (try ${attempt}, ${f.region.what} at ${box.join(", ")})`);
                    return true;
                } catch (e) {
                    fs.mkdirSync(REVIEW, { recursive: true });
                    fs.writeFileSync(path.join(REVIEW, `${id}-${kind}-try${attempt}.png`), img);
                    log(`  ${id} ${kind} try ${attempt} rejected: ${e.message}`);
                }
            }
        } catch (e) {
            log(`  ${id} ${kind} try ${attempt} error: ${e.message}`);
        }
    }
    log(`✗ ${id} ${kind}: no good picture after ${ATTEMPTS} tries`);
    return false;
}

async function main() {
    const argv = process.argv.slice(2);
    const flag = (n) => argv.includes(n);
    const onlyAt = argv.indexOf("--only");
    const only = onlyAt >= 0 ? argv[onlyAt + 1]?.split(",").map((s) => s.trim()) : null;
    const jobs = plan({ only, force: flag("--force") });
    if (!jobs.length) return console.log("Nothing missing. Every character has all its face frames.");
    const byChar = {};
    for (const j of jobs) (byChar[j.id] ??= []).push(j.kind);
    for (const [id, kinds] of Object.entries(byChar)) console.log(`${id}: ${kinds.join(", ")}`);
    console.log(`${jobs.length} edits, about ${jobs.length * CREDITS_PER_EDIT} credits (more if some need a retry).`);
    if (flag("--list")) return;

    const key = process.env.APIFRAME_API_KEY;
    if (!key) throw new Error("APIFRAME_API_KEY isn't set. It's a Codespace secret; reopen the Codespace if it's missing.");

    const started = Date.now();
    const log = (m) => console.log(`[${Math.round((Date.now() - started) / 1000)}s] ${m}`);
    const queue = [...jobs];
    const done = [];
    await Promise.all(
        Array.from({ length: Math.min(PARALLEL, queue.length) }, async () => {
            for (let job = queue.shift(); job; job = queue.shift()) if (await makeFrame(key, job, log)) done.push(job);
        }),
    );

    // Turn on what's now complete.
    const has = (id, kind) => fs.existsSync(path.join(CHARS, id, FRAMES[kind].file(id)));
    const ids = fs.readdirSync(CHARS).filter((id) => !SKIP.has(id) && fs.existsSync(path.join(CHARS, id, `${id}-closed.png`)));
    writeLists(
        [...readList("BLINK_FRAMES"), ...ids.filter((id) => has(id, "blink"))],
        [...readList("BLINK_HALF_FRAMES"), ...ids.filter((id) => has(id, "blink") && has(id, "blink-half"))],
    );
    const drawn = ["fizz", "moss", "okafor", "quill"]; // already lip-flap from hand-drawn frames
    const mouths = ids.filter((id) => !drawn.includes(id) && done.some((j) => j.id === id && (j.kind === "half" || j.kind === "wide")) && has(id, "half") && has(id, "wide"));
    writeMouthList([...readMouthList(), ...mouths]);

    const failed = jobs.length - done.length;
    console.log(`\nDone in ${Math.round((Date.now() - started) / 1000)}s: ${done.length} made, ${failed} failed.`);
    if (!done.length || flag("--no-push")) return;
    const files = done.map((j) => path.relative(ROOT, path.join(CHARS, j.id, FRAMES[j.kind].file(j.id))));
    const git = (...a) => execFileSync("git", a, { cwd: ROOT, stdio: "inherit" });
    git("add", "--", ...files, path.relative(ROOT, MOUTH_LIST), "src/casebound/blinkFrames.generated.ts");
    git("commit", "-m", `Add face frames: ${Object.keys(byChar).join(", ")}`);
    git("pull", "--rebase");
    git("push");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main().catch((e) => {
        console.error(e.message);
        process.exit(1);
    });
}
