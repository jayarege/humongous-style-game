---
id: tres_burritos
title: Tres Burritos
source: NYU Stern 2025-26, page 75
type: Profitability
industries: [restaurant]
difficulty: Medium
led_by: interviewer
---

# Tres Burritos

## Prompt

Tres Burritos is a national burrito chain with 100 locations. A flu virus is spreading across the US and could hurt
the business. How should the chain respond in New York City, and what does that mean for its brand?

## Clarifying answers

Give these only if the candidate asks.

- **NYC:** 10 of the 100 locations are in New York City.
- **Menu:** three kinds of burritos, plus guacamole, salsa and other sides.
- **Sales:** all takeout, grab-and-go. No delivery today.
- **Goal:** stay profitable, and protect the national brand.
- **Virus:** expected to last 3 months.
- **Other cities:** we don't know what the chain is doing elsewhere.

## Framework

Pick 3:

- [x] What are the options? (stay open, close, or change the model: delivery, curbside, shorter hours, close some stores)
- [x] What does each option do to profit? (lost sales, new costs, fixed costs that remain)
- [x] What else matters? (staff and customer safety, brand, what rivals and the city are doing, how long it lasts)
- [ ] Should the chain open more NYC stores? *Expanding into an outbreak makes no sense.*
- [ ] Should the chain add a new burrito to the menu? *A menu tweak doesn't answer how to respond to the virus.*
- [ ] How big is the US fast food market? *Market size doesn't help a 3-month crisis decision.*

## Key facts

- The city rules that restaurants can't stay open as usual: delivery only.
- With delivery, revenue falls 10% and food costs rise 10%.
- Setting up delivery costs $20,000 once.
- Wages, SG&A and overhead ($60,000 a month) stay the same.

## Exhibit 1: Monthly income statement, per restaurant

```chart
{
  "kind": "table",
  "categories": ["Monthly"],
  "series": [
    { "name": "Revenue", "values": ["$100,000"] },
    { "name": "Food costs (COGS)", "values": ["$10,000"] },
    { "name": "Wages", "values": ["$35,000"] },
    { "name": "SG&A", "values": ["$5,000"] },
    { "name": "Fixed overhead", "values": ["$20,000"] },
    { "name": "EBITDA", "values": ["$30,000"] }
  ]
}
```

**Ask:** What does this tell you about closing vs staying open?

- [x] Only $10K of the $70K in costs moves with sales. Most costs stay even if sales drop, so keeping some revenue
  coming in matters a lot.
- [ ] Wages are the biggest cost, so laying everyone off is the obvious fix.
- [ ] Margins are 30%, so the chain can easily absorb 3 months closed.

**Why:** With mostly fixed costs, closing means paying for rent and overhead with no sales. Even reduced sales through
delivery help cover them.

## Exhibit 2: Where NYC customers live

A pie chart splits NYC customers by where they live: Manhattan 15%, other NYC boroughs 30%, tri-state suburbs 30% and
tourists 25%. A map shows the chain's store footprint. Neither is needed for the math.

## Math

**Ask:** Over the 3 months, what is one NYC restaurant's total EBITDA if it switches to delivery only?

- [ ] −$1,000
- [ ] $19,000
- [x] $37,000
- [ ] $57,000

**Work:** Revenue: $100K − 10% = $90K a month. Food: $10K + 10% = $11K. Month 1: $90K − ($11K + $60K + $20K setup) =
−$1K. Months 2 and 3: $90K − $71K = $19K each. Total: −$1K + $19K + $19K = $37K, down about 60% from the usual $90K.
Across 10 NYC stores, about $370K.

## Brainstorm

**Ask:** If the chain stays open with delivery, how could it improve EBITDA?

- **More revenue:** sell ingredients as groceries, team up with nearby restaurants, raise prices, list on more delivery
  apps.
- **Lower costs:** trim staff, close some stores, shorten the menu, launch delivery through an app partner instead of
  paying $20K to build it.

## Recommendation

- [x] Switch the NYC stores to delivery. Each store still earns about $37K over the 3 months (about $370K for all 10),
  far better than closing and paying fixed costs with no sales. Use a delivery partner to cut setup costs.
- [ ] Close the NYC stores until the virus passes to protect staff and the brand.
- [ ] Lay off all staff and keep a skeleton crew for pickup only.

**Why:** Pickup as usual isn't allowed, so the real choice is delivery or close. Closing loses all revenue while most
costs continue. Delivery keeps EBITDA positive and keeps customers loyal. Mass layoffs hurt the brand the client wants
to protect.

**Risks:** sales could fall more than 10%, customers may switch to rivals for good, delivery staff could spread the
virus, and a delivery problem could hurt the national brand.

**Next steps:** pick a delivery partner and plan logistics, look for more cost cuts, and learn what the chain and its
rivals are doing in other cities.
