---
id: midwest_hospital
title: Midwest Hospital
source: Michigan Ross 2022, page 121
type: Profitability
industries: [healthcare]
---

# Midwest Hospital

## Prompt

Midwest Hospital, a research hospital, is proud of its joint replacement department. A new P&L shows the department
is losing money. The CEO wants help turning it around.

## Framework

Pick 3:

- [x] What does each patient pay? (payer mix: commercial, insurance, Medicare)
- [x] What are the fixed and variable costs per surgery?
- [x] How do profitable competitors compare? (volume, mix, costs)
- [ ] Should the hospital close the department? *That's a conclusion, not a bucket. Find out why first.*
- [ ] How satisfied are surgeons with their schedules? *Worth knowing, but it won't explain a loss.*
- [ ] What's the national demand for joint replacements? *Too broad. The loss is about this department's prices and
  costs.*

## Key facts

- 1,000 surgeries a year. The list price is $40,000, but only commercial patients (100) pay it. Insurers (300) pay
  $20,000, and Medicare (600) pays $15,000.
- Revenue is $19M. Variable costs are $14M ($14,000 a surgery) and fixed costs are $7M, so the department loses $2M.
- Competitor D has an even heavier Medicare mix and is still profitable.

## Exhibit 1: Joint replacement: Midwest vs competitors

```chart
{
  "kind": "table",
  "categories": [
    "Surgeries",
    "Commercial",
    "Insurance",
    "Medicare",
    "Profitable?"
  ],
  "series": [
    {
      "name": "Midwest Hospital",
      "values": [
        "1,000",
        "10%",
        "30%",
        "60%",
        "No"
      ]
    },
    {
      "name": "Competitor A",
      "values": [
        "1,200",
        "20%",
        "20%",
        "40%",
        "Yes"
      ]
    },
    {
      "name": "Competitor B",
      "values": [
        "800",
        "30%",
        "20%",
        "50%",
        "Yes"
      ]
    },
    {
      "name": "Competitor C",
      "values": [
        "900",
        "10%",
        "20%",
        "70%",
        "Yes"
      ]
    },
    {
      "name": "Competitor D",
      "values": [
        "1,000",
        "5%",
        "25%",
        "75%",
        "Yes"
      ]
    }
  ]
}
```

**Ask:** What does Competitor D tell you?

- [x] Same volume and a worse payer mix, yet still profitable, so the issue is our costs or payer rates, not just our
  mix.
- [ ] Medicare-heavy hospitals are the most profitable, so we should add more Medicare patients.
- [ ] Bigger hospitals are profitable, so we just need more surgeries.

**Why:** When a rival with a worse setup still wins, look at how it runs: lower costs or better negotiated rates.

## Math

**Ask:** How many surgeries a year does the department need to break even, with the same patient mix?

- [ ] 1,000
- [ ] 1,200
- [x] 1,400
- [ ] 2,000

**Work:** Each surgery brings $19,000 and costs $14,000 in variable cost, so $5,000 goes to fixed costs. $7M / $5,000 = 1,400
surgeries.

## Recommendation

- [x] Keep Medicare patients, since each pays $1,000 above variable cost. Grow volume toward 1,400 surgeries, shift the
  mix toward commercial and insured patients, renegotiate payer rates, and study how Competitor D keeps costs down.
- [ ] Stop taking Medicare patients. On a full-cost basis each one loses $6,000.
- [ ] Raise the list price to $50,000. That lifts revenue on every surgery.

**Why:** Medicare patients still help pay the fixed costs, and almost nobody pays list price. The fix is volume, mix, payer
rates and costs.
