import type { WorldDef } from "./worldTypes";

export type { WorldArea, WorldDef, WorldFinaleStep } from "./worldTypes";

/**
 * Every industry world, one file each in content/worlds/ (each exports `world`). Found automatically, so adding a
 * world never touches a shared file. See docs/industry-worlds.md.
 */
const modules = import.meta.glob<{ world: WorldDef }>("./worlds/*.ts", { eager: true });

export const WORLDS: Record<string, WorldDef> = Object.fromEntries(
    Object.values(modules)
        .map((m) => m.world)
        .sort((a, b) => a.id.localeCompare(b.id))
        .map((w) => [w.id, w]),
);

/** The world a place belongs to (its HQ or one of its case places), if any. */
export function worldOf(placeId: string): WorldDef | undefined {
    return Object.values(WORLDS).find((w) => w.hq === placeId || w.places.includes(placeId));
}

/** The world an Industry menu island opens, if it has one yet. */
export function worldForIndustry(industry: string): WorldDef | undefined {
    return Object.values(WORLDS).find((w) => w.industry === industry);
}
