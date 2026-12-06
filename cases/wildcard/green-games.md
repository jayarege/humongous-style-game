---
id: green_games
title: Green Games
source: UCLA Anderson 2026-27, page 82
type: Unconventional and Wildcard
industries: [nonprofit, airline]
difficulty: Medium
led_by: interviewee
---

# Green Games

## Prompt

Our client, BC28, is the nonprofit committee planning a major international multi-sport games in Beach City in 2028.
It's 2026. The committee wants these to be the most sustainable games ever held, and asks how best to cut the event's
environmental impact.

## Clarifying answers

Give these only if the candidate asks.

- **Length:** 15 days, with about 30 events a day.
- **Measure:** impact is counted in kg of CO2.
- **Profile:** a major, heavily televised world event.
- **Independence:** the committee is separate from the city government and council.

## Framework

Pick 3:

- [x] Travel: getting athletes, fans and workers to the city and around it, plus shipping goods
- [x] Energy: power for permanent and temporary venues, during building and during the games
- [x] Waste: plastics, takeout containers, food waste, merchandise, signs and props
- [ ] How do we sell more TV rights? *Revenue doesn't cut emissions.*
- [ ] Should the games move to another city? *The host city is set.*
- [ ] How do we lower athletes' hotel prices? *A cost question, not an environmental one.*

## Key facts

- Three ways to move visitors around the city: ride-share cars, buses and metro trains.
- Ride-share riders make 4 trips a day (to and from each event), while bus and metro riders make 2 (they stay at the
  venue all day). Every trip is about 10 miles.
- Running cost per mile: bus $5, metro train $4. A bus makes 50 trips a day, a train 30.
- Fleet: 1,000 buses at $60,000 each or 150 trains at $400,000 each, $60M either way. Trains also need tracks, which take
  time to build.

## Exhibit 1: Transport options in the city

```chart
{
  "kind": "table",
  "categories": ["Ride-share", "Bus", "Metro train"],
  "series": [
    { "name": "Passengers per trip", "values": [2, 50, 200] },
    { "name": "kg of CO2 per vehicle mile", "values": [0.5, 8, 20] },
    { "name": "Miles per trip", "values": [10, 10, 10] },
    { "name": "Trips per passenger per day", "values": [4, 2, 2] }
  ]
}
```

**Ask:** Which option should the committee discourage?

- [x] Ride-share: 10 kg of CO2 per visitor a day, against 3.2 kg by bus and 2 kg by metro.
- [ ] Metro trains, since each train emits the most per mile (20 kg).
- [ ] Buses, since a full bus emits 80 kg per trip.

**Why:** Judge per passenger, not per vehicle. Ride-share carries 2 people and makes twice as many trips, so it's the
dirtiest per visitor. The metro is cleanest once its emissions are split across 200 riders.

## Exhibit 2: Where to hold the events

```chart
{
  "kind": "table",
  "categories": ["Downtown", "Coastal", "Outskirts"],
  "series": [
    { "name": "New venues needed", "values": [3, 11, 7] },
    { "name": "Existing venues reused", "values": [8, 0, 4] },
    { "name": "Hosts the required water events", "values": ["No", "Yes", "No"] },
    { "name": "Construction CO2 (kilotons)", "values": [60, 280, 140] },
    { "name": "Construction cost ($B)", "values": [0.6, 2.8, 1.2] },
    { "name": "Build time (months)", "values": ["10 to 14", "20 to 28", "14 to 20"] },
    { "name": "New transit needed", "values": ["None", "Full build", "Moderate"] },
    { "name": "Commute, hotels to venues (min)", "values": [10, 35, 45] },
    { "name": "Residents within 1 km (000s)", "values": [450, 15, 80] },
    { "name": "Venues kept after 2028", "values": ["90%", "40%", "50%"] }
  ],
  "note": "Reference for a follow-up. Downtown and outskirts would need 1 or 2 temporary coastal venues for water events."
}
```

## Math

**Ask:** Over the 15 days, what does each option cost in total (fleet plus running costs)?

- [ ] About $60M each, nearly the same
- [x] Buses about $97.5M, metro about $62.7M
- [ ] Buses about $60M, metro about $97.5M
- [ ] Buses about $37.5M, metro about $2.7M

**Work:** Bus running cost = 50 trips × 10 miles × $5 = $2,500 a day per bus. × 1,000 buses × 15 days = $37.5M, plus $60M of
buses = $97.5M. Metro = 30 × 10 × $4 = $1,200 a day per train × 150 trains × 15 days = $2.7M, plus $60M = $62.7M. The metro saves
about $35M. Note: the casebook counts running costs for only one vehicle, gets about $60M for each, and calls them nearly
equal. Counting the whole fleet, the metro is clearly cheaper.

## Brainstorm

**Ask:** Beyond cost and emissions, what else should the committee weigh?

- **Feasibility:** can we buy enough buses or trains in time? How long do tracks take?
- **Funding:** money from the city, other committee budgets, fares.
- **After the games:** buses can be resold or rerouted, tracks can't move but may be worth more to the city, which
  might help pay for them.
- **Ease of use:** access for all visitors, traffic and bus lanes vs tracks.

**Follow-up:** where should events be held? Downtown has the lowest construction CO2 (60 kilotons), the lowest cost
($0.6B), needs no new transit and keeps 90% of venues after the games. Add 1 or 2 temporary coastal venues for water
events.

## Recommendation

- [x] Discourage ride-share and make the metro the main way around the city. It has the lowest emissions per visitor
  and costs about $35M less than buses. Start track work now, ask the city to co-fund it as a lasting asset, and keep
  buses as a backup if construction slips.
- [ ] Go with buses. They cost about the same as the metro, and they're certain to be ready on time.
- [ ] Promote ride-share. It's the most convenient for visitors at a heavily televised event.

**Why:** Once you count the whole fleet, the metro wins on both emissions and cost. The real risk is build time, so
plan a bus backup instead of giving up the cleaner, cheaper option. As a nonprofit event, the city's long-term benefit
matters too.

**Risks:** tracks may not finish by 2028, trains may be hard to buy in time, and the city may not fund its share.

**Next steps:** confirm the track timeline with engineers, open funding talks with the city, and line up bus
contracts as a fallback.
