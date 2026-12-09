/**
 * Case Drills: five-minute versions of real casebook cases, played in the industry rooms.
 *
 * Each visit, a room picks a drill from its own industry: a random case type among that industry's drills, then a
 * drill of that type. A drill is: the prompt, restate it and ask clarifying questions, pick the framework buckets,
 * read an exhibit, the key facts, one math question, then the recommendation. Every drill names the casebook and PDF
 * page, so the full case is one click away for live practice.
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
 * A room's roll. The room's own industry while it has unplayed drills. Once you've played them all, an unplayed drill
 * from another industry (the host says so), and only after the whole library is played, repeats from the room. Within that pool, a random case type, then a random
 * drill of that type, so every type the industry has comes up.
 */
export function pickDrill(room: string, played: readonly string[], rnd: () => number = Math.random): Drill {
    const here = DRILLS.filter((d) => d.industries.includes(room));
    const fresh = (list: Drill[]) => list.filter((d) => !played.includes(d.id));
    const pool = [fresh(here), fresh(DRILLS), here, DRILLS].find((t) => t.length > 0) ?? DRILLS;
    const types = DRILL_TYPES.filter((t) => pool.some((d) => d.type === t));
    const type = types[Math.floor(rnd() * types.length)];
    const ofType = pool.filter((d) => d.type === type);
    return ofType[Math.floor(rnd() * ofType.length)];
}
