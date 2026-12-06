---
id: race_to_the_bottom
title: Race to the Bottom
source: Wharton 2025, page 157
type: Profitability
industries: [airline]
difficulty: Medium
led_by: interviewee
---

# Race to the Bottom

## Prompt

Gamma Airlines is a small regional carrier in Germany. Its profit has been falling for the past year, and the CEO
wants to know why and what to do next.

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** find out why profit is falling and how to turn it around.
- **Network:** one route only, a nonstop flight of about 1 hour 15 minutes between Stuttgart (a smaller city with
  manufacturing hubs) and Berlin.
- **Competition:** rivals' profits also fell last year, but Gamma's fell more.
- **Market changes (if asked during brainstorming):** no new rules, airport changes or weather closures. But a new
  high-speed train now links the two cities in 2.5 hours, and its Berlin station sits next to the business district.

## Framework

Pick 3:

- [x] What changed in the market? (new rivals, other ways to travel, regulation)
- [x] Why is revenue falling? (price, seats filled, business vs leisure mix)
- [x] Have costs moved? (fuel, crew, maintenance, hangar rent, overhead)
- [ ] Should Gamma buy a bigger aircraft? *Adding seats won't help when the seats it has are emptying.*
- [ ] How big is the European airline market? *Gamma flies one route. Total market size doesn't explain its drop.*
- [ ] Should Gamma merge with a rival? *Premature before you know what's driving the decline.*

## Key facts

- Three airlines fly the route. Costs have barely changed for any of them, so revenue is the issue.
- A new high-speed train now covers the trip in 2.5 hours and drops riders near Berlin's business district.
- Gamma's business share fell from 30% to 10% of passengers, and seats filled fell from 200 to 180 per flight.
  Business fares dropped from $300 to $250 across the route. Leisure fares stayed at $80.

## Exhibit 1: Operating profit on the Stuttgart to Berlin route ($ thousands)

```chart
{
  "kind": "bar",
  "categories": ["Gamma", "AirGer", "Beta"],
  "series": [
    { "name": "2023", "values": [300, 1000, 200] },
    { "name": "2024", "values": [220, 910, 178] }
  ],
  "unit": { "prefix": "$", "suffix": "K" },
  "note": "Operating costs barely changed for all three airlines."
}
```

**Ask:** What stands out?

- [x] Everyone's profit fell, but Gamma's fell about 27%, roughly three times as much as AirGer (9%) or Beta (11%).
- [ ] AirGer has the biggest problem, since it lost the most dollars.
- [ ] Beta is in the worst shape, since it earns the least profit.

**Why:** A drop across the whole route points to something in the market. Gamma falling much harder points to
something about Gamma's own customers. Costs are flat, so look at revenue.

## Exhibit 2: Average flight by airline (300 seats a plane)

```chart
{
  "kind": "table",
  "categories": ["Gamma", "AirGer", "Beta"],
  "series": [
    { "name": "Business share 2023", "values": ["30%", "10%", "0%"] },
    { "name": "Business share 2024", "values": ["10%", "10%", "0%"] },
    { "name": "Seats filled 2023", "values": [200, 240, 180] },
    { "name": "Seats filled 2024", "values": [180, 220, 160] },
    { "name": "Business fare 2023", "values": ["$300", "$300", "n/a"] },
    { "name": "Business fare 2024", "values": ["$250", "$250", "n/a"] },
    { "name": "Leisure fare", "values": ["$80", "$80", "$60"] }
  ]
}
```

## Math

**Ask:** What is Gamma's average revenue per flight in 2023 and in 2024?

- [ ] $29,200 and $21,340
- [x] $29,200 and $17,460
- [ ] $24,480 and $17,460
- [ ] $18,000 and $12,960

**Work:** 2023: business 30% × 200 × $300 = $18,000, leisure 70% × 200 × $80 = $11,200, total $29,200. 2024:
business 10% × 180 × $250 = $4,500, leisure 90% × 180 × $80 = $12,960, total $17,460. That's a 40% drop, almost all
from business travelers. For comparison, AirGer went from $24,480 to $21,340 (down 13%) and Beta from $10,800 to
$9,600 (down 11%).

## Brainstorm

**Ask:** Why could revenue fall for every airline on the route?

- **Outside the industry:** new rules on prices or flight caps, crew shortages, a new train or bus link.
- **Inside the industry:** new airline routes nearby, airport works, weather or closures.

**Follow-up:** why did Gamma lose more than its rivals?

- Gamma leaned on business travelers, and they are the ones the fast train wins: it's quick and ends near offices.
- AirGer kept its business share, maybe through loyalty programs or better perks.
- Business fares fell across the route, likely pushed down by the train's prices.

## Recommendation

- [x] Win back business travelers and grow load factor. Add perks the train can't match well (priority check-in,
  in-flight WiFi, rides to the business district, better meals), market to fill more seats, and study new routes so
  Gamma isn't tied to one route the train is eating into.
- [ ] Cut fares on every seat to undercut the train and fill the plane.
- [ ] Cut costs hard: fewer crew and less maintenance spending to restore the margin.

**Why:** Costs didn't move, so cost cuts don't fix the cause. Revenue per flight fell 40% because high-paying business
travelers left for the train. A fare war hits margin on a thin-margin business. Rebuilding the business mix and
filling seats goes after the real gap, and new routes cut the risk from the train.

**Risks:** travelers on this route may simply prefer the train for good. New perks and marketing cost money before
they pay off.

**Next steps:** survey business customers on what would bring them back and what they'd pay, and size the revenue
from possible new routes.
