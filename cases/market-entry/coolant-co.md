---
id: coolant_co
title: Coolant Co.
source: Wharton 2025, page 169
type: Market Entry
industries: [tech, manufacturing]
difficulty: Medium
led_by: interviewer
---

# Coolant Co.

## Prompt

Coolant Co. is a leading Chinese maker of cooling equipment for data centers. It sells only in China today. The CEO
sees the US as a growth engine, since AI is driving a boom in large data centers. Should Coolant Co. enter the US?

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** decide whether to enter. Coolant Co. wants to break even within its first two years in the US.
- **Product:** proprietary equipment that cools large servers with special liquids and a special design.
- **Geography:** this would be its first move outside China.
- **Competition:** some local US players sell data center cooling, but Coolant Co.'s gear has advantages and is
  cheaper in China.

## Framework

Pick 3:

- [x] Is the US market attractive? (size, growth, competitors, rules on Chinese imports)
- [x] Can we make money fast enough? (share, margin, investment, two-year break-even)
- [x] How should we enter, and do we have what it takes? (import, build, partner, JV, buy; local know-how)
- [ ] How do we cut manufacturing costs in China? *A cost question for today's business, not an entry decision.*
- [ ] Should Coolant Co. build its own data centers? *That's a different business from selling cooling gear.*
- [ ] Which AI models will win? *Too far removed. What matters is total data center spending.*

## Key facts

- Cooling equipment makes up about 10% of what data center players earn.
- Data center revenue is expected to grow 20% a year for the next two years.
- The cooling market is fragmented: the biggest player holds only about 10%.
- News: Chinese cooling gear works with US data center designs, but there are rules concerns about Chinese imports,
  and tariffs could rise in the next two years.

## Exhibit 1: US data center player revenues ($M)

```chart
{
  "kind": "bar",
  "categories": ["2022", "2023", "2024"],
  "series": [
    { "name": "Player A", "values": [130, 150, 240] },
    { "name": "Player B", "values": [150, 220, 360] },
    { "name": "Player C", "values": [220, 370, 450] },
    { "name": "Player D", "values": [0, 20, 150] }
  ],
  "unit": { "prefix": "$", "suffix": "M" },
  "note": "Revenue is expected to grow 20% a year for the next two years."
}
```

**Ask:** What does this say about entering?

- [x] The market is attractive: total revenue went from $500M to $760M to $1.2B, about 50% growth a year, and the
  cooling market is fragmented. The catch is the import risk.
- [ ] The market is crowded and Player C dominates, so there's no room for a new entrant.
- [ ] Growth is slowing to 20%, so the window has already closed.

**Why:** Fast growth plus a fragmented supplier market is a good setup for an entrant. The real concern is political:
possible tariffs on Chinese imports push you to think about how to enter, not whether.

## Exhibit 2: Two ways in, from the head of corporate development

```chart
{
  "kind": "table",
  "categories": ["Build our own (direct entry)", "Partner with VRF Co."],
  "series": [
    { "name": "Market share, year 1", "values": ["0%", "2.5%"] },
    { "name": "Market share, year 2", "values": ["5%", "5%"] },
    { "name": "Upfront investment", "values": ["$1.0M", "$1.1M"] },
    { "name": "Contribution margin", "values": ["8% of sales", "10% of sales"] }
  ],
  "note": "Cooling is 10% of data center revenue. Ignore the time value of money."
}
```

## Math

**Ask:** With the partnership, what contribution does Coolant Co. earn over the first two years? (Data center revenue
$1.2B in 2024, growing 20% a year.)

- [ ] About $0.69M
- [ ] About $0.86M
- [x] About $1.22M
- [ ] About $12.2M

**Work:** Data center revenue: $1.44B in year 1, $1.728B in year 2. Cooling is 10%: $144M and $172.8M. Partnership
sales: 2.5% × $144M = $3.6M, then 5% × $172.8M = $8.64M. Contribution: 10% × $12.24M ≈ $1.22M, above the $1.1M
investment, so it breaks even in two years. Building our own sells nothing in year 1 and $8.64M in year 2, so 8% ×
$8.64M ≈ $0.69M, short of its $1M investment.

## Brainstorm

**Ask:** Besides shipping finished equipment from China, how else could Coolant Co. enter?

- **Build a US plant:** more control and fewer import issues, but a big cost in money and time.
- **License the technology:** cheaper local supply chains, but you give away key know-how.
- **Buy a local player:** fast start and existing customers, but staff and customers may leave.
- **Partner with a local firm:** local expertise and resources, but you share control and revenue.
- **Joint venture:** shared knowledge and an easier path through the rules, but you give up equity.

## Recommendation

- [x] Enter the US through the partnership with VRF Co. It sells from year 1, earns about $1.22M of contribution
  against a $1.1M investment, and meets the two-year break-even goal. A local partner also softens the risk from
  rules and tariffs on Chinese imports.
- [ ] Build our own US operation. It costs less upfront ($1M) and keeps full control.
- [ ] Stay out. The import rules and tariff risk are too great.

**Why:** Building alone loses the first year of sales and only earns about $0.69M by year 2, so it misses the
break-even goal. Staying out walks away from a market growing about 50% a year. The partnership pays back on time and
helps with the political risk.

**Risks:** tariffs or new rules on Chinese firms, sharing revenue and control with VRF Co., and the partner learning the
technology.

**Next steps:** check VRF Co.'s fit and terms, review the rules on Chinese suppliers, and line up the first data center
customers.
