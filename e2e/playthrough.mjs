// End-to-end checks against the built game (dist/). Starts its own preview server.
//
//   npm run build && npm run e2e
//   E2E_SEED=12345 npm run e2e      (replay a run exactly; failures print their seed)
//
// 1. Smoke: normal mode. Every image loads, the title screen draws, and a real mouse click on
//    "Choose an industry" opens the Industry menu.
// 2. Playthrough: ?auto=SEED mode picks seeded random answers and closes panels by itself. Plays
//    the tutorial, every district (card, case, Driver Detective), the finale, the rank screen and
//    the quiz.
//
// Any page error, console error or failed request fails the run. Screenshots and the auto log are
// written to e2e-output/ (CI keeps them for a week).
import { mkdirSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { chromium } from "playwright";
import { preview } from "vite";

const OUT = "e2e-output";
mkdirSync(OUT, { recursive: true });

const SEED = Number.parseInt(process.env.E2E_SEED ?? "", 10) >>> 0 || Math.floor(Math.random() * 2 ** 31);

function freePort() {
    return new Promise((resolve, reject) => {
        const srv = createServer();
        srv.on("error", reject);
        srv.listen(0, "127.0.0.1", () => {
            const { port } = srv.address();
            srv.close(() => resolve(port));
        });
    });
}

/** Serves dist/ in this same process, so closing it can't leave a stray server holding the run open. */
async function startServer() {
    const port = await freePort();
    const server = await preview({ logLevel: "warn", preview: { host: "127.0.0.1", port, strictPort: true, open: false } });
    return { url: `http://127.0.0.1:${port}/`, stop: () => server.close() };
}

/** Collects every error the page reports. */
function watch(page) {
    const errors = [];
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
    page.on("requestfailed", (r) => errors.push(`request failed: ${r.url()} (${r.failure()?.errorText})`));
    page.on("response", (r) => r.status() >= 400 && errors.push(`HTTP ${r.status()}: ${r.url()}`));
    return errors;
}

async function waitFor(page, fn, label, ms = 60000, arg) {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
        if (await page.evaluate(fn, arg)) return;
        await page.waitForTimeout(200);
    }
    await page.screenshot({ path: `${OUT}/timeout.png` }).catch(() => {});
    throw new Error(`timed out waiting for: ${label}`);
}

const placeIdle = (id) => {
    const s = window.__game?.scene.getScene("Place");
    return !!s && s.scene.isActive() && s.place?.id === id && !s.busy;
};
/**
 * Switches scene like the game does: stops every running scene first. (game.scene.start alone leaves the old scene
 * running on top, where it can catch clicks meant for the new one.)
 */
const goScene = ([key, data]) => {
    const g = window.__game;
    for (const sc of g.scene.getScenes(true)) if (sc.scene.key !== key) g.scene.stop(sc.scene.key);
    g.scene.start(key, data);
};
const notBusy = () => !window.__game.scene.getScene("Place").busy;
const saved = () => JSON.parse(localStorage.getItem("casebound-save") || "{}");

