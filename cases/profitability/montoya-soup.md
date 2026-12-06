---
id: montoya_soup
title: Montoya Soup
source: Kellogg 2020, page 151
type: Profitability
industries: [retail, restaurant]
difficulty: Hard
led_by: interviewer
---

# Montoya Soup

## Prompt

Montoya Soup is a unit of Izzy's Healthy Foods. In F14 it grew revenue and improved margins on its Traditional and Light
soups, but a jump in fixed costs pulled profit down. To spread those costs over more volume, it launched a Premium soup
line in F15. The launch looked like a hit, yet profit fell again. Find out why, and propose a fix for F16.

## Clarifying answers

Give these only if the candidate asks. There is little up front, so the candidate should make sensible assumptions.

- **Customers:** Montoya sells cases of soup to grocery buyers, who mark up the cans and cartons on the shelf.
- **Products:** only three lines: Traditional, Light and Premium.
- **Costs:** fixed costs were flat in F15, and input prices didn't change. No new waste and no recipe changes.
- **Competition:** rivals play in "value" and "super-premium", not in premium.

## Framework

Pick 3:

- [x] What happened to revenue, and to the mix of products sold? (volume, price, cannibalization)
- [x] What does each product line earn per case? (price minus variable costs)
- [x] What fixes would help, and what would they do to demand? (price, cheaper inputs, packaging)
- [ ] Should Montoya cut fixed costs? *Fixed costs were flat in F15. The drop came from somewhere else.*
- [ ] Should Montoya enter the restaurant channel? *A growth idea that skips why profit fell.*
- [ ] Should Montoya discontinue Premium? *Too quick. Shoppers and grocers love it. Fix its economics first.*

## Key facts

- F15 revenue jumped 14% to $4.2B and volume rose to 155M cases, yet profit fell from $60M to $56M. Fixed costs stayed
  at about $1.3B.
- Traditional and Light each earn $10 a case. Premium earns only $6, since it was priced low to drive volume.
- Half of Premium's volume came from Traditional buyers and 12.5% from Light buyers.
- Options: move Premium into cans (+$3 a case, but demand drops 20% and Traditional cannibalization rises to 75%), cut
  meat and vegetables to Traditional levels (+$3 a case), or raise the price to $33 (+$3 a case, demand halves to 20M,
  and cannibalization falls to 10% and 0%).

## Exhibit 1: Results by year

```chart
{
  "kind": "table",
  "categories": ["F10", "F11", "F12", "F13", "F14", "F15"],
  "series": [
    { "name": "Volume (M cases)", "values": [126.5, 130.4, 131.7, 136.5, 140.0, 155.0] },
    { "name": "Revenue ($M)", "values": [3282, 3366, 3409, 3560, 3680, 4200] },
    { "name": "Contribution margin ($M)", "values": [1165, 1212, 1261, 1264, 1360, 1356] },
    { "name": "Profit ($M)", "values": [65.2, 61.9, 61.4, 63.9, 60.0, 56.0] }
  ],
  "note": "The casebook labels the last row gross margin. Contribution margin minus this row gives fixed costs of about $1.3B in F14 and F15."
}
```

## Exhibit 2: Product lines

```chart
{
  "kind": "table",
  "categories": ["Traditional", "Light", "Premium"],
  "series": [
    { "name": "Wholesale price per case", "values": [28, 24, 30] },
    { "name": "Broth", "values": [1, 1, 1] },
    { "name": "Meat", "values": [7, 3, 8] },
    { "name": "Vegetables", "values": [4, 4, 6] },
    { "name": "Spices", "values": [1, 1, 1] },
    { "name": "Packaging", "values": [4, 4, 7] },
    { "name": "Wages", "values": [1, 1, 1] },
    { "name": "F14 volume (M cases)", "values": [80, 60, 0] },
    { "name": "F15 volume (M cases)", "values": [60, 55, 40] }
  ],
  "note": "Costs are dollars per case. Premium had not launched in F14. Premium comes in a carton, the others in cans."
}
```

**Ask:** Why did profit fall even though revenue rose?

- [x] Premium earns $6 a case against $10 for the other lines, and it pulled 25M cases away from them. It added volume
  but replaced higher margin sales with lower margin ones.
- [ ] Input costs went up across all three lines.
- [ ] Light sales collapsed after the launch.

**Why:** Variable costs per case: Traditional $18, Light $14, Premium $24. Traditional fell from 80M to 60M cases and
Light from 60M to 55M, exactly half and one-eighth of Premium's 40M.

## Exhibit 3: Premium price test

```chart
{
  "kind": "table",
  "categories": ["Last year", "Raise price"],
  "series": [
    { "name": "Premium price", "values": ["$30", "$33"] },
    { "name": "Premium demand (M cases)", "values": ["40", "20"] },
    { "name": "Share taken from Traditional", "values": ["50%", "10%"] },
    { "name": "Share taken from Light", "values": ["12.5%", "0%"] }
  ]
}
```

## Math

**Ask:** If Premium's price rises to $33, what is the net profit from the Premium line after subtracting the profit lost
from Traditional and Light?

- [ ] −$10M
- [ ] $110M
- [x] $160M
- [ ] $180M

**Work:** New margin $9 × 20M cases = $180M. Lost Traditional: 10% × 20M = 2M cases × $10 = $20M. Lost Light: 0. Net
$160M. Last year: $6 × 40M = $240M − (20M × $10) − (5M × $10) = −$10M, so Premium actually lost money. Cutting meat and
vegetables: $9 × 40M − $200M − $50M = $110M. Moving to cans: $9 × 32M = $288M − 24M × $10 − 4M × $10 = $8M. (The
casebook keeps Light losses at 5M cases in that case and gets −$2M, but 12.5% of 32M is 4M.)

## Brainstorm

**Ask:** What would each fix do to grocers and shoppers over time?

- **Cheaper ingredients:** shoppers buy Premium for its meat and vegetables. Cutting them erodes what they love.
- **Cans:** health-minded shoppers chose cartons on purpose. Moving back drives them away.
- **Higher price:** fewer buyers, but those who stay still see a good deal, and grocers already plan more shelf space.

## Recommendation

- [x] Raise Premium to $33 a case. Premium was priced so low that it lost about $10M once you count the Traditional and
  Light sales it took. At $33 it nets about $160M, which would more than quadruple F15 profit. Keep the carton and the
  recipe, since that is why shoppers and grocers love it.
- [ ] Cut meat and vegetables to Traditional levels. It gains $3 a case and shoppers won't notice in the short run.
- [ ] Keep Premium's price and push for more volume to reach economies of scale.

**Why:** The price increase earns the most and also cuts cannibalization. The ingredient cut earns less ($110M) and
damages the brand over time. More volume at a $6 margin just steals more $10 sales.

**Risks:** a rival could launch a cheaper premium soup, and grocers might push back on the price.

**Next steps:** test long-term shopper demand, advertise to support the higher price, and look for fixed cost savings
to protect against price wars.
