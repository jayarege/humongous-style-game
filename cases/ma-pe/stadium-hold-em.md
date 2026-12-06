---
id: stadium_hold_em
title: Stadium Hold 'Em
source: Berkeley Haas 2025-26, page 152
type: M&A and Private Equity
industries: [pe, media]
difficulty: Hard
led_by: interviewer
---

# Stadium Hold 'Em

## Prompt

The Bay Area's pro football team plays in a stadium in Santa Clara, 44 miles from San Francisco. Attendance is falling
because of the distance, poor transit and an uncomfortable game day. BayFront Capital, a private equity firm, is
weighing a $1B privately funded stadium in San Francisco to improve the fan experience. Would a new stadium lift fan
engagement and revenue enough to be a good investment, and how would BayFront exit?

## Clarifying answers

Give these only if the candidate asks.

- **Current stadium:** opened in 2014 for $1.2B, 44 miles from San Francisco.
- **Fans:** a recent survey says attendance drops sharply the farther a stadium is from the city center.
- **Goal:** a 20%+ IRR over 5 years, with better fan engagement, new revenue and a clear, profitable exit.

## Framework

Pick 3:

- [x] What do fans want, and how much more would they spend? (location, transit, comfort, food, engagement)
- [x] What would the stadium earn, and is it worth $1B? (tickets, concessions, sponsors, operating costs, DCF)
- [x] Who has to agree, and what could go wrong? (league approval, city and taxes, construction, exit options)
- [ ] Should the team trade for star players to sell more tickets? *A team decision, not BayFront's investment.*
- [ ] How do we cut ticket prices to fill the current stadium? *Doesn't answer whether to build a new one.*
- [ ] Should BayFront buy a baseball team instead? *A different deal.*

## Key facts

- Today the stadium earns $120M (tickets $48M, concessions $12M, merchandise $6M, parking $4M, sponsors $50M) and
  costs $40M to run.
- Planned upgrades: premium seats add 25% to tickets, better food lifts concessions by a third, app features add $2M of
  merchandise, paid parking and rideshare zones add $2M, and new sponsor deals add 20%.
- BayFront expects EBITDA to grow about 5% a year for five years, then level off.
- Simplified, if EBITDA settles near $125M a year and is valued at a 20% return, the stadium is worth about $625M.

## Exhibit 1: What drives game-day attendance (fan survey)

```chart
{
  "kind": "bar",
  "categories": ["Location and access", "Comfort and amenities", "Food and drink", "Fan engagement", "Tickets and promotions"],
  "series": [{ "name": "Fans citing it as a key factor", "values": [80, 65, 55, 50, 45] }],
  "unit": { "suffix": "%" }
}
```

**Ask:** What stands out?

- [x] Location and access matters most (80%), which is exactly what a downtown San Francisco stadium would fix.
- [ ] Promotions matter most, so cheaper tickets would fix attendance.
- [ ] All factors are about equal, so location isn't the key issue.

**Why:** The top complaint is the 44-mile trip and poor transit. Comfort is second. A new downtown stadium answers both,
which supports the strategic case, but it still has to pay off.

## Exhibit 2: Stadium revenue and costs, 2025 ($M)

```chart
{
  "kind": "table",
  "categories": ["Today ($M)", "Planned upgrade"],
  "series": [
    { "name": "Ticket sales", "values": [48, "Premium box seats: +25%"] },
    { "name": "Concessions", "values": [12, "Better food: +33% spend per fan"] },
    { "name": "Merchandise", "values": [6, "App and AR features: +$2M"] },
    { "name": "Parking and other", "values": [4, "Paid parking and rideshare zones: +$2M"] },
    { "name": "Sponsors and naming rights", "values": [50, "Tech-enabled branding: +20%"] },
    { "name": "Total revenue", "values": [120, ""] },
    { "name": "Staff and game-day ops", "values": [20, ""] },
    { "name": "Maintenance and utilities", "values": [10, ""] },
    { "name": "Other costs", "values": [10, ""] },
    { "name": "Total costs", "values": [40, ""] }
  ]
}
```

## Math

**Ask:** If every upgrade in Exhibit 2 happens and costs stay at $40M, what is the new stadium's EBITDA?

- [ ] $80M
- [ ] $100M
- [x] $110M
- [ ] $150M

**Work:** Tickets $48M × 1.25 = $60M. Concessions $12M × 4/3 = $16M. Merchandise $8M. Parking $6M. Sponsors $50M × 1.2
= $60M. Revenue = $150M, so EBITDA = $150M − $40M = $110M, up from $80M. (The casebook says ticket sales reach $80M,
a typo: $48M + $12M = $60M, which is what its $150M total uses.)

## Brainstorm

**Ask:** How would the fan survey shape the stadium's design and revenue?

- **Location and transit:** a downtown site and transit hub raise attendance, cut no-shows and support premium prices
  and parking fees.
- **Comfort:** wider seats and weather protection mean fans stay longer and spend more.
- **Engagement:** interactive tech and local culture lift merchandise and sponsor value.
- **Families:** family zones and accessible seating bring new fans and season ticket holders.

## Recommendation

- [x] Don't invest $1B on these terms. Even with every upgrade, EBITDA of about $110M to $125M is worth only about
  $625M at a 20% return, far below $1B. Push for public funding, a lower cost, or wait for a better window.
- [ ] Invest. Fans clearly want a downtown stadium, and EBITDA jumps from $80M to $110M.
- [ ] Invest, and plan to sell after 5 years at a premium because San Francisco land always rises in value.

**Why:** Strong fan demand doesn't make the price right. The cash flows can't support $1B at a 20% hurdle, and betting
on land prices adds risk rather than removing it.

**Risks of passing:** attendance keeps falling, fans drift to other teams or entertainment, and another city or
investor could lure the team.

**Next steps:** look at cheaper upgrades to the current stadium, explore other revenue like premium memberships, and
watch fan sentiment and land prices for a better entry point.
