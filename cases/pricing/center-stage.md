---
id: center_stage
title: Center Stage
source: NYU Stern 2025-26, page 218
type: Pricing
industries: [media]
difficulty: Medium
led_by: interviewer
---

# Center Stage

## Prompt

A team of theater producers has a major Broadway theater on hold for 10 weeks next summer. Theater is costly, so they
want the best show for that slot. They've narrowed it to three: a revival of a famous family musical based on an
animated film, a Pulitzer-winning drama adapted from a classic American novel, and a brand-new one-man show starring a
famous comedian. They must decide within two weeks to start rehearsals on time. Which show should they put on, and
how should they price tickets to get the best profit margin?

## Clarifying answers

Give these only if the candidate asks.

- **Competition:** 41 active Broadway theaters: 22 with musicals, 18 with plays, 1 with a one-person show.
- **Growth:** seats are fixed, so growth comes from price. Tickets rose 10% over the past year, and $150 is typical.
- **Goal:** the highest profit margin, ideally 20% or more.
- **Team:** very experienced with all three kinds of show, though never these specific titles.
- **Costs:** $1,000 theater upkeep per show, 8 shows a week. They can also sell concessions and merchandise.
- **Theater:** 500 seats per performance.

## Framework

Pick 3:

- [x] What does each show cost and earn per performance? (talent, unions, rights, marketing, tickets, merchandise)
- [x] How do audiences value each show, and what price fills the house best? (demand, comparable shows, discounts)
- [x] What are the risks of a 10-week run? (competing revivals, forecasts that miss, a new show with no track record)
- [ ] Should they buy the theater outright? *They only need it for 10 weeks.*
- [ ] How can they cut the number of performances? *Fewer shows means less revenue, not a higher margin.*
- [ ] How big is the global film market? *A different industry and no help choosing a stage show.*

## Key facts

- The producers pick the musical. A survey shows how many seats sell at each full price.
- Any unsold seats are sold at the box office for $50, starting 2 hours before the show.
- At $150 and $200 the ticket revenue ties at $55,000 per show. The producers want more people willing to pay $200,
  raising it from 40% to 50% through marketing, while keeping a 25% margin. Non-ticket revenue is $5,000 per show.

## Exhibit 1: Projected costs and revenue per performance

```chart
{
  "kind": "bar",
  "categories": ["Family musical", "Pulitzer drama", "One-man comedy show"],
  "series": [
    { "name": "Projected costs", "values": [45000, 24000, 30000] },
    { "name": "Projected revenue (tickets plus extras)", "values": [60000, 30000, 35000] }
  ],
  "unit": { "prefix": "$" }
}
```

**Ask:** Which show has the best profit margin per performance?

- [x] The family musical, at 25%.
- [ ] The drama, because it is the cheapest to run.
- [ ] The one-man show, because it has the lowest costs relative to the musical.

**Why:** Margin is (revenue − costs) ÷ revenue: musical $15K ÷ $60K = 25%, drama $6K ÷ $30K = 20%, one-man show $5K ÷
$35K ≈ 14%. Lowest cost isn't highest margin.

## Exhibit 2: Share of seats sold at full price

```chart
{
  "kind": "table",
  "categories": ["Seats sold at full price"],
  "series": [
    { "name": "$100", "values": ["80%"] },
    { "name": "$150", "values": ["60%"] },
    { "name": "$200", "values": ["40%"] }
  ]
}
```

## Math

**Ask:** If marketing lifts the share paying $200 from 40% to 50%, how much more can the producers spend per
performance and still keep a 25% margin?

- [ ] $5,000
- [x] $5,625
- [ ] $7,500
- [ ] $16,875

**Work:** New ticket revenue: 250 × $200 + 250 × $50 = $62,500, plus $5,000 of extras = $67,500. A 25% margin allows
costs of 75% × $67,500 = $50,625. Today's costs are $45,000, so up to $5,625 more per show for marketing.

## Brainstorm

**Ask:** How could the producers spend that money to get more people to pay $200?

- **The show:** celebrity guest appearances, refreshed big dance numbers, a few modern surprises, an awards push.
- **Media:** morning TV spots, behind-the-scenes videos on social media, tourist groups and hotel partnerships, a
  critics' night.
- **Perks:** limited-edition merchandise and backstage tour raffles for $200 buyers.

## Recommendation

- [x] Put on the family musical, price full tickets at $200, and spend up to $5,625 a show on marketing to lift the
  share paying full price to 50%. That keeps the margin at 25% while revenue grows.
- [ ] Put on the one-man show. A brand-new show with a star creates buzz and has lower costs than the musical.
- [ ] Price at $150. It ties $200 on revenue and more people pay full price, so it's the safer choice.

**Why:** The musical has the highest margin. At $150 and $200 revenue ties, but $200 has room to grow: each extra
point of willingness to pay brings more money, and the marketing spend still holds a 25% margin.

**Risks:** these are projections, a rival revival or another pandemic could hurt sales, and the marketing may not lift
willingness to pay.

**Next steps:** cast the show, secure the rights, start marketing, and consider extending past 10 weeks if it sells
well.
