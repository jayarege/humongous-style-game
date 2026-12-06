---
id: car_loans
title: Car Loans
source: UCLA Anderson 2026-27, page 75
type: Operations and Cost
industries: [automotive, finserv]
difficulty: Medium
led_by: interviewee
---

# Car Loans

## Prompt

Our client is a large carmaker under financial stress for the past few years. Customers who finance their cars with
the client's loans complain about poor customer service. The client wants to open a call center just for loan
customers, but doesn't know how big it should be. How many people should it hire? First, how would you approach the
problem?

## Clarifying answers

Give these only if the candidate asks.

- **Size:** the client has 10% of the US new car market.
- **Today's service:** email only. No call center exists.
- **Success:** every loan customer can easily reach support by phone when a problem comes up.
- **Scope:** loan customers only, not cash buyers or shoppers. US only.
- **Budget:** no fixed budget yet. It comes up later.

## Framework

Pick 3:

- [x] How many loan customers does the client have? (cars sold, market share, share who borrow, loan length)
- [x] How much call demand will they create? (calls per customer, call length, timing)
- [x] How do we staff and run the center? (hours, shifts, productivity, cost, local vs offshore)
- [ ] How do we cut the interest rate on our loans? *Pricing the loans doesn't size the call center.*
- [ ] Should the client stop offering loans? *Too drastic. Loans help sell cars, and the goal is better service.*
- [ ] Which car model has the most complaints? *Product quality, not loan service, and it won't tell you headcount.*

## Key facts

- Assume 300M people in the US, evenly spread across ages to 80. New car buyers are 20 to 60 years old, and only 50% of
  them want a car right now. A car lasts 5 years.
- 40% of the client's buyers take its loan. Loans last 3 years, so at full capacity three years of borrowers are active.
- Each borrower calls once a year for 5 minutes. Calls spread evenly over a 360-day year and over the 8am to 8pm day,
  7 days a week.
- Union rules: each agent works 6 hours a day, 6 days a week.

## Math

**Ask:** How many agents does the call center need?

- [ ] About 70
- [x] About 82
- [ ] About 140
- [ ] About 164

**Work:** US new cars a year = 300M × 50% (ages 20 to 60) × 50% (want a car) ÷ 5 years = 15M. Client = 10% = 1.5M. Borrowers =
40% = 600K a year. Active borrowers = 600K × 3 years = 1.8M, so 1.8M calls a year, or 5,000 a day. Minutes = 5,000 × 5 = 25,000
a day. Each agent covers 6 × 60 = 360 minutes, so about 70 agents a day (69.4 exactly). Agents work 6 days but the center
is open 7, so add a sixth: 70 × 7/6 ≈ 82 (81 if you don't round 69.4 up first).

## Brainstorm

**Ask:** The client can't afford 82 agents. How could it need fewer?

- **Fewer calls:** a self-service website, an FAQ built from the most common questions, chatbots and other channels.
- **Shorter calls:** voice recognition to route callers before they reach an agent, training so agents solve problems
  faster.
- **Other:** outsource overflow or evening calls to lower-cost regions, ramp staff up as the loan book grows.

## Recommendation

- [x] Build a US call center with about 82 agents to handle about 1.8M calls a year, but phase it in as the loan book
  builds over three years, and add self-service tools (FAQ, chatbot, smart routing) to cut calls and keep costs down.
- [ ] Hire about 70 agents, enough to answer each day's 25,000 minutes of calls.
- [ ] Keep email support and add more email staff, since the client is short on money.

**Why:** 70 agents covers one day's calls, but nobody works 7 days, so you need a sixth more. Email is the source of
the complaints. Self-service is the lever that brings the headcount down without hurting service.

**Risks:** calls won't really be spread evenly, so peaks may need more staff. Customers may resist chatbots. Hiring
and training take time.

**Next steps:** check call patterns in today's emails for peaks, price local vs offshore staffing, and plan the
self-service tools.
