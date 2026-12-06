#!/usr/bin/env node
/**
 * Makes the 14 industry backgrounds with Midjourney through APIFRAME (an unofficial Midjourney API that runs on
 * its own accounts, so your Midjourney subscription is never involved). One command, no clicking.
 *
 *   npm run art:mj -- --only healthcare      try one room first (recommended)
 *   npm run art:mj                           every room that doesn't have options yet, 4 at a time
 *   npm run art:mj -- --only pe --force      redo one room
 *   npm run art:mj -- --parallel 2           fewer at once, if APIFRAME complains
 *   npm run art:mj -- --list                 what's done, what's left
 *
 * Needs APIFRAME_API_KEY (Codespaces secret). Each room comes back as 4 options, saved as
 * public/art/rooms/industry_<name>_1.webp through _4.webp at 1920x1080. For review, it also saves one numbered
 * 2x2 sheet per room in art-review/<name>.jpg (not committed) and trims off any black letterbox bar Midjourney adds along an edge.
 * Keep one per room with `npm run art:pick -- <name>=<number>`, which also turns the room on in the game and pushes it.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public/art/rooms");
const REVIEW_DIR = path.join(ROOT, "art-review");
const API = "https://api.apiframe.ai/v2";
export const SREF = "https://raw.githubusercontent.com/jayarege/humongous-style-game/main/docs/references/runway_row.jpg";
export const STYLE =
    "wide empty room for a point-and-click adventure game, hand-painted 2D cartoon background, " +
    "1990s children's adventure game style, bold clean outlines, warm saturated colors, no people, no characters, no text";

const ROOMS = {
    automotive: "car dealership showroom",
    retail: "grocery store aisle",
    energy: "oil refinery with wind turbines",
    finserv: "bank lobby with teller windows",
    healthcare: "hospital lobby",
    manufacturing: "factory assembly line",
    media: "movie studio soundstage",
    nonprofit: "charity food pantry",
    pharma: "pharmaceutical research lab",
    pe: "corporate boardroom with city skyline",
    restaurant: "diner counter and kitchen",
    tech: "tech office with glass server room",
    telecom: "cell tower on a grassy hilltop",
    utilities: "power plant with transmission lines",
};

const POLL_MS = 5000;
const TIMEOUT_MS = 10 * 60 * 1000;
/** A letterbox bar: rows or columns at an edge that are flat, pure black (not a dark painted ceiling or outline). */
const BAR_MEAN = 5;
const BAR_SPREAD = 3;
const BAR_MIN = 6;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const optionPath = (name, n) => path.join(OUT_DIR, `industry_${name}_${n}.webp`);
const finalPath = (name) => path.join(OUT_DIR, `industry_${name}.webp`);
const isDone = (name) => fs.existsSync(finalPath(name)) || fs.existsSync(optionPath(name, 1));

async function api(method, url, key, body) {
    for (let attempt = 1; ; attempt++) {
        const res = await fetch(url, {
            method,
            headers: { "X-API-Key": key, "Content-Type": "application/json" },
            body: body ? JSON.stringify(body) : undefined,
        });
        const text = await res.text();
        // Too many at once: wait and try again (up to 5 times), instead of failing the room.
        if (res.status === 429 && attempt <= 5) {
            await sleep(5000 * attempt);
            continue;
        }
        let json;
        try {
            json = JSON.parse(text);
        } catch {
            json = { raw: text };
        }
        if (!res.ok) throw new Error(`APIFRAME said ${res.status}: ${text.slice(0, 400)}`);
        return json;
    }
}

/** How many flat, pure-black rows or columns sit at each edge (a Midjourney letterbox bar, not dark painting). */
export async function barDepths(input) {
    const { data, info } = await sharp(input).removeAlpha().greyscale().raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = info;
    const flat = (vals) => {
        const m = vals.reduce((a, v) => a + v, 0) / vals.length;
        const sd = Math.sqrt(vals.reduce((a, v) => a + (v - m) ** 2, 0) / vals.length);
        return m < BAR_MEAN && sd < BAR_SPREAD;
    };
    const row = (y) => Array.from({ length: Math.floor(W / 2) }, (_, i) => data[y * W + i * 2]);
    const col = (x) => Array.from({ length: Math.floor(H / 2) }, (_, i) => data[i * 2 * W + x]);
    const depth = (get, size, fromEnd) => {
        let n = 0;
        while (n < size / 4 && flat(get(fromEnd ? size - 1 - n : n))) n++;
        return n >= BAR_MIN ? n : 0;
    };
    return { top: depth(row, H, false), bottom: depth(row, H, true), left: depth(col, W, false), right: depth(col, W, true), width: W, height: H };
}

