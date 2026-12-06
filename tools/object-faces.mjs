#!/usr/bin/env node
/**
 * Blink frames for the objects with faces, so they blink like the characters do.
 *
 *   npm run art:object-faces                 make what's missing (doesn't commit)
 *   npm run art:object-faces -- --list       show what's missing, make nothing
 *   npm run art:object-faces -- --force      redo everything
 *   npm run art:object-faces -- --only mug,open   just these (props by name, doors by guided/open)
 *
 * Talking props (art/props/<id>_still.png): one Nano Banana edit closes the eyes; only the eyes are copied back
 * (tools/add-blink.mjs blendBlink), written as art/props/<id>_blink.png and <id>_blink_half.png.
 *
 * Painted faces (the two doors in the skyline_base background): a crop around each door is uploaded to APIFRAME
 * (uploads expire after 1-2 hours) and edited, lined up with the original around the face, and only the eye box is
 * cut out as a small transparent patch
 * (art/props/door_<id>_blink.png, door_<id>_blink_half.png). The game lays the patch over the background to blink.
 *
 * Writes src/casebound/objectBlinks.generated.ts. Needs APIFRAME_API_KEY; the key is never printed.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { PNG_OPTIONS, blendBlink } from "./add-blink.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PROPS = path.join(ROOT, "public/art/props");
const REVIEW = path.join(ROOT, "art-review/object-faces");
const LIST = path.join(ROOT, "src/casebound/objectBlinks.generated.ts");
const API = "https://api.apiframe.ai/v2";
const RAW = "https://raw.githubusercontent.com/jayarege/humongous-style-game/main/public";
const ATTEMPTS = 3;
const TIMEOUT_MS = 5 * 60 * 1000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const TALKING = ["vending_oracle", "mug", "cabinet", "exhibit_a"];
/** Where to look for the eyes, as fractions of the picture's height (Exhibit A's mouth sits just under its eyes). */
const EYE_BAND = { exhibit_a: { from: 0, to: 0.42 } };
/** Faces painted into a background. Boxes are in the background's own pixels and cover the eyes with some margin. */
const BG = { file: "art/rooms/skyline_base.webp", W: 1920, H: 1080 };
const DOORS = {
    guided: {
        crop: [400, 100, 900, 600],
        box: [505, 275, 795, 420],
        // Nano Banana deletes this door's eyes instead of closing them, even when told not to; its lids are drawn
        // by tools/door-lids.py instead, so it's skipped here.
        drawn: "tools/door-lids.py",
    },
    open: { crop: [1110, 380, 1490, 760], box: [1215, 470, 1385, 595] },
};

const KEEP =
    "Keep everything else exactly the same: same object, same outline, same colors, same size and position in the " +
    "frame, plain white background. Only change the eyes.";
const PROMPT = {
    blink: `This object has a cartoon face. Close its eyes completely, as if in the middle of a blink. Keep the mouth exactly as it is. ${KEEP}`,
    blink_half: `This object has a cartoon face. Make its eyelids half closed, halfway through a blink. Keep the mouth exactly as it is. ${KEEP}`,
};
const DOOR_PROMPT = {
    blink:
        "This door has a cartoon face. Close its eyes completely, as if in the middle of a blink: the eyelids come down " +
        "over the eyes, so only the closed lids show. Keep the mouth exactly as it is. Change nothing else: same picture, same framing, same colors.",
    blink_half:
        "This door has a cartoon face. Make its eyelids half closed, halfway through a blink: the eyelids cover the top " +
        "half of each eye. Keep the mouth exactly as it is. Change nothing else: same picture, same framing, same colors.",
};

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
        return JSON.parse(text);
    }
}

async function edit(key, imageUrl, prompt) {
    const job = await api("POST", `${API}/images/generate`, key, {
        model: "nano-banana",
        prompt,
        nanoBananaParams: { image_input: [imageUrl], output_format: "png" },
    });
    const jobId = job.jobId || job.id;
    if (!jobId) throw new Error(`No job id in the reply: ${JSON.stringify(job).slice(0, 300)}`);
    const started = Date.now();
    while (Date.now() - started < TIMEOUT_MS) {
        await sleep(3000);
        const j = await api("GET", `${API}/jobs/${jobId}`, key);
        if (j.status === "COMPLETED") {
            const urls = j.result?.images || (j.result?.image ? [j.result.image] : []);
            if (!urls.length) throw new Error("Finished with no image");
            return Promise.all(urls.map(async (u) => Buffer.from(await (await fetch(u)).arrayBuffer())));
        }
        if (j.status === "FAILED") throw new Error(`Job failed: ${JSON.stringify(j.error || j).slice(0, 300)}`);
    }
    throw new Error("Timed out after 5 minutes");
}

