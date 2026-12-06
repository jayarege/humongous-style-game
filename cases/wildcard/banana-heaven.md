---
id: banana_heaven
title: Banana Heaven
source: Michigan Ross 2022, page 152
type: Unconventional and Wildcard
industries: [nonprofit]
difficulty: Medium
led_by: interviewer
---

# Banana Heaven

## Prompt

Banana Heaven is a farming island in the Indian Ocean. Most people grow paddy (rice), which the government buys at a
fixed minimum price. Paddy needs a lot of water, and the island's groundwater is falling about 50 feet a year. The
government wants to pilot a program that pays farmers to switch to crops that use less water. How should it run a
successful pilot and then roll it out across the island?

## Clarifying answers

Give these only if the candidate asks.

- **Style:** interviewer led. Just make sure the candidate can play back the prompt and asks for anything missed.
- **Pilot size:** 1,000 farmers, each farming 500 acres.
- **Full rollout:** 100,000 farmers.

## Framework

Pick 3:

- [x] Will farmers earn as much from a new crop, and what subsidy closes the gap?
- [x] Is there a market for the new crop, and do the soil and climate suit it?
- [x] Can we make the switch work and scale? (training, supply chain, budget, adoption)
- [ ] How do we raise the minimum price paid for paddy? *That pays farmers to grow more of the thirsty crop.*
- [ ] How much water do the island's cities use? *Farming is the cause here, and it's what the pilot targets.*
- [ ] Should the island import all its rice instead? *Too drastic for a pilot, and it ignores farmers' income.*

## Key facts

- Per acre, paddy costs $200 to grow and earns $500. Maize costs $150 and earns $300. Pulses cost $300 and earn $400.
- Switching from paddy saves 50% of groundwater with maize and 40% with pulses.
- The pilot covers 1,000 farmers with 500 acres each, or 500,000 acres.
- Farmers will only switch if the new crop plus any subsidy earns them at least what paddy does.

## Exhibit 1: Crop options per acre

```chart
{
  "kind": "table",
  "categories": ["Cost per acre", "Revenue per acre", "Groundwater saved"],
  "series": [
    { "name": "Paddy", "values": ["$200", "$500", "n/a"] },
    { "name": "Maize", "values": ["$150", "$300", "50%"] },
    { "name": "Pulses", "values": ["$300", "$400", "40%"] }
  ],
  "note": "Pilot: 1,000 farmers, 500 acres each."
}
```

**Ask:** Which crop should the pilot push?

- [x] Maize. It earns $150 profit an acre against pulses' $100, so it needs a smaller subsidy, and it saves more water
  (50% vs 40%).
- [ ] Pulses. They bring in more revenue per acre than maize, so farmers will like them better.
- [ ] Neither. Both earn less than paddy, so farmers will never switch.

**Why:** Look at profit, not revenue. Maize wins on both profit and water saved. The profit gap to paddy is real, but
a subsidy can close it.

## Math

**Ask:** How much must the government pay each year so the 1,000 pilot farmers earn the same on maize as on paddy?

- [ ] $15M
- [x] $75M
- [ ] $100M
- [ ] $150M

**Work:** Profit per acre: paddy $500 − $200 = $300, maize $300 − $150 = $150. Gap = $150 an acre. Acres = 1,000 × 500
= 500,000. Subsidy = $150 × 500,000 = $75M a year. Pulses would need $200 an acre, or $100M, and save less water.

## Brainstorm

**Ask:** The pilot worked. How should the government scale from 1,000 to 100,000 farmers?

- **Supply side:** help farmers adopt maize, reduce the risk of switching, run awareness campaigns on groundwater, and
  give expert and technical support.
- **Demand side:** build a market for maize (exports, feed for industries such as alcohol), guarantee to buy the whole
  crop, and offer non-cash rewards to farmers.

## Recommendation

- [x] Run the pilot with maize, paying farmers $150 an acre (about $75M a year) so they earn what paddy earned. Then
  scale with a guaranteed buyer for maize, training and awareness campaigns.
- [ ] Switch farmers to pulses. They bring in more revenue per acre, so the switch is an easier sell.
- [ ] Order all farmers to stop growing paddy at once. The water crisis is too urgent for a slow pilot.

**Why:** The program only works if farmers don't lose money. Maize needs the smallest subsidy and saves the most water,
and a pilot lets the government test adoption before it commits island-wide.

**Risks:** the cost is large ($75M a year for the pilot alone, and much more at full scale). The island may depend on
its own rice. The soil and climate may not suit maize everywhere.

**Next steps:** size the maize market, including exports. Test soil and climate to pick pilot areas. Plan the rollout
and budget for full scale.
