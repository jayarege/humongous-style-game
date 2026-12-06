---
id: slippery_soap
title: Slippery Soap
source: Wharton 2025, page 194
type: Profitability
industries: [retail, healthcare]
difficulty: Medium
led_by: interviewee
---

# Slippery Soap

## Prompt

A US pharmacy chain has a $200M personal care department with two lines: creams and lotions, and bath products (soaps,
shampoos and the like). Its profit hasn't grown in years. Why not, and how can it turn things around?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** explain the flat profit and find a fix.
- **Market:** creams and lotions are flat. Bath products are growing 10% a year as people focus on hygiene.
- **New products:** in the last two years, the client added a shampoo that went viral on social media and
  made-to-order herbal bath bombs. Both lifted bath revenue.
- **Bath bombs:** one employee spends a full 8-hour shift each day mixing custom blends. A bath bomb is a single-use
  ball of scented oils you drop in the tub.
- **Competition:** other pharmacies, supermarkets, online sellers and upscale beauty stores.

## Framework

Pick 3:

- [x] What's happening to revenue in each line? (price, volume, product mix, discounts)
- [x] What's happening to costs in each line? (materials, labor, rent, overhead)
- [x] How are the two new products performing on their own?
- [ ] Should the client open more stores? *More stores spread the same margin problem further.*
- [ ] Should the client exit personal care entirely? *Too drastic before you know which product is the drain.*
- [ ] How big is the US pharmacy market? *Market size doesn't explain flat profit.*

## Key facts

- Overall revenue rose from $130M to $150M from 2020 to 2022, but gross margin stayed at $60M each year.
- Bath product revenue grew 25% (from $80M to $100M) while its cost of goods grew 50% (from $40M to $60M).
- Face cream sells for $5 per canister and costs $2.75.
- Bath bombs sell for $8 per two-pack, about 20 packs per store per day. Materials cost $4 a pack, and the one
  employee costs $20 an hour for 8 hours a day.

## Exhibit 1: Personal care department financials ($M)

```chart
{
  "kind": "table",
  "categories": ["2020", "2021", "2022"],
  "series": [
    { "name": "Creams and lotions revenue", "values": [50, 45, 50] },
    { "name": "Creams and lotions cost of goods", "values": [30, 25, 30] },
    { "name": "Bath products revenue", "values": [80, 90, 100] },
    { "name": "Bath products cost of goods", "values": [40, 50, 60] },
    { "name": "Total revenue", "values": [130, 135, 150] },
    { "name": "Total cost of goods", "values": [70, 75, 90] },
    { "name": "Gross margin", "values": [60, 60, 60] }
  ],
  "unit": { "prefix": "$" }
}
```

**Ask:** What stands out?

- [x] Bath products grew revenue 25% but costs 50%, so their margin fell from 50% to 40%. Growth is coming at a cost.
- [ ] Creams and lotions are the problem, since their revenue dipped in 2021.
- [ ] Revenue is growing, so the department is healthy and only needs time.

**Why:** Bath products are about two-thirds of sales and the only line growing, yet their margin is shrinking. Something
new in bath products costs more than it brings in. Look at the two new products.

## Math

**Ask:** How much does each store make or lose a day on made-to-order bath bombs?

- [ ] Makes $80 a day
- [ ] Makes $160 a day
- [x] Loses $80 a day
- [ ] Loses $240 a day

**Work:** Revenue: $8 × 20 packs = $160. Costs: materials $4 × 20 = $80, plus labor $20 × 8 hours = $160, total $240.
Profit: $160 − $240 = −$80 a day, a −50% margin. Compare face cream: $5 − $2.75 = $2.25 a canister, a 45% margin.

## Brainstorm

**Ask:** How could the client fix the bath bombs?

- **Run it leaner:** cut the dedicated hours, use part-time staff or shifts, or automate part of the mixing.
- **Price and bundles:** raise the price if demand holds, sell bigger packs, or bundle with face cream.
- **Cheaper materials:** buy in bulk or find lower-cost suppliers.

## Recommendation

- [x] The bath bombs are the drain: they lose about 50% on every sale because of a full-time employee mixing them.
  Fix them or drop them: cut labor hours or automate, raise prices or sell bigger packs, and buy materials cheaper.
  Drop them in stores where they can't break even.
- [ ] Push the viral shampoo and bath bombs harder, since they are growing revenue.
- [ ] Cut costs in creams and lotions to make up for it.

**Why:** Revenue growth hides the problem: bath products' costs grew twice as fast as sales. Selling more bath bombs
only loses more money. Creams and lotions are steady and aren't the cause.

**Risks:** shoppers may visit the bath aisle less without bath bombs, and cheaper materials could hurt quality.

**Next steps:** find the stores where bath bombs can't pay off, and test price and staffing changes in the rest.
