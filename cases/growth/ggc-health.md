---
id: ggc_health
title: GGC Health
source: NYU Stern 2025-26, page 134
type: Growth and Revenue
industries: [healthcare]
difficulty: Medium
led_by: interviewee
---

# GGC Health

## Prompt

GGC Health runs eight ambulatory surgical centers (ASCs) on the US east coast. It has always made money, but revenue
across its centers has been flat at $400M a year for two years. The CEO wants to grow revenue by 15%. How should
GGC get there?

## Clarifying answers

Give these only if the candidate asks.

- **ASCs:** modern centers for same-day surgery, a convenient alternative to hospital outpatient care.
- **Doctors:** they can operate at hospitals or ASCs, and they usually decide where a surgery happens.
- **Revenue model:** number of procedures × the reimbursement per procedure.
- **Target:** 15% of $400M is $60M of new revenue, as soon as possible.
- **Off the table:** price increases and cost questions. Keep the focus on revenue.

## Framework

Pick 3:

- [x] Can existing centers do more? (patients per doctor, doctors per center, new procedures)
- [x] Can we shift the mix to higher-paying procedures and patients? (reimbursement by specialty and payer)
- [x] Should we open new centers? (market size, doctor groups to partner with, competing ASCs and hospitals)
- [ ] Can we raise prices? *Prices are set by reimbursement and can't go up.*
- [ ] How can we cut costs? *The CEO's goal is revenue, not cost.*
- [ ] Should we sell the centers to a hospital chain? *Not the question. The goal is to grow.*

## Key facts

- GGC can open only one new center now. The options: Charlotte (30 doctors), Indianapolis (25) and Nashville (16).
- Patients per doctor per month: orthopedics 15, neurology 10, gastroenterology 12.
- The best city alone falls short of $60M. A second idea: add 2 urologists to each of the 8 current centers, each
  seeing 8 patients a month.

## Exhibit 1: Doctors' specialties in each city

```chart
{
  "kind": "table",
  "categories": ["Doctors", "Orthopedics", "Neurology", "Gastroenterology"],
  "series": [
    { "name": "Charlotte", "values": [30, "80%", "10%", "10%"] },
    { "name": "Indianapolis", "values": [25, "40%", "40%", "20%"] },
    { "name": "Nashville", "values": [16, "50%", "25%", "25%"] }
  ]
}
```

**Ask:** Which city can you rule out first?

- [x] Nashville. Indianapolis has more doctors than Nashville in every specialty (10 vs 8, 10 vs 4, 5 vs 4).
- [ ] Indianapolis, since it has fewer doctors than Charlotte.
- [ ] Charlotte, since 80% of its doctors are in one specialty.

**Why:** Turn the shares into head counts. Charlotte is 24, 3 and 3, Indianapolis 10, 10 and 5, Nashville 8, 4 and
4. Nashville loses to Indianapolis on every line, so drop it before doing any revenue math.

## Exhibit 2: Average reimbursement per patient

```chart
{
  "kind": "bar",
  "categories": ["Dermatology", "Gastroenterology", "Neurology", "Orthopedics", "Pain management", "Urology"],
  "series": [{ "name": "Per patient", "values": [4000, 15000, 25000, 5000, 6000, 8000] }],
  "unit": { "prefix": "$" }
}
```

## Math

**Ask:** Using both exhibits, what yearly revenue would a new Indianapolis center bring in?

- [ ] About $37M
- [ ] About $28M
- [x] About $50M
- [ ] About $60M

**Work:** Revenue per doctor per year: orthopedics 15 × 12 × $5K = $900K, neurology 10 × 12 × $25K = $3M,
gastroenterology 12 × 12 × $15K = $2.16M. Indianapolis: 10 × $0.9M + 10 × $3M + 5 × $2.16M = $9M + $30M + $10.8M =
$49.8M. Charlotte is $37.08M and Nashville $27.84M, so Indianapolis wins, but it is about $10M short of $60M.

## Brainstorm

**Ask:** How could GGC grow revenue at its current eight centers?

- **More patients per doctor:** make the centers the place doctors prefer (scheduling, control, outcomes), focus on
  high-volume doctors, share profit for hitting targets.
- **More doctors:** add new procedures and the doctors who do them, step up outreach to physicians.
- **Better mix:** favor high-reimbursement surgeries and patients with better-paying coverage.

**Follow-up:** adding 2 urologists to each center gives 16 × 8 × 12 = 1,536 patients a year (call it 1,500). At
$8,000 each that is about $12M.

## Recommendation

- [x] Open a center in Indianapolis (about $49.8M a year) and add urology at all eight current centers (about $12M).
  Together that is about $62M, clearing the $60M goal. Check costs and capacity before building.
- [ ] Open in Charlotte. It has the most doctors, so it must bring in the most revenue.
- [ ] Skip new centers and grow only at the current sites, since a new city is risky.

**Why:** Charlotte has more doctors, but most are in low-paying orthopedics. Indianapolis is heavy in neurology at
$25K a patient. No single move hits $60M, so pair the new center with a same-site idea.

**Risks:** no costs were counted, Indianapolis is outside GGC's east coast home, current centers may lack room for
new surgeries, and doctors may not bring the expected patients.

**Next steps:** run a cost and benefit study on Indianapolis, start adding urology right away, and look at other
procedures and more cities later.
