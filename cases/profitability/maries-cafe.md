---
id: maries_cafe
title: Marie's Café
source: Michigan Ross 2022, page 111
type: Profitability
industries: [restaurant]
---

# Marie's Café

## Prompt

Marie's Café is a decades-old local coffee shop known for great drinks and a cozy feel. Profit has fallen for
several quarters. The owner wants you to raise it.

## Framework

Pick 3:

- [x] Which drinks make the most profit per cup? (product mix, sizes)
- [x] Can we serve everyone who walks in? (staffing and wait times by hour)
- [x] What could add revenue? (food, add-ons, faster equipment)
- [ ] How fast is the US coffee market growing? *Too broad for one café's profit problem.*
- [ ] Should Marie open a second location? *Fix this shop's profit before growing.*
- [ ] What's the competitors' market share? *There's no data on them, and it won't fix Marie's numbers.*

## Key facts

- Marie sells coffee and lattes in three sizes. Lattes earn $1.70 to $2.50 a cup; coffee earns $0.50 to $1.10. The
  average customer brings $1.50 of profit.
- Two baristas ($15/hour each) take 2 minutes per order, so they serve 60 customers an hour. From 7 to 10 a.m., 100
  people an hour show up, and the rest leave. After 7 p.m., only 15 come in.
- Today the café makes $607.50 a day. Three baristas in the morning and one at night would make $787.50.
- A $2,000 espresso machine would cut order time to 90 seconds, raising daily profit to $922.50.

## Exhibit 1: Customers per hour vs what two baristas can serve

```chart
{
  "kind": "bar",
  "categories": [
    "7–10 a.m.",
    "10 a.m.–1 p.m.",
    "1–4 p.m.",
    "4–7 p.m.",
    "7–10 p.m."
  ],
  "series": [
    {
      "name": "Customers who show up",
      "values": [
        100,
        80,
        60,
        40,
        15
      ]
    },
    {
      "name": "Two baristas can serve",
      "values": [
        60,
        60,
        60,
        60,
        60
      ]
    }
  ]
}
```

**Ask:** Where is Marie losing the most money?

- [x] The morning rush: 40 customers an hour walk out because two baristas can't keep up.
- [ ] The evening: only 15 customers an hour come in.
- [ ] Midday: demand exactly matches capacity, which wastes nothing.

**Why:** Lost sales hurt more than idle time. 40 walkouts an hour × 3 hours × $1.50 profit is $180 a day. The evening's cost
is only the extra barista.

## Math

**Ask:** How many days does the $2,000 espresso machine take to pay for itself? (Daily profit goes from $787.50 to $922.50.)

- [ ] About 2 days
- [ ] About 7 days
- [x] About 15 days
- [ ] About 25 days

**Work:** $922.50 − $787.50 = $135 more a day. $2,000 / $135 ≈ 14.8, so about 15 days. An easy yes.

## Recommendation

- [x] Add a third barista in the morning rush and cut to one at night (+$180 a day), buy the espresso machine (pays back
  in about 15 days), and push larger sizes and lattes. Test pastries carefully, since they could dilute the brand.
- [ ] Raise all prices 20%. Customers love Marie's, so they won't leave.
- [ ] Close in the evening. Those hours lose money, and that's the whole problem.

**Why:** The big loss is the morning crowd walking out, not the evening. Match staff to demand, speed up orders, and sell
more of the high-margin drinks.
