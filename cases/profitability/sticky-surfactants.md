---
id: sticky_surfactants
title: Sticky Surfactants
source: Darden 2022-23, page 61
type: Profitability
industries: [manufacturing]
---

# Sticky Surfactants

## Prompt

CavalierChem, a global chemicals maker, picked up a surfactant plant (surfactants go into things like laundry
detergent) as part of a bigger acquisition. It knows little about the product, and the plant isn't profitable. The
client wants the highest return from it over the next five years. What should it do?

## Framework

Pick 3:

- [x] Can we raise profit? (price, contracts, volume, costs vs the competitor)
- [x] Could we repurpose the plant for other products? (capex, timing, returns)
- [x] What would a buyer pay if we sold it? (price, effect on customers and competition)
- [ ] Was the acquisition price too high? *That money is spent (a sunk cost). Decide from here forward.*
- [ ] How do we grow the commodity plastics business? *That's the core business. The question is this plant.*
- [ ] What are surfactants made of? *Nice to know, won't decide anything.*

## Key facts

- CavalierChem and its one big rival have identical costs per pound, but the rival makes four times the profit.
- CavalierChem sells 1.4M tons a year (2,000 lb a ton), 75% on contract. Its contracts average 5.67¢/lb vs the
  rival's 7.67¢. Spot price is 5¢ for both.
- Repurposing: $50M of capex, then $75M a year of profit starting in year three.
- Selling: the best bid is $200M.

## Exhibit 1: Cost and profit per pound (cents)

```chart
{
  "kind": "bar",
  "categories": [
    "CavalierChem",
    "Competitor"
  ],
  "series": [
    {
      "name": "Variable cost",
      "values": [
        2.7,
        2.7
      ]
    },
    {
      "name": "Fixed cost",
      "values": [
        2.3,
        2.3
      ]
    },
    {
      "name": "Profit",
      "values": [
        0.5,
        2
      ]
    }
  ],
  "unit": {
    "suffix": "¢"
  }
}
```

**Ask:** What explains the profit gap?

- [x] Costs are identical, so the rival must be charging more per pound. It's a price problem.
- [ ] Our fixed costs are too high.
- [ ] The rival must be much bigger.

**Why:** Same costs, four times the profit per pound: the difference has to be price. Go look at contract prices.

## Math

**Ask:** How much more profit a year if CavalierChem raises its contract price to match the rival's 7.67¢/lb?

- [ ] $14M
- [ ] $28M
- [x] $42M
- [ ] $56M

**Work:** 1.4M tons × 2,000 lb × 75% = 2.1B lb on contract. 2.1B × 2¢ = $42M a year, or $210M over five years. That beats
repurposing ($175M) and selling ($200M).

## Recommendation

- [x] Renegotiate contracts up to the rival's price: costs match, so pricing is the gap. That's +$42M a year, about
  $210M over five years, ahead of selling ($200M) or repurposing ($175M). Risk: some customers can't pay more, so
  get bids for a sale as a backup.
- [ ] Sell the plant for $200M. We don't know this business.
- [ ] Cut costs to reach the rival's profit.

**Why:** Costs are already identical to the rival's, so cost cutting won't close a 4× profit gap. Price is the lever. The
three options are close, so a backup plan matters.
