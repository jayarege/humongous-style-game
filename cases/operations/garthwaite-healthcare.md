---
id: garthwaite_healthcare
title: Garthwaite Healthcare
source: Kellogg 2020, page 86
type: Operations and Cost
industries: [healthcare, finserv]
difficulty: Medium
led_by: interviewer
---

# Garthwaite Healthcare

## Prompt

Garthwaite Healthcare Co. (GHC) is a Midwest health insurer. Members pay a fixed monthly premium, and GHC pays for the
care they need: doctor visits, prescriptions and hospital stays. Its finances and competitive position have been
slipping for a few years. The CEO wants to know why, and how to fix it.

## Clarifying answers

Give all of these, even if the candidate doesn't ask.

- **Ownership:** GHC is a mutual insurer. Profits go back to members as lower premiums the next year, so it aims to
  keep costs low, while still earning a 5% margin.
- **Pricing:** premiums reflect each member's risk and cost to serve.
- **Competition:** GHC's share is steady. A large national insurer holds 30% of the market.
- **Costs:** over the past 5 years, national medical costs rose 10%. GHC's rose 12%, the national insurer's 10%.

## Framework

Pick 3:

- [x] Why are medical claims costs rising faster than the market? (claims per member, share of members claiming,
  cost per claim)
- [x] Which administrative costs are out of line? (sales commissions, underwriting, finance, HR)
- [x] How do our costs compare with rivals, and where are the biggest gaps?
- [ ] How can GHC raise premiums to grow profit? *A mutual insurer aims for low cost, not maximum profit.*
- [ ] How can GHC win back market share? *Share is steady. Costs are the problem.*
- [ ] Should GHC expand into other states? *Growth doesn't fix a cost base that is already too high.*

## Key facts

- Medical claims are the biggest cost. Possible causes: sicker or older members, low deductibles that invite more
  claims, or paying more per procedure than rivals.
- Admin costs are also high, mostly from the cost of selling. Independent agents sell GHC's policies, each supported by
  a General Agency.
- Commission is 10% of premium, about $25 per member per month, across 500,000 members.
- GHC plans to pay agents a flat fee and pay General Agencies separately, with $20 per member per month in total. The
  General Agencies handle training, application processing and performance management. Done in house, these would
  cost $6M, $9M and $15M a year.

## Exhibit 1: Medical cost increase over 5 years

```chart
{
  "kind": "bar",
  "categories": ["National average", "Large national rival", "GHC"],
  "series": [{ "name": "Cost increase", "values": [10, 10, 12] }],
  "unit": { "suffix": "%" }
}
```

**Ask:** What does this tell you?

- [x] GHC's costs rose faster than both the market and its big rival, so the problem is GHC's own cost to serve, not
  industry inflation.
- [ ] Medical inflation is the whole story, since everyone's costs went up.
- [ ] GHC must be losing share to the national rival.

**Why:** If GHC matched the market, its costs would have risen 10%. The extra 2 points is GHC-specific. Share is
steady, so this is a cost problem.

## Math

**Ask:** The new deal pays $20 per member per month in total. What is the most GHC should give the General Agencies,
per member per month, for their support work?

- [ ] $2.50
- [x] $5
- [ ] $10
- [ ] $15

**Work:** In-house cost of their three tasks: $6M + $9M + $15M = $30M a year. Per member per month: $30M ÷ (500,000 ×
12) = $5. Agents get the other $15. Today's commission is $25 × 500,000 × 12 = $150M a year, so the $20 cap saves
about $30M. (The casebook calls the 500,000 "agents" in one place and "members" in another. The math only works per
member.)

## Brainstorm

**Ask:** How could GHC cut its cost of sales, and what could go wrong?

- **Lower the commission rate:** agents may steer business to insurers that pay more.
- **Cap commission per year:** agents lose the incentive to keep selling.
- **Flat fee per member, rising with inflation:** cuts cost but keeps the reward for each new member.

## Recommendation

- [x] Attack both cost buckets. Market to younger, healthier members and raise deductibles to bring down claims,
  benchmark what rivals pay per procedure, and move to a flat $20 per member per month commission ($15 to agents, up
  to $5 to General Agencies). That saves about $30M a year and keeps agents motivated.
- [ ] Cut the commission rate from 10% to 5%. It halves the $150M bill right away.
- [ ] Bring all General Agency work in house to remove the middleman entirely.

**Why:** A blunt rate cut risks agents moving business to rivals. Bringing the work in house costs $30M a year anyway,
the same as the $5 fee, with more risk. The flat fee lowers cost and keeps agents selling, while the medical cost
fixes go after the biggest bucket.

**Risks:** agents or General Agencies may push back, and younger members may be hard to attract.

**Next steps:** run the benchmarking study, test the new commission with key agencies, and plan a wellness program.
