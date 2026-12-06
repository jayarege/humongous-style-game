---
id: winter_olympics_bidding
title: Winter Olympics Bidding
source: Kellogg 2020, page 263
type: Investment and Opportunity
industries: [media]
difficulty: Medium
led_by: interviewee
---

# Winter Olympics Bidding

## Prompt

A major US TV network wants the exclusive rights to broadcast the Winter Olympics, which take place four years from
now. The rights will cost a lot of money. How much should the network bid?

## Clarifying answers

Give these only if the candidate asks.

- **Revenue:** no subscription money. The network keeps all of the ad revenue.
- **Ad rates:** $400k per 30-second ad in prime time (all weekend, and weekdays 7 to 11 PM). $200k at other times.
- **Ad load:** research says no more than 10 minutes of ads per hour.
- **Costs:** $482M to produce the coverage, plus $1M per hour of other programming the network gives up.
- **Timing:** the money comes in four years from now. Use a 10% discount rate.

## Framework

Pick 3:

- [x] How much ad revenue can we earn? (hours on air, prime vs non-prime, ad rates, ad minutes per hour)
- [x] What does it cost us? (production, the shows we give up, waiting four years for the money)
- [x] What else is it worth, and what are the risks? (new viewers, prestige, promoting our shows, rival bids)
- [ ] Which country will win the most medals? *Interesting to viewers, but it doesn't set the bid.*
- [ ] Should the network launch a streaming subscription? *There's no subscription revenue in this deal.*
- [ ] How do we cut the network's overall costs? *The question is the value of one event, not company costs.*

## Key facts

- The Games run 16 days: an opening day (Friday), 14 days of events (10 weekdays and 4 weekend days), and a closing
  day (Saturday).
- Each weekday has 10 hours on air (4 prime, 6 non-prime). Each weekend day has 10 hours, all prime. The opening and
  closing days have 3 prime hours each.
- 10 minutes of ads per hour means 20 thirty-second spots an hour.
- Total ad revenue comes to $928M. Production costs $482M, and the shows the network gives up cost $146M (146 hours
  at $1M).

## Exhibit 1: Hours on air from the schedule

The casebook shows a day-by-day event schedule. This table counts its hours.

```chart
{
  "kind": "table",
  "categories": ["Days", "Prime hours per day", "Non-prime hours per day"],
  "series": [
    { "name": "Weekdays (days 2 to 15)", "values": [10, 4, 6] },
    { "name": "Weekend days (days 2 to 15)", "values": [4, 10, 0] },
    { "name": "Opening and closing days", "values": [2, 3, 0] }
  ]
}
```

**Ask:** Which block of days brings in the most ad revenue?

- [ ] The opening and closing days, since they draw the biggest audiences.
- [x] Weekday prime time and the weekends tie at $320M each, with weekday non-prime close behind at $240M.
- [ ] Weekday non-prime, since it has the most hours.

**Why:** Weekday prime is 40 hours at $400k a spot, and weekends are 40 hours at $400k too. The ceremonies only add
$48M. Revenue sits in the 14 days of events, not the ceremonies.

## Math

**Ask:** Ad revenue is $928M. Production costs $482M and lost programming costs $146M. The money arrives in four
years at a 10% discount rate. What is the deal worth today?

- [ ] About $146M
- [x] About $205M (about $200M if you round 1.1^4 to 1.5)
- [ ] About $300M
- [ ] About $634M

**Work:** Revenue: weekday prime 10 × 4 × 20 × $400k = $320M, weekday non-prime 10 × 6 × 20 × $200k = $240M,
weekends 4 × 10 × 20 × $400k = $320M, ceremonies 2 × 3 × 20 × $400k = $48M. Total $928M. Lost programming:
(2 × 3 + 14 × 10) hours × $1M = $146M. Profit = $928M − $482M − $146M = $300M. Discount: 1.1^4 = 1.4641, so
$300M ÷ 1.4641 ≈ $205M. The casebook rounds the factor to 1.5 and gets $200M.

## Brainstorm

**Ask:** What could make the rights worth more, or less, than the NPV?

- **Upside:** new viewers who stay with the network, prestige, airtime to promote our other shows, sponsor tie-ins and
  product placement.
- **Downside:** weak ratings that force cheaper ads, cost overruns, a boycott or a cancelled Games.
- **Bidding:** how much rivals value the rights, and whether losing them hands a rival those viewers.

## Recommendation

- [x] Bid about $200M. That's the value of the ad profit today. The extra upside (new viewers, prestige, promoting
  our shows) gives some room to go a little higher if rivals push, but each step above $200M needs a clear reason.
- [ ] Bid $300M. That's the profit the Games will earn, and the prestige is worth it.
- [ ] Bid $928M to be sure we win. The Olympics bring in nearly a billion dollars of ads.

**Why:** The profit is $300M, but it arrives four years from now, so it's worth about $200M today. Bidding the full
revenue ignores costs. Bidding the undiscounted profit ignores the time value of money.

**Risks:** ratings that miss forecasts, production cost overruns, and overpaying in a heated auction.

**Next steps:** size the intangible benefits, study what rivals might bid, and test how much ad rates would need to
fall to wipe out the value.
