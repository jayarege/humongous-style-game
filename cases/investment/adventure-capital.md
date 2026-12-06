---
id: adventure_capital
title: Adventure Capital
source: NYU Stern 2025-26, page 126
type: Investment and Opportunity
industries: [nonprofit, media]
difficulty: Medium
led_by: interviewer
---

# Adventure Capital

## Prompt

Our client is an archaeologist and adventurer who recovers rare artifacts. He has heard that a very valuable crown,
about 6,000 years old, may be buried at the Siwa Oasis in northwestern Egypt. Should he launch an expedition to dig
it up?

## Clarifying answers

Give these only if the candidate asks.

- **Funding:** he pays for the dig himself. He can line up a buyer before he leaves, with the deal closing only if
  he finds the crown.
- **The lead:** a colleague has a map and is willing to sell it to him.
- **Base:** he lives in Indiana.
- **Timeline:** the dig takes about 12 months.
- **Hurdle:** he only goes if the expected return on investment is at least 85%.
- **Odds:** he thinks he has a 20% chance of finding the crown.
- **Equipment:** he owns some gear but must buy more.

## Framework

Pick 3:

- [x] What will the expedition cost? (one-time costs, monthly costs, his lost teaching salary)
- [x] What is the crown worth, and to whom? (one-time sale vs a share of future income, buyer demand)
- [x] What are the risks? (20% chance of success, rivals finding it first, danger, self-funding)
- [ ] How big is the global archaeology market? *Market size doesn't tell you if this one dig pays off.*
- [ ] Should he open his own museum? *A different business. The question is one go or no-go decision.*
- [ ] How can the museum sell more tickets? *That's the buyer's problem, not the client's.*

## Key facts

- Costs: labor for 5 workers, map and equipment, round-trip travel for 6 people, legal fees, food and lodging for
  the group, and the teaching salary he gives up.
- Buyer 1, a private collector, offers a one-time $4M.
- Buyer 2, a major history museum, offers 10% of ticket sales for the crown's exhibit. It gets 900,000 visitors a
  year, half buy an exhibit ticket at $10, and that income grows 5% a year. Use a 15% discount rate.
- So the museum's offer is worth about $4.5M today, more than the collector's $4M.

## Exhibit 1: Expedition costs

```chart
{
  "kind": "table",
  "categories": ["Amount"],
  "series": [
    { "name": "Labor (5 workers)", "values": ["$4,000 per worker per month"] },
    { "name": "Map and equipment", "values": ["$12,000 total"] },
    { "name": "Travel", "values": ["$1,500 per person, one way"] },
    { "name": "Legal (permits, visas, vaccines)", "values": ["$10,000 total"] },
    { "name": "Food and lodging (whole group)", "values": ["$10,000 per month"] },
    { "name": "Lost teaching salary", "values": ["$100,000 per year"] }
  ],
  "note": "Six people travel: the 5 workers plus the client. The dig lasts 12 months."
}
```

**Ask:** What drives most of the cost?

- [x] The monthly costs. Labor and food and lodging add up to $360K over the year, far more than the one-time costs
  ($40K) or the lost salary ($100K).
- [ ] The map and equipment, since they have to be paid up front.
- [ ] Travel, since six people fly both ways.

**Why:** Labor is $4K × 5 × 12 = $240K and food and lodging is $10K × 12 = $120K. A longer dig is the biggest cost
risk, so the 12-month estimate matters.

## Math

**Ask:** The expedition costs $500K in all. With a 20% chance of recovering the crown and selling it for the
museum's $4.5M, what is the expected return on investment?

- [ ] About 20%
- [x] About 80%
- [ ] About 85%
- [ ] About 800%

**Work:** Total cost: one-time $12K + $10K + (6 × $1,500 × 2) = $40K, monthly ($4K × 5 × 12) + ($10K × 12) = $360K,
lost salary $100K, so $500K. Museum deal: 900,000 × 50% × $10 = $4.5M of exhibit sales, × 10% = $450K a year, worth
$450K ÷ (15% − 5%) = $4.5M today. Expected value: 20% × $4.5M = $900K. Return: ($900K − $500K) ÷ $500K = 80%, just
under his 85% hurdle.

## Brainstorm

**Ask:** What could push the decision toward going, even below the hurdle?

- **More treasure:** other artifacts at the site could add revenue.
- **Fame:** a find could bring book deals, film rights, talks and future contracts.
- **Personal:** he may value the adventure itself.

**Follow-up:** what argues against going?

- **Odds:** an 80% chance of losing $500K of his own money.
- **Estimates:** the museum's visitor and growth numbers could be wrong.
- **Danger:** the trip is risky, and a rival could get there first.

## Recommendation

- [x] Don't go on the current numbers. The expected return is 80%, below his 85% bar, and he would fund the
  $500K himself with only a 20% chance of success. Revisit if he can cut costs (a shorter dig, fewer workers) or find
  extra upside, and sell the deal to the museum, not the collector, if he does go.
- [ ] Go. The expected value of $900K is far above his $100K teaching salary.
- [ ] Go, and sell to the private collector, since $4M cash up front beats a stream of ticket sales.

**Why:** Comparing $900K to the salary alone ignores the other $400K of costs. Against the full $500K cost the
return falls short of his own rule, though only just. The museum's offer is worth more ($4.5M vs $4M) once you value
the growing ticket income.

**Risks:** the 20% odds are a guess, ticket income could fall short, and he carries all the downside himself.

**Next steps:** look for ways to trim the 12-month timeline, test the museum's attendance numbers against similar
exhibits, and consider selling the map for a profit or picking a safer dig.
