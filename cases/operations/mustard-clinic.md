---
id: mustard_clinic
title: Mustard Clinic
source: Kellogg 2020, page 163
type: Operations and Cost
industries: [healthcare]
difficulty: Medium
led_by: interviewer
---

# Mustard Clinic

## Prompt

Your client is the CEO of the Mustard Clinic, a for-profit US hospital best known for caring for babies and young
children. Patients pay a fixed fee when they arrive, and the clinic covers every cost after that. It doesn't deal with
insurers: patients file their own claims. Profit has fallen for a few years, and last year the clinic lost $1.4M. It
now faces bankruptcy. Why has profit dropped, and how can it turn around?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** at least break even.
- **Patients:** the clinic can't change its patient mix in the short term.
- **Services:** childbirth, care for premature newborns, pediatrics (up to age 21) and a small unit for elderly
  patients.
- **Competition:** rivals did not cause the problem.
- **Revenue model:** one fixed fee at check-in. The clinic pays all later costs.

## Framework

Pick 3:

- [x] What drives cost per patient under a fixed fee? (length of stay, cost per night, by unit)
- [x] How full is the clinic, and could freed-up beds serve more patients?
- [x] How could stays be shortened without hurting care? (admission, diagnosis, surgery, recovery)
- [ ] How can the clinic take share from nearby rivals? *Rivals didn't cause the problem.*
- [ ] Should the clinic change its patient mix toward richer segments? *It can't change the mix in the short term.*
- [ ] How can the clinic negotiate better rates with insurers? *It doesn't deal with insurers at all.*

## Key facts

- Fixed costs are $1.4M a year. Variable costs are $600 per patient per night.
- The clinic sees 1,000 patients a year and runs at 100% capacity.
- The average patient pays $6,000.

## Exhibit 1: Patients and stays by unit

```chart
{
  "kind": "table",
  "categories": ["Patients a year", "Average stay (nights)"],
  "series": [
    { "name": "Childbirth", "values": [500, 10] },
    { "name": "Premature newborns", "values": [300, 7] },
    { "name": "Pediatrics", "values": [150, 11] },
    { "name": "Elderly care", "values": [50, 25] }
  ]
}
```

**Ask:** What stands out, given the clinic charges one fixed fee?

- [x] The average stay is 10 nights, and every extra night is pure cost. Elderly care is small (50 patients) but uses
  1,250 nights with 25 night stays, outside the clinic's core.
- [ ] Childbirth is the problem because it has the most patients.
- [ ] Premature newborn care should grow, since it has the shortest stays.

**Why:** Total nights: 5,000 + 2,100 + 1,650 + 1,250 = 10,000 over 1,000 patients, or 10 a patient. With a fixed fee,
shorter stays cut cost directly.

## Exhibit 2: Cost structure

```chart
{
  "kind": "table",
  "categories": ["Value"],
  "series": [
    { "name": "Fixed costs", "values": ["$1.4M"] },
    { "name": "Variable cost", "values": ["$600 per patient per night"] },
    { "name": "Average stay", "values": ["10 nights"] },
    { "name": "Patients a year", "values": ["1,000"] },
    { "name": "Capacity used", "values": ["100%"] }
  ],
  "note": "Capacity is the total patient nights the clinic can handle in a year."
}
```

## Math

**Ask:** If the average stay drops from 10 to 8 nights and the freed-up beds go to new patients (at $6,000 each), what
is the clinic's yearly profit?

- [ ] −$1.4M
- [ ] −$0.2M
- [x] $0.1M
- [ ] $1.3M

**Work:** Capacity is 1,000 × 10 = 10,000 nights. At 8 nights a stay, it fits 10,000 ÷ 8 = 1,250 patients, or 250 more.
Revenue: 1,250 × $6,000 = $7.5M. Costs: $1.4M fixed + 1,250 × 8 × $600 = $6.0M variable. Profit: $7.5M − $7.4M =
$0.1M. Shorter stays alone save $1.2M (2 nights × 1,000 × $600), and the extra patients add $0.3M. (The casebook uses
$500 a night in one step but $600 everywhere else. The $1.2M saving only works at $600.)

## Brainstorm

**Ask:** How could the clinic shorten stays from 10 to 8 nights?

- **Admission:** more front desk staff, partner hospitals, shrink or close the elderly care unit.
- **Diagnosis:** remote diagnosis, better technology.
- **Treatment:** check doctor skill and fix delays.
- **Recovery:** telemedicine follow-ups, at-home care, partner facilities.
- **Other:** help doctors understand the cost of each night, rethink fixed-fee pricing.

## Recommendation

- [x] Cut the average stay from 10 to 8 nights and fill the freed beds. That saves $1.2M in variable cost and makes
  room for 250 more patients, who add $0.3M. The clinic moves from a $1.4M loss to a small $0.1M profit. Closing the
  elderly care unit, outside the clinic's core, is one fast way to shorten stays.
- [ ] Shorten stays by 2 nights and stop there. Saving $1.2M nearly closes the gap.
- [ ] Raise the fixed fee by 25% to cover the loss.

**Why:** Shorter stays alone still leave a $0.2M loss. Breaking even needs the freed capacity to be filled. Raising the
fee may drive away families and ignores the cost driver.

**Risks:** care quality may suffer if patients leave too soon, and elderly care may support other services.

**Next steps:** study how to shorten stays safely in each unit, and check demand for the extra 250 patients.
