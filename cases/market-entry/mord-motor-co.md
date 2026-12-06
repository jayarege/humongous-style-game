---
id: mord_motor_co
title: Mord Motor Co
source: NYU Stern 2025-26, page 200
type: Market Entry
industries: [automotive]
difficulty: Medium
led_by: interviewer
---

# Mord Motor Co

## Prompt

Mord Motor Company, an international carmaker, grew US sales and market share fast for 10 years, but profit stalled
during the pandemic. Leadership thinks remote work and the move from cities to suburbs, where people need cars, can
help. The CEO wants a plan to get the company back on track.

## Clarifying answers

Give these only if the candidate asks.

- **Company:** mid-sized, $25B market value, headquartered in Detroit. It owns its whole supply chain and sells only
  through its own dealerships.
- **Market:** fragmented. Gas-powered car sales are flat, while electric vehicles (EVs) grow about 10% a year with
  only a few big players.
- **Products:** Mord competes in every segment and has two promising EV models in development.
- **Out of scope:** used-car sales and licensing costs.

## Framework

Pick 3:

- [x] How big is the US EV market, how fast is it growing, and who competes? (luxury vs economy buyers)
- [x] Which new models could win, and what would they earn? (price, predicted sales, unit costs, fixed costs)
- [x] Can Mord do it? (cash, factory changeover, EV know-how, charging access, regulation)
- [ ] How can Mord sell more used cars? *Used-car sales are out of scope.*
- [ ] Should Mord cut its gas-car prices? *Price cuts in a flat market don't fix the stall.*
- [ ] How much should Mord pay to license its brand? *Licensing is out of scope.*

## Key facts

- Market size: about 100M US households replace a car every 5 years, so 20M cars a year. 20% would choose an EV, so
  4M. Three-quarters want an economy EV at about $40K and a quarter a luxury EV at about $100K. That is about $220B.
- Mord is short of cash, so it can build only one of its two EV models. Both models' R&D is already spent.
- Model X: a luxury EV at $160K, about 10,000 sales a year. Model Y: an economy EV at $50K, about 30,000 a year.
- Rival models cluster in two groups: many at $30K to $40K, including the best seller at about 80,000 a year, and
  others from about $80K up to $160K.

## Exhibit 1: Costs of the two models

```chart
{
  "kind": "table",
  "categories": ["Model X", "Model Y", "Paid"],
  "series": [
    { "name": "Raw materials", "values": ["$115K", "$30K", "Per car"] },
    { "name": "Labor and assembly", "values": ["$10K", "$10K", "Per car"] },
    { "name": "Distribution", "values": ["$50M", "$40M", "Per year"] },
    { "name": "Marketing", "values": ["$40M", "$30M", "Per year"] },
    { "name": "SG&A", "values": ["$10M", "$10M", "Per year"] },
    { "name": "R&D", "values": ["$250M", "$50M", "One time, already spent"] }
  ]
}
```

**Ask:** What stands out?

- [x] Model X earns $35K on each car ($160K price vs $125K cost), while Model Y earns only $10K ($50K vs $40K). X needs
  far fewer sales to make money.
- [ ] Model Y is cheaper to build, so it must be more profitable.
- [ ] Model X's $250M of R&D makes it the worse choice.

**Why:** Compare profit per car, then scale by volume and subtract the yearly fixed costs. R&D is already spent for
both, so it shouldn't drive the choice.

## Exhibit 2: Predicted sales vs price

A scatter of rival EVs by price and predicted yearly sales, with Model X at $160K and about 10,000 sales, and Model Y
at about $50K and about 30,000 sales. Economy rivals at $30K to $40K show the strongest sales. Model Y sits in a gap
between the economy group and the $80K to $100K group.

## Math

**Ask:** Counting all $300M of R&D already spent on both models, how long does each take to break even?

- [x] Model X about 1.2 years, Model Y about 1.4 years
- [ ] Model X about 1.0 year, Model Y about 0.25 years
- [ ] Model X about 1.2 years, Model Y about 1.5 years
- [ ] Both about 3 years

**Work:** Model X: $35K × 10,000 = $350M of contribution, less $100M of yearly fixed costs = $250M a year. $300M ÷
$250M = 1.2 years. Model Y: $10K × 30,000 = $300M, less $80M = $220M a year. $300M ÷ $220M ≈ 1.4 years. (The casebook's
solution uses $60M for Model Y's distribution, which gives $200M a year and 1.5 years, but its own exhibit shows
$40M. Its 0.5-year figure for Model Y's own R&D is also off: $50M ÷ $200M is 0.25 years.)

## Brainstorm

**Ask:** Mord is short of cash and wary of a new industry. What would you weigh before entering EVs?

- **Money:** loans, cash, factory and equipment changeover, training.
- **Market:** how crowded each segment is, what makes Mord's cars different (self-driving features?).
- **Customers:** price sensitivity, ESG interest, access to charging.
- **Outside:** regulatory approvals and safety standards.

## Recommendation

- [x] Build Model X. It earns $250M a year vs Model Y's $220M and pays back all R&D sooner (1.2 vs about 1.4 years),
  while a luxury model lifts the brand. Test the $160K price with buyers first, since few rivals sell well that high.
- [ ] Build Model Y. Only its own $50M of R&D needs paying back, so it breaks even in a few months.
- [ ] Build neither. The EV market is too crowded for a cash-strapped company.

**Why:** Both R&D budgets are already spent, so the choice is about future profit, and Model X makes more each year.
Model Y looks fast only if you ignore money already gone. With a $220B market growing quickly, staying out means falling
further behind.

**Risks:** a crowded EV field, Mord's limited EV experience, and a high price that may not hit 10,000 sales.

**Next steps:** survey buyers on Model X and Model Y against rival models, pressure-test the sales forecasts, and plan
scale savings in production.