/** Cuts off any letterbox bars and refills 1920x1080, so a picked room never shows a black strip. */
export async function trimBars(input) {
    const d = await barDepths(input);
    const trimmed = Object.entries(d)
        .filter(([k, v]) => ["top", "bottom", "left", "right"].includes(k) && v > 0)
        .map(([k, v]) => `${k} ${v}px`);
    let img = sharp(input);
    if (trimmed.length) {
        // A couple of extra pixels so no grey fringe of the bar survives.
        const pad = (v) => (v ? v + 2 : 0);
        img = sharp(
            await img
                .extract({
                    left: pad(d.left),
                    top: pad(d.top),
                    width: d.width - pad(d.left) - pad(d.right),
                    height: d.height - pad(d.top) - pad(d.bottom),
                })
                .toBuffer(),
        );
    }
    return { image: img.resize(1920, 1080, { fit: "cover" }), trimmed };
}

/** One numbered 2x2 sheet per room, so reviewing is one picture instead of four. */
async function reviewSheet(name, files, flags) {
    fs.mkdirSync(REVIEW_DIR, { recursive: true });
    const w = 960;
    const h = 540;
    const tiles = await Promise.all(
        files.map(async (f, i) => {
            const flagged = flags[i].length > 0;
            const label = Buffer.from(
                `<svg width="${w}" height="${h}"><rect x="12" y="12" width="${flagged ? 360 : 72}" height="64" rx="12" fill="${flagged ? "#c0392b" : "#000"}" fill-opacity="0.8"/>` +
                    `<text x="30" y="60" font-family="Arial" font-size="44" font-weight="bold" fill="#fff">${i + 1}${flagged ? "  bar trimmed" : ""}</text></svg>`,
            );
            return { input: await sharp(f).resize(w, h).composite([{ input: label }]).jpeg().toBuffer(), left: (i % 2) * w, top: Math.floor(i / 2) * h };
        }),
    );
    const out = path.join(REVIEW_DIR, `${name}.jpg`);
    await sharp({ create: { width: w * 2, height: h * 2, channels: 3, background: "#222" } }).composite(tiles).jpeg({ quality: 82 }).toFile(out);
    return out;
}

async function makeRoom(name, key, log) {
    const prompt = `${ROOMS[name]}, ${STYLE} --sref ${SREF}`;
    const job = await api("POST", `${API}/images/generate`, key, {
        model: "midjourney",
        prompt,
        midjourneyParams: { aspect_ratio: "16:9" },
    });
    const id = job.jobId || job.id;
    if (!id) throw new Error(`No job id in the reply: ${JSON.stringify(job).slice(0, 400)}`);

    const started = Date.now();
    let last = -1;
    while (true) {
        await sleep(POLL_MS);
        const j = await api("GET", `${API}/jobs/${id}`, key);
        if (j.status === "COMPLETED") {
            const urls = j.result?.images || [];
            if (!urls.length) throw new Error(`Finished but no images: ${JSON.stringify(j).slice(0, 400)}`);
            fs.mkdirSync(OUT_DIR, { recursive: true });
            const files = [];
            const flags = [];
            for (let i = 0; i < urls.length; i++) {
                const img = Buffer.from(await (await fetch(urls[i])).arrayBuffer());
                const file = optionPath(name, i + 1);
                const { image, trimmed } = await trimBars(img);
                await image.webp({ quality: 86 }).toFile(file);
                files.push(file);
                flags.push(trimmed);
            }
            const sheet = await reviewSheet(name, files, flags);
            return { count: urls.length, credits: j.creditCost, flags, sheet };
        }
        if (j.status === "FAILED") throw new Error(`Job failed: ${JSON.stringify(j.error || j).slice(0, 400)}`);
        if (Date.now() - started > TIMEOUT_MS) throw new Error(`Still not done after 10 minutes (job ${id}).`);
        const pct = Math.round((j.progress ?? 0) / 25) * 25;
        if (pct !== last) {
            last = pct;
            log(`${j.status} ${j.progress ?? 0}%`);
        }
    }
}

