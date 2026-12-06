import Phaser from "phaser";
import { CASES } from "../content/cases";
import { PLACES } from "../content/places";
import { WORLDS, type WorldDef } from "../content/worlds";
import { save } from "../save";
import { FONT, INK, makeButton } from "../ui";

/** World maps are painted at 1920x1080 and shown on the 1280x720 screen. */
const K = 1280 / 1920;
const SIGN_W = 168;
const SIGN_H = 48;

/** How many of a world's cases are solved. */
export function worldSolved(w: WorldDef): number {
    const s = save();
    return w.places.filter((id) => s.results[PLACES[id]?.caseId ?? ""]).length;
}

/**
 * One industry world's map: its painting, with each place traced so it glows on hover, and a sign with its name and
 * progress. Solved places stay softly lit. Click a place to go there. Started with `{ world }` (a WORLDS id).
 */
export class WorldScene extends Phaser.Scene {
    private world!: WorldDef;
    private from: "hub" | "title" = "title";

    constructor() {
        super("World");
    }

    create(data: { world: string; from?: "hub" | "title" }): void {
        this.world = WORLDS[data.world];
        this.from = data.from ?? (save().tutorialDone ? "hub" : "title");
        const w = this.world;
        const s = save();
        this.add.image(0, 0, w.map).setOrigin(0, 0).setDisplaySize(1280, 720);

        const solved = worldSolved(w);
        const finaleOpen = solved === w.places.length;
        for (const id of w.places) {
            const r = s.results[PLACES[id].caseId ?? ""];
            const status = r ? `★ ${r.total} / 25` : CASES[PLACES[id].caseId ?? ""]?.caseType ?? "";
            this.area(id, PLACES[id].title, status, r ? 0xd9f5cf : 0xfff6e0, !!r);
        }
        const done = s.worldsDone.includes(w.id);
        const hqStatus = done ? "★ Launched · play again" : finaleOpen ? `${w.finale.title} is open!` : s.worldSeen.includes(`${w.id}:intro`) ? "Practice · formulas" : "Start here";
        this.area(w.hq, PLACES[w.hq].title, hqStatus, finaleOpen ? 0xffd23f : 0xdcecff, done);

        this.hud(solved);
        this.cameras.main.fadeIn(300, 0, 0, 0);
    }

    /** Where a place's sign is on screen (used by the automated playthrough). */
    signAt(id: string): { x: number; y: number } | null {
        const a = this.world.areas[id];
        return a ? { x: this.signX(a.label[0]), y: a.label[1] * K } : null;
    }

    private signX(x: number): number {
        return Phaser.Math.Clamp(x * K, SIGN_W / 2 + 8, 1280 - SIGN_W / 2 - 8);
    }

