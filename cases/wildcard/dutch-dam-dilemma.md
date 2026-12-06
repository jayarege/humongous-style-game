---
id: dutch_dam_dilemma
title: Dutch Dam Dilemma
source: Darden 2022-23, page 156
type: Unconventional and Wildcard
industries: [nonprofit, utilities]
difficulty: Medium
led_by: interviewee
---

# Dutch Dam Dilemma

## Prompt

The governor of South Holland, a province of the Netherlands, has hired us. A key dam that keeps the sea out of the
province badly needs repair, and rising sea levels make the threat worse. What should the governor do to repair the
dam and prevent a disastrous flood?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** repair the dam to prevent flooding, keeping cost and risk low.
- **Budget:** not known yet.
- **Deadline:** engineers expect the dam to start failing in 12 months.
- **Funding:** help from the national government, or taxes on the province's residents.
- **Alternatives:** none. The governor only wants to pursue the repair.

## Framework

Pick 3:

- [x] What will the repair cost? (labor, materials, fees, insurance, assessments)
- [x] How do we pay for it? (taxes, national help, loans, bonds, reserves)
- [x] Which contractor can finish before the deadline, at good quality? (bids, timeline, risks)
- [ ] Should the province build a new dam somewhere else? *The governor only wants to repair this one.*
- [ ] How do we cut global carbon emissions? *A real cause, but far outside a 12-month repair decision.*
- [ ] How do we evacuate the province? *A backup plan, not the repair decision we were asked about.*

## Key facts

- Estimate inputs: 100 workers, 40 hours a week, 4 weeks a month, for 8 months. 6,000 feet each of concrete and steel
  (use about 3 feet per meter).
- The province can spend 0.02% of its tax revenue on infrastructure. Its 10M taxpayers pay about $84B a year, so the
  repair budget is about $16.8M.
- The national government offers a $5M loan, which would raise the budget to about $21.8M.

## Exhibit 1: Cost items before talking to contractors

```chart
{
  "kind": "table",
  "categories": ["Cost"],
  "series": [
    { "name": "Labor (per worker hour)", "values": ["$50"] },
    { "name": "Construction fees", "values": ["$2,000,000"] },
    { "name": "Concrete (per meter)", "values": ["$50"] },
    { "name": "Steel (per meter)", "values": ["$75"] },
    { "name": "Insurance fees", "values": ["$5,500,000"] },
    { "name": "Environmental assessment", "values": ["$2,000,000"] },
    { "name": "Safety regulator fees", "values": ["$2,500,000"] }
  ]
}
```

## Exhibit 2: Province tax data

```chart
{
  "kind": "table",
  "categories": ["Share of taxpayers", "Effective tax rate"],
  "series": [
    { "name": "Over $150K (taxed on $150K only)", "values": ["5%", "30%"] },
    { "name": "$70K to $150K", "values": ["10%", "25%"] },
    { "name": "$30K to $70K", "values": ["25%", "20%"] },
    { "name": "$0 to $30K", "values": ["60%", "10%"] }
  ],
  "note": "10M taxpayers. Use the midpoint of each band. Only 0.02% of tax revenue can go to infrastructure."
}
```

## Exhibit 3: Contractor bids

```chart
{
  "kind": "table",
  "categories": ["Months to build", "Cost ($M)", "Quality rating"],
  "series": [
    { "name": "Beaver Builders", "values": [15, 19, 2] },
    { "name": "Holland Construction", "values": [5, 15, 5] },
    { "name": "Western Europe Builders", "values": [7, 13, 8] },
    { "name": "Dam Good Development", "values": [12, 25, 1] },
    { "name": "New Netherlands", "values": [14, 12, 6] },
    { "name": "Dutch Brothers", "values": [8, 21, 12] }
  ],
  "note": "The dam starts failing in 12 months. Tax budget about $16.8M; $21.8M with the national loan."
}
```

**Ask:** Which bids can you rule out first?

- [x] Beaver Builders and New Netherlands take longer than 12 months, and Dam Good costs $25M with the lowest quality.
- [ ] Holland Construction, because it's the fastest and so must cut corners.
- [ ] Dutch Brothers, because it's the second most expensive bid.

**Why:** The deadline is the hard limit, so drop anything slower than 12 months first. Then compare what's left on
cost and quality. Without the loan, Western Europe Builders wins (cheaper and better than Holland). With the loan,
Dutch Brothers becomes affordable and has by far the best quality.

## Math

**Ask:** What's the initial estimate for the repair?

- [ ] About $12.3M
- [x] About $18.7M
- [ ] About $22.7M
- [ ] About $25.0M

**Work:** Labor = 100 × 40 hours × 4 weeks × 8 months × $50 = $6.4M. Materials: 6,000 feet ÷ 3 = 2,000 meters each, so
2,000 × $50 + 2,000 × $75 = $250K. Fixed fees = $2M + $5.5M + $2M + $2.5M = $12M. Total = $18.65M, about $1.85M more
than the $16.8M tax budget.

## Brainstorm

**Ask:** The national government offers a $5M loan. What should the governor weigh?

- **For:** hire a better contractor, a cushion against overruns, cheap public-sector borrowing, funding beyond local
  taxes, no outside investors.
- **Against:** interest costs, another party in the project, a bigger deficit, possible collateral, risk of default if
  cash gets tight.

## Recommendation

- [x] Take the $5M loan and hire Dutch Brothers. It finishes in 8 months, well before the dam starts failing, and has
  by far the highest quality. Its $21M bid fits the $21.8M budget with the loan.
- [ ] Skip the loan and hire New Netherlands. At $12M it's the cheapest bid and fits the tax budget easily.
- [ ] Hire Holland Construction. It's the fastest, and speed matters most with a failing dam.

**Why:** The deadline rules out the cheapest bid, and for a dam that protects a whole province, quality is worth paying
for. The loan turns the best contractor into an affordable one. Without the loan, Western Europe Builders is the fallback.

**Risks:** Dutch Brothers costs about $2.35M more than our estimate, a harder sell to stakeholders. The loan adds
interest and default risk. An 8-month build leaves only a 4-month buffer before the deadline.

**Next steps:** accept the loan terms, sign the contractor, and set a tight project plan with milestones to catch any
delay early.
