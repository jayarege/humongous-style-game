import Phaser from "phaser";
import { bindSpeaker, conversation } from "../../dialogue/talk";
import { openBoard, type BoardHandle, type BoardOptions } from "../boardUi";
import { runCase, type CaseCtx, type ClaudeTurns } from "../caseRunner";
import { CASES } from "../content/cases";
import { DISTRICTS, PLACES } from "../content/places";
import { MYSTERIES } from "../content/minigames";
import { FAST_SECONDS, INDUSTRY_ROOMS, ROUND } from "../content/formulas";
import { PICK, PLAYERS } from "../content/players";
import { BUCKET_PICKS, pickDrill } from "../content/drills";
import { exhibitChoice, exhibitView } from "../chart";
import { askTyped, claudeSample, grade, matchQuestion, openingTurn, type OpeningTurn, type Sample, type Step } from "../interviewer";
import type { Drill } from "../content/drills";
import { commit, cardSpot, save } from "../save";
import type { CaseResult, L, PlaceDef } from "../types";
import { addText, AUTO, autoLog, choose, CLOSE_SIZE, closePanels, confirmLeave, FONT, Leave, makeButton, makePanel, notice, stars, tablePanel, toast, type ChooseOptions } from "../ui";
import { runDoors, runRooftop, runEnding } from "./finale";
import { rand } from "../rng";
import { bringPropToLife, bringToLife } from "../alive";
import { worldOf } from "../content/worlds";
import { runWorldFinale } from "./worldFinale";
import { worldSolved } from "./WorldScene";

type Img = Phaser.GameObjects.Image;

const FEET = 708;
/** Most back-and-forth turns in a case opening with Claude before the case moves on. */
const OPENING_TURNS = 6;

const HOST_NAMES: Record<string, string> = {
    barnaby: "Barnaby",
    helga: "Helga",
    plum: "Plum",
    quill: "Quill",
    duke: "the Duke",
    okafor: "Okafor",
    moss: "Moss",
    fizz: "Fizz",
    reel: "Reel",
};

/**
 * One scene class for every location. Started with `{ id }` from places.ts: draws the room, puts Wren, Gus and the
 * host in it, makes the props clickable, and runs that place's script.
 */
/** Where each suspect card's scroll banner sits, as a share of the card's height. */
const BANNER_CENTER: Record<string, number> = { Price: 0.846, Volume: 0.865, Mix: 0.822, Cost: 0.851 };

export class PlaceScene extends Phaser.Scene implements CaseCtx {
    place!: PlaceDef;
    wren?: Img;
    gus?: Img;
    host?: Img;
    blank?: Img;
    private busy = false;
    private clicks = new Map<string, number>();
    private propImages = new Map<string, Img>();
    private exhibit?: Img;
    private card?: Img;

    constructor() {
        super("Place");
    }

    create(data: { id: string }): void {
        this.place = PLACES[data.id] ?? PLACES.lobby;
        this.busy = false;
        this.clicks.clear();
        this.propImages.clear();
        this.exhibit = undefined;
        this.card = undefined;
        this.blank = undefined;
        const p = this.place;

        this.add.image(0, 0, p.bg).setOrigin(0, 0).setDisplaySize(1280, 720);

        for (const prop of p.props) {
            const img = this.add.image(prop.x, prop.y, prop.key).setScale(prop.scale).setDepth(2);
            img.setInteractive({ useHandCursor: true, pixelPerfect: true, alphaTolerance: 10 });
            img.on("pointerup", () => this.clickProp(prop.id));
            this.propImages.set(prop.id, img);
            // Talking props (the mug, the cabinet) have faces: they breathe and blink too.
            const talking = /^talk_(.+)_still$/.exec(prop.key);
            if (talking) bringPropToLife(this, img, talking[1]);
        }

        if (p.host) {
            this.host = this.add
                .image(p.host.x, p.host.y ?? FEET, p.host.key)
                .setOrigin(0.5, 1)
                .setScale(p.host.scale ?? 0.5)
                .setDepth(5)
                .setInteractive({ useHandCursor: true, pixelPerfect: true, alphaTolerance: 10 });
            this.host.on("pointerup", () => this.run(() => this.talkToHost()));
        } else {
            this.host = undefined;
        }
        this.wren = this.add.image(p.wrenX, FEET, "char_wren_closed").setOrigin(0.5, 1).setScale(0.5).setDepth(6);
        this.gus = p.gusX !== undefined ? this.add.image(p.gusX, FEET, "char_gus_closed").setOrigin(0.5, 1).setScale(0.36).setDepth(6) : undefined;
        // Idle life: breathing, a faint sway and blinking (where an eyes-closed frame exists).
        bringToLife(this, this.wren, "wren");
        if (this.gus) bringToLife(this, this.gus, "gus");
        if (this.host && p.host?.key.startsWith("char_")) bringToLife(this, this.host, p.host.speaker);
        const hostProp = p.host && /^talk_(.+)_still$/.exec(p.host.key);
        if (this.host && hostProp) bringPropToLife(this, this.host, hostProp[1]); // the Vending Oracle

        // Every speaker gets a binding, so a stale sprite from the last room never flaps.
        bindSpeaker(this, "wren", () => this.wren);
        bindSpeaker(this, "gus", () => this.gus);
        for (const id of ["oracle", "barnaby", "helga", "plum", "quill", "duke", "okafor", "moss", "fizz", "reel"]) {
            bindSpeaker(this, id, () => (p.host?.speaker === id ? this.host : undefined));
        }
        bindSpeaker(this, "blank", () => this.blank);
        bindSpeaker(this, "exhibit", () => this.exhibit);
        bindSpeaker(this, "mug", () => this.propImages.get("mug"));
        bindSpeaker(this, "cabinet", () => this.propImages.get("cabinet"));

        this.placeCard();
        this.placeExhibit();
        this.topBar();
        this.cameras.main.fadeIn(350, 0, 0, 0);
        this.run(() => this.onEnter());
    }

