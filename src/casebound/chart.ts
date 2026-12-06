import Phaser from "phaser";
import type { Exhibit } from "./content/drills";
import { rand, shuffledOrder } from "./rng";
import { addText, AUTO, autoLog, FONT, INK, makeButton, makePanel } from "./ui";

const COLORS = [0x3b7dd8, 0xf2a33a, 0x5bb36b, 0xc0504d, 0x8e5bc7, 0x2a9d9b];
const GRID = 0xd8cdb4;
const AXIS = 0x6b5a80;
const CHART_H = 230;

/** Formats a chart value with the exhibit's unit, e.g. $91, 30%, $1.5M. */
export function fmt(v: number | string | null, ex: Pick<Exhibit, "unit">): string {
    if (v === null) return "";
    if (typeof v === "string") return v;
    const d = ex.unit?.decimals;
    const n = Math.abs(v).toLocaleString("en-US", d === undefined ? {} : { minimumFractionDigits: d, maximumFractionDigits: d });
    return `${v < 0 ? "−" : ""}${ex.unit?.prefix ?? ""}${n}${ex.unit?.suffix ?? ""}`;
}

function label(scene: Phaser.Scene, parent: Phaser.GameObjects.Container, x: number, y: number, text: string, opts: { size?: number; w?: number; bold?: boolean; origin?: [number, number]; color?: string } = {}) {
    const t = scene.add.text(x, y, text, {
        fontFamily: FONT,
        fontSize: `${opts.size ?? 14}px`,
        fontStyle: opts.bold ? "bold" : "normal",
        color: opts.color ?? INK,
        align: "center",
        wordWrap: opts.w ? { width: opts.w } : undefined,
    });
    t.setOrigin(...(opts.origin ?? [0.5, 0]));
    parent.add(t);
    return t;
}

/** Draws a bar or line chart, or a table, into `parent` at (x, y), `w` wide. Returns the height used. */
export function drawExhibit(scene: Phaser.Scene, parent: Phaser.GameObjects.Container, ex: Exhibit, x: number, y: number, w: number): number {
    const g = scene.add.graphics();
    parent.add(g);
    if (ex.kind === "table") {
        const cols = ex.categories.length + 1;
        const first = Math.min(260, w * 0.34);
        const cw = (w - first) / (cols - 1);
        const rowH = ex.series.length > 9 ? 26 : 34;
        g.fillStyle(0xf3e6c4, 1).fillRect(x, y, w, rowH);
        ex.categories.forEach((c, i) => label(scene, parent, x + first + cw * i + cw / 2, y + 8, c, { bold: true, w: cw - 6, size: 15 }));
        ex.series.forEach((r, ri) => {
            const ry = y + rowH * (ri + 1);
            if (ri % 2 === 1) g.fillStyle(0xfbf3df, 1).fillRect(x, ry, w, rowH);
            label(scene, parent, x + 8, ry + 8, r.name, { origin: [0, 0], size: 15, bold: true });
            r.values.forEach((v, ci) => label(scene, parent, x + first + cw * ci + cw / 2, ry + 8, fmt(v, ex), { size: 15 }));
        });
        g.lineStyle(2, AXIS, 0.6).strokeRect(x, y, w, rowH * (ex.series.length + 1));
        return rowH * (ex.series.length + 1);
    }

    // Bar or line: value range always includes zero.
    const nums = ex.series.flatMap((s) => s.values.filter((v): v is number => typeof v === "number"));
    const max = Math.max(0, ...nums);
    const min = Math.min(0, ...nums);
    const span = max - min || 1;
    const legendH = ex.series.length > 1 ? 24 : 0;
    const top = y + legendH + 18;
    const plotH = CHART_H - legendH - 18;
    const left = x + 10;
    const plotW = w - 20;
    const yOf = (v: number) => top + ((max - v) / span) * plotH;
    const zero = yOf(0);
    const n = ex.categories.length;
    const groupW = plotW / n;

    // Legend.
    if (legendH) {
        let lx = x + 10;
        ex.series.forEach((s, i) => {
            g.fillStyle(COLORS[i % COLORS.length], 1).fillRect(lx, y + 4, 14, 14);
            const t = label(scene, parent, lx + 20, y + 2, s.name, { origin: [0, 0], size: 14 });
            lx += 20 + t.width + 22;
        });
    }
    g.lineStyle(1, GRID, 1);
    for (let k = 0; k <= 4; k++) g.lineBetween(left, top + (plotH * k) / 4, left + plotW, top + (plotH * k) / 4);
    g.lineStyle(2, AXIS, 1).lineBetween(left, zero, left + plotW, zero);

    if (ex.kind === "bar") {
        const bw = Math.min(56, (groupW * 0.72) / ex.series.length);
        ex.series.forEach((s, si) => {
            s.values.forEach((v, ci) => {
                if (typeof v !== "number") return;
                const bx = left + groupW * ci + (groupW - bw * ex.series.length) / 2 + bw * si;
                const y0 = Math.min(yOf(v), zero);
                g.fillStyle(COLORS[si % COLORS.length], 1).fillRect(bx, y0, bw - 3, Math.max(2, Math.abs(yOf(v) - zero)));
                label(scene, parent, bx + (bw - 3) / 2, v >= 0 ? yOf(v) - 18 : yOf(v) + 2, fmt(v, ex), { size: 13 });
            });
        });
    } else {
        ex.series.forEach((s, si) => {
            const color = COLORS[si % COLORS.length];
            const pts = s.values.map((v, ci) => (typeof v === "number" ? new Phaser.Math.Vector2(left + groupW * ci + groupW / 2, yOf(v)) : null));
            g.lineStyle(3, color, 1);
            for (let i = 1; i < pts.length; i++) {
                const a = pts[i - 1];
                const b = pts[i];
                if (a && b) g.lineBetween(a.x, a.y, b.x, b.y);
            }
            pts.forEach((p, i) => {
                if (!p) return;
                g.fillStyle(color, 1).fillCircle(p.x, p.y, 5);
                label(scene, parent, p.x, p.y - 22, fmt(s.values[i], ex), { size: 13, color: "#" + color.toString(16).padStart(6, "0") });
            });
        });
    }
    // Negative bars carry their value label below them, so leave room before the category labels.
    let bottom = top + plotH + (min < 0 ? 22 : 6);
    let tallest = 0;
    ex.categories.forEach((c, ci) => {
        const t = label(scene, parent, left + groupW * ci + groupW / 2, bottom, c, { size: 14, w: groupW - 6 });
        tallest = Math.max(tallest, t.height);
    });
    bottom += tallest;
    return bottom - y;
}

