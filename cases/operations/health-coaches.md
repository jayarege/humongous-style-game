---
id: health_coaches
title: Health Coaches
source: Kellogg 2020, page 94
type: Operations and Cost
industries: [healthcare, finserv]
difficulty: Medium
led_by: interviewer
---

# Health Coaches

## Prompt

Our client is a large national health insurer with 5 million members. It is thinking about a disease management
program: hire and train Health Coaches who each look after a group of patients, with reminders to take medicine, light
medical advice, and diet and exercise tips. Studies show that one contact a month cuts a patient's health spending by
5% on average. Should the client launch the program, and if so, how?

## Clarifying answers

Give these only if the candidate asks.

- **Industry:** every insurer is under pressure to find new ways to control spending.
- **Competition:** assume the client is first to market.
- **Past efforts:** fully automated programs saved very little.
- **Coaches:** work remotely by phone and email, usually nurses who want to work from home.
- **Capacity:** patients are hard to reach, so a coach can reach 8 members a day, 25 days a month.
- **Costs:** each coach costs $60K salary plus 20% for training, benefits and equipment. No other program costs.

## Framework

Pick 3:

- [x] Which members would save the most? (segment, disease type, cost per member)
- [x] What does the program cost? (coach pay and overhead, patients per coach)
- [x] Do savings beat costs, and what are the risks? (5% assumption, liability, rival response)
- [ ] How can the insurer raise premiums? *The question is whether the program pays for itself.*
- [ ] Should the insurer buy a hospital chain? *A different strategy that ignores the program in question.*
- [ ] Should coaching be fully automated? *Automated programs already failed to save much.*

## Key facts

- A coach costs $60K × 1.2 = $72K a year and can carry 8 × 25 = 200 patients, each contacted once a month.
- The 65+ segment is the sickest, and lifestyle diseases (driven by behavior, so they respond to coaching) are its
  biggest group: 20% × 40% × 5M = 400,000 members.
- A 65+ lifestyle patient costs $1,200 a month. Individual lifestyle costs $600 and Group lifestyle $400.

## Exhibit 1: Members by disease type (% of each segment)

```chart
{
  "kind": "table",
  "categories": ["Individual (15% of members)", "Group (65%)", "65+ (20%)"],
  "series": [
    { "name": "Healthy", "values": [25, 50, 15] },
    { "name": "Lifestyle", "values": [35, 20, 40] },
    { "name": "Hereditary", "values": [25, 15, 15] },
    { "name": "Degenerative", "values": [5, 5, 15] },
    { "name": "Other", "values": [10, 10, 15] }
  ],
  "unit": { "suffix": "%" },
  "note": "Group plans come through employers. Individual plans are everyone else under 65."
}
```

**Ask:** Where should the program start?

- [x] Lifestyle diseases in the 65+ segment: the sickest members, the largest disease group, and a condition driven
  by behavior that coaching can change.
- [ ] The Group segment, because it is the biggest share of members.
- [ ] Hereditary diseases, since they can't be prevented and need the most support.

**Why:** Savings are 5% of spending, so start where spending per member is highest and coaching can change behavior.
Group is large, but half its members are healthy.

## Exhibit 2: Average cost per member per month

```chart
{
  "kind": "table",
  "categories": ["Lifestyle", "Hereditary", "Degenerative"],
  "series": [
    { "name": "Individual", "values": [600, 150, 150] },
    { "name": "Group", "values": [400, 100, 100] },
    { "name": "65+", "values": [1200, 300, 300] }
  ],
  "unit": { "prefix": "$" }
}
```

## Math

**Ask:** If the client coaches all 400,000 members in the 65+ lifestyle group, what is the yearly net profit?

- [ ] $72M
- [x] $144M
- [ ] $288M
- [ ] $576M

**Work:** Savings per coach: $1,200 × 12 × 5% × 200 patients = $144K. Less the $72K cost = $72K net per coach. Coaches
needed: 400,000 ÷ 200 = 2,000. 2,000 × $72K = $144M a year, a 2x return on each coach. Individual lifestyle members
save only $72K per coach (break even), and Group members save $48K (a loss).

## Brainstorm

**Ask:** 650,000 Group members with lifestyle diseases are left out. How could coaching them pay off?

- **Cheaper program:** coach at the workplace, contact every other month, automate some messages, train coaches better.
- **New revenue:** employers might pay to enroll staff, or the state might fund it.
- **Pick patients:** target members likely to save well above 5%.

## Recommendation

- [x] Launch, starting with lifestyle diseases in the 65+ segment. It nets about $144M a year, twice the cost of each
  coach. Run a pilot first to test the 5% savings and 200 patient capacity, then roll out across the segment and
  weigh adding Individual members at break even.
- [ ] Launch for all 5 million members at once, since everyone benefits from coaching.
- [ ] Don't launch. Past automated programs barely saved anything, so this one won't either.

**Why:** Coaching only pays where spending is high. Group members lose money at $400 a month. The failed programs were
automated, while this one uses people.

**Risks:** the 5% savings may not hold, coaches may reach fewer patients, and giving medical advice brings liability.

**Next steps:** design the pilot, set up tracking of savings per patient, and later look at selling coaching to other
insurers.