async function smoke(browser, url) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 760 } });
    const errors = watch(page);
    await page.goto(url);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await waitFor(page, () => window.__game?.scene.isActive("Title"), "title screen");
    const textures = await page.evaluate(() => window.__game.textures.getTextureKeys().length);
    if (textures < 60) throw new Error(`only ${textures} textures loaded`);
    await page.screenshot({ path: `${OUT}/smoke-title.png` });

    // Click "Choose an industry" the way a player would: find the button's label and click it on the canvas.
    const at = await page.evaluate(() => {
        const scene = window.__game.scene.getScene("Title");
        const find = (list) => {
            for (const o of list) {
                if (o.list) {
                    const r = find(o.list);
                    if (r) return r;
                } else if (o.type === "Text" && o.text === "Choose an industry") return o;
            }
        };
        const label = find(scene.children.list);
        if (!label) return null;
        const b = label.getBounds();
        const rect = window.__game.canvas.getBoundingClientRect();
        const k = rect.width / 1280;
        return { x: rect.left + b.centerX * k, y: rect.top + b.centerY * k };
    });
    if (!at) throw new Error("no Choose an industry button on the title screen");
    await page.mouse.click(at.x, at.y);
    await waitFor(page, () => window.__game.scene.isActive("Industry"), "Industry menu after Choose an industry", 15000);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}/smoke-industry.png` });
    await page.close();
    return errors;
}

/** Industry Practice: title → menu → a ready room → one full Quick Math round (auto answers), saved. */
async function industry(browser, url) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 760 } });
    const errors = watch(page);
    await page.goto(`${url}?auto=${SEED}`);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await waitFor(page, () => window.__game?.scene.isActive("Title"), "title screen");
    await page.evaluate(() => window.__game.scene.getScene("Title").practice());
    await waitFor(page, () => window.__game.scene.isActive("Industry"), "Industry Practice menu");
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${OUT}/industry-menu.png` });
    // Click the first playable tile the way a player would.
    const ready = await page.evaluate(() => {
        const scene = window.__game.scene.getScene("Industry");
        const tile = scene.children.list.find((o) => o.type === "Zone" && o.getData("industry"));
        if (!tile) return null;
        tile.emit("pointerup");
        return tile.getData("industry");
    });
    if (!ready) throw new Error("no playable industry tile");
    // An industry with a world opens its map first: click the HQ's sign to reach the practice room.
    await waitFor(page, () => window.__game.scene.isActive("World") || window.__game.scene.isActive("Place"), `${ready} world or room`);
    if (await page.evaluate(() => window.__game.scene.isActive("World"))) {
        await page.waitForTimeout(400);
        await page.screenshot({ path: `${OUT}/industry-world.png` });
        const sign = await page.evaluate(() => {
            const w = window.__game.scene.getScene("World");
            const p = w.signAt(w.world.hq);
            const r = window.__game.canvas.getBoundingClientRect();
            const k = r.width / 1280;
            return p ? { x: r.left + p.x * k, y: r.top + p.y * k } : null;
        });
        if (!sign) throw new Error(`no HQ sign on the ${ready} world map`);
        await page.mouse.click(sign.x, sign.y);
    }
    await waitFor(page, () => window.__game.scene.isActive("Place") && window.__game.scene.getScene("Place").place?.formulas, `${ready} room`);
    const id = await page.evaluate(() => window.__game.scene.getScene("Place").place.id);
    await waitFor(page, placeIdle, `${id} idle`, 60000, id);
    await page.evaluate(() => {
        const s = window.__game.scene.getScene("Place");
        s.run(() => s.quickMath());
    });
    await waitFor(page, (id) => JSON.parse(localStorage.getItem("casebound-save") || "{}").formulaBest?.[id] !== undefined, "Quick Math score saved", 60000, id);
    await waitFor(page, placeIdle, `${id} idle after Quick Math`, 60000, id);
    // Who Does What: roles, brainstorm and stamp all the way through.
    await page.evaluate(() => {
        const s = window.__game.scene.getScene("Place");
        s.run(() => s.whoDoesWhat());
    });
    await waitFor(page, placeIdle, `${id} idle after Who Does What`, 60000, id);
    const log = await page.evaluate(() => window.__cbLog ?? []);
    if (!log.some((l) => l.includes("Say it in an interview"))) throw new Error("Who Does What did not reach its interview line");
    await page.evaluate(() => {
        const s = window.__game.scene.getScene("Place");
        s.run(() => s.caseDrill());
    });
    await waitFor(page, () => Object.keys(JSON.parse(localStorage.getItem("casebound-save") || "{}").drillBest ?? {}).length > 0, "Case Drill score saved", 60000);
    await waitFor(page, placeIdle, `${id} idle after Case Drill`, 60000, id);
    await page.close();
    return errors;
}