async function main() {
    const args = process.argv.slice(2);
    const force = args.includes("--force");
    const onlyAt = args.indexOf("--only");
    const only = onlyAt >= 0 ? args[onlyAt + 1] : null;
    const parAt = args.indexOf("--parallel");
    const parallel = Math.max(1, Math.min(8, parAt >= 0 ? Number(args[parAt + 1]) || 4 : 4));

    if (args.includes("--list")) {
        for (const name of Object.keys(ROOMS)) {
            const state = fs.existsSync(finalPath(name)) ? "picked" : fs.existsSync(optionPath(name, 1)) ? "options ready" : "missing";
            console.log(`${name.padEnd(14)} ${state}`);
        }
        return;
    }

    if (only && !ROOMS[only]) {
        console.error(`"${only}" isn't a room. Use one of: ${Object.keys(ROOMS).join(", ")}`);
        process.exit(1);
    }

    const key = process.env.APIFRAME_API_KEY;
    if (!key) {
        console.error(
            "APIFRAME_API_KEY isn't set. Save it at github.com/settings/codespaces (New secret, name APIFRAME_API_KEY,\n" +
                "repository humongous-style-game), then stop and reopen the codespace so it picks the secret up.",
        );
        process.exit(1);
    }

    const todo = (only ? [only] : Object.keys(ROOMS)).filter((n) => force || !isDone(n));
    if (!todo.length) {
        console.log("Nothing to do: every room already has options. Use --force to redo one.");
        return;
    }
    console.log(`Making ${todo.length} room${todo.length === 1 ? "" : "s"}, ${Math.min(parallel, todo.length)} at a time: ${todo.join(", ")}`);

    let totalCredits = 0;
    const failed = [];
    const results = [];
    let stop = false;
    const queue = [...todo];
    const worker = async () => {
        while (queue.length && !stop) {
            const name = queue.shift();
            const log = (msg) => console.log(`  ${name}: ${msg}`);
            log(`started (${ROOMS[name]})`);
            try {
                const r = await makeRoom(name, key, log);
                if (r.credits) totalCredits += r.credits;
                results.push([name, r]);
                const trimmed = r.flags.map((f, i) => (f.length ? `${i + 1} (${f.join(", ")})` : "")).filter(Boolean);
                log(`done: ${r.count} options${r.credits ? `, ${r.credits} credits` : ""}${trimmed.length ? `. Black bars trimmed on ${trimmed.join("; ")}` : ""}`);
            } catch (e) {
                log(`FAILED: ${e.message}`);
                failed.push(name);
                if (/ 40[123]:/.test(e.message)) {
                    stop = true;
                    console.log("  Stopping: that looks like a key or credits problem, so the rest would fail too.");
                }
            }
        }
    };
    await Promise.all(Array.from({ length: Math.min(parallel, todo.length) }, worker));

    console.log(`\nDone.${totalCredits ? ` Used ${totalCredits} credits.` : ""}`);
    if (results.length) {
        console.log("Review sheets (one picture per room, options numbered 1 to 4):");
        for (const [, r] of results) console.log(`  ${path.relative(ROOT, r.sheet)}`);
    }
    const left = todo.filter((n) => !results.some(([d]) => d === n));
    if (left.length) console.log(`Not made: ${left.join(", ")}. Run again to retry just those.`);
    if (failed.length) console.log(`Failed: ${failed.join(", ")}.`);
    console.log("Then keep one per room with: npm run art:pick -- pe=2 media=3 ...");
}

// Run only when called as a script, so tools can import trimBars.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main().catch((e) => {
        console.error(e.message);
        process.exit(1);
    });
}
