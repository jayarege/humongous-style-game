---
id: gassy_convenience
title: Gassy Convenience
source: NYU Stern 2025-26, page 51
type: Investment and Opportunity
industries: [retail, tech]
difficulty: Hard
led_by: interviewee
---

# Gassy Convenience

## Prompt

Our client is a large US retail chain that owns convenience stores in gas stations across California. Cashierless
"just walk out" stores are on the rise, and the client wants to pilot the technology in one of its existing stores.
It can pay for it and wants to move fast. The pilot would run for 3 years, but the client needs to know it won't lose
money. How should it evaluate the opportunity?

## Clarifying answers

Give these only if the candidate asks.

- **Competition:** a major online retailer leads in cashierless stores. Among convenience stores, the client would be
  first.
- **Products:** tobacco, hot and packaged food, drinks, medicine and toiletries.
- **Client:** owns all its gas stations (no franchises). It has never done a digital project but has an engineering
  team.
- **The technology:** ceiling cameras and weight sensors let shoppers walk in, pick items and leave without a cashier
  or checkout line.
- **Market share (if asked):** the client's share in each region is in line with the region's size.

## Framework

Pick 3:

- [x] Does the pilot make money? (sales, extra gas sold, setup and running costs, NPV over 3 years)
- [x] How do we implement it? (build, buy or partner on the tech, payment method, teaching customers)
- [x] Where should the pilot go, and what are the risks? (region, shopping habits, rivals, theft, privacy)
- [ ] Should the client franchise its stations? *The client owns them all, and this doesn't bear on the pilot.*
- [ ] Should the client add EV chargers instead? *A different investment, not the question asked.*
- [ ] How do we lower gas prices to draw traffic? *Gas pricing doesn't tell you if the pilot pays off.*

## Key facts

- With labor savings and extra gas sales, the pilot store should earn about $2.5M of profit a year.
- Building the tech in-house: $2.5M R&D plus $2M setup, then $250K operating plus $250K maintenance a year.
- Partnering with a tech firm: $3M setup, then a $750K fee a year.
- Discount rate: 10%. The goal is an NPV of at least zero over the 3-year pilot.

## Exhibit 1: Annual revenue of California gas stations, by region

```chart
{
  "kind": "table",
  "categories": ["Northern California", "Central California", "Southern California"],
  "series": [
    { "name": "Total revenue", "values": ["$23B", "$8B", "$32B"] },
    { "name": "Gas", "values": ["70%", "33%", "35%"] },
    { "name": "Convenience store", "values": ["20%", "33%", "40%"] },
    { "name": "Car wash and auto services", "values": ["10%", "34%", "25%"] }
  ]
}
```

**Ask:** Which region is best for the pilot?

- [x] Southern California: it's the biggest market, and convenience stores are 40% of station revenue, about $12.8B,
  far more than anywhere else.
- [ ] Northern California, since gas is 70% of its revenue and drives the most traffic.
- [ ] Central California, since its revenue is split most evenly.

**Why:** Drop Central California first, it's tiny. Southern California beats the north on size and on the store's share
of revenue, so a cashierless store there has the most sales to work with.

## Exhibit 2: What shoppers buy, and how a cashierless store changes it

Average basket profit in a standard store is $30: food 50%, beverages 20%, medicine 15% and tobacco 15%. In a cashierless
store, food spending rises 50%, beverages fall 33%, medicine stays flat and tobacco doubles. That lifts profit to about
$40 a customer. At 150 customers a day for 360 days, goods alone earn about $2.16M a year.

## Math

**Ask:** Assume each year's $2.5M profit lands at the start of the year, so year 1 isn't discounted. What is the
3-year NPV of each tech option at 10%?

- [ ] In-house about $1.8M, partner about $1.0M
- [x] In-house about $1.0M, partner about $1.8M
- [ ] In-house about $1.5M, partner about $2.25M
- [ ] Both lose money

**Work:** In-house: yearly profit $2.5M − $0.5M = $2M. NPV = −$4.5M + $2M + $2M ÷ 1.1 + $2M ÷ 1.21 ≈ −$4.5M + $2M +
$1.82M + $1.65M ≈ $1.0M. Partner: $2.5M − $0.75M = $1.75M. NPV = −$3M + $1.75M + $1.59M + $1.45M ≈ $1.8M. Both
clear zero; partnering is better.

## Brainstorm

**Ask:** What could go wrong with the pilot?

- **Customers:** learning the technology, privacy worries, habits that are slow to change.
- **Company:** staff resisting change, job cuts, no past digital experience.
- **Operations:** theft, tech glitches that frustrate shoppers and cause bad press, inventory errors.
- **Market:** rivals can copy fast if the tech comes from an outside vendor, and electric cars may shrink gas station
  traffic.

## Recommendation

- [x] Run the pilot in Southern California with a tech partner. Both options clear zero, but partnering has the higher
  NPV (about $1.8M vs $1.0M) and lower upfront cost, and the client has never run a digital project.
- [ ] Build the technology in-house so rivals can't copy it.
- [ ] Pilot in Northern California, where gas sales bring the most traffic.

**Why:** In-house costs $1.5M more upfront and earns less over the pilot, a lot of risk for a company new to digital.
Rivals copying the tech is a fair worry, but it doesn't outweigh the better return for a 3-year test. The north has a
much smaller store business.

**Risks:** electric cars cutting gas station visits, a learning curve for staff and shoppers, and the client's lack of
tech experience.

**Next steps:** stress test the numbers (gas price spikes, faster EV growth), plan staff and customer training, and
shortlist technology partners.
