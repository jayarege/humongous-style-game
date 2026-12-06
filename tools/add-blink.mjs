#!/usr/bin/env node
/**
 * Adds an eyes-closed (blink) frame for a character, so it blinks while standing in a room.
 *
 *   npm run art:blink -- reel ~/Downloads/reel-eyes-closed.png
 *   npm run art:blink -- reel reel-closed-eyes.png reel-half-eyes.png --push   closed, then half-closed; commit and push
 *
 * The half-closed picture is optional. With it, the blink eases open, half, closed, half, open.
 *
 * Make the picture from the character's closed-mouth frame (public/characters/<id>/<id>-closed.png) in any editor:
 * Midjourney's Editor (erase only the eyes), or Nano Banana / Gemini ("close the eyes, change nothing else").
 *
 * The script lines the picture up with the closed frame (editors often redraw at another size and on a solid
 * background), finds where the two really differ (the eyes), and blends in only that area, so nothing else on the character can shift or flicker when it blinks. It writes
 * public/characters/<id>/<id>-blink.png and adds the character to src/casebound/blinkFrames.generated.ts.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIST = path.join(ROOT, "src/casebound/blinkFrames.generated.ts");

export function readList(name) {
    const m = fs.readFileSync(LIST, "utf8").match(new RegExp(`${name}[^=]*=\\s*\\[([^\\]]*)\\]`));
    return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
}

export function writeLists(full, half) {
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

/** Bounding box of the character in an RGBA buffer: opaque pixels, or pixels unlike the corner color if there's no transparency. */
function contentBox(data, W, H) {
    const px = (x, y) => (y * W + x) * 4;
    const corners = [px(0, 0), px(W - 1, 0), px(0, H - 1), px(W - 1, H - 1)];
    const transparent = corners.every((i) => data[i + 3] < 20);
    const bg = [0, 1, 2].map((c) => corners.map((i) => data[i + c]).sort((p, q) => p - q)[1]);
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            const i = px(x, y);
            const on = transparent
                ? data[i + 3] > 40
                : Math.abs(data[i] - bg[0]) + Math.abs(data[i + 1] - bg[1]) + Math.abs(data[i + 2] - bg[2]) > 60;
            if (!on) continue;
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
            if (y < y0) y0 = y;
            if (y > y1) y1 = y;
        }
    }
    return x1 < 0 ? [0, 0, W, H] : [x0, y0, x1 + 1, y1 + 1];
}

/**
 * Lines the edited picture up with the original. AI editors often redraw the whole picture at another size and on a
 * solid background, so: crop the edit to the character, stretch it over the original character's box, then nudge
 * it a few pixels each way to wherever it matches best.
 */
async function alignEdit(orig, W, H, editedPng) {
    const e = await sharp(editedPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const [ex0, ey0, ex1, ey1] = contentBox(e.data, e.info.width, e.info.height);
    const [ox0, oy0, ox1, oy1] = contentBox(orig, W, H);
    const fitted = await sharp(editedPng)
        .ensureAlpha()
        .extract({ left: ex0, top: ey0, width: ex1 - ex0, height: ey1 - ey0 })
        .resize(ox1 - ox0, oy1 - oy0, { fit: "fill" })
        .raw()
        .toBuffer();
    const fw = ox1 - ox0, fh = oy1 - oy0;
    const sample = (dx, dy) => {
        let sum = 0, n = 0;
        for (let y = oy0; y < oy1; y += 3) {
            for (let x = ox0; x < ox1; x += 3) {
                const i = (y * W + x) * 4;
                if (orig[i + 3] < 200) continue;
                const fx = x - ox0 - dx, fy = y - oy0 - dy;
                if (fx < 0 || fy < 0 || fx >= fw || fy >= fh) continue;
                const j = (fy * fw + fx) * 4;
                sum += Math.abs(orig[i] - fitted[j]) + Math.abs(orig[i + 1] - fitted[j + 1]) + Math.abs(orig[i + 2] - fitted[j + 2]);
                n++;
            }
        }
        return n ? sum / n : Infinity;
    };
    // The edit's own background (flood-filled in from its border), so a redrawn outline that sits a few pixels
    // inside the original's never lets background color into the character.
    const ebg = [0, 1, 2].map((c) => [0, (fw - 1) * 4, (fh - 1) * fw * 4, ((fh - 1) * fw + fw - 1) * 4].map((i) => fitted[i + c]).sort((p, q) => p - q)[1]);
    const isBg = (j) => fitted[j + 3] < 40 || Math.abs(fitted[j] - ebg[0]) + Math.abs(fitted[j + 1] - ebg[1]) + Math.abs(fitted[j + 2] - ebg[2]) < 60;
    const bgMask = new Uint8Array(fw * fh);
    const stack = [];
    for (let x = 0; x < fw; x++) stack.push(x, (fh - 1) * fw + x);
    for (let y = 0; y < fh; y++) stack.push(y * fw, y * fw + fw - 1);
    while (stack.length) {
        const k = stack.pop();
        if (bgMask[k] || !isBg(k * 4)) continue;
        bgMask[k] = 1;
        const x = k % fw, y = (k - x) / fw;
        if (x > 0) stack.push(k - 1);
        if (x < fw - 1) stack.push(k + 1);
        if (y > 0) stack.push(k - fw);
        if (y < fh - 1) stack.push(k + fw);
    }
    let best = [0, 0], bestScore = sample(0, 0);
    for (let dy = -8; dy <= 8; dy++) {
        for (let dx = -8; dx <= 8; dx++) {
            const s = sample(dx, dy);
            if (s < bestScore) [best, bestScore] = [[dx, dy], s];
        }
    }
    const out = Buffer.from(orig);
    const bg = new Uint8Array(W * H).fill(1);
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            const fx = x - ox0 - best[0], fy = y - oy0 - best[1];
            if (fx < 0 || fy < 0 || fx >= fw || fy >= fh) continue;
            const i = (y * W + x) * 4, j = (fy * fw + fx) * 4;
            bg[y * W + x] = bgMask[fy * fw + fx];
            out[i] = fitted[j];
            out[i + 1] = fitted[j + 1];
            out[i + 2] = fitted[j + 2];
        }
    }
    return { rgb: out, bg };
}

