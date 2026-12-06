---
id: packaging_co
title: Packaging Co.
source: Wharton 2025, page 231
type: Operations and Cost
industries: [manufacturing]
difficulty: Medium
led_by: interviewee
---

# Packaging Co.

## Prompt

Our client is the US arm of a global packaging company. It makes packages at two plants, one in New Jersey and one in
Idaho. Should it consolidate into one plant, and if so, which plant should it close?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** decide whether consolidating makes sense, and which plant to close.
- **Capacity:** the plants are the same size, and either one could handle all the volume.
- **Costs today:** material and production costs are the same at both plants. A bigger plant is more efficient:
  doubling capacity lowers cutting costs, and it changes distribution costs too.
- **Delivery:** a national trucking company carries packages from both plants to distribution centers. Those costs
  would change with one plant.

## Framework

Pick 3:

- [x] How do variable costs per package change? (cardboard, cutting, distribution)
- [x] What fixed costs go away or appear? (plant, machines, layoff costs)
- [x] What else do we gain or lose? (backup if a plant goes down, speed to customers, risks to the brand)
- [ ] Should the client raise package prices? *A pricing question, not a plant decision.*
- [ ] How big is the US packaging market? *Market size doesn't tell you which footprint is cheaper.*
- [ ] Should the client build a third plant? *Adds capacity it doesn't need.*

## Key facts

- The two plants together cost $468,000 today, split evenly.
- Cardboard costs $4.50 a package everywhere. Cutting costs 20% of cardboard with two plants, 16% in New Jersey alone
  and 12% in Idaho alone.
- Distribution is $2.40 a package with two plants. One plant pays more because packages travel farther.

## Exhibit 1: Average cost per package ($)

```chart
{
  "kind": "table",
  "categories": ["Both plants", "New Jersey only", "Idaho only"],
  "series": [
    { "name": "Cardboard", "values": [4.5, 4.5, 4.5] },
    { "name": "Cutting (% of cardboard)", "values": ["20%", "16%", "12%"] },
    { "name": "Distribution, under 50K packages", "values": [2.4, 2.98, 3.36] },
    { "name": "Distribution, over 50K packages", "values": ["n/a", 2.78, 3.16] }
  ],
  "note": "Running both plants costs $468,000 in total today, split evenly."
}
```

**Ask:** What stands out?

- [x] One plant cuts cutting costs, but distribution rises by more. The savings may not survive the extra trucking.
- [ ] Idaho has the lowest cutting cost, so it's clearly the plant to keep.
- [ ] Cardboard is the biggest cost, so consolidation can't matter.

**Why:** Consolidation trades a small saving in cutting (a few cents to 36 cents a package) for a bigger jump in
distribution (38 to 76 cents). Do the full cost per package before picking a plant.

## Math

**Ask:** How many packages do the plants make, and what does each package cost if everything moves to New Jersey?

- [ ] 60,000 packages, $7.80 each
- [x] 60,000 packages, $8.00 each
- [ ] 60,000 packages, $8.20 each
- [ ] 30,000 packages, $8.20 each

**Work:** Two plants: $4.50 + 20% × $4.50 ($0.90) + $2.40 = $7.80. Volume: $468,000 ÷ $7.80 = 60,000 packages, over
50K, so use the lower distribution rate. New Jersey only: $4.50 + $0.72 + $2.78 = $8.00. Idaho only: $4.50 + $0.54 +
$3.16 = $8.20. Both are dearer than two plants, by about 2.6% and 5.1%.

## Brainstorm

**Ask:** Besides cost, why might two plants be better?

- **Backup:** if one plant has a disaster or breakdown, the other keeps running.
- **Speed:** each plant can respond to regional demand spikes, big orders or seasonal peaks, and customize for its
  area.
- **Closer to customers:** shorter trips mean lower distribution cost and less carbon, which helps the brand.
- **Talent:** two regions give access to two pools of skilled workers.

## Recommendation

- [x] Keep both plants. One plant costs $8.00 (New Jersey) or $8.20 (Idaho) a package versus $7.80 today, because
  extra distribution cost outweighs the cutting savings. Two plants also give backup and faster delivery.
- [ ] Consolidate in Idaho, since it has the lowest cutting cost.
- [ ] Consolidate in New Jersey, since it's the cheaper of the two single-plant options.

**Why:** Look at the total cost per package, not one line. Idaho's cutting savings are wiped out by far higher
trucking. New Jersey is the better single plant, but still about 2.6% dearer than running both.

**Risks:** cutting costs stay higher with two plants, and two management teams need clear accountability.

**Next steps:** find ways to lower cutting costs in the two-plant setup, and check whether other distribution options
would change the math for one plant.
