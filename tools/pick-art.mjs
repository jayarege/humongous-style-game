#!/usr/bin/env node
/**
 * Keeps your chosen option for each industry room, deletes the rest, turns the rooms on in the game, and uploads
 * everything to GitHub in one go.
 *
 *   npm run art:pick -- pe=2 media=3 utilities=1 tech=4
 *   npm run art:pick -- pe=2 --no-push        same, but only commits (no push)
 *
 * For each room=number: public/art/rooms/industry_<room>_<number>.webp becomes industry_<room>.webp, the other
 * options (_1 to _4) are deleted, and the room is added to src/casebound/content/industryArt.generated.ts, which
 * makes it playable from the Industry Practice menu. Then it commits, pulls in anything pushed meanwhile, and pushes.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOMS_DIR = path.join(ROOT, "public/art/rooms");
const LIST = path.join(ROOT, "src/casebound/content/industryArt.generated.ts");
const KNOWN = [
    "automotive", "retail", "energy", "finserv", "healthcare", "manufacturing", "media",
    "nonprofit", "pharma", "pe", "restaurant", "tech", "telecom", "utilities",
];

const rel = (p) => path.relative(ROOT, p);
const git = (...args) => execFileSync("git", args, { cwd: ROOT, stdio: "inherit" });

function readList() {
    const m = fs.readFileSync(LIST, "utf8").match(/=\s*\[([^\]]*)\]/);
    return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
}

function writeList(ids) {
    const sorted = [...new Set(ids)].sort();
    fs.writeFileSync(
        LIST,
        "// Written by tools/pick-art.mjs. Industry rooms whose background is in public/art/rooms/industry_<id>.webp.\n" +
            "// Each id listed here becomes a playable Industry Practice room. Edit by running `npm run art:pick`, not by hand.\n" +
            `export const INDUSTRY_ART: string[] = [${sorted.map((id) => `"${id}"`).join(", ")}];\n`,
    );
}

function main() {
    const args = process.argv.slice(2);
    const push = !args.includes("--no-push");
    const picks = args.filter((a) => a.includes("="));
    if (!picks.length) {
        console.error("Usage: npm run art:pick -- pe=2 media=3   (room=option number, 1 to 4)");
        process.exit(1);
    }

    const changed = [];
    const done = [];
    for (const pick of picks) {
        const [room, numText] = pick.split("=");
        const n = Number(numText);
        if (!KNOWN.includes(room)) {
            console.error(`"${room}" isn't an industry room. Use one of: ${KNOWN.join(", ")}`);
            process.exit(1);
        }
        if (![1, 2, 3, 4].includes(n)) {
            console.error(`${pick}: the option number must be 1, 2, 3 or 4.`);
            process.exit(1);
        }
        const chosen = path.join(ROOMS_DIR, `industry_${room}_${n}.webp`);
        const final = path.join(ROOMS_DIR, `industry_${room}.webp`);
        if (!fs.existsSync(chosen)) {
            console.error(`${rel(chosen)} doesn't exist. Run npm run art:mj -- --only ${room} first, or check the number.`);
            process.exit(1);
        }
        fs.renameSync(chosen, final);
        changed.push(rel(final));
        for (let i = 1; i <= 4; i++) {
            const other = path.join(ROOMS_DIR, `industry_${room}_${i}.webp`);
            if (fs.existsSync(other)) fs.unlinkSync(other);
        }
        done.push(room);
        console.log(`${room}: kept option ${n} as ${rel(final)}, deleted the rest`);
    }

    writeList([...readList(), ...done]);
    changed.push(rel(LIST));

    git("add", "--", ...changed);
    git("commit", "-m", `Add industry room backgrounds: ${done.join(", ")}`);
    if (push) {
        // Someone else may have pushed meanwhile: bring that in first, so the push isn't rejected.
        git("pull", "--rebase");
        git("push");
        console.log(`\nPushed. ${done.join(", ")} ${done.length === 1 ? "is" : "are"} now playable from Industry Practice.`);
    } else {
        console.log("\nCommitted. Run git push when you're ready.");
    }
}

main();
