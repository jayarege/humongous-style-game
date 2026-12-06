---
id: apartment_co
title: Apartment Co.
source: NYU Stern 2025-26, page 164
type: Profitability
industries: [pe, utilities]
difficulty: Medium
led_by: interviewee
---

# Apartment Co.

## Prompt

Apartment Co. owns and runs 10 affordable apartment buildings, built between 1975 and 1990, across three New York
boroughs. Its only on-site staff are doormen. It leases from a central Manhattan office and uses an outside
maintenance contractor whose contract is up for renewal soon. Over three years it spent $5M upgrading kitchens,
bathrooms and floors, and half its buildings added basement washers and dryers. Demand and rents went up, but profit
hasn't. How can Apartment Co. raise long-term profit?

## Clarifying answers

Give these only if the candidate asks.

- **Revenue:** rent only. Vending and laundry income is tiny.
- **Buildings:** 50 units each. 5 in Manhattan, 3 in Brooklyn, 2 in Queens. All fully owned, no loans.
- **Maintenance:** a contracted staff of 30.
- **Tenants:** mostly young working professionals.
- **Goal:** long-term profit. Spending now is fine if it pays back over time.

## Framework

Pick 3:

- [x] What is happening to revenue? (occupancy, rent levels, yearly rent increases)
- [x] Which costs are rising? (utilities, maintenance, management, taxes, depreciation)
- [x] How does the market compare? (rival rents, what's included in leases, whether profits are falling for everyone)
- [ ] Should Apartment Co. buy more buildings? *It isn't expanding, and more buildings don't fix the margin.*
- [ ] How much do the laundry machines earn? *Laundry income is negligible.*
- [ ] Should it convert the buildings to luxury condos? *Breaks its affordable model and isn't the question.*

## Key facts

- Since 2017, rent includes utilities, to stay competitive. That is why occupancy costs jumped.
- Depreciation jumped too, but that's the recent $5M of upgrades, not an operating problem.
- Two ways to cut electricity: LED lighting (50,000 bulbs, $30 each, 100 kWh saved per bulb a year, 10-year life) or
  rooftop solar (40 × 40 ft of usable roof per building, $200 per square foot installed, 400 kWh saved per square
  foot a year, 20-year life).
- Use the 2018 electricity price of $0.15 per kWh. Gas and water spend per apartment stayed flat from 2016 to 2018.

## Exhibit 1: Financials ($ thousands)

```chart
{
  "kind": "table",
  "categories": ["2016", "2017", "2018"],
  "series": [
    { "name": "Tenant rent", "values": [17000, 20000, 20500] },
    { "name": "Property management", "values": [5000, 5300, 5400] },
    { "name": "Repair and maintenance", "values": [2000, 2000, 2100] },
    { "name": "Property taxes", "values": [800, 800, 800] },
    { "name": "Occupancy (utilities, insurance)", "values": [1200, 1900, 2000] },
    { "name": "Depreciation", "values": [300, 1000, 1000] },
    { "name": "Total costs", "values": [9300, 11100, 11600] }
  ]
}
```

**Ask:** Where should you dig in?

- [x] Occupancy costs, which jumped from $1.2M to $1.9M in 2017 when rent started to include utilities. That is the
  cost the company can actually manage down.
- [ ] Depreciation, since it more than tripled.
- [ ] Property taxes, the biggest fixed cost.

**Why:** Profit went from $7.7M to $8.9M and then stalled, and the margin slipped from about 45% to 43%. Depreciation
is just the upgrades being written off. Utilities are a real, ongoing cash cost.

## Exhibit 2: Electricity price ($ per kWh)

```chart
{
  "kind": "line",
  "categories": ["2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018"],
  "series": [{ "name": "Price per kWh", "values": [0.08, 0.14, 0.15, 0.07, 0.09, 0.21, 0.12, 0.08, 0.15] }],
  "unit": { "prefix": "$", "decimals": 2 }
}
```

## Math

**Ask:** How many years does rooftop solar take to pay back across all 10 buildings?

- [ ] About 2 years
- [x] About 3.3 years
- [ ] About 5 years
- [ ] About 20 years

**Work:** Roof area: 40 × 40 = 1,600 sq ft × 10 buildings = 16,000 sq ft. Cost: 16,000 × $200 = $3.2M. Savings:
16,000 × 400 kWh = 6.4M kWh × $0.15 = $960K a year. Payback: $3.2M ÷ $960K ≈ 3.3 years. For comparison, LEDs cost
50,000 × $30 = $1.5M and save 50,000 × 100 × $0.15 = $750K a year, a 2-year payback.

## Brainstorm

**Ask:** How could Apartment Co. cut its utility bill?

- **Use less:** nudge tenants to turn off lights and AC, reward the lowest users.
- **Better equipment:** efficient lighting, automatic switches, building upgrades.
- **Make its own:** solar panels.
- **By utility:** separate ideas for water, gas and electricity.

## Recommendation

- [x] Install solar panels, and do LEDs too if cash allows (the buildings carry no debt). Solar saves $960K a year
  and about $16M net over its 20-year life. LEDs pay back in 2 years and save about $6M net over 10 years. Pilot in
  one building first.
- [ ] Do only the LEDs, because a 2-year payback beats 3.3 years.
- [ ] Stop including utilities in rent to push the cost back onto tenants.

**Why:** The question is long-term profit, so total savings matter more than the fastest payback. Solar saves more
each year and for twice as long. Dropping utilities from rent undoes a move made to stay competitive.

**Risks:** electricity prices swing a lot (from $0.07 to $0.21 since 2010), high upfront costs, tenants taking bulbs,
and other uses for the cash.

**Next steps:** get quotes from solar and lighting suppliers, check tax credits, line up installers, and pilot in one
building to confirm the savings.
