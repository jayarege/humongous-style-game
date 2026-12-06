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

1. **Story and cases.** Pick four cases that each teach one part of the industry, ideally one per case type. Move
   the industry's Undercase district in if it has one (take it out of `DISTRICTS` in `content/places.ts`). Write new
   cases in `src/casebound/content/worldCases/<world>.ts` and add them to `CASES` in `content/cases.ts`.
2. **Art.** Add the world to `WORLD_ART` in `tools/world-art.mjs`: a 16:9 map whose places are easy to tell apart
   (separate buildings, or floors of one building), plus a prompt for each new room. Run
   `npm run art:world -- <world>`, look at the sheets in `art-review/`, then keep one of each with
   `npm run art:world -- --pick <name>=<n> ...`. Add the room names to `ROOMS` in `src/casebound/assets.ts`.
3. **Places.** Add each new place to `PLACES` in `content/places.ts` (background, host, case, `doneLines`).
4. **World.** Add it to `WORLDS` in `content/worlds.ts`: map, HQ (the industry's practice room id), places, the
   traced `areas` (in the map's 1920x1080 pixels), the intro, one lesson per place, the "ready" lines and the finale.
5. **The Undercase.** If a district moved, point its spot on the island map at the world (see the glasshouse in
   `HubScene.ts`).
6. `npm test` checks every world: real places and cases, an area for each place inside the map, speakers for every
   line, and a finale that pitches each case once and can be won. `npm run e2e` plays every world through.
