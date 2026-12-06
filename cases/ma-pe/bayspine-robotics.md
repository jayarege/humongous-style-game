---
id: bayspine_robotics
title: BaySpine Robotics
source: Berkeley Haas 2025-26, page 161
type: M&A and Private Equity
industries: [healthcare, tech]
difficulty: Hard
led_by: interviewer
---

# BaySpine Robotics

## Prompt

BaySpine is a mid-sized medical device company that makes spine surgery instruments, implants and SpineSight, a
surgical navigation system widely used in the US. It believes robot-assisted spine surgery is its path to fast revenue
growth, and navigation is a building block for robotics. Should BaySpine build its own robot, buy a robotics startup,
or partner with a mid-sized company already selling surgical robots in nearby orthopedic fields?

## Clarifying answers

Give these only if the candidate asks.

- **Finances:** about $1B of revenue at a 20% EBITDA margin, about $300M of cash, and room to borrow up to 2.5 times
  EBITDA.
- **Market:** spine surgery is a $25B global market growing 10% a year, in the US and abroad. Robots for spine surgery
  are still early.
- **Competition:** one company dominates general surgical robots. Orthopedic robots are crowded.
- **Surgeons:** they want navigation and robotics to work together seamlessly, and they trust BaySpine's navigation.
- **Culture:** BaySpine's engineers prefer building in-house over acquisitions.
- **IP:** BaySpine holds core navigation patents that could support a robot.

## Framework

Pick 3:

- [x] How big is the spine robotics opportunity, and who competes? (market size, growth, share by region)
- [x] What does each path cost, and can we afford it? (cost, time to market, cash and borrowing capacity)
- [x] Which path fits our tech, culture and goals? (fit with SpineSight, control, integration risk, reach abroad)
- [ ] Should BaySpine cut implant prices to win share? *A pricing move that doesn't get it into robotics.*
- [ ] Should BaySpine enter general surgery robots? *A market dominated by one giant, and far from spine.*
- [ ] How do we lower manufacturing costs for instruments? *A cost question for today's business.*

## Key facts

- Build: about $1.5B and 5 years, full control, 30% steady-state EBITDA margin, high risk.
- Buy: acquire CalBiotics, a pre-revenue startup with a robotic arm built to plug into navigation systems. About $800M
  and 2 years, 28% margin, medium risk.
- Partner: team up with BackBear, an established orthopedic robot maker. About $400M upfront plus revenue sharing,
  about 3 years, 22% margin, low risk.
- BaySpine holds 10% of US spine surgery but 0% outside the US, where 60% of the market sits.

## Exhibit 1: Global spine surgery market today

```chart
{
  "kind": "bar",
  "categories": ["US", "Outside the US"],
  "series": [{ "name": "Market size ($B)", "values": [10, 15] }],
  "unit": { "prefix": "$", "suffix": "B" }
}
```

## Exhibit 2: Spine surgery market share

```chart
{
  "kind": "bar",
  "categories": ["BaySpine", "BackBear", "Device giant 1", "Device giant 2", "Large ortho rival", "Mid-size ortho rival", "All others"],
  "series": [
    { "name": "US", "values": [10, 5, 30, 15, 15, 5, 20] },
    { "name": "Outside the US", "values": [0, 5, 40, 20, 12, 10, 12] }
  ],
  "unit": { "suffix": "%" }
}
```

## Exhibit 3: Robot-assisted orthopedic market share (not spine)

```chart
{
  "kind": "bar",
  "categories": ["BaySpine", "BackBear", "Device giant 1", "Device giant 2", "Large ortho rival", "Mid-size ortho rival", "All others"],
  "series": [
    { "name": "US", "values": [0, 15, 30, 15, 10, 10, 20] },
    { "name": "Outside the US", "values": [0, 15, 30, 20, 12, 12, 11] }
  ],
  "unit": { "suffix": "%" }
}
```

**Ask:** Using Exhibits 2 and 3, who is the best partner?

- [x] BackBear: 15% of orthopedic robotics in both regions, but only 5% of spine, so it brings robots without competing
  head-on.
- [ ] Device giant 1: it leads both markets, so it brings the most scale.
- [ ] The large ortho rival: strong in spine, so it understands the customer.

**Why:** A partner should fill BaySpine's gap (robots, reach abroad) without overlapping its strength (spine). The
giants would rather buy than partner and compete directly, and the large ortho rival already holds 15% of US spine.

## Exhibit 4: The three acquisition targets

```chart
{
  "kind": "table",
  "categories": ["AutoSpine", "CalBiotics", "Surgery Assist"],
  "series": [
    { "name": "Technology", "values": ["All-in-one robot arm with its own navigation", "Haptic arm that plugs into existing navigation", "Proven robot for knee and hip replacement"] },
    { "name": "Status", "values": ["Early sales, awaiting FDA clearance", "Pre-revenue, positive early FDA feedback", "Established revenue, FDA cleared for joints"] },
    { "name": "Valuation", "values": ["Big premium", "Highest premium", "Substantial"] },
    { "name": "Synergy", "values": ["Large, but overlaps our products", "Highest potential", "Small for spine, delayed by R&D"] },
    { "name": "Watch-outs", "values": ["Hard integration, depends on founder", "Rests on a flawless launch", "Distraction, slow move to spine"] },
    { "name": "Culture fit", "values": ["Moderate", "Strong", "Moderate"] }
  ]
}
```

## Math

**Ask:** BaySpine has $300M of cash and can borrow up to 2.5 times EBITDA (revenue $1B, 20% margin). What is the most it
can spend on a robotics move?

- [ ] About $300M
- [ ] About $500M
- [x] About $800M
- [ ] About $1.5B

**Work:** EBITDA = $1B × 20% = $200M. Borrowing room = 2.5 × $200M = $500M. Plus $300M of cash = $800M. Building
($1.5B) is out of reach, buying CalBiotics (about $800M) would use every dollar, and partnering ($400M) leaves room to
spare.

## Brainstorm

**Ask:** What are the pros and cons of each path?

- **Build:** full control and tight fit with SpineSight, but over $1.5B, about 5 years, and real execution risk.
- **Buy:** to market in about 2 years with new talent, but a pricey deal, integration and culture risk, and BaySpine
  still lacks reach abroad.
- **Partner:** lowest upfront cost and proven robots, but shared profits, less control, and BaySpine may look like a
  follower.

## Recommendation

- [x] Partner with BackBear. Combine its proven orthopedic robots with SpineSight navigation for about $400M, reach
  market in about 3 years, and gain instant presence outside the US. It fits within BaySpine's means and carries the
  lowest risk.
- [ ] Buy CalBiotics. It's the best technical fit and BaySpine keeps all the profit.
- [ ] Build in-house. The engineers prefer it and the margin is highest at 30%.

**Why:** Building costs nearly twice what BaySpine can raise. Buying CalBiotics would drain all its capacity on a
pre-revenue startup and still leave it with no reach abroad. Partnering is affordable, fast and fills both gaps.

**Risks:** shared control of the roadmap, split profits, and the partner's goals drifting from BaySpine's over time.

**Next steps:** open confidential talks with BackBear, draft a term sheet covering IP, revenue sharing and governance,
and form a joint team to test the SpineSight integration.