    // ---------- CaseCtx ----------

    talk(lines: readonly L[]): Promise<void> {
        const clean = lines.map(([s, t]) => [s, t.replace(/\*/g, "")] as const);
        if (AUTO) {
            for (const [sp, t] of clean) autoLog.push(`${sp}: ${t}`);
            return new Promise((r) => this.time.delayedCall(1, r));
        }
        return conversation(this, clean);
    }

    /**
     * Clicking someone or something shouldn't commit you to a whole activity: asks first, with "Not now" to back out.
     * Always yes in ?auto test mode, which answers menus at random.
     */
    async confirmStart(title: string, prompt: string, yes: string): Promise<boolean> {
        if (AUTO) return true;
        const [pick] = await this.choose({ title, prompt, options: [yes, "Not now"], keepOrder: true, close: "back" });
        return pick === 0;
    }

    choose(o: ChooseOptions): Promise<number[]> {
        return choose(this, o);
    }

    notice(title: string, body: string, button?: string, width?: number): Promise<void> {
        return notice(this, title, body, button, width);
    }

    openBoard(o: BoardOptions): BoardHandle {
        return openBoard(this, o);
    }

    // ---------- flow helpers ----------

    /** Runs one script at a time; clicks while busy are ignored. */
    run(fn: () => Promise<void>): void {
        if (this.busy) return;
        this.busy = true;
        fn()
            .catch((e) => {
                // The player closed a choice with its X: drop the activity, unsaved, and leave the room as it was.
                if (e instanceof Leave) return closePanels(this);
                console.error("[casebound] script failed", e);
            })
            .finally(() => {
                this.busy = false;
            });
    }

    go(id: string): void {
        this.cameras.main.fadeOut(300, 0, 0, 0);
        this.cameras.main.once("camerafadeoutcomplete", () => this.scene.restart({ id }));
    }

