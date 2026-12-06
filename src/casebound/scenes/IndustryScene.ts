import Phaser from "phaser";
import { INDUSTRY_MENU, INDUSTRY_ROOMS, ROUND } from "../content/formulas";
import { save } from "../save";
import { worldForIndustry } from "../content/worlds";
import { FONT, INK, makeButton } from "../ui";

/** The painted menu (art/ui/industry_menu.webp) is 1536 x 1024. It's shown at full height, centred. */
const ART_W = 1536;
const ART_H = 1024;
const K = 720 / ART_H;
const OFF_X = (1280 - ART_W * K) / 2;

/** Badge centre of each island in the art's pixels (the padlock or PLAY NOW pill), in INDUSTRY_MENU order. */
const COL_X = [165, 469, 764, 1068, 1376];
const ROW_Y = [386, 670, 954];
/** Hit box around each island, relative to its badge centre, in art pixels. */
const HIT = { left: 145, right: 145, up: 235, down: 30 };
/** Islands the art paints as playable (glow plus PLAY NOW). Every other island has a padlock painted on. */
const PAINTED_READY = new Set(["airline", "healthcare"]);

const sx = (x: number) => OFF_X + x * K;
const sy = (y: number) => y * K;

/**
 * Industry Practice: the painted island menu. Click an island to play its Quick Math room. Reached from the title
 * screen and the island map. Islands whose state differs from the painting get a drawn badge over the painted one.
 */
export class IndustryScene extends Phaser.Scene {
    private info?: Phaser.GameObjects.Text;

    constructor() {
        super("Industry");
    }

    private from: "title" | "hub" = "title";

    create(data: { from?: "title" | "hub" }): void {
        this.from = data?.from ?? "title";
        const back = data?.from === "hub" ? "Hub" : "Title";
        const s = save();
        const ready = new Set(INDUSTRY_ROOMS.map((r) => r.id));

        // Sides: the art's sky blue, so the letterbox blends in instead of a hard black bar.
        this.add.rectangle(0, 0, 1280, 720, 0x5aaed3).setOrigin(0, 0);
        this.add.image(OFF_X, 0, "ui_industry_menu").setOrigin(0, 0).setDisplaySize(ART_W * K, ART_H * K);

        INDUSTRY_MENU.forEach((ind, i) => {
            const bx = COL_X[i % COL_X.length];
            const by = ROW_Y[Math.floor(i / COL_X.length)];
            if (by === undefined) return;
            this.island(ind.id, ind.name, ind.drills, bx, by, ready.has(ind.id), s.formulaBest[ind.id], s.stamps.includes(ind.id));
        });

        // Hover info strip along the bottom.
        this.add.rectangle(640, 702, 1280, 36, 0x0b0820, 0.7).setDepth(20);
        this.info = this.add
            .text(640, 702, "Pick an industry. Each room drills its casebook formulas with real numbers.", { fontFamily: FONT, fontSize: "16px", color: "#fff6e0" })
            .setOrigin(0.5)
            .setDepth(21);

        const ui = this.add.container(0, 0).setDepth(30);
        makeButton(this, ui, 14, 14, 120, back === "Hub" ? "◀ Map" : "◀ Menu", () => this.leave(back), { center: true, fontSize: 17, fill: 0xffd23f });
        this.cameras.main.fadeIn(250, 0, 0, 0);
    }

    private island(id: string, name: string, drills: string, bx: number, by: number, ready: boolean, best: number | undefined, stamped: boolean): void {
        // Cover the painted badge when the game's state disagrees with the painting.
        const painted = PAINTED_READY.has(id);
        let pill: Phaser.GameObjects.Container | undefined;
        if (ready && !painted) pill = this.badge(sx(bx), sy(by), "PLAY NOW", 0x2f9e44, "#ffffff");
        if (!ready && painted) pill = this.badge(sx(bx), sy(by), "COMING SOON", 0xe8d9b0, INK);
        if (ready && best === ROUND) this.badge(sx(bx + 110), sy(by - 215), "★ 3/3", 0xffd23f, INK, 0.85);
        if (stamped) this.badge(sx(bx - 108), sy(by - 215), "✦ STAMP", 0xff8f5a, "#ffffff", 0.85).setAngle(-8);
        if (pill && ready) this.tweens.add({ targets: pill, scale: 1.06, duration: 700, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });

        const x = sx(bx - HIT.left);
        const y = sy(by - HIT.up);
        const w = (HIT.left + HIT.right) * K;
        const h = (HIT.up + HIT.down) * K;
        const ring = this.add.graphics().setDepth(8).setAlpha(0);
        ring.lineStyle(4, ready ? 0xffd23f : 0xb8b0d0, 1).strokeRoundedRect(x, y, w, h, 16);
        const zone = this.add.zone(x, y, w, h).setOrigin(0, 0).setInteractive({ useHandCursor: ready }).setDepth(9);
        if (ready) zone.setData("industry", name);
        const status = !ready
            ? "room coming soon"
            : [best === undefined ? "" : `Quick Math best ${best} / ${ROUND}`, stamped ? "stamp earned" : "", "click to play"].filter(Boolean).join("  ·  ");
        zone.on("pointerover", () => {
            ring.setAlpha(1);
            this.info?.setText(`${name}  ·  ${drills}  ·  ${status}`);
        });
        zone.on("pointerout", () => ring.setAlpha(0));
        if (ready) zone.on("pointerup", () => this.go(id));
    }

    /** A rounded pill drawn over the painted badge. */
    private badge(x: number, y: number, label: string, fill: number, color: string, scale = 1): Phaser.GameObjects.Container {
        const c = this.add.container(x, y).setDepth(10).setScale(scale);
        const t = this.add.text(0, 0, label, { fontFamily: FONT, fontSize: "15px", fontStyle: "bold", color }).setOrigin(0.5);
        const w = Math.max(t.width + 26, 70);
        const g = this.add.graphics();
        g.fillStyle(0x000000, 0.25).fillRoundedRect(-w / 2 + 2, -15, w, 30, 13);
        g.fillStyle(fill, 1).fillRoundedRect(-w / 2, -16, w, 30, 13);
        g.lineStyle(2, 0x3b2a1a, 1).strokeRoundedRect(-w / 2, -16, w, 30, 13);
        c.add([g, t]);
        return c;
    }

    /** An industry with a world opens its map; the others go straight to their practice room. */
    private go(id: string): void {
        const world = worldForIndustry(id);
        this.cameras.main.fadeOut(250, 0, 0, 0);
        this.cameras.main.once("camerafadeoutcomplete", () =>
            world ? this.scene.start("World", { world: world.id, from: this.from }) : this.scene.start("Place", { id }),
        );
    }

    private leave(to: "Hub" | "Title"): void {
        this.cameras.main.fadeOut(250, 0, 0, 0);
        this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start(to));
    }
}
