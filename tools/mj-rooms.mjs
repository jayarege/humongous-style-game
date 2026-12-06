#!/usr/bin/env node
/**
 * Makes the 14 industry backgrounds with Midjourney through APIFRAME (an unofficial Midjourney API that runs on
 * its own accounts, so your Midjourney subscription is never involved). One command, no clicking.
 *
 *   npm run art:mj -- --only healthcare      try one room first (recommended)
 *   npm run art:mj                           every room that doesn't have options yet
 *   npm run art:mj -- --only pe --force      redo one room
 *   npm run art:mj -- --list                 what's done, what's left
 *
 * Needs APIFRAME_API_KEY (Codespaces secret). Each room comes back as 4 options, saved as
 * public/art/rooms/industry_<name>_1.webp through _4.webp at 1920x1080. Keep one per room with
 * `npm run art:pick -- <name>=<number>`, which also turns the room on in the game and pushes it.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public/art/rooms");
const API = "https://api.apiframe.ai/v2";
const SREF = "https://raw.githubusercontent.com/jayarege/humongous-style-game/main/docs/references/runway_row.jpg";
const STYLE =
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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const optionPath = (name, n) => path.join(OUT_DIR, `industry_${name}_${n}.webp`);
const finalPath = (name) => path.join(OUT_DIR, `industry_${name}.webp`);
const isDone = (name) => fs.existsSync(finalPath(name)) || fs.existsSync(optionPath(name, 1));

async function api(method, url, key, body) {
    const res = await fetch(url, {
        method,
        headers: { "X-API-Key": key, "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    let json;
    try {
        json = JSON.parse(text);
    } catch {
        json = { raw: text };
    }
    if (!res.ok) throw new Error(`APIFRAME said ${res.status}: ${text.slice(0, 400)}`);
    return json;
}

async function makeRoom(name, key) {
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
            for (let i = 0; i < urls.length; i++) {
                const img = Buffer.from(await (await fetch(urls[i])).arrayBuffer());
                await sharp(img).resize(1920, 1080, { fit: "cover" }).webp({ quality: 86 }).toFile(optionPath(name, i + 1));
            }
            return { count: urls.length, credits: j.creditCost };
        }
        if (j.status === "FAILED") throw new Error(`Job failed: ${JSON.stringify(j.error || j).slice(0, 400)}`);
        if (Date.now() - started > TIMEOUT_MS) throw new Error(`Still not done after 10 minutes (job ${id}).`);
        if (j.progress !== undefined && j.progress !== last) {
            last = j.progress;
            process.stdout.write(`  ${name}: ${j.status} ${j.progress}%\n`);
        }
    }
}

async function main() {
    const args = process.argv.slice(2);
    const force = args.includes("--force");
    const onlyAt = args.indexOf("--only");
    const only = onlyAt >= 0 ? args[onlyAt + 1] : null;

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

    let totalCredits = 0;
    const failed = [];
    for (const name of todo) {
        console.log(`Making ${name} (${ROOMS[name]})...`);
        try {
            const { count, credits } = await makeRoom(name, key);
            if (credits) totalCredits += credits;
            console.log(`  saved ${count} options as industry_${name}_1..${count}.webp${credits ? ` (${credits} credits)` : ""}`);
        } catch (e) {
            console.log(`  FAILED: ${e.message}`);
            failed.push(name);
            if (/40[123]/.test(e.message)) {
                console.log("  Stopping: that looks like a key or credits problem, so the rest would fail too.");
                break;
            }
        }
    }

    console.log(`\nDone.${totalCredits ? ` Used ${totalCredits} credits.` : ""}`);
    if (failed.length) console.log(`Failed: ${failed.join(", ")}. Run again to retry just those.`);
    console.log("Open public/art/rooms to compare the options, then keep one per room with: npm run art:pick -- pe=2 media=3 ...");
}

main().catch((e) => {
    console.error(e.message);
    process.exit(1);
});
