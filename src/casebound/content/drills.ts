/**
 * Case Drills: five-minute versions of real casebook cases, played in the industry rooms.
 *
 * Each visit, a room rolls a random case type, then picks a drill of that type, preferring ones from the room's
 * industry. A drill is: the prompt, pick the framework buckets, read an exhibit, the key facts, one math question,
 * then the recommendation. Every drill names the casebook and PDF page, so the full case is one click away for live
 * practice.
 *
 * The drills live in cases/<type>/<id>.md, one Markdown file per case (see cases/README.md). Add a file there and
 * it shows up in the game. Written in our own words from the casebooks (see docs/case-library.md).
 */
import { parseCase } from "./caseFile";
import { DRILL_TYPES, type Drill } from "./drillTypes";

export * from "./drillTypes";

const FILES = import.meta.glob("/cases/**/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export const DRILLS: Drill[] = Object.entries(FILES)
    .filter(([path]) => !path.endsWith("README.md"))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, src]) => parseCase(src, path));

/**
 * A room's roll: a random case type (from the types that have drills), then a drill of that type. Prefers the room's
 * industry, then drills not played yet, so repeat visits move through the library.
 */
export function pickDrill(room: string, played: readonly string[], rnd: () => number = Math.random): Drill {
    const types = DRILL_TYPES.filter((t) => DRILLS.some((d) => d.type === t));
    const type = types[Math.floor(rnd() * types.length)];
    const ofType = DRILLS.filter((d) => d.type === type);
    const fresh = ofType.filter((d) => !played.includes(d.id));
    const tiers = [fresh.filter((d) => d.industries.includes(room)), fresh, ofType.filter((d) => d.industries.includes(room)), ofType];
    const pool = tiers.find((t) => t.length > 0) ?? ofType;
    return pool[Math.floor(rnd() * pool.length)];
}
