---
id: lux_rides
title: Lux Rides
source: Wharton 2025, page 181
type: Pricing
industries: [automotive]
difficulty: Hard
led_by: interviewee
---

# Lux Rides

## Prompt

Lux Rides, an Italian two-wheeler brand, has decided to launch Model Z, a luxury scooter, in Vietnam, where
two-wheelers are everywhere. The new country head wants help setting Model Z's price.

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** set the price that brings in the most revenue over the first two years.
- **Production:** Lux Rides sells two-wheelers worldwide, but Model Z will be made in Italy and shipped to Vietnam
  to protect quality.
- **History:** Model Z hasn't launched anywhere yet.
- **Competition:** many rivals in Vietnam, mostly at the low end.
- **Price in mind:** none. The client wants our suggestion.

## Framework

Pick 3:

- [x] What does it cost us to land one scooter in Vietnam? (parts, shipping, tariffs, minimum margin)
- [x] What do rival two-wheelers cost, and how does Model Z compare on performance?
- [x] What will wealthy Vietnamese buyers pay, and how many buy at each price?
- [ ] Should Lux Rides enter Vietnam at all? *Already decided. The question is price.*
- [ ] Should Model Z be built in Vietnam instead? *The client chose Italy to protect quality.*
- [ ] How big is the global scooter market? *Doesn't tell you what Vietnamese buyers will pay.*

## Key facts

- Parts for one Model Z cost 24M VND: 7.3M from Spain, 13.2M from Italy and 3.5M from Vietnam.
- Shipping adds 12.5% of total parts cost. Tariffs add 20% on the parts made abroad (Spain and Italy).
- Lux Rides wants at least a 10% margin on price.
- Model Z has a relative performance of 4.5. No scooter on the market comes close. The top-performing motorcycle
  sells for about 50M VND.

## Exhibit 1: Share of wealthy buyers who would buy at each price

```chart
{
  "kind": "line",
  "categories": ["20M", "25M", "30M", "40M", "50M", "60M"],
  "series": [
    { "name": "Scooters", "values": [50, 30, 20, 24, 5, 0] },
    { "name": "Motorcycles", "values": [67, 39, 26, 27, 7, 2] }
  ],
  "unit": { "suffix": "%" },
  "note": "Price in VND. Customer survey of high net worth individuals. Values read from the chart."
}
```

**Ask:** Model Z must sell for at least about 34.5M VND. Which price brings in the most revenue?

- [x] 40M VND. Demand bumps back up to 24%, so revenue per 100 buyers (960M) beats every other price above the floor.
- [ ] 20M VND, since half of buyers would purchase.
- [ ] 50M VND, to match the top motorcycle.

**Why:** 20M brings the most revenue on paper but is below cost. Above the 34.5M floor, 40M gives 24 × 40M = 960M per
100 buyers versus 250M at 50M. It also sits below the top motorcycle's price.

## Exhibit 2: Price vs performance of the top 10 two-wheelers in Vietnam

A bubble chart of the ten models that make up about 85% of the market. Scooters all sit at low performance (below
about 2) and low prices. Several high-performance motorcycles sell at the lower end (about 25M to 30M VND), and the one
top-performing motorcycle sells for about 50M VND. There is no high-performance scooter, so Model Z would compete with
the fast motorcycles. A few low-performance models sell at higher prices, which hints that buyers pay for other
features too.

## Math

**Ask:** What is the lowest price Lux Rides can charge for Model Z and still keep a 10% margin?

- [ ] About 31.1M VND
- [ ] About 34.2M VND
- [x] About 34.5M VND
- [ ] About 40M VND

**Work:** Parts 24M. Shipping 12.5% × 24M = 3M. Tariff 20% × (7.3M + 13.2M) = 4.1M. Landed cost 31.1M. A 10% margin
means cost is 90% of price: 31.1M ÷ 0.9 ≈ 34.5M VND. (Adding 10% on top of cost, 34.2M, is a markup, not a margin.)

## Brainstorm

**Ask:** The country head expects the main Vietnamese rival to launch its own luxury model. How should Lux Rides
respond?

- **Differentiate:** sell Italian design, craft and innovation to support a higher price.
- **Premium features:** safety tech, smart connectivity, special colors and finishes.
- **Bundles and financing:** exclusive accessories, service plans, good terms for dealers.
- **Launch plan:** start in the cities with the most wealthy buyers, such as Ho Chi Minh City.
- **Brand building:** events, rider partnerships and rallies to build an aspirational image.

## Recommendation

- [x] Price Model Z at 40M VND. It clears the 10% minimum with about a 22% margin, faces no high-performance scooter
  rival, stays below the 50M top motorcycle, and gets the most revenue of any price above cost.
- [ ] Price at 50M VND to match the top-performing motorcycle and signal luxury.
- [ ] Price at the 34.5M VND floor to win as many buyers as possible before rivals respond.

**Why:** At 50M only 5% of wealthy buyers would buy, so revenue collapses. At the floor, fewer people buy (around the
20% to 24% range) and each sale earns almost nothing. 40M is where the survey's demand bump and a healthy margin meet.

**Risks:** the main Vietnamese rival could copy the idea with its own premium scooter.

**Next steps:** run a pilot to test early sales, and learn which extra features buyers value enough to pay for.
