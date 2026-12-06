---
id: jab_we_profit
title: Jab We Profit
source: Michigan Ross 2022, page 177
type: New Product and Launch
industries: [telecom]
---

# Jab We Profit

## Prompt

Telecom Co., India's fourth-largest mobile carrier, has a new CEO who wants to launch Geet, an unlimited
long-distance calling plan, to win customers. Investors are watching, and he needs the launch to break even within
two years. Should he launch it?

## Framework

Pick 3:

- [x] What revenue will it bring? (market size × our share × price, minus cannibalization)
- [x] What will it cost? (bandwidth leases, operating, maintenance)
- [x] Does it break even in two years, and what are the risks? (copycats, video calling apps)
- [ ] Should Telecom Co. expand outside India? *A different question. First decide on this product.*
- [ ] What phone brands do customers use? *Doesn't affect whether the plan pays off.*
- [ ] How do we raise prices on existing plans? *An alternative to bring up at the end, not the core question.*

## Key facts

- Year 1: India has 1,000M people, 60% have a mobile plan, and 30% of plans are long-distance. Each grows a little
  every year.
- Telecom Co. expects 7% of long-distance plans in year 1 and 12% in year 2, but 3 and 2 points of that just move
  its own customers over.
- The plan costs $4 a year per customer.
- Costs: $500M of bandwidth leases and $125M of operating costs over five years, plus $7.5M a year of maintenance.
  That's about $132.5M a year.

## Exhibit 1: India telecom outlook

```chart
{
  "kind": "line",
  "categories": [
    "Year 1",
    "Year 2",
    "Year 3",
    "Year 4",
    "Year 5"
  ],
  "series": [
    {
      "name": "People with a mobile plan",
      "values": [
        60,
        65,
        70,
        75,
        75
      ]
    },
    {
      "name": "Our share of long-distance plans",
      "values": [
        7,
        12,
        20,
        28,
        32
      ]
    }
  ],
  "unit": {
    "suffix": "%"
  },
  "note": "30% of mobile plans are long-distance every year. Population grows from 1,000M to 1,200M. In years 1 to 3, 3, 2 and 1 points of our share just move our own customers over."
}
```

**Ask:** What does this mean for the CEO's two-year deadline?

- [x] Our share is still small in years 1 and 2. Most of the payoff comes in years 3 to 5, after his deadline.
- [ ] Share grows every year, so it will break even quickly.
- [ ] Mobile use stops growing in year 4, so the plan fails.

**Why:** Match the shape of the curve to the client's timeline. A product that ramps slowly can be good and still miss a
two-year target.

## Math

**Ask:** What is year-1 revenue? (1,000M people × 60% mobile × 30% long-distance × (7% − 3% cannibalized) × $4)

- [x] $28.8M
- [ ] $50.4M
- [ ] $72M
- [ ] $216M

**Work:** 1,000M × 60% × 30% = 180M long-distance plans. Net new share 4% = 7.2M customers × $4 = $28.8M. Year 2 is about
$82M, so two years bring about $111M against about $265M of cost.

## Recommendation

- [x] Don't launch it to fix the next two years. It brings about $111M in two years against about $265M of cost, so it
  can't break even in time, and rivals or video calling apps could copy it. Put the money into the core business or
  adjacent products instead.
- [ ] Launch it. Market share grows from 7% to 32%, so it's clearly a winner.
- [ ] Launch it at $2 a year to win share faster.

**Why:** The CEO's test is break-even in two years. The fixed costs are so big that a small tweak to the revenue guesses
won't change the answer. (Arguing it pays off by year 4 is also fair if you're clear it misses his deadline.)
