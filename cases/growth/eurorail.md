---
id: eurorail
title: EuroRail
source: Michigan Ross 2022, page 132
type: Growth and Revenue
industries: [airline, restaurant]
difficulty: Hard
led_by: interviewee
---

# EuroRail

## Prompt

EuroRail runs luxury trains across Europe. Tourists book a 24-hour trip on a hotel on wheels, with a ballroom, spa,
hot tub and bar on board. The trains are full every day of the year. It's the end of 2022, and EuroRail wants to
raise revenue quickly in 2023. What should it do?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** at least €44M of extra revenue in 2023. Current revenue is €365M, so that's about 12% growth.
- **Price:** about €100 per person per trip on average. If asked about tiers, show Exhibit 1.
- **Fleet:** 20 trains, full, 365 days a year (fine to use 360).
- **Demand:** luxury demand exactly fills the luxury cabins. Economy demand is so high that EuroRail turns people
  away every day.
- **Competition:** none.
- **Not possible in a year:** new trains, new routes, or extra coaches (the engines can't pull more).

## Framework

Pick 3:

- [x] Can we raise what each passenger pays? (prices by tier, cabin mix, onboard sales)
- [x] What new revenue streams could we add on board? (casino, ads, luxury brand partners)
- [x] Which ideas can deliver within one year, given the trains are already full?
- [ ] How do we cut fuel and staff costs? *The goal is revenue, not cost.*
- [ ] How do we market to attract more passengers? *The trains are already full, so more demand adds nothing.*
- [ ] Should EuroRail buy a rival or add new routes? *There are no rivals, and new trains or routes can't happen within a year.*

## Key facts

- Each train has 10 economy and 10 luxury coaches, each with 10 cabins of 2 passengers: 200 economy and 200 luxury
  passengers per trip.
- Tickets: economy €75, luxury €125. Everyone spends about €25 on board. EuroRail won't raise prices more than 20%.
- The goal works out to about €6,111 of extra revenue per train per day (€44M ÷ 20 trains ÷ 360 days).
- Option: turn one economy coach into a casino. It earns €25 per passenger but takes 6 months to launch.

## Exhibit 1: How demand falls as price rises

From the consumer insights team.

```chart
{
  "kind": "line",
  "categories": ["0% price rise", "10% price rise", "20% price rise"],
  "series": [
    { "name": "Luxury: drop in demand", "values": [0, 5, 10] },
    { "name": "Economy: drop in demand", "values": [0, 15, 30] }
  ],
  "unit": { "suffix": "%" },
  "note": "Tickets: economy €75, luxury €125. Onboard spend: €25 per passenger in both. Max price rise: 20%."
}
```

**Ask:** Which price should EuroRail raise?

- [x] Luxury. A 20% rise loses only 10% of luxury demand, while the same rise in economy loses 30%.
- [ ] Economy. Economy is the turned-away segment, so it can take the biggest rise.
- [ ] Both by 20%, since both segments are full today.

**Why:** Luxury riders barely react to price, so raise luxury fares. The cabins that empty out can go to loyal
economy riders as free upgrades, which frees economy seats for the people being turned away.

## Math

**Ask:** EuroRail raises luxury fares 20%, loses 10% of luxury riders, and fills those cabins with economy riders
upgraded for free (still paying €75). How much extra ticket revenue does that add per train per day?

- [ ] €1,875
- [ ] €2,750
- [x] €3,500
- [ ] €6,111

**Work:** Today: 200 × €125 + 200 × €75 = €40,000. After: 180 luxury × €150 = €27,000, plus 220 economy-priced riders
× €75 = €16,500. Total €43,500, so €3,500 more. That's short of €6,111, so look for a new stream. A casino coach
earns 380 × €25 × 50% of the year = €4,750 but loses 20 economy riders × (€75 + €25) = €2,000, netting €2,750. Together:
€6,250 per train per day, about €45M a year.

## Brainstorm

**Ask:** What are the pros and cons of an onboard casino?

- **Pros:** big long-term revenue, a draw for all passengers, and a reason to justify higher luxury fares.
- **Cons:** gambling rules, the house can lose on bad days, big setup costs (security, cameras, dealers), and six
  months to launch.

## Recommendation

- [x] Raise luxury fares 20% and backfill the freed cabins with free upgrades for loyal economy riders (€3,500 per
  train per day), and turn one economy coach into a casino (€2,750 more). Together that's about €6,250 a day, or about
  €45M in 2023, clearing the €44M goal.
- [ ] Raise economy fares 20%. Economy riders are being turned away, so demand can absorb it.
- [ ] Order new trains and open new routes. More capacity is the only way to grow when every train is full.

**Why:** Luxury riders are the least price sensitive, so a luxury fare rise loses the fewest riders. The price rise
alone falls short, and the casino closes the gap within the year. New trains can't arrive in time.

**Risks:** riders may resent higher fares, high prices could tempt rivals into the market, and casinos are risky and
expensive.

**Next steps:** announce the casino with the fare change, research which games riders want, check gambling laws, and
hire designers to rebuild the coach.
