---
id: semiconductor_profitability
title: Semiconductor Profitability
source: UCLA Anderson 2026-27, page 92
type: Profitability
industries: [tech, manufacturing]
difficulty: Medium
led_by: interviewer
---

# Semiconductor Profitability

## Prompt

Our client is one of the largest memory chip makers in the world. For twenty years it led the market with strong
profits, thanks to its technology and scale. Lately, profitability has dropped sharply even though sales volumes are
still high. Find the root causes and recommend how to restore healthy margins.

## Clarifying answers

Give these only if the candidate asks.

- **Products:** two kinds of memory chips: DRAM (working memory) and NAND (flash storage).
- **Customers:** 40% of revenue from the US, 30% from China, the rest from Europe, Korea and Japan. Buyers are server,
  PC and smartphone makers. Servers have grown into a major share of demand.
- **Industry:** every major rival's profits are falling too.
- **Competition:** DRAM is more profitable than NAND, but a new entrant is quickly winning DRAM share and pushing
  prices down.

## Framework

Pick 3:

- [x] Which products and customers drive the decline? (DRAM vs NAND, regions, segments)
- [x] What's happening to price and cost? (selling prices, volume, fixed and variable costs)
- [x] How has the market changed? (new entrants, supply vs demand, technology shifts)
- [ ] Should the client start making smartphones? *Moves into its own customers' business and doesn't fix margins.*
- [ ] How do we cut the marketing budget? *Too small to explain a margin collapse in a commodity business.*
- [ ] Should the client focus on NAND since DRAM is struggling? *NAND earns even less. DRAM is still the profit engine.*

## Key facts

- The client's DRAM market share fell most in China. NAND shares by region moved less.
- A new rival (supplier D) appeared in DRAM and took share, while the client's DRAM share fell. NAND shares barely
  changed.
- DRAM supply rose above demand in recent years and the gap keeps widening. NAND supply and demand stay close.
- The client is weighing a DRAM supply cut: DRAM sales would fall to $75B, and DRAM margin would recover to 15%.

## Exhibit 1: Profit margin and sales by product ($B)

```chart
{
  "kind": "table",
  "categories": ["Margin 201x", "Sales 201x", "Margin 202x", "Sales 202x"],
  "series": [
    { "name": "DRAM", "values": ["20%", "$31.5B", "11%", "$82.5B"] },
    { "name": "NAND", "values": ["5%", "$18.5B", "3%", "$27.5B"] }
  ]
}
```

**Ask:** Where is the problem?

- [x] DRAM. Its margin nearly halved (20% to 11%), and it makes over 90% of the profit, so it drives the overall drop
  from about 14.5% to 9%.
- [ ] NAND. Its margin is tiny and falling, so it drags the company down.
- [ ] Volume. Sales fell, so fixed costs are spread over less revenue.

**Why:** Sales more than doubled, so volume isn't the issue. Focus where the profit is: DRAM margin fell 9 points, NAND
only 2.

## Exhibit 2: Client's market share by region

Two bar charts (DRAM and NAND) of the client's share in the US, China, Europe and the rest of the world, 201x vs
202x. The clearest drop is DRAM in China. NAND shares hold roughly steady.

## Exhibit 3: Market share by supplier

Two bar charts of supplier shares. In DRAM, the client (A) slips, and a new supplier (D) appears and takes share. In
NAND, the line-up barely changes.

## Exhibit 4: Global supply and demand, years 1 to 11

Two line charts (billion GB). DRAM supply overtakes demand around year 8 and keeps pulling away. NAND supply and demand
move together.

## Math

**Ask:** If the client cuts DRAM sales to $75B and DRAM margin recovers to 15% (NAND unchanged at 3% on $27.5B), what is the
overall margin?

- [ ] 9.0%
- [x] About 11.8%
- [ ] About 13.5%
- [ ] 15.0%

**Work:** DRAM profit = $75B × 15% = $11.25B. NAND = $27.5B × 3% = $0.825B. Total = $12.075B on $102.5B of sales = 11.8%, up from
9.0% today ($9.9B on $110B), and about $2.2B more profit. Note: the casebook puts 201x DRAM profit at $6.5B, but $31.5B ×
20% = $6.3B, so the 201x margin is about 14.5%, not 15%.

## Brainstorm

**Ask:** What are the risks of cutting DRAM supply?

- **Share:** rivals may keep or raise output and take share and scale.
- **Rivals win:** they get the higher prices without giving up volume.
- **Customers:** big buyers may move to steadier suppliers.
- **Plants:** fabs sit underused while fixed costs stay high.
- **Signal:** the market may read it as retreat, hurting the stock and customer trust.
- **Timing:** chip output takes a long time to ramp back up if demand rebounds.

## Recommendation

- [x] The root cause is DRAM oversupply from a new entrant, especially in China, which crushed DRAM prices. Cut DRAM
  supply to support prices, lifting overall margin from 9% to about 11.8%, while shifting toward high-margin customers
  such as servers and cutting costs.
- [ ] Shift investment from DRAM to NAND, since NAND supply and demand are balanced.
- [ ] Cut DRAM prices further to win back China share from the new entrant.

**Why:** DRAM makes almost all the profit, so that's where to act. NAND earns 3%, so moving there makes things worse.
A price war in an oversupplied market sinks margins further.

**Risks:** rivals may keep output high and take share, and key customers may switch suppliers.

**Next steps:** improve the customer and product mix, prioritize high-margin segments like servers, and launch a cost
program.
