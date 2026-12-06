---
id: high_q_plastics
title: High Q Plastics
source: Kellogg 2020, page 115
type: Profitability
industries: [automotive, manufacturing]
difficulty: Medium
led_by: interviewer
---

# High Q Plastics

## Prompt

High Q Plastics is a US supplier of injection-molded plastic car parts like grilles, door handles and trim. It sells
to large carmakers and to the aftermarket. New low-cost rivals in China have pushed prices down, and yearly profit has
dropped from $50M to $20M over a few years. Why is profit falling, how can High Q improve it, and can it reach $100M
of profit by 2014?

## Clarifying answers

Give these only if the candidate asks.

- **Industry:** car sales are still growing, led by emerging markets, but car manufacturing is leaving the US.
- **Client:** a category leader with US factories. Revenue has slipped slowly for 5 years. Its quality beats most
  Chinese rivals.
- **Competition:** carmakers want lower costs, which drives price competition among suppliers.

## Framework

Pick 3:

- [x] What is happening to revenue? (prices, volumes, carmakers vs. aftermarket)
- [x] How do our costs compare by plant and with rivals? (labor, materials, overhead)
- [x] How do the market and our customers' share shift by 2014, and is $100M even realistic?
- [ ] Should High Q move into making whole cars? *Far outside its business and doesn't fix the profit gap.*
- [ ] Should High Q match Chinese prices on everything? *Price is already falling. Matching blindly deepens the
  profit drop.*
- [ ] How big is the global plastics market? *Too broad. The issue is High Q's own revenue and costs.*

## Key facts

- High Q will roll out lean manufacturing in all 4 US plants. That saves 20% on materials and 30% on labor.
- By 2014, it expects to make 80% of its 2010 volume and to cut prices 10% to stay competitive. Overhead stays the same.
- In 2010, 16M vehicles sold in the US: 38% compact cars, 42% full-size cars and 20% trucks and SUVs.
- High Q supplies 70% of Toyota's parts business, at an average of $20 per vehicle.

## Exhibit 1: 2010 results by plant ($M)

```chart
{
  "kind": "table",
  "categories": ["Plant A", "Plant B", "Plant C", "Plant D"],
  "series": [
    { "name": "Revenue", "values": [100, 100, 100, 100] },
    { "name": "Labor", "values": [20, 40, 60, 30] },
    { "name": "Materials", "values": [55, 40, 20, 35] },
    { "name": "Overhead", "values": [20, 15, 15, 30] },
    { "name": "Profit", "values": [5, 5, 5, 5] }
  ],
  "unit": { "prefix": "$" }
}
```

**Ask:** Every plant earns $5M. What stands out?

- [x] The plants earn the same but with very different cost mixes, and Plant D's overhead ($30M) is double that of
  Plants B and C. Lean savings will help some plants far more than others.
- [ ] Plant C has the highest labor cost, so it is the worst plant and should close.
- [ ] Costs are the same across plants, so the problem must be revenue.

**Why:** Lean cuts labor and materials, not overhead. Plant D keeps its heavy overhead, so it gains least. That makes it
the first place to look at consolidating.

## Exhibit 2: US truck and SUV market share

```chart
{
  "kind": "bar",
  "categories": ["Ford", "GM", "Chrysler", "Toyota", "Nissan"],
  "series": [
    { "name": "2010", "values": [33, 31, 19, 10, 7] },
    { "name": "2014 forecast", "values": [21, 20, 14, 40, 5] }
  ],
  "unit": { "suffix": "%" },
  "note": "High Q supplies 70% of Toyota's business, at $20 per vehicle."
}
```

Reference: trucks and SUVs are 3.2M vehicles (20% of 16M). If Toyota goes from 10% to 40% of that, High Q's Toyota
revenue rises from about $4.5M to about $17.9M, or about $13.4M more (the casebook calls this profit, but it is revenue).

## Math

**Ask:** After lean manufacturing, an 80% volume level and a 10% price cut, what is High Q's total 2014 profit across
the 4 plants?

- [ ] $20M
- [x] $28M
- [ ] $40M
- [ ] $56M

**Work:** Per plant: revenue $100M × 0.8 × 0.9 = $72M. Labor × 0.8 × 0.7, materials × 0.8 × 0.8, overhead unchanged.
Plant A: 72 − 11.2 − 35.2 − 20 = $5.6M. Plant B: 72 − 22.4 − 25.6 − 15 = $9.0M. Plant C: 72 − 33.6 − 12.8 − 15 =
$10.6M. Plant D: 72 − 16.8 − 22.4 − 30 = $2.8M. Total $28M, only $8M more than today and far from $100M.

## Brainstorm

**Ask:** What other ways could High Q raise profit?

- **Costs:** cheaper material sources, automation, combining plants (Plant D first), moving closer to customers.
- **Revenue:** find customers who value quality over price, push the aftermarket, sign long-term deals with carmakers.
- **New markets:** sell molded plastic parts to other industries with less price pressure.

## Recommendation

- [x] Roll out lean manufacturing, but tell the CEO $100M by 2014 isn't realistic. Lean lifts profit to about $28M, and
  Toyota's growth adds about $13M of revenue. Close the rest of the gap over time by combining plants (starting with
  Plant D), growing the aftermarket and selling to other industries.
- [ ] Skip lean. It only adds $8M, so put the effort into winning more Toyota business instead.
- [ ] Confirm the $100M target is reachable with lean plus the Toyota growth.

**Why:** Lean is worth doing, but the math shows a big gap to $100M. Part of the job is to reset the client's
expectations with numbers, not to promise a target that can't be hit.

**Risks:** price pressure may get worse, and Toyota's share forecast may not happen.

**Next steps:** study combining Plant D with another plant, size the aftermarket and non-auto markets, and build a
realistic profit target.
