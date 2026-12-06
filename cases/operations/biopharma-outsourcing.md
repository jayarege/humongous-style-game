---
id: biopharma_outsourcing
title: Biopharma Outsourcing
source: Wharton 2025, page 260
type: Operations and Cost
industries: [pharma, manufacturing]
difficulty: Medium
led_by: interviewee
---

# Biopharma Outsourcing

## Prompt

Genome Bio is a US biopharma company that makes biomaterials used in major life-saving medicines. Since COVID, the
cost of making these materials has jumped, and the client is thinking about producing them in Mexico instead. Should
it move biomaterial supply to Mexican facilities?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** cut the cost of sourcing the biomaterial, and see what else a second supply chain would offer.
- **Business:** the client owns and runs a network of biomaterial plants.
- **Customers:** finished biomaterials ship all over the US.
- **Operations (after the candidate raises other considerations):** Mexican plants would follow the same procedures.
  Trained staff are available in Mexico, and some senior people would relocate. Biomaterials must ship frozen, and the
  vendor's shipping quote is already in the costs. Rules for shipping frozen biomaterials from Mexico haven't been
  checked yet.

## Framework

Pick 3:

- [x] Can Mexican plants match ours? (procedures, quality, trained staff, frozen shipping)
- [x] What are the cost savings? (labor, materials, shipping, plant setup, regulatory approval)
- [x] What other risks and factors matter? (regulators, customers, health bodies, capital needed)
- [ ] Should Genome Bio raise drug prices to cover costs? *A pricing fix, and risky for life-saving medicines.*
- [ ] Should it sell the biomaterials business? *Too drastic before checking a cheaper supply option.*
- [ ] How big is the Mexican pharma market? *The plants would supply the US, not sell in Mexico.*

## Key facts

- Labor in Mexico costs 40% of the US level, but frozen shipping costs 180% of it.
- A plant makes 10,000 units. Building one costs $0.2M in the US and $0.1M in Mexico.
- Regulatory approval for all 48 Mexican plants costs $3M in total. 48 plants make 480,000 units.

## Exhibit 1: Cost comparison, US vs Mexico

```chart
{
  "kind": "table",
  "categories": ["US cost", "Mexico as % of US"],
  "series": [
    { "name": "Labor (per unit)", "values": ["$70", "40%"] },
    { "name": "Crystallized raw materials (per unit)", "values": ["$16", "80%"] },
    { "name": "Other materials incl. packaging (per unit)", "values": ["$20", "55%"] },
    { "name": "Shipping (per unit)", "values": ["$50", "180%"] },
    { "name": "Plant setup (10,000 units each)", "values": ["$0.2M", "$0.1M"] },
    { "name": "Regulatory approval (48 plants)", "values": ["n/a", "$3M total"] }
  ]
}
```

**Ask:** What stands out?

- [x] Labor is the big win ($42 a unit saved), but shipping gets $40 a unit more expensive and wipes out most of it.
- [ ] Raw materials drive the savings, since they're the cheapest input.
- [ ] Mexico is cheaper on every line, so the move is a clear win.

**Why:** Net variable savings are only about $14 a unit, because frozen shipping nearly cancels the labor saving. The
case depends on whether shipping costs and rules hold up.

## Math

**Ask:** What are the total savings from moving production to the 48 Mexican plants (480,000 units)?

- [ ] About $6.8M
- [x] About $8.6M
- [ ] About $8.9M
- [ ] About $11.6M

**Work:** Variable savings per unit: labor $70 − $28 = $42, raw materials $16 − $12.80 = $3.20, other materials $20 −
$11 = $9, shipping $50 − $90 = −$40. Net $14.20. Fixed: setup saves $0.1M per 10,000 units = $10 a unit; approval costs
$3M ÷ 480,000 = $6.25 a unit. Net $3.75. Total $17.95 × 480,000 ≈ $8.6M. (The casebook rounds to $14 and uses about
500,000 units to get $8.875M. With 48 plants of 10,000 units, the volume is 480,000.)

## Brainstorm

**Ask:** What else must the client weigh before moving production?

- Whether Mexican plants can run the same procedures and meet the same quality.
- Training needs, and whether skilled staff and managers are available.
- Frozen shipping: cost, reliability, and the rules for bringing it into the US.
- Regulators, health bodies, customers and the media, and how they'll react.

## Recommendation

- [x] Move biomaterial production to Mexico, saving about $8.6M a year. The plants can follow the same procedures and
  trained staff are available. First test a small batch for quality and confirm the rules for frozen shipping into
  the US.
- [ ] Stay in the US. Frozen shipping costs 80% more, so savings will vanish.
- [ ] Move everything at once to lock in the full savings quickly.

**Why:** Even after higher shipping and $3M of approvals, Mexico saves about $17.95 a unit. Staying gives that up. But
quality and the unchecked shipping rules are real risks for life-saving drugs, so test before moving it all.

**Risks:** rules on shipping frozen biomaterials across the border, and quality problems in new plants.

**Next steps:** review the cross-border shipping rules and run quality tests on sample batches before building all the
plants.
