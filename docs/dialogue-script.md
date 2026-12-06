# Casebound: dialogue script

Everything every character says, world by world. Generated from the game's code by `npx tsx tools/export-dialogue.ts`, so it matches what plays; rerun it after editing dialogue. In choices, ✓ is the best answer and ~ is partial credit. Indented lines are the reply to that choice. … stands for a number the game fills in.

Where it lives in the code: cases in `src/casebound/content/cases.ts`; rooms, props and hidden cards in `content/places.ts`; minigames and the finale's doors in `content/minigames.ts`; Industry Practice questions in `content/formulas.ts`; scene lines in `scenes/PlaceScene.ts` and `scenes/finale.ts`.

## 1. Opening: the office and the Undercase

**Wren**: One more case. Then sleep. Okay. Maybe two more cases.
*(narration)*: The lamp flickers out. The floor tilts.
*(narration)*: Wren slides through the carpet like it's a playground slide, and lands in a pile of crumpled sticky notes.
**Gus**: Oh good, a person! Hold still, I want to draw a box around you.
**Wren**: Who are you?
**Gus**: Gus. Easel. Professional box enthusiast. Welcome to the Undercase, where problems go when nobody solves them.
**Wren**: How do I get home?
**Gus**: Same way everyone does. Crack a case in every district, then go talk to the Blank Page.
**Gus**: It's a giant empty whiteboard at the top of the city. Everyone's afraid of it.
**Wren**: It's just... empty?
**Gus**: Exactly. Terrifying. Let's warm up first.

*Click Desk lamp:*

- *(narration)*: The lamp hums.
- *(narration)*: The lamp hums louder.
- *(narration)*: The lamp flickers. Ominously.

*Click Mug:*

- **Mug**: Round it.
- **Mug**: Round it more.
- **Mug**: Everything is about 1 if you believe in yourself.

## 2. The Lobby: The Vending Oracle (tutorial)

**Vending Oracle**: Mmmmhm. A sad vending machine hum.
**Gus**: Let's warm up first. That vending machine looks like it has a problem.
**Gus**: Click on things to talk to them. Try the vending machine.

*Click The Unspeakable Cabinet:*

- *(narration)*: The cabinet strains against its padlock.
- **The Unspeakable Cabinet**: Mmmf. I know a four-letter word for buckets. I can't say it.
- **The Unspeakable Cabinet**: It starts with M and ends with E. That's all you get.

*Framework Card hidden here:* "Restate the goal with a metric and a timeframe."

*After the case is solved, clicking the host:*

**Vending Oracle**: It does not depend anymore. Go on, the city is waiting.

**Case brief (The Vending Oracle):** Your client is the Vending Oracle, a snack machine in the lobby of the Grand Undercase Hotel. Its profit fell 20% this quarter compared with last quarter. The owner has asked you to find out why, and what to do about it.

*Case type: Warm-up*

#### The prompt

**Gus**: Step one: lock the objective. A goal, a metric and a timeframe, one tile at a time.
**Gus**: If you ever get stuck, click Hint. Your own brain helps, but it costs half a star.
**Vending Oracle**: My snack profits fell 20% this quarter. Why? It depends.

#### Objective

*Goal*

- ✓ figure out why profit fell and how to fix it
- sell more snacks to make up the gap
  - **Gus**: That's a fix. We don't know what broke yet.
- figure out why sales fell and win them back
  - **Gus**: Did sales fall? The Oracle said profit. Sales might be fine.

*Metric*

- ✓ quarterly profit
- quarterly revenue
  - **Gus**: Revenue is only half of profit. The Oracle said profit.
- snacks sold per night
  - **Vending Oracle**: That is a number. It is not the number.

*Timeframe*

- ✓ this quarter vs last
- this year vs last year
  - **Gus**: The drop is this quarter. Compare like with like.
- since the dawn of snacks
  - **Vending Oracle**: That depends.

**Wren**: So you want to know why quarterly profit dropped 20% versus last quarter, and what to do about it.
**Vending Oracle**: It depends. But yes.

#### Question Lanterns

**Gus**: You get three Question Lanterns. Spend them on things your board can't answer by itself.
- ✓ How do you make money: what do you sell, and to whom?
  - **Vending Oracle**: Chips and soda, mostly to the night cleaning crew.
- ✓ Did prices or anything about the machine change this quarter?
  - **Vending Oracle**: The landlord raised my electricity rate.
- Is the drop in revenue, costs, or both?
  - **Gus**: That's what your board is for, friend.
- ✓ What does success look like?
  - **Vending Oracle**: Back to last quarter's profit within two quarters.
- What do you think I should recommend?
  - **Vending Oracle**: It depends. That is your job.
- How much does a bag of chips cost?
  - **Vending Oracle**: One dollar.
  - **Gus**: Detail for later. Ask about what changed.

#### Board: Build the Board

**Gus**: Now the board. Drag three or four cards into your framework. Every bucket has to be a question.
**Gus**: Hit Submit and the right ones light up green. Red ones go back to the pile, and you try again.
*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Did revenue fall: fewer buyers, fewer items each, or lower prices?
- ✓ Did costs rise: stock, electricity, restocking?
- ✓ Is it the lobby or just me (is the coffee cart down too)?
- Revenue
  - **Gus**: That's a word. I need a question.
- Did profit fall: revenue minus cost?
  - **Gus**: We know it fell. That's the question, not a bucket.
- How do we cut costs: stock, electricity?
  - **Gus**: That's a fix. First find out whether costs rose.

#### Plant your flag

**Gus**: Plant your flag: where do you start, and what do you expect to find?
*Which bucket do you start with?*

- ✓ Costs, because the electricity rate changed
- ~ Revenue, because that's the usual first check
  - **Gus**: Not bad, but the Oracle already handed you a cost clue.
- ~ The coffee cart, to rule out the whole lobby
  - **Gus**: Worth checking, but it's not where the clue points.

*What's your hypothesis?*

- ✓ Electricity cost jumped while sales held flat
- The coffee cart is taking the night crew's business
  - **Vending Oracle**: The night crew still buys from me. Follow the clues, not the cart.
- Stock costs rose and prices didn't keep up
  - **Gus**: Nothing says stock costs rose. Only electricity did.

#### Drive the case

**Gus**: Data's coming. Don't just read it. Tell me the so what.
*Data card:* Sales flat at 400 items. Electricity up from $40 to $120 a month.

*So what?*

- ✓ Revenue held, so the whole drop is on the cost side.
- Sales are flat, so the fix is to grow sales.
  - **Gus**: Flat sales didn't cause the drop. Look at what moved.
- Electricity tripled, so raise prices to cover it.
  - **Gus**: Maybe later. First the so what: where did the drop come from?

*Math: Electricity went from $40 to $120 a month. How much more does the Oracle pay each month?*

- $60
- ✓ $80
- $120

#### Close

**Gus**: Close it out: answer first, then your reasons, the risk and a next step.
*Your recommendation*

- ✓ Profit fell because electricity tripled while sales held flat. Switch to an overnight energy-saving mode and renegotiate the rate, with a 10 cent price rise as the backup.
- Profit fell because electricity tripled. Raise every snack price by 50% this week so the new bill is covered right away, and check sales after a month.
  - **Vending Oracle**: The night crew would riot. It depends, but no.
- There are many factors here, like revenue and costs, so I'd want a lot more data before I give an answer.
  - **Gus**: Answer first! Say what's going on, then why.

**Vending Oracle**: It... does not depend. Thank you.
*(narration)*: You earned the Question Lanterns, the Objective tiles and the Hypothesis Flag.
**Gus**: And I'm drawing a box around all three. Proudly.

#### The Partner's debrief

**Gus**: One more thing a partner would ask: did restocking costs change too? Always check the whole cost side.

#### Hints

1. The Oracle wants profit back. Profit has two halves: revenue and cost.
2. The Oracle already told me something changed on the cost side.
3. Costs, then: the electricity rate went up. That's where I'd start.

**Gus**: That's the whole loop! Every district out there has a client with a problem just like that.
**Gus**: Crack all eight and we go talk to the Blank Page. Oh, and keep an eye out for Framework Cards. They're hidden everywhere.
**Gus**: Psst. Exhibit A showed up on the wall. It's got a mystery for you, if you want it.

## 3. Margin Market (Profitability)

*Host: Barnaby Bunch*

*Click Lettuce:*

- **Lettuce**: I'm not wilting, I'm resting.
- **Lettuce**: Okay, I'm a little wilted.
- **Lettuce**: Tell Barnaby the shrink numbers. I dare you.

*Click Umbrella stand:*

- **Umbrella stand**: Eleven umbrellas.
- **Umbrella stand**: Still eleven.
- **Umbrella stand**: Twelve! No wait, that's a mop.

*Framework Card hidden here:* "Find where the change is concentrated before you name a cause."

*After the case is solved, clicking the host:*

**Barnaby Bunch**: Sunny, actually. Thanks to you.

