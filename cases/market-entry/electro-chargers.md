---
id: electro_chargers
title: Electro Chargers
source: Wharton 2025, page 82
type: Market Entry
industries: [automotive, energy]
difficulty: Medium
led_by: interviewee
---

# Electro Chargers

## Prompt

Electro Chargers makes battery swap stations for electric cars. Instead of plugging in, drivers pull in when their
battery is nearly empty (under 10%) and swap it for a charged one. The company wants to enter a new US city. Which city
should it pick, and how much fixed investment will it need through 2030 to build a swap network there?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** pick the city with the most potential swappable EVs, then estimate fixed investment to 2030.
- **Today:** the company already operates in Boston. The shortlist is New York, Washington DC, Seattle, Miami and
  Atlanta.
- **Business:** a swap takes about as long as filling a gas tank.
- **Technology:** batteries only fit passenger cars built for swapping, but they work with any swappable model.

## Framework

Pick 3:

- [x] Which city has the most demand? (EVs today, share that are swappable, growth to 2030)
- [x] How hard is each city to win? (competitors, policy support, gas car mileage vs EVs)
- [x] What will the network cost, and can we run it? (stations needed, setup, rent, team, overhead)
- [ ] Should Electro Chargers build its own electric car? *A different business entirely.*
- [ ] How do we cut costs in Boston? *The question is about a new city.*
- [ ] Should it sell home chargers instead? *Swap stations are the product. Home charging is the alternative it
  competes with.*

## Key facts

- Swappable EVs in 2030 = EVs today × share swappable × (1 + growth to 2030).
- Swappable EVs get the equivalent of about 21 miles per gallon. Gas costs the same in every city.
- The COO says every 100 cars need 10 swap stations, and expects a 10% market share by 2030.
- Each station costs $55,000 to set up and $5,000 a year in rent from 2030. The operations team costs $4M and overhead
  (maintenance, contracts) $2M over 2025 to 2030.

## Exhibit 1: Shortlisted cities

```chart
{
  "kind": "table",
  "categories": ["EVs today", "Swappable", "Growth 2025-30", "Swappable EVs in 2030", "Competitors", "Policy support", "Gas car mileage"],
  "series": [
    { "name": "New York", "values": ["60,000", "8%", "100%", "9,600", 5, "Medium", "15 mpg"] },
    { "name": "Washington DC", "values": ["20,000", "5%", "80%", "1,800", 5, "Medium", "20 mpg"] },
    { "name": "Seattle", "values": ["30,000", "12%", "100%", "7,200", 4, "High", "24 mpg"] },
    { "name": "Miami", "values": ["30,000", "5%", "150%", "3,750", 4, "Medium", "10 mpg"] },
    { "name": "Atlanta", "values": ["15,000", "6%", "80%", "1,620", 2, "Low", "20 mpg"] }
  ],
  "note": "Swappable EVs match about 21 mpg. The casebook gives gas mileage as gallons per mile (1/15 = 15 mpg)."
}
```

**Ask:** Which city should Electro Chargers enter?

- [x] New York: the most swappable EVs by 2030 (9,600), and its gas cars get only 15 mpg, so drivers gain by switching.
- [ ] Seattle: it has high policy support and fewer competitors.
- [ ] Atlanta: it has only two competitors, so it's easiest to win.

**Why:** DC and Atlanta have too little demand. Seattle's gas cars already beat the EVs' 21 mpg, so drivers have little
reason to switch. New York has the most demand and a big fuel saving, which outweighs more competitors. Miami is the
runner-up.

## Math

**Ask:** New York will have 9,600 swappable EVs by 2030. With 10 stations per 100 cars and a 10% share, how much fixed
investment does the network need? (Setup $55k per station, first-year rent $5k per station, team $4M, overhead $2M.)

- [ ] About $5.5M
- [x] About $12M
- [ ] About $16M
- [ ] About $53M

**Work:** Stations = 9,600 × 10/100 × 10% = 96, call it about 100. Setup = 100 × $55k = $5.5M. Rent = 100 × $5k =
$0.5M. Plus $4M team and $2M overhead. Total ≈ $12M (about $11.8M using exactly 96 stations).

## Brainstorm

**Ask:** What else should Electro Chargers consider before entering?

- **Business:** capital to invest, knowing the city (rules, culture, geography), competitive edge, how ready drivers
  are to switch, brand awareness, hiring and managing a local team, app and tech upgrades.
- **Entry:** timing, a pilot first, central vs local control, risks like flooding.

## Recommendation

- [x] Enter New York and budget about $12M of fixed investment through 2030 for about 100 stations. It has the most
  swappable EVs by far, and low gas mileage gives drivers a reason to switch. Pilot first and build an edge against
  five rivals.
- [ ] Enter Seattle. Strong policy support and fewer rivals make it the safest choice.
- [ ] Enter Miami. Its EV fleet is growing fastest (150%).

**Why:** Demand decides it: New York's 9,600 swappable EVs are a third more than Seattle's and over 2.5 times Miami's.
Seattle's efficient gas cars weaken the case for switching.

**Risks:** heavy competition, and slow government approvals.

**Next steps:** design the entry strategy and run a pilot before building the full network.
