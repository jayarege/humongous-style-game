---
id: electrodrive
title: ElectroDrive
source: UCLA Anderson 2026-27, page 56
type: Market Entry
industries: [automotive]
difficulty: Medium
led_by: interviewer
---

# ElectroDrive

## Prompt

ElectroDrive Inc. builds electric vehicles (EVs) in the US. It plans to enter a new country where only 1% of people
drive an EV, though 60% know about them. The Chief Marketing Officer asks: how should ElectroDrive launch and market
its EVs there?

## Clarifying answers

Give these only if the candidate asks.

- **Why this country:** 75M people and growing interest in EVs. ElectroDrive wants to win share early and lead the
  market. No specific financial target.
- **Client:** the second-largest EV maker in the US, strong in batteries and charging. US only, with no experience
  entering other countries.
- **Competition:** assume no other EV maker plans to enter.

## Framework

Pick 3:

- [x] What does the market look like? (rivals, incentives and green policy, charging stations)
- [x] Which customers do we target, and with what product, price, promotion and channel?
- [x] What would each segment and channel earn, and what are the risks?
- [ ] How do we cut battery costs in our US plants? *A cost question for the home business, not the launch plan.*
- [ ] Should ElectroDrive start making gas cars? *Abandons its core strength in an EV launch.*
- [ ] Which US states should we expand in next? *The question is about a new country.*

## Key facts

- ElectroDrive can only target one segment at first. Assume all sales happen right away and ignore the time value of
  money.
- About 60M of the 75M people drive. Medium drivers are the biggest group (30M), then light (20M) and heavy (10M).
- ElectroDrive picks heavy drivers with a $60,000 car. Dealers would reach 60% of them, earn ElectroDrive a 7% margin,
  and sell to 50% of those reached. Its own stores would reach 40%, earn 15%, and sell to 20%.

## Exhibit 1: Driver segments

```chart
{
  "kind": "table",
  "categories": ["People", "Cars bought per person a year", "Willingness to pay per car"],
  "series": [
    { "name": "Heavy drivers", "values": ["10M", 0.20, "$60,000"] },
    { "name": "Medium drivers", "values": ["30M", 0.10, "$35,000"] },
    { "name": "Light drivers", "values": ["20M", 0.08, "$45,000"] }
  ]
}
```

**Ask:** Which segment should ElectroDrive target?

- [x] Heavy drivers: 10M × 0.2 cars × $60,000 = $120B a year, more than medium ($105B) or light ($72B).
- [ ] Medium drivers, because they're the largest group.
- [ ] Light drivers, because they pay more than medium drivers and are easy to win.

**Why:** Size alone misleads. Heavy drivers are the smallest group but buy the most cars at the highest price, and they
care about range and charging, ElectroDrive's strengths.

## Exhibit 2: Sales channel options (heavy drivers)

```chart
{
  "kind": "table",
  "categories": ["Share of segment reached", "Profit margin", "Penetration"],
  "series": [
    { "name": "Dealers", "values": ["60%", "7%", "50%"] },
    { "name": "Own stores (direct to consumer)", "values": ["40%", "15%", "20%"] }
  ],
  "note": "Penetration: share of the reached segment that buys through that channel."
}
```

## Math

**Ask:** How much profit a year would ElectroDrive make selling to heavy drivers through dealers?

- [ ] $1.44B
- [x] $2.52B
- [ ] $5.04B
- [ ] $8.40B

**Work:** Profit per buyer = 0.2 cars × $60,000 × 7% = $840 a year. Buyers = 10M × 60% × 50% = 3M. Profit = $840 × 3M =
$2.52B. Own stores: 0.2 × $60,000 × 15% = $1,800 per buyer, × (10M × 40% × 20% = 0.8M buyers) = $1.44B. Dealers win. (The
casebook writes 0.08M buyers for own stores, a typo; 0.8M gives its $1.44B answer.)

## Brainstorm

**Ask:** How would you weigh dealers against your own stores?

- **Dealers:** fast access to an existing network, wider reach, lower upfront cost. But dealers take a cut, and you
  lose control of the sales experience.
- **Own stores:** higher margin with no middleman, full control of price, experience and brand. But high upfront cost
  and slower, narrower reach.

## Recommendation

- [x] Enter by targeting heavy drivers ($120B a year of spending) with a long-range, fast-charging car, sold through
  dealers ($2.52B a year of profit vs $1.44B through own stores). Consider a few flagship stores in top cities later to
  build the brand.
- [ ] Target medium drivers through own stores. They're the largest group, and own stores earn twice the margin.
- [ ] Sell only through own stores. The 15% margin is more than double the dealers' 7%.

**Why:** Heavy drivers spend the most in total and match ElectroDrive's strengths. Dealers earn less per car but reach
and convert far more buyers, so they make more profit overall, and they suit a company with no experience abroad.

**Risks:** slow adoption from cost or weak charging, changing rules (some places restrict direct sales), and rivals
deciding to enter after all.

**Next steps:** sign up local dealer partners, check local law on direct sales, and refine the model with
country-specific subsidies and charging data.