**Case brief (Barnaby's Market):** Your client is Barnaby's Market, a regional grocery chain with 60 stores. Profit has fallen 15% over the past two years. The owners want profit back to its old level within 18 months, and have asked you to find what's driving the decline and how to fix it.

*Case type: Profitability*

#### The prompt

**Barnaby Bunch**: Profits are down 15% over two years. It's the rain. It's always the rain.
**Wren**: It's been raining for two years?
**Barnaby Bunch**: In my heart, yes.

#### Objective

*Goal*

- ✓ find why profit fell and how to recover it
- find why sales fell and win shoppers back
  - **Gus**: Barnaby said profit. Sales may be only part of it.
- find costs to cut back to the old margin
  - **Gus**: That assumes it's a cost problem. We don't know that yet.

*Metric*

- ✓ profit, down 15%
- same-store sales growth
  - **Gus**: Useful later. But the problem he brought is profit.
- market share vs discounters
  - **Barnaby Bunch**: Share of what? Umbrellas?
  - **Gus**: Share is a driver. Profit is the goal.

*Timeframe*

- ✓ down over two years; recover within 18 months
- down this year; recover by next quarter
  - **Barnaby Bunch**: It's been two years of drizzle. One quarter is a miracle.
- down over two years; recover within 5 years
  - **Gus**: He wants it back in 18 months. Use his clock.

**Wren**: So you want to know why profit fell 15% over two years, and how to recover it within 18 months.
**Barnaby Bunch**: That does sound better than 'it's the rain.'

#### Question Lanterns

- ✓ How do you make money, and what changed in the business?
  - **Barnaby Bunch**: Groceries. Private label is growing slowly. Not much else changed.
- ✓ Are competitors seeing the same decline?
  - **Barnaby Bunch**: The discount chain across the street is thriving. Rain and all.
- ✓ What does recovery look like, and by when?
  - **Barnaby Bunch**: Back to our old margin within 18 months.
- Is the problem in revenue or in cost?
  - **Barnaby Bunch**: You tell me. You're the consultant.
  - **Gus**: Your board answers that one.
- Should we close the weakest stores?
  - **Barnaby Bunch**: Close stores? In this weather?
  - **Gus**: That's a recommendation dressed up as a question.
- What do you think is causing it?
  - **Barnaby Bunch**: The rain.
  - **Gus**: We already had his theory. Ask for facts.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is the decline on the revenue side? (traffic, basket size, price gap vs discounters)
- ✓ Is it on the cost side? (cost of goods, labor, shrink, distribution)
- ✓ Is it the market or the client? (are competitors down too?)
- ✓ What levers would fix it? (private label, promos, store closures)
- How attractive is the grocery market? (size, growth, trends)
  - **Gus**: That's a market-entry bucket. He's already in the market.
- Are revenues and sales down? (traffic, basket)
  - **Gus**: That overlaps your revenue bucket. Keep the buckets separate.
- How do we cut costs? (labor hours, shrink)
  - **Gus**: That's a fix, and it overlaps the cost bucket.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Is it the market or the client?
- ~ Is the decline on the revenue side?
  - **Gus**: Fine start. But whether it's the market or Barnaby changes everything downstream.
- Is it on the cost side?
  - **Gus**: Possible. But first check whether everyone's hurting. That changes where you look.

*What's your hypothesis?*

- ✓ Traffic is leaking to value competitors
- Labor costs are squeezing the whole industry
  - **Barnaby Bunch**: The discount chain across the street looks pretty unsqueezed to me.
- Shoppers are buying less per trip as prices rise
  - **Gus**: Then the discounter would be hurting too. It's thriving.

#### Drive the case

*Data card:* Same-store sales down 6%. Transactions down 9%. Average basket up 3%.

*So what?*

- ✓ It's traffic, not basket: fewer shoppers, each spending a bit more.
- Baskets are up, so loyal shoppers are fine and it's really a cost problem.
  - **Gus**: Sales fell 6%. That's revenue, and it's coming from fewer trips.
- Shoppers are trading down to cheaper items, so push premium brands.
  - **Gus**: Baskets went up, not down. Trading down would shrink them.

*Math: Profit was $40M. It's now $34M. What percent drop is that?*

- 6%
- ✓ 15%
- 18%

#### Close

*Your recommendation*

- ✓ Profit fell because traffic dropped 9% as shoppers moved to discounters, while baskets held. Compete on value: expand private label and sharpen promotions, tested on 50 key items in 5 stores to avoid a price war.
- Profit fell because costs rose across the industry. Cut labor hours and renegotiate with suppliers to restore the old margin within 18 months. The risk is service slipping, so pilot the new schedules in 5 stores first.
  - **Gus**: The discounter across the street is thriving. It's not the industry, and the data says traffic.
- Profit fell because traffic dropped 9% as shoppers moved to discounters. Win them back by matching the discounter's price on every item from next month. The risk is margin, so fund it with cheaper store-brand sourcing.
  - **Barnaby Bunch**: Every item?
  - **Gus**: Right diagnosis. But matching every price starts a war you can't win. Pick your battles.

**Barnaby Bunch**: So it's not the rain?
**Wren**: It's the store across the street.
**Barnaby Bunch**: Huh. Closes umbrella. Sunny, actually.

#### The Partner's debrief

**Barnaby Bunch**: Wait. Did you check whether shrink got worse? That would show up as cost, not traffic.
**Wren**: Good catch. That's on my cost bucket. I'd check it next.

#### Hints

1. Barnaby wants profit back. Profit has two halves.
2. I haven't checked if everyone else is hurting too.
3. Is this the market or just Barnaby? That should be a bucket.

## 4. The Border Docks (Market entry)

*Host: Dr. Helga Sprocket*

*Click Overstuffed suitcase:*

- **Overstuffed suitcase**: Mmph.
- **Overstuffed suitcase**: MMPH.
- *(narration)*: It pops open. A tiny robot arm waves.

*Click Customs sign:*

- **Customs sign**: Declare all frameworks.
- **Customs sign**: Especially the memorized ones.

*Framework Card hidden here:* "A big market isn't a winnable one. Ask who's already there."

*After the case is solved, clicking the host:*

**Dr. Helga Sprocket**: Three suitcases unpacked. Only nine to go.

**Case brief (Sprocket Surgical):** Your client is Sprocket Surgical, a European maker of surgical robots, sold to hospitals in 12 countries. The company is considering entering the United States. The CEO, Dr. Helga Sprocket, has asked you whether it should.

*Case type: Market entry*

#### The prompt

**Dr. Helga Sprocket**: We are entering America. The suitcases are packed. I just need you to agree.
**Wren**: What does success look like?
**Dr. Helga Sprocket**: Success looks like me, in America, with my suitcases.

#### Objective

*Goal*

- ✓ decide whether to enter the US
- decide how to enter the US
  - **Gus**: How comes after whether. She hasn't earned the yes yet.
- estimate the size of the US market
  - **Gus**: Size is one input. She needs a go or no-go.

*Metric*

- ✓ ? (ask Helga for her target)
  - **Dr. Helga Sprocket**: Fine. $100M in revenue within three years, at a positive margin.
  - *(narration)*: That cost one Question Lantern.
- US market share in year one
  - **Dr. Helga Sprocket**: Share is nice. Money is nicer.
  - **Gus**: When you don't know her target, ask for it.
- number of hospitals signed
  - **Gus**: A driver, not the goal. When you don't know her target, ask for it.

*Timeframe*

- ✓ within three years
- within the first year
  - **Gus**: She said three years. Hospital sales are slow anyway.
- within ten years
  - **Dr. Helga Sprocket**: Ten years? My suitcases will be antiques.
  - **Gus**: She said three.

**Wren**: So you want to decide whether to enter the US, where success is $100M in revenue within three years at a positive margin.
**Dr. Helga Sprocket**: Yes. And with suitcases.

#### Question Lanterns

- ✓ Who buys, and how do they decide?
  - **Dr. Helga Sprocket**: Hospital capital committees, plus surgeons. Sales take 12 to 18 months.
- ✓ Any constraints on budget or approvals?
  - **Dr. Helga Sprocket**: We have not filed for FDA clearance yet.
- ✓ Who's already there, and how strong are they?
  - **Dr. Helga Sprocket**: One big incumbent. Everyone knows their robot.
- How big is the US market?
  - **Dr. Helga Sprocket**: Very. That's why I packed so much.
  - **Gus**: Your first bucket answers that.
- Which states should we launch in first?
  - **Gus**: That's an entry detail. Whether comes before where.
- Do you think we should go?
  - **Dr. Helga Sprocket**: Yes! Wait, that's your job.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is the US market attractive? (procedures, penetration, reimbursement)
- ✓ Can the client win? (edge vs the incumbent, switching costs, service)
- ✓ Do the economics work? (investment, unit economics, payback)
- ✓ How should they enter, and what could go wrong?
- Who are the competitors? (the incumbent, startups)
  - **Gus**: That fits inside 'can the client win.' Don't split it out.
- What's the best marketing plan? (trade shows, surgeon training)
  - **Gus**: Too early, and it's part of how to enter.
- Is the US better than Europe? (size, growth)
  - **Dr. Helga Sprocket**: Europe is home.
  - **Gus**: She's deciding on the US. Comparing markets isn't the question.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Can the client win?
- ~ Is the US market attractive?
  - **Gus**: Fair, but everyone already agrees it's big. The open question is whether Helga can win it.
- Do the economics work?
  - **Gus**: The economics depend on how many hospitals she can win. Start there.

*What's your hypothesis?*

- ✓ The market is big, but displacing the incumbent is the deciding question
- The market is big enough that even a small share of hospitals hits $100M
  - **Gus**: Maybe. But that assumes hospitals will switch. Will they?
- FDA clearance is the deciding question: no clearance, no sales, whatever the competition
  - **Gus**: It's a timing risk. Winning hospitals is what decides it.

#### Drive the case

*Data card:* The incumbent holds 80% of installed systems. Hospitals keep a system 7 to 10 years.

*So what?*

- ✓ Most of the market is locked up for years, so near-term sales come from new hospitals.
- 80% is taken, but the other 20% is open, so a head-on launch still works.
  - **Gus**: Is 20% enough for $100M in three years? Check before cheering.
- The incumbent is dominant, so the US is unattractive and she should stay home.
  - **Gus**: Locked, not hopeless. New hospitals and surgery centers are still open.

*Math: To hit $100M a year at $2M per robot (including consumables), how many systems?*

- 5
- ✓ 50
- 500

#### Close

*Your recommendation*

- ✓ Enter, but not head-on. Hospitals keep systems 7 to 10 years, so target hospitals with no robot yet, starting with surgery centers. The risk is FDA timing, so file for clearance before hiring a sales force.
- Don't enter. The incumbent holds 80% and hospitals keep systems 7 to 10 years, so $100M in three years isn't reachable. Revisit in three years, once FDA clearance is in hand and contracts start to expire.
  - **Gus**: Not head-on, sure. But new hospitals are open. Don't walk away from them.
- Enter head-on. The US is the biggest market, so hire a large sales force and offer steep discounts to pull hospitals off the incumbent. The risk is FDA timing, so file for clearance first.
  - **Gus**: They keep systems 7 to 10 years. A discount won't beat a contract.

**Dr. Helga Sprocket**: So I unpack... some suitcases?
**Wren**: Three of them.

#### The Partner's debrief

**Dr. Helga Sprocket**: And if a partner already sells into those hospitals?
**Wren**: Then partnering could beat building our own sales force. That's my entry bucket.

#### Hints

1. Big market. But is it big for her?
2. I haven't asked who's already there.
3. Can the client actually win? That's its own bucket.

## 5. Runway Row (Pricing)

*Host: Tug*

*Click Windsock:*

- **Windsock**: Business is blowing steady.
- **Windsock**: Leisure is gusty.
- **Windsock**: I'm just a sock. Why are you asking me?

*Click Departure board:*

- **Departure board**: DELAYED.
- **Departure board**: STILL DELAYED.
- **Departure board**: DELAYED, BUT WITH CONFIDENCE.

*Framework Card hidden here:* "Segment before you set a price."

*After the case is solved, clicking the host:*

**Tug**: Still got the coin. Haven't needed it once.

**Case brief (Tugboat Air):** Your client is Tugboat Air, a regional airline flying 40 routes. Management is considering a 5% fare increase on all routes for next year's schedule. They have asked you whether the increase would raise profit over the next year.

*Case type: Pricing*

#### The prompt

**Tug**: Heads, we raise prices 5%. Tails, we raise them anyway. I'd still like a second opinion.
**Wren**: What happens if the coin lands on its edge?
**Tug**: Then I'd need a consultant. Which is why you're here.

#### Objective

*Goal*

- ✓ decide whether a 5% fare increase raises profit
- decide whether a 5% fare increase raises revenue
  - **Gus**: Revenue can rise while profit falls. Tug cares about profit.
- find the fare that sells the most tickets
  - **Tug**: That's zero dollars.
  - **Gus**: Cheap fares sell the most tickets. Not the point.

*Metric*

- ✓ profit on these routes
- revenue per seat on these routes
  - **Gus**: Close, but it ignores costs.
- load factor (share of seats filled)
  - **Tug**: Full planes are nice. Profitable planes are nicer.

*Timeframe*

- ✓ over the next year
- over the next month
  - **Gus**: Too short. Rivals take weeks to react.
- over the next five years
  - **Gus**: A fare change gets judged in a year. Five is fleet planning.

**Wren**: So you want to know whether a 5% fare increase raises profit on these routes over the next year.
**Tug**: Put that way, it sounds less like a coin flip.

#### Question Lanterns

- ✓ Who are the customers, by segment?
  - **Tug**: 40% business travelers, 60% leisure.
- ✓ How have competitors priced recently?
  - **Tug**: Rivals raised fares last spring and held them.
- ✓ How much of the cost changes with volume?
  - **Tug**: Almost none in the short run. The planes fly either way.
- What's the right price?
  - **Tug**: That's what I'm paying you for.
- How many planes do you have?
  - **Tug**: Twelve.
  - **Gus**: Interesting, but it doesn't change the fare decision.
- What would you do?
  - *(narration)*: Tug flips the coin.
  - **Tug**: Tails.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How will demand respond? (business vs leisure, price-sensitive share)
- ✓ What's the net revenue effect? (price up times volume change)
- ✓ What's the cost effect? (mostly fixed in the short run)
- ✓ What are the alternatives and risks? (fare rules, premium-only, fare war)
- Where are our prices today? (vs competitors)
  - **Gus**: That's data for the demand bucket, not its own question.
- Do customers like us? (loyalty, satisfaction)
  - **Gus**: That overlaps how demand responds.
- How do we cut costs? (fuel, crew)
  - **Gus**: Off the question. This is about fares.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How will demand respond?
- ~ What's the cost effect?
  - **Gus**: Costs barely move here, so they won't decide it.
- What's the net revenue effect?
  - **Gus**: That depends on how demand responds. Start upstream.

*What's your hypothesis?*

- ✓ A raise on business-heavy routes is profitable: demand is inelastic and costs are fixed
- Any raise loses money, because passengers switch to other airlines
  - **Tug**: Rivals raised fares last spring and kept their passengers.
- A raise on leisure routes is profitable, because there are more leisure travelers
  - **Gus**: More of them, and the most price-sensitive. Squeeze the wrong group and they leave.

#### Drive the case

*Data card:* Business demand drops 2% for a 5% price increase. Leisure demand drops 10%.

*So what?*

- ✓ Business travelers barely react, so aim the raise at them.
- Demand drops in both groups, so the raise loses money.
  - **Gus**: A 2% drop for a 5% raise still makes money. Do the math.
- Leisure is 60% of passengers, so start the raise there.
  - **Gus**: Leisure travelers react the most. Wrong group to squeeze.

*Math: Revenue is $100M. Price goes up 5% and volume goes down 4%. New revenue is about:*

- $99M
- ✓ $101M
- $105M

#### Close

*Your recommendation*

- ✓ Raise fares only on business-heavy routes. Business demand barely moves and costs are fixed, so it's nearly pure profit. Hold leisure fares, and watch rival fares for two weeks in case they undercut.
- Raise all fares 5%. Revenue rises about 1% overall and costs are fixed, so it pays even after leisure passengers drop off. The risk is a rival undercutting us, so watch their fares for two weeks.
  - **Gus**: It pays, but it's not the best answer. Segment it and keep the leisure travelers.
- Hold fares. Leisure demand drops 10% and leisure is 60% of passengers, so the volume risk outweighs the price gain. Revisit next spring, and track rival fares in case they raise first.
  - **Gus**: That's half the data. Business travelers barely react.

*(narration)*: Tug pockets the coin.
**Tug**: I'll keep this for emergencies.

#### The Partner's debrief

**Tug**: What if a competitor doesn't follow?
**Wren**: Then we watch business bookings closely and pull back if share drops. That's my risk bucket.

#### Hints

1. Revenue isn't profit. What does Tug actually want?
2. I'm treating all passengers like one group.
3. How does demand respond, by segment? That's my first bucket.

## 6. The Greenhouse (Growth strategy)

*Host: Quill*

*Click Watering can:*

- **Watering can**: I water everything.
- **Watering can**: Even the cactus.
- **Watering can**: Especially the cactus. Nobody asked the cactus.

*Click Seed packet labeled AI:*

- **Seed packet labeled AI**: Plant me!
- **Seed packet labeled AI**: Plant me somewhere specific!
- **Seed packet labeled AI**: Okay, plant me next to a real customer problem.

*Framework Card hidden here:* "Sort ideas into core, adjacent and new, then rank them."

*After the case is solved, clicking the host:*

**Quill**: Year five. Dog food. I've written it down.

**Case brief (Quillwork):** Your client is Quillwork, a scheduling software company that sells to clinics and salons. Revenue is $50M today. The board wants to double it to $100M within four years, and the CEO has asked you which growth options to pursue.

*Case type: Growth strategy*

#### The prompt

**Quill**: We need to double revenue in four years. Should we do AI? Yes. Europe? Yes. Dog food? Probably yes!
**Wren**: You sell scheduling software.
**Quill**: Dogs have schedules!

#### Objective

*Goal*

- ✓ find the growth options that double revenue, ranked by size and feasibility
- list every growth idea and estimate how big each one could be by year four
  - **Quill**: Yes! All of them!
  - **Gus**: Listing isn't choosing. She needs a ranking.
- decide whether expanding into Europe can double revenue in four years
  - **Gus**: That's one option. The goal is doubling, however we get there.

*Metric*

- ✓ revenue, from $50M to $100M
- profit, from $10M to $20M
  - **Gus**: She said double revenue. Don't change the target.
- customers, from 2,000 to 4,000
  - **Gus**: New customers are one path. Existing ones can grow too.

*Timeframe*

- ✓ within four years
- within two years
  - **Quill**: Ooh, faster!
  - **Gus**: She said four. Don't add pressure she didn't ask for.
- within ten years
  - **Gus**: She said four.

**Wren**: So you want the growth options that take revenue from $50M to $100M within four years, ranked by size and feasibility.
**Quill**: Ranked? I love all my ideas equally.

#### Question Lanterns

- ✓ Where does growth come from today?
  - **Quill**: Existing customers grow 8% a year. New customers are slowing down.
- ✓ What capabilities and budget do you have?
  - **Quill**: A strong product team. A small sales team.
- ✓ What's off the table?
  - **Quill**: Nothing! Okay, the board said no acquisitions this year.
- How big is the scheduling software market?
  - **Gus**: Your board covers that. Ask what you can't look up.
- Which of your ideas do you like best?
  - **Quill**: All of them equally, like children.
- Should we do AI?
  - **Quill**: YES.
  - **Gus**: That's her idea, not a question about her business.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How much more can the core deliver? (expansion, pricing, churn)
- ✓ Which adjacent moves are biggest? (new verticals, mid-market)
- ✓ Are there new businesses worth it? (payments add-on, partnerships)
- ✓ How do we rank and fund them? (size, feasibility, fit, time)
- Organic or inorganic growth? (build vs buy)
  - **Gus**: A label pair, and 'buy' is off the table this year.
- Should we acquire a competitor? (targets, price)
  - **Quill**: The board said no acquisitions this year.
  - **Gus**: Off the table.
- How fast is the software market growing? (size, trends)
  - **Gus**: Context, not a path to $100M. It fits inside the core bucket.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How much more can the core deliver?
- ~ Which adjacent moves are biggest?
  - **Gus**: Fair, but existing customers are growing. Check the core first.
- How do we rank and fund them?
  - **Gus**: You can't rank options you haven't sized. Start with the core.

*What's your hypothesis?*

- ✓ Expansion within current customers closes most of the gap
- New customers in a new vertical close most of the gap
  - **Gus**: New customers are slowing. Existing ones are growing 8%.
- A price increase on the core closes most of the gap
  - **Gus**: Price helps, but doubling on price alone would drive customers away.

#### Drive the case

*Data card:* Customers using 3+ modules expand 25% a year. Only 30% of customers use 3+ modules.

*So what?*

- ✓ Moving customers onto more modules is the biggest lever, and cheaper than new customers.
- Only 30% use 3+ modules, so most customers don't value them. Fix the product first.
  - **Gus**: The ones who use them grow fast. That's room, not a flaw.
- Heavy users already expand 25% a year, so the core is maxed out. Look elsewhere.
  - **Gus**: Only 30% are heavy users. 70% haven't started.

*Math: $50M to $100M in 4 years. About what yearly growth does that need?*

- About 15%
- ✓ About 19%
- About 25%

#### Close

*Your recommendation*

- ✓ Grow the core first. Customers on 3+ modules expand 25% a year and only 30% are there, so cross-selling closes about half the gap. Add one adjacent vertical for the rest, and hire customer success managers first.
- Grow through new customers. Existing customers only grow 8% a year, so launch two new verticals and Europe in year one. The risk is a small sales team, so hire sales reps in each new market first.
  - **Gus**: New customers are slowing, and the sales team is small. That's the hard road.
- Grow the core by raising prices 20% across all modules, then add 5% a year. With no new spend, that nearly doubles revenue in four years. The risk is churn, so grandfather the biggest accounts.
  - **Gus**: Price can't carry it alone. Customers would leave before you doubled.

**Quill**: And the dog food?
**Wren**: Year five. Maybe.

#### The Partner's debrief

**Quill**: What if customers don't want more modules?
**Wren**: Then the adjacent vertical carries more of the load. That's why it's on the board.

#### Hints

1. Quill has a lot of ideas and no ranking.
2. Some ideas are core, some are adjacent, some are brand new.
3. Which bucket gets us closest to double? That's where to start.

## 7. The Auction Hall (Corporate M&A)

*Host: Duke Mergeworth*

*Click Auctioneer's gavel:*

- **Auctioneer's gavel**: Going once.
- **Auctioneer's gavel**: Going twice.
- **Auctioneer's gavel**: Going to ask about synergies first, actually.

*Click Chandelier:*

- **Chandelier**: Sparkle.
- **Chandelier**: Sparkle, but with negative cash flow.

*Framework Card hidden here:* "A deal works only if net synergies beat the premium."

*After the case is solved, clicking the host:*

**Duke Mergeworth**: I kept the lamp. It's lovely.

**Case brief (Mergeworth Foods):** Your client is Mergeworth Foods, a large packaged-food company. It has agreed in principle to buy Crunchwell Snacks, a fast-growing snack maker, at a 40% premium to its value on its own. The CEO, Duke Mergeworth, wants to know whether the deal creates value for Mergeworth's shareholders.

*Case type: Corporate M&A*

#### The prompt

**Duke Mergeworth**: I've bid on this company. Also the lamp. Also that chandelier. Tell me the company was a good idea.
**Wren**: What's the asking price?
**Duke Mergeworth**: A 40% premium. But look how it shines!

#### Objective

*Goal*

- ✓ decide whether buying the target creates value
- decide how much to bid to win the auction
  - **Auctioneer**: Sold! To the gentleman who didn't check the synergies!
  - **Gus**: Winning isn't the goal. Winning at a good price is.
- decide whether the target is a good company
  - **Gus**: A good company and a good deal aren't the same thing.

*Metric*

- ✓ value for Mergeworth's shareholders
- combined revenue after the deal
  - **Duke Mergeworth**: Bigger!
  - **Gus**: Bigger isn't better if you overpay.
- the target's revenue growth rate
  - **Duke Mergeworth**: It's growing!
  - **Gus**: A driver, not the goal.

*Terms*

- ✓ at today's price: a 40% premium
- at fair value, with no premium
  - **Gus**: That's not the offer on the table. Judge the real price.
- at whatever price wins the auction
  - **Gus**: Price is the whole question.

**Wren**: So you want to decide whether buying the target at a 40% premium creates value for your shareholders.
**Duke Mergeworth**: When you say it like that, it sounds like homework.

#### Question Lanterns

- ✓ Why this target, strategically?
  - **Duke Mergeworth**: It gets us into the fast-growing snack aisle.
- ✓ What's the price, and what's it worth on its own?
  - **Duke Mergeworth**: $1.4B price. On its own, it's worth about $1.0B.
- ✓ How would we combine them?
  - **Duke Mergeworth**: Shared distribution and one sales force.
- Who else is bidding?
  - **Duke Mergeworth**: Rivals. Shinier rivals.
  - **Gus**: Interesting, but it doesn't change what the target is worth to you.
- Is the target profitable?
  - **Gus**: Your board covers that. Ask about price and plans.
- Should we buy it?
  - **Duke Mergeworth**: Yes!
  - **Gus**: That's your job.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Does the deal make strategic sense? (fit, alternatives)
- ✓ What is the target worth on its own?
- ✓ What synergies are real, and what do they cost?
- ✓ Does price beat value, and can we integrate?
- Is the target a good business? (brand, growth)
  - **Gus**: That overlaps 'worth on its own.'
- How big is the snack market? (size, growth)
  - **Gus**: It fits inside strategic sense. Don't make it its own bucket.
- How will we pay? (cash, stock, debt)
  - **Gus**: Matters later. First, is it worth it at all?

#### Plant your flag

*Which bucket do you start with?*

- ✓ What synergies are real, and what do they cost?
- ~ Does the deal make strategic sense, and what are the alternatives?
  - **Gus**: Fine, but the premium is the sticking point. Synergies decide it.
- What is the target worth on its own, before synergies?
  - **Gus**: Useful, but it doesn't settle the premium. Synergies do.

*What's your hypothesis?*

- ✓ Synergies won't cover a 40% premium
- Revenue synergies in the snack aisle will cover the premium
  - **Gus**: Revenue synergies are the least reliable kind. Don't lean on them.
- The target is worth more than the price because it's growing fast
  - **Gus**: Its value on its own already counts the growth. That's $1.0B.

#### Drive the case

*Data card:* Cost synergies: $20M a year from year 2. Revenue synergies uncertain. Cost to achieve: $50M.

*So what?*

- ✓ Even valued at 10x, cost synergies fall well short of the $400M premium.
- At 10x, $20M a year is worth $200M, so it covers half the premium. Close enough.
  - **Gus**: Half isn't enough. And you forgot the $50M it costs to get there.
- Cost synergies fall short, so revenue synergies have to make up the rest.
  - **Gus**: The card says they're uncertain. Don't bet the deal on them.

*Math: Price $1.4B, worth $1.0B on its own. Synergies $20M a year at 10x, minus $50M to achieve. Value created vs the premium?*

- Creates about $150M
- ✓ Destroys about $250M
- Destroys about $200M

#### Close

*Your recommendation*

- ✓ Don't buy at this price. The premium is $400M but net synergies are worth about $150M, so the deal destroys roughly $250M. Bid no more than a 15% premium, and check whether a distribution partnership gets most of the benefit.
- Buy it. It opens the fast-growing snack aisle, and revenue synergies should close the $250M gap as the sales forces combine. The risk is integration, so name one leader for the merged sales team on day one.
  - **Duke Mergeworth**: Hooray!
  - **Gus**: Uncertain synergies don't fill a known hole.
- Don't buy. The target is worth $1.0B on its own, so any premium above that destroys value for the Duke's shareholders. Offer $1.0B, and walk away if a rival bids higher.
  - **Gus**: Too strict. Net synergies justify some premium, about $150M of it.

*(narration)*: The Duke lowers his paddle.
**Duke Mergeworth**: And the lamp?
**Wren**: Keep the lamp.

#### The Partner's debrief

**Duke Mergeworth**: What if a rival buys it instead?
**Wren**: Then a distribution partnership might get most of the benefit. That's in my strategy bucket.

#### Hints

1. A good company and a good deal aren't the same thing.
2. I need to compare what we pay above its value to what we gain.
3. Do synergies, net of cost, beat the 40% premium? That decides it.

## 8. The Vault (PE due diligence)

*Host: Okafor*

*Click Vault door:*

- **Vault door**: Clunk.
- **Vault door**: Clunk, but leveraged.
- **Vault door**: Five years, then I open.

*Click Spreadsheet:*

- **Spreadsheet**: Tab 1: Assumptions.
- **Spreadsheet**: Tab 47: Assumptions_FINAL_v2.
- **Spreadsheet**: Tab 48: Please don't scroll down.

*Framework Card hidden here:* "A fund has no synergies: growth, margin, multiple, debt."

*After the case is solved, clicking the host:*

**Okafor**: A larger platform, at about 10x. Now you're talking.

**Case brief (Vaultline Capital):** Your client is Vaultline Capital, a private equity fund. It is considering buying StrideWell, a chain of 60 physical therapy clinics, for 10x EBITDA. The fund targets about 2.5x its money over a five-year hold. The partner on the deal has asked you whether the fund should buy at that price.

*Case type: PE due diligence*

#### The prompt

**Okafor**: We're looking at buying this company. What's the exit?
**Wren**: We haven't bought it yet.
**Okafor**: That's never stopped me from asking.

#### Objective

*Goal*

- ✓ decide whether the fund should buy at 10x EBITDA
- find synergies with the fund's other clinics
  - *(narration)*: Okafor finally looks up.
  - **Okafor**: Whose synergies? We're a fund.
- decide what the fund should bid to win the deal
  - **Gus**: Close, but the question is whether 10x works, not how to win.

*Metric*

- ✓ about 2.5x the fund's money
- EBITDA growth of 10% a year
  - **Okafor**: Growth is a means. The return is the end.
- a 10x exit multiple
  - **Okafor**: That's an assumption, not a target.

*Timeframe*

- ✓ over a five-year hold
- over a ten-year hold
  - **Okafor**: Our fund has to give the money back. Five years.
- over the first year
  - **Okafor**: That's not private equity. That's a lottery.

**Wren**: So the fund wants to know whether to buy at 10x EBITDA, and whether it can return about 2.5x over five years.
**Okafor**: And the exit. Always the exit.

#### Question Lanterns

- ✓ What's the price and current EBITDA?
  - **Okafor**: $20M EBITDA at 10x. So $200M.
- ✓ What does the management plan assume?
  - **Okafor**: Five new clinics a year. Flat reimbursement.
- ✓ Where does revenue come from?
  - **Okafor**: Physical therapy visits. About 40% are paid by Medicare.
- What's the exit?
  - **Okafor**: Finally, someone asks.
  - **Gus**: That's a bucket, not a question.
- Who are the competing clinic chains?
  - **Gus**: That's in the market bucket. Ask what you can't look up.
- Should we buy it?
  - **Okafor**: What's the exit?

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is the market attractive? (aging population, Medicare rates, fragmentation)
- ✓ Is this a good asset? (clinic growth, therapist retention, quality of earnings)
- ✓ What's the value creation plan? (organic growth, buy-and-build, margin)
- ✓ What's it worth, and what could go wrong? (entry vs exit multiple, downside)
- What's the exit? (who buys it, at what multiple)
  - **Okafor**: I like it.
  - **Gus**: Fold it into 'what's it worth.'
- What synergies with our other companies? (shared back office)
  - **Okafor**: We're a fund. No synergies.
- How big is US healthcare? (spend, growth)
  - **Gus**: Too broad. Physical therapy and Medicare rates are what matter.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Is the market attractive?
- ~ What's the value creation plan?
  - **Okafor**: The plan assumes flat rates. Check that first.
- What's it worth, and what could go wrong?
  - **Okafor**: Valuation before the market? Bold. Wrong, but bold.

*What's your hypothesis?*

- ✓ The plan assumes flat rates; a Medicare cut makes 10x too expensive
- Five new clinics a year will carry the deal to 2.5x, whatever happens to rates
  - **Gus**: Only if each visit pays what the plan assumes. Does it?
- Therapist turnover is the biggest risk, since clinics can't run without them
  - **Gus**: A real risk, but nothing points there yet. Medicare is 40% of revenue.

#### Drive the case

*Data card:* Proposed Medicare cut: 3% a year. Medicare is 40% of revenue.

*So what?*

- ✓ Revenue growth slows sharply, so the plan's exit EBITDA is too high.
- That's only about 1% of revenue a year, so it barely moves the deal.
  - **Okafor**: 1.2% a year, compounding, on thin clinic margins, for five years. It moves.
- Clinics can see more patients to make up the cut, so the plan holds.
  - **Gus**: The plan already counts on new clinics. More visits per therapist is a stretch.

*Math: Buy at $200M with $100M equity. Exit at $350M with debt paid down to $50M. Multiple on money?*

- 2.5x
- ✓ 3.0x
- 3.5x

#### Close

*Your recommendation*

- ✓ Don't pay 10x. Medicare is 40% of revenue, and with a 3% yearly cut the downside returns about 1.7x, under the 2.5x target. At 8x the deal still works. Next step: diligence on payer contracts.
- Buy at 10x. The base case returns 3.0x, above the 2.5x target, so the deal clears the bar. The risk is the Medicare cut, so add new clinics faster to grow out of it. Next step: payer diligence.
  - **Okafor**: The base case assumes flat rates. The cut breaks it.
- Walk away. Medicare is 40% of revenue and a 3% yearly cut is coming, so physical therapy clinics are a bad investment at any price. Look for a target with commercial payers instead.
  - **Okafor**: At 8x the downside still works. Price fixes this.

*(narration)*: Okafor looks up.
**Okafor**: And the exit?
**Wren**: A larger platform, at about 10x. If we buy at 8.
*(narration)*: Okafor looks back down, satisfied.

#### The Partner's debrief

**Okafor**: What if commercial payers cut rates too?
**Wren**: Then the downside gets worse, so I'd check commercial contracts next. That's the market bucket.

#### Hints

1. Okafor runs a fund. A fund doesn't have synergies.
2. Where does a fund's return come from?
3. Growth, margin, multiple, paying down debt. That's my value creation bucket.

## 9. Abacus Heights (Market sizing)

*Host: Moss*

*Click Abacus:*

- **Abacus**: Clack.
- **Abacus**: Clack clack.
- **Abacus**: Please, I'm begging you, use estimates.

*Click Single bead:*

- **Single bead**: I'm one point five billion. Roughly.

*Framework Card hidden here:* "Round early and say your assumptions out loud."

*After the case is solved, clicking the host:*

**Moss**: About one point five. I've stopped counting. It's freeing.

**Case brief (Moss & Bead):** Your client is Moss & Bead, a consumer goods company thinking about selling its own electric toothbrush heads. Before deciding, it wants to know how big the US market for electric toothbrush heads is. Like an interview, you have 5 minutes.

*Case type: Market sizing*

#### The prompt

**Moss**: How large is the US market for electric toothbrush heads? I need it to the dollar. I have been counting since Tuesday.
**Wren**: Which Tuesday?
**Moss**: A Tuesday in 2019.
**Mug**: Call it 2020.

#### Objective

*Goal*

- ✓ estimate US annual spend on replacement heads
- estimate US annual spend on electric toothbrushes
  - **Gus**: That includes the handles. Moss asked about heads.
- estimate how many heads are sold each year
  - **Gus**: Units are halfway there. He asked how large, in dollars.

*Precision*

- ✓ dollars per year, within a reasonable range
- to the exact dollar
  - **Moss**: Oh, joy!
  - **Gus**: Oh, despair. We round here.
- units per year, rounded to the nearest million
  - **Gus**: Units are a step. The answer should be dollars.

*Time limit*

- ✓ in under 5 minutes
- after a week of research
  - **Moss**: Only a week?
  - **Gus**: This is an estimate, not a study.
- in under 30 seconds
  - **Moss**: Drops a bead.
  - **Gus**: Too rushed to show your method.

**Wren**: So you want US annual spend on replacement heads, within a reasonable range, in under 5 minutes.
**Moss**: A range? Clutches abacus. Fine.

#### Question Lanterns

- ✓ Annual spend in dollars, or units?
  - **Moss**: Dollars per year.
- ✓ US only, consumers only?
  - **Moss**: US consumers only. No dentists.
- ✓ Just replacement heads, not the handles?
  - **Moss**: Heads only.
- Can I use exact census data?
  - **Moss**: Weeps with joy.
  - **Gus**: We round here.
- How many people live in the US?
  - **Gus**: You should know that one. Don't spend a lantern on it.
- Roughly what's the answer?
  - **Moss**: I'll tell you in 2031.

#### Board: Build the Estimation Tree

*Pick the 5 driver cards that chain from households to dollars. (pick 5 to 5)*

- ✓ US households: about 130M
- ✓ Share with an electric toothbrush user: about 40%
- ✓ Electric users per household: about 2
- ✓ Heads per user per year: about 3
- ✓ Price per head: about $5
- US population: about 330M
  - **Gus**: Double count. The people are already inside the households.
- Brushings per user per day: about 2
  - **Gus**: Wrong unit. We need heads per year, not brushings per day.
- Share with a manual toothbrush: about 60%
  - **Gus**: Manual brushes don't take replacement heads. Wrong filter.

#### Plant your flag

*Top-down or bottom-up?*

- ✓ Top-down, from US households
- ~ Bottom-up, from toothbrush factories
  - **Gus**: Possible, but you don't know factory output. Households are easier.
- Top-down, from US toothpaste sales
  - **Gus**: Toothpaste tells you nothing about brush heads.

*Ballpark before you multiply:*

- ✓ Somewhere around $1 to $2 billion
- Somewhere around $100 to $200 million
  - **Mug**: Too small. Round up.
- Somewhere around $10 to $20 billion
  - **Mug**: Too big. That's a lot of teeth.

#### Drive the case

*Data card:* Sanity check: electric toothbrush category retail sales, all products, about $3B.

*So what?*

- ✓ Heads at roughly half the category is plausible, since heads are the recurring purchase.
- The category is $3B, so our $1.5B estimate is too low by half. Recheck the drivers.
  - **Gus**: The category includes handles. Heads at half is reasonable.
- Heads are bought more often than handles, so heads must be most of the $3B.
  - **Gus**: More often, but much cheaper. One handle costs as much as many heads.

*Math: 130M households × 40% × 2 users × 3 heads × $5. About how much?*

- About $780M
- ✓ About $1.5B
- About $3B

#### Close

*Your recommendation*

- ✓ Roughly $1.5 billion a year: about 50 million households with an electric brush, two users each, three heads a year at $5. That's half the $3 billion category, which fits. The biggest swing is how often people replace heads.
- Exactly $1,560,000,000 a year: 130 million households, 40% with an electric brush, two users each, three heads a year at $5. That's half the $3 billion category, which fits. The biggest swing is how often people replace heads.
  - **Moss**: Oh, beautiful!
  - **Gus**: Too precise for an estimate. Give a rounded number, or a range.
- Roughly $3 billion a year. Heads are the recurring purchase, and the electric toothbrush category is about $3 billion, which confirms it. The biggest swing is price per head, so I'd check that first.
  - **Gus**: That's the whole category, handles included. Your own math says about half.

*(narration)*: Moss holds up a single bead.
**Moss**: One point five. It feels... wonderful.

#### The Partner's debrief

**Moss**: What if people replace heads less often than dentists say?
**Wren**: Then it's closer to $1 billion. Frequency is the biggest swing.

#### Hints

1. Moss wants precision. The interviewer wants a method.
2. Start from a number I know, then filter down.
3. Households, then share, then users, then frequency, then price.

## 10. The Foundry (Operations and cost)

*Host: Fizz*

*Click Scrap bin:*

- **Scrap bin**: Clang.
- **Scrap bin**: Clang, clang.
- **Scrap bin**: Every clang is a dollar, by the way.

*Click OEE gauge:*

- **OEE gauge**: 60%.
- **OEE gauge**: Still 60%.
- **OEE gauge**: I could be 70% if someone fixed changeovers. Just saying.

*Framework Card hidden here:* "Biggest isn't the same as addressable. Find what can move."

*After the case is solved, clicking the host:*

**Fizz**: Scrap's already down. Lunch was great.

**Case brief (Fizzwick Precision):** Your client is Fizzwick Precision, a plant that machines titanium and alloy parts for aircraft. Corporate has asked the plant to take 10% out of its total cost within 12 months, without hurting quality or on-time delivery.

*Case type: Operations and cost*

#### The prompt

**Fizz**: Corporate wants 10% out of plant cost in 12 months. Materials are 50% of cost. So we cut materials. Done. Lunch?
**Wren**: Can we cut materials?
**Fizz**: ...Define 'cut.'

#### Objective

*Goal*

- ✓ find 10% of plant cost to remove without hurting quality or delivery
- cut 10% of plant cost this year, whatever it takes
  - *(narration)*: A wrench clatters to the floor.
  - **Fizz**: Customers audit us. Quality stays.
- cut 10% of plant cost by renegotiating materials with suppliers
  - **Gus**: That's an answer before we know what can move.

*Metric*

- ✓ plant cost, down 10%
- headcount, down 10%
  - **Fizz**: Corporate said cost. Not people.
- materials cost, down 10%
  - **Gus**: Materials are one line. Corporate said total plant cost.

*Timeframe*

- ✓ within 12 months
- within 3 months
  - **Gus**: Corporate said 12. Rushing qualified processes is how quality slips.
- within 3 years
  - **Fizz**: Corporate will not wait three years. Or for lunch.
  - **Gus**: They said 12 months.

**Wren**: So you need to remove 10% of plant cost within 12 months without hurting quality or on-time delivery.
**Fizz**: Yes. And then lunch.

#### Question Lanterns

- ✓ What does the cost stack look like?
  - **Fizz**: Materials 50%, labor 25%, overhead 15%, scrap and rework 10%.
- ✓ What can't change?
  - **Fizz**: Titanium and alloy prices are locked by contract through next year. Quality qualifications are fixed.
- ✓ What's measured today?
  - **Fizz**: Scrap rate, and OEE. That's about 60% right now.
- Are materials the biggest cost?
  - **Fizz**: Yes. I told you that.
  - **Gus**: Already answered. Don't spend a lantern on it.
- Should we automate the line?
  - **Gus**: That's a lever. Ask for facts first.
- What should we cut?
  - **Fizz**: Materials! ...That's what you're for, right?

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Where is the cost, and how much is addressable?
- ✓ Can we use less? (scrap, rework, yield)
- ✓ Can we pay less or do it faster? (OEE, changeovers, overtime)
- ✓ Should we change the structure? (make vs buy, consolidate, automate)
- Is materials the biggest cost? (titanium, alloy)
  - **Fizz**: Yes. I told you that.
  - **Gus**: Already answered. Not a bucket.
- How do we renegotiate materials? (suppliers, contracts)
  - **Fizz**: Locked through next year.
  - **Gus**: And it's a fix, not a question.
- Are fixed or variable costs higher? (overhead vs labor)
  - **Gus**: A textbook split, but it doesn't tell you what can move this year.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Where is the cost, and how much is addressable?
- ~ Can we use less scrap, rework and material?
  - **Gus**: Good lever, but first find out what can actually move.
- Should we change the structure, like make vs buy?
  - **Gus**: That's the biggest, slowest lever. Start with the cost stack.

*What's your hypothesis?*

- ✓ Materials are locked, so the 10% comes from scrap, yield and OEE
- Materials are half the cost, so the 10% has to come from materials
  - **Fizz**: ...They're locked by contract.
  - **Gus**: Biggest isn't the same as movable.
- Labor is the next-biggest cost, so the 10% comes from cutting overtime
  - **Gus**: Overtime helps, but it's a slice of labor. Scrap and OEE are bigger.

#### Drive the case

*Data card:* Cost $100M. Materials $50M, locked. Scrap and rework $10M. Scrap rate 8% vs 3% best-in-class.

*So what?*

- ✓ Half the cost can't move this year, so 10% of the total means 20% of what's addressable.
- Scrap is only $10M, so even halving it saves just 5%. The real savings are elsewhere.
  - **Gus**: 5% is half the target from one lever. That's a lot.
- Materials are locked, so 10% can't be done this year. Ask corporate for more time.
  - **Gus**: Locked materials just means the other half does the work.

*Math: Halving scrap saves half of $10M. Raising OEE from 60% to 70% saves about 14% of $40M in labor and overhead. Total savings?*

- About $9M
- ✓ About $10.6M
- About $15M

#### Close

*Your recommendation*

- ✓ We can hit 10% without touching materials. Cut scrap from 8% to 4%, worth $5M, and lift OEE from 60% to 70%, worth about $5.6M. Start with a scrap root-cause study on the top three part families.
- We can hit 10% by reopening the materials contract early. Materials are half of cost, so a 20% price cut covers the whole target. The risk is supplier pushback, so offer a longer contract in return.
  - **Fizz**: Locked. By contract.
  - **Gus**: Biggest isn't movable.
- We can hit 10% by cutting 40% of labor. Labor is a quarter of cost, and a smaller crew also means less overtime. The risk is delivery, so start with the night shift and watch on-time rates.
  - **Fizz**: And who runs the line?
  - **Gus**: That hurts delivery, which was off-limits.

**Fizz**: So... not materials.
**Wren**: Not this year.
*(narration)*: Fizz puts the wrench down gently.
**Fizz**: Lunch, then.

#### The Partner's debrief

**Fizz**: What about overtime on the night shift?
**Wren**: That's in my pay-less bucket. I'd look at it right after scrap.

#### Hints

1. Biggest isn't the same as movable.
2. How much of each bucket can actually change in 12 months?
3. Find the addressable base first, then pick levers: volume, rate, productivity, structure.

## 11. Finale: the Two Doors, the rooftop and the Blank Page

### Arriving at the Two Doors

*(narration)*: Two doors stand at the base of the skyline. One is grand and formal. One is plain and waiting.
**Gus**: Click a door to run the finale again, or the plaque for a Case Quiz.
**Gus**: The doors run a game show! Click the plaque. The finale opens once all eight districts are cleared.
**Gus**: The doors open once all eight districts are cleared. The quiz opens after ….

### Clicking a door before it's open

**The Guided Door**: Not yet. Clear every district first.
**The Open Door**: ...
**Gus**: … to go.

### Case Quiz (the doors' game show)

**The Guided Door**: Welcome to Case Quiz, the only game show where the prize is a better first sentence.
**The Open Door**: I'm the co-host. I don't get a script.
**The Guided Door**: You never wanted one.
**The Guided Door**: Correct. In exactly the order I expected.
**The Open Door**: Correct, and you got there yourself.
**The Guided Door**: Not quite. …
**The Open Door**: Close. Want another swing?
**The Guided Door**: That's the round. … out of 4.
**The Open Door**: Come back anytime. The door's open.
**The Guided Door**: He's been waiting all night to say that.

### The finale case

*(narration)*: Two doors stand at the base of the skyline.
**Gus**: The Guided Door asks the questions, in order. The Open Door just waits for you to lead.
**Gus**: Real interviews come in both flavors. You need both doors to reach the top.
**The Guided Door**: Very few people structure a brainstorm.
**The Guided Door**: Correct. In exactly the order I expected.
*(narration)*: The Guided Door creaks open.
**Gus**: Both doors are open. Up we go.

### The rooftop: the Blank Page

**The Blank Page**: Don't come closer. Everyone who comes up here writes a framework on me.
**The Blank Page**: Profit equals revenue minus cost. Market, competition, customers. The same boxes, over and over.
**The Blank Page**: Then they leave, and I'm full of boxes that don't answer anything.
**Wren**: That's why you're blank?
**The Blank Page**: I erase myself. It's safer than being wrong.
**Gus**: I've drawn a lot of wrong boxes too.
**Wren**: What if we don't start with boxes? What if we start with the question?
**The Blank Page**: I don't have one.
**Wren**: Then tell me what's bothering you, in one sentence. That's always the first step.
**The Blank Page**: Hmm. That doesn't quite fit me.
**The Blank Page**: Flinches. That's one of the old boxes. It doesn't answer my question.
**Wren**: You're a structure.
**The Blank Page**: Will you come back?
**Wren**: Every time I get a new case.
**The Blank Page**: Is that... an album? With all nine cards?
**Gus**: My best work.
**The Blank Page**: May I keep the first one? So I always remember how to start.
*(narration)*: Wren hands over the first card: \"Restate the goal with a metric and a timeframe.\"

### Back at the office: the ending

*(narration)*: The page glows white and gold. And then...
*(narration)*: Wren wakes at her desk at 6 a.m. The casebook is open to a blank sheet.
**Wren**: One line first. The objective.
*(narration)*: She writes it down, and smiles.

### Your rank

*(narration)*: The sun comes up over the hills. Somewhere, a vending machine hums happily.

### The Guided Door

**The Guided Door**: A city hospital's profit fell 10% this year. I'll ask. You answer. In order.

*Structure: How would you structure it?*

- ✓ Is it revenue (visits, payer mix, price per visit), cost (staff, supplies), and is it the hospital or the whole region?
- Market, competition, customers and product: is the hospital still the best option for patients in the region?
  - **The Guided Door**: A recited framework. Tailor it to the hospital.
- Is it revenue (fewer patients, lower prices) or cost, and within cost, is it staff, supplies or overhead?
  - **The Guided Door**: Close. But you never ask whether it's the hospital or the whole region.

*Brainstorm: What could make staff costs rise?*

- ✓ Two groups: more hours (overtime, agency nurses, longer stays) and higher pay (wage inflation, bonuses, new contracts)
- Overtime, agency nurses, longer patient stays, wage inflation, bonuses and new union contracts
  - **The Guided Door**: Good ideas, no order. Group them first.
- Two groups: clinical staff (nurses, doctors, therapists) and support staff (admin, cleaning, food service)
  - **The Guided Door**: Neat groups, but they say who costs money, not why the cost rose.

*Exhibit: The chart shows patient visits flat, while agency nurse spending tripled. What do you say first?*

- ✓ Volume isn't the problem. Agency staffing is, so the fix is on the cost side.
- Agency spending tripled, so ban agency nurses starting next month to stop the losses.
  - **The Guided Door**: That's the fix, and too fast. The so what comes first: what does the chart tell us?
- Visits are flat, so revenue is the problem. We need to bring in more patients.
  - **The Guided Door**: Flat visits mean revenue held. The drop came from somewhere else.

*Math: Agency spending went from $5M to $15M. Profit was $100M and fell 10%. How much of the drop does agency spending explain?*

- About a third
- ✓ All of it
- About 15%

*Synthesis: Your recommendation?*

- ✓ Profit fell because agency nurse spending rose $10M, which explains the whole drop. Hire permanent nurses to replace agency shifts. The risk is the hiring timeline, so start with the units that use the most agency hours.
- After looking at revenue and cost, and at visits and staffing, I found agency spending rose $10M, so we should hire permanent nurses.
  - **The Guided Door**: Right answer, buried at the end. Lead with it.
- Profit fell because agency nurse spending rose $10M. Cut agency hours by half this quarter and ask permanent nurses to cover the gap with overtime. The risk is burnout, so cap overtime at 10 hours a week.
  - **The Guided Door**: Overtime is a staff cost too, and it burns out the nurses you need. Replace agency shifts with permanent hires.

### The Open Door

**The Open Door**: A museum's attendance fell 20% after it made entry free.
**The Open Door**: ...
**Gus**: That's all you get. Lead it.

*What data do you ask for first?*

- ✓ Visitors by group (members, tourists, school trips), before and after
- Total visitors by month, for the three years before and after free entry
  - **The Open Door**: ...
  - **Gus**: We already know the total fell. Split it so we can see who left.
- Everything you have on visitors, costs, exhibits and ticket sales
  - **The Open Door**: That's not leading. That's waiting.

*Data:* Tourists up 10%. Members down 60%: with free entry, a membership no longer gets them anything.

*So what?*

- ✓ Free entry broke the membership deal, so members left. Give members something worth paying for again.
- Tourists are up 10%, so free entry is working. Market it harder abroad to bring the total back up.
  - **The Open Door**: Members are down 60%. More tourists won't cover that.
- Free entry drove people away, so bring back the entry fee for everyone, members included.
  - **The Open Door**: Tourists are the part that's working. The fee isn't the problem. The membership deal is.

**The Open Door**: You asked for what you needed instead of waiting for it.
*(narration)*: The Open Door swings all the way open.

### The Blank Page's prompts

- **A city wants to cut ER wait times in half.** (suggested scaffold: Drivers tree (one metric to move))
  - ✓ Are more patients arriving, or arriving at different times?
  - ✓ Are there enough staff and beds when they arrive?
  - ✓ Where inside the ER do patients wait longest?
  - How big is the city's healthcare market?
  - Can the ER raise revenue to pay for more staff?
  - Who are the ER's competitors, and how do they compare?
- **A water utility must cut emissions 30% by 2030.** (suggested scaffold: Drivers tree (one metric to move))
  - ✓ Which activities create the most emissions?
  - ✓ How can each activity use less energy?
  - ✓ Can the energy itself come from cleaner sources?
  - What do customers think of the utility?
  - Can price, product, place or promotion cut emissions?
  - Does profit rise or fall if emissions drop?
- **A school district wants more students to finish high school.** (suggested scaffold: Stakeholders or value chain walk (public sector, healthcare, many parties))
  - ✓ Which students are leaving, and at what grade?
  - ✓ What do teachers, families and students say is the cause?
  - ✓ What has worked in similar districts, and what would it cost?
  - How big is the education market in the district?
  - Could merging with a neighbor district create synergies?
  - Who are the competitors, like charter schools?

## 12. Minigames

### Case Quiz

- *Openings:* What two things should your restated objective always include?
  - ✓ A metric and a timeframe
  - A framework name and a hypothesis
  - The client's name and industry
  - *Why:* Without them you can't tell when you've answered the question.
- *Openings:* Which clarifying question wastes a lantern?
  - How does the client make money?
  - How does the client define success?
  - ✓ Is the problem revenue or cost?
  - *Why:* Your board answers that one. Ask what the board can't.
- *Openings:* After presenting your structure, what's the step people skip most?
  - Asking for data
  - ✓ Prioritizing and stating a hypothesis
  - Restating the prompt
  - *Why:* Say where you'd start and what you expect to find.
- *Openings:* How long should you take to write your structure?
  - 10 seconds
  - ✓ 60 to 90 seconds
  - 5 minutes
  - *Why:* Long enough to think, short enough to keep the room.
- *Boards:* Which of these is a label, not a bucket?
  - "Is the market attractive?"
  - ✓ "Market"
  - "Can the client win?"
  - *Why:* Buckets are questions, so each one ties back to the objective.
- *Boards:* How many top-level buckets is right?
  - Two
  - ✓ Three or four
  - Six or more
  - *Why:* Two feels thin; five or more is hard to hold in anyone's head.
- *Boards:* Best sub-points for an airline's cost bucket?
  - Fixed and variable
  - ✓ Fuel, labor, aircraft ownership
  - Operating cost and capital cost
  - *Why:* Industry-specific beats generic every time.
- *Boards:* Which bucket doesn't belong on a private equity board?
  - Value creation plan
  - ✓ Synergies with the buyer
  - Exit
  - *Why:* A fund owns no other business to combine with.
- *Numbers:* Price up 10%, volume down 5%. Revenue changes by about?
  - Up 5%
  - ✓ Up 4.5%
  - Down 5%
  - *Why:* 1.10 times 0.95 is 1.045.
- *Numbers:* Doubling in 4 years needs about what yearly growth?
  - 10%
  - ✓ 18%
  - 25%
  - *Why:* Rule of 72: 72 divided by 4.
- *Numbers:* Profit falls from $40M to $34M. What percent drop?
  - 6%
  - ✓ 15%
  - 18%
  - *Why:* $6M lost out of the starting $40M.
- *Numbers:* 2.5 times your money in 5 years is about what yearly return?
  - 10%
  - ✓ 20%
  - 35%
  - *Why:* 1.2 to the fifth power is about 2.5.

### Driver Detective

**Exhibit A**: Something moved my numbers. Read my title first. Then my axes. Then tell me who did it.
**Exhibit A**: Interesting theory. Read the clues again.
**Exhibit A**: Case closed. And you read my title. Nobody reads my title.
**Exhibit A**: Got there in the end. Case closed.
**Exhibit A**: Right suspect, wrong evidence. That clue would be true either way.

- **A bakery's revenue fell 10%** (culprit: Price)
  - Clue 1: Loaves sold held flat at 2,000 a week
  - Clue 2 (the proof): Average price per loaf fell from $5.00 to $4.50
  - Clue 3: A new bakery opened two blocks away
- **A gym's revenue fell 12%** (culprit: Volume)
  - Clue 1: Monthly fee stayed at $50
  - Clue 2 (the proof): Members fell from 1,000 to 880
  - Clue 3: The lobby was repainted
- **A coffee cart's profit fell 20% on flat revenue** (culprit: Cost)
  - Clue 1: Cups sold and prices both unchanged
  - Clue 2 (the proof): Milk cost per cup doubled, from $0.40 to $0.80
  - Clue 3: The barista changed the playlist
- **A bookstore's revenue fell 8%** (culprit: Mix)
  - Clue 1: Books sold held flat, and no title changed price
  - Clue 2 (the proof): Hardcovers ($30) fell from half of sales to 30%, replaced by paperbacks ($20)
  - Clue 3: Store hours didn't change

## 13. Industry Practice (Quick Math)

*Gus, on entering a room for the first time:*

**Gus**: This room is all formulas. Click … for a round of Quick Math.

*The host, before and after each round:*


### Airline (host: Okafor)

- **Load factor:** A 180-seat plane flies with 153 passengers. What's its load factor?
  - ✓ 85%
  - 75%
  - 118%
  - *Worked math:* Load factor = passengers ÷ seats (capacity utilization for planes). / 153 ÷ 180 = 0.85, so 85%.
- **Break-even load factor:** A flight costs $18,000 to operate. The average fare is $150 and the plane has 180 seats. What load factor breaks even?
  - ✓ 67%
  - 83%
  - 50%
  - *Worked math:* Break-even passengers = cost ÷ fare. Then divide by seats. / $18,000 ÷ $150 = 120 passengers. 120 ÷ 180 = 67%.
- **Price and volume:** The airline raises fares 10% and loses 5% of passengers. What happens to revenue?
  - ✓ Up about 4.5%
  - Up 5%
  - Up 15%
  - *Worked math:* Revenue = price × quantity, so multiply the changes. / 1.10 × 0.95 = 1.045, so revenue rises about 4.5%.
- **Cost share:** A flight burns 5,000 gallons of fuel at $3 a gallon. Its total cost is $40,000. What share of cost is fuel?
  - ✓ 37.5%
  - 30%
  - 45%
  - *Worked math:* Share = part ÷ total. / Fuel = 5,000 × $3 = $15,000. $15,000 ÷ $40,000 = 37.5%.

### Automotive (room not built yet)

- **Contribution margin:** A car sells for $30,000 and costs $24,000 in parts and line labor. What's its contribution margin as a percent?
  - ✓ 20%
  - 25%
  - 80%
  - *Worked math:* Contribution margin % = (price − variable cost) ÷ price. / ($30,000 − $24,000) ÷ $30,000 = $6,000 ÷ $30,000 = 20%.
- **Break-even units:** The plant's fixed costs are $600M a year and each car contributes $6,000. How many cars to break even?
  - ✓ 100,000
  - 25,000
  - 20,000
  - *Worked math:* Break-even units = fixed costs ÷ contribution margin per unit. / $600M ÷ $6,000 = 100,000 cars.
- **Capacity utilization:** The plant can build 250,000 cars a year and built 200,000. What's its utilization?
  - ✓ 80%
  - 75%
  - 125%
  - *Worked math:* Utilization = actual output ÷ maximum output. / 200,000 ÷ 250,000 = 80%.
- **CAGR:** EV sales grew from 100,000 to 400,000 cars in 2 years. What's the compound annual growth rate?
  - ✓ 100%
  - 150%
  - 200%
  - *Worked math:* CAGR = (end ÷ start)^(1/years) − 1. / 400K ÷ 100K = 4. Square root of 4 is 2, so 2 − 1 = 100% a year.

### Consumer & Retail (room not built yet)

- **Inventory turnover:** A retailer has $120M in sales and holds $20M of inventory on average. What's its inventory turnover?
  - ✓ 6 times a year
  - 4 times a year
  - 0.17 times a year
  - *Worked math:* Inventory turnover = sales ÷ inventory. / $120M ÷ $20M = 6 times a year.
- **Gross margin:** A brand has $50M of revenue and $35M of cost of goods sold. What's its gross margin?
  - ✓ 30%
  - 43%
  - 70%
  - *Worked math:* Gross margin = (revenue − COGS) ÷ revenue. / ($50M − $35M) ÷ $50M = 30%.
- **Same-store growth:** A store sold $10M last year and $10.8M this year. What's its same-store sales growth?
  - ✓ 8%
  - 7.4%
  - 0.8%
  - *Worked math:* Growth = (new − old) ÷ old. / ($10.8M − $10M) ÷ $10M = 8%. Dividing by the new number (7.4%) is the classic slip.
- **Weighted average:** Store brands are 60% of sales at a 20% margin. Name brands are 40% of sales at a 45% margin. What's the blended margin?
  - ✓ 30%
  - 32.5%
  - 25%
  - *Worked math:* Weighted average = Σ (share × value). / (0.6 × 20%) + (0.4 × 45%) = 12% + 18% = 30%.

### Energy (room not built yet)

- **Payback period:** A $40M solar farm adds $5M of profit a year. What's the payback period?
  - ✓ 8 years
  - 5 years
  - 12.5 years
  - *Worked math:* Payback = investment ÷ added annual profit. No interest rate needed. / $40M ÷ $5M = 8 years.
- **Present value:** A contract pays $110M one year from now. At a 10% discount rate, what's it worth today?
  - ✓ $100M
  - $99M
  - $121M
  - *Worked math:* PV = future value ÷ (1 + r). / $110M ÷ 1.10 = $100M.
- **Revenue:** A well pumps 2,000 barrels a day at $70 a barrel, 360 days a year. What's its yearly revenue?
  - ✓ $50.4M
  - $5.04M
  - $504M
  - *Worked math:* Revenue = volume × price. / 2,000 × $70 = $140K a day. × 360 = $50.4M.
- **Profit margin:** Oil sells for $70 a barrel and costs $45 a barrel to produce. What's the margin?
  - ✓ About 36%
  - About 56%
  - About 64%
  - *Worked math:* Margin = (price − cost) ÷ price. / ($70 − $45) ÷ $70 = $25 ÷ $70 ≈ 36%. Dividing by cost (56%) is the slip.

### Financial Services (room not built yet)

- **Perpetuity:** An investment pays $5M a year forever. At a 10% discount rate, what's it worth today?
  - ✓ $50M
  - $500M
  - $5.5M
  - *Worked math:* Perpetuity = cash flow ÷ r. / $5M ÷ 0.10 = $50M.
- **Growing perpetuity:** A business pays $4M next year, growing 2% a year forever. At a 10% discount rate, what's it worth?
  - ✓ $50M
  - $40M
  - $33M
  - *Worked math:* Growing perpetuity = cash flow ÷ (r − g). / $4M ÷ (10% − 2%) = $4M ÷ 0.08 = $50M.
- **Interest spread:** A bank lends $1B at 6% and pays depositors 2% on the same $1B. What's its yearly net interest income?
  - ✓ $40M
  - $60M
  - $80M
  - *Worked math:* Net interest income = loans × (lending rate − deposit rate). / $1B × (6% − 2%) = $40M.
- **Expected value:** A bank holds $200M of loans. 3% are expected to default with nothing recovered. What's the expected loss?
  - ✓ $6M
  - $3M
  - $60M
  - *Worked math:* Expected value = probability × payoff. / 3% × $200M = $6M.

### Healthcare (host: Dr. Helga Sprocket)

- **Market sizing:** A city has 2,000,000 people. 5% have the condition, 60% of them are diagnosed, our drug gets 25% of diagnosed patients, and each one pays $1,200 a year. How big is our drug's yearly market?
  - ✓ $18M
  - $36M
  - $72M
  - *Worked math:* Population × % with condition × % diagnosed × our share × price. / 2M × 5% = 100K. × 60% = 60K. × 25% = 15K patients. × $1,200 = $18M.
- **Expected value:** A new clinic has a 70% chance of earning $10M and a 30% chance of losing $5M. What's its expected value?
  - ✓ $5.5M
  - $8.5M
  - $5M
  - *Worked math:* Expected value = Σ probability × payoff. / (0.7 × $10M) + (0.3 × −$5M) = $7M − $1.5M = $5.5M.
- **Break-even:** A new MRI machine costs $2M a year to run. Each scan brings in $800 and uses $300 of supplies and staff time. How many scans a year to break even?
  - ✓ 4,000
  - 2,500
  - 6,667
  - *Worked math:* Break-even units = fixed costs ÷ contribution margin per unit. / Margin per scan = $800 − $300 = $500. $2M ÷ $500 = 4,000 scans.
- **Payback period:** A $3M electronic records system saves the hospital $750K a year. What's the payback period?
  - ✓ 4 years
  - 2.5 years
  - 6 years
  - *Worked math:* Payback = investment ÷ added annual profit. No interest rate needed. / $3M ÷ $750K = 4 years.
- **Capacity utilization:** The ER has 40 beds and an average of 34 are filled. What's its utilization?
  - ✓ 85%
  - 75%
  - 118%
  - *Worked math:* Utilization = actual output ÷ maximum output. / 34 ÷ 40 = 0.85, so 85%.
- **Growth rate:** Patient visits grew from 50,000 last year to 60,000 this year. What's the growth rate?
  - ✓ 20%
  - 17%
  - 10%
  - *Worked math:* Growth = (new − old) ÷ old. / (60K − 50K) ÷ 50K = 10K ÷ 50K = 20%. Dividing by the new number (17%) is the classic slip.

### Manufacturing (room not built yet)

- **Capacity:** A plant runs 10 machines making 40 units an hour each, 16 hours a day. What's its daily capacity?
  - ✓ 6,400 units
  - 640 units
  - 400 units
  - *Worked math:* Capacity = machines × output per hour × hours. / 10 × 40 × 16 = 6,400 units a day.
- **Capacity utilization:** That 6,400-unit plant makes 4,800 units a day. What's its utilization?
  - ✓ 75%
  - 80%
  - 133%
  - *Worked math:* Utilization = actual output ÷ maximum output. / 4,800 ÷ 6,400 = 75%.
- **Units needed with waste:** A customer needs 9,500 good parts and 5% of parts come out scrap. How many do you have to make?
  - ✓ 10,000
  - 9,975
  - 9,025
  - *Worked math:* Units needed = good units ÷ (1 − waste %). / 9,500 ÷ 0.95 = 10,000. Adding 5% on top (9,975) comes up short.
- **Bottleneck:** A line has three steps that handle 120, 90 and 150 units an hour. What's the line's output?
  - ✓ 90 units an hour
  - 120 units an hour
  - 360 units an hour
  - *Worked math:* A line runs at the speed of its slowest step, the bottleneck. / The slowest step does 90 an hour, so the line does 90.

### Media & Entertainment (room not built yet)

- **Customer acquisition cost:** A streamer spent $5M on marketing and gained 250,000 new subscribers. What's its CAC?
  - ✓ $20
  - $50
  - $200
  - *Worked math:* CAC = marketing spend ÷ new customers. / $5M ÷ 250,000 = $20 per subscriber.
- **Years retained:** 25% of subscribers cancel each year. How long does the average subscriber stay?
  - ✓ 4 years
  - 25 years
  - 3 years
  - *Worked math:* Years retained = 1 ÷ annual churn. / 1 ÷ 0.25 = 4 years.
- **Customer lifetime value:** Each subscriber brings $60 of margin a year and stays 4 years. What's their lifetime value?
  - ✓ $240
  - $60
  - $15
  - *Worked math:* CLV = annual margin per customer × years retained. / $60 × 4 = $240.
- **LTV to CAC:** Lifetime value is $240 and CAC is $20. What's the LTV to CAC ratio?
  - ✓ 12x
  - 4.8x
  - 220x
  - *Worked math:* LTV ÷ CAC. / $240 ÷ $20 = 12x. Above about 3x usually means the marketing pays for itself.

### Non-Profit (room not built yet)

- **Weighted average:** A food bank gets 70% of its meals donated at $0.50 each to handle, and buys 30% at $2.00 each. What's the average cost per meal?
  - ✓ $0.95
  - $1.25
  - $1.10
  - *Worked math:* Weighted average = Σ (share × value). / (0.7 × $0.50) + (0.3 × $2.00) = $0.35 + $0.60 = $0.95.
- **Expected value:** Applying for a $500K grant costs $20K, and there's a 40% chance of winning it. What's the expected value of applying?
  - ✓ $180K
  - $200K
  - $480K
  - *Worked math:* Expected value = probability × payoff, minus the sure cost. / (0.4 × $500K) − $20K = $200K − $20K = $180K.
- **Return on investment:** A fundraising gala costs $50K to run and raises $200K. What's its ROI?
  - ✓ 300%
  - 400%
  - 25%
  - *Worked math:* ROI = return ÷ investment, where return = money back − investment. / ($200K − $50K) ÷ $50K = 300%. Skipping the subtraction gives 400%.
- **Cost per beneficiary:** A program has a $3M budget and serves 12,000 families. What's the cost per family?
  - ✓ $250
  - $4,000
  - $25
  - *Worked math:* Cost per beneficiary = budget ÷ people served. / $3M ÷ 12,000 = $250.

### Pharmaceutical (room not built yet)

- **Drug market sizing:** 330M people. 2% have the disease, 50% are diagnosed, our drug wins 20% of them, and therapy costs $500 a year. What's our yearly market?
  - ✓ $330M
  - $660M
  - $3.3B
  - *Worked math:* Population × % with disease × % diagnosed × share × price. / 330M × 2% = 6.6M. × 50% = 3.3M. × 20% = 660K. × $500 = $330M.
- **Expected value:** A Phase III trial costs $200M. The drug has a 30% chance of approval, and an approved drug is worth $1B. What's the expected value of running the trial?
  - ✓ $100M
  - $300M
  - $80M
  - *Worked math:* Expected value = probability × payoff, minus the sure cost. / (0.3 × $1B) − $200M = $300M − $200M = $100M.
- **Patent cliff:** A drug sells $2B a year. When its patent expires, generics cut its sales by 80%. What's left?
  - ✓ $400M
  - $1.6B
  - $800M
  - *Worked math:* Remaining = sales × (1 − drop). / $2B × 0.2 = $400M. $1.6B is what's lost, not what's left.
- **Break-even:** A launch costs $150M in fixed spending, and each patient-year earns $300 of margin. How many patient-years to break even?
  - ✓ 500,000
  - 50,000
  - 2,000,000
  - *Worked math:* Break-even units = fixed costs ÷ contribution margin per unit. / $150M ÷ $300 = 500,000 patient-years.

### Private Equity & M&A (room not built yet)

- **MOIC:** A fund invests $100M of equity and exits for $250M with no cash paid out along the way. What's the MOIC?
  - ✓ 2.5x
  - 1.5x
  - 3.5x
  - *Worked math:* MOIC = (exit value + interim cash) ÷ equity invested. / $250M ÷ $100M = 2.5x. Over 5 years that's roughly a 20% IRR.
- **Valuation by multiple:** A company has $40M of EBITDA, and similar companies trade at 8x EBITDA. What's it worth?
  - ✓ $320M
  - $48M
  - $5M
  - *Worked math:* Value = EBITDA × multiple. / $40M × 8 = $320M.
- **Max price to pay:** A target is worth $500M on its own. Combining it with the buyer creates $80M of net synergies. What's the most the buyer should pay?
  - ✓ $580M
  - $500M
  - $420M
  - *Worked math:* Max price = standalone value + synergies. / $500M + $80M = $580M. Pay more and the deal destroys value.
- **Net synergies:** A merger brings $30M of revenue synergies and $50M of cost synergies, but integration costs $20M. What are the net synergies?
  - ✓ $60M
  - $80M
  - $100M
  - *Worked math:* Net synergies = revenue synergies + cost synergies − integration costs. / $30M + $50M − $20M = $60M.

### Restaurant (room not built yet)

- **Break-even covers:** A restaurant's fixed costs are $36,000 a month. The average check is $40 and food plus hourly labor is $16 per guest. How many guests a month to break even?
  - ✓ 1,500
  - 900
  - 2,250
  - *Worked math:* Break-even = fixed costs ÷ contribution margin per guest. / Margin = $40 − $16 = $24. $36,000 ÷ $24 = 1,500 guests.
- **Table turnover:** 25 tables turn 3 times a night, with 2.5 guests per table and a $40 check per guest. What's a night's revenue?
  - ✓ $7,500
  - $3,000
  - $750
  - *Worked math:* Revenue = tables × turns × guests per table × check. / 25 × 3 × 2.5 × $40 = $7,500.
- **Food cost percent:** A $40 plate uses $12 of ingredients. What's its food cost percent?
  - ✓ 30%
  - 43%
  - 70%
  - *Worked math:* Food cost % = ingredient cost ÷ menu price. / $12 ÷ $40 = 30%. Most restaurants aim for about 28% to 35%.
- **Growth rate:** Same-store sales grew from $2.0M to $2.3M. What's the growth rate?
  - ✓ 15%
  - 13%
  - 30%
  - *Worked math:* Growth = (new − old) ÷ old. / ($2.3M − $2.0M) ÷ $2.0M = 15%.

### Technology (room not built yet)

- **Customer acquisition cost:** A software company spent $2M on sales and marketing and signed 400 new customers. What's its CAC?
  - ✓ $5,000
  - $500
  - $50,000
  - *Worked math:* CAC = sales and marketing spend ÷ new customers. / $2M ÷ 400 = $5,000.
- **Customer lifetime value:** Each customer brings $12,000 of margin a year, and 20% of customers leave each year. What's the lifetime value?
  - ✓ $60,000
  - $12,000
  - $240,000
  - *Worked math:* CLV = annual margin × years retained, where years retained = 1 ÷ churn. / 1 ÷ 0.2 = 5 years. $12,000 × 5 = $60,000.
- **CAGR:** Revenue grew from $20M to $45M in 2 years. What's the compound annual growth rate?
  - ✓ 50%
  - 62.5%
  - 125%
  - *Worked math:* CAGR = (end ÷ start)^(1/years) − 1. / $45M ÷ $20M = 2.25. Square root of 2.25 is 1.5, so 50% a year. 62.5% is the simple average, which overstates it.
- **Rule of 72:** Users are growing 24% a year. About how long until they double?
  - ✓ About 3 years
  - About 4 years
  - About 2 years
  - *Worked math:* Years to double ≈ 72 ÷ growth rate (%). / 72 ÷ 24 = 3 years.

### Telecommunications (room not built yet)

- **Years retained:** A carrier loses 20% of its subscribers every year. How long does the average subscriber stay?
  - ✓ 5 years
  - 20 years
  - 4 years
  - *Worked math:* Years retained = 1 ÷ annual churn. / 1 ÷ 0.2 = 5 years.
- **Customer lifetime value:** Each subscriber brings $25 of margin a month and stays 5 years. What's their lifetime value?
  - ✓ $1,500
  - $300
  - $125
  - *Worked math:* CLV = annual margin × years retained. / $25 × 12 = $300 a year. × 5 = $1,500.
- **Churn:** A carrier has 10M subscribers and 1.5% cancel each month. How many leave a month?
  - ✓ 150,000
  - 1.5M
  - 15,000
  - *Worked math:* Customers lost = customers × churn rate. / 10M × 1.5% = 150,000 a month.
- **Market share:** A carrier has 30M subscribers in a market of 150M. What's its market share?
  - ✓ 20%
  - 30%
  - 25%
  - *Worked math:* Market share = company's customers ÷ market total. / 30M ÷ 150M = 20%.

### Utilities (room not built yet)

- **Capacity factor:** A 1,000 MW power plant produces 600 MW on average. What's its capacity factor?
  - ✓ 60%
  - 40%
  - 167%
  - *Worked math:* Capacity factor = average output ÷ maximum output (utilization for power plants). / 600 ÷ 1,000 = 60%.
- **Weighted average cost:** A utility's power is 50% gas at $40 per MWh, 30% wind at $30, and 20% nuclear at $60. What's the average cost per MWh?
  - ✓ $41
  - $43
  - $45
  - *Worked math:* Weighted average = Σ (share × value). / (0.5 × $40) + (0.3 × $30) + (0.2 × $60) = $20 + $9 + $12 = $41. A plain average of the three gives $43.
- **Perpetuity:** A regulated utility earns a steady $30M a year forever. At a 6% discount rate, what's it worth?
  - ✓ $500M
  - $180M
  - $50M
  - *Worked math:* Perpetuity = cash flow ÷ r. / $30M ÷ 0.06 = $500M.
- **Market sizing:** 2M homes each use 900 kWh a month at $0.15 per kWh. What's the yearly residential revenue?
  - ✓ $3.24B
  - $270M
  - $324M
  - *Worked math:* Revenue = homes × usage × price × months. / 2M × 900 = 1.8B kWh. × $0.15 = $270M a month. × 12 = $3.24B.
