---
id: money_bank_call_center
title: Money Bank Call Center
source: Kellogg 2020, page 144
type: Operations and Cost
industries: [finserv]
difficulty: Medium
led_by: interviewer
---

# Money Bank Call Center

## Prompt

Our client is a large global financial services firm. It runs a 24 hour customer helpline from call centers in New
York and Paris. It just bought Firm B, a small firm, to reach a new region. Firm B offers some of the same services and
runs its call center in the Philippines. What should the client's call center strategy be from here?

## Clarifying answers

Give these only if the candidate asks.

- **Client:** offers a full range of financial services to individuals and small organizations.
- **Firm B:** started 5 years ago and still run by its founders.
- **Staff:** new hires are college graduates who know basic financial products. They must speak English and several
  European languages.
- **Rules:** laying people off in Paris is very hard and expensive. The Philippines government welcomes investment and
  offers big tax breaks.
- **Capacity:** all three centers are full, but there is space to expand. Treat overhead as variable.

## Framework

Pick 3:

- [x] How do the three centers compare on cost and efficiency? (calls per employee, cost per call)
- [x] What would moving calls cost and save, including one-time costs? (severance, hiring, training, expansion)
- [x] What are the people, service and reputation risks? (talent, language skills, customers, Firm B's culture)
- [ ] How can the client sell more products to Firm B's customers? *A revenue question. This case is about call
  center cost.*
- [ ] Should the client sell Firm B? *It was just bought to reach a new region.*
- [ ] Should calls move to an automated chatbot? *Not among the options, and it skips the location comparison.*

## Key facts

- Today the three centers cost $9.6M a year in total and handle 1.3M calls.
- The Philippines handles calls at half New York's rate per employee.
- Moving every call to the Philippines carries a one-time cost of $5M (severance in New York and Paris, plus expanding
  the Philippines site). The client wants payback within 2 years and won't budge.
- New York's best practices could be brought to the Philippines in 3 to 6 months. Better equipment would double
  overhead per call there.

## Exhibit 1: Call center results, 2010

```chart
{
  "kind": "table",
  "categories": ["Calls a year", "Cost per employee", "Overhead a year", "Employees"],
  "series": [
    { "name": "New York", "values": ["600,000", "$50,000", "$450,000", "75"] },
    { "name": "Paris", "values": ["400,000", "$50,000", "$600,000", "60"] },
    { "name": "Philippines", "values": ["300,000", "$20,000", "$300,000", "75"] }
  ]
}
```

**Ask:** What stands out?

- [x] The Philippines is cheapest per call ($6 vs. $7 in New York and $9 in Paris), but each worker handles only 4,000
  calls a year, half of New York's 8,000.
- [ ] Paris is the most efficient center since it has the fewest employees.
- [ ] New York is the most expensive per call, so it should close first.

**Why:** Cheap labor hides low productivity. If the Philippines matched New York's 8,000 calls per worker, its cost
advantage would grow a lot.

## Math

**Ask:** If all 1.3M calls move to the Philippines at today's productivity (4,000 calls per worker, $20,000 per
worker, $1 of overhead per call), what is the new yearly cost?

- [ ] $5.8M
- [x] $7.8M
- [ ] $8.6M
- [ ] $9.6M

**Work:** 1.3M ÷ 4,000 = 325 workers (250 more than today). 325 × $20,000 = $6.5M, plus $1.3M overhead = $7.8M. That
saves $1.8M a year, only $3.6M over 2 years, less than the $5M one-time cost. If the Philippines reached 8,000 calls
per worker: 1.3M ÷ 8,000 = 162.5 workers (about 160) × $20,000 = $3.2M, plus doubled overhead of $2.6M = $5.8M. That
saves $3.8M a year and pays back the $5M in about 1.3 years.

## Brainstorm

**Ask:** What could go wrong with moving everything to the Philippines?

- **People:** can the client hire enough skilled, multilingual staff fast enough?
- **Service:** will customers notice a drop in quality, and could rivals use it to win them?
- **Scale:** the site would more than double, straining training, systems and management.
- **Legal and reputation:** layoff rules in Paris and New York, and public reaction to large-scale offshoring.

## Recommendation

- [x] Move calls to the Philippines, but only after bringing New York's practices there to double productivity. That
  cuts yearly cost from $9.6M to about $5.8M and pays back the $5M one-time cost in about 1.3 years. Phase the move,
  protect service quality, and plan carefully for Paris layoffs.
- [ ] Move all calls to the Philippines right away. It is the cheapest center per call.
- [ ] Keep all three centers as they are, since the move doesn't pay back in 2 years.

**Why:** At today's productivity the move saves only $3.6M in 2 years, short of $5M. Fixing productivity first turns it
into a clear win. Standing still leaves the efficiency gap untouched.

**Risks:** hiring at speed, service quality, knowledge transfer, Paris labor rules, and public reaction.

**Next steps:** check the Philippines site and talent pool, set up the best-practice transfer, and plan a phased move.
