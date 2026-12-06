---
id: electric_walk
title: Electric Walk
source: Darden 2022-23, page 110
type: Investment and Opportunity
industries: [utilities, nonprofit, energy]
---

# Electric Walk

## Prompt

The New York Power Authority wants to be the world's top smart city and is short on money after Covid. It's
considering kinetic pavement from Electric Walk, tiles that make electricity from footsteps, in one busy zone. Tiles
cost $3,000 per square foot. Is the contract worth it?

## Framework

Pick 3:

- [x] What does the zone's power cost us today, and what would the tiles cost?
- [x] Can footsteps really make enough power? (people a day, steps each, power per step)
- [x] What are the risks and other benefits? (weather, safety, tourism, smart-city ranking)
- [ ] How do other cities rank on smart-city lists? *Context, but it doesn't decide whether this contract pays.*
- [ ] Should NYPA build its own power plant? *A different decision.*
- [ ] What's Electric Walk's company valuation? *We're buying tiles, not the company.*

## Key facts

- The zone uses 800 MWh a day, and power costs $0.20 per kWh. Assume 350 days a year.
- Covering the zone takes 24,000 square feet of tiles at $3,000 each. Tiles last three years.
- Each footstep makes about 5 Wh, and about 400,000 people walk through the zone daily.

## Exhibit 1: Where the city's power goes

```chart
{
  "kind": "bar",
  "categories": [
    "Zone A",
    "Zone B",
    "Zone C",
    "Zone D"
  ],
  "series": [
    {
      "name": "Share of daily power",
      "values": [
        21,
        54,
        10,
        15
      ]
    }
  ],
  "unit": {
    "suffix": "%"
  },
  "note": "The pilot covers Zone C: 800 MWh a day, 24,000 sq ft, about 400,000 walkers."
}
```

**Ask:** Why is Zone C a sensible place for a pilot?

- [x] It's the smallest load (10%), so the test is cheap and low risk before scaling to bigger zones.
- [ ] It uses the most power, so it saves the most.
- [ ] It doesn't matter which zone you pilot in.

**Why:** Pilot where a failure is cheap. If it works in Zone C, Zone B (54%) is the big prize.

## Math

**Ask:** The zone's power costs $56M a year ($160K a day × 350 days). Tiles cost $72M and last three years. If the tiles
cover all of it, how much is saved over the three years?

- [ ] $16M
- [ ] $56M
- [x] $96M
- [ ] $168M

**Work:** 3 × $56M = $168M of power avoided, minus $72M of tiles = $96M saved. It's feasible too: 800M Wh / 5 Wh = 160M steps,
about 400 per person a day.

## Recommendation

- [x] Sign it, starting with a pilot on one busy street. Over three years it saves about $96M, and about 400 steps a
  person a day is realistic. It won't save money in year one, though, so be upfront about that. Risks: rain, snow or
  lockdowns cutting foot traffic, and safety.
- [ ] Reject it. $72M upfront is too much for a budget-squeezed agency.
- [ ] Sign it for every zone in the city right away.

**Why:** Check both money and physics: does it save, and can footsteps actually make that much power? Then pilot before
scaling.
