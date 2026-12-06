# Industry Practice: storyboard

Industry Practice is the formula side of Casebound: pick an industry, walk into its room, and drill the casebook
formulas that industry leans on. It runs separately from the story, so it can be played before the tutorial.

## Screen by screen

| # | Screen | What the player sees | What they do | Where it goes |
| --- | --- | --- | --- | --- |
| 1 | Title | Casebound logo, Wren and Gus. Buttons: Start / Continue story, Industry Practice, New game. | Click Industry Practice. | 2 |
| 2 | Industry Practice menu | The painted "Choose an industry" map: 15 floating islands, one per casebook industry. Playable islands show PLAY NOW; the rest show a padlock. Hovering shows the formulas it drills and your best score along the bottom; a perfect score adds a ★ 3/3 tag. | Click a playable island. "◀ Menu" goes back. | 3 or 1 |
| 2b | Host's menu | Clicking the host asks: Quick Math (formulas) or Who Does What (the companies behind the industry). | Pick one. | 4 or 8 |
| 3 | Industry room | The room's background with Wren, Gus and the room's host. Gus points at the host on the first visit. Top-left: room name and an "Industries" button. | Click the host. | 4, or 2 via Industries |
| 4 | Quick Math intro | The host explains: 3 questions, real numbers, speed star for answering within 20 seconds. | Click to continue. | 5 |
| 5 | Question (×3) | "Quick Math 1 of 3: Break-even", a short case-style prompt, 3 answers in random order. | Pick an answer. | 6 |
| 6 | Answer card | "Right, in 12s. Speed star!" or "Not quite. It's 4,000." Then the formula and the worked math. | Next / Got it. | 5, then 7 after the third |
| 7 | Verdict | The host gives the score and speed stars with a one-line verdict; a toast confirms it. Best score is saved. | Click the host to replay, or Industries to leave. | 4 or 2 |

### Who Does What (from docs: Casebound-Industry-Players)

| # | Screen | What happens |
| --- | --- | --- |
| 8 | Wrong desk | Narration: something landed on Wren's desk by mistake (a boarding pass, a lipstick, a declined receipt). The host explains the problem. |
| 9 | Who does what (×3) | "Who builds the plane?" Pick the kind of company. Wrong picks grey out; the right one reveals the real names ("Boeing and Airbus build aircraft"). |
| 10 | Gus's brainstorm | Pick the 3 smart moves out of 6. The result tags each good move "the company controls this" or "needs a partner". |
| 11 | Island stamp | A company the player hasn't seen, in one sentence. Name its role and a real peer; both right earns the island's ✦ STAMP on the menu. |
| 12 | Say it in an interview | One line to say out loud in a case, then done. |

Content: `src/casebound/content/players.ts` (all 15 industries).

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

1. Make the backgrounds: `npm run art:mj` (all missing rooms) or `npm run art:mj -- --only pe` (one).
2. Keep one option per room and upload: `npm run art:pick -- pe=2 media=3`. That renames the keeper to
   `industry_<id>.webp`, deletes the other options, adds the room to `src/casebound/content/industryArt.generated.ts`,
   commits and pushes. The room is playable on the next load, with its host from `INDUSTRY_PLACES` in `places.ts`
   and its questions from `QUESTIONS` in `formulas.ts`.

The menu art is `public/art/ui/industry_menu.webp`. Its padlocks and PLAY NOW pills are painted on, so the game
draws its own badge over any island whose state differs (see `PAINTED_READY` in `IndustryScene.ts`).

## Making characters feel alive

Every character in a room breathes (a few pixels up and down) and sways faintly from the feet, each on its own
timing (`src/casebound/alive.ts`). Characters with an eyes-closed frame also blink every few seconds, now and then
twice.

To add a blink: open the character's closed-mouth frame (`public/characters/<id>/<id>-closed.png`) in Midjourney's
Editor, erase only the eyes, and make two versions: "same character, eyes fully closed" and "same character, eyes
half closed". Download both, then run `npm run art:blink -- <id> <closed eyes file> <half eyes file> --push`. The
half version is optional, but with it the blink eases open, half, closed, half, open. The tool blends in only the
eye area, so nothing else shifts.
