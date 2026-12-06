---
id: the_rats_dont_run_this_city
title: The Rats Don't Run This City
source: NYU Stern 2025-26, page 143
type: Investment and Opportunity
industries: [nonprofit, healthcare]
difficulty: Medium
led_by: interviewer
---

# The Rats Don't Run This City

## Prompt

New York City's rat problem is getting worse. It hurts public health and residents' quality of life, and the city's
current efforts haven't made a real dent. The Mayor's office and the city health department want a fresh plan to cut
the rat population by 60% within 2 years. How would you size up the situation and pick the best way forward?

## Clarifying answers

Give these only if the candidate asks.

- **People:** 8.5 million residents.
- **Rats:** about 10 million, growing 10% a year.
- **Current budget:** $25M a year for rat control.
- **Current tactics:** extra weekday trash pickup, poison on subway tracks and feral cat patrols.

## Framework

Pick 3:

- [x] How big is the rat population, how fast is it growing, and where is it concentrated?
- [x] What do rats cost the city? (hospitalizations, sanitation overtime, food thrown out)
- [x] Which fixes work best for the money, and can the city carry them out? (impact, cost, safety, ease, public support)
- [ ] How can the city raise taxes to pay for rat control? *Funding is a side issue. The goal is fewer rats.*
- [ ] Should the city privatize its sanitation department? *A big structural change that doesn't target rats directly.*
- [ ] How many restaurants are in New York? *A detail, not a driver of the plan.*

## Key facts

- One extra hospitalization for every 8,000 rats, at $40,000 of medical costs and lost work each.
- 200,000 hours of sanitation overtime. Workers earn $40 an hour, and overtime pays 1.5×.
- Restaurants and grocers threw out 0.2% of their $45B of food sales because of rats.
- Together that is about $152M of damage a year, so the city adds $10M to fight rats. Only one project can run at a
  time, and a finished project can't be repeated.

## Exhibit 1: Seven possible projects

```chart
{
  "kind": "table",
  "categories": ["Rats killed per year", "Growth rate cut (sterilization)", "Safe for environment", "Safe for humans", "Ease of running", "Cost", "Length"],
  "series": [
    { "name": "Alpha", "values": ["40%", "40%", "3/4", "1/4", "1/2", "$9.5M", "2 years"] },
    { "name": "Beta", "values": ["50%", "20%", "3/4", "3/4", "3/4", "$5M", "1 year"] },
    { "name": "Gamma", "values": ["40%", "50%", "Full", "Full", "3/4", "$4.5M", "1 year"] },
    { "name": "Delta", "values": ["44%", "45%", "Full", "Full", "1/2", "$11.5M", "2 years"] },
    { "name": "Epsilon", "values": ["40%", "100%", "Full", "Full", "Full", "$8.5M", "2 years"] },
    { "name": "Theta", "values": ["32%", "40%", "None", "3/4", "Full", "$10M", "2 years"] },
    { "name": "Omega", "values": ["12%", "35%", "3/4", "3/4", "1/4", "$9M", "2 years"] }
  ],
  "note": "Safety and ease are shown as filled circles in the casebook: Full, 3/4, 1/2, 1/4 or None. Budget: $10M."
}
```

**Ask:** Which projects can you rule out before doing any math?

- [x] Alpha (unsafe for humans), Delta (over the $10M budget), Theta (unsafe for the environment) and Omega (worse
  than Epsilon on every measure).
- [ ] Beta and Gamma, because each lasts only one year.
- [ ] Epsilon, because it kills fewer rats a year than Beta.

**Why:** Screen on hard limits first: budget and safety. That leaves Epsilon alone, or Beta and Gamma back to back
(one year each, $9.5M together).

## Math

**Ask:** Run Beta in year 1 and Gamma in year 2. Starting from 10 million rats growing 10% a year, by how much does the
population fall?

- [ ] About 55%
- [ ] About 64%
- [x] About 66%
- [ ] About 90%

**Work:** Each year: population × (1 − share killed) × (1 + 10% × (1 − growth cut)). Year 1, Beta: 10M × 50% × 1.08 =
5.4M. Year 2, Gamma: 5.4M × 60% × 1.05 = 3.402M. Drop: 1 − 3.402 ÷ 10 ≈ 66%. Epsilon for two years: 10M × 60% × 1.00
× 60% × 1.00 = 3.6M, a 64% drop. Both beat the 60% goal.

## Brainstorm

**Ask:** What would you use to judge a rat control project?

- **Impact:** rats killed now, slower growth later (sterilization), less disease and food waste.
- **Cost:** labor, supplies, what else the money could do.
- **Feasibility:** political approval, supply, fit with city systems, timeline, public opinion, ability to track
  results.

## Recommendation

- [x] Run Beta then Gamma for about a 66% drop at $9.5M, or Epsilon for 64% at $8.5M if the city values simplicity.
  Either clears 60%. Start with a pilot in one area to test the kill and sterilization rates, and build public support.
- [ ] Run Delta. It kills the most rats among the two-year projects, so it is the safest bet to hit 60%.
- [ ] Run Alpha. It is cheaper than Delta and kills 40% a year.

**Why:** Delta breaks the $10M budget and Alpha is unsafe for people. Among the projects that pass the screens, Beta
then Gamma gives the biggest drop, while Epsilon is a single, easier project that still hits the target.

**Risks:** kill and sterilization rates may fall at full scale, two projects add complexity, and a change in city
leadership could stall the work.

**Next steps:** pilot in one neighborhood, run a public campaign, set a rollout timeline and track rat counts.
