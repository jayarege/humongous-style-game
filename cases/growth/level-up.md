---
id: level_up
title: Level Up
source: Berkeley Haas 2025-26, page 112
type: Growth and Revenue
industries: [media, tech]
difficulty: Medium
led_by: interviewer
---

# Level Up

## Prompt

AxeGames is a mid-sized mobile game maker. Its hit, Gold Pixel Raider, is a free-to-play retro platformer with over
20M downloads worldwide, but revenue per player has stalled. Leadership wants a plan to earn more per player without
driving players away.

## Clarifying answers

Give these only if the candidate asks.

- **ARPU:** $1.20 per user, vs $2.50 for the industry.
- **Revenue mix:** 65% in-app purchases, 35% rewarded video ads.
- **Players:** 60% Gen Z, 30% Millennials, 10% other.
- **Markets:** global, strongest in North America and Southeast Asia.

## Framework

Pick 3:

- [x] Who are our players, and how much does each group spend? (segments, spending, lifetime value)
- [x] Where do players drop off before paying? (installs, retention, active use, purchases)
- [x] Which money-making features add revenue without raising churn? (passes, skins, ads, loot boxes)
- [ ] How do we get more downloads? *The game already has 20M. The problem is earning from them.*
- [ ] Should AxeGames build a console version? *A big bet that doesn't fix monetization of the current game.*
- [ ] How do we cut developer salaries? *A cost lever, not revenue per user.*

## Key facts

- Players fall into three groups: casual (50%, $0.10 a month, $1 lifetime value), engaged (40%, $1.50 a month, $7.50)
  and competitive (10%, $5 a month, $30).
- Half the players spend almost nothing, so moving casual players up to engaged is the biggest lever.
- Six possible features differ in how much they earn per user and how many players they drive away (Exhibit 3).

## Exhibit 1: Player funnel

```chart
{
  "kind": "bar",
  "categories": ["Installed", "Back on day 1", "Weekly active", "Made a purchase"],
  "series": [{ "name": "Share of installs", "values": [100, 40, 25, 2.5] }],
  "unit": { "suffix": "%" }
}
```

**Ask:** What stands out?

- [x] Players stick around, but very few pay: only 1 in 10 weekly players makes a purchase.
- [ ] Most players quit after day one, so retention is the main problem.
- [ ] The funnel looks healthy, so the problem must be pricing.

**Why:** A quarter of installs stay active each week, which is solid. The leak is at the purchase step, so the fix is
better offers and placement inside the game, not more players.

## Exhibit 2: Player segments

```chart
{
  "kind": "table",
  "categories": ["Share of players", "Monthly spend", "Lifetime value"],
  "series": [
    { "name": "Casual", "values": ["50%", "$0.10", "$1.00"] },
    { "name": "Engaged", "values": ["40%", "$1.50", "$7.50"] },
    { "name": "Competitive", "values": ["10%", "$5.00", "$30.00"] }
  ]
}
```

## Exhibit 3: Possible features

A bubble chart plots each feature's revenue per user against how much it raises churn. Custom avatars earn the least
(about $0.10 a user) with almost no churn. Daily ads earn $0.20 but add 5% churn. A battle pass earns $0.30 with
churn below the daily ads, and premium skins earn a little more with slightly higher churn. Energy limits ($0.40) and
loot boxes ($0.50) earn the most but drive the highest churn, above 7.5%.

## Math

**Ask:** AxeGames has 20M players. If 10% of all players move from casual ($0.10 a month) to engaged ($1.50 a month),
how much does monthly revenue per user rise?

- [ ] About $0.07
- [x] About $0.14
- [ ] About $0.28
- [ ] About $1.40

**Work:** 10% × 20M = 2M players. Each spends $1.50 − $0.10 = $1.40 more a month, so $2.8M more a month. $2.8M ÷ 20M
= $0.14 per user, more than a tenth of today's $1.20.

## Brainstorm

**Ask:** How could AxeGames turn more casual players into payers?

- **In the game:** a battle pass with free and paid tiers, premium skins, a cheap first-purchase starter pack.
- **Ads:** better placed rewarded ads, with a cap so they don't annoy players.
- **Community:** events, leaderboards and cross-promotion with other titles.

## Recommendation

- [x] Launch a battle pass and premium skins aimed at moving casual players to engaged. They earn well with
  moderate churn, and shifting just 10% of players lifts ARPU by about $0.14. Test in each segment first.
- [ ] Add loot boxes and energy limits. They earn the most per user.
- [ ] Spend on ads to grow downloads. More players means more revenue.

**Why:** Loot boxes and energy limits earn more but drive the most players away, and loot boxes draw controversy. The
funnel shows the leak is at the purchase step, not downloads.

**Risks:** battle passes need constant new content, they may sell less in price-sensitive markets like Southeast Asia,
and the ARPU gain may be optimistic.

**Next steps:** A/B test the features by segment, run a promotion to drive first purchases, and track retention
alongside revenue after launch.
