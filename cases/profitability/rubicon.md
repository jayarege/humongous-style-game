---
id: rubicon
title: Rubicon Co.
source: Michigan Ross 2022, page 59
type: Profitability
industries: [airline]
difficulty: Medium
led_by: interviewee
---

# Rubicon Co.

## Prompt

Rubicon Co., a US low-cost airline, bought Scarlet Air, a West Coast airline, two years ago. Profit since the deal is
below what leadership expected. The CEO wants to know why, and how to add $100M of profit.

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** add $100M of profit.
- **Fleet:** one aircraft type, similar seat layouts.
- **Business model:** all economy, and not changing.
- **Expansion:** no international plans.
- **Industry:** stable, single-digit profit growth a year.

## Framework

Pick 3:

- [x] Did the merger capture its cost synergies? (IT, marketing, HR, property)
- [x] Is revenue holding up? (tickets, fees, ancillary, by route)
- [x] Which routes lose money, and how do our costs per seat compare with rivals?
- [ ] Should Rubicon add a business class cabin? *It's all economy and isn't changing its model.*
- [ ] Should Rubicon expand internationally? *Not on the table, and it doesn't explain the shortfall.*
- [ ] How big is the US airline market? *Market size doesn't tell you why this merger underdelivers.*

## Key facts

- Before the deal, each airline earned a 9% margin. Together they now bring in $1.9B.
- HR and property costs came in about 25% below the two airlines added together. Marketing ($90M) and IT ($145M) did
  not: they still equal the two old budgets combined.
- In the Pacific Northwest, Rubicon flies three routes with about 500,000 passengers each. Two of them lose money
  per seat, while rivals fly them at lower cost.

## Exhibit 1: Before and after the merger ($M)

Show this when the candidate asks about financials.

```chart
{
  "kind": "table",
  "categories": ["Rubicon before", "Scarlet before", "Combined today"],
  "series": [
    { "name": "Ticket revenue", "values": [749, 690, 1439] },
    { "name": "Other revenue", "values": [251, 210, 461] },
    { "name": "Operations", "values": [650, 605, 1255] },
    { "name": "Marketing", "values": [50, 40, 90] },
    { "name": "IT", "values": [75, 70, 145] },
    { "name": "HR", "values": [20, 14, 25.5] },
    { "name": "Property", "values": [115, 90, 153.75] }
  ],
  "unit": { "prefix": "$" }
}
```

**Ask:** Where can profit improve?

**Answer:** HR and property came in about 25% below the two airlines added together, but marketing ($90M) and IT
($145M) still equal the two old budgets. Applying the same 25% cut to both saves about $59M.

## Exhibit 2: Northwest routes, profit per seat

Show this after Exhibit 1.

```chart
{
  "kind": "bar",
  "categories": ["Seattle–Denver", "Portland–Seattle", "Denver–Portland"],
  "series": [
    { "name": "Rubicon today", "values": [91, -4, -21] },
    { "name": "At rivals' cost per seat", "values": [131, 30, 29] }
  ],
  "unit": { "prefix": "$" },
  "note": "About 500,000 passengers fly each route a year."
}
```

**Ask:** What stands out?

- [x] Two routes lose money today, but at rivals' costs all three would make money. It's a cost problem, not a demand problem.
- [ ] Seattle–Denver is the problem route, since it's the one that differs most.
- [ ] All three routes lose money, so the region should be shut down.

**Why:** Rivals fly the same routes profitably, so match their cost per seat before cutting anything. That's worth
about $62M a year.

## Math

**Ask:** If Rubicon cuts marketing ($90M) and IT ($145M) by the same 25% it found in HR and property, how much profit
does it add?

- [ ] About $36M
- [x] About $59M
- [ ] About $90M
- [ ] About $235M

**Work:** ($90M + $145M) × 25% = $235M × 0.25 ≈ $59M. That's about half the $100M goal, so keep looking: the losing
routes are the other half.

## Brainstorm

**Ask:** How could Rubicon cut marketing and IT costs?

- **Marketing:** fewer people, digital campaigns, outsource some work.
- **IT:** fewer people, outsource, merge the two airlines' systems.

**Follow-up:** some managers want to drop the losing routes. What worries you?

- **Numbers:** lost fees, onboard sales and cargo.
- **Network:** passengers on these routes connect to profitable flights.
- **Relationships:** airport contracts and city leaders.

## Recommendation

- [x] Cut marketing and IT about 25% to match the synergies already found (about $59M), and bring the two losing
  Northwest routes down to rivals' cost per seat (about $60M more). That clears the $100M goal. Watch morale from
  layoffs and shifts in route demand.
- [ ] Drop the two money-losing Northwest routes. They lose money on every seat, and cutting them is the fastest fix.
- [ ] Raise fares across the network. Fewer rivals after the merger means customers will accept higher prices.

**Why:** Cutting routes loses connecting passengers and breaks airport contracts, and a low-cost airline can't lean
on price. Fix the costs the merger missed, then match rivals on the weak routes.

**Risks:** morale from layoffs or outsourcing, and route demand changing.

**Next steps:** study rivals' cost per seat on the Northwest routes, cross-train staff to limit layoffs, and plan the
25% marketing and IT cuts.
