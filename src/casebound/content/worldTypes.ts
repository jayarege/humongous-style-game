import type { CaseData, Choice, L, PlaceDef } from "../types";

/**
 * An industry world: each industry island on the Industry menu opens its own world, with its own map, places, a
 * short story that teaches how the industry works, four cases and a finale. One file per world in content/worlds/.
 * See docs/industry-worlds.md.
 */

export interface WorldArea {
    /** The sign's centre. */
    label: [number, number];
    outline: [number, number][];
    /** What it is on the map, for the hover line. */
    what: string;
}

export interface WorldFinaleStep {
    /** Which case this pitch is about (its result shows on the sign). */
    caseId: string;
    ask: L[];
    options: Choice[];
}

export interface WorldDef {
    id: string;
    /**
     * New places this world adds (its case places, and optionally its HQ: an entry for the HQ id overrides the
     * industry's practice room, e.g. to rename it or give it a new background). Places moved in from the Undercase
     * stay in content/places.ts and are only listed in `places`.
     */
    placeDefs: Record<string, PlaceDef>;
    /** New cases this world adds, by id. Moved-in districts keep their case in content/cases.ts. */
    cases: Record<string, CaseData>;
    /** Background art this world adds, as names in public/art/rooms/<name>.webp (its map included). */
    rooms: string[];
    /** The Industry menu island (INDUSTRY_MENU id) that opens this world. Also its practice room's place id. */
    industry: string;
    name: string;
    tagline: string;
    map: string;
    /** The world's home base: its practice room (Quick Math, Who Does What, Case Drill) and where the finale runs. */
    hq: string;
    /** Case places in the order the story suggests (bottom of The Stack to the top). */
    places: string[];
    areas: Record<string, WorldArea>;
    /** First time in the HQ: the story setup. */
    intro: L[];
    /** First time in each case place: how this part of the industry makes money, before the case. */
    lessons: Record<string, L[]>;
    /** In the HQ once every case is solved, before the finale. */
    ready: L[];
    finale: { title: string; intro: L[]; steps: WorldFinaleStep[]; wrap: { question: string; options: Choice[] }; outro: L[] };
}
