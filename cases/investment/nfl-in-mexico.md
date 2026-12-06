---
id: nfl_in_mexico
title: NFL in Mexico
source: Darden 2022-23, page 79
type: Investment and Opportunity
industries: [media]
---

# NFL in Mexico

## Prompt

A wealthy former telecom founder is weighing an investment. America's pro football league plans its first
international team, in Mexico City, and is looking for owners. The client wants a positive NPV from owning and
running the team. Should he bid?

## Framework

Pick 3:

- [x] What does it cost up front? (team price, expansion fee, stadium)
- [x] What will the team earn and spend each year? (TV deal, tickets, ads, merchandise vs salaries)
- [x] What's special about Mexico and the owner? (fan demand, soccer as a rival, permits, telecom synergies)
- [ ] Which players should the team draft first? *Way too early. Decide whether to own the team at all.*
- [ ] How popular is the league in the US? *The question is a Mexico City team.*
- [ ] Should he buy a soccer team instead? *A fair alternative to mention at the end, not the analysis.*

## Key facts

- Upfront: $2.25B for the team, a $250M expansion fee and $500M to set up the stadium and offices, $3.0B in all.
- Each year the team plays 8 home games. Per home game: $10M of tickets, $7M of ads, $8M of merchandise and $5M of
  concessions. Plus $290M a year from the league TV deal.
- Costs are $250M a year (mostly player salaries).
- Assume he keeps the team forever. Use a 14% hurdle rate and 4% growth.

## Exhibit 1: Ticket sales per home game

```chart
{
  "kind": "table",
  "categories": [
    "Seats",
    "Price",
    "Expected sold"
  ],
  "series": [
    {
      "name": "Lower bowl",
      "values": [
        "20,000",
        "$200",
        "90%"
      ]
    },
    {
      "name": "Mezzanine",
      "values": [
        "35,000",
        "$100",
        "80%"
      ]
    },
    {
      "name": "Upper deck",
      "values": [
        "80,000",
        "$50",
        "75%"
      ]
    },
    {
      "name": "Luxury boxes",
      "values": [
        "1,200",
        "$500",
        "100%"
      ]
    }
  ]
}
```

**Ask:** Which section brings in the most ticket money per game?

- [x] Lower bowl ($3.6M)
- [ ] Upper deck ($3.0M)
- [ ] Mezzanine ($2.8M)
- [ ] Luxury boxes ($0.6M)

**Why:** Seats × price × share sold. Lower bowl: 20,000 × $200 × 90% = $3.6M. All four together make $10M a game.

## Math

**Ask:** Yearly revenue is $530M and costs are $250M. Valued forever at 14% with 4% growth, minus the $3.0B upfront, what's
the NPV?

- [ ] −$1.0B
- [x] −$0.2B
- [ ] +$0.2B
- [ ] +$2.8B

**Work:** Profit = $530M − $250M = $280M. Value = $280M / (14% − 4%) = $2.8B. NPV = $2.8B − $3.0B = −$0.2B.

## Recommendation

- [x] Don't bid at these numbers: the NPV is about −$0.2B. It's close, though, so if he loves the idea, the gap could
  close by using the stadium on non-game days or earning more per game. Many estimates are uncertain for a
  first-ever market.
- [ ] Bid. Pro football teams always go up in value.
- [ ] Bid, but only if he can also buy a soccer team.

**Why:** Lead with the number, then say how close it is. The stadium sits empty 357 days a year, which is the best lever if
he still wants in.
