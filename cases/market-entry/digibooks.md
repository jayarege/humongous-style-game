---
id: digibooks
title: DigiBooks
source: Kellogg 2020, page 66
type: Market Entry
industries: [retail, tech]
difficulty: Medium
led_by: interviewer
---

# DigiBooks

## Prompt

DigiBooks makes e-book reader tablets and sells e-books for them on its own website. The tablet only reads books
bought from DigiBooks. It plans to launch in a country where no one sells e-readers yet. Only 1% of people there have
ever used one, though half know what they are. The CMO asks: what should DigiBooks think about as it launches and
markets the tablet there?

## Clarifying answers

Give these only if the candidate asks.

- **Product:** an e-ink screen with 16 shades of grey, easy to read, with a 12 hour battery.
- **Experience abroad:** DigiBooks has never sold anything outside the US.
- **Competition:** no e-book or tablet rival plans to enter this country.
- **Market:** 76M people, with high literacy.

## Framework

Pick 3:

- [x] Which customer segment should we target, and what is each worth? (reading habits, willingness to pay, size)
- [x] How should we price the tablet and the books? (cheap tablet, margin on books?)
- [x] Which sales channel and promotion should we use? (retail stores or online, reach, margins, setup cost)
- [ ] Should DigiBooks buy a local bookstore chain first? *Nothing says it needs to, and it skips the segment and
  channel choices.*
- [ ] How do we respond to rivals entering? *No rival plans to enter this country.*
- [ ] Should we redesign the tablet with a color screen? *Too early. First find out who buys and how to reach them.*

## Key facts

- DigiBooks can target only one segment. Use a 3 year view, revenue only, with all tablets sold up front and no
  discounting.
- An e-book costs $10 in every segment, and books and tablets earn the same margin.
- Later, DigiBooks sets the tablet price at $100 and targets Occasional Readers (20M people).
- Retail reaches 50% of the market with 40% penetration, at 50% e-book margin and 30% tablet margin, with $20M of
  overhead. Internet reaches 50% with 10% penetration, at 50% e-book margin and 60% tablet margin, with $10M of
  overhead.

## Exhibit 1: Market segments

```chart
{
  "kind": "table",
  "categories": ["Books per year", "Tablet willingness to pay", "Population"],
  "series": [
    { "name": "Super Readers", "values": ["15", "$200", "8M"] },
    { "name": "Occasional Readers", "values": ["10", "$125", "20M"] },
    { "name": "Rare Readers", "values": ["5", "$175", "10M"] }
  ]
}
```

**Ask:** Over 3 years, which segment is worth the most revenue?

- [x] Occasional Readers, at about $8.5B, because their size (20M) outweighs their lower spend per person.
- [ ] Super Readers, because they read the most books and pay the most for the tablet.
- [ ] Rare Readers, because their willingness to pay for a tablet is high relative to how little they read.

**Why:** Per person over 3 years: Super Readers $650, Occasional Readers $425, Rare Readers $325. Times population:
$5.2B, $8.5B and $3.25B. Size wins.

## Exhibit 2: Channel options

```chart
{
  "kind": "table",
  "categories": ["Reach", "E-book margin", "Tablet margin", "Penetration", "Overhead"],
  "series": [
    { "name": "Retail", "values": ["50%", "50%", "30%", "40%", "$20M"] },
    { "name": "Internet", "values": ["50%", "50%", "60%", "10%", "$10M"] }
  ]
}
```

Reference for the channel decision. Use 1 year of profit and ignore other costs.

## Math

**Ask:** With a $100 tablet, Occasional Readers (20M people, 10 books a year at $10) and the retail channel, what is
the first year profit after overhead?

- [ ] $100M
- [ ] $280M
- [x] $300M
- [ ] $320M

**Work:** Profit per customer: 10 books × $10 × 50% = $50, plus $100 × 30% = $30, so $80. Customers: 20M × 50% reach ×
40% penetration = 4M. 4M × $80 = $320M, less $20M overhead = $300M. Internet: ($50 + $60) × 20M × 50% × 10% = 1M
customers × $110 = $110M, less $10M = $100M. Retail wins.

## Brainstorm

**Ask:** What are the pros and cons of selling through retail stores versus online?

- **Retail pros:** people can try the device, stores can share marketing and handle service and returns.
- **Retail cons:** lower margin with a middleman, and it takes time and money to set up and train staff.
- **Internet pros:** cheaper to set up and higher margin.
- **Internet cons:** hard to get people to try a product most have never used.

## Recommendation

- [x] Launch for Occasional Readers through retail stores. It is the biggest segment by revenue (about $8.5B over 3
  years), and retail earns about $300M in the first year versus $100M online, because people need to try a product
  only 1% have used. Then plan advertising, supply and how to protect the lead if rivals change their minds.
- [ ] Target Super Readers online. They are the most loyal readers and online has the best tablet margin.
- [ ] Sell online to all three segments to keep overhead low and reach everyone at once.

**Why:** Volume matters more than spend per head here. Retail's much higher penetration beats online's higher margin,
since trial is the main barrier in a market that has never seen the product. DigiBooks can only target one segment.

**Risks:** the penetration figures may be too hopeful, and DigiBooks has never sold outside the US.

**Next steps:** pick retail partners, plan the ad campaign, decide whether to make tablets locally or ship them in,
and line up a wide local book catalog.