    private area(id: string, name: string, status: string, fill: number, lit: boolean): void {
        const a = this.world.areas[id];
        const pts = a.outline.map(([x, y]) => new Phaser.Math.Vector2(x * K, y * K));
        const poly = new Phaser.Geom.Polygon(pts);

        // The glow: a brightened copy of the map, masked to this place's outline.
        const maskShape = this.make.graphics({}, false);
        maskShape.fillStyle(0xffffff, 1).fillPoints(pts, true);
        const rest = lit ? 0.16 : 0;
        const glow = this.add
            .image(0, 0, this.world.map)
            .setOrigin(0, 0)
            .setDisplaySize(1280, 720)
            .setBlendMode(Phaser.BlendModes.ADD)
            .setAlpha(rest)
            .setDepth(2);
        glow.setMask(maskShape.createGeometryMask());
        const edge = this.add.graphics().setDepth(3).setAlpha(0);
        edge.lineStyle(10, 0xffd23f, 0.35).strokePoints(pts, true);
        edge.lineStyle(3, 0xfff1c9, 1).strokePoints(pts, true);

        const sx = this.signX(a.label[0]);
        const sy = a.label[1] * K;
        const c = this.add.container(sx, sy).setDepth(10);
        const g = this.add.graphics();
        const drawSign = (hover: boolean) => {
            g.clear();
            g.fillStyle(0x000000, 0.3).fillRoundedRect(-SIGN_W / 2 + 3, -SIGN_H / 2 + 4, SIGN_W, SIGN_H, 10);
            g.fillStyle(hover ? 0xffe9a8 : fill, 1).fillRoundedRect(-SIGN_W / 2, -SIGN_H / 2, SIGN_W, SIGN_H, 10);
            g.lineStyle(3, hover ? 0xb5651d : 0x3b2a5c, 1).strokeRoundedRect(-SIGN_W / 2, -SIGN_H / 2, SIGN_W, SIGN_H, 10);
        };
        drawSign(false);
        const title = this.add.text(0, -SIGN_H / 2 + 5, name, { fontFamily: FONT, fontSize: "16px", fontStyle: "bold", color: INK }).setOrigin(0.5, 0);
        if (title.width > SIGN_W - 12) title.setScale((SIGN_W - 12) / title.width);
        const sub = this.add.text(0, SIGN_H / 2 - 5, status, { fontFamily: FONT, fontSize: "12px", color: "#4a3a2a" }).setOrigin(0.5, 1);
        if (sub.width > SIGN_W - 12) sub.setScale((SIGN_W - 12) / sub.width);
        c.add([g, title, sub]);

        const light = (on: boolean) => {
            this.tweens.killTweensOf([glow, edge, c]);
            this.tweens.add({ targets: glow, alpha: on ? 0.38 : rest, duration: 140 });
            this.tweens.add({ targets: edge, alpha: on ? 1 : 0, duration: 140 });
            this.tweens.add({ targets: c, scale: on ? 1.08 : 1, duration: 140 });
            drawSign(on);
            this.info?.setText(on ? `${name}: ${a.what}` : this.defaultInfo);
        };

        const hitArea = this.add.graphics().setDepth(4);
        hitArea.setInteractive(poly, Phaser.Geom.Polygon.Contains);
        hitArea.input!.cursor = "pointer";
        const hitSign = this.add.zone(sx, sy, SIGN_W, SIGN_H).setInteractive({ useHandCursor: true }).setDepth(11);
        for (const z of [hitArea, hitSign]) {
            z.setData("spot", id);
            z.on("pointerover", () => light(true));
            z.on("pointerout", () => light(false));
            z.on("pointerup", () => this.go(id));
        }
    }

    private info?: Phaser.GameObjects.Text;
    private defaultInfo = "";

    /** Name, progress, a hover line along the bottom, and the way back. */
    private hud(solved: number): void {
        const w = this.world;
        const strip = this.add.graphics().setDepth(50);
        strip.fillStyle(0x0b0820, 0.6).fillRoundedRect(400, 10, 480, 70, 16);
        this.add
            .text(640, 14, w.name, { fontFamily: FONT, fontSize: "30px", fontStyle: "bold", color: "#fff1c9", stroke: "#3b1d08", strokeThickness: 5 })
            .setOrigin(0.5, 0)
            .setDepth(51);
        this.add
            .text(640, 52, `${w.tagline}  ·  ${solved} of ${w.places.length} solved`, { fontFamily: FONT, fontSize: "16px", color: "#fff6e0" })
            .setOrigin(0.5, 0)
            .setDepth(51);

        this.defaultInfo = solved === 0 ? "Start at the help desk, then climb The Stack floor by floor." : "Click a place to go there.";
        this.add.rectangle(640, 702, 1280, 36, 0x0b0820, 0.7).setDepth(50);
        this.info = this.add.text(640, 702, this.defaultInfo, { fontFamily: FONT, fontSize: "16px", color: "#fff6e0" }).setOrigin(0.5).setDepth(51);

        const ui = this.add.container(0, 0).setDepth(60);
        makeButton(this, ui, 14, 14, 150, "◀ Industries", () => this.leave("Industry"), { center: true, fontSize: 17, fill: 0xffd23f });
        if (save().tutorialDone) makeButton(this, ui, 1280 - 14 - 170, 14, 170, "The Undercase", () => this.leave("Hub"), { center: true, fontSize: 17, fill: 0xdcecff });
    }

    private go(id: string): void {
        this.cameras.main.fadeOut(250, 0, 0, 0);
        this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("Place", { id }));
    }

    private leave(to: "Industry" | "Hub"): void {
        this.cameras.main.fadeOut(250, 0, 0, 0);
        this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start(to, to === "Industry" ? { from: this.from } : undefined));
    }
}
