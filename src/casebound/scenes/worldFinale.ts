import type { WorldDef } from "../content/worlds";
import { commit, save } from "../save";
import type { Choice } from "../types";
import { AUTO, toast } from "../ui";
import type { PlaceScene } from "./PlaceScene";

/** Asks until right, greying out wrong picks. Returns whether it was right first time. */
async function untilRight(scene: PlaceScene, title: string, prompt: string, options: Choice[]): Promise<boolean> {
    const disabled = new Set<number>();
    for (;;) {
        const [i] = await scene.choose({ title, prompt, options: options.map((o) => o.text), disabled });
        const o = options[i];
        if (o.reply) await scene.talk(o.reply);
        if (o.ok) return disabled.size === 0;
        disabled.add(i);
    }
}

/**
 * A world's finale: pitch each case's answer to an investor in one line, then say what ties the industry together.
 * Winning it marks the world done. It can be replayed.
 */
export async function runWorldFinale(scene: PlaceScene, w: WorldDef): Promise<void> {
    const f = w.finale;
    await scene.talk(f.intro);
    let first = 0;
    for (const [n, step] of f.steps.entries()) {
        await scene.talk(step.ask);
        if (await untilRight(scene, `${f.title}: pitch ${n + 1} of ${f.steps.length}`, step.ask.map((l) => l[1]).join(" "), step.options)) first += 1;
    }
    if (await untilRight(scene, f.title, f.wrap.question, f.wrap.options)) first += 1;
    await scene.talk(f.outro);
    const s = save();
    if (!s.worldsDone.includes(w.id)) s.worldsDone.push(w.id);
    commit();
    await scene.notice(`${w.name}: launched!`, `You pitched all ${f.steps.length} floors and tied the industry together.\nRight first time: ${first} of ${f.steps.length + 1}.`, "To the map");
    toast(scene, `${w.name} complete`);
    // "To the map": back to the world's map, where every spot now shows its star. (Test mode stays put.)
    if (AUTO) return;
    scene.cameras.main.fadeOut(300, 0, 0, 0);
    scene.cameras.main.once("camerafadeoutcomplete", () => scene.scene.start("World", { world: w.id }));
}
