---
id: zoo_co
title: Zoo Co
source: Kellogg 2020, page 278
type: Investment and Opportunity
industries: [media, finserv]
difficulty: Medium
led_by: interviewer
---

# Zoo Co

## Prompt

A major US zoo is thinking about buying a famous zebra from an African preserve. It's a big investment, but the zoo
believes the zebra would be a great addition. Should it buy?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** the zoo mainly cares whether the zebra pays for itself. No set time frame, though zebras don't live
  forever.
- **Client:** most revenue comes from daily admission tickets.
- **Competition:** no other zoo in the local market.

## Framework

Pick 3:

- [x] What extra revenue would the zebra bring? (more visitors, ticket price, merchandise)
- [x] What does it cost? (purchase, habitat, transport, yearly care)
- [x] How sure are we of the payoff, and can we limit the downside? (breakeven, market research, insurance)
- [ ] Which other zoos in town compete with us? *There are none. The rival is other things to do on a weekend.*
- [ ] Should the zoo raise ticket prices for everyone? *That's a separate pricing question, not the zebra decision.*
- [ ] How do we cut staff costs across the zoo? *Not the question. This is about one investment.*

## Key facts

- 300,000 people visit each year at $15 each, so tickets bring in $4.5M.
- Another zoo that bought a similar zebra saw attendance rise 8%.
- Upfront costs: $235k to buy the zebra, $850k for a new habitat, $110k to ship it. Yearly care costs $90k.
- Use a 20% discount rate and treat the yearly gains and costs as lasting forever. At an 8% lift, the NPV is about
  +$155k.

## Exhibit 1: Market research on the attendance lift

```chart
{
  "kind": "table",
  "categories": ["Extra revenue a year", "Probability"],
  "series": [
    { "name": "3% more visitors", "values": ["$135,000", "20%"] },
    { "name": "5% more visitors", "values": ["$225,000", "40%"] },
    { "name": "7% more visitors", "values": ["$315,000", "30%"] },
    { "name": "9% more visitors", "values": ["$405,000", "10%"] },
    { "name": "Expected", "values": ["$252,000", ""] }
  ],
  "note": "Expected total revenue with the zebra: $4.5M + $252k = $4.752M."
}
```

**Ask:** What does the research say about the 8% assumption?

- [x] The expected lift is only 5.6%, and just one outcome (9%, with a 10% chance) beats the breakeven.
- [ ] Most outcomes are above 5%, so the 8% assumption holds up.
- [ ] The research confirms the zebra will pay off, since every outcome adds revenue.

**Why:** At the expected $252k a year, the NPV is about −$1.195M + ($252k − $90k) ÷ 0.20 ≈ −$385k. The other zoo's 8% looks
too rosy for us.

## Math

**Ask:** Upfront costs are $1.195M and care costs $90k a year, at a 20% discount rate. What attendance increase does
the zoo need just to break even?

- [ ] About 5.6%
- [x] About 7.3%
- [ ] About 8.0%
- [ ] About 26.6%

**Work:** Breakeven means $1.195M = (extra revenue − $90k) ÷ 0.20. So extra revenue = $1.195M × 0.20 + $90k = $239k +
$90k = $329k. $329k ÷ $4.5M ≈ 7.3%. The 8% from the other zoo clears that by less than one point.

## Brainstorm

**Ask:** An insurer offers to top up the zoo's extra revenue to $250k in any year the lift is 5% or less. The premium
is 1% of total revenue. Is it a good deal?

- **Cost:** 1% × $4.752M ≈ $47.5k a year.
- **Expected payout:** 40% × ($250k − $225k) + 20% × ($250k − $135k) = $10k + $23k = $33k a year.
- **Verdict:** the zoo pays more than it expects to get back, and it pays more the better attendance does. Try to
  renegotiate the premium or the payout.

## Recommendation

- [x] Don't buy the zebra on these terms. The research points to a 5.6% lift, well below the 7.3% breakeven, and the
  insurance costs more than it pays back. Revisit if the zoo can get a cheaper zebra, add merchandise revenue, or
  renegotiate the insurance.
- [ ] Buy the zebra. Another zoo saw 8% more visitors, which gives a positive NPV.
- [ ] Buy the zebra and take the insurance to cover the downside.

**Why:** The positive NPV rests on one other zoo's result. Our own research gives a negative NPV, and the insurance
loses about $14.5k a year in expected value.

**Risks:** the research could understate demand, and a famous animal may draw press and donors that tickets miss.

**Next steps:** price cheaper zebras or a lease, estimate merchandise and sponsor revenue, and push the insurer for
better terms.