    toMap(): void {
        this.cameras.main.fadeOut(300, 0, 0, 0);
        this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("Hub"));
    }

    private topBar(): void {
        const s = save();
        const title = this.add
            .text(20, 16, this.place.title, {
                fontFamily: FONT,
                fontSize: "22px",
                fontStyle: "bold",
                color: "#fff6e0",
                backgroundColor: "#3b2a5ccc",
                padding: { x: 12, y: 6 },
            })
            .setDepth(9000);
        const world = worldOf(this.place.id);
        if (world) {
            // Every place in an industry world goes back to that world's map.
            const bar = this.add.container(0, 0).setDepth(9000);
            makeButton(this, bar, 20 + title.width + 12, 12, 110, "Map", () => {
                if (this.busy) return;
                this.cameras.main.fadeOut(300, 0, 0, 0);
                this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("World", { world: world.id }));
            }, { center: true, fontSize: 18, fill: 0xffd23f });
            return;
        }
        if (this.place.formulas) {
            const bar = this.add.container(0, 0).setDepth(9000);
            makeButton(this, bar, 20 + title.width + 12, 12, 150, "Industries", () => {
                if (this.busy) return;
                this.cameras.main.fadeOut(300, 0, 0, 0);
                this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("Industry", { from: s.tutorialDone ? "hub" : "title" }));
            }, { center: true, fontSize: 18, fill: 0xffd23f });
            return;
        }
        const canMap = s.tutorialDone && !["office", "landing", "rooftop", "ending"].includes(this.place.id);
        if (canMap) {
            const bar = this.add.container(0, 0).setDepth(9000);
            makeButton(this, bar, 20 + title.width + 12, 12, 110, "Map", () => {
                if (!this.busy) this.toMap();
            }, { center: true, fontSize: 18, fill: 0xffd23f });
        }
    }

    // ---------- props, cards, Exhibit A ----------

    private clickProp(id: string): void {
        this.run(async () => {
            const prop = this.place.props.find((x) => x.id === id);
            if (!prop) return;
            // The district's data prop (a spreadsheet, a gauge) is where Exhibit A's mystery lives.
            if (id === this.place.exhibitProp) {
                if (this.exhibit) {
                    if (await this.confirmStart("Exhibit A", "Solve Exhibit A's mystery?", "Solve the mystery")) await this.detective();
                    return;
                }
                if (!save().results[this.place.id] && !this.clicks.has(id)) {
                    this.clicks.set(id, 0);
                    await this.talk([["gus", "There's a mystery hiding in those numbers. Crack the case first, then click here again."]]);
                    return;
                }
            }
            const n = this.clicks.get(id) ?? 0;
            this.clicks.set(id, n + 1);
            const line = prop.lines[Math.min(n, prop.lines.length - 1)];
            const speaker = id === "mug" || id === "cabinet" ? id : `prop:${id}`;
            if (line.startsWith("*")) {
                if (id === "suitcase") this.propImages.get(id)?.setTexture("prop_suitcase_open_robot");
                await this.talk([["narrator", line]]);
            } else {
                await this.talk([[speaker, line]]);
            }
        });
    }

    private placeCard(): void {
        const c = this.place.card;
        if (!c || save().cards.includes(this.place.id)) return;
        const spot = cardSpot(this.place.id) === 0 ? c.a : c.b;
        this.card = this.add.image(spot.x, spot.y, "ui_card_plain").setScale(0.09).setAngle(-12).setDepth(4);
        this.card.setInteractive({ useHandCursor: true });
        this.tweens.add({ targets: this.card, angle: 8, duration: 900, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
        this.card.on("pointerup", () => this.run(() => this.collectCard()));
    }

    private async collectCard(): Promise<void> {
        const c = this.place.card;
        if (!c || !this.card) return;
        const s = save();
        this.card.destroy();
        this.card = undefined;
        s.cards.push(this.place.id);
        commit();
        const n = s.cards.length;
        const intro: L =
            n === 1
                ? ["gus", "Ooh, a card! Hold still, I'm putting a box around it."]
                : n === 9
                  ? ["gus", "A full album. Nine boxes. My best work."]
                  : ["gus", "Another one for the album."];
        if (this.gus) await this.talk([intro, ["gus", `It says: "${c.text}"`]]);
        else await this.talk([["narrator", `Framework Card ${n} of 9: "${c.text}"`]]);
        toast(this, `Framework Cards: ${n} / 9`);
    }

    private placeExhibit(): void {
        const p = this.place;
        if (!p.exhibit || !save().results[p.id] || save().detectives.includes(p.id)) return;
        this.exhibit = this.add.image(p.exhibit.x, p.exhibit.y, "talk_exhibit_a_still").setScale(0.26).setDepth(3);
        this.exhibit.setInteractive({ useHandCursor: true });
        this.tweens.add({ targets: this.exhibit, y: p.exhibit.y - 6, duration: 1100, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
        bringPropToLife(this, this.exhibit, "exhibit_a", { move: false }); // it already floats; just blink
        this.exhibit.on("pointerup", () =>
            this.run(async () => {
                if (await this.confirmStart("Exhibit A", "Solve Exhibit A's mystery?", "Solve the mystery")) await this.detective();
            }),
        );
    }

    private async detective(): Promise<void> {
        const idx = DISTRICTS.indexOf(this.place.id);
        const m = MYSTERIES[Math.max(0, idx) % MYSTERIES.length];
        const order = [0, 1, 2].sort(() => rand() - 0.5);
        const clues = order.map((i) => m.clues[i]);
        await this.talk([["exhibit", "Something moved my numbers. Read my title first. Then my axes. Then tell me who did it."]]);
        const clueText = clues.map((c, i) => `Clue ${i + 1}: ${c}`).join("\n");
        let firstTry = true;
        const tried = new Set<string>();
        for (;;) {
            const suspect = await this.pickSuspect(m.title, clueText, tried);
            if (suspect === m.culprit) break;
            firstTry = false;
            tried.add(suspect);
            await this.talk([["exhibit", "Interesting theory. Read the clues again."]]);
        }
        const [proof] = await this.choose({ title: `Who did it? ${m.culprit}.`, prompt: "Which clue proves it?", options: clues });
        const right = order[proof] === m.proof;
        if (right && firstTry) {
            await this.talk([["exhibit", "Case closed. And you read my title. Nobody reads my title."]]);
        } else if (right) {
            await this.talk([["exhibit", "Got there in the end. Case closed."]]);
        } else {
            await this.talk([["exhibit", "Right suspect, wrong evidence. That clue would be true either way."]]);
        }
        const s = save();
        s.detectives.push(this.place.id);
        commit();
        this.exhibit?.destroy();
        this.exhibit = undefined;
        toast(this, `Driver Detective solved (${s.detectives.length} / 8)`);
    }

    /** Four suspect cards in a row; click one. */
    private pickSuspect(title: string, clueText: string, tried: Set<string>): Promise<string> {
        if (AUTO) {
            const left = ["Price", "Volume", "Mix", "Cost"].filter((n) => !tried.has(n));
            const n = left[Math.floor(rand() * left.length)];
            autoLog.push(`[suspect] ${title} -> ${n}`);
            return Promise.resolve(n);
        }
        return new Promise((resolve, reject) => {
            const panel = makePanel(this, 860, () => {
                panel.root.setVisible(false);
                void confirmLeave(this).then((yes) => {
                    if (!yes) return panel.root.setVisible(true);
                    panel.destroy();
                    reject(new Leave());
                });
            });
            const { content, x, top, width } = panel;
            let y = top + 20;
            y += addText(this, content, x + 28, y, width - 56 - CLOSE_SIZE, `Driver Detective: ${title}`, 26, true).height + 8;
            y += addText(this, content, x + 28, y, width - 56, clueText, 19).height + 10;
            y += addText(this, content, x + 28, y, width - 56, "Who did it? Click a suspect.", 20, true).height + 8;
            const names = ["Price", "Volume", "Mix", "Cost"];
            const cw = 150;
            const gap = (width - 56 - cw * 4) / 3;
            names.forEach((n, i) => {
                const cx = x + 28 + i * (cw + gap) + cw / 2;
                const img = this.add.image(cx, y, `ui_suspect_${n.toLowerCase()}`).setOrigin(0.5, 0);
                img.setScale(cw / img.width);
                // Centred on each card's painted scroll banner (measured from the art; they sit at slightly different heights).
                const label = this.add
                    .text(cx, y + img.displayHeight * BANNER_CENTER[n], n.toUpperCase(), {
                        fontFamily: FONT,
                        fontSize: "18px",
                        fontStyle: "bold",
                        color: "#5a2a10",
                    })
                    .setOrigin(0.5, 0.5);
                content.add([img, label]);
                if (tried.has(n)) {
                    img.setAlpha(0.35);
                    label.setAlpha(0.35);
                } else {
                    img.setInteractive({ useHandCursor: true });
                    img.on("pointerover", () => img.setScale((cw / img.width) * 1.05));
                    img.on("pointerout", () => img.setScale(cw / img.width));
                    img.on("pointerup", () => {
                        panel.destroy();
                        resolve(n);
                    });
                }
            });
            y += (cw / 512) * 790 + 16;
            panel.layout(y - top + 10);
        });
    }

    // ---------- hosts and cases ----------

    private async talkToHost(): Promise<void> {
        const p = this.place;
        if (p.formulas) {
            const s = save();
            const drills = Object.keys(s.drillBest).length;
            const games: [string, () => Promise<void>][] = [
                [`Quick Math: ${ROUND} formula questions${s.formulaBest[p.id] !== undefined ? ` (best ${s.formulaBest[p.id]} / ${ROUND})` : ""}`, () => this.quickMath()],
                ...(PLAYERS[p.id] ? [[`Who Does What: the companies behind it${s.stamps.includes(p.id) ? " (stamp earned)" : ""}`, () => this.whoDoesWhat()] as [string, () => Promise<void>]] : []),
                [`Case Drill: a 5-minute casebook case${drills ? ` (${drills} played)` : ""}`, () => this.caseDrill()],
            ];
            // A world's HQ runs its finale once every case there is solved.
            const world = worldOf(p.id);
            if (world && world.hq === p.id && worldSolved(world) === world.places.length) {
                const label = `${world.finale.title}: the finale${s.worldsDone.includes(world.id) ? " (play again)" : ""}`;
                games.unshift([label, () => this.worldFinale()]);
            }
            const [pick] = await this.choose({ title: "What do you want to play?", options: [...games.map((g) => g[0]), "Not now"], keepOrder: true, close: "back" });
            return games[pick]?.[1](); // "Not now" is past the end of the list
        }
        const c = p.caseId ? CASES[p.caseId] : undefined;
        if (!c) return;
        const s = save();
        const done = p.id === "lobby" ? s.tutorialDone : !!s.results[p.id];
        if (done) {
            if (p.doneLines) await this.talk(p.doneLines);
            const [again] = await this.choose({ title: c.title, prompt: "Play this case again for a better score?", options: ["Yes, run it again", "Not now"], close: "back" });
            if (again !== 0) return;
        } else if (!(await this.confirmStart(c.title, "Start this case?", "Start the case"))) {
            return;
        }
        const result = await runCase(this, c);
        await this.showResult(c.title, result);
        if (p.id === "lobby") {
            s.tutorialDone = true;
            commit();
            await this.talk([
                ["gus", "That's the whole loop! Every district out there has a client with a problem just like that."],
                ["gus", `Crack all ${DISTRICTS.length} and we go talk to the Blank Page. And the industry islands each have a whole world of their own.`],
                ["gus", "Oh, and keep an eye out for Framework Cards. They're hidden everywhere."],
            ]);
            this.toMap();
            return;
        }
        const best = s.results[p.id];
        if (!best || result.total > best.total) s.results[p.id] = result;
        commit();
        if (p.id === "foundry") this.propImages.get("oee_gauge")?.setTexture("prop_oee_gauge_70");
        this.placeExhibit();
        if (this.exhibit) await this.talk([["gus", "Psst. Exhibit A showed up on the wall. It's got a mystery for you, if you want it."]]);
    }

    /** Quick Math: three formula questions from this industry room, with the worked math after each answer. */
    private async quickMath(): Promise<void> {
        const p = this.place;
        const room = INDUSTRY_ROOMS.find((r) => r.id === p.id);
        if (!room || !p.host) return;
        const host = p.host.speaker;
        const s = save();
        const best = s.formulaBest[p.id];
        await this.talk([
            [host, best === undefined ? `Welcome to the ${room.name} room. ${ROUND} formula questions, real numbers.` : `Back for more ${room.name} math? Your best is ${best} of ${ROUND}.`],
            [host, `Answer inside ${FAST_SECONDS} seconds for a speed star. Wrong answers get the formula, so nothing's wasted.`],
        ]);
        const picks = [...room.questions].sort(() => rand() - 0.5).slice(0, ROUND);
        let right = 0;
        let fast = 0;
        for (const [i, q] of picks.entries()) {
            const started = this.time.now;
            const [pick] = await this.choose({ title: `Quick Math ${i + 1} of ${ROUND}: ${q.formula}`, prompt: q.q, options: q.options, width: 760 });
            const secs = Math.round((this.time.now - started) / 1000);
            if (pick === q.answer) {
                right++;
                const quick = secs <= FAST_SECONDS;
                if (quick) fast++;
                await this.notice(quick ? `Right, in ${secs}s. Speed star!` : `Right, in ${secs}s.`, q.explain, "Next");
            } else {
                await this.notice(`Not quite. It's ${q.options[q.answer]}.`, q.explain, "Got it");
            }
        }
        if (best === undefined || right > best) s.formulaBest[p.id] = right;
        commit();
        const verdict: Record<number, string> = {
            3: `Perfect. Bring that to any ${room.name} case.`,
            2: "Two of three. One more formula to lock in.",
            1: "One of three. Read those formulas once more and come back.",
            0: "Rough shift. Every formula you missed is on the cards now. Try again.",
        };
        await this.talk([[host, `${right} of ${ROUND}, with ${fast} speed star${fast === 1 ? "" : "s"}. ${verdict[right] ?? ""}`]]);
        toast(this, `Quick Math: ${right} / ${ROUND}`);
    }

    /** Who Does What: name the players, brainstorm what each controls, then earn the island stamp. */
    private async whoDoesWhat(): Promise<void> {
        const p = this.place;
        const round = PLAYERS[p.id];
        if (!round || !p.host) return;
        const host = p.host.speaker;
        const asHost = (ls: readonly L[]): L[] => ls.map(([s, t]) => [s === "host" ? host : s, t] as const);
        await this.talk([["narrator", `Something landed on Wren's desk by mistake: ${round.item}.`], ...asHost(round.setup)]);

        // 1. Who does what: retry until right; the real names are the reward.
        let clean = 0;
        for (const [i, r] of round.roles.entries()) {
            const tried = new Set<number>();
            for (;;) {
                const [pick] = await this.choose({ title: `Who does what? ${i + 1} of ${round.roles.length}`, prompt: r.q, options: r.options, disabled: tried });
                if (pick === r.answer) break;
                tried.add(pick);
                await this.talk([["gus", "Not that one. Think about who actually does that job, day to day."]]);
            }
            if (tried.size === 0) clean++;
            await this.notice(tried.size === 0 ? "Right!" : "Got it.", `In real life: ${r.reveal}`, "Next");
        }

        // 2. Gus's brainstorm: pick the good ideas, then see which the company controls and which need a partner.
        const ideas = round.brainstorm.ideas;
        const picked = await this.choose({ title: "Gus's brainstorm", prompt: round.brainstorm.prompt, options: ideas.map((x) => x.text), multi: { min: PICK, max: PICK }, width: 760 });
        const hits = picked.filter((i) => ideas[i].good).length;
        const tag = (x: (typeof ideas)[number]) => (x.who === "partner" ? "needs a partner" : "the company controls this");
        const goodList = ideas.filter((x) => x.good).map((x) => `✓ ${x.text} (${tag(x)})`);
        const misses = picked.filter((i) => !ideas[i].good).map((i) => `✗ ${ideas[i].text}`);
        await this.notice(
            `Brainstorm: ${hits} of ${PICK}`,
            [...goodList, ...(misses.length ? ["", "Off target:", ...misses] : [])].join("\n"),
            "Next",
        );
        await this.talk([["gus", hits === PICK ? "Perfect board. And notice which moves need a partner. Interviewers love that split." : "The best ideas split into what the company controls and what needs a partner. Say that split out loud in a case."]]);

        // 3. The island stamp: a company the player hasn't seen yet.
        const st = round.stamp;
        await this.talk([[host, `Last one, for the stamp. ${st.company} ${st.about}`]]);
        const [role] = await this.choose({ title: `Island stamp: ${st.company}`, prompt: "What's its role?", options: st.role.options });
        const [peer] = await this.choose({ title: `Island stamp: ${st.company}`, prompt: "Which company does the same job?", options: st.peer.options });
        const earned = role === st.role.answer && peer === st.peer.answer;
        const s = save();
        if (earned && !s.stamps.includes(p.id)) s.stamps.push(p.id);
        commit();
        await this.notice(earned ? "Stamp earned!" : "No stamp this time.", st.explain, "Next");
        await this.notice("Say it in an interview", `"${round.line}"`, "Done");
        toast(this, `Who Does What: ${clean} of ${round.roles.length} first try, brainstorm ${hits}/${PICK}${earned ? ", stamp earned" : ""}`);
    }

    /**
     * Case Drill: the room rolls a case type, then plays a five-minute version of a real casebook case of that type:
     * prompt, restate it and ask clarifying questions, framework, an exhibit to read (most cases), facts, one math
     * question, recommendation.
     *
     * Running as a Claude artifact, the player can answer each step in their own words (typed or spoken) and Claude
     * grades it as the interviewer, using the case file as its guide. Otherwise, and whenever the player asks for it,
     * each step is multiple choice.
     */
    async caseDrill(): Promise<void> {
        const p = this.place;
        if (!p.host) return;
        const host = p.host.speaker;
        const s = save();
        const d = pickDrill(p.id, Object.keys(s.drillBest), rand);
        await this.talk([
            ...(d.industries.includes(p.id) ? [] : [[host, "You've played every case from this world, so this one comes from another industry."] as L]),
            [host, `Case drill! The dice say: ${d.type}.`],
            [host, `This one's ${d.title}, from ${d.book}, page ${d.page}. Five minutes, like the real thing.`],
        ]);
        const sample = await claudeSample();
        let claude = false;
        if (sample) {
            const [how] = await this.choose({
                title: "How do you want to answer?",
                options: ["In my own words: Claude is the interviewer (type or speak)", "Multiple choice"],
                keepOrder: true,
            });
            claude = how === 0;
        }
        await this.notice(`${d.title} · ${d.type}`, d.prompt, "Got it", 900);
        /** One step in Claude mode: 0 to 1, or null to fall back to multiple choice. */
        const talk = (step: Step, title: string, question: string, around?: () => { close: () => void }) =>
            claude && sample ? this.claudeStep(sample, d, step, title, question, around) : Promise.resolve(null);

        // 1. Restate the case and ask clarifying questions, before anything else. With Claude it's a conversation: the
        // interviewer answers, corrects a wrong restatement and lets you try again. In multiple choice, it's a
        // say-it-out-loud reminder and isn't scored.
        const opening = claude && sample ? await this.openingChat(sample, d) : null;
        if (opening === null) {
            await this.notice(
                "Restate it, then clarify",
                [
                    "Say it out loud: restate the case in one or two sentences (the client, the goal, how success is measured, any time limit). Then ask 1 to 3 clarifying questions.",
                    ...(d.clarify?.length ? ["", "If you asked, the interviewer would tell you:", ...d.clarify.map((c) => `• ${c}`)] : []),
                ].join("\n"),
                "Build the framework",
                900,
            );
        }

        // 2. Framework.
        let fw = await talk("framework", "Lay out your framework", "How would you structure this case? Give your buckets, your hypothesis and where you'd start.");
        if (fw === null) {
            const picked = await this.choose({
                title: "Lay out your framework",
                prompt: `Pick the ${BUCKET_PICKS} buckets you'd use.`,
                options: d.buckets.map((b) => b.text),
                multi: { min: BUCKET_PICKS, max: BUCKET_PICKS },
                width: 820,
            });
            const good = picked.filter((i) => d.buckets[i].good).length;
            const decoys = picked.filter((i) => !d.buckets[i].good).map((i) => `✗ ${d.buckets[i].text}\n   ${d.buckets[i].why ?? ""}`);
            await this.notice(
                `Framework: ${good} of ${BUCKET_PICKS}`,
                [...d.buckets.filter((b) => b.good).map((b) => `✓ ${b.text}`), ...(decoys.length ? ["", "Off target:", ...decoys] : [])].join("\n"),
                "See the data",
                900,
            );
            fw = good === BUCKET_PICKS ? 1 : 0;
        }

        // 3. The exhibit, if the case has one: read the chart, say what it means.
        let chart: number | null = null;
        if (d.exhibit) {
            const e = d.exhibit;
            chart = await talk("exhibit", `Exhibit: ${e.title}`, `${e.q} Say what it means for the client.`, () => exhibitView(this, e));
            if (chart === null) {
                const right = (await exhibitChoice(this, e)) === e.answer;
                await this.notice(right ? "Good read." : `Not quite. ${e.options[e.answer]}`, e.explain, "Next", 900);
                chart = right ? 1 : 0;
            }
        }

        // 4. The facts, then one math question.
        await this.notice("What the data shows", d.facts.map((f) => `• ${f}`).join("\n\n"), "Do the math", 900);
        let math = await talk("math", "The math", `${d.math.q} Walk me through how you get there.`);
        if (math === null) {
            const [m] = await this.choose({ title: "The math", prompt: d.math.q, options: d.math.options, width: 760 });
            const right = m === d.math.answer;
            await this.notice(right ? "Right!" : `Not quite. It's ${d.math.options[d.math.answer]}.`, d.math.explain, "Recommend", 900);
            math = right ? 1 : 0;
        }

        // 5. The recommendation.
        let close = await talk("recommendation", "Your recommendation", "The CEO walks in. What do you recommend? Lead with the answer, give your reasons, then risks and next steps.");
        if (close === null) {
            const [c] = await this.choose({ title: "Your recommendation", prompt: "The CEO walks in. What do you tell them?", options: d.close.options, width: 820 });
            const right = c === d.close.answer;
            await this.notice(right ? "That's the call." : "Not the strongest answer.", `${right ? "" : `Best answer: ${d.close.options[d.close.answer]}\n\n`}${d.close.explain}`, "Next", 900);
            close = right ? 1 : 0;
        }

        const parts: [string, number][] = [...(opening === null ? [] : [["Restate", opening] as [string, number]]), ["Framework", fw], ...(chart === null ? [] : [["Chart", chart] as [string, number]]), ["Math", math], ["Recommendation", close]];
        const score = parts.reduce((n, x) => n + x[1], 0);
        if (s.drillBest[d.id] === undefined || score > s.drillBest[d.id]) s.drillBest[d.id] = score;
        commit();
        const mark = (v: number) => (v >= 1 ? "✓" : v > 0 ? "½" : "✗");
        await this.notice(
            `Case drill: ${score} of ${parts.length}`,
            `${parts.map(([n, v]) => `${n} ${mark(v)}`).join("   ")}\n\nFor the full case with every exhibit, practice it live with a partner: ${d.book}, page ${d.page}.`,
            "Done",
            900,
        );
        toast(this, `Case drill: ${score} / ${parts.length}`);
    }

    /** Story cases: tiles, or Claude as the interviewer when this page can reach Claude (the Claude artifact). */
    async claudeMode(): Promise<ClaudeTurns | null> {
        const sample = await claudeSample();
        if (!sample) return null;
        const [how] = await this.choose({
            title: "How do you want to answer?",
            prompt: "Tiles, or answer in your own words to Claude?",
            options: ["Tiles", "In my own words: Claude is the interviewer (type or speak)"],
            keepOrder: true,
        });
        if (how !== 1) return null;
        return {
            step: (guide, step, title, question) => this.claudeStep(sample, guide, step, title, question),
            ask: async (guide, lanterns, title, question) => {
                try {
                    const q = await askTyped({ title, question, placeholder: "Type your question, or press the mic and say it.", confirmLeave: () => confirmLeave(this) });
                    if (q === null) return null;
                    toast(this, "Claude is listening...");
                    return await matchQuestion(sample, guide, lanterns, q);
                } catch (e) {
                    if (e instanceof Leave) throw e;
                    await this.notice("Claude couldn't answer", "Something went wrong reaching Claude, so the rest of the lanterns are tiles.", "OK", 900);
                    return null;
                }
            },
        };
    }

    /**
     * The case opening with Claude: restate the case and ask clarifying questions, as a back-and-forth. Each turn the
     * interviewer answers your questions and tells you what's off, and you answer back, until it says you're ready (or
     * you move on, or after OPENING_TURNS turns). Returns 0 to 1, or null if you chose multiple choice on the first turn
     * or Claude couldn't answer then.
     */
    private async openingChat(sample: Sample, d: Drill | string): Promise<number | null> {
        const history: string[] = [];
        let last: OpeningTurn | null = null;
        try {
            for (let turn = 0; turn < OPENING_TURNS; turn++) {
                const msg = await askTyped({
                    title: last ? "The interviewer" : "Restate the case, then clarify",
                    question: last
                        ? `${last.reply}\n\nAnswer back: restate again, ask another question, or move on when you're ready.`
                        : "Before you structure anything: restate the case in your own words (the client, the goal, how success is measured, any time limit), then ask your clarifying questions.",
                    placeholder: "Type it, or press the mic and say it.",
                    alt: last ? "Move on to the framework" : "Multiple choice instead",
                    confirmLeave: () => confirmLeave(this),
                });
                if (msg === null) break;
                toast(this, "The interviewer is thinking...");
                last = await openingTurn(sample, d, history, msg);
                history.push(`Candidate: ${msg}`, `Interviewer: ${last.reply}`);
                if (last.ready) {
                    await this.notice("The interviewer", last.reply, "Build the framework", 900);
                    break;
                }
            }
        } catch (e) {
            if (e instanceof Leave) throw e; // the X: leave the activity
            await this.notice("Claude couldn't answer", "Something went wrong reaching Claude, so the rest of this opening is a reminder.", "OK", 900);
        }
        return last ? last.score / 2 : null;
    }

    /**
     * One Claude-graded step: the player answers in their own words, Claude grades it against the case file, and a
     * partly-there answer gets one follow-up. Returns 0, 0.5 or 1, or null if the player switched to multiple choice
     * or Claude couldn't answer.
     */
    private async claudeStep(sample: Sample, d: Drill | string, step: Step, title: string, question: string, around?: () => { close: () => void }): Promise<number | null> {
        const view = around?.();
        try {
            const answer = await askTyped({ title, question, confirmLeave: () => confirmLeave(this) });
            if (answer === null) return null;
            toast(this, "Claude is reading your answer...");
            let v = await grade(sample, d, step, question, answer);
            if (v.score === 1 && v.followUp) {
                view?.close();
                await this.notice("Claude", v.feedback, "Answer it", 900);
                const again = await askTyped({ title: "Follow-up", question: v.followUp, confirmLeave: () => confirmLeave(this) });
                if (again !== null) {
                    toast(this, "Claude is reading your answer...");
                    v = await grade(sample, d, step, v.followUp, again, [`Question: ${question}`, `Answer: ${answer}`, `Interviewer: ${v.feedback} ${v.followUp}`]);
                }
            }
            view?.close();
            await this.notice(v.score === 2 ? "Strong answer." : v.score === 1 ? "Partly there." : "Not there yet.", v.feedback, "Next", 900);
            return v.score / 2;
        } catch (e) {
            view?.close();
            if (e instanceof Leave) throw e; // the X: leave the activity
            await this.notice("Claude couldn't answer", "Something went wrong reaching Claude, so this step is multiple choice.", "OK", 900);
            return null;
        } finally {
            view?.close();
        }
    }

    async showResult(title: string, r: CaseResult): Promise<void> {
        await tablePanel(
            this,
            `Case closed: ${title}`,
            `${r.total} of 25 stars`,
            [
                ["Structure", stars(r.structure)],
                ["Analytics", stars(r.analytics)],
                ["Judgment", stars(r.judgment)],
                ["Communication", stars(r.communication)],
                ["Presence", stars(r.presence)],
            ],
            r.hints ? `Hints used: ${r.hints} (minus ${r.hints * 0.5} stars)` : "No hints used.",
        );
    }

    // ---------- place scripts ----------

    private async onEnter(): Promise<void> {
        const p = this.place;
        const s = save();
        switch (p.id) {
            case "office":
                return this.officeIntro();
            case "landing":
                return this.landing();
            case "lobby":
                if (!s.tutorialDone) {
                    await this.talk([
                        ["oracle", "Mmmmhm. *A sad vending machine hum.*"],
                        ["gus", "Let's warm up first. That vending machine looks like it has a problem."],
                        ["gus", "Click on things to talk to them. Try the vending machine."],
                    ]);
                }
                return;
            case "doors":
                return runDoors(this);
            case "rooftop":
                return runRooftop(this);
            case "ending":
                return runEnding(this);
            default:
                if (await this.worldStory()) return;
                if (p.formulas) {
                    if (s.formulaBest[p.id] === undefined) {
                        await this.talk([["gus", `This room is all formulas. Click ${HOST_NAMES[p.host?.speaker ?? ""] ?? "the host"} for a round of Quick Math.`]]);
                    }
                    return;
                }
                if (!s.results[p.id] && p.host) {
                    const name = HOST_NAMES[p.host.speaker] ?? "the client";
                    await this.talk([["gus", `That must be the client. Click on ${name} to hear the problem.`]]);
                }
        }
    }

    /** Runs this place's world finale (its HQ only). Public for the automated playthrough. */
    async worldFinale(): Promise<void> {
        const w = worldOf(this.place.id);
        if (w && w.hq === this.place.id) await runWorldFinale(this, w);
    }

    /**
     * The industry world's story, the first time each part comes up: the setup in the HQ, a short lesson on how this
     * part of the industry makes money in each case place, and the call to the finale once every case is solved.
     * Returns true if it said something.
     */
    private async worldStory(): Promise<boolean> {
        const p = this.place;
        const w = worldOf(p.id);
        if (!w) return false;
        const s = save();
        const once = async (key: string, lines: L[] | undefined): Promise<boolean> => {
            if (!lines?.length || s.worldSeen.includes(key)) return false;
            await this.talk(lines);
            s.worldSeen.push(key);
            commit();
            return true;
        };
        if (p.id === w.hq) {
            if (worldSolved(w) === w.places.length && !s.worldsDone.includes(w.id)) {
                await once(`${w.id}:ready`, w.ready);
                return true;
            }
            return once(`${w.id}:intro`, w.intro);
        }
        const said = await once(`${w.id}:${p.id}`, w.lessons[p.id]);
        if (said && !s.results[p.id] && p.host) {
            await this.talk([["gus", `Click on ${HOST_NAMES[p.host.speaker] ?? "the client"} to hear the problem.`]]);
        }
        return said;
    }

    private async officeIntro(): Promise<void> {
        await this.talk([["wren", "One more case. Then sleep. Okay. Maybe two more cases."]]);
        await new Promise((r) => this.time.delayedCall(500, r));
        this.propImages.get("desk_lamp")?.setTexture("prop_desk_lamp_off");
        this.cameras.main.shake(400, 0.006);
        await this.talk([
            ["narrator", "The lamp flickers out. The floor tilts."],
            ["narrator", "Wren slides through the carpet like it's a playground slide, and lands in a pile of crumpled sticky notes."],
        ]);
        this.go("landing");
    }

    private async landing(): Promise<void> {
        await this.talk([
            ["gus", "Oh good, a person! Hold still, I want to draw a box around you."],
            ["wren", "Who are you?"],
            ["gus", "Gus. Easel. Professional box enthusiast. Welcome to the Undercase, where problems go when nobody solves them."],
            ["wren", "How do I get home?"],
            ["gus", "Same way everyone does. Crack a case in every district, then go talk to the Blank Page."],
            ["gus", "It's a giant empty whiteboard at the top of the city. Everyone's afraid of it."],
            ["wren", "It's just... empty?"],
            ["gus", "Exactly. Terrifying. Let's warm up first."],
        ]);
        save().introDone = true;
        commit();
        this.go("lobby");
    }

    /** Swaps the Blank Page between its dim, glow and gold states. */
    setBlank(state: "dim" | "glow" | "gold"): void {
        this.blank?.setTexture(`blank_${state}`);
    }

    addBlank(): Img {
        this.blank = this.add.image(800, 640, "blank_dim").setOrigin(0.5, 1).setScale(0.55).setDepth(5);
        this.tweens.add({ targets: this.blank, y: 625, duration: 1600, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
        return this.blank;
    }

    get panelHelpers() {
        return { makePanel, addText, makeButton };
    }
}