/** Tries up to ATTEMPTS edits; `accept` turns one picture into output or throws why it's no good. */
async function attempt(label, makeEdit, accept, log) {
    for (let n = 1; n <= ATTEMPTS; n++) {
        try {
            for (const img of await makeEdit()) {
                try {
                    const msg = await accept(img);
                    log(`✓ ${label} (try ${n}, ${msg})`);
                    return true;
                } catch (e) {
                    fs.mkdirSync(REVIEW, { recursive: true });
                    fs.writeFileSync(path.join(REVIEW, `${label.replace(/\s+/g, "-")}-try${n}.png`), img);
                    log(`  ${label} try ${n} rejected: ${e.message}`);
                }
            }
        } catch (e) {
            log(`  ${label} try ${n} error: ${e.message}`);
        }
    }
    log(`✗ ${label}: no good picture after ${ATTEMPTS} tries`);
    return false;
}

// ---------- Painted faces ----------

/** Lines up the edit with the original around one face (searching shifts), and returns the eye patch with alpha. */
function doorPatch(orig, edit, W, H, [bx0, by0, bx1, by1]) {
    const px = (buf, x, y) => (y * W + x) * 3;
    // Compare a ring around the eye box (the door, not the eyes) at every shift, keep the best.
    const RING = 60, MAXS = 40, STEP = 2;
    let best = { dx: 0, dy: 0, err: Infinity };
    for (let dy = -MAXS; dy <= MAXS; dy++) {
        for (let dx = -MAXS; dx <= MAXS; dx++) {
            let err = 0, n = 0;
            for (let y = by0 - RING; y <= by1 + RING; y += STEP) {
                for (let x = bx0 - RING; x <= bx1 + RING; x += STEP) {
                    if (x >= bx0 && x <= bx1 && y >= by0 && y <= by1) continue;
                    const ex = x + dx, ey = y + dy;
                    if (x < 0 || y < 0 || x >= W || y >= H || ex < 0 || ey < 0 || ex >= W || ey >= H) continue;
                    const i = px(orig, x, y), j = px(edit, ex, ey);
                    err += Math.abs(orig[i] - edit[j]) + Math.abs(orig[i + 1] - edit[j + 1]) + Math.abs(orig[i + 2] - edit[j + 2]);
                    n++;
                }
            }
            err /= n;
            if (err < best.err) best = { dx, dy, err };
        }
    }
    if (best.err > 45) throw new Error(`the doors moved or were redrawn too much (match error ${best.err.toFixed(0)})`);
    // How much changed inside the eye box?
    let changed = 0;
    for (let y = by0; y <= by1; y++) {
        for (let x = bx0; x <= bx1; x++) {
            const i = px(orig, x, y), j = px(edit, x + best.dx, y + best.dy);
            if (Math.abs(orig[i] - edit[j]) + Math.abs(orig[i + 1] - edit[j + 1]) + Math.abs(orig[i + 2] - edit[j + 2]) > 90) changed++;
        }
    }
    const frac = changed / ((bx1 - bx0 + 1) * (by1 - by0 + 1));
    if (frac < 0.03) throw new Error("the eyes didn't change");
    // Patch: edited pixels in the box, alpha fading to 0 over the outer FEATHER pixels so the seam disappears.
    const FEATHER = 14;
    const w = bx1 - bx0 + 1, h = by1 - by0 + 1;
    const out = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const j = px(edit, bx0 + x + best.dx, by0 + y + best.dy);
            const edge = Math.min(x, y, w - 1 - x, h - 1 - y) / FEATHER;
            const t = Math.min(1, edge);
            const o = (y * w + x) * 4;
            out[o] = edit[j]; out[o + 1] = edit[j + 1]; out[o + 2] = edit[j + 2];
            out[o + 3] = Math.round(255 * t * t * (3 - 2 * t));
        }
    }
    return { patch: sharp(out, { raw: { width: w, height: h, channels: 4 } }).png(PNG_OPTIONS).toBuffer(), shift: best, frac };
}

/** Uploads a picture to APIFRAME (deleted there after 1-2 hours) and returns its https URL. */
async function upload(key, png) {
    const fd = new FormData();
    fd.append("file", new Blob([png], { type: "image/png" }), "face.png");
    const res = await fetch(`${API}/uploads`, { method: "POST", headers: { "X-API-Key": key }, body: fd });
    const j = await res.json().catch(() => ({}));
    if (!res.ok || !j.url) throw new Error(`Upload failed (${res.status})`);
    return j.url;
}

