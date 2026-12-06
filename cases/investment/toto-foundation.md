---
id: toto_foundation
title: Toto Foundation
source: NYU Stern 2025-26, page 182
type: Investment and Opportunity
industries: [nonprofit, healthcare]
difficulty: Medium
led_by: interviewer
---

# Toto Foundation

## Prompt

The Toto Foundation is the new nonprofit arm of a well-known drone maker and delivery company. It wants to run aid
projects in Africa. Where, and how, should it use its drones to do the most good?

## Clarifying answers

Give these only if the candidate asks.

- **Parent company:** builds and sells drones, with lots of US commercial experience, mostly light package delivery
  and some defense work.
- **Grant:** $4M up front, then $1M a year. No other funding.
- **Goal:** save and improve as many lives as possible within budget. Safety comes first.
- **Scope:** Africa only. If this phase works, more money may follow.

## Framework

Pick 3:

- [x] What can we do well? (drone strengths, delivery experience, partners)
- [x] Where is the need greatest, and where can we deliver safely? (health needs, roads, danger, ease of operating)
- [x] What will it cost and what impact will it have, within the $4M and $1M a year budget?
- [ ] How much profit can each project make? *A nonprofit judges projects by lives helped, not profit.*
- [ ] Should the parent company sell drones in Africa? *A commercial question, not the foundation's.*
- [ ] How can we raise more money from donors? *The budget is fixed. Work within it.*

## Key facts

- Vaccine and medicine delivery wins the project screen. Two of the five candidate countries, Senegal and Guinea,
  have lower vaccination rates, more poverty and worse roads, yet are relatively safe for aid workers.
- Rwanda and Tanzania already have better vaccination rates and roads. Tanzania and the Central African Republic are
  dangerous for nonprofits, and the Central African Republic is also very hard to operate in.
- The drones are already paid for in the upfront cost, and a biotech firm donates the vaccines.

## Exhibit 1: Project proposals

```chart
{
  "kind": "table",
  "categories": ["Expertise (1-5)", "Need (1-5)", "Impact vs existing options (1-5)", "Upfront cost"],
  "series": [
    { "name": "Blood and plasma delivery", "values": [3, 4, 4, "$11.5M"] },
    { "name": "Crop monitoring", "values": [1, 3, 4, "$1.0M"] },
    { "name": "Vaccine and medicine delivery", "values": [4, 5, 5, "$3.8M"] },
    { "name": "Dry food delivery", "values": [4, 3, 2, "$3.7M"] },
    { "name": "Poacher monitoring", "values": [1, 3, 5, "$1.0M"] },
    { "name": "Insulin delivery", "values": [4, 5, 5, "$6.5M"] }
  ],
  "note": "1 is lowest, 5 is highest. The upfront grant is $4M."
}
```

**Ask:** Which project should the foundation pick?

- [x] Vaccine and medicine delivery: top need and impact, strong expertise, and its $3.8M fits the $4M grant.
- [ ] Insulin delivery, since it scores just as well on need and impact.
- [ ] Poacher monitoring, since it has top impact for only $1M.

**Why:** Screen out what breaks the budget (blood and plasma at $11.5M, insulin at $6.5M) and what we can't do well
(crop and poacher monitoring score 1 on expertise). Of the two left, vaccines beat dry food on need and impact.
Vaccines are also light and easy to fly.

## Exhibit 2: Candidate countries

The casebook also shows unlabeled bars for ease of doing business, vaccination rate, poverty, danger to nonprofits
and road quality, summarized in Key facts.

```chart
{
  "kind": "table",
  "categories": ["Population (millions)", "Density (people per km²)", "Size (sq. mi.)"],
  "series": [
    { "name": "Rwanda", "values": [20, 500, 10000] },
    { "name": "Tanzania", "values": [50, 60, 400000] },
    { "name": "Senegal", "values": [20, 90, 150000] },
    { "name": "Guinea", "values": [10, 50, 100000] },
    { "name": "Central African Republic", "values": [5, 10, 250000] }
  ]
}
```

## Exhibit 3: Running costs in the two finalists

```chart
{
  "kind": "table",
  "categories": ["Senegal", "Guinea"],
  "series": [
    { "name": "Vials per flight", "values": [100, 80] },
    { "name": "Miles per round trip", "values": [250, 500] },
    { "name": "Fuel and maintenance per mile", "values": ["$0.80", "$1.00"] },
    { "name": "Flying days per year", "values": [300, 300] },
    { "name": "Flights per day", "values": [10, 5] },
    { "name": "Regulatory and ground costs per year", "values": ["$400,000", "$250,000"] }
  ]
}
```

## Math

**Ask:** Both countries cost the same to run each year. How many vials a year does Senegal deliver, compared with
Guinea?

- [ ] 120,000 vs 300,000
- [ ] 150,000 vs 120,000
- [x] 300,000 vs 120,000
- [ ] 300,000 vs 150,000

**Work:** Senegal: 250 miles × $0.80 = $200 a flight × 10 = $2,000 a day × 300 = $600K, plus $400K = $1M a year.
Vials: 100 × 10 × 300 = 300,000. Guinea: 500 × $1.00 = $500 a flight × 5 = $2,500 a day × 300 = $750K, plus $250K =
$1M a year. Vials: 80 × 5 × 300 = 120,000. Both fit the $1M yearly grant, but Senegal delivers 2.5 times as much, at
about $3.33 a vial vs $8.33.

## Brainstorm

**Ask:** What would you look at to choose countries?

- **People:** population, density (drones add the most where people are spread out), groups most at risk.
- **Health:** vaccination rates, deaths from preventable disease.
- **Safety and operations:** danger to workers, crime, ease of doing business, roads.

## Recommendation

- [x] Launch vaccine and medicine delivery in Senegal. It fits the $3.8M upfront budget and the $1M yearly grant, and
  delivers 300,000 vials a year, 2.5 times Guinea's, for the same cost. Pilot first to confirm costs.
- [ ] Launch in the Central African Republic, where need is highest.
- [ ] Launch insulin delivery in Guinea, since insulin scores as high as vaccines.

**Why:** The goal is lives helped within budget, safely. The Central African Republic is too dangerous and too hard to
operate in, and insulin delivery costs more than the upfront grant. Senegal gets the most medicine to people who need
it for each dollar.

**Risks:** the foundation's first project of this kind, an untested vaccine partnership, shifting rules and politics,
and whether clinics can give the vaccines once delivered.

**Next steps:** run a pilot, start regulatory approvals, build local partners, and set a rollout timeline.
