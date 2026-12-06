---
id: fruit_drink_co
title: Fruit Drink Co.
source: Wharton 2025, page 147
type: Profitability
industries: [retail, restaurant]
difficulty: Easy
led_by: interviewee
---

# Fruit Drink Co.

## Prompt

A large consumer goods company sells a pomegranate drink. It's losing market share to its main rival, and it's less
profitable than that rival too. How can it turn things around?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** understand why share and profit trail the rival, and fix it.
- **Business:** the client makes the drink and sells through outside distributors and retailers.
- **Geography:** US only, sold nationwide.
- **Competition:** 20% market share vs 36% for the main rival. Profit margin is −8% vs +10% for the rival. The client
  has lost money for two years. Little data exists on smaller players.

## Framework

Pick 3:

- [x] How do our costs per unit compare with the rival's? (pomegranates, packaging, manufacturing, distribution, sales)
- [x] Why is each cost higher, and can we close the gap? (sourcing, packaging type, sales spending)
- [x] Is our price right for our position? (price vs rival, willingness to pay, premium brand)
- [ ] Should the client launch an apple juice line? *A new product doesn't fix a drink that loses money on every unit.*
- [ ] How big is the global juice market? *Market size doesn't explain why we earn less than our rival.*
- [ ] Should we build our own retail stores? *A costly move that ignores the cost problem.*

## Key facts

- Both brands sell a 12-pack of 8 oz drinks for $15. Ignore fixed costs.
- The rival has an exclusive deal with an irrigation equipment company: it supplies farmers with equipment in exchange
  for buying fruit directly. The client buys from wholesalers and could only cut its fruit cost to $11.30.
- The rival packs in cartons, while the client uses plastic bottles. Switching to cartons would bring packaging down to
  the rival's $0.50.

## Exhibit 1: Cost per unit ($)

```chart
{
  "kind": "table",
  "categories": ["Client", "Rival"],
  "series": [
    { "name": "Pomegranates", "values": [11.5, 9.0] },
    { "name": "Water", "values": [0.8, 0.8] },
    { "name": "Other ingredients", "values": [0.2, 0.2] },
    { "name": "Manufacturing", "values": [0.8, 1.5] },
    { "name": "Packaging", "values": [1.2, 0.5] },
    { "name": "Distribution", "values": [1.4, 1.4] },
    { "name": "Sales and marketing", "values": [0.3, 0.1] },
    { "name": "Total", "values": [16.2, 13.5] }
  ],
  "unit": { "prefix": "$", "decimals": 2 },
  "note": "Both sell a 12-pack of 8 oz drinks for $15."
}
```

**Ask:** Where is the client losing out?

- [x] Pomegranates ($2.50 more per unit), packaging ($0.70 more) and sales and marketing ($0.20 more).
- [ ] Manufacturing, since that's where the biggest line items are.
- [ ] Distribution, because the client uses outside distributors.

**Why:** The client spends $16.20 to make a $15 pack, losing $1.20 (−8%). The rival spends $13.50 and earns $1.50 (10%).
Fruit is most of the gap. The client is actually cheaper on manufacturing.

## Math

**Ask:** The client cuts its fruit cost from $11.50 to $11.30 and switches to cartons ($1.20 to $0.50). What is its
profit per pack now?

- [ ] +$1.50
- [ ] +$0.60
- [x] −$0.30
- [ ] −$1.20

**Work:** New cost = $16.20 − $0.20 − $0.70 = $15.30. Profit = $15.00 − $15.30 = −$0.30. Even cutting sales and
marketing to the rival's $0.10 leaves a $0.10 loss. Breaking even needs a price above $15.30, and a 10% margin needs
about $17.

## Brainstorm

**Ask:** Why might each of the client's costs be higher than the rival's?

- **Pomegranates:** more fruit per pack, or a higher purchase price from wholesalers.
- **Packaging:** a pricier package type, or more material per pack.
- **Sales and marketing:** different channels, or more spending per channel.
- **Capacity:** low utilization or spoilage could also raise costs.

## Recommendation

- [x] Make every cost cut possible (cartons, better sourcing, leaner sales spending), then raise the price and position
  the drink as premium. Cuts alone still leave a loss of about $0.10 to $0.30 a pack, so price has to move.
- [ ] Cut costs to match the rival and keep the $15 price to win back share.
- [ ] Cut the price to win back market share, then make it up on volume.

**Why:** The client can't match the rival's fruit costs without a direct sourcing deal. Selling more at a loss deepens
the loss. A premium price, backed by better taste, packaging and ads, is the path to profit.

**Risks:** customers may not pay more, and changing the packaging or marketing could put off loyal buyers.

**Next steps:** test price sensitivity with customers, run a product clinic on the new packaging and positioning, and
explore a direct sourcing deal with growers.
