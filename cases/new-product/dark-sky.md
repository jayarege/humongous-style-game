---
id: dark_sky
title: Dark Sky
source: Kellogg 2020, page 55
type: New Product and Launch
industries: [manufacturing]
difficulty: Medium
led_by: interviewer
---

# Dark Sky

## Prompt

Dark Sky is a small maker of remotely piloted aircraft that collect data. Its only product, the Assessor, was first
built to study the weather. The US military now buys it for surveillance and scouting missions. The Assessor makes
money, but sales have gone flat. How can Dark Sky grow?

## Clarifying answers

Give these only if the candidate asks.

- **Customer and price:** the US military is the only customer, on a cost-plus-fixed-fee contract. It is up for
  renewal, and the military has agreed to a small inflation price increase.
- **Company:** it has spare factory capacity, but it is too small to buy rivals.
- **Product:** the aircraft launches from a catapult, so it works from ships or rough ground like desert and
  mountains. Dark Sky has other prototypes designed but sells only the Assessor.
- **Competition:** about 20 other makers of unmanned aircraft.

## Framework

Pick 3:

- [x] How has revenue grown, and what is driving the slowdown? (units, price, one customer)
- [x] Which new products could we sell, and how much would each bring in? (units, price, which branch buys)
- [x] What would a new product take away from the Assessor, and what does it cost to launch? (cannibalization,
  capacity, payback)
- [ ] Should Dark Sky buy a competitor to grow? *It is too small to acquire anyone.*
- [ ] How can Dark Sky cut its factory costs? *On a cost-plus contract, cost cuts don't drive growth.*
- [ ] What is the weather research market worth? *The military is the buyer now; this ignores the real customer.*

## Key facts

- The Assessor sold for $100,000 a unit through 2019. Revenue went from $0.5M in 2015 to $5M in 2019, then went flat.
- With the new contract, the Assessor will sell for $110,000 in 2020. Without a new product, Dark Sky expects to
  sell 50 of them.
- Dark Sky can keep making the Assessor and add one new aircraft. Three prototypes are ready (see Exhibit 2).
- On a cost-plus contract, every aircraft earns about the same profit, so selling more units is what matters.

## Exhibit 1: Assessor revenue ($M)

```chart
{
  "kind": "line",
  "categories": ["2014", "2015", "2016", "2017", "2018", "2019"],
  "series": [{ "name": "Revenue", "values": [null, 0.5, 2.0, null, null, 5.0] }],
  "unit": { "prefix": "$", "suffix": "M", "decimals": 1 },
  "note": "2014 sits below $0.5M. 2017 and 2018 sit just under $5M, so growth stalled after 2017."
}
```

Show this when the candidate asks about revenue. At $100,000 a unit, 2019 was 50 aircraft, and revenue grew 900%
from 2015 to 2019.

## Exhibit 2: New aircraft forecast for 2020

Show this when the candidate asks about new products. Give the last column only if they ask about cannibalization.

```chart
{
  "kind": "table",
  "categories": ["Navy units", "Army units", "Price per aircraft", "Assessor sales lost"],
  "series": [
    { "name": "SeaBird", "values": ["50", "none", "$220,000", "40%"] },
    { "name": "SandBird", "values": ["none", "60", "$210,000", "70%"] },
    { "name": "JointBird", "values": ["38", "52", "$180,000", "90%"] }
  ]
}
```

**Ask:** Before doing the math, what should you watch for?

- [x] The new aircraft eat into Assessor sales, and the one with the most units (JointBird) also takes the most, so
  compare total revenue, not new product revenue alone.
- [ ] SeaBird has the highest price, so it must bring in the most revenue.
- [ ] Only JointBird sells to two branches, so the other two can be ruled out right away.

**Why:** Cannibalization ranges from 40% to 90% of Assessor units. Strong candidates spot it before running any
revenue numbers.

## Math

**Ask:** What is Dark Sky's total 2020 revenue if it launches JointBird? (90 JointBirds at $180,000; Assessor sales
drop 90% from 50 units at $110,000)

- [ ] $16.2M
- [x] $16.75M
- [ ] $14.3M
- [ ] $21.7M

**Work:** JointBird: 38 + 52 = 90 units × $180,000 = $16.2M. Assessor: 50 × 10% = 5 units × $110,000 = $0.55M.
Total = $16.75M. For comparison, SeaBird gives $11M + 30 × $110,000 = $14.3M, and SandBird gives $12.6M + 15 ×
$110,000 = $14.25M. Ignoring cannibalization would wrongly show $21.7M for JointBird.

## Brainstorm

**Ask:** Besides 2020 revenue, what else should drive the choice of aircraft?

- **Speed:** how fast can each one go into production? Could a second new model follow a year later?
- **Cost and payback:** how much does tooling up for each aircraft cost, and how long until it pays back?
- **Portfolio:** with JointBird, only $0.55M of Assessor revenue is left. Is it worth keeping that line running?
- **Customers:** selling to both the Navy and the Army spreads the risk of depending on one buyer.

## Recommendation

- [x] Launch JointBird. Even after it takes 90% of Assessor sales, it brings total 2020 revenue to about $16.75M, the
  most of the three options and more than triple today's $5.5M. It also adds a second military branch. Before
  committing, check launch cost, payback and whether the Assessor line is still worth keeping.
- [ ] Launch SeaBird. It has the highest price per aircraft and takes the fewest Assessor sales, so it protects the
  base business.
- [ ] Skip new products and push for a bigger price increase on the Assessor, since there is spare capacity and
  costs are covered anyway.

**Why:** On a cost-plus contract, profit follows units sold, so total revenue after cannibalization is the right test.
SeaBird protects the Assessor but ends up $2.45M lower. The military has already set the price increase.

**Risks:** launch costs and payback are unknown, rivals may respond, and nearly retiring the Assessor puts more
weight on one new product.

**Next steps:** check production timing and tooling cost for JointBird, decide whether to keep the Assessor line, and
look at adding a second new model later.