/** Shrinks a 0/1 mask by one pixel, so thin lines (outlines that moved a little) disappear and solid areas remain. */
function erode(mask, W, H) {
    const out = new Uint8Array(mask.length);
    for (let y = 1; y < H - 1; y++) {
        for (let x = 1; x < W - 1; x++) {
            const i = y * W + x;
            out[i] = mask[i] & mask[i - 1] & mask[i + 1] & mask[i - W] & mask[i + W];
        }
    }
    return out;
}

/** How face frames are saved: a 256-colour palette PNG, about 4 times smaller with no visible difference. */
export const PNG_OPTIONS = { palette: true, quality: 95, effort: 10, dither: 0.6 };

/**
 * Blends the edited picture into the original only around the eyes, inside a feathered ellipse.
 * Works with pictures from an editor that only touched the eyes (Midjourney Editor) and with ones that redrew the
 * whole character (Nano Banana, Gemini): the edit is lined up first, and thin differences along outlines are ignored,
 * so only the solid change (the eyes) counts.
 */
export async function blendBlink(originalPng, editedPng, { from = 0, to = 0.6, what = "eyes" } = {}) {
    const orig = await sharp(originalPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = orig.info;
    const { rgb: edit, bg } = await alignEdit(orig.data, W, H, editedPng);
    let mask = new Uint8Array(W * H);
    for (let y = Math.floor(H * from); y < H * to; y++) {
        for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            if (orig.data[i + 3] < 200 || bg[y * W + x]) continue;
            const d = Math.abs(orig.data[i] - edit[i]) + Math.abs(orig.data[i + 1] - edit[i + 1]) + Math.abs(orig.data[i + 2] - edit[i + 2]);
            if (d > 90) mask[y * W + x] = 1;
        }
    }
    for (let k = 0; k < 4; k++) mask = erode(mask, W, H);
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            if (!mask[y * W + x]) continue;
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
            if (y < y0) y0 = y;
            if (y > y1) y1 = y;
        }
    }
    if (x1 < 0) throw new Error("The new picture looks the same as the closed frame. Did the ${what} change?");
    // Erosion trimmed 4px off each side of the changed area; put it back.
    x0 = Math.max(0, x0 - 4); y0 = Math.max(0, y0 - 4); x1 = Math.min(W - 1, x1 + 4); y1 = Math.min(H - 1, y1 + 4);
    if (x1 - x0 > W * 0.7 || y1 - y0 > H * 0.4) {
        throw new Error(`The change covers too much of the character (${x0}, ${y0}, ${x1}, ${y1}), not just the ${what}. Try another picture.`);
    }
    // Fully replace everything inside the changed box (so no trace of the old eyes or mouth is left), fading out over a few
    // pixels around it. Never copy the edit's background over the character.
    const FEATHER = 10;
    const out = Buffer.from(orig.data);
    for (let y = Math.max(0, y0 - FEATHER); y <= Math.min(H - 1, y1 + FEATHER); y++) {
        for (let x = Math.max(0, x0 - FEATHER); x <= Math.min(W - 1, x1 + FEATHER); x++) {
            if (bg[y * W + x]) continue;
            const d = Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1)) / FEATHER;
            if (d >= 1) continue;
            const t = 1 - d;
            const m = t * t * (3 - 2 * t);
            const i = (y * W + x) * 4;
            for (let c = 0; c < 3; c++) out[i + c] = Math.round(orig.data[i + c] * (1 - m) + edit[i + c] * m);
        }
    }
    return { png: await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png(PNG_OPTIONS).toBuffer(), box: [x0, y0, x1, y1] };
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
