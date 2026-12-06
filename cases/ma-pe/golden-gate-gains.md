---
id: golden_gate_gains
title: Golden Gate Gains
source: Berkeley Haas 2025-26, page 141
type: M&A and Private Equity
industries: [pe, tech]
difficulty: Hard
led_by: interviewer
---

# Golden Gate Gains

## Prompt

Haas Point Partners, a Berkeley private equity firm, is looking at buying Berkeley Quantix (BQ), an AI software company
whose machine learning platforms predict outcomes for manufacturers, logistics firms and infrastructure operators. The
price is $200M, BQ earns $25M of EBITDA, and the fund wants 3 times its money back in 4 years. Should it go ahead?

## Clarifying answers

Give these only if the candidate asks.

- **Sales:** the sales team is small and underdeveloped, which limits new customers.
- **Product:** users rate it technically superior, but it has little reach outside its home market.
- **Competition:** two large, well-known AI platform companies, plus specialized open-source tools.
- **Growth:** the market grows a steady 18% a year. Assume BQ's EBITDA grows at the same rate.

## Framework

Pick 3:

- [x] How fast will BQ's earnings grow? (market growth, market share, competitors)
- [x] What will it be worth when we sell? (exit multiple from truly similar companies)
- [x] What can we do to raise its value, and what could go wrong? (pricing, sales team, expansion, efficiency)
- [ ] Should BQ switch to building consumer apps? *A different business, not a reason to buy this one.*
- [ ] How do we cut the fund's own management fees? *Not the question. This is about one deal.*
- [ ] Which cloud provider should BQ use? *Too detailed for a buy or pass decision.*

## Key facts

- BQ's share has held at a flat 10% for five years, so its growth tracks the market: about 18% a year.
- At 18% a year, EBITDA roughly doubles in 4 years (rule of 72: 72 ÷ 18 = 4), from $25M to about $50M.
- The fund needs 3 × $200M = $600M at exit.
- Five improvement ideas are on the table, but the team only has bandwidth for three (Exhibit 3).

## Exhibit 1: Market share, 2021 to 2025

A line chart shows BQ flat at 10% every year. The two large rivals each sit between roughly 10% and 25% and trade
places from year to year. All other players together hold just over half the market.

## Exhibit 2: Possible comparable companies

```chart
{
  "kind": "table",
  "categories": ["What it does", "EBITDA ($M)", "EV/EBITDA multiple"],
  "series": [
    { "name": "Blue Metrics", "values": ["AI analytics for marketing", 25, "12x"] },
    { "name": "Oski Solutions", "values": ["Enterprise AI for logistics", 8, "10.8x"] },
    { "name": "Haas Insights", "values": ["AI analytics for healthcare", 15, "11.5x"] },
    { "name": "Axe Analytics", "values": ["Predictive maintenance AI for factories", 70, "10.2x"] },
    { "name": "CalBear Analytics", "values": ["Predictive analytics for smart cities", 6, "11x"] },
    { "name": "Golden Bear Tech", "values": ["Industrial AI for infrastructure", 24, "10.5x"] },
    { "name": "Big Game AI", "values": ["Logistics software and IoT analytics", 65, "13x"] },
    { "name": "Gold Data Labs", "values": ["Industrial software, larger scale", 28, "11x"] }
  ]
}
```

**Ask:** Which company is the best comparable for BQ?

- [x] Golden Bear Tech: industrial AI for infrastructure, with EBITDA ($24M) almost the same as BQ's.
- [ ] Big Game AI: it has the highest multiple, which gives the best exit price.
- [ ] Blue Metrics: it has exactly BQ's EBITDA ($25M).

**Why:** A good comparable does the same thing at a similar size. Blue Metrics matches on size but sells marketing
analytics, and Big Game AI is much larger. Golden Bear Tech fits on both, so use 10.5x.

## Exhibit 3: Extra EBITDA from each lever

```chart
{
  "kind": "table",
  "categories": ["Extra EBITDA a year", "When it lands", "Main risk"],
  "series": [
    { "name": "Pricing optimization", "values": ["+$2M", "Year 1", "Customer pushback"] },
    { "name": "International expansion", "values": ["+$5.5M", "Years 2 to 4", "Rules, culture, running far away"] },
    { "name": "Product bundling", "values": ["+$1.5M", "Years 3 to 4", "Lower margins, confusing customers"] },
    { "name": "Sales team scale-up", "values": ["+$1M", "Years 1 to 3", "Finding talent, ramp time"] },
    { "name": "Operational efficiency", "values": ["+$4M", "Years 2 to 4", "Hard to implement, hidden costs"] }
  ],
  "note": "Assume each lever's gain adds to EBITDA by the end of year 4."
}
```

## Math

**Ask:** BQ's EBITDA doubles to $50M in 4 years, and similar companies sell at 10.5 times EBITDA. How far is the exit
value from the fund's $600M goal?

- [ ] About $25M short
- [x] About $75M short
- [ ] About $100M short
- [ ] About $75M ahead

**Work:** Exit value = $50M × 10.5 = $525M. Goal = 3 × $200M = $600M. Gap = $75M. To close it, EBITDA must rise
another $75M ÷ 10.5 ≈ $7.1M. (Compounding 18% exactly gives 1.18^4 ≈ 1.94, or about $48.5M of EBITDA, so the rule of
72 is a little generous.)

## Brainstorm

**Ask:** The big rivals are growing too. What risks and openings does that create for BQ?

- **Risks:** rivals outspend BQ on product, bundle aggressively and squeeze prices, cheap startups make AI a commodity.
- **Openings:** rivals teach the market about AI, which lowers selling costs for everyone, niche startups prove out new
  uses, and a consolidating market could make BQ a buyer or a prized target.

## Recommendation

- [x] Go ahead, but only with a clear value plan. Market growth alone gets to about $525M, $75M short. Adding pricing
  (+$2M) and operational efficiency (+$4M), plus either bundling (+$1.5M) or international expansion (+$5.5M), lifts
  year-4 EBITDA to $57.5M to $61.5M, or about $604M to $646M at 10.5x.
- [ ] Go ahead on market growth alone. $525M is close enough to $600M.
- [ ] Walk away. The base case misses the target, so the deal can't work.

**Why:** The base case misses 3x, but the gap is only about $7M of EBITDA, and the levers can cover it. Pricing is a
quick win, and efficiency is large. Without a plan the deal fails, so the go decision rests on the plan being real.

**Risks:** the growth and exit multiple assumptions are optimistic, the gains may not show up, and the big rivals may
push prices down.

**Next steps:** test EBITDA under several growth cases, pressure-test each lever in diligence, and plan for rival
responses.
