---
id: one_tree_hill
title: One Tree Hill
source: Michigan Ross 2022, page 159
type: Unconventional and Wildcard
industries: [nonprofit]
---

# One Tree Hill

## Prompt

One Tree Hill, a nonprofit that funds reforestation, is short on grant money. It wants to pay for some projects by
selling carbon credits: one credit for each ton of CO2 the trees remove, sold to companies offsetting emissions.
Should it, and for which projects?

## Framework

Pick 3:

- [x] Does each project pay for itself? (credits per tree × price vs certification, issuing and planting costs)
- [x] Can we execute it? (people on the ground, monitoring, timeline until credits sell)
- [x] What legal and policy limits apply? (national carbon rules, double counting)
- [ ] How do we raise more grant money instead? *The question is whether carbon financing works.*
- [ ] Which tree is the most beautiful? *Tree type matters only for how much carbon it captures.*
- [ ] How many trees has One Tree Hill planted so far? *This is forward-looking: only new projects count.*

## Key facts

- Each project pays $500K of fixed costs (audit plus certification).
- Variable costs are $2 to issue each credit and $5 to plant and maintain each tree. Credits sell for $10.
- Trees capture different amounts over 30 years: oaks 1 credit per tree, mangroves 0.75, rubber 0.8, alder 0.6,
  maple 0.55, acacia 0.5, acai 0.4, apple 0.3.
- Project A plants 3M oaks in France, and Project B plants 7M mangroves in India.

## Exhibit 1: Carbon credits per tree, over its 30-year life

```chart
{
  "kind": "bar",
  "categories": [
    "Oak",
    "Rubber",
    "Mangrove",
    "Alder",
    "Maple",
    "Acacia",
    "Acai palm",
    "Apple"
  ],
  "series": [
    {
      "name": "Credits per tree",
      "values": [
        1,
        0.8,
        0.75,
        0.6,
        0.55,
        0.5,
        0.4,
        0.3
      ]
    }
  ]
}
```

**Ask:** What's the first thing this tells you?

- [x] Credits per tree vary more than 3× by species, so whether a project pays will depend mostly on the tree.
- [ ] Oak projects are the only ones worth doing.
- [ ] Every tree earns at least some credits, so every project is worth funding.

**Why:** Big variation in a key driver tells you where to look. Next step: find the break-even credits per tree and compare.

## Math

**Ask:** Ignoring fixed costs, how many credits must a tree earn to break even? (Each credit sells for $10 and costs $2 to
issue; each tree costs $5.)

- [ ] 0.5
- [x] 0.625
- [ ] 0.8
- [ ] 1.0

**Work:** Per tree: 10x = 2x + 5, so 8x = 5 and x = 0.625. Only oaks, mangroves and rubber clear it. After the $500K fixed
cost, oaks (A, +$8.5M) and mangroves (B, +$6.5M) profit. The small rubber project just misses.

## Recommendation

- [x] Yes, for projects A (oaks, France, about +$8.5M) and B (mangroves, India, about +$6.5M), which capture enough
  carbon per tree. Skip the rest. Check national carbon rules, upfront cash to plant, and whether India's weaker
  forest protection makes B hard to run.
- [ ] Yes, for all eight projects. Every tree removes carbon, so every project helps.
- [ ] No. Carbon credits are too new to bet on.

**Why:** Use unit economics: find the break-even credits per tree, then only check the projects above it. It saves you eight
full calculations.
