---
id: news_co
title: News Co.
source: Darden 2024-25, page 100
type: Unconventional and Wildcard
industries: [media]
difficulty: Medium
led_by: interviewee
---

# News Co.

## Prompt

NewsCo. is a TV network with live news and recorded entertainment shows. A recent survey shows viewers trust it less,
which stings because its whole brand is built on trusted, high-quality journalism. Find the root causes and recommend
what to do.

## Clarifying answers

Give these only if the candidate asks.

- **Survey:** a US consumer research firm compared NewsCo. with five other major networks. NewsCo. did well on most
  measures, but only 46% called it trustworthy, 4th of 6. In 2018, over 75% did, ranking it 1st.
- **Other media:** NewsCo. has a website, but management is focused only on TV.
- **Goal:** find why trust fell and how to fix it.
- **Revenue:** mostly TV ads, plus cable fees, website ads and content sold to airports and hotels.

## Framework

Pick 3:

- [x] Has our content changed? (accuracy, bias, tone, mix of news vs opinion)
- [x] Has something inside the company changed? (on-air talent, scandals, owners or managers meddling)
- [x] Has the outside world changed? (misinformation, rivals, social media, deepfakes)
- [ ] What are NewsCo.'s profit margins? *Financials don't explain why viewers stopped trusting the network.*
- [ ] Should NewsCo. launch a streaming service? *A growth idea, not a cause of falling trust.*
- [ ] How do we cut production costs? *Cost cuts don't touch the trust problem.*

## Key facts

- Total airtime hasn't changed since 2014, so any shift in show mix comes at another show's expense.
- Average daily viewers grew by over 200,000 since 2014, roughly 25% to 30%.
- In 2022, viewers rated documentaries (about 9 out of 10) and newsdesk news (about 8) as most trusted, and opinion
  shows (about 2) as least trusted. Business, food and travel shows fall in between.
- Ad revenue per viewer per day: opinion $6.00, food $5.00, newsdesk $4.50, travel $3.50, business $3.00,
  documentary $2.50.

## Exhibit 1: Share of airtime by show type (%)

```chart
{
  "kind": "line",
  "categories": ["2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022"],
  "series": [
    { "name": "News (newsdesk)", "values": [60, 60, 57, 59, 57, 54, 49, 50, 46] },
    { "name": "News (business)", "values": [14, 15, 11, 11, 12, 11, 10, 11, 10] },
    { "name": "Documentary", "values": [9, 10, 8, 9, 9, 6, 5, 4, 3] },
    { "name": "Travel", "values": [7, 5, 7, 5, 6, 10, 13, 13, 14] },
    { "name": "News (opinion)", "values": [6, 5, 12, 10, 10, 14, 20, 18, 23] },
    { "name": "Food", "values": [4, 5, 5, 6, 6, 5, 3, 4, 5] }
  ],
  "unit": { "suffix": "%" },
  "note": "Total airtime unchanged since 2014. Average daily viewers also rose over the period (shown as a line in the casebook)."
}
```

**Ask:** What stands out?

- [x] Opinion shows jumped from 6% to 23% of airtime, mostly since the 2018 survey, while newsdesk news and documentaries
  shrank. Viewers rose as opinion grew.
- [ ] Newsdesk news still fills nearly half the airtime, so the show mix can't explain the drop.
- [ ] Food shows grew the most, so they must be hurting trust.

**Why:** Opinion airtime nearly quadrupled, and the biggest jump came after 2018, when trust was still high. A good
hypothesis: opinion shows lift viewers but cost trust. Ask for data on trust by show type to test it.

## Exhibit 2: Trust, ad revenue and viewers by show type, 2022

```chart
{
  "kind": "table",
  "categories": ["Daily ad revenue per viewer", "Daily viewers (000s)", "Trust rank (1 = most)"],
  "series": [
    { "name": "News (newsdesk)", "values": ["$4.50", 509.0, 2] },
    { "name": "News (business)", "values": ["$3.00", 110.7, 3] },
    { "name": "Documentary", "values": ["$2.50", 22.1, 1] },
    { "name": "Travel", "values": ["$3.50", 166.1, 5] },
    { "name": "News (opinion)", "values": ["$6.00", 254.6, 6] },
    { "name": "Food", "values": ["$5.00", 45.3, 4] }
  ],
  "note": "The casebook plots this as a bubble chart: trust (0 to 10) against revenue per viewer, bubble size = viewers."
}
```

## Math

**Ask:** How much ad revenue do opinion shows bring in each day?

- [ ] About $0.25M
- [ ] About $1.0M
- [x] About $1.5M
- [ ] About $2.3M

**Work:** 254,600 viewers × $6.00 ≈ $1.53M a day, about 30% of the roughly $5.0M total. Newsdesk brings in 509,000 × $4.50 ≈
$2.29M (about 46%). Opinion earns the most per viewer but has the lowest trust, so NewsCo. has a money reason to keep
airing it.

## Brainstorm

**Ask:** Before we start: how does trust in news networks affect society?

- **Political:** news shapes how people vote and whether they see elections as fair, holds leaders to account, and
  shapes debate on policy.
- **Social:** misinformation and bias feed division and distrust. Accurate news helps public health and safety, raises
  awareness of social issues, and informs money decisions.

## Recommendation

- [x] Trust fell because NewsCo. sharply grew opinion shows, which viewers trust least. Cut opinion airtime back toward
  newsdesk news, find ways to raise engagement and ad revenue on newsdesk shows, and swap travel for food shows (more
  trusted and $1.50 more per viewer) to help offset lost revenue.
- [ ] Keep growing opinion shows. They earn the most per viewer and drive viewer growth, so trust is a fair price.
- [ ] Drop all opinion shows at once to restore trust as fast as possible.

**Why:** Trust is the brand, so ignoring it isn't an option, but revenue matters too. Dropping opinion overnight would
cut about 30% of daily ad revenue. Rebalance the mix and use food shows to cushion the loss.

**Risks:** fewer opinion shows may cut viewers and ad revenue.

**Next steps:** run focus groups to find ways to make newsdesk shows more engaging, then test schedule changes.
