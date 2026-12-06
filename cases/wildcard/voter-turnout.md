---
id: voter_turnout
title: Voter Turnout
source: Wharton 2025, page 267
type: Unconventional and Wildcard
industries: [nonprofit]
difficulty: Hard
led_by: interviewee
---

# Voter Turnout

## Prompt

Philadelphia has seen voter turnout fall over the last few election cycles. The next presidential election is about a
year away. The city commissioners' office, which runs elections, wants recommendations to get as many residents as
possible to vote.

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** no set target. Just maximize turnout.
- **Budget:** the office is funded as a slice of the city budget. For ethical reasons, it won't raise extra money.
- **Role:** the office runs voter registration, sets up polling places and counts votes.
- **Who can vote:** US citizens 18 or older. About 1.6M people live in the city, 90% of them citizens. Assume 80% are
  adults.
- **How people vote:** in person or by mail.

## Framework

Pick 3:

- [x] Access: how easy is it to vote? (number and spread of voting centers, hours, transport, mail ballots)
- [x] Awareness: do people know when, where and how to vote? (education, outreach, reminders)
- [x] Motivation: why do people bother? (sense of impact, community events, recognition)
- [ ] How do we raise more money for the office? *Off the table: no extra funds will be raised.*
- [ ] Should the city change who is allowed to vote? *Eligibility is set by law, not by this office.*
- [ ] Which candidates should the city promote? *The office must stay neutral.*

## Key facts

- About 1.15M residents are eligible (1.6M × 90% × 80%), and about 1.04M were registered in 2020, so roughly 90% are
  already registered. Registration drives won't move turnout much.
- Most people vote in person. The 2020 election saw a jump in mail voting, likely because of the pandemic.
- The city has 10 districts of about equal population.

## Exhibit 1: Turnout and voting centers by district, November 2020

```chart
{
  "kind": "table",
  "categories": ["Turnout", "Voting centers", "Spent on centers ($M)"],
  "series": [
    { "name": "District 1", "values": ["71-75%", 150, 3] },
    { "name": "District 2", "values": ["76-80%", 200, 5] },
    { "name": "District 3", "values": ["71-75%", 200, 4] },
    { "name": "District 4", "values": ["76-80%", 150, 3] },
    { "name": "District 5", "values": ["71-75%", 240, 4.8] },
    { "name": "District 6", "values": ["61-65%", 100, 2] },
    { "name": "District 7", "values": ["61-65%", 120, 2.4] },
    { "name": "District 8", "values": ["71-75%", 160, 3.2] },
    { "name": "District 9", "values": ["76-80%", 200, 5] },
    { "name": "District 10", "values": ["71-75%", 200, 4] }
  ],
  "note": "Turnout ranges are read from a shaded map in the casebook."
}
```

**Ask:** What stands out?

- [x] Districts 6 and 7 have the lowest turnout and the fewest voting centers, while districts 2 and 9 spend $25K per
  center against $20K everywhere else.
- [ ] District 5 has the most centers, so the answer is to copy District 5 everywhere.
- [ ] Turnout is about the same everywhere, so voting centers don't matter.

**Why:** The two weakest districts have the least access. Bringing districts 2 and 9 down to $20K a center frees money
to add centers where turnout lags, with no new funding. Centers aren't the only driver, though: District 5 has the most
but isn't in the top turnout band.

## Exhibit 2: Presidential elections, registered voters

```chart
{
  "kind": "table",
  "categories": ["Nov 2008", "Nov 2012", "Nov 2016", "Nov 2020"],
  "series": [
    { "name": "Registered voters", "values": ["1,129,308", "1,053,565", "1,072,129", "1,037,671"] }
  ],
  "note": "A stacked bar in the casebook splits each year into voted in person, voted by mail and didn't vote. In-person voting is the largest share each year but shrinks over time, and mail voting jumps in 2020."
}
```

## Math

**Ask:** If districts 2 and 9 cut their cost per voting center to $20K like the other districts, how many new $20K
centers could the savings fund?

- [ ] 50
- [x] 100
- [ ] 200
- [ ] 250

**Work:** Districts 2 and 9: $5M ÷ 200 = $25K per center, $5K above the rest. Savings: $5K × 400 centers = $2M.
New centers: $2M ÷ $20K = 100, which could go to districts 6 and 7.

## Brainstorm

**Ask:** What should the office consider when opening new voting centers?

- **Turnout:** locations and hours that suit people who haven't been voting, easier and more secure voting technology,
  and outreach so voters know the new center exists.
- **Logistics:** recruit and train poll workers for long days, order and secure voting booths, and find buildings with
  enough room for booths and check-in.

## Recommendation

- [x] Add about 100 voting centers in districts 6 and 7, paid for by bringing districts 2 and 9 down to $20K per center.
  Most people vote in person, and the lowest-turnout districts have the fewest centers.
- [ ] Run a voter registration drive across the city.
- [ ] Focus on mail-in ballots, since mail voting grew fastest in 2020.

**Why:** About 90% of eligible residents are already registered, so registration has little upside. Mail voting spiked
in 2020 largely because of the pandemic, while in-person voting is still the main way people vote. Moving money to
where access is weakest fits the fixed budget.

**Risks:** the shift may bring extra costs, and new centers alone may not fix low turnout.

**Next steps:** look at awareness and motivation efforts too, and pick sites in districts 6 and 7 that reach people who
haven't been voting.
