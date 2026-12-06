---
id: one_mans_trash
title: One Man's Trash
source: NYU Stern 2025-26, page 44
type: Investment and Opportunity
industries: [utilities, finserv]
difficulty: Medium
led_by: interviewer
---

# One Man's Trash

## Prompt

Gremlin Services is a US waste management company serving homes, businesses and cities. It has heard that some of its
landfills may hold thrown-out hard drives that unlock large amounts of cryptocurrency. Should Gremlin go after this
unusual opportunity?

## Clarifying answers

Give these only if the candidate asks.

- **Business:** like most waste firms, Gremlin collects and processes trash and owns landfills. It earns fees for
  collecting trash and for letting others dump at its sites.
- **The drives:** the original coin owners threw them out by mistake. They hold the private keys that let anyone access
  and trade the coins.
- **How it heard:** a news story about crypto lost in the trash.
- **Goal:** Gremlin will only pursue this if it earns at least $4M of profit a year.

## Framework

Pick 3:

- [x] What is it worth? (number of coins, coin price, where the crypto market is heading)
- [x] What will it cost, and can it be done? (excavation, scanning, staff, data recovery, site restoration)
- [x] What are the risks and alternatives? (environmental, legal, reputation, selling the search rights)
- [ ] How do we raise dumping fees? *That's the core business, not this opportunity.*
- [ ] Should Gremlin buy cryptocurrency directly? *A different bet, unrelated to the landfills.*
- [ ] How do we win more city contracts? *Growth in the core business doesn't answer the question.*

## Key facts

- Each drive holds an average of 0.5 coins, and the average coin is worth $500.
- Gremlin can search with its existing excavators or invest in a new AI scanner.
- The AI scanner processes less trash a year but finds more of the drives in it, at far lower running costs.

## Exhibit 1: Two ways to search the landfills

```chart
{
  "kind": "table",
  "categories": ["Existing tech", "AI scanner"],
  "series": [
    { "name": "Tons of trash processed a year", "values": ["75,000", "40,000"] },
    { "name": "Hard drives per ton", "values": [1, 1] },
    { "name": "Share of drives recovered", "values": ["66.6%", "75%"] },
    { "name": "Setup cost", "values": ["$10M", "$12M"] },
    { "name": "Yearly maintenance", "values": ["$8M", "$1.2M"] },
    { "name": "Yearly labor", "values": ["$500K", "$300K"] }
  ]
}
```

**Ask:** Before doing the math, what stands out?

- [x] Existing tech covers almost twice the trash, but its maintenance is nearly 7 times higher. Running costs could
  decide it.
- [ ] Existing tech is cheaper to set up, so it's the obvious choice.
- [ ] The AI scanner processes less trash, so it must earn less profit.

**Why:** Volume drives revenue, but maintenance eats most of it. You need profit and payback, not just volume or setup
cost.

## Math

**Ask:** Which option earns more a year, and how fast does it pay back?

- [ ] Existing tech: $4M a year, 2.5-year payback
- [x] AI scanner: $6M a year, 2-year payback
- [ ] AI scanner: $7.5M a year, 1.6-year payback
- [ ] Existing tech: $12.5M a year, under 1-year payback

**Work:** Existing tech: 75,000 × 1 × 2/3 × 0.5 × $500 = $12.5M revenue, minus $8M + $0.5M = $4M profit. Payback:
$10M ÷ $4M = 2.5 years. AI scanner: 40,000 × 1 × 75% × 0.5 × $500 = $7.5M, minus $1.2M + $0.3M = $6M profit. Payback:
$12M ÷ $6M = 2 years. Both meet the $4M bar; the scanner beats it more comfortably.

## Brainstorm

**Ask:** What should Gremlin look at to judge whether this is feasible?

- **Site selection:** landfill age, size, weather and stability, and dumping records showing where electronics pile up.
- **Search:** technology to detect drives in the layers, sort electronics from other trash, and dig without damaging
  them.
- **Recovery:** cleaning and testing drives, and checking the data is intact.

**Follow-up:** what are the risks?

- **Technology:** low recovery rates, corrupted data.
- **Financial:** cost overruns, crypto price swings, fewer usable drives than hoped.
- **Environmental:** harm to local ecosystems, unstable land, hazardous materials, environmental rules.
- **Reputation:** bad press and pushback from city partners, investors or community leaders.

## Recommendation

- [x] Pursue it with the AI scanner: about $6M of profit a year, above the $4M goal, with a 2-year payback. Start with a
  pilot to prove recovery rates, choose sites carefully, and check legal and environmental limits first.
- [ ] Pursue it with the existing excavators, since they cost less upfront and process more trash.
- [ ] Pass. Digging through landfills for crypto is too odd for a waste company.

**Why:** The excavators only just hit $4M and take longer to pay back, leaving no cushion for falling coin prices. The
scanner clears the target with room to spare. Passing outright ignores an option that meets the client's goal, though
the risks are real and a pilot should come first.

**Risks:** crypto prices are volatile, recovery rates may disappoint, and digging up landfills brings environmental,
legal and reputation risks.

**Next steps:** set site selection criteria, run a pilot, look at technology partners vs building in-house, and review
the rules on excavation and ownership of the coins.
