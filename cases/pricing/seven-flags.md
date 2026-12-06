---
id: seven_flags
title: Seven Flags
source: Darden 2022-23, page 127
type: Pricing
industries: [media]
---

# Seven Flags

## Prompt

A mid-size amusement park chain runs a park in Richmond, Virginia, with thrill rides and an animal area under one
$20 ticket. Management is considering a separate, cheaper ticket for just the animal area. It wants any project to
pay back in under 10 years. Good idea?

## Framework

Pick 3:

- [x] What price brings in the most extra revenue, after cannibalization of full tickets?
- [x] What does it cost? (new entrance, a wall, parking, staff)
- [x] Does it pay back within 10 years, and what other revenue comes with it? (food, merchandise, parking)
- [ ] Should the park add a new roller coaster? *A different investment.*
- [ ] How much do the animals cost to feed? *That cost exists either way. Only count what changes.*
- [ ] What do Six Flags parks charge nationally? *A hint for pricing, but the demand data here decides it.*

## Key facts

- Daily animal-only demand: 1,300 visitors at $10, 1,100 at $12, 700 at $14, 500 at $16.
- Half of those buyers would otherwise have bought a full $20 ticket (50% cannibalization). The park is open 350
  days.
- At $16, the new ticket adds about $3,000 a day: $1.05M a year.
- The entrance, wall and parking cost $2M. The profit margin is 20%.

## Exhibit 1: Daily demand for an animal-only ticket

```chart
{
  "kind": "bar",
  "categories": [
    "$10",
    "$12",
    "$14",
    "$16"
  ],
  "series": [
    {
      "name": "Visitors a day",
      "values": [
        1300,
        1100,
        700,
        500
      ]
    }
  ],
  "note": "Half of these buyers would otherwise have bought the full $20 ticket."
}
```

**Ask:** Why isn't $10 the best price?

- [x] Half the buyers would have paid $20. At $10, what we lose on them cancels out the new sales.
- [ ] $10 is too cheap to be believable.
- [ ] The park can't handle 1,300 extra visitors a day.

**Why:** At $10: 650 new × $10 = $6,500, but 650 switchers each pay $10 less: −$6,500. Net zero. At $16 the net is +$3,000 a
day.

## Math

**Ask:** At $16, extra ticket revenue is $1.05M a year at a 20% margin. How long does the $2M build take to pay back?

- [ ] About 2 years
- [ ] About 5 years
- [x] About 9.5 years
- [ ] About 19 years

**Work:** Profit = $1.05M × 20% = $210K a year. $2M / $210K ≈ 9.5 years, just under the 10-year bar.

## Recommendation

- [x] Launch the animal-only ticket at $16. It adds about $1.05M of revenue a year and pays back in about 9.5 years,
  just under the 10-year goal. It's very sensitive to cannibalization, so test it, and count food and merchandise
  from new visitors, which shorten the payback.
- [ ] Price it at $10. It brings in the most visitors.
- [ ] Don't launch. It cannibalizes full-price tickets.

**Why:** The most visitors isn't the most money: at $10, cannibalization wipes out every dollar. Some cannibalization is fine
if the net is positive.
