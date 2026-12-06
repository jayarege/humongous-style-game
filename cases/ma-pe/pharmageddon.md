---
id: pharmageddon
title: Pharmageddon
source: NYU Stern 2025-26, page 316
type: M&A and Private Equity
industries: [pharma, finserv]
difficulty: Hard
led_by: interviewee
---

# Pharmageddon

## Prompt

Our client is a Swiss drug holding company. It makes most of its drugs itself, but licenses many of its most
profitable ones from a smaller company, Technologene, and holds 26% of Technologene to keep exclusive rights to sell
its products. Overnight, one of the client's main rivals bought 20% of Technologene. Sharing Technologene with a rival
is too risky. Does the client have the resources to take control of Technologene?

## Clarifying answers

Give these only if the candidate asks.

- **Timing:** it's 9 a.m. and the client needs an answer by 4 p.m.
- **Control:** owning at least 51% gives control. Minority holders can be shut out of decisions.
- **Rival:** another European drug holding company, similar in every way, with different partners.
- **Budget:** the client can comfortably raise $24B to buy shares.
- **Rules:** no regulatory limits on the drugs or the share purchases.
- **Stakes:** nearly 20% of the client's revenue comes from Technologene products.

## Framework

Pick 3:

- [x] What is Technologene worth? (revenue, costs, cash flow, discount and growth rates)
- [x] How many shares does the client need, and can it afford them? (26% today vs 51%, the $24B budget)
- [x] Who would sell, at what price, and what could go wrong? (insiders, passive investors, the rival, talent leaving)
- [ ] Should the client build its own versions of Technologene's drugs? *Too slow for a 4 p.m. answer and doesn't
  address control.*
- [ ] How can the client cut its own manufacturing costs? *Not the question. This is about control of a partner.*
- [ ] Should the client sue the rival? *There are no regulatory or legal limits on the share purchase.*

## Key facts

- Use a 10% cost of capital and 5% growth. The client plans to hold Technologene forever.
- Technologene has 1B shares outstanding.
- An offer at the valuation was rejected: insiders say their scientists and engineers are undervalued.
- Shareholders other than the client: insiders (want to be paid fairly), passive investors such as mutual funds (will
  sell at market price), and the rival (wants influence). Passive investors can supply up to 24%.

## Exhibit 1: Technologene revenue and costs ($M)

```chart
{
  "kind": "table",
  "categories": ["Amount ($M)"],
  "series": [
    { "name": "Cancer drugs (4 products)", "values": [6800] },
    { "name": "Macular degeneration", "values": [700] },
    { "name": "Asthma", "values": [500] },
    { "name": "Growth hormone deficiency", "values": [300] },
    { "name": "Anti-clotting", "values": [200] },
    { "name": "Cystic fibrosis", "values": [300] },
    { "name": "Psoriasis", "values": [200] },
    { "name": "Cost of goods", "values": [3300] },
    { "name": "SG&A", "values": [400] },
    { "name": "Distribution", "values": [800] }
  ],
  "note": "The four cancer drugs earn $2,500M, $2,500M, $1,300M and $500M."
}
```

**Ask:** What stands out?

- [x] Revenue is $9B and costs $4.5B, a 50% margin, and cancer drugs make up about three-quarters of sales.
- [ ] Costs are too high, so Technologene must be struggling.
- [ ] The smaller drugs drive most of the value.

**Why:** $4.5B of yearly earnings (EBITDA) is the base for the valuation. Heavy reliance on cancer drugs is also why
the client cares so much.

## Exhibit 2: Asking price by seller

```chart
{
  "kind": "table",
  "categories": ["Price per share", "Their reason"],
  "series": [
    { "name": "Technologene insiders", "values": ["$110", "Our people are undervalued, and many may leave unless the whole deal is at $110"] },
    { "name": "Passive investors", "values": ["$95", "The price is up on news of the overnight purchase"] },
    { "name": "The rival", "values": ["$90", "That's what we paid overnight"] }
  ]
}
```

## Math

**Ask:** What is Technologene worth, and how much would the client need to reach 51% at that value?

- [ ] $45B, so $11.25B
- [x] $90B, so $22.5B
- [ ] $90B, so $45.9B
- [ ] $180B, so $45B

**Work:** Earnings: $9B − $4.5B = $4.5B. Value: $4.5B ÷ (10% − 5%) = $90B, or $90 a share. The client has 26%, so it needs
25% more: $90B × 25% = $22.5B, within the $24B budget. Control doesn't require buying all of it.

## Brainstorm

**Ask:** How would you choose which group to buy the 25% from?

- **Insiders:** keep the talent happy, but the most expensive.
- **Passive investors:** willing sellers near market price, but no say over staff.
- **The rival:** cheapest. Will it sell? Once the client reaches 51%, the rival's 20% gives it no influence, so selling
  is in its interest.

**Follow-up:** if buying below budget, how would you keep key staff? Retention bonuses, equity grants, and
non-financial steps like research freedom, paid for with the money saved.

## Recommendation

- [x] Buy 20% from the rival at $90 and 5% from passive investors at $95, about $22.75B, under budget. Use the roughly
  $1.25B left over for retention bonuses so key scientists stay.
- [ ] Pay insiders $110 for the full 25%. Keeping the talent is worth the extra cost.
- [ ] Walk away. Technologene is worth $90B and the client only has $24B.

**Why:** Buying 25% from insiders costs $110 × 1B × 25% = $27.5B, over budget. The client doesn't need 100%, only 51%.
The rival has every reason to sell once it can't block control. Buying 24% from passive investors plus 1% from
insiders also works ($23.9B) but uses the whole budget, leaving nothing for retention.

**Risks:** talent leaving if insiders feel undervalued, the rival refusing to sell, and financial strain if prices
rise.

**Next steps:** approach the rival quietly, line up passive sellers, design a retention plan, and start due diligence
and integration planning.
