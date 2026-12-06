---
id: wildcat_wings
title: Wildcat Wings
source: Kellogg 2020, page 243
type: Operations and Cost
industries: [airline]
difficulty: Medium
led_by: interviewer
---

# Wildcat Wings

## Prompt

Wildcat Wings is the third largest US airline by passengers. This week the CEO flew on its main rival, Phoenix Air, and
noticed that Phoenix no longer takes cash for food and drinks on board, only credit cards. Why did Phoenix go
card-only, and should Wildcat follow?

## Clarifying answers

Give these only if the candidate asks.

- **Cards:** about 99% of people buy their tickets by credit card, so everyone on board has one.
- **What's sold:** only food and alcoholic drinks.
- **Competition:** Phoenix is the only airline that has switched, but all the others are looking at it.
- **Rival:** treat Phoenix and Wildcat as identical in every way.
- **Cash customers:** going card-only will lose a third of today's cash buyers.

## Framework

Pick 3:

- [x] Revenue: how much do we sell on board, how much is cash, and how much would we lose?
- [x] Costs: what does handling cash cost compared with card fees?
- [x] Cash flow and other benefits: faster payment, less cash tied up, theft, speed of service
- [ ] Should Wildcat stop selling food on board? *Not the question, and it gives up revenue.*
- [ ] Should Wildcat match Phoenix's fares? *Fares have nothing to do with in-flight payment.*
- [ ] How do we grow the number of routes? *Doesn't help decide cash vs. card.*

## Key facts

- Cash takes 31 days to reach Wildcat's bank. It goes through flight attendants, lockboxes, cash handlers, a cash
  center and an armored car. Each flight also carries $50 in change.
- Card payments arrive within 24 hours.
- Both routes cost a 2% fee, so fees are a wash. Removing the cash process (5 cash handlers and 2 cash center staff at
  each airport) saves about $35 a flight.
- Wildcat has 50 planes.

## Exhibit 1: An average Wildcat flight (200 seats)

```chart
{
  "kind": "table",
  "categories": ["Share of seats", "Business travelers", "Leisure travelers", "Seats filled"],
  "series": [
    { "name": "First class", "values": ["25%", "100%", "0%", "100%"] },
    { "name": "Economy", "values": ["75%", "50%", "50%", "80%"] }
  ],
  "note": "Business travelers: 40% buy, $10 average. Leisure travelers: 25% buy, $5 average. Payment: 20% cash, 80% card."
}
```

**Ask:** Which group drives in-flight sales?

- [x] Business travelers: 110 per flight, buying more often and spending twice as much, bring in $440 of the $515.
- [ ] Leisure travelers, since economy has the most seats.
- [ ] First class only, since it is 100% full.

**Why:** Passengers per flight: 50 first class business, 60 economy business, 60 economy leisure. Business spend: 110 ×
40% × $10 = $440. Leisure: 60 × 25% × $5 = $75.

## Exhibit 2: Cash vs. card process

Cash: the flight attendant collects cash and makes change, drops it in a lockbox, ground staff collect the lockbox at
day's end, a cash center checks for fakes, and an armored car takes it to the bank. 31 days end to end, with a 2% fee.
Card: the attendant swipes the card on a wireless terminal, and a merchant service deposits the money. 24 hours end to
end, with a 2% fee.

## Math

**Ask:** Going card-only loses a third of cash buyers. How much revenue does Wildcat lose per flight?

- [ ] About $17
- [x] About $34
- [ ] About $103
- [ ] About $172

**Work:** Total sales: $440 + $75 = $515 a flight. Cash: 20% × $515 = $103. A third of that: $103 ÷ 3 ≈ $34 (the
casebook rounds to $35). That is about the same as the $35 saved per flight from cutting cash handling.

## Brainstorm

**Ask:** Beyond the per flight numbers, what else does card-only bring?

- **Cash flow:** money arrives about 30 days sooner, to invest, pay suppliers early for discounts, or pay down debt.
- **Working capital:** no $50 of change on each plane, and no cash lost to theft or damage.
- **Customers:** faster service, so fewer people in the back give up on ordering. People may also spend more when they
  pay by card.
- **New costs:** wireless connections to verify cards, and fraud.

## Recommendation

- [x] Go card-only. The lost cash sales (about $34 a flight) are matched by the $35 saved on cash handling, and the
  saving drops straight to profit while lost sales would have carried food costs. Add faster payment, less cash tied up,
  and quicker service, and the switch comes out ahead.
- [ ] Keep taking cash. Losing a third of cash buyers means lost revenue on every flight.
- [ ] Wait until other airlines switch, then decide.

**Why:** The revenue lost and cost saved roughly cancel, but the saving is pure profit and the cash flow and service
benefits tip the balance. Phoenix already has these gains, and waiting only delays them.

**Risks:** cash-only passengers may complain, and fraud or connection costs could rise.

**Next steps:** pilot card-only on a few routes, track sales per flight, and plan the wireless terminal rollout.
