---
id: kegging_costs
title: Kegging Costs
source: Darden 2024-25, page 91
type: Operations and Cost
industries: [restaurant, manufacturing]
difficulty: Medium
led_by: interviewee
---

# Kegging Costs

## Prompt

Our client is a large craft brewery that sells beer nationally through distributors. Production grew from 100,000
barrels (BBL) three years ago to 500,000 BBL today. It packages beer in kegs for bars and restaurants, and in 24-can
cases for stores. The CEO has $20M to spend and two efficiency ideas for the board: buy kegs outright instead of
renewing a long-term lease, or buy a new canning and packaging line. What should the client do?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** find the bigger cost saving. Given recent growth, the CEO also wants projects that support future growth.
- **Mix:** 60% of production goes into cans, 40% into kegs.
- **Conversions:** one BBL (about 31 gallons) fills 2 kegs or 14 cases of 24 cans.
- **Value chain:** the brewery sells almost everything to national distributors, who sell to bars, restaurants and
  stores.

## Framework

Pick 3:

- [x] What do kegs cost to lease vs buy over their life? (lease fee, purchase price, replacements)
- [x] What does the new canning line save? (speed, labor, waste, purchase price, resale of the old line)
- [x] Which option better supports growth, quality and simplicity?
- [ ] Should the brewery launch a new seasonal beer? *A growth idea, but not one of the two choices on the table.*
- [ ] How do we cut the brewery's energy bill? *The plant runs around the clock either way, so energy doesn't change.*
- [ ] Should the brewery sell straight to consumers? *Changes the business model, not the two efficiency choices.*

## Key facts

- Keg lease: 10-year term at $10 per keg per year, with one-time fees waived on renewal. Buying: $50 per keg, 10-year
  life, 5% replaced each year. Assume each keg is used once a year.
- The new canning line runs 1,200 cases an hour vs 600 today, with the same 4 operators, and wastes 7% of cases vs 10%.
  It costs $20M, and the old line sells for $1.3M.
- Operators earn $25 an hour, each wasted case costs $20, and the new line lasts 10 years.
- Over 10 years, the canning line saves about $10M ($91M to run the old line vs $81M to buy and run the new one).

## Exhibit 1: Current vs proposed canning line

```chart
{
  "kind": "table",
  "categories": ["Operators", "Cases per hour", "Waste", "List price"],
  "series": [
    { "name": "Current line", "values": [4, 600, "10%", "$10M"] },
    { "name": "Proposed line", "values": [4, 1200, "7%", "$20M"] }
  ],
  "note": "The canning line has no effect on the brewery's energy use."
}
```

**Ask:** What stands out?

- [x] The new line doubles output with the same crew and cuts waste by 3 points, so it halves labor hours and frees up
  capacity for growth.
- [ ] It costs twice as much as the current line, so it can't save money.
- [ ] Waste barely changes, so the only benefit is speed.

**Why:** On 4.2M cases a year, 3 points of waste is 126,000 cases. Waste, not labor, is where most of the saving comes
from, and the extra speed is room to grow.

## Math

**Ask:** Over 10 years, how much does the brewery save by buying kegs instead of leasing them?

- [ ] $4M
- [x] $10M
- [ ] $20M
- [ ] $30M

**Work:** Kegs needed = 500,000 × 40% × 2 = 400,000. Lease = 400,000 × $10 × 10 years = $40M. Buy = 400,000 × $50 = $20M up
front, plus 5% replaced a year: 20,000 × $50 = $1M × 10 years = $10M. Total $30M. Saving = $10M, the same as the canning
line. Canning check: 300,000 BBL × 14 = 4.2M cases. Old line: 7,000 hours × 4 × $25 = $700K labor + 420,000 wasted × $20 =
$8.4M, so $9.1M a year, $91M over 10 years. New line: $350K + $5.88M = $6.23M a year, $62.3M + ($20M − $1.3M) = $81M.

## Brainstorm

**Ask:** Both options save the same. What else should decide it?

- **Operations:** the new line supports growth. Owning kegs adds complexity. The new line needs training.
- **Safety and quality:** effect on beer quality, branding on owned kegs, risks of new equipment.
- **Forecast risk:** will lease rates stay fixed for 10 years? Will labor costs rise? Will the line be outdated
  before 10 years?

## Recommendation

- [x] Buy the new canning line. It saves the same $10M as buying kegs, but it doubles canning capacity, which supports
  the growth the CEO wants. Plan training and integration for the new line.
- [ ] Buy the kegs. Owning them locks in costs and avoids future lease price increases, which makes it the safer bet.
- [ ] Do both, since each saves $10M.

**Why:** With equal savings, the tie-breaker is growth. The canning line adds capacity, while owned kegs add the job of
tracking 400,000 kegs across a national distributor network. Each option takes the whole $20M budget, so doing both
isn't possible. (The casebook accepts either answer with clear reasoning.)

**Risks:** canning technology could move fast enough that the line needs replacing early.

**Next steps:** plan training and integration for the new line, and confirm the waste and labor assumptions with the
supplier.
