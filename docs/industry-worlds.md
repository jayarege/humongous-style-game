# Industry worlds

Each industry island on the Industry menu opens its own world: a painted map, five places, a short story that
teaches how the industry makes money, four cases and a finale. The Undercase's districts move into their industry's
world as each world is built, and the Undercase becomes the hub between worlds.

| Screen | What happens |
| --- | --- |
| Industry menu | Click an island. An industry with a world opens its map; the rest still open their practice room. |
| World map | The world's painting, each place traced so it glows on hover, with a sign showing progress. Solved places stay lit. "◀ Industries" and "The Undercase" lead back. |
| HQ | The industry's practice room (Quick Math, Who Does What, Case Drill). The first visit plays the story setup. Once all four cases are solved, its host's menu offers the finale. |
| Case place | The first visit plays a short lesson on that part of the industry, then the client's case. "Map" goes back to the world map. |
| Finale | Pitch each case's answer to an investor in one line, then say what ties the industry together. Winning marks the world done. |

## Built so far

| World | Industry | Places (story order) | Finale |
| --- | --- | --- | --- |
| Circuit Cove | Technology | Cove HQ (Fizz); The Stack, bottom to top: Chip Lab (Moss, pricing), Server Farm (Plum, market entry), Greenhouse (Quill, growth; moved from the Undercase), Stream Studio (Reel, profitability) | Launch Night: pitch the Stack to the Duke |

Circuit Cove's lesson: tech is a stack. Chips at the bottom, the cloud runs on chips, software runs on the cloud,
apps run on software, and money flows down from the app you pay for to the chips.

## Adding a world

A world is two files, plus its art. Nothing shared needs editing: worlds are found automatically.

1. **`src/casebound/content/worlds/<industry>.ts`** exports `world: WorldDef` (types in `content/worldTypes.ts`).
   Copy the shape of `worlds/tech.ts`:
   - `industry` and `hq`: the Industry menu id (`content/formulas.ts`). The HQ is that industry's practice room;
     an entry for it in `placeDefs` can rename it or give it its own background.
   - `places`: four case places in story order. A district moved in from the Undercase is just listed here (its
     place and case stay in `places.ts` and `cases.ts`, and it leaves the Undercase automatically). New places go
     in `placeDefs`, new cases in `cases`. No Framework Cards on new places (the album holds nine).
   - `rooms`: every new background, map included, as `public/art/rooms/<name>.webp` names.
   - `areas`: each place's outline and sign position, traced in the map's 1920x1080 pixels.
   - `intro`, `lessons` (one per place: how this part of the industry makes money), `ready`, `finale`.
2. **`tools/world-art/<industry>.json`**: the map (`"map": true`) and each new room, as Midjourney subjects. Run
   `npm run art:world -- <industry>`, look at the sheets in `art-review/`, then keep one of each with
   `npm run art:world -- --pick <name>=<n> ...`.
3. `npm test` checks every world: real places and cases, nothing overwritten, an area for each place inside the map,
   speakers for every line, art that exists, and a finale that pitches each case once and can be won.
   `npm run e2e` plays every world through.
