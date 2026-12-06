---
id: attack_helicopter
title: Attack Helicopter
source: Michigan Ross 2022, page 95
type: Market Entry
industries: [manufacturing]
---

# Attack Helicopter

## Prompt

A US defense contractor's helicopter division needs a new plant, because its three US plants are full. It's choosing
between the US, Brazil and France. Where should it build, and how would you decide?

## Framework

Pick 3:

- [x] What's the five-year profit at each site? (setup cost, fixed and variable cost, revenue)
- [x] Who can we sell to from each site? (defense budgets, export controls, certification)
- [x] What are the operating risks? (supply chain, skilled labor, politics, security)
- [ ] What's the global helicopter market share by company? *It doesn't tell you where to build.*
- [ ] Can we make the helicopters cheaper with new materials? *A design question, not a site decision.*
- [ ] Which country has the nicest headquarters location? *Not a decision driver.*

## Key facts

- Setup: $500M (US), $2B (Brazil), $3B (France). Fixed cost is $100M a year anywhere. Building one costs $15M (US),
  $20M (Brazil), $25M (France).
- Helicopters sell for $100M. Imports into the US need $15M of certification each.
- US and French export rules ban selling these abroad, so a US plant can only sell to the US. A Brazil plant can
  sell to both.
- Five-year spending on this helicopter: $20B in the US (200 units) and $7.5B in Brazil (75 units).

## Exhibit 1: Plant options

```chart
{
  "kind": "table",
  "categories": [
    "Setup cost",
    "Cost per helicopter",
    "5-year defense budget",
    "Share spent on our helicopter",
    "Can export?"
  ],
  "series": [
    {
      "name": "United States",
      "values": [
        "$500M",
        "$15M",
        "$100B",
        "20%",
        "No"
      ]
    },
    {
      "name": "Brazil",
      "values": [
        "$2B",
        "$20M",
        "$15B",
        "50%",
        "Yes"
      ]
    },
    {
      "name": "France",
      "values": [
        "$3B",
        "$25M",
        "$10B",
        "15%",
        "No"
      ]
    }
  ],
  "note": "Fixed cost is $100M a year everywhere. Helicopters sell for $100M. Imports into the US need $15M of certification each."
}
```

**Ask:** Which site can you rule out first, and why?

- [x] France: the highest costs, the smallest market and no exports.
- [ ] The US: it can't export, so it's the worst.
- [ ] Brazil: its setup cost is four times the US's.

**Why:** Eliminate the clearly worst option first so you only have to calculate two. Then the US vs Brazil comes down to
five-year profit.

## Math

**Ask:** A US plant sells 200 helicopters at $100M over five years. Costs: $15M each, $100M a year fixed, and $500M to set
up. What's the five-year profit?

- [ ] $14.5B
- [x] $16B
- [ ] $16.5B
- [ ] $17B

**Work:** Revenue $20B − building $3B (200 × $15M) − fixed $0.5B − setup $0.5B = $16B. The casebook's Brazil math comes to
$16.5B, about $500M more.

## Recommendation

- [x] Build in Brazil. It earns about $500M more over five years because it can sell to both the US and Brazil, and it
  reduces dependence on one buyer. Check political stability, supply chain and US security concerns first.
- [ ] Build in the US. Setup is four times cheaper, so it's obviously the best choice.
- [ ] Build in France. Europe is a stable place to do business.

**Why:** The cheapest setup isn't the most profitable plant. Export rules lock a US plant into one customer. France has
Brazil's costs with less revenue.
