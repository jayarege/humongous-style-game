---
id: new_rubber_plant_investment
title: New Rubber Plant Investment
source: Wharton 2025, page 238
type: Investment and Opportunity
industries: [manufacturing, nonprofit]
difficulty: Hard
led_by: interviewee
---

# New Rubber Plant Investment

## Prompt

A national government is deciding whether to restart a rubber factory in the west of the country. The plant closed 7
years ago because of terrorism. Attacks have dropped a lot, but skirmishes still happen, and a working plant could
become a target. The equipment still works. Restarting would cost $12M and allow up to 10M lbs of rubber a month.
World demand for rubber is strong, but the rubber has to reach the export port by train, and only 2 trains a day are
available. Should the government restart the plant?

## Clarifying answers

Give these only if the candidate asks.

- **Raw material:** rubber is made from gum resin. 3 lbs of resin yields 1 lb of rubber.
- **Resin logistics:** resin comes by train from the capital, up to 4 trains a day. (This matters. Make sure the
  candidate gets it.)
- **Prices:** rubber sells for $20 a lb. Resin costs $5 a lb.
- **Supplier:** one supplier has been found.
- **Customers:** rubber sells on the world commodity market.

## Framework

Pick 3:

- [x] Does it pay back? (revenue, resin, labor, overhead, train costs, the $12M upfront)
- [x] Can we actually make and ship the rubber? (plant capacity vs train capacity in and out)
- [x] What are the risks and wider benefits? (security, labor, prices, jobs, regional growth)
- [ ] Should the government build a new plant elsewhere? *The question is restarting this one, which already works.*
- [ ] How big is the global tire market? *Demand is already strong. Size isn't the constraint.*
- [ ] Should the government set the world rubber price? *Rubber is a commodity. The plant is a price taker.*

## Key facts

- The plant runs 25 days a month.
- Each train trip costs $40,000, inbound or outbound.
- Monthly costs: labor $8M and other fixed overhead $10M.
- Inbound resin trains can carry enough for about 5.33M lbs of rubber a month, more than the outbound trains can take.

## Exhibit 1: Train capacity per day

```chart
{
  "kind": "table",
  "categories": ["Trains", "Cars per train", "Units per car", "Lbs per unit"],
  "series": [
    { "name": "Outgoing (rubber cases)", "values": [2, 8, 25, 500] },
    { "name": "Incoming (resin barrels)", "values": [4, 10, 25, 640] }
  ],
  "note": "The casebook's exhibit page prints 500 lbs per resin barrel. Its worked answer uses 640, which makes the case tie out."
}
```

**Ask:** How much rubber can the plant sell a month?

- [x] About 5M lbs. Outgoing trains carry 200,000 lbs a day, so they're the bottleneck, half the plant's 10M capacity.
- [ ] 10M lbs, the plant's capacity.
- [ ] About 5.33M lbs, what the resin trains can supply.

**Why:** The plant can only sell what leaves by train. Out: 2 × 8 × 25 × 500 = 200,000 lbs a day, or 5M a month. In:
4 × 10 × 25 × 640 = 640,000 lbs of resin a day, or 16M a month, enough for 5.33M lbs of rubber. Shipping out is the
tighter limit.

## Math

**Ask:** The plant buys 15M lbs of resin and sells 5M lbs of rubber a month, running 4 inbound and 2 outbound trains a
day. What is the monthly profit, and how long until the $12M is paid back?

- [ ] $7M a month, under 2 months
- [x] $1M a month, 12 months
- [ ] $6M a month, 2 months
- [ ] It loses $5M a month and never pays back

**Work:** Revenue: 5M × $20 = $100M. Resin: 15M × $5 = $75M. Trains: $40K × 6 a day × 25 days = $6M. Labor $8M,
overhead $10M. Profit: $100M − $75M − $6M − $8M − $10M = $1M a month, a 1% margin. Payback: $12M ÷ $1M = 12 months.

## Brainstorm

**Ask:** What are the risks, and how could the government reduce them?

- **Thin margin and price swings:** lock in resin and rubber prices with forward contracts.
- **Labor:** automate, or help workers move in from other regions.
- **Terrorism:** involve community leaders, and add government or private security.
- **Supply chain:** keep safety stock, protect the rail line, and add roads or waterways as other routes.
- **One supplier:** find more resin suppliers.

## Recommendation

- [x] Restart the plant. It earns about $1M a month and pays back the $12M in a year, creates jobs (about $8M a month in
  wages) and helps develop the region. Work on the outbound train bottleneck, which holds output to half of capacity,
  and manage the thin margin and security risks.
- [ ] Restart it and plan on 10M lbs a month, which would earn far more.
- [ ] Don't restart. A 1% margin is too thin to justify the security risk.

**Why:** For a government, a one-year payback plus jobs and growth in a troubled region is a good deal. Planning on 10M
lbs ignores that only 5M can leave by train. Walking away gives up those wider benefits over a margin problem that
hedging and more train capacity can ease.

**Risks:** a thin margin, exposure to resin and rubber prices, and security, operating and labor risks.

**Next steps:** check how to staff the plant, look at adding outbound train or road capacity, and assess the terrorism
threat and how to reduce it.
