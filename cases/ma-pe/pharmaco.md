---
id: pharmaco
title: PharmaCo
source: Darden 2024-25, page 127
type: M&A and Private Equity
industries: [pharma]
---

# PharmaCo

## Prompt

PharmaCo, a $10B Swiss drug company built on traditional pills, wants into biologicals, a fast-growing class of
drugs that needs very different R&D. Rivals are years ahead, so it's looking at buying BioLead, an Austin
biologicals startup valued at about $1B. Should it buy?

## Framework

Pick 3:

- [x] What is BioLead's drug pipeline worth? (sales, chance of approval, costs by phase)
- [x] What capabilities do we gain? (scientists, patents, labs, partnerships)
- [x] Is the price right, and can we integrate it? (culture, distance, keeping talent)
- [ ] How do we cut costs in our pill business? *Not the question. This is about entering biologicals.*
- [ ] What will aspirin sales be next year? *The core business isn't the issue.*
- [ ] Should PharmaCo move its headquarters to Austin? *Way premature.*

## Key facts

- BioLead's one promising drug, SM1, could bring $10B of lifetime sales if it reaches market.
- Chance of passing each stage: Phase I 70%, Phase II 40%, Phase III 50%, approval 90%.
- R&D costs: $160M, $125M, $75M and $5M by stage, paid only if the drug gets that far. Making and selling it costs
  20% of sales.
- Weighing each cost by its odds, SM1 is worth about $739M.

## Exhibit 1: Chance a drug passes each stage

```chart
{
  "kind": "bar",
  "categories": [
    "Phase I",
    "Phase II",
    "Phase III",
    "Approval"
  ],
  "series": [
    {
      "name": "Pass rate",
      "values": [
        70,
        40,
        50,
        90
      ]
    }
  ],
  "unit": {
    "suffix": "%"
  }
}
```

**Ask:** Which stage is the biggest hurdle?

- [x] Phase II (40%)
- [ ] Phase III (50%)
- [ ] Phase I (70%)
- [ ] Approval (90%)

**Why:** Phase II drops 60% of drugs. Multiply all four and only about 12.6% of candidates reach market.

## Math

**Ask:** What are SM1's expected sales, adjusting for its chance of making it? ($10B × 70% × 40% × 50% × 90%)

- [ ] $630M
- [x] $1.26B
- [ ] $2.8B
- [ ] $6.3B

**Work:** 70% × 40% × 50% × 90% = 12.6%. $10B × 12.6% = $1.26B. Less production ($252M) and odds-weighted R&D (about $269M) ≈
$739M, well short of the $1B price.

## Recommendation

- [x] Buy only if BioLead's people and platform are worth about $260M on top of SM1's value of about $739M. The drug
  alone doesn't justify $1B. Push the price down, or lock in key scientists before signing. Integration risks:
  culture clash, distance and talent leaving after the sale.
- [ ] Buy at $1B. Biologicals are the future, and the drug could make $10B.
- [ ] Walk away. Most drugs fail, so it's too risky.

**Why:** $10B of potential sales is not $10B of value: weigh it by the odds of approval. The gap to the price must be
explained by capabilities, or negotiated away.
