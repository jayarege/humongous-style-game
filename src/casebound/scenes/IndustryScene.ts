import Phaser from "phaser";
import { INDUSTRY_MENU, INDUSTRY_ROOMS, ROUND } from "../content/formulas";
import { save } from "../save";
import { FONT, INK, makeButton } from "../ui";

const COLS = 5;
const TILE_W = 228;
const TILE_H = 150;
const GAP = 12;
const LEFT = (1280 - (COLS * TILE_W + (COLS - 1) * GAP)) / 2;
const TOP = 128;

/**
 * Industry Practice: pick an industry and play its Quick Math room. Reached from the title screen and from the
 * island map's Industry Wing button. Playable rooms are the ones in INDUSTRY_ROOMS; the rest say "coming soon".
 */
export class IndustryScene extends Phaser.Scene {
    constructor() {
        super("Industry");
    }

    create(data: { from?: "title" | "hub" }): void {
        const back = data?.from === "hub" ? "Hub" : "Title";
        const s = save();
        const ready = new Set(INDUSTRY_ROOMS.map((r) => r.id));

        this.add.image(0, 0, "room_office_desk").setOrigin(0, 0).setDisplaySize(1280, 720);
        this.add.rectangle(0, 0, 1280, 720, 0x0b0820, 0.72).setOrigin(0, 0);
        this.add
            .text(640, 30, "Industry Practice", { fontFamily: FONT, fontSize: "40px", fontStyle: "bold", color: "#ffd23f", stroke: "#3b1d08", strokeThickness: 6 })
            .setOrigin(0.5, 0);
        const played = INDUSTRY_ROOMS.filter((r) => s.formulaBest[r.id] !== undefined).length;
        this.add
            .text(640, 84, `Pick an industry. Each room drills ${ROUND} of its casebook formulas with real numbers.  ·  ${played} of ${ready.size} ready rooms played`, {
                fontFamily: FONT,
                fontSize: "17px",
                color: "#fff6e0",
            })
            .setOrigin(0.5, 0);

        INDUSTRY_MENU.forEach((ind, i) => {
            const x = LEFT + (i % COLS) * (TILE_W + GAP);
            const y = TOP + Math.floor(i / COLS) * (TILE_H + GAP);
            this.tile(x, y, ind.name, ind.drills, ready.has(ind.id), s.formulaBest[ind.id], () => this.go(ind.id));
        });

        const ui = this.add.container(0, 0);
        makeButton(this, ui, 20, 720 - 20 - 46, 170, back === "Hub" ? "◀ Map" : "◀ Menu", () => this.leave(back), { center: true, fontSize: 18, fill: 0xffd23f });
        this.add
            .text(1260, 700, "More rooms open as their backgrounds are painted.", { fontFamily: FONT, fontSize: "14px", color: "#e8e0ff" })
            .setOrigin(1, 1)
            .setAlpha(0.8);
        this.cameras.main.fadeIn(250, 0, 0, 0);
    }

    private tile(x: number, y: number, name: string, drills: string, ready: boolean, best: number | undefined, onPick: () => void): void {
        const g = this.add.graphics();
        const perfect = best === ROUND;
        const fill = !ready ? 0x3a3354 : perfect ? 0xd9f5cf : 0xfff6e0;
        const draw = (hover: boolean) => {
            g.clear();
            g.fillStyle(0x000000, 0.3).fillRoundedRect(x + 3, y + 4, TILE_W, TILE_H, 14);
            g.fillStyle(hover ? 0xffe9a8 : fill, 1).fillRoundedRect(x, y, TILE_W, TILE_H, 14);
            g.lineStyle(3, hover ? 0xb5651d : ready ? 0x3b2a5c : 0x5a5078, 1).strokeRoundedRect(x, y, TILE_W, TILE_H, 14);
        };
        draw(false);
        const ink = ready ? INK : "#b8b0d0";
        const title = this.add.text(x + 14, y + 12, name, { fontFamily: FONT, fontSize: "19px", fontStyle: "bold", color: ink, wordWrap: { width: TILE_W - 28 } });
        this.add.text(x + 14, y + 14 + title.height + 4, drills, { fontFamily: FONT, fontSize: "14px", color: ready ? "#4a3a2a" : "#9a92b8", wordWrap: { width: TILE_W - 28 } });
        const status = !ready ? "Room coming soon" : best === undefined ? "▶ Play" : `▶ Play  ·  best ${best} / ${ROUND}`;
        this.add.text(x + 14, y + TILE_H - 12, status, { fontFamily: FONT, fontSize: "15px", fontStyle: "bold", color: ready ? "#b5651d" : "#9a92b8" }).setOrigin(0, 1);
        if (!ready) return;
        const hit = this.add.zone(x, y, TILE_W, TILE_H).setOrigin(0, 0).setInteractive({ useHandCursor: true });
        hit.setData("industry", name);
        hit.on("pointerover", () => draw(true));
        hit.on("pointerout", () => draw(false));
        hit.on("pointerup", onPick);
    }

    private go(id: string): void {
        this.cameras.main.fadeOut(250, 0, 0, 0);
        this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("Place", { id }));
    }

    private leave(to: "Hub" | "Title"): void {
        this.cameras.main.fadeOut(250, 0, 0, 0);
        this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start(to));
    }
}
