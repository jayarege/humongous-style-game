---
id: gaming_challenges
title: Gaming Challenges
source: Michigan Ross 2022, page 26
type: Market Entry
industries: [media, tech]
difficulty: Easy
led_by: interviewee
---

# Gaming Challenges

## Prompt

Storm Games makes computer games. Its hit online role playing game (RPG) still brings in steady cash, but new
players have dried up and revenue per user has flattened. The company plans to go public soon and wants a growth
story for investors. How can Storm Games keep growing?

## Clarifying answers

Give these only if the candidate asks.

- **RPG:** a role playing game.
- **Target:** no set number yet. The company is still weighing options.
- **Track record:** Storm Games has only ever built RPGs, and only for computers.
- **After the brainstorm:** the company has chosen to build a new mobile game. It must pick a genre (RPG, adventure
  or sports) and wants its investment paid back within one year.

## Framework

Pick 3:

- [x] How big is each mobile segment, and how fast is it growing?
- [x] Can we build games outside RPGs? (skills, synergies, risk to our name)
- [x] What does each genre earn and cost? (revenue per player, build cost, payback)
- [ ] Should Storm Games buy a console maker? *Far too big a bet, and it isn't the decision on the table.*
- [ ] How do we cut server costs on the current game? *A cost fix for the old game, not a growth plan.*
- [ ] What should the IPO share price be? *The bankers set that. We need the growth story first.*

## Key facts

- Two ways to grow: earn more from the current game (prices, ads, in-game items, paid product placement) or launch
  new games. Storm Games picks a new mobile game.
- App stores keep 30% of gross revenue, so Storm Games keeps 70% of each dollar players spend.
- Gross revenue per player account per year: RPG $7.50, adventure $9.38, sports $9.69. One person can hold accounts
  in several games.
- Build costs: RPG $15M, adventure $18M, sports $20.15M. Sports is high because of athlete and team licenses; RPG
  is low because the team already knows the genre.

## Exhibit 1: Mobile game revenue by segment ($B)

Show this when the candidate asks about the market.

```chart
{
  "kind": "bar",
  "categories": ["2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021 (F)"],
  "series": [
    { "name": "RPG", "values": [3, 3, 5, 7, 9, 10, 12, 11] },
    { "name": "Sports", "values": [3, 3, 5, 7, 11, 13, 18, 15] },
    { "name": "Adventure", "values": [6, 6, 7, 9, 11, 12, 15, 13] },
    { "name": "Other genres", "values": [3, 4, 4, 5, 5, 5, 6, 5] }
  ],
  "unit": { "prefix": "$" },
  "note": "Gross revenue per player account a year: RPG $7.50, adventure $9.38, sports $9.69, other $5.86. App stores keep 30%."
}
```

**Ask:** What stands out?

- [x] The market grows fast, driven by sports and adventure, while RPG grows slowly. The 2020 spike is likely Covid,
  and 2021 falls back toward the trend.
- [ ] The market is shrinking, since 2021 is down from 2020, so Storm Games should stay on computers.
- [ ] RPG is the biggest and fastest growing segment, so sticking with RPG is the obvious call.

**Why:** One down year after a lockdown spike isn't a decline. The growth sits in sports and adventure, which points
Storm Games beyond its comfort zone.

## Exhibit 2: Cost to build a mobile game, by genre ($M)

Reference for the payback math.

```chart
{
  "kind": "table",
  "categories": ["Design", "Coding", "Marketing", "Legal and licensing", "Total"],
  "series": [
    { "name": "RPG", "values": [3.50, 6.00, 4.00, 1.50, 15.00] },
    { "name": "Adventure", "values": [7.50, 6.00, 3.25, 1.25, 18.00] },
    { "name": "Sports", "values": [4.00, 8.00, 2.00, 6.15, 20.15] }
  ],
  "unit": { "prefix": "$", "decimals": 2 }
}
```

## Math

**Ask:** How many player accounts does an adventure game need to pay back its $18M cost in one year?

- [ ] About 1.9M
- [ ] About 2.4M
- [x] About 2.7M
- [ ] About 2.9M

**Work:** Net revenue per account = $9.38 × 70% ≈ $6.57. $18M ÷ $6.57 ≈ 2.74M accounts. Same method: RPG
$15M ÷ $5.25 ≈ 2.86M, sports $20.15M ÷ $6.78 ≈ 2.97M. Adventure needs the fewest. Note: the casebook's guide uses a
20% commission (and divides RPG by $5.80), but its own exhibit says 30%. At 30% the numbers are higher, and adventure
still wins.

## Brainstorm

**Ask:** At a high level, how can Storm Games grow revenue?

- **Current game:** raise prices, show periodic ads, sell more in-game items and merchandise, sell product placement
  to brands.
- **New games:** new platforms (mobile, console) and new genres.

## Recommendation

- [x] Build a mobile adventure game. It costs more than an RPG, but higher revenue per player means it needs the
  fewest accounts (about 2.7M) to pay back in a year, and the segment is growing.
- [ ] Build a mobile RPG. It's the cheapest game to build and plays to what the team already knows.
- [ ] Build a sports game. It has the highest revenue per player and the biggest segment.

**Why:** Cheapest to build isn't cheapest to pay back. Adventure needs the fewest players to earn back its cost,
while sports' licensing bill eats its revenue edge.

**Risks:** Storm Games has never built anything but RPGs. Averages can hide a wide spread of results. A flop could
hurt the brand right before the IPO.

**Next steps:** check whether the team can build an adventure game or needs outside talent, and look at the range of
revenue per player, not just the average.
