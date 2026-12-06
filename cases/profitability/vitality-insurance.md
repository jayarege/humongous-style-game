---
id: vitality_insurance
title: Vitality Insurance
source: Kellogg 2020, page 233
type: Profitability
industries: [finserv]
difficulty: Medium
led_by: interviewer
---

# Vitality Insurance

## Prompt

Vitality Insurance is a leading US provider of supplemental insurance. Its agents work with employers to offer staff
optional extra coverage, such as life and long-term disability insurance. Vitality has grown steadily for two years,
but its profit margin keeps falling. What should it do?

## Clarifying answers

Give these only if the candidate asks.

- **Sales force:** over 10,000 field agents sell every policy. They are paid only a commission on new premium (from new
  customers or upsells to existing ones).
- **Contests:** short-term goals are pushed through sales contests that target a customer group or activity and pay a
  bonus on top of commission.
- **Main costs:** sales, general and administrative, and advertising.
- **Competition:** a mature market with a few rivals growing at a similar pace. Not the focus.
- **Industry:** agent turnover is very high, though it dropped during the recession.

## Framework

Pick 3:

- [x] Which costs are growing faster than premium? (sales, G&A, advertising)
- [x] What is driving the sales cost jump? (commission, contests, which activities they reward)
- [x] Are agents' incentives lined up with profitable growth? (gaming, new vs. existing accounts)
- [ ] How can Vitality cut claims payouts? *Not one of the cost lines that changed.*
- [ ] How can Vitality beat its rivals on price? *Competition isn't the issue here.*
- [ ] Should Vitality enter health insurance? *A growth idea that skips the margin problem.*

## Key facts

- Accounts, policyholders and premium all grow about 10% a year. Sales costs grew 10% in 2009, then about 45% in 2010.
- In 2010, Vitality ran a new contest, "Sweeps Week", paying an extra 10% bonus on all premium booked in two weeks that
  are usually slow. Agents loved it.
- Agents can shift when a sale is booked by up to a week.
- 2010 also shifted contests toward winning new accounts, which costs more than keeping or upselling existing ones.

## Exhibit 1: Results and costs

```chart
{
  "kind": "table",
  "categories": ["2008", "2009", "2010"],
  "series": [
    { "name": "Accounts converted", "values": ["500", "550", "605"] },
    { "name": "Policyholders", "values": ["1,500", "1,650", "1,815"] },
    { "name": "Premium", "values": ["$2,500,000", "$2,750,000", "$3,025,000"] },
    { "name": "G&A cost", "values": ["$50", "$55", "$58"] },
    { "name": "Sales cost", "values": ["$250", "$275", "$400"] },
    { "name": "Advertising cost", "values": ["$25", "$28", "$30"] },
    { "name": "Profit margin", "values": ["9.5%", "9.4%", "8.5%"] }
  ],
  "note": "Figures as printed in the casebook, which labels them in thousands."
}
```

**Ask:** What stands out?

- [x] Everything grows about 10% a year except sales cost in 2010, which jumps from 275 to 400 while premium still grows
  10%. That jump is behind the margin drop.
- [ ] Advertising is growing fastest and should be cut.
- [ ] Premium growth has stalled, so revenue is the problem.

**Why:** Sales cost was a steady 10% of premium in 2008 and 2009, then rose to about 13% in 2010 with no extra growth to
show for it.

## Exhibit 2: Number of sales contests by stage of the sales process

```chart
{
  "kind": "table",
  "categories": ["Win new accounts", "Keep accounts active", "Upsell active accounts", "Total premium"],
  "series": [
    { "name": "2008", "values": [2, 4, 1, 2] },
    { "name": "2009", "values": [2, 4, 1, 2] },
    { "name": "2010", "values": [4, 0, 1, 4] }
  ],
  "note": "Contests on new, active and upsold accounts pay a bonus per account. Total premium contests pay on premium dollars. None target hiring agents."
}
```

## Exhibit 3: Sweeps Week results

A line chart of weekly premium (January to June) as a share of the 2008 to 2010 average for each week. In 2010, the two
Sweeps Weeks (weeks 4 and 20) spike well above normal, but the weeks just before and after dip well below what 2008 and
2009 show. Agents moved sales into the bonus weeks rather than creating new ones.

## Math

**Ask:** By what percent did Vitality's sales cost grow from 2009 to 2010?

- [ ] 10%
- [ ] 25%
- [x] About 45%
- [ ] About 60%

**Work:** (400 − 275) ÷ 275 ≈ 45%. Premium grew 10% ($2,750,000 to $3,025,000). Had sales cost also grown 10%, it would
be 275 × 1.1 = 302.5, so about 97.5 of 2010 sales cost is extra.

## Brainstorm

**Ask:** How can a sales contest backfire?

- **Timing games:** agents shift sales into the bonus window, so the firm pays more for the same business.
- **Double paying:** a premium bonus rewards what commission already pays for.
- **Wrong focus:** dropping "keep accounts active" contests may raise churn, and new accounts cost more to win.

## Recommendation

- [x] Drop Sweeps Week in 2011. It paid an extra 10% bonus on premium that agents simply moved between weeks, and it
  duplicated what commission already rewards. Redirect the money to activities commission doesn't cover, like keeping
  accounts active, and review whether the new-account push fits the strategy.
- [ ] Keep Sweeps Week. Agents love it, and premium spikes in those weeks.
- [ ] Cut agent commission rates across the board to bring sales cost back down.

**Why:** The spikes are borrowed from nearby weeks, so the contest adds cost without adding premium. A blanket
commission cut would hurt motivation in a field with high turnover.

**Risks:** agents may be unhappy to lose a popular contest, and the shift toward new accounts may be a deliberate
strategy.

**Next steps:** confirm the shifting with booking data, redesign the 2011 contest mix, and check the cost of the
new-account focus.
