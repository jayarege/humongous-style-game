# Industry Practice: storyboard

Industry Practice is the formula side of Casebound: pick an industry, walk into its room, and drill the casebook
formulas that industry leans on. It runs separately from the story, so it can be played before the tutorial.

## Screen by screen

| # | Screen | What the player sees | What they do | Where it goes |
| --- | --- | --- | --- | --- |
| 1 | Title | Casebound logo, Wren and Gus. Buttons: Start / Continue story, Industry Practice, New game. | Click Industry Practice. | 2 |
| 2 | Industry Practice menu | 15 tiles, one per casebook industry, each listing the formulas it drills. Ready rooms say "▶ Play" (or "best 2 / 3"); the rest say "Room coming soon". A perfect score turns the tile green. | Click a ready tile. "◀ Menu" goes back. | 3 or 1 |
| 3 | Industry room | The room's background with Wren, Gus and the room's host. Gus points at the host on the first visit. Top-left: room name and an "Industries" button. | Click the host. | 4, or 2 via Industries |
| 4 | Quick Math intro | The host explains: 3 questions, real numbers, speed star for answering within 20 seconds. | Click to continue. | 5 |
| 5 | Question (×3) | "Quick Math 1 of 3: Break-even", a short case-style prompt, 3 answers in random order. | Pick an answer. | 6 |
| 6 | Answer card | "Right, in 12s. Speed star!" or "Not quite. It's 4,000." Then the formula and the worked math. | Next / Got it. | 5, then 7 after the third |
| 7 | Verdict | The host gives the score and speed stars with a one-line verdict; a toast confirms it. Best score is saved. | Click the host to replay, or Industries to leave. | 4 or 2 |

The island map's "Industry Practice" button (next to the Card Album) opens screen 2 too, and "◀ Map" returns there.

## Rooms

All 15 industries have their questions written (4 to 6 each, in `QUESTIONS` in `src/casebound/content/formulas.ts`).
A room turns playable once its background exists and it has a place.

| Room | Host | Status |
| --- | --- | --- |
| Airline | Okafor | Playable (reuses the Runway Row background) |
| Healthcare | Dr. Helga Sprocket | Playable |
| The other 13 | Picked when each background is in | Questions written, background not made yet |

## Adding a room

1. Make the background: `npm run art:mj -- --only <id>`, pick one of the 4, save it as `public/art/rooms/industry_<id>.webp`.
2. Add `industry_<id>` to `ROOMS` in `src/casebound/assets.ts`.
3. Add a place with `formulas: true` and a host in `src/casebound/content/places.ts`.
4. Its questions are already in `QUESTIONS` in `src/casebound/content/formulas.ts`; edit them there if you like (the content tests check every one).

The tile on the menu switches from "coming soon" to "Play" on its own.
