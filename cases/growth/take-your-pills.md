---
id: take_your_pills
title: Take Your Pills!
source: NYU Stern 2025-26, page 269
type: Growth and Revenue
industries: [pharma, healthcare]
difficulty: Hard
led_by: interviewee
---

# Take Your Pills!

## Prompt

Foci Pharmaceuticals, a leading rare disease drug company, has seen its US sales growth slow over the past year.
What is causing the slowdown, and how can Foci reverse it?

## Clarifying answers

Give these only if the candidate asks.

- **Competition:** none. Foci is the whole market.
- **Product:** all revenue comes from one drug, Nalparcin, for a rare form of muscular dystrophy. It launched in 2017
  as an orphan drug (for diseases affecting fewer than 200,000 people in the US). Generics are blocked through the
  end of 2024.
- **Patients:** only 30,000 people in the US are eligible.
- **Price:** $500,000 a year per patient, unchanged. The pill is taken daily.

## Framework

Pick 3:

- [x] Are we adding fewer patients? (eligible pool, diagnosis, how many start treatment)
- [x] Are patients taking every dose and staying on the drug? (adherence and persistence)
- [x] What drives patients to skip or stop, and how could we help? (side effects, insurance, doctors, support)
- [ ] Should Foci cut its price to win share? *Foci has no rivals, and price hasn't changed.*
- [ ] How do competitors market their drugs? *There are no direct competitors.*
- [ ] Should Foci cut R&D to lift profit? *The question is revenue growth, not cost.*

## Key facts

- Foci adds 4,000 new patients every year, yet growth keeps slowing, so revenue per patient is falling.
- Each missed daily pill costs about $1,370 of revenue.
- A proposed $300M education campaign for patients and doctors would raise adherence by 5 points and persistence by 10
  points for everyone. Product margin is 80%.
- For 2021: 3,750 existing patients carry over and 4,000 new patients start at the beginning of the year. Use the
  average of start and end-of-year patients, and round existing patients down to 2,800 in the base case.

## Exhibit 1: Revenue and new patients

```chart
{
  "kind": "bar",
  "categories": ["2017", "2018", "2019", "2020"],
  "series": [{ "name": "Revenue ($B)", "values": [0.9, 1.2, 1.35, 1.425] }],
  "unit": { "prefix": "$", "suffix": "B", "decimals": 3 },
  "note": "Foci added 4,000 new patients in each year. Price never changed."
}
```

**Ask:** What stands out?

- [x] Revenue growth halves each year (+$300M, +$150M, +$75M) even though new patients stay at 4,000 a year, so
  existing patients must be dropping off or skipping doses.
- [ ] Foci is running out of eligible patients.
- [ ] Foci must have cut its price.

**Why:** Same new patients, same price, shrinking growth: revenue per patient is falling. Ask about adherence (taking
every dose) and persistence (staying on the drug).

## Exhibit 2: Adherence and persistence

```chart
{
  "kind": "bar",
  "categories": ["New patients (year 1)", "Existing patients (2+ years)"],
  "series": [
    { "name": "Adherence (doses taken)", "values": [60, 40] },
    { "name": "Persistence (still on drug after a year)", "values": [50, 50] }
  ],
  "unit": { "suffix": "%" }
}
```

## Math

**Ask:** How much extra gross profit does the campaign bring in 2021, compared with its $300M cost?

- [ ] About $255M, so it nearly pays off
- [x] About $204M, short of the $300M cost
- [ ] About $300M, exactly break-even
- [ ] About $1.7B, far above the cost

**Work:** Without it: existing (3,750 + 1,875) ÷ 2 ≈ 2,800 × 40% × $500K = $560M. New (4,000 + 2,000) ÷ 2 = 3,000 × 60% ×
$500K = $900M. Total $1.46B. With it: existing (3,750 + 2,250) ÷ 2 = 3,000 × 45% × $500K = $675M. New (4,000 + 2,400) ÷ 2
= 3,200 × 65% × $500K = $1.04B. Total $1.715B. Extra revenue $255M (about 17%), × 80% margin = $204M, below $300M.

## Brainstorm

**Ask:** Why might patients skip doses or stop treatment?

- **Patient:** habits, age and background, income.
- **Condition:** how severe it is, how they feel on treatment.
- **Health system:** insurance coverage, the doctor's follow-up.
- **Drug:** side effects, number of other medicines taken.

## Recommendation

- [x] The slowdown comes from low adherence and persistence, not fewer patients. The campaign as designed doesn't
  pay back in its first year ($204M of profit vs $300M), so redesign or cut its cost, or approve it only if gains last
  beyond 2021. Find out first why patients stop.
- [ ] Run the campaign now. It lifts revenue by about 17%, so it is clearly worth it.
- [ ] Spend more to find new patients. Growth slowed, so acquisition must be the problem.

**Why:** New patients are steady. Revenue leaks through skipped doses and patients quitting. The campaign attacks the
right problem but costs more than one year's gain, and better adherence may keep paying in later years.

**Risks:** the projected gains are uncertain, the upfront cost is high, and without knowing why patients stop, the
message may miss.

**Next steps:** research why patients skip or stop, test cheaper fixes, model gains over several years, and compare
with other uses of the money such as new indications.
