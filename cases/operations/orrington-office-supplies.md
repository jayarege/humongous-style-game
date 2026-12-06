---
id: orrington_office_supplies
title: Orrington Office Supplies
source: Kellogg 2020, page 173
type: Operations and Cost
industries: [manufacturing, retail]
difficulty: Medium
led_by: interviewer
---

# Orrington Office Supplies

## Prompt

It is 1992. Orrington Office Supplies (OOS) is a leading maker of office products, with $275M of sales in 1991. It has
strong brands, spends heavily on marketing, and grew through line extensions and 4 big acquisitions. It runs 5
independent divisions that share manufacturing and marketing. Shared costs (45% of the total) are split by each
division's share of sales. Its three plants run at 50% capacity. Analysts call it a takeover target: a strong balance
sheet, little debt, but falling earnings. As a possible investor, how would you raise its profit?

## Clarifying answers

Give these only if the candidate asks.

- **Market:** US office supplies grew 5% a year historically, then shrank 5% a year in 1990 and 1991. Office
  superstores are becoming the key channel, and they are swapping in their own store brands.
- **Products:** 12,500 products (SKUs), against 4,000 to 5,000 for rivals. The top seller is a high-end branded stapler.
- **Channels:** 75% wholesalers, 15% superstores, 10% end customers. Small dealers usually get 30% off. Its largest
  customer is a major office superstore chain.
- **Share:** OOS gained 10 share points in the past 2 years.

## Framework

Pick 3:

- [x] Why has profit fallen faster than sales? (fixed costs, scale, acquisitions)
- [x] How well are the plants used, and could production be combined? (capacity, products per plant)
- [x] What would combining plants do to cost, revenue and profit, and what are the risks? (labor, transition)
- [ ] How can OOS win back share? *It gained 10 points in 2 years. Share isn't the problem.*
- [ ] Should OOS launch a store brand to sell to superstores? *Doesn't fix a cost base built for twice the volume.*
- [ ] How can OOS take on more debt to buy rivals? *More acquisitions created the problem in the first place.*

## Key facts

- From 1980 to 1989, sales and pre-tax profit both grew 15% a year. From 1989 to 1991, sales fell 8% a year and profit
  fell 40% a year. Current pre-tax profit is about $25M.
- Each product brings in about $22K a year ($275M ÷ 12,500).
- Moving everything to Chihuahua means dropping 500 products, since the plant holds 12,000.

## Exhibit 1: Plant capacity (products)

```chart
{
  "kind": "bar",
  "categories": ["Chihuahua, Mexico", "Grand Rapids, MI", "Sayreville, NJ"],
  "series": [
    { "name": "Products made now", "values": [4500, 5000, 3000] },
    { "name": "Unused capacity", "values": [7500, 3500, 2500] }
  ]
}
```

**Ask:** What stands out?

- [x] Chihuahua alone can hold 12,000 products, nearly all 12,500. OOS could run from one plant if it drops 500
  products.
- [ ] Grand Rapids is the busiest plant, so production should move there.
- [ ] Every plant is full, so OOS needs a fourth plant.

**Why:** Total capacity is 26,000 products for 12,500 made. Only Chihuahua is big enough to take nearly everything,
which points to closing the two US plants.

## Exhibit 2: Plant costs ($M a year)

```chart
{
  "kind": "bar",
  "categories": ["Chihuahua, Mexico", "Grand Rapids, MI", "Sayreville, NJ"],
  "series": [
    { "name": "Fixed costs", "values": [20, 15, 18] },
    { "name": "Variable costs", "values": [18, 39.5, 25.5] }
  ],
  "unit": { "prefix": "$" }
}
```

## Math

**Ask:** If OOS drops 500 products and moves all production to Chihuahua, what is its new pre-tax profit?

- [ ] $57M
- [ ] $68M
- [x] $82M
- [ ] $93M

**Work:** Costs today: $38M + $54.5M + $43.5M = $136M. Chihuahua's variable cost per product: $18M ÷ 4,500 = $4K
(versus $7.9K in Michigan and $8.5K in New Jersey). New cost: $20M fixed + $4K × 12,000 = $68M, a $68M saving. Lost
revenue: 500 × $22K = $11M. Profit: $25M + $68M − $11M = $82M, more than triple today's.

## Brainstorm

**Ask:** What would you worry about in closing both US plants?

- **Timing:** a long move, with a careful plan for distribution and warehouses.
- **Labor:** unions at the closing plants, and severance costs.
- **Purchasing:** move from local buyers to one central team.
- **Culture:** communicate clearly to protect morale.
- **Customers:** make sure the 500 dropped products don't matter to key accounts.

## Recommendation

- [x] Drop the 500 weakest products and move all production to Chihuahua. Costs fall by half, from $136M to $68M,
  and pre-tax profit rises from about $25M to about $82M after the $11M of lost sales. Plan carefully for labor,
  logistics and the transition.
- [ ] Close Chihuahua and move everything to the US plants. It avoids running all production abroad.
- [ ] Keep all three plants and cut marketing to restore margins.

**Why:** The US plants together hold only 14,000 products and cost about twice as much per product to run. The cost
problem is in the plants, not marketing.

**Risks:** labor disputes, disruption during the move, and relying on one plant.

**Next steps:** pick which 500 products to drop, plan the move in stages, and check union and severance costs.
