#!/usr/bin/env node
/**
 * Art for the industry worlds (src/casebound/content/worlds.ts): each world's map and its new rooms, made with
 * Midjourney through APIFRAME in the same style as the industry rooms (tools/mj-rooms.mjs).
 *
 *   npm run art:world -- --list                 what's done, what's left
 *   npm run art:world -- tech                   every missing picture for one world, 4 at a time
 *   npm run art:world -- tech --only tech_chip_lab --force   redo one
 *   npm run art:world -- --pick tech_chip_lab=2 world_tech_map=1   keep an option, delete the rest
 *
 * Each picture comes back as 4 options, saved as public/art/rooms/<name>_1.webp to _4.webp (1920x1080), with a
 * numbered 2x2 review sheet in art-review/<name>.jpg. --pick keeps one as public/art/rooms/<name>.webp.
 * Doesn't commit. Needs APIFRAME_API_KEY; the key is never printed.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { SREF, STYLE, trimBars } from "./mj-rooms.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public/art/rooms");
const REVIEW_DIR = path.join(ROOT, "art-review");
const API = "https://api.apiframe.ai/v2";
const MAP_STYLE =
    "hand-painted 2D cartoon illustration for a point-and-click adventure game map, 1990s children's adventure game " +
    "style, bold clean outlines, warm saturated colors, no people, no characters, no text, no letters, no signs with words";

/** Per world: its map, then its new rooms. A room's prompt is the subject; the shared room style is added. */
export const WORLD_ART = {
    tech: {
        world_tech_map: {
            map: true,
            prompt:
                "dollhouse cutaway cross-section of a wide five-story cartoon tower at night on a little harbor, every floor " +
                "open to view and clearly separated by thick floor slabs: ground floor a cozy lobby with a help desk and a big " +
                "stage, second floor a microchip clean room lab with glowing silicon wafers and microscopes, third floor a " +
                "data center hall with long rows of blinking blue server racks and cables, fourth floor a glass greenhouse " +
                "garden full of plants and floating calendar screens, top floor a video streaming studio with big screens, " +
                "cameras and ring lights, a satellite dish on the roof",
        },
        tech_chip_lab: { prompt: "microchip clean room laboratory with glowing silicon wafers, microscopes and robot arms" },
        tech_server_farm: { prompt: "data center hall with long rows of blinking server racks, cables and cooling pipes" },
        tech_stream_studio: { prompt: "video streaming studio with big screens, cameras, ring lights and a comfy couch set" },
    },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const optionPath = (name, n) => path.join(OUT_DIR, `${name}_${n}.webp`);
const finalPath = (name) => path.join(OUT_DIR, `${name}.webp`);
const isDone = (name) => fs.existsSync(finalPath(name)) || fs.existsSync(optionPath(name, 1));

async function api(method, url, key, body) {
    for (let attempt = 1; ; attempt++) {
        const res = await fetch(url, {
            method,
            headers: { "X-API-Key": key, "Content-Type": "application/json" },
            body: body ? JSON.stringify(body) : undefined,
        });
        const text = await res.text();
        if ((res.status === 429 || res.status >= 500) && attempt <= 5) {
            await sleep(5000 * attempt);
            continue;
        }
        if (!res.ok) throw new Error(`APIFRAME said ${res.status}: ${text.slice(0, 300)}`);
        return JSON.parse(text);
    }
}

async function reviewSheet(name, files) {
    fs.mkdirSync(REVIEW_DIR, { recursive: true });
    const w = 960, h = 540;
    const tiles = await Promise.all(
        files.map(async (f, i) => {
            const label = Buffer.from(
                `<svg width="${w}" height="${h}"><rect x="12" y="12" width="72" height="64" rx="12" fill="#000" fill-opacity="0.8"/>` +
                    `<text x="30" y="60" font-family="Arial" font-size="44" font-weight="bold" fill="#fff">${i + 1}</text></svg>`,
            );
            return { input: await sharp(f).resize(w, h).composite([{ input: label }]).jpeg().toBuffer(), left: (i % 2) * w, top: Math.floor(i / 2) * h };
        }),
    );
    const out = path.join(REVIEW_DIR, `${name}.jpg`);
    await sharp({ create: { width: w * 2, height: h * 2, channels: 3, background: "#222" } }).composite(tiles).jpeg({ quality: 82 }).toFile(out);
    return out;
}

async function make(name, spec, key, log) {
    const prompt = `${spec.prompt}, ${spec.map ? MAP_STYLE : STYLE} --sref ${SREF}`;
    const job = await api("POST", `${API}/images/generate`, key, { model: "midjourney", prompt, midjourneyParams: { aspect_ratio: "16:9" } });
    const id = job.jobId || job.id;
    if (!id) throw new Error(`No job id in the reply: ${JSON.stringify(job).slice(0, 300)}`);
    const started = Date.now();
    for (;;) {
        await sleep(5000);
        const j = await api("GET", `${API}/jobs/${id}`, key);
        if (j.status === "COMPLETED") {
            const urls = j.result?.images || [];
            if (!urls.length) throw new Error("Finished with no images");
            fs.mkdirSync(OUT_DIR, { recursive: true });
            const files = [];
            for (let i = 0; i < urls.length; i++) {
                const { image } = await trimBars(Buffer.from(await (await fetch(urls[i])).arrayBuffer()));
                await image.webp({ quality: 86 }).toFile(optionPath(name, i + 1));
                files.push(optionPath(name, i + 1));
            }
            log(`✓ ${name}: ${files.length} options, review sheet ${path.relative(ROOT, await reviewSheet(name, files))}`);
            return true;
        }
        if (j.status === "FAILED") throw new Error(`Job failed: ${JSON.stringify(j.error || j).slice(0, 300)}`);
        if (Date.now() - started > 10 * 60 * 1000) throw new Error("Still not done after 10 minutes");
    }
}

function pick(args) {
    for (const a of args) {
        const [name, n] = a.split("=");
        const chosen = optionPath(name, Number(n));
        if (!fs.existsSync(chosen)) throw new Error(`${path.relative(ROOT, chosen)} doesn't exist`);
        fs.renameSync(chosen, finalPath(name));
        for (let i = 1; i <= 4; i++) fs.rmSync(optionPath(name, i), { force: true });
        console.log(`kept ${path.relative(ROOT, finalPath(name))}`);
    }
}

async function main() {
    const args = process.argv.slice(2);
    if (args[0] === "--pick") return pick(args.slice(1));
    if (args.includes("--list")) {
        for (const [world, art] of Object.entries(WORLD_ART)) {
            for (const name of Object.keys(art)) {
                console.log(`${world.padEnd(8)} ${name.padEnd(22)} ${fs.existsSync(finalPath(name)) ? "picked" : fs.existsSync(optionPath(name, 1)) ? "options ready" : "missing"}`);
            }
        }
        return;
    }
    const world = args.find((a) => !a.startsWith("--") && WORLD_ART[a]);
    if (!world) throw new Error(`Name a world: ${Object.keys(WORLD_ART).join(", ")}`);
    const onlyAt = args.indexOf("--only");
    const only = onlyAt >= 0 ? args[onlyAt + 1].split(",") : null;
    const force = args.includes("--force");
    const todo = Object.entries(WORLD_ART[world]).filter(([n]) => (!only || only.includes(n)) && (force || !isDone(n)));
    if (!todo.length) return console.log("Nothing missing.");
    const key = process.env.APIFRAME_API_KEY;
    if (!key) throw new Error("APIFRAME_API_KEY isn't set.");
    const started = Date.now();
    const log = (m) => console.log(`[${Math.round((Date.now() - started) / 1000)}s] ${m}`);
    log(`making ${todo.map(([n]) => n).join(", ")}`);
    const results = await Promise.all(todo.map(([n, spec]) => make(n, spec, key, log).catch((e) => (log(`✗ ${n}: ${e.message}`), false))));
    log(`done: ${results.filter(Boolean).length} of ${todo.length}. Pick one of each with --pick <name>=<n>.`);
}

main().catch((e) => {
    console.error(e.message);
    process.exit(1);
});
