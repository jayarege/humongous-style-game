---
id: playing_with_fire
title: Playing with Fire
source: Berkeley Haas 2025-26, page 84
type: Operations and Cost
industries: [nonprofit]
difficulty: Medium
led_by: interviewer
---

# Playing with Fire

## Prompt

A Bay Area parks department runs five redwood parks. Wildfire risk is climbing because of climate change, overgrown
brush and more people living nearby. Last year a major fire destroyed the visitor buildings at Big Basin, closing the
park and drawing public criticism. The department spends $90M a year on fire prevention and response across the five
parks. Over the next five years, fire suppression costs are expected to rise 50%, but the budget only 9%. How should
the department prioritize fire mitigation?

## Clarifying answers

Give these only if the candidate asks.

- **Access:** parks must stay open to visitors during prevention work.
- **Scrutiny:** busy parks get more media attention after a fire.
- **Grants:** the department can apply for federal wildfire grants, but approval takes 6 to 12 months.
- **Timing:** controlled burns only happen in cooler, wetter months. Hardening buildings takes up to 2 years but lasts.

## Framework

Pick 3:

- [x] Which parks face the most risk? (risk score, fires per year, acres of forest, nearby towns)
- [x] What does each prevention tool cost, and where does the budget fall short? (burns, thinning, staffing, hardening)
- [x] Who is exposed, and where else can money come from? (visitors, public visibility, grants, partners)
- [ ] Should the department close the busiest parks? *Parks must stay open during prevention work.*
- [ ] How do we raise park entry fees to cover the gap? *A small lever that doesn't decide where the money goes.*
- [ ] Should the department buy more parkland? *It can't fund the parks it has.*

## Key facts

- Each park's yearly plan: controlled burns on all its forest at $1,000 an acre, mechanical thinning on 25% of it at
  $2,000 an acre, $5M of fire watch staffing, and $2.5M to harden buildings.
- That puts Big Basin at about $37.5M, Muir Woods $8.4M, Portola $12M, Butano $13.5M and Henry Cowell $15M.
- If suppression staffing rises 50% ($5M to $7.5M per park), the gaps vs budget are: Big Basin $2.5M, Portola $2.0M,
  Henry Cowell $1.5M, Butano $1.0M.
- In total the five parks fall about $8.9M short, more than the $8.1M a 9% budget rise would add.

## Exhibit 1: The five redwood parks

```chart
{
  "kind": "table",
  "categories": ["Visitors a year", "Acres of forest", "Fire risk (1 to 5)", "Fires a year", "Fire budget"],
  "series": [
    { "name": "Big Basin", "values": ["450,000", "20,000", 5, 3, "$37.5M"] },
    { "name": "Muir Woods", "values": ["1,100,000", "600", 3, 1, "$9M"] },
    { "name": "Portola Redwoods", "values": ["150,000", "3,000", 4, 1.5, "$12.5M"] },
    { "name": "Butano", "values": ["90,000", "4,000", 4, 1, "$15M"] },
    { "name": "Henry Cowell", "values": ["650,000", "5,000", 2, 0.5, "$16M"] }
  ]
}
```

**Ask:** Which park needs attention first?

- [x] Big Basin: the highest risk score, by far the most forest, and three fires a year.
- [ ] Muir Woods: it has the most visitors.
- [ ] Henry Cowell: it has the biggest budget after Big Basin, so it must be the most exposed.

**Why:** Big Basin carries most of the forest and the most fires, and it's already closed after last year's blaze.
Muir Woods matters for public visibility, but its forest is tiny and its risk is middling.

## Exhibit 2: Cost of each fire tool

```chart
{
  "kind": "table",
  "categories": ["Cost", "What it does"],
  "series": [
    { "name": "Controlled burns", "values": ["$1,000 per acre", "Burns off brush so future fires are weaker"] },
    { "name": "Mechanical thinning", "values": ["$2,000 per acre", "Clears small trees and brush with machines"] },
    { "name": "Fire watch staffing", "values": ["$5M per park a year", "Spots and responds to fires early"] },
    { "name": "Infrastructure hardening", "values": ["$2.5M per park", "Fireproofs visitor centers and signs"] }
  ]
}
```

## Math

**Ask:** Muir Woods has 600 acres and a $9M budget. Burns cover all of it, thinning covers 25%, and staffing rises from
$5M to $7.5M. How short is its budget?

- [ ] About $0.6M
- [x] About $1.9M
- [ ] About $2.5M
- [ ] About $3.4M

**Work:** Burns: 600 × $1,000 = $0.6M. Thinning: 150 × $2,000 = $0.3M. Staffing $7.5M plus hardening $2.5M. Total =
$10.9M. Gap = $10.9M − $9M = $1.9M.

## Brainstorm

**Ask:** What should drive how money is split across parks?

- **Risk and scale:** risk score, fire history, acres at risk.
- **People:** visitor numbers, evacuation difficulty, how visible each park is to the public.
- **Cost effectiveness:** cost per acre treated, cost per visitor protected.
- **Timing:** staffing for near-term readiness, thinning and hardening for long-term resilience, and a reserve for
  surprises or grants.

## Recommendation

- [x] Fully fund Big Basin ($2.5M gap) so it can reopen safely, then Portola ($2.0M gap, high risk). Close most of
  the gaps at the busy parks, Muir Woods and Henry Cowell, which see about 1.75M visitors a year. Cover Butano, the
  quietest park, with federal grants and partners.
- [ ] Spread the extra budget evenly across all five parks so each gets the same help.
- [ ] Put most new money into Muir Woods, since its 1.1M visitors bring the most public scrutiny.

**Why:** The new budget (about $8.1M) can't close the full $8.9M gap, so it has to go where risk is highest. Big Basin
and Portola hold the highest risk scores. Even splits ignore risk, and chasing visitors ignores where fires start.

**Risks:** grants may not come through, and fire risk could rise faster than planned.

**Next steps:** apply for federal grants now given the long wait, look for nonprofit and university partners, and
schedule burns for the coming wet season.
