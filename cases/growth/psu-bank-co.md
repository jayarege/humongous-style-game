---
id: psu_bank_co
title: PSU Bank Co.
source: Wharton 2025, page 133
type: Growth and Revenue
industries: [finserv]
difficulty: Hard
led_by: interviewer
---

# PSU Bank Co.

## Prompt

PSU Bank Co. is a public sector bank whose mutual fund division is struggling. The division pools investors' money
into a mix of stocks. The CEO wants to know why it isn't growing and how to fix it.

## Clarifying answers

Give these only if the candidate asks.

- **Goal:** assets under management (AUM), the money the division manages, aren't growing fast enough because it isn't
  attracting new investment. Find out why.
- **Business:** think of AUM as sales. The division earns a small fee for managing investors' money.
- **Size:** a US bank with $70B of AUM.
- **Competition:** the industry grew 8% a year over the last two years. The client grew 3%.

## Framework

Pick 3:

- [x] Is the gap in a particular sales channel? (the bank's own branches vs other channels)
- [x] Are we reaching our own customers? (account holders, share who invest in funds, amount per investor)
- [x] Are our funds and sales team competitive? (fund returns, product range, sales incentives, staff knowledge)
- [ ] Should the bank cut its management fees in half? *Doesn't explain why customers aren't buying in the first
  place.*
- [ ] Should the bank open branches abroad? *The problem is converting customers it already has.*
- [ ] How do we cut IT costs in the bank? *A cost lever, not why AUM lags.*

## Key facts

- The client's funds perform in line with rivals. $100 invested grew to $145 in three years, vs $141 to $146 for
  competitors, and all offer a similar range of funds.
- The client has more bank deposits ($1.2B) than any competitor in the study.
- Salespeople sell both mutual funds and a high-yield savings product. Mutual funds earn the bank slightly higher
  margins.
- The client pays $25 per mutual fund sale but $35 per savings sale. The industry pays $25 for each. Client staff rate
  their fund knowledge 2 out of 10, vs 7 for the industry.

## Exhibit 1: AUM sales by channel ($M)

```chart
{
  "kind": "bar",
  "categories": ["PSU Bank 2023", "Industry 2023", "PSU Bank 2024", "Industry 2024"],
  "series": [
    { "name": "Bank's own channel", "values": [250, 1800, 255, 1970] },
    { "name": "Other channels", "values": [750, 1800, 775, 1918] }
  ],
  "unit": { "prefix": "$" }
}
```

**Ask:** What stands out?

- [x] Only about a quarter of the client's sales come through its own branches, vs about half for the industry.
- [ ] The client's other channels are the weak spot, since they grew only 3%.
- [ ] The client is keeping pace, since its sales went up in 2024.

**Why:** Total sales rose 3% for the client ($1,000M to $1,030M) and 8% for the industry ($3,600M to $3,888M). The
biggest gap is the bank's own channel, where it should have an edge: its own customers.

## Exhibit 2: Benchmarking vs competitors

```chart
{
  "kind": "table",
  "categories": ["$100 after 1 year", "After 2 years", "After 3 years", "Bank deposits ($M)", "AUM sold through own branches ($M)"],
  "series": [
    { "name": "Client", "values": [111, 123, 145, 1200, 250] },
    { "name": "Competitor 1", "values": [108, 124, 146, 500, 120] },
    { "name": "Competitor 2", "values": [110, 121, 143, 400, 150] },
    { "name": "Competitor 3", "values": [111, 125, 141, 1000, 300] }
  ],
  "note": "All players offer a similar range of funds."
}
```

## Exhibit 3: Salesperson survey

```chart
{
  "kind": "table",
  "categories": ["Incentive per mutual fund sale", "Incentive per high-yield savings sale", "Fund knowledge (out of 10)"],
  "series": [
    { "name": "Client", "values": ["$25", "$35", 2] },
    { "name": "Industry", "values": ["$25", "$25", 7] }
  ]
}
```

## Math

**Ask:** Divide AUM sold through each bank's own branches by its deposits. What share does the client convert, and how
does it compare?

- [ ] About 13%, less than half the next lowest
- [x] About 21%, the lowest of the four (rivals 24% to 37.5%)
- [ ] About 30%, in line with rivals
- [ ] About 48%, the highest of the four

**Work:** Client $250M ÷ $1,200M ≈ 21%. Competitor 1: $120M ÷ $500M = 24%. Competitor 2: $150M ÷ $400M = 37.5%.
Competitor 3: $300M ÷ $1,000M = 30%. (The casebook says about 13% for the client, but its own numbers give about 21%.)
Converting at Competitor 3's 30% would bring in about $360M through the client's own branches.

## Brainstorm

**Ask:** Why might sales through the bank's own branches be so weak?

- **Fewer account holders:** ruled out. The client has the most deposits.
- **Fewer customers buy funds:** weak products (ruled out by Exhibit 2), an ineffective sales team, or customers who
  just don't invest in funds.
- **Smaller investments:** lower balances, or a smaller share put into funds.

## Recommendation

- [x] Fix the sales incentives and train the staff. The client pays salespeople more to sell savings than funds, even
  though funds earn more, and staff barely know the fund products. Match the incentives and invest in fund training.
- [ ] Improve fund performance by hiring new fund managers.
- [ ] Spend more on advertising through outside channels to catch up with the industry.

**Why:** Fund returns and range match rivals, and the bank has plenty of customers. What's broken is conversion in its
own branches, where staff are paid to push savings and know little about funds.

**Risks:** savings sales may drop as staff shift focus, and training takes time to show results.

**Next steps:** rebalance incentives toward funds, launch fund training for branch staff, and track conversion by
branch against rivals.
