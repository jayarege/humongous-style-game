---
id: drinks_gone_flat
title: Drinks Gone Flat
source: NYU Stern 2025-26, page 100
type: Growth and Revenue
industries: [retail]
difficulty: Medium
led_by: interviewer
---

# Drinks Gone Flat

## Prompt

The beverage department of a regional supermarket chain has seen revenue fall over the last year. Find out why, and
recommend how to turn it around.

## Clarifying answers

Give these only if the candidate asks.

- **Client:** a leading regional grocer in the southeastern US.
- **Competition:** no change in the last year.
- **Scope:** the decline is only in beverages.
- **Goal:** find the cause and recommend how to stop the decline.

## Framework

Pick 3:

- [x] Which beverage categories are losing revenue? (sodas, waters, others)
- [x] Is it price or volume? (price per gallon, gallons sold, by category and brand)
- [x] How do we reverse it? (price, promotion, product, shelf placement)
- [ ] How do we cut the cost of running the stores? *The problem is revenue, and costs per gallon haven't moved.*
- [ ] Should the chain expand into new states? *Doesn't fix the drinks aisle.*
- [ ] What are rivals doing differently? *The competitive landscape hasn't changed.*

## Key facts

- Sodas are the only category losing revenue. Waters and other drinks grew slightly.
- Within sodas, Brand A lost 20M gallons, while the value brand more than doubled.
- Brand A and Brand B kept a price of $1 a gallon.

## Exhibit 1: Beverage sales by category (average per store)

```chart
{
  "kind": "table",
  "categories": ["Gallons 2014 (M)", "Gallons 2015 (M)", "Price 2014", "Price 2015", "Cost per gallon"],
  "series": [
    { "name": "Sodas", "values": [100, 120, "$0.90", "$0.70", "$0.30"] },
    { "name": "Waters", "values": [20, 22, "$0.70", "$0.65", "$0.20"] },
    { "name": "Others", "values": [11, 10, "$4.00", "$4.50", "$3.90"] }
  ]
}
```

**Ask:** Where is the revenue decline coming from?

- [x] Sodas: volume rose 20%, but the average price fell from $0.90 to $0.70, so revenue fell from $90M to $84M.
- [ ] Other drinks, since their volume fell.
- [ ] Waters, since their price per gallon dropped.

**Why:** Waters went from $14M to $14.3M and others from $44M to $45M. Only sodas fell ($6M). People are buying more
soda at a lower average price, which points to a shift in brand mix or price.

## Exhibit 2: Sodas by brand (average per store)

```chart
{
  "kind": "table",
  "categories": ["Gallons 2014 (M)", "Gallons 2015 (M)", "Revenue 2014 ($M)", "Revenue 2015 ($M)"],
  "series": [
    { "name": "Brand A", "values": [50, 30, 50, 30] },
    { "name": "Brand B", "values": [25, 30, 25, 30] },
    { "name": "Value brand", "values": [25, 60, 15, 24] }
  ]
}
```

## Math

**Ask:** What happened to the value brand's price per gallon from 2014 to 2015?

- [ ] It stayed at $1.00
- [ ] It rose from $0.40 to $0.60
- [x] It fell from $0.60 to $0.40
- [ ] It fell from $1.00 to $0.60

**Work:** 2014: $15M ÷ 25M gallons = $0.60. 2015: $24M ÷ 60M gallons = $0.40, a one-third price cut. Brands A and B
stayed at $1.00 ($50M ÷ 50M, $25M ÷ 25M). The cheaper value brand pulled 20M gallons away from Brand A: soda revenue
moved −$20M (A) + $5M (B) + $9M (value) = −$6M.

## Brainstorm

**Ask:** How could the client reverse the decline? Use the 4 Ps.

- **Price:** raise the value brand's price back toward $0.60, or narrow its gap with Brand A.
- **Promotion:** market the premium brands, bundle sodas with snacks or other drinks.
- **Product:** make the value brand look clearly different from Brand A, and add premium options.
- **Placement:** give the premium brands better shelf spots and move the value brand lower.

## Recommendation

- [x] The value brand's price cut (from $0.60 to $0.40) is pulling shoppers away from $1 Brand A. Raise the value
  brand's price, make it more clearly different from Brand A, and use shelf placement and bundles to steer buyers back
  to higher-priced sodas.
- [ ] Cut Brand A's price to win back the volume it lost.
- [ ] Drop the value brand entirely.

**Why:** Cutting Brand A's price would shrink revenue further across its remaining volume. Dropping the value brand
drives away budget shoppers who may leave the store. Fixing the value brand's price and position goes after the real
cause.

**Risks:** value brand shoppers may react badly to a price rise, and changing prices or shelf space may upset the
suppliers of Brands A and B.

**Next steps:** test value brand pricing, look at bundles, plan marketing to separate the brands, and review shelf
placement.