/** Shows just the exhibit (no options), near the top, while the player types about it. Returns a closer. */
export function exhibitView(scene: Phaser.Scene, ex: Exhibit): { close: () => void } {
    const width = 920;
    const panel = makePanel(scene, width);
    const { content, x, top } = panel;
    let y = top + 18;
    y += addText(scene, content, x + 28, y, width - 56, `Exhibit: ${ex.title}`, 23, true).height + 10;
    y += drawExhibit(scene, content, ex, x + 28, y, width - 56) + 8;
    if (ex.note) y += addText(scene, content, x + 28, y, width - 56, ex.note, 15).height + 6;
    panel.layout(y - top + 14);
    let open = true;
    return {
        close: () => {
            if (open) panel.destroy();
            open = false;
        },
    };
}

/** Shows an exhibit with a question under it. Resolves with the picked option's original index. */
export function exhibitChoice(scene: Phaser.Scene, ex: Exhibit): Promise<number> {
    if (AUTO) {
        const pick = Math.floor(rand() * ex.options.length);
        autoLog.push(`[exhibit] ${ex.title} -> ${ex.options[pick]}`);
        return Promise.resolve(pick);
    }
    return new Promise((resolve) => {
        const width = 920;
        const panel = makePanel(scene, width);
        const { content, x, top } = panel;
        let y = top + 18;
        y += addText(scene, content, x + 28, y, width - 56, `Exhibit: ${ex.title}`, 23, true).height + 10;
        y += drawExhibit(scene, content, ex, x + 28, y, width - 56) + 8;
        if (ex.note) y += addText(scene, content, x + 28, y, width - 56, ex.note, 15).height + 6;
        y += addText(scene, content, x + 28, y + 4, width - 56, ex.q, 19, true).height + 14;
        for (const i of shuffledOrder(ex.options.length, ex.options.join("|"))) {
            const b = makeButton(scene, content, x + 28, y, width - 56, ex.options[i], () => {
                panel.destroy();
                resolve(i);
            });
            y += b.height + 7;
        }
        panel.layout(y - top + 14);
    });
}
