---
id: tacotle
title: Tacotle
source: Kellogg 2020, page 217
type: Profitability
industries: [restaurant]
difficulty: Medium
led_by: interviewer
---

# Tacotle

## Prompt

Tacotle is a leading national fast casual restaurant chain with $420M of revenue in 2019. For five years it grew
revenue steadily and led the industry on profit. Now, for the first time in its 15 years, EBITDA has fallen three
quarters in a row. The CEO wants to know why, and how to turn it around.

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** get back to profit growth in the short term. No specific target.
- **Market (share after the framework):** mature, growing with GDP. No major rivals entered or left, and no new
  substitutes. Tacotle has held a steady 30% share by revenue.
- **Customers:** starting to care more about ingredient quality and customizing their orders.
- **EBITDA:** earnings before interest, tax, depreciation and amortization. Treat it as profit.

## Framework

Pick 3:

- [x] What changed in revenue? (price per order, number of orders, menu mix)
- [x] Which costs rose, and why? (ingredients, labor, overhead)
- [x] Did something in the market or with customers change? (rivals, preferences, satisfaction)
- [ ] Should Tacotle expand overseas? *A growth idea that skips why profit is falling.*
- [ ] Should Tacotle buy a rival chain? *Doesn't explain the drop, and the market is stable.*
- [ ] How can Tacotle cut its fixed overhead? *Overhead was flat. It isn't the cause.*

## Key facts

- The market is stable and share is flat, so the problem is Tacotle's own.
- EBITDA margin ran 44% to 46% through 2017 and 2018, then fell to 39% to 40% in 2019.
- Average revenue per order jumped in Q1 2019, from about $4.05 in 2018 to about $5.25, then held. Revenue spiked in
  Q1 2019 and slid each quarter after.
- In 2019 Tacotle launched a new menu with more customization and better ingredients. Time to serve a customer went
  from about 1 minute to about 3.5 minutes.

## Exhibit 1: EBITDA margin by quarter

```chart
{
  "kind": "line",
  "categories": ["Q1 17", "Q2 17", "Q3 17", "Q4 17", "Q1 18", "Q2 18", "Q3 18", "Q4 18", "Q1 19", "Q2 19", "Q3 19", "Q4 19"],
  "series": [{ "name": "EBITDA margin", "values": [44, 45, 44, 46, 45, 45, 44, 46, 39, 40, 39, 40] }],
  "unit": { "suffix": "%" }
}
```

## Exhibit 2: Income statement ($M)

```chart
{
  "kind": "table",
  "categories": ["2017", "2018", "2019"],
  "series": [
    { "name": "Revenue", "values": [364, 377, 420] },
    { "name": "Cost of goods", "values": [51, 54, 96] },
    { "name": "Wages", "values": [96, 99, 101] },
    { "name": "SG&A", "values": [11, 10, 10] },
    { "name": "Fixed overhead", "values": [43, 44, 44] },
    { "name": "EBITDA", "values": [163, 170, 169] }
  ],
  "unit": { "prefix": "$" }
}
```

**Ask:** What stands out?

- [x] Revenue rose 11%, but cost of goods nearly doubled ($54M to $96M), so EBITDA went nowhere. Pricier
  ingredients ate the gain.
- [ ] Wages are the main problem, since they are the biggest cost line.
- [ ] SG&A and overhead jumped in 2019.

**Why:** Every other cost line is flat. Food cost went from about 14% of revenue to about 23%, which points to the new
menu's ingredients.

## Exhibit 3: Customer surveys, before and after the new menu

Two charts compare how much customers care about each trait (0 to 5) with how Tacotle performs. In 2018, quality
mattered most (4.8) and was Tacotle's weak spot. Speed of service (4.7), consistency (4.5) and having a drive through
(4.5) were all met or beaten. In 2019, speed of service became the top concern (4.8), and Tacotle fell far short on it.
Quality (4.7) was now met, but consistency (4.5) slipped below expectations.

## Math

**Ask:** Using revenue ÷ average price per order, how did the number of orders change from 2018 ($377M at about $4.05)
to 2019 ($420M at $5.25)?

- [ ] Up from about 93M to about 104M
- [x] Down from about 93M to about 80M
- [ ] Flat at about 93M
- [ ] Up from about 80M to about 93M

**Work:** 2018: $377M ÷ $4.05 ≈ 93M orders. 2019: $420M ÷ $5.25 = 80M orders. That is about 14% fewer orders, even
though revenue rose. (The casebook rounds 2018 to $380M ÷ $4 = 95M.) With price flat during 2019, the falling order
count explains the quarter-by-quarter slide.

## Brainstorm

**Ask:** Why might the new menu have driven customers away?

- **Speed:** more customization means longer lines, and wait time tripled.
- **Consistency:** more complex prep means more mistakes.
- **Price:** a 30% jump per order may push value-minded customers elsewhere.

## Recommendation

- [x] Scale back the new menu. It doubled food costs, slowed service from 1 to 3.5 minutes, and hurt consistency.
  Orders fell about 14%, and customers are now unhappy on the trait they rate most important. Keep the ingredient
  upgrades customers value most, cut complexity, and test future menu changes in a few restaurants first.
- [ ] Keep the menu and cut prices back to about $4 to win back customers.
- [ ] Keep the menu as is. Revenue is up, and customers wanted better quality.

**Why:** A price cut on a menu with doubled food costs crushes the margin. Keeping it ignores the falling order count,
which is driving the EBITDA slide. The fix is to remove the complexity that slowed service.

**Risks:** cutting back too far could hurt perceived quality, supplier contracts may be hard to unwind, and a smaller
menu could shrink revenue.

**Next steps:** run focused customer surveys, design a simpler menu that protects margin, and pilot changes in a few
restaurants.
