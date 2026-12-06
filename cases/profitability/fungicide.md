---
id: fungicide
title: Fungicide
source: NYU Stern 2025-26, page 249
type: Profitability
industries: [manufacturing, energy]
difficulty: Hard
led_by: interviewer
---

# Fungicide

## Prompt

Funguy Corporation is a small maker and wholesaler of farm fungicides. Its yearly review shows that Formula X, one of
its own patented products, is probably losing money. How big is the loss, and how can Formula X make money again?

## Clarifying answers

Give these only if the candidate asks.

- **Competition:** large international rivals in every product.
- **Market:** mature, growing with inflation. Demand for Formula X grows faster.
- **Product:** very effective because fungi haven't built resistance yet. Used mostly on soybeans and other legumes.
  Patented, with 10 years left.
- **Client:** makes and wholesales. Owns one plant and several distribution centers.
- **Contracts:** suppliers and buyers are locked into multi-year (5-year) contracts.

## Framework

Pick 3:

- [x] What does Formula X earn? (price, volume, contract terms)
- [x] What does each batch cost, and where is waste? (ingredients, labor, scrubber, rejects)
- [x] What can change in operations within today's contracts and capital? (more batches, recycling, efficiency)
- [ ] Should Funguy raise Formula X's price? *Buyers are locked into 5-year contracts.*
- [ ] Should Funguy switch to cheaper suppliers? *Suppliers are locked into 5-year contracts too.*
- [ ] How big is the global fungicide market? *Market size won't explain a loss inside one product's process.*

## Key facts

- Two 8-hour batches a day. The plant can't run continuously today and is at capacity.
- A third batch is possible if suppliers, buyers and crews can support round-the-clock work. Labor and other costs for
  it would be $25,000 instead of $20,000.
- Size rejects are identical to good product except for size. Recycling them needs new equipment (ignore its capital
  cost) and must be added where the mix is still liquid, before the granulator, best at the mixer.
- The recycling line can handle one batch's rejects (150 kg) at a time. Rejects recycled still lose 20% at the
  granulator and 20% at the screens.

## Exhibit 1: Formula X process, per batch

```chart
{
  "kind": "table",
  "categories": ["Detail"],
  "series": [
    { "name": "1. Hoppers", "values": ["250 kg of ingredient A and 1,000 kg of ingredient B, each $100/kg"] },
    { "name": "2. Mixer", "values": ["Blends the ingredients into a liquid slurry"] },
    { "name": "3. Granulator", "values": ["Dries the mix into pellets. 20% of mass goes to the scrubber"] },
    { "name": "4. Screens", "values": ["80% sold at $200/kg. 5% goes to the scrubber. 15% rejected for size"] },
    { "name": "5. Scrubber", "values": ["$20,000 per run, cleans up to 500 kg. Must be empty at the end of each day"] },
    { "name": "6. Labor and other", "values": ["$20,000 per batch"] }
  ],
  "note": "Mass is conserved. Two batches a day."
}
```

**Ask:** Where is the hidden inefficiency?

- [x] Each batch sends only 300 kg to the scrubber, so two batches (600 kg) need two runs that could clean 1,000 kg.
  There's spare scrubber capacity, and 150 kg of good material is rejected every batch.
- [ ] The ingredients are overpriced, so Funguy should renegotiate them.
- [ ] The granulator loses too much mass and must be replaced.

**Why:** Fixed-step costs like the scrubber reward filling capacity. A third batch adds only 300 kg, still under
1,000 kg, so it needs no extra scrubber run. Rejects are sellable product in the wrong size.

## Math

**Ask:** How much does Formula X lose per batch today?

- [ ] It breaks even
- [x] $5,000 per batch ($10,000 a day)
- [ ] $20,000 per batch
- [ ] $35,000 per batch

**Work:** Ingredients: 250 × $100 + 1,000 × $100 = $125,000. Mass: 1,250 kg; granulator loses 250 kg, leaving 1,000 kg;
screens send 50 kg to the scrubber, reject 150 kg and pass 800 kg. Revenue: 800 × $200 = $160,000. Scrubber: 300 kg a
batch, 600 kg a day, so 2 runs = $40,000 a day, $20,000 a batch. Cost per batch: $125,000 + $20,000 + $20,000 =
$165,000. Loss: $5,000 a batch, $10,000 a day.

## Brainstorm

**Ask:** How could Funguy make Formula X profitable?

- **Suppliers:** renegotiate, switch, buy in bulk, use ingredients with less waste (blocked by 5-year contracts).
- **Operations:** run a third batch, recycle the size rejects, cut labor and scrubber costs.
- **Buyers:** renegotiate prices, sell to retail, target new markets, advertise (also blocked by contracts).

**Follow-up:** a third batch costs $125,000 + $25,000 = $150,000 and earns $160,000, and the scrubber still runs only
twice (900 kg). That +$10,000 offsets the first two batches' $10,000 loss: break-even. Recycling one reject pile yields
150 × 80% × 80% = 96 kg, or $19,200, and sends 36 kg to the scrubber. Two piles fit (972 kg). A third would need a
third scrubber run and lose $800.

## Recommendation

- [x] Run three batches a day to reach break-even, then add reject recycling at the mixer for two of the three batches.
  That turns Formula X into about $38,400 a day of operating profit.
- [ ] Drop Formula X. It loses $10,000 a day and the market is mature.
- [ ] Recycle the rejects from all three batches, since every pile adds $19,200 of sales.

**Why:** Formula X is in demand and patented, so the fix is operational. The third batch uses idle scrubber capacity.
Recycling adds sales from material already paid for. A third reject pile tips the scrubber into a third $20,000 run
and loses $800.

**Risks:** supplier and buyer leverage, no downtime for maintenance when running around the clock, patent expiring in
10 years, and fungi building resistance.

**Next steps:** hire crews for the third batch, confirm supply and demand with contract partners, and get quotes to
retrofit the plant for recycling.