async function playthrough(browser, url) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 760 } });
    const errors = watch(page);
    await page.goto(`${url}?auto=${SEED}`);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await waitFor(page, () => window.__game?.scene.isActive("Title"), "title screen");
    const content = await page.evaluate(() => window.__cbContent);
    if (!content?.districts || !content.worlds?.length) throw new Error("the game did not report its content in test mode");

    await page.evaluate(() => window.__game.scene.getScene("Title").begin());
    await waitFor(page, () => JSON.parse(localStorage.getItem("casebound-save") || "{}").introDone, "intro");
    await waitFor(page, placeIdle, "lobby", 60000, "lobby");
    await page.evaluate(() => {
        const s = window.__game.scene.getScene("Place");
        s.run(() => s.collectCard());
    });
    await waitFor(page, notBusy, "lobby card");
    await page.evaluate(() => {
        const s = window.__game.scene.getScene("Place");
        s.run(() => s.talkToHost());
    });
    await waitFor(page, () => JSON.parse(localStorage.getItem("casebound-save") || "{}").tutorialDone, "tutorial case", 120000);
    await waitFor(page, () => window.__game.scene.isActive("Hub"), "map after tutorial");
    await page.screenshot({ path: `${OUT}/auto-map.png` });

    const results = {};
    // The first district is entered the way a player would: by clicking its building on the town map.
    // (Once every district has moved into an industry world, there are none left to play here.)
    const first = content.districts[0];
    const spot = first && await page.evaluate((id) => {
        // Scroll the island so the area is on screen, then click its sign like a player.
        const p = window.__game.scene.getScene("Hub").focus(id);
        const r = window.__game.canvas.getBoundingClientRect();
        const k = r.width / 1280;
        return p ? { x: r.left + p.x * k, y: r.top + p.y * k } : null;
    }, first);
    await page.waitForTimeout(300);
    if (first) {
        if (!spot) throw new Error(`no map spot for ${first}`);
        await page.mouse.click(spot.x, spot.y);
        await waitFor(page, placeIdle, `enter ${first} from the map`, 60000, first);
    }

    for (const id of content.districts) {
        if (id !== first) await page.evaluate(goScene, ["Place", { id }]);
        await waitFor(page, placeIdle, `enter ${id}`, 60000, id);
        await page.evaluate(() => {
            const s = window.__game.scene.getScene("Place");
            s.run(() => s.collectCard());
        });
        await waitFor(page, notBusy, `card in ${id}`);
        await page.evaluate(() => {
            const s = window.__game.scene.getScene("Place");
            s.run(() => s.talkToHost());
        });
        await waitFor(page, (id) => !!JSON.parse(localStorage.getItem("casebound-save") || "{}").results?.[id], `case in ${id}`, 120000, id);
        await waitFor(page, notBusy, `idle after ${id}`);
        await page.evaluate(() => {
            const s = window.__game.scene.getScene("Place");
            s.run(() => s.detective());
        });
        await waitFor(page, (id) => JSON.parse(localStorage.getItem("casebound-save") || "{}").detectives?.includes(id), `Driver Detective in ${id}`, 60000, id);
        results[id] = (await page.evaluate(saved)).results[id];
        console.log(`  ${id.padEnd(16)} ${results[id].total} / 25`);
    }

    // Industry worlds: open the map, enter the first place by clicking its sign, solve every case, win the finale.
    for (const w of content.worlds) {
        await page.evaluate(goScene, ["World", { world: w.id, from: "hub" }]);
        await waitFor(page, () => window.__game.scene.isActive("World"), `${w.id} world map`);
        await page.waitForTimeout(400);
        await page.screenshot({ path: `${OUT}/auto-world-${w.id}.png` });
        const sign = await page.evaluate((id) => {
            const p = window.__game.scene.getScene("World").signAt(id);
            const r = window.__game.canvas.getBoundingClientRect();
            const k = r.width / 1280;
            return p ? { x: r.left + p.x * k, y: r.top + p.y * k } : null;
        }, w.places[0]);
        if (!sign) throw new Error(`no map sign for ${w.places[0]} in ${w.id}`);
        await page.mouse.click(sign.x, sign.y);
        for (const id of w.places) {
            if (id !== w.places[0]) await page.evaluate(goScene, ["Place", { id }]);
            await waitFor(page, placeIdle, `enter ${id} (${w.id})`, 60000, id);
            await page.evaluate(() => {
                const s = window.__game.scene.getScene("Place");
                if (s.place.card) s.run(() => s.collectCard());
            });
            await waitFor(page, notBusy, `card in ${id}`);
            await page.evaluate(() => {
                const s = window.__game.scene.getScene("Place");
                s.run(() => s.talkToHost());
            });
            await waitFor(page, (id) => !!JSON.parse(localStorage.getItem("casebound-save") || "{}").results?.[id], `case in ${id}`, 120000, id);
            await waitFor(page, notBusy, `idle after ${id}`);
            results[id] = (await page.evaluate(saved)).results[id];
            console.log(`  ${id.padEnd(16)} ${results[id].total} / 25  (${w.id})`);
        }
        await page.evaluate(goScene, ["Place", { id: w.hq }]);
        await waitFor(page, placeIdle, `${w.id} HQ`, 60000, w.hq);
        await page.evaluate(() => {
            const s = window.__game.scene.getScene("Place");
            s.run(() => s.worldFinale());
        });
        await waitFor(page, (id) => (JSON.parse(localStorage.getItem("casebound-save") || "{}").worldsDone ?? []).includes(id), `${w.id} finale`, 120000, w.id);
        await waitFor(page, notBusy, `idle after ${w.id} finale`);
    }

    await page.evaluate(goScene, ["Place", { id: "doors" }]);
    await waitFor(page, () => JSON.parse(localStorage.getItem("casebound-save") || "{}").finaleDone, "finale", 120000);
    await waitFor(page, placeIdle, "ending and rank screen", 60000, "ending");
    await page.screenshot({ path: `${OUT}/auto-ending.png` });

    await page.evaluate(goScene, ["Place", { id: "doors" }]);
    await waitFor(page, placeIdle, "doors", 60000, "doors");
    await page.evaluate(() => {
        const s = window.__game.scene.getScene("Place");
        const find = (list) => {
            for (const o of list) {
                if (o.list) {
                    const r = find(o.list);
                    if (r) return r;
                } else if (o.texture?.key === "ui_quiz_button") return o;
            }
        };
        find(s.children.list).emit("pointerup");
    });
    await waitFor(page, () => JSON.parse(localStorage.getItem("casebound-save") || "{}").quizBest > 0, "Case Quiz");

    const s = await page.evaluate(saved);
    const log = await page.evaluate(() => window.__cbLog ?? []);
    writeFileSync(`${OUT}/auto-log.txt`, log.join("\n"));
    const checks = [
        [s.cards?.length === content.cards, `${content.cards} Framework Cards (got ${s.cards?.length})`],
        [s.detectives?.length === content.districts.length, `${content.districts.length} Driver Detective solves (got ${s.detectives?.length})`],
        [content.districts.every((id) => s.results?.[id]), `a saved result for every district (got ${Object.keys(s.results ?? {}).join(", ")})`],
        [s.finaleDone === true, "finale done"],
        [content.worlds.every((w) => (s.worldsDone ?? []).includes(w.id)), `every world's finale won (got ${(s.worldsDone ?? []).join(", ")})`],
        [content.worlds.every((w) => w.places.every((id) => s.results?.[id])), "a saved result for every world case"],
        [log.some((l) => l.startsWith("[table] Casebound: your rank")), "rank screen shown"],
    ];
    for (const r of Object.values(s.results ?? {})) checks.push([r.total >= 0 && r.total <= 25, `score in range (got ${r.total})`]);
    const failed = checks.filter(([ok]) => !ok).map(([, what]) => `expected ${what}`);
    await page.close();
    return [...errors, ...failed];
}

const server = await startServer();
const browser = await chromium.launch();
let failures = [];
try {
    console.log("smoke: title, images, Start click");
    failures.push(...(await smoke(browser, server.url)).map((e) => `[smoke] ${e}`));
    console.log("industry: menu, a Quick Math room, one round");
    failures.push(...(await industry(browser, server.url)).map((e) => `[industry] ${e}`));
    console.log(`playthrough: tutorial, every district, finale, quiz (seed ${SEED})`);
    const t0 = Date.now();
    failures.push(...(await playthrough(browser, server.url)).map((e) => `[playthrough] ${e}`));
    console.log(`playthrough took ${Math.round((Date.now() - t0) / 1000)}s`);
} catch (e) {
    failures.push(`crashed: ${e.message}`);
} finally {
    await browser.close().catch(() => {});
    await server.stop().catch(() => {});
}

if (failures.length) {
    console.error(`\n${failures.length} problem(s):`);
    for (const f of failures.slice(0, 40)) console.error(`  ${f}`);
    console.error(`\nReplay this exact run with: E2E_SEED=${SEED} npm run e2e`);
    process.exit(1);
}
console.log("\nall e2e checks passed");
// Exit explicitly: nothing left running should be able to keep CI waiting.
process.exit(0);
