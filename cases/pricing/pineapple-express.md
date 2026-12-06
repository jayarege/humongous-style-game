---
id: pineapple_express
title: Pineapple Express
source: Darden 2024-25, page 134
type: Pricing
industries: [tech]
---

# Pineapple Express

## Prompt

Moore Semiconductors, a US startup, built the ID-5, a phone chip much faster and more efficient than rivals'. A
giant phone maker, Pine-apple, wants it for a flagship phone launching in a year. Negotiations start next week, and
there's no existing relationship. What price should Moore ask?

## Framework

Pick 3:

- [x] What does a chip cost us to make? (cost-based floor)
- [x] What is it worth to the buyer? (phone price, demand, their margin: value-based ceiling)
- [x] What else is in the deal? (volume, exclusivity, length, co-branding, rivals' chips)
- [ ] Should Moore build its own phone? *A different strategy. The question is pricing this deal.*
- [ ] How do silicon wafers get made? *Only the cost matters, not the chemistry.*
- [ ] What's Pine-apple's stock price? *Doesn't set what they'd pay for a chip.*

## Key facts

- A $1,500 silicon wafer plus $900 of fabrication makes 60 chips, but only 80% work.
- Demand for the phone: 3.2M at $800, 2M at $900, 1.6M at $1,000, 1M at $1,100. Everything except the chip costs
  $600 per phone.
- Pine-apple will likely price at $1,000 and wants about a 20% margin, which leaves up to about $200 for the chip.

## Exhibit 1: Phone demand by price

```chart
{
  "kind": "bar",
  "categories": [
    "$800",
    "$900",
    "$1,000",
    "$1,100"
  ],
  "series": [
    {
      "name": "Phones sold",
      "values": [
        3.2,
        2,
        1.6,
        1
      ]
    }
  ],
  "unit": {
    "suffix": "M"
  },
  "note": "Everything in the phone except our chip costs $600."
}
```

**Ask:** Before paying for our chip, at which prices does the phone maker earn the most?

- [x] $800 and $1,000 tie at about $640M.
- [ ] $1,100, since each phone earns the most.
- [ ] $800 only, since it sells the most phones.

**Why:** (Price − $600) × units: $800 → $640M, $900 → $600M, $1,000 → $640M, $1,100 → $500M. At $1,000 there's more room per
phone for our chip.

## Math

**Ask:** What does one working chip cost to make? ($1,500 wafer + $900 fabrication; 60 chips per wafer at 80% yield)

- [ ] $25
- [ ] $40
- [x] $50
- [ ] $62.50

**Work:** $1,500 + $900 = $2,400 per wafer. 60 × 80% = 48 good chips. $2,400 / 48 = $50. So the price sits between a $50 floor
and a roughly $200 ceiling.

## Recommendation

- [x] Ask well above cost, around $150 to $200, since the chip is worth up to about $200 to Pine-apple and costs us $50.
  Trade some price for a multi-year deal, volume commitments and 'powered by ID-5' co-branding. Risk: a rival chip
  catches up, so lock in the deal while we lead.
- [ ] Price it at $60, cost plus 20%, to make sure we win the deal.
- [ ] Ask $500. It's the fastest chip on the market.

**Why:** Cost sets the floor, value sets the ceiling, and the deal terms decide where you land. A startup also cares about
the relationship and the credibility.
