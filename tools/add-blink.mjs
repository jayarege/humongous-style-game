#!/usr/bin/env node
/**
 * Adds an eyes-closed (blink) frame for a character, so it blinks while standing in a room.
 *
 *   npm run art:blink -- reel ~/Downloads/reel-eyes-closed.png
 *   npm run art:blink -- reel reel-closed-eyes.png reel-half-eyes.png --push   closed, then half-closed; commit and push
 *
 * The half-closed picture is optional. With it, the blink eases open, half, closed, half, open.
 *
 * Make the picture in Midjourney's Editor from the character's closed-mouth frame
 * (public/characters/<id>/<id>-closed.png): erase only the eyes and ask for "eyes closed, same character".
 *
 * The script scales the picture to the closed frame, finds where the two differ (the eyes), and blends in only
 * that area, so nothing else on the character can shift or flicker when it blinks. It writes
 * public/characters/<id>/<id>-blink.png and adds the character to src/casebound/blinkFrames.generated.ts.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIST = path.join(ROOT, "src/casebound/blinkFrames.generated.ts");

function readList(name) {
    const m = fs.readFileSync(LIST, "utf8").match(new RegExp(`${name}[^=]*=\\s*\\[([^\\]]*)\\]`));
    return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
}

function writeLists(full, half) {
    const fmt = (ids) => [...new Set(ids)].sort().map((id) => `"${id}"`).join(", ");
    fs.writeFileSync(
        LIST,
        "// Written by tools/add-blink.mjs. Do not edit by hand.\n" +
            "// Characters listed here have an eyes-closed frame (characters/<id>/<id>-blink.png), so they blink while idle.\n" +
            `export const BLINK_FRAMES: readonly string[] = [${fmt(full)}];\n` +
            "// Characters that also have a half-closed frame (characters/<id>/<id>-blink-half.png), for a smoother blink.\n" +
            `export const BLINK_HALF_FRAMES: readonly string[] = [${fmt(half)}];\n`,
    );
}

/** Blends the edited picture into the original only where they differ, inside a feathered ellipse. */
export async function blendBlink(originalPng, editedPng) {
    const orig = await sharp(originalPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = orig.info;
    const edit = await sharp(editedPng).resize(W, H, { fit: "fill" }).ensureAlpha().raw().toBuffer();
    // Where do they differ? Only look at the upper 60% (eyes), and only on the character (not transparent pixels).
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H * 0.6; y++) {
        for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            if (orig.data[i + 3] < 200) continue;
            const d = Math.abs(orig.data[i] - edit[i]) + Math.abs(orig.data[i + 1] - edit[i + 1]) + Math.abs(orig.data[i + 2] - edit[i + 2]);
            if (d > 90) {
                if (x < x0) x0 = x;
                if (x > x1) x1 = x;
                if (y < y0) y0 = y;
                if (y > y1) y1 = y;
            }
        }
    }
    if (x1 < 0) throw new Error("The new picture looks the same as the closed frame. Did the Editor change the eyes?");
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const rx = Math.max(12, ((x1 - x0) / 2) * 1.25), ry = Math.max(10, ((y1 - y0) / 2) * 1.5);
    const out = Buffer.from(orig.data);
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            const d = Math.hypot((x - cx) / rx, (y - cy) / ry);
            if (d >= 1) continue;
            const t = Math.min(1, Math.max(0, (1 - d) / 0.3));
            const m = t * t * (3 - 2 * t);
            const i = (y * W + x) * 4;
            for (let c = 0; c < 3; c++) out[i + c] = Math.round(orig.data[i + c] * (1 - m) + edit[i + c] * m);
        }
    }
    return { png: await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer(), box: [x0, y0, x1, y1] };
}

async function main() {
    const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
    const push = process.argv.includes("--push");
    const [id, file, halfFile] = args;
    if (!id || !file) {
        console.error("Usage: npm run art:blink -- <character> <eyes-closed picture> [half-closed picture]   e.g. npm run art:blink -- reel closed.png half.png");
        process.exit(1);
    }
    const closed = path.join(ROOT, `public/characters/${id}/${id}-closed.png`);
    if (!fs.existsSync(closed)) {
        console.error(`No character "${id}": ${path.relative(ROOT, closed)} doesn't exist.`);
        process.exit(1);
    }
    const resolve = (f) => {
        const p = path.resolve(f.replace(/^~/, process.env.HOME ?? "~"));
        if (!fs.existsSync(p)) {
            console.error(`Can't find ${f}.`);
            process.exit(1);
        }
        return p;
    };
    const written = [];
    const { png, box } = await blendBlink(fs.readFileSync(closed), fs.readFileSync(resolve(file)));
    const out = path.join(ROOT, `public/characters/${id}/${id}-blink.png`);
    fs.writeFileSync(out, png);
    written.push(out);
    console.log(`${id}: eyes-closed frame written to ${path.relative(ROOT, out)} (eyes found at ${box.join(", ")})`);
    const half = [...readList("BLINK_HALF_FRAMES")];
    if (halfFile) {
        const h = await blendBlink(fs.readFileSync(closed), fs.readFileSync(resolve(halfFile)));
        const outHalf = path.join(ROOT, `public/characters/${id}/${id}-blink-half.png`);
        fs.writeFileSync(outHalf, h.png);
        written.push(outHalf);
        half.push(id);
        console.log(`${id}: half-closed frame written to ${path.relative(ROOT, outHalf)}`);
    }
    writeLists([...readList("BLINK_FRAMES"), id], half);
    if (push) {
        execFileSync("git", ["add", "--", ...written.map((w) => path.relative(ROOT, w)), path.relative(ROOT, LIST)], { cwd: ROOT, stdio: "inherit" });
        execFileSync("git", ["commit", "-m", `Add blink frames for ${id}`], { cwd: ROOT, stdio: "inherit" });
        execFileSync("git", ["pull", "--rebase"], { cwd: ROOT, stdio: "inherit" });
        execFileSync("git", ["push"], { cwd: ROOT, stdio: "inherit" });
        console.log(`Pushed. ${id} now blinks in the game.`);
    } else {
        console.log("Not committed. Add --push to commit and push, or tell Claude.");
    }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main().catch((e) => {
        console.error(e.message);
        process.exit(1);
    });
}
