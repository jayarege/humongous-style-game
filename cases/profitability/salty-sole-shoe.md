---
id: salty_sole_shoe
title: Salty Sole Shoe
source: Kellogg 2020, page 199
type: Profitability
industries: [retail, pe]
difficulty: Medium
led_by: interviewer
---

# Salty Sole Shoe

## Prompt

Your client is a large private equity firm focused on retail. Last year it bought Salty Sole, a leading designer of
shoes for young women aged 14 to 22. The plan was to grow EBITDA and sell at a big profit in 2012. But a recession hit,
profit has grown only a little, and the deal is nowhere near the double-digit return the firm expected. How can Salty
Sole raise profit and hit the firm's return goal?

## Clarifying answers

Give these only if the candidate asks.

- **Market:** Salty Sole leads the US junior women's shoe market and sells only in the US. Apparel swings with the
  economy and with tastes.
- **Business:** it designs shoes and sells them to discount department stores at mid-range prices. All manufacturing
  is outsourced on fixed contracts, so treat it as a fixed cost.
- **Strategy:** it copies trends rather than setting them, then prices below name brands, so it carries little fashion
  risk.

## Framework

Pick 3:

- [x] What is happening to costs? (variable cost share, fixed contracts, room to cut)
- [x] What is happening to revenue? (price per pair, pairs sold, discounts)
- [x] How big is the market and our share, and is the volume we need realistic?
- [ ] Should the firm sell Salty Sole now? *Too early. First see whether the return goal can be reached.*
- [ ] How can Salty Sole start setting fashion trends? *Its model is fast following, which keeps fashion risk low.*
- [ ] How can it raise prices to luxury levels? *It wins on value. Pricing has been ruled out by research.*

## Key facts

- Discounts stay at 1% of sales every year. Cost of goods is a steady 50% of net sales, and fixed costs are flat at
  $15M. Research says neither can be cut.
- The average price has stayed at $25 a pair, and research says it shouldn't change. Volume is the only lever.
- A 20% return requires a 2012 sale value of about $300M. Sale value is 6.5x EBITDA.

## Exhibit 1: Financials and forecast ($M)

```chart
{
  "kind": "table",
  "categories": ["2006", "2007", "2008", "2009E", "2010E", "2011E", "2012E"],
  "series": [
    { "name": "Sales", "values": [50.0, 65.0, 60.0, 61.0, 62.0, 65.0, 70.0] },
    { "name": "Net sales", "values": [49.5, 64.35, 59.4, 60.39, 61.38, 64.38, 69.3] },
    { "name": "Cost of goods", "values": [24.75, 32.18, 29.7, 30.2, 30.69, 32.18, 34.65] },
    { "name": "Fixed costs", "values": [15, 15, 15, 15, 15, 15, 15] },
    { "name": "EBITDA", "values": [9.75, 17.18, 14.7, 15.2, 15.69, 17.18, 19.65] },
    { "name": "Value at 6.5x", "values": [null, 111.64, 95.55, 98.77, 101.99, 111.64, 127.73] }
  ],
  "unit": { "prefix": "$", "decimals": 2 },
  "note": "The deal closed at the end of 2006. Selling at the 2012 forecast value gives a return of about 2.7% a year."
}
```

**Ask:** Where is the problem?

- [x] Costs move in line with sales (50% variable, flat fixed), and price hasn't changed. The forecast grows too slowly
  because volume is flat after the 2008 drop.
- [ ] Discounts are eating into sales.
- [ ] Fixed costs are ballooning and crushing EBITDA.

**Why:** Discounts are a steady 1% and fixed costs never move. With price set at $25, the only way to grow EBITDA is
to sell more pairs.

## Exhibit 2: US casual footwear market

```chart
{
  "kind": "bar",
  "categories": ["2006", "2007", "2008", "2009"],
  "series": [
    { "name": "Market size ($M)", "values": [125, 163, 150, 153] },
    { "name": "Salty Sole share (%)", "values": [40, 40, 40, 40] }
  ],
  "note": "Five rivals split the rest. No rival has more than 20% in any year."
}
```

## Math

**Ask:** The 2012 sale needs about $300M at 6.5x EBITDA, which the casebook rounds to an EBITDA target of $50M. At $25
a pair, 50% variable cost and $15M fixed cost, how many pairs must Salty Sole sell in 2012?

- [ ] 2.4M pairs
- [ ] 4.0M pairs
- [x] 5.2M pairs
- [ ] 6.5M pairs

**Work:** $300M ÷ 6.5 ≈ $46.2M, rounded up to $50M. Each pair earns $25 × 50% = $12.50. ($50M + $15M) ÷ $12.50 = 5.2M
pairs. (Using the unrounded $46.2M gives about 4.9M.) Today it sells about $61M ÷ $25 ≈ 2.4M pairs, so volume must
more than double. 5.2M pairs is $130M of sales, about 85% of a $153M market that isn't growing.

## Brainstorm

**Ask:** How could Salty Sole sell that many more pairs?

- **New products:** other shoe categories or age groups.
- **New places:** new sales channels or other countries.
- **Share:** more marketing to take share from rivals.
- **Deals:** buy other brands.
- **Mix and price:** shift to higher margin products, or add features that justify a higher price.

## Recommendation

- [x] Tell the firm the 20% return is a stretch. Costs and price are locked, so volume must more than double to about
  5.2M pairs, which would mean about 85% of a flat market. Grow beyond the core with new categories, channels,
  countries or brand acquisitions, and reset the return target if those can't close the gap.
- [ ] Cut fixed costs by renegotiating manufacturing contracts to lift EBITDA to $50M.
- [ ] Win more share in junior women's shoes until volume doubles.

**Why:** Research rules out cost and price cuts. Taking share alone would need 85% of a market where Salty Sole
already leads with 40%, so growth must come from outside the core, or expectations must change.

**Risks:** new categories may cannibalize existing sales, suppliers may not have the capacity, and the recession may
last.

**Next steps:** size adjacent shoe categories and international markets, screen acquisition targets, and reset the
exit plan with the firm.
