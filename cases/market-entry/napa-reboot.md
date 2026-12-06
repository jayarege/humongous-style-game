---
id: napa_reboot
title: Napa Reboot
source: Berkeley Haas 2025-26, page 103
type: Market Entry
industries: [restaurant, nonprofit]
difficulty: Medium
led_by: interviewer
---

# Napa Reboot

## Prompt

The Napa Valley tourism bureau wants to grow tourism revenue without crowding the valley or cheapening its luxury
brand. Napa draws 3.5M visitors a year and $2.8B in revenue, but growth has stalled, and rival wine regions are
catching up. The bureau is weighing tasting rooms in busy nearby cities, which would showcase local wineries without
adding strain on the valley itself. Should it do this, and where?

## Clarifying answers

Give these only if the candidate asks.

- **Rivals:** newer wine regions sell experiences: cooking classes, vineyard yoga, bike tours.
- **Wineries:** wary of going commercial, given Napa's luxury heritage and land-use rules.
- **Brand rule:** anything new must feature local wineries and feel premium and story-driven.

## Framework

Pick 3:

- [x] Which tasting room model fits Napa's brand and earns lasting revenue? (wine, events, food, subscriptions)
- [x] Which city neighborhood is best? (foot traffic, customer fit, competition, rent)
- [x] Does it make money, and what are the risks? (revenue per visitor, rent, cannibalizing valley visits, permits)
- [ ] How do we bring more tour buses into the valley? *The goal is growth without crowding the valley.*
- [ ] Should Napa cut wine prices to compete with newer regions? *That would dilute the premium brand.*
- [ ] Should wineries switch to cheaper grape varieties? *Not a tourism question.*

## Key facts

- The urban tasting room model earns 45% from wine, 30% from events, 10% from food and 15% from subscriptions.
- In that model, a visitor spends $45 on wine, $35 on events, $25 on food and $12 on subscriptions, weighted by that
  mix, or about $35.05 per visitor.
- Three San Francisco neighborhoods are on the list: the Mission, SoMa and the Marina.
- Each fifth of foot traffic is 5,000 visitors a month, each fifth of customer fit is a 3% conversion rate, and each
  fifth of rent is $5,000 a month. Other costs are about the same everywhere.

## Exhibit 1: Revenue mix of three urban wine models

```chart
{
  "kind": "bar",
  "categories": ["Traditional wine bars", "Urban tasting rooms", "Hybrid wine lounges"],
  "series": [
    { "name": "Wine sales", "values": [60, 45, 40] },
    { "name": "Events", "values": [10, 30, 25] },
    { "name": "Food and other", "values": [25, 10, 20] },
    { "name": "Subscriptions", "values": [5, 15, 15] }
  ],
  "unit": { "suffix": "%" }
}
```

**Ask:** Which model best fits Napa's goals?

- [x] Urban tasting rooms: 45% of revenue comes from events and subscriptions, which build loyalty and repeat visits.
- [ ] Traditional wine bars: they sell the most wine, which is what Napa makes.
- [ ] Hybrid wine lounges: they offer the most balanced mix, with a big food business.

**Why:** Napa needs story-driven experiences and recurring revenue. Wine bars copy what the valley already does, and
lounges lean on food, which pulls away from a wine-first luxury brand.

## Exhibit 2: Neighborhood scores (out of 5)

```chart
{
  "kind": "table",
  "categories": ["Foot traffic", "Customer fit", "Competition", "Rent"],
  "series": [
    { "name": "Mission", "values": [3, 4, 4, 2] },
    { "name": "SoMa", "values": [4, 3, 3, 3] },
    { "name": "Marina", "values": [2, 5, 2, 4] }
  ],
  "note": "Higher is better for foot traffic and fit, worse for competition and rent."
}
```

## Math

**Ask:** The Mission scores 3 of 5 on foot traffic, 4 of 5 on fit and 2 of 5 on rent. Using about $35 per customer,
what is its monthly profit?

- [ ] About $33k
- [ ] About $48k
- [x] About $53k
- [ ] About $63k

**Work:** Visitors = 3 × 5,000 = 15,000. Conversion = 4 × 3% = 12%, so 1,800 customers. Revenue = 1,800 × $35.05 ≈
$63.1k. Rent = 2 × $5,000 = $10k. Profit ≈ $53.1k. SoMa: 20,000 × 9% = 1,800 customers, $63.1k − $15k ≈ $48.1k.
Marina: 10,000 × 15% = 1,500 customers, $52.6k − $20k ≈ $32.6k.

## Brainstorm

**Ask:** What could go wrong with city tasting rooms?

- **Strategic:** rival regions copy it, city visitors skip the trip to Napa, the brand feels less exclusive.
- **Operational:** liquor licenses and city permits, staffing, getting wineries to take part.
- **Financial:** rent rises, slow early traffic, scaling past one site.

## Recommendation

- [x] Pilot one urban tasting room in the Mission. It earns the most (about $53k a month) thanks to solid traffic,
  good customer fit and low rent, and the tasting room model's events and subscriptions match Napa's premium,
  story-driven brand. Plan for the strong local competition.
- [ ] Open in the Marina. Its customers fit Napa's luxury image best.
- [ ] Open a traditional wine bar in SoMa, the busiest neighborhood, to sell as much wine as possible.

**Why:** The Mission tops SoMa by about $5k a month and the Marina by about $20k, because rent eats the Marina's
premium crowd. The wine bar model adds little that Napa doesn't already offer.

**Risks:** heavy competition in the Mission, running a site in the city, and diluting the brand.

**Next steps:** design the Mission pilot with local wineries, plan a response to rival tasting rooms, and track
whether city guests go on to visit the valley.
