---
id: chicouver_cycle
title: Chicouver Cycle
source: Kellogg 2020, page 43
type: Market Entry
industries: [airline, tech]
difficulty: Hard
led_by: interviewee
---

# Chicouver Cycle

## Prompt

Chicouver Cycle (said "Chai-cover") is a bikeshare startup. Like bikeshare operators elsewhere, it owns bikes and rents
them out one trip at a time. It wants to launch in the city of Chicouver and asks which neighborhood or neighborhoods to
start in.

## Clarifying answers

Give these only if the candidate asks.

- **Customers:** residents love cycling, and the city is a popular tourist spot.
- **Competition:** no bikeshare in Chicouver yet.
- **Goal:** generate cash from the launch to fund growth. Profit matters.
- **Price:** $1 a trip, like most bikeshares.
- **Models:** docking (trips start and end at stations) or dockless (pick up and leave a bike anywhere in the zone).
- **Other:** permits won't be a problem, and the weather suits biking all year.

## Framework

Pick 3:

- [x] Which neighborhoods and trip types have demand? (density, who lives and goes where, tourists)
- [x] What does serving each trip type earn and cost? (trips, bikes needed, terrain, redistribution)
- [x] Docking or dockless: which model is more profitable for the launch?
- [ ] Should Chicouver Cycle build its own bike factory? *A huge side bet that doesn't answer where to launch.*
- [ ] How do we win against other bikeshares in the city? *There aren't any yet.*
- [ ] Should we charge $5 a trip? *Price is set at $1 to match the industry.*

## Key facts

- Exhibit A (map): everyone commutes to the central business district (CBD). Wetlands, Capitol Hill (wealthy) and
  Bayside Heights (young professionals) are residential. Tourists stay in the Historic District. Locals go to the
  Recreation District after work and the Nightlife District Monday to Saturday.
- Exhibit B (map): the CBD, Nightlife District and Wetlands are flat. Bayside Heights and the Recreation District are
  moderately hilly. Capitol Hill and the Historic District are very hilly. Use flat costs for commuting trips.
- Each bike costs $200 a year. A docking station holds 20 bikes and costs $10,000 a year. Assume 50 weeks a year.
- Moving bikes back into place costs, per bike per year: flat $100 docking or $200 dockless, moderately hilly $500 or
  $1,000, very hilly $2,000 or $4,000.

## Exhibit 1: Projections by trip type

```chart
{
  "kind": "table",
  "categories": ["Trips per week (000s)", "Bikes needed (000s)", "Utilization", "Terrain"],
  "series": [
    { "name": "Commuting", "values": [500, 50, "4%", "Flat"] },
    { "name": "Tourism", "values": [400, 5, "24%", "Very hilly"] },
    { "name": "Recreation", "values": [300, 4, "22%", "Moderately hilly"] },
    { "name": "Nightlife", "values": [600, 30, "7%", "Flat"] }
  ],
  "note": "Utilization = hours a bike is used each week ÷ total hours in a week. $1 a trip."
}
```

**Ask:** What stands out?

- [x] Commuting and nightlife bring the most trips but need lots of bikes that sit idle (4% and 7% use). Tourism and
  recreation use bikes far more, but on hilly ground.
- [ ] Nightlife is the clear winner on every measure.
- [ ] Tourism should be ruled out, since it has fewer trips than commuting.

**Why:** Trips drive revenue, but bikes, stations and terrain drive cost. You need the full profit picture for each
trip type before picking.

## Exhibit 2: Docking vs dockless costs

```chart
{
  "kind": "table",
  "categories": ["Docking", "Dockless"],
  "series": [
    { "name": "Cost per bike a year", "values": ["$200", "$200"] },
    { "name": "Cost per station a year (20 bikes)", "values": ["$10,000", "None"] },
    { "name": "Redistribution per bike, flat", "values": ["$100", "$200"] },
    { "name": "Redistribution per bike, moderately hilly", "values": ["$500", "$1,000"] },
    { "name": "Redistribution per bike, very hilly", "values": ["$2,000", "$4,000"] }
  ]
}
```

## Math

**Ask:** What yearly profit would a dockless system make serving nightlife trips?

- [ ] $6M
- [x] $18M
- [ ] $24M
- [ ] $30M

**Work:** Revenue = 600K trips × 50 weeks × $1 = $30M. Bikes = 30K × $200 = $6M. Dockless redistribution on flat ground = 30K ×
$200 = $6M. Profit = $30M − $6M − $6M = $18M. Docking would cost 1,500 stations × $10K = $15M plus $3M redistribution, leaving
$6M. Other dockless profits: commuting $5M, recreation $10.2M, tourism −$1M. (The casebook writes 500K trips in the
recreation and nightlife revenue lines, but its totals use the right 300K and 600K.)

## Brainstorm

**Ask:** What are the main costs of running a bikeshare?

- **Bikes:** buying, repairing and replacing them.
- **Stations:** building and maintaining docks (docking only).
- **Operations:** moving bikes back to where they're needed, staff, the app and tech.
- **Marketing:** launch campaigns and partnerships.

## Recommendation

- [x] Launch a dockless system in the Nightlife District. It makes about $18M a year thanks to high trip volume on
  flat ground, and going dockless saves $15M of station costs for only $3M more redistribution. Next, add recreation
  trips nearby to use idle bikes.
- [ ] Launch with docking stations for commuters. Commuting is everyone's daily habit, with 500K trips a week.
- [ ] Launch in the Historic District for tourists. Tourists use bikes the most (24% of the time).

**Why:** Commuting needs 50K mostly idle bikes and loses money with docks ($15M loss). Tourism's very hilly streets
make redistribution so costly that dockless loses money. Nightlife pairs big volume with cheap flat terrain.

**Risks:** nightlife bikes sit idle 93% of the time, redistribution costs could exceed plan, and new rivals may
enter.

**Next steps:** pair nightlife with recreation trips to raise use, reward riders for ending trips where bikes are
needed, and build loyalty before rivals arrive.
