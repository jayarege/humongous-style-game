---
id: events_com
title: Events.com
source: Kellogg 2020, page 76
type: Profitability
industries: [tech, pe]
difficulty: Medium
led_by: interviewer
---

# Events.com

## Prompt

Prospect Equity Partners, a private equity firm focused on tech, just bought Events.com. Events.com runs online
registration and ticketing for endurance races like 5Ks, marathons, triathlons and mud runs. It earns a fee on each
registration it processes (for example, a $100 entry at a 10% fee gives it $10). It has doubled its market share since
2015, but for two years revenue has been flat and profit has fallen. Why, and how can it fix profit?

## Clarifying answers

Give these only if the candidate asks.

- **Market:** shrinking about 4% a year since 2015, as fewer people sign up for themed fun runs.
- **Competition:** two main rivals and no new entrants.
- **Customers:** all in the US. Mostly local 5Ks, but late in 2017 it signed a major triathlon series with $125M of
  yearly volume, plus other premium events.
- **Product:** the same platform for over 10 years.
- **Company:** nothing has changed since the PE firm bought it.

## Framework

Pick 3:

- [x] What is happening to revenue? (registrations, price per registration, fee rate)
- [x] Which costs are rising, and are they driven by rate or by volume? (payment processing, hosting, fixed costs)
- [x] Did a pricing change or a shift in customer mix break the link between volume and revenue?
- [ ] Should Events.com expand into concerts and sports tickets? *A growth idea that skips why profit is falling now.*
- [ ] How can it win more market share? *It already doubled share, and profit still fell.*
- [ ] Should the PE firm sell the company? *Too early. First find the cause.*

## Key facts

- Its share rose from 17% in 2015 to 34% in 2018, mostly taken from the biggest rival.
- Payment processing cost about 2% of dollars processed in both 2017 and 2018. The rate didn't change. Volume did.
- Price per registration rose from about $50 to about $75 as pricier events (like the triathlon series) came on and
  cheaper ones left. The average fee fell from 10% to about 6.7%.
- Under pressure from rivals, it moved from a 10% fee to flat fees: $3.00 per registration under $50 and $5.50 over
  $50. Surveys say a 2.25% card fee on the over $50 tier would lose almost no customers. About $375M of volume is over
  $50.

## Exhibit 1: Profit and loss ($M)

```chart
{
  "kind": "table",
  "categories": ["2015", "2016", "2017", "2018"],
  "series": [
    { "name": "Revenue", "values": [25.0, 35.0, 39.9, 39.9] },
    { "name": "Payment processing", "values": [3.3, 4.7, 8.0, 11.9] },
    { "name": "Server hosting", "values": [3.8, 5.3, 4.8, 4.8] },
    { "name": "Total variable costs", "values": [7.1, 9.9, 12.8, 16.7] },
    { "name": "Headcount", "values": [5.0, 5.3, 5.5, 5.5] },
    { "name": "Marketing", "values": [1.5, 1.7, 1.8, 2.0] },
    { "name": "SG&A and other", "values": [2.0, 2.1, 2.2, 2.2] },
    { "name": "Total fixed costs", "values": [8.5, 9.0, 9.5, 9.7] },
    { "name": "Operating income", "values": [9.4, 16.1, 17.6, 13.5] }
  ],
  "unit": { "prefix": "$", "decimals": 1 },
  "note": "Operating margin: 38%, 46%, 44%, 34%. Market share: 17% in 2015, 34% in 2018."
}
```

**Ask:** What stands out between 2017 and 2018?

- [x] Revenue is flat, but payment processing jumps about 49% ($8.0M to $11.9M). Something is driving more dollars
  through the system without more revenue.
- [ ] Fixed costs are climbing fast and are the main reason profit fell.
- [ ] Server hosting costs are out of control.

**Why:** Fixed costs rose only $0.2M and hosting was flat. Processing cost is the $3.9M swing, so dig into what is
being processed.

## Exhibit 2: Payment processing

```chart
{
  "kind": "table",
  "categories": ["2017", "2018"],
  "series": [
    { "name": "Events", "values": ["4,023", "5,051"] },
    { "name": "Registrations", "values": ["8.0M", "7.9M"] },
    { "name": "Dollars processed", "values": ["$399M", "$595M"] },
    { "name": "Revenue", "values": ["$39.9M", "$39.9M"] },
    { "name": "Processing cost", "values": ["$8.0M", "$11.9M"] }
  ],
  "note": "The casebook's exhibit prints 2017 dollars processed as $339M, but its own answers (2% rate, 10% fee, $50 per registration) only work with $399M."
}
```

Reference: processing rate is 2% both years, average fee falls from 10% to 6.7%, and price per registration goes from
about $50 to about $75.

## Math

**Ask:** If Events.com adds a 2.25% card fee to the over $50 tier, which covers about $375M of volume, how much revenue
does it add?

- [ ] About $3.75M
- [x] About $8.44M
- [ ] About $13.4M
- [ ] About $37.5M

**Work:** 2.25% × $375M = $8,437,500. Since processing costs don't change, nearly all of it drops to profit, taking
2018 operating income from $13.5M to about $21.9M.

## Recommendation

- [x] Add a 2.25% card fee to registrations over $50. The switch to flat fees means revenue no longer rises with
  ticket prices, while processing costs (2% of dollars) still do. The fee adds about $8.4M a year with almost no
  customer loss. Then add more price tiers so the next jump in ticket prices doesn't squeeze margins again.
- [ ] Go back to a flat 10% fee on everything. It is the pricing that used to work.
- [ ] Cut headcount and marketing to bring the margin back to 44%.

**Why:** The pricing model is the root cause. A full return to 10% ignores the competitive pressure that forced the
change. Fixed costs barely moved, so cuts there can't close a $4M gap.

**Risks:** ticket prices may keep rising, and customers may push back on any price increase.

**Next steps:** plan the rollout, test more tiers and willingness to pay, look at winning back lower priced events,
and weigh whether to buy a rival or exit a shrinking market.