async function makeDoor(key, id, kind, log) {
    const [cx0, cy0, cx1, cy1] = DOORS[id].crop;
    const [bx0, by0, bx1, by1] = DOORS[id].box;
    const W = cx1 - cx0, H = cy1 - cy0;
    const crop = sharp(path.join(ROOT, "public", BG.file)).extract({ left: cx0, top: cy0, width: W, height: H }).removeAlpha();
    const orig = await crop.clone().raw().toBuffer();
    const url = await upload(key, await crop.clone().png().toBuffer());
    return attempt(
        `door ${id} ${kind}`,
        () => edit(key, url, DOOR_PROMPT[kind]),
        async (img) => {
            const e = await sharp(img).resize(W, H, { fit: "fill" }).removeAlpha().raw().toBuffer();
            const { patch, shift, frac } = doorPatch(orig, e, W, H, [bx0 - cx0, by0 - cy0, bx1 - cx0, by1 - cy0]);
            fs.writeFileSync(path.join(PROPS, `door_${id}_${kind}.png`), await patch);
            return `shift ${shift.dx},${shift.dy}, ${(frac * 100).toFixed(0)}% of eye box changed`;
        },
        log,
    );
}

// ---------- Main ----------

const has = (f) => fs.existsSync(path.join(PROPS, f));

function writeList() {
    const props = (k) => TALKING.filter((p) => has(`${p}_${k}.png`));
    const doors = Object.fromEntries(
        Object.entries(DOORS)
            .filter(([id]) => has(`door_${id}_blink.png`))
            .map(([id, d]) => {
                const [x0, y0, x1, y1] = d.box;
                const s = 1280 / BG.W; // the game draws backgrounds at 1280 wide
                return [id, { x: +(x0 * s).toFixed(2), y: +(y0 * s).toFixed(2), scale: +s.toFixed(5), half: has(`door_${id}_blink_half.png`), w: x1 - x0 + 1, h: y1 - y0 + 1 }];
            }),
    );
    fs.writeFileSync(
        LIST,
        "// Written by tools/object-faces.mjs. Do not edit by hand.\n" +
            "// Talking props with an eyes-closed frame (art/props/<id>_blink.png), and those with a half-closed one too.\n" +
            `export const PROP_BLINKS: readonly string[] = ${JSON.stringify(props("blink"))};\n` +
            `export const PROP_BLINK_HALF: readonly string[] = ${JSON.stringify(props("blink").filter((p) => has(`${p}_blink_half.png`)))};\n` +
            "// Faces painted into a background: eye patches laid over it at (x, y) in game pixels, top-left, at this scale.\n" +
            `export const DOOR_BLINKS: Readonly<Record<string, { x: number; y: number; scale: number; half: boolean; w: number; h: number }>> = ${JSON.stringify(doors)};\n`,
    );
}

async function main() {
    const argv = process.argv.slice(2);
    const force = argv.includes("--force");
    const onlyAt = argv.indexOf("--only");
    const only = onlyAt >= 0 ? argv[onlyAt + 1]?.split(",").map((x) => x.trim()) : null;
    const want = (name) => !only || only.includes(name);
    const kinds = ["blink", "blink_half"];
    const propJobs = TALKING.filter(want).flatMap((p) => kinds.filter((k) => force || !has(`${p}_${k}.png`)).map((k) => ({ p, k })));
    const doorJobs = Object.keys(DOORS)
        .filter((id) => want(id) && !DOORS[id].drawn)
        .flatMap((id) => kinds.filter((k) => force || !has(`door_${id}_${k}.png`)).map((k) => ({ id, k })));
    for (const j of propJobs) console.log(`${j.p}: ${j.k}`);
    for (const j of doorJobs) console.log(`door ${j.id}: ${j.k}`);
    const edits = propJobs.length + doorJobs.length;
    if (!edits) {
        writeList();
        return console.log("Nothing missing.");
    }
    console.log(`${edits} edits, about ${edits * 8} credits (more if some need a retry).`);
    if (argv.includes("--list")) return;
    const key = process.env.APIFRAME_API_KEY;
    if (!key) throw new Error("APIFRAME_API_KEY isn't set.");

    const started = Date.now();
    const log = (m) => console.log(`[${Math.round((Date.now() - started) / 1000)}s] ${m}`);
    const results = await Promise.all([
        ...propJobs.map(({ p, k }) => {
            const original = fs.readFileSync(path.join(PROPS, `${p}_still.png`));
            return attempt(
                `${p} ${k}`,
                () => edit(key, `${RAW}/art/props/${p}_still.png`, PROMPT[k]),
                async (img) => {
                    const { png, box } = await blendBlink(original, img, { from: 0, to: 0.75, ...EYE_BAND[p], what: "eyes" });
                    fs.writeFileSync(path.join(PROPS, `${p}_${k}.png`), png);
                    return `eyes at ${box.join(", ")}`;
                },
                log,
            );
        }),
        ...doorJobs.map(({ id, k }) => makeDoor(key, id, k, log).catch((e) => (log(`✗ door ${id} ${k}: ${e.message}`), false))),
    ]);
    writeList();
    const ok = results.filter(Boolean).length;
    console.log(`\nDone in ${Math.round((Date.now() - started) / 1000)}s: ${ok} made, ${results.length - ok} failed. Not committed.`);
}

main().catch((e) => {
    console.error(e.message);
    process.exit(1);
});
