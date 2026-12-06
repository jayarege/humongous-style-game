---
id: iron_peak_rails
title: Iron Peak Rails
source: Wharton 2025, page 205
type: Profitability
industries: [airline]
difficulty: Medium
led_by: interviewer
---

# Iron Peak Rails

## Prompt

Iron Peak Rails runs passenger and cargo trains in a large, developing Latin American country. It grew fast by linking
cities and towns across the country, but over the last 10 years its fortunes have turned. The CEO wants to know what
is driving the revenue decline and how to reverse it.

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** find the cause of the revenue decline and a way back.
- **Where it hurts:** mostly passenger travel.
- **Market:** people have become more mobile, and transportation as a whole has developed, yet demand for rail has
  fallen.

## Framework

Pick 3:

- [x] How has travel demand shifted? (air, buses, cars, ridesharing, remote work, travel abroad)
- [x] What has changed in our ticket mix? (by class, by trip length, by destination)
- [x] What about price and extra spending? (fares, discounts, food, WiFi and other onboard sales)
- [ ] Should Iron Peak cut cargo service? *The decline is in passengers, not cargo.*
- [ ] Should Iron Peak buy new locomotives? *Spending more on the fleet doesn't explain why riders left.*
- [ ] How do we cut track maintenance costs? *The question is revenue, not cost.*

## Key facts

- Over the past decade, total ticket sales fell 25%, even as the travel market grew.
- Long-distance trips fell from 20% to 10% of tickets. Air travel saves the most time on long routes.
- Premium sleeper and deluxe tickets fell from 20% to 10% of tickets.
- With more travel abroad, old domestic vacation spots have lost appeal.

## Exhibit 1: Tickets by trip length (% of tickets)

```chart
{
  "kind": "bar",
  "categories": ["2008", "2018"],
  "series": [
    { "name": "Short", "values": [45, 30] },
    { "name": "Medium", "values": [35, 60] },
    { "name": "Long", "values": [20, 10] }
  ],
  "unit": { "suffix": "%" }
}
```

**Ask:** What stands out?

- [x] Long trips halved as a share of tickets, the routes where planes save the most time. Medium trips now dominate.
- [ ] Short trips are the growth story, since they're still a big share.
- [ ] The mix barely changed, so the decline must be about price.

**Why:** Rail is losing on the long routes, where flying is much faster, and keeps its edge on medium trips. That points
to air travel as the main rival, and to focusing on routes where rail still wins.

## Exhibit 2: Tickets by car class (% of tickets)

```chart
{
  "kind": "table",
  "categories": ["2008", "2018"],
  "series": [
    { "name": "Economy", "values": ["45%", "30%"] },
    { "name": "Compartment", "values": ["35%", "60%"] },
    { "name": "Sleeper or deluxe", "values": ["20%", "10%"] }
  ],
  "note": "As labeled on the casebook chart. The casebook's answer key reads the 60% bar as economy instead."
}
```

## Math

**Ask:** Total tickets fell 25% over the decade, and long trips went from 20% to 10% of tickets. By how much did the
number of long-distance tickets fall?

- [ ] 10%
- [ ] 50%
- [x] About 62.5%
- [ ] 75%

**Work:** Start with 100 tickets: 20 were long. Now there are 75 tickets, and 10% are long: 7.5. (20 − 7.5) ÷ 20 =
62.5%. Short trips also fell by half (45 to 22.5), while medium trips grew (35 to 45).

## Brainstorm

**Ask:** What short- and long-term moves could win riders and revenue back?

- **Pricing:** bundles (ticket plus meal, discount on five round trips) and dynamic fares by demand.
- **Network:** rework routes and schedules, and add international routes if possible.
- **Product:** special cars for families, pets or riders with disabilities, plus WiFi, streaming and taxi or hotel
  booking.
- **Marketing:** promote comfort, space, easy boarding and scenic views over flying.
- **Digital and loyalty:** a booking website and app, and a loyalty program for frequent riders.

## Recommendation

- [x] Accept that air travel has taken the long routes and compete where rail wins. Rework routes and schedules around
  medium trips, use dynamic pricing and bundles, add services and special cars, and build an app and a loyalty program
  to bring riders back more often.
- [ ] Cut fares on long-distance routes to win travelers back from airlines.
- [ ] Add more long-distance trains so there are more departures to choose from.

**Why:** Long trips fell by more than half because flying saves so much time there, and cheaper fares can't close a
time gap. More long trains only add empty seats. The ticket data shows medium trips holding up, so play to that
strength and make each trip worth more.

**Risks:** new services and an app cost money before they pay off, and travel abroad may keep pulling leisure riders.

**Next steps:** rank routes by profit and demand, test dynamic pricing on a few routes, and survey riders on which
services they'd pay for.
