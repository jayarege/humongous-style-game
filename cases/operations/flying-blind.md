---
id: flying_blind
title: Flying Blind
source: Berkeley Haas 2025-26, page 93
type: Operations and Cost
industries: [airline, tech]
difficulty: Medium
led_by: interviewer
---

# Flying Blind

## Prompt

Oski Air is a mid-sized international airline with a strong presence in North America and Europe. Complaints about
mishandled bags are rising, and they're starting to hurt loyalty and its Net Promoter Score (NPS). The airline wants
to know how much this hurts customers, whether new bag tracking tech (RFID or UWB) can help, and what to do next.

## Clarifying answers

Give these only if the candidate asks.

- **Mishandled:** a bag that's delayed, lost or sent to the wrong place.
- **Rate:** 7.3 mishandled bags per 1,000 passengers, vs 4.5 for the industry.
- **Network:** hub-and-spoke, with hubs in Chicago, Frankfurt and Toronto.
- **Trials:** RFID was tested at the Toronto hub with good early results. UWB would need sensors across the whole
  terminal plus app integration.
- **Per hub:** about 1M bags a year (assume one bag per passenger). Each mishandled bag costs $100.
- **Impact:** RFID cuts mishandled bags by 30%, UWB by 50%.

## Framework

Pick 3:

- [x] How bad is the problem, and how much does it hurt customers? (rate vs industry, complaint types, NPS)
- [x] How do RFID and UWB compare? (accuracy, rollout speed, fit with our hubs, customer visibility)
- [x] Does each one pay off, and what could go wrong? (tag and setup costs vs savings, staff adoption, disruption)
- [ ] Should Oski Air cut checked-bag fees to win back customers? *Doesn't fix bags going missing.*
- [ ] Should Oski Air add new routes in Asia? *Expansion won't fix a baggage problem at today's hubs.*
- [ ] How do we lower jet fuel costs? *A different cost problem.*

## Key facts

- Delayed bags make up 44% of complaints. Lost bags are only 15% but take the longest to resolve (36 hours).
- Customers with a lost bag give an NPS of −44, compared with +45 when nothing goes wrong.
- RFID tags cost about $0.15 each, plus $250k of hub equipment that lasts 5 years: about $200k a year per hub.
- UWB tags cost about $3 each, plus $1M of hub equipment over 5 years: about $3.2M a year per hub.

## Exhibit 1: Complaints last quarter

```chart
{
  "kind": "table",
  "categories": ["Complaints", "Share", "Hours to resolve"],
  "series": [
    { "name": "Delayed bags", "values": [3100, "44%", 18] },
    { "name": "Lost bags", "values": [1050, "15%", 36] },
    { "name": "Mishandled transfers", "values": [1200, "17%", 24] },
    { "name": "Other (delays, damage)", "values": [1700, "24%", 12] },
    { "name": "Total", "values": [7050, "100%", ""] }
  ]
}
```

**Ask:** What stands out?

- [x] Bag problems drive most complaints. Delays are the most common, and lost bags take twice as long to resolve.
- [ ] "Other" issues are the real problem, since they're nearly a quarter of complaints.
- [ ] Lost bags are rare, so they can be ignored.

**Why:** Delayed, lost and misrouted bags add up to about 76% of complaints. Lost bags are rarer but take 36 hours to
fix and do the most damage to loyalty, as Exhibit 2 shows.

## Exhibit 2: NPS by customer experience

```chart
{
  "kind": "bar",
  "categories": ["On time, no bag issue", "On time, small bag delay", "Late flight and bag delay", "Lost bag"],
  "series": [{ "name": "NPS", "values": [45, 12, -10, -44] }]
}
```

## Exhibit 3: RFID vs UWB

```chart
{
  "kind": "table",
  "categories": ["RFID", "UWB"],
  "series": [
    { "name": "Cost per bag tag", "values": ["$0.10 to $0.20", "$2.50 to $3.50"] },
    { "name": "Hub equipment (5-year life)", "values": ["$250k per hub", "$1M per hub"] },
    { "name": "Accuracy", "values": ["Low to medium (read zones)", "High (real time, under 1 meter)"] },
    { "name": "Time to deploy", "values": ["3 to 6 months", "12 to 18 months"] },
    { "name": "Customer can track bag", "values": ["No, back end only", "Yes, live in an app"] },
    { "name": "Works across airports", "values": ["Good", "Limited, needs local equipment"] }
  ]
}
```

## Math

**Ask:** A hub handles 1M bags a year at 7.3 mishandled per 1,000. RFID cuts that by 30%, each mishandled bag costs
$100, and RFID costs about $200k a year per hub. What's the net yearly benefit per hub?

- [ ] About −$2.8M
- [x] About +$20k
- [ ] About +$150k
- [ ] About +$220k

**Work:** 7.3 × 30% ≈ 2.2 fewer mishandled bags per 1,000. 2.2 × 1,000 × $100 ≈ $220k saved (exactly $219k). Cost:
1M × $0.15 = $150k of tags + $250k ÷ 5 = $50k of equipment = $200k. Net ≈ +$20k a year before any loyalty gain.
UWB saves 7.3 × 50% × 1,000 × $100 = $365k but costs $3.2M, a loss of about $2.8M per hub.

## Brainstorm

**Ask:** What are the risks of rolling out new tracking tech?

- **Financial:** upfront cost, rosy assumptions, surprise maintenance.
- **Operational:** staff skills and training, disruption during rollout, change fatigue, union pushback.
- **Technology:** working with partner airlines and older airports, data privacy, reliability.
- **Market:** brand damage if it fails, rivals moving first.

## Recommendation

- [x] Roll out RFID across the hubs, starting by expanding the Toronto trial. It roughly pays for itself, cuts
  mishandled bags 30%, and deploys in months. Save UWB for a later premium offering.
- [ ] Deploy UWB at every hub. It's the most accurate and lets customers track bags live in an app.
- [ ] Do nothing new and retrain baggage staff. The tech costs more than it saves.

**Why:** RFID is cheap, fast and already tested, and the loyalty gains from fewer lost bags come on top of its small
cash benefit. UWB loses about $2.8M per hub a year, which only brand value could justify.

**Risks:** older or third-party airports like Frankfurt may be harder to equip, results depend on scanning
discipline, and RFID gives customers no live tracking.

**Next steps:** extend the pilot to Chicago and Frankfurt with clear tracking of scan rates, train ground staff, and
tell customers about the improvement.
