# Casebound: dialogue script

Everything every character says, world by world. Generated from the game's code by `npm run dialogue`, so it matches what plays; rerun it after editing dialogue. In choices, ✓ is the best answer and ~ is partial credit. Indented lines are the reply to that choice. … stands for a number the game fills in.

Where it lives in the code: cases in `src/casebound/content/cases.ts`; rooms, props and hidden cards in `content/places.ts`; minigames and the finale's doors in `content/minigames.ts`; Industry Practice questions in `content/formulas.ts`; each industry world (its story, places, cases and finale) in `content/worlds/<industry>.ts`; scene lines in `scenes/PlaceScene.ts` and `scenes/finale.ts`.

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
**Gus**: Crack all … and we go talk to the Blank Page. And the industry islands each have a whole world of their own.
**Gus**: Oh, and keep an eye out for Framework Cards. They're hidden everywhere.
**Gus**: Psst. Exhibit A showed up on the wall. It's got a mystery for you, if you want it.

## 3. Hubbub Isles: the Airline world

*Hub and spoke: every seat flies through the hub*

### The Control Tower (the world's HQ)

**Okafor**: Wren! Gus! Welcome to Hubbub Isles. I run the control tower, right here at the hub.
**Okafor**: At dawn, the Duke flies in to decide which airlines get his money. And every island has a problem.
**Gus**: Why is the whole map shaped like a wheel?
**Okafor**: Hub and spoke! Planes fly from the little islands into the hub, and people change planes here to go anywhere.
**Okafor**: And one rule rules them all: a seat is perishable. When the door closes, an empty seat earns nothing. Ever.
**Okafor**: A plane costs about the same to fly full or empty. So airlines live or die by filling seats at the right price.
**Gus**: Then let's fly the spokes. Click an island on the map.

### Palm Strip (Market entry)

*Host: Barnaby Bunch*

*What this place teaches:*

**Barnaby Bunch**: Welcome to Palm Strip! Sunshine! And here's the big airline secret: a seat is like a banana.
**Barnaby Bunch**: Once the door closes, an empty seat is gone forever. You can't sell it tomorrow.
**Barnaby Bunch**: The share of seats you fill is called load factor. Below a certain share, every flight loses money.
**Gus**: And a little island can borrow travelers from the hub. People from every other route can connect here.

*After the case is solved, clicking the host:*

**Barnaby Bunch**: Seventy people a day, and not one umbrella among them.

**Case brief (Gullwing Air):** Your client is Gullwing Air, an airline that flies every route through its hub. It is thinking about adding one daily flight from the hub to Palm Key, a small beach island no airline serves today. The CEO wants the route to make a profit in its first year, and has asked whether to launch it.

*Case type: Market entry*

#### The prompt

**Barnaby Bunch**: Palm Key has no flights at all! Just a slow ferry and a very tired pelican. And sunshine. Actual sunshine!
**Wren**: Would people fly there?
**Barnaby Bunch**: Everyone! Probably! I counted the pelican twice.

#### Objective

*Goal*

- ✓ decide whether to launch the daily flight to Palm Key
- find how to fill more seats on Gullwing's routes today
  - **Gus**: Those routes are fine. The question is the new one.
- decide whether to build a bigger airport on Palm Key
  - **Barnaby Bunch**: We fly planes. We don't pour runways.
  - **Gus**: Stay on the route.

*Metric*

- ✓ profit on the new route
- passengers flown to Palm Key
  - **Gus**: Lots of passengers at a loss is still a loss. The CEO said profit.
- Gullwing's share of all trips to the island
  - **Gus**: Share of what? The ferry? The CEO asked about profit.

*Timeframe*

- ✓ in the route's first year
- on the very first flight
  - **Gus**: New routes start slow. The CEO gave it a year.
- over the next ten years
  - **Gus**: Too long. The CEO wants a profit in year one.

**Wren**: So you want to know whether a daily flight from the hub to Palm Key makes a profit in its first year.
**Barnaby Bunch**: And whether I can work there. In the sun. Without my umbrella.

#### Question Lanterns

- ✓ What does one flight cost to fly?
  - **Barnaby Bunch**: Fuel, crew, the plane and airport fees. Almost the same whether it's full or empty.
- ✓ Who would fly to Palm Key?
  - **Barnaby Bunch**: Islanders and tourists. And people from our other routes, who'd change planes at the hub.
- ✓ How else do people get there?
  - **Barnaby Bunch**: The ferry. Six hours, and the pelican rides free.
- What's the weather like on Palm Key?
  - **Barnaby Bunch**: Glorious.
  - **Gus**: Lovely for Barnaby. It doesn't tell us if the route pays.
- How do planes stay up?
  - **Gus**: Wings and confidence. Not what we're here for.
- Should we launch it?
  - **Barnaby Bunch**: You tell me. You're the consultant.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Does a flight make money? (cost per flight, fare, seats to fill to break even)
- ✓ Is there enough demand? (islanders, tourists, people connecting at the hub)
- ✓ Who else could take the travelers? (the ferry, rival airlines)
- ✓ Can we run it? (a free plane, crew, a gate on Palm Key, seasons)
- Should we build a hotel on Palm Key? (rooms, beach)
  - **Gus**: Different business. We sell seats, not beds.
- How do we cut fares on every route? (sales)
  - **Gus**: That's the old routes. Stay on the new one.
- What's Palm Key's history? (pirates, coconuts)
  - **Barnaby Bunch**: Pirates!
  - **Gus**: Fun. Doesn't fill a seat.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Does a flight make money?
- ~ Is there enough demand?
  - **Gus**: Enough compared with what? Find how many seats you need to fill first.
- Can we run it?
  - **Gus**: Decide whether it pays before planning the crew.

*What's your hypothesis?*

- ✓ Launch, if hub connections fill enough seats to break even
- Launch: an island with no flights at all is a sure thing
  - **Gus**: No flights might mean no demand. Check how many seats you'd fill.
- Don't launch: a small island can't fill a plane every day
  - **Gus**: On its own, maybe. But the hub sends people from every other route.

#### Drive the case

*Data card:* A flight costs $12,000 to fly, full or empty. The plane has 100 seats and fares average $200. About 40 islanders and tourists would fly each day, plus about 30 people connecting at the hub.

*So what?*

- ✓ Locals fill 40%, short of the 60% needed. Hub connections bring it to 70%, so it works.
- Only 40 locals a flight is far below break-even, so the route loses money. Don't launch.
  - **Gus**: You forgot the 30 connecting at the hub. That's what a hub is for.
- 70 people at $200 is $14,000 a flight, so add a second daily flight and double it.
  - **Gus**: Then the same 70 people split across two planes, each 35% full.

*Math: A flight costs $12,000 to fly. The plane has 100 seats and the average fare is $200. What share of seats must be filled to break even?*

- 40%
- ✓ 60%
- 80%

#### Close

*Your recommendation*

- ✓ Launch one daily flight. It breaks even at 60% full, and islanders plus hub connections fill about 70%, so each flight earns about $2,000. The risk is quiet winters, so fly fewer days then.
- Don't launch. Only about 40 islanders and tourists would fly each day, so planes would be 40% full, under the 60% needed to break even. The risk is a rival taking the island first, so look again next year.
  - **Gus**: You left out the hub. Thirty more people a day change planes there to get to Palm Key.
- Launch with a bigger 180-seat plane, so every traveler fits and there's room to grow. Fares of $200 on a bigger plane bring in more, and the risk of empty seats is small with no other flights.
  - **Gus**: Same 70 people, bigger plane. It would fly under 40% full and lose money every day.

**Barnaby Bunch**: One flight a day, filled from the hub.
**Barnaby Bunch**: The pelican will have to buy a ticket.

#### The Partner's debrief

**Barnaby Bunch**: What if the tourists stay home in winter?
**Wren**: Then we fly fewer days, so the flights that go still pass 60% full.

#### Hints

1. Barnaby counted the pelican twice.
2. First find how full a flight must be to break even. Then count who would fly.
3. Who changes planes at the hub?

### Runway Row (Pricing)

*Host: Plum*

*What this place teaches:*

**Plum**: Runway Row! Two people sit side by side on the same flight. One paid $90. One paid $600.
**Plum**: The business traveler booked yesterday and has to be there. The holiday traveler booked months ago and could go anywhere.
**Gus**: Same seat, different customer, different price. So airlines price by segment.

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

**Plum**: Still got the coin. Haven't needed it once.

**Case brief (Tugboat Air):** Your client is Tugboat Air, a regional airline flying 40 routes. Management is considering a 5% fare increase on all routes for next year's schedule. They have asked you whether the increase would raise profit over the next year.

*Case type: Pricing*

#### The prompt

**Plum**: Heads, we raise prices 5%. Tails, we raise them anyway. I'd still like a second opinion.
**Wren**: What happens if the coin lands on its edge?
**Plum**: Then I'd need a consultant. Which is why you're here.

#### Objective

*Goal*

- ✓ decide whether a 5% fare increase raises profit
- decide whether a 5% fare increase raises revenue
  - **Gus**: Revenue can rise while profit falls. Plum cares about profit.
- find the fare that sells the most tickets
  - **Plum**: That's zero dollars.
  - **Gus**: Cheap fares sell the most tickets. Not the point.

*Metric*

- ✓ profit on these routes
- revenue per seat on these routes
  - **Gus**: Close, but it ignores costs.
- load factor (share of seats filled)
  - **Plum**: Full planes are nice. Profitable planes are nicer.

*Timeframe*

- ✓ over the next year
- over the next month
  - **Gus**: Too short. Rivals take weeks to react.
- over the next five years
  - **Gus**: A fare change gets judged in a year. Five is fleet planning.

**Wren**: So you want to know whether a 5% fare increase raises profit on these routes over the next year.
**Plum**: Put that way, it sounds less like a coin flip.

#### Question Lanterns

- ✓ Who are the customers, by segment?
  - **Plum**: 40% business travelers, 60% leisure.
- ✓ How have competitors priced recently?
  - **Plum**: Rivals raised fares last spring and held them.
- ✓ How much of the cost changes with volume?
  - **Plum**: Almost none in the short run. The planes fly either way.
- What's the right price?
  - **Plum**: That's what I'm paying you for.
- How many planes do you have?
  - **Plum**: Twelve.
  - **Gus**: Interesting, but it doesn't change the fare decision.
- What would you do?
  - *(narration)*: Plum flips the coin.
  - **Plum**: Tails.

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
  - **Plum**: Rivals raised fares last spring and kept their passengers.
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

*(narration)*: Plum pockets the coin.
**Plum**: I'll keep this for emergencies.

#### The Partner's debrief

**Plum**: What if a competitor doesn't follow?
**Wren**: Then we watch business bookings closely and pull back if share drops. That's my risk bucket.

#### Hints

1. Revenue isn't profit. What does Plum actually want?
2. I'm treating all passengers like one group.
3. How does demand respond, by segment? That's my first bucket.

### The Fuel Farm (Cost reduction)

*Host: Dr. Helga Sprocket*

*What this place teaches:*

**Dr. Helga Sprocket**: The Fuel Farm. Fuel and crew are an airline's two biggest costs. Together, about half of every ticket.
**Dr. Helga Sprocket**: And once the schedule is set, the plane burns the fuel whether the seats are full or not.
**Gus**: So every empty seat still pays its share of fuel. Cutting the burn helps every flight.

*After the case is solved, clicking the host:*

**Dr. Helga Sprocket**: The planes are lighter. The snacks are safe. I am almost smiling.

**Case brief (Puffin Airways):** Your client is Puffin Airways, an airline whose fuel bill jumped this year. Fuel now costs it $300M a year, its biggest cost. The CFO wants to cut $25M a year from costs within one year, without cutting any flights or safety, and has asked where to find it.

*Case type: Cost reduction*

#### The prompt

**Dr. Helga Sprocket**: Fuel went up. Again. I have a plan: we cut the pilots' snacks.
**Wren**: How much do the snacks cost?
**Dr. Helga Sprocket**: Forty thousand a year. I have checked. Twice. With a calculator and a frown.

#### Objective

*Goal*

- ✓ find $25M a year of cost cuts
- raise fares to pay for the bigger fuel bill
  - **Gus**: That's revenue. The CFO asked to cut costs.
- find which routes to stop flying
  - **Dr. Helga Sprocket**: No cutting flights. The CFO was very clear. I was there. Frowning.

*Metric*

- ✓ yearly cost savings, flights still flying
- the price Puffin pays per gallon of fuel
  - **Gus**: Puffin can't set the price of oil. It can set how much it burns.
- the share of flights that land on time
  - **Gus**: Nice to have. The CFO asked about cost.

*Constraint*

- ✓ no cutting flights or safety
- no spending any money up front
  - **Gus**: Nobody said that. Some savings need a little spending first.
- every old plane must stay in the fleet
  - **Gus**: Nobody said that either. The old planes might be the problem.

**Wren**: So you want $25M a year of cost cuts within one year, without cutting any flights or safety.
**Dr. Helga Sprocket**: And the snacks?
**Wren**: The snacks stay.

#### Question Lanterns

- ✓ Which costs are biggest?
  - **Dr. Helga Sprocket**: Fuel first. Then crew. Then the planes and airport fees.
- ✓ Which planes burn the most fuel?
  - **Dr. Helga Sprocket**: Our ten oldest. They are thirsty. Like me after a sauna.
- ✓ What have other airlines tried?
  - **Dr. Helga Sprocket**: They taxi on one engine and carry lighter food carts. Small things. They add up.
- Why did oil prices go up?
  - **Gus**: Big world stuff. Puffin can't change it, only how much it burns.
- Can we pay the crew less?
  - **Dr. Helga Sprocket**: Then they stop flying, and we save nothing.
  - **Gus**: Crew is a big cost, but not a quick one to cut.
- What color are the planes?
  - **Dr. Helga Sprocket**: Puffin colors. Black and white, orange nose.
  - **Gus**: Paint doesn't burn fuel.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Where does the money go? (fuel, crew, planes, airport fees)
- ✓ Can every flight burn less fuel? (weight, taxiing, routes, clean engines)
- ✓ Which planes cost the most to fly? (old vs new, fuel per seat)
- ✓ What does each fix cost and save in a year? (up-front cost, payback)
- How do we raise fares? (fuel surcharges)
  - **Gus**: That's revenue. The CFO asked about costs.
- Which flights should we cut? (weak routes)
  - **Dr. Helga Sprocket**: No cutting flights!
  - **Gus**: Off the table.
- What will oil cost in ten years? (forecasts)
  - **Gus**: Nobody knows, and the target is one year away.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Where does the money go?
- ~ Can every flight burn less fuel?
  - **Gus**: Probably. But check fuel is really the big lever first.
- What does each fix cost and save in a year?
  - **Gus**: You don't have any fixes yet. Find where the money goes.

*What's your hypothesis?*

- ✓ Fuel is the big lever: fly lighter and swap the thirstiest planes
- Cut crew pay, since people cost almost as much as fuel does
  - **Gus**: Crew can't be cut fast without strikes, and fuel is the bigger bill.
- Wait for fuel prices to fall back, then nothing needs cutting
  - **Dr. Helga Sprocket**: Hope is not a plan. I have tried it. On my suitcases.

#### Drive the case

*Data card:* Fuel costs $300M a year. Simple fixes (taxiing on one engine, lighter carts, clean engines) save 5% of all fuel. The 10 oldest planes burn $60M of fuel a year. Leased new ones would burn 25% less, for about what the old ones cost to keep.

*So what?*

- ✓ Simple fixes save $15M and new planes save $15M. Together that beats $25M.
- Simple fixes save $15M of fuel. That's quick and cheap, so call it done.
  - **Gus**: That's $15M. The target is $25M.
- New planes burn 25% less, so replace every plane and save $75M.
  - **Gus**: Only the 10 oldest are a good swap. A whole new fleet costs billions.

*Math: The 10 oldest planes burn $60M of fuel a year. New planes burn 25% less. How much fuel money would swapping them save each year?*

- $6M
- ✓ $15M
- $45M

#### Close

*Your recommendation*

- ✓ Cut $30M a year from fuel, beating the $25M goal. Taxi on one engine and fly lighter to save $15M now, and lease new planes for the 10 thirstiest to save $15M more. The risk is late deliveries, so order them now.
- Cut $25M from crew costs. People are the second-biggest cost after fuel, so trim pay and staff on every flight. The risk is an angry crew, so explain that fuel left no choice and promise raises later.
  - **Gus**: Crew cuts bring strikes, and fuel was the bigger lever. Fuel savings get there without the fight.
- Add a fuel surcharge to every ticket to raise $25M a year, so costs stay put and passengers share the pain. The risk is losing price-sensitive travelers, so keep it small on leisure routes.
  - **Gus**: That's revenue, not cost. The CFO asked for cost cuts.

**Dr. Helga Sprocket**: Thirty million. And the snacks survive.
**Dr. Helga Sprocket**: I will tell the pilots. They will cry. Happily.

#### The Partner's debrief

**Dr. Helga Sprocket**: What if the new planes are late?
**Wren**: The simple fixes still save $15M. We order early and keep the old planes until the new ones land.

#### Hints

1. Helga wants to cut the snacks.
2. Where does the money go? Start with the biggest bill.
3. Which planes burn the most fuel?

### Gridlock Field (M&A)

*Host: Quill*

*What this place teaches:*

**Quill**: Gridlock Field! The busiest airport around. Every takeoff and landing time, called a slot, is taken!
**Quill**: Airlines keep slots for decades. The only way to get more is to buy an airline that has them!
**Gus**: So at a full airport, the slot can be worth more than the plane.

*After the case is solved, clicking the host:*

**Quill**: Twenty slots! Big jets! The goat has been promoted to mascot.

**Case brief (Bigsky Airways):** Your client is Bigsky Airways, a big airline. It wants to buy Hopscotch Air, a tiny airline, for $300M, mostly for its 20 daily takeoff and landing slots at Gridlock Field, a full airport with no new slots to give. Bigsky's board wants any deal to pay back within 10 years. The CEO has asked whether to buy.

*Case type: M&A*

#### The prompt

**Quill**: Hopscotch has three little planes, one hangar and a goat that lives on the roof. I want all of it!
**Wren**: Why buy them?
**Quill**: Not for the goat. Mostly. For the slots! At Gridlock Field, a slot is rarer than a quiet baby on a night flight.

#### Objective

*Goal*

- ✓ decide whether to buy Hopscotch Air for $300M
- find how to make Hopscotch's three planes profitable
  - **Gus**: Bigsky wants the slots, not the little planes.
- find a less crowded airport to fly to instead
  - **Quill**: But Gridlock is where everyone wants to go!
  - **Gus**: Stay on the deal.

*Metric*

- ✓ the profit the slots add, against the price
- the number of planes Bigsky owns
  - **Gus**: More planes isn't the point. Bigsky would sell Hopscotch's.
- Bigsky's share of all flights in the country
  - **Gus**: Share is nice. The board asked whether the deal pays back.

*Constraint*

- ✓ the deal must pay back within 10 years
- the deal must close by next week
  - **Gus**: Nobody said next week. The board set a payback rule.
- Bigsky must keep every Hopscotch route
  - **Gus**: Nobody said that. The slots can fly Bigsky's own routes.

**Wren**: So you want to know whether buying Hopscotch for $300M, mostly for its slots at Gridlock Field, pays back within 10 years.
**Quill**: Yes! And the goat comes free, right?

#### Question Lanterns

- ✓ Why not ask the airport for new slots?
  - **Quill**: There are none. Every slot is taken, and airlines keep them for decades.
- ✓ What would we fly in those slots?
  - **Quill**: Our big jets, full of business travelers and people connecting to our network. Not little propeller planes.
- ✓ Would regulators allow the deal?
  - **Quill**: Maybe. We already have lots of slots there, so they might make us give a few back.
- What's the goat's name?
  - **Quill**: Captain.
  - **Gus**: Good name. Doesn't change the price.
- How big is the whole airline market?
  - **Gus**: Huge. The deal is about 20 slots at one airport.
- Should we buy it?
  - **Quill**: YES.
  - **Gus**: Quill would buy the hangar door. Ask for facts.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What are the slots worth to Bigsky? (bigger planes, business travelers, connections)
- ✓ Does it pay back within 10 years? (price vs the extra profit each year)
- ✓ What could go wrong? (regulators taking slots back, merging two crews)
- ✓ Is there a cheaper way to get slots? (swaps, leases, other airlines selling)
- How do we make Hopscotch's little planes profitable? (routes, fares)
  - **Gus**: We'd sell those planes. It's the slots we want.
- Should we build a new airport? (runways, terminals)
  - **Gus**: That takes decades. The board wants an answer now.
- What is Hopscotch's brand worth? (logo, fans)
  - **Quill**: The goat has fans!
  - **Gus**: Nobody's paying $300M for a logo.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What are the slots worth to Bigsky?
- ~ Does it pay back within 10 years?
  - **Gus**: That's the test, but you need what the slots earn first.
- What could go wrong?
  - **Gus**: Risks come after you know whether the deal is any good.

*What's your hypothesis?*

- ✓ Buy: slots at a full airport are scarce, and earn more in Bigsky's hands
- Don't buy: a three-plane airline is worth far less than $300M
  - **Gus**: The planes are. The slots are worth more with Bigsky's jets in them.
- Buy at any price, because slots at Gridlock never come up for sale
  - **Gus**: Scarce doesn't mean priceless. It still has to pay back.

#### Drive the case

*Data card:* Flown with Bigsky's big jets, each slot would earn $2M profit a year. Hopscotch has 20. Regulators may make Bigsky give 5 back.

*So what?*

- ✓ 20 slots earn $40M a year, so it pays back in 7.5 years. Even with 5 given back, it's 10.
- $2M a slot is $40M a year, so the deal pays back in under 5 years. Easy yes, buy now.
  - **Gus**: $300M divided by $40M a year is 7.5 years, not under 5.
- If regulators take 5 slots back, the deal falls apart. Walk away before it starts.
  - **Gus**: 15 slots at $2M is $30M a year. That still pays back in 10 years.

*Math: Hopscotch costs $300M. Its 20 slots would each earn Bigsky $2M profit a year. How many years to earn back the price?*

- 5 years
- ✓ 7.5 years
- 15 years

#### Close

*Your recommendation*

- ✓ Buy Hopscotch for $300M. Its 20 slots earn Bigsky $40M a year with big jets, paying back in 7.5 years, inside the 10-year rule. The risk is regulators taking 5 slots, which still pays back in 10.
- Don't buy. Hopscotch's three small planes and one hangar earn very little, so $300M is far more than the airline is worth. The risk is a rival buying it, so ask the airport for new slots instead.
  - **Gus**: You valued the planes. The slots are the prize, and the airport has none to give.
- Buy, and offer $500M to win fast, since slots at Gridlock never come up for sale and are worth whatever it takes. The risk is a bidding war, so make the big offer now and scare off every rival.
  - **Gus**: At $500M it takes 12.5 years to pay back. That breaks the 10-year rule.

**Quill**: Twenty slots. Big jets. Paid back in 7.5 years.
**Quill**: And the goat?
**Wren**: Ask the regulators.

#### The Partner's debrief

**Quill**: What if regulators want 10 slots back?
**Wren**: Then it's $20M a year and 15 years to pay back. We'd walk away.

#### Hints

1. Quill wants the goat too.
2. What are the slots worth in Bigsky's hands, and does that pay back the price?
3. Price divided by extra profit a year: how many years?

*Every case solved:*

**Okafor**: Every spoke is flying! I can see the Duke's plane on the radar.
**Gus**: Click Okafor when you're ready to pitch the whole wheel.

### Finale: Wheels Down at Dawn

*(narration)*: The sun comes up over the hub. A shiny little jet lands. The Duke steps out with his checkbook.
**Duke Mergeworth**: Four islands. Four pitches. One sentence each. Make it fly.

**Duke Mergeworth**: Palm Key. Why fly to an island with a ferry and a pelican?

*Pitch 1 of 4 (Palm Strip)*

- ✓ One daily flight passes break-even, because the hub fills it to 70%.
- A bigger 180-seat plane fits everyone who could ever want to go.
  - **Duke Mergeworth**: And flies half empty?
  - **Gus**: Empty seats earn nothing.
- Skip it. Forty locals a day can't fill a plane.
  - **Duke Mergeworth**: What about the hub?
  - **Gus**: The connections make it work.

**Duke Mergeworth**: Tugboat Air wants higher fares. Do I back it?

*Pitch 2 of 4 (Runway Row)*

- ✓ Yes, on business-heavy routes, where travelers barely react to price.
- Yes, 5% on every route, leisure included.
  - **Duke Mergeworth**: And the holiday crowd?
  - **Gus**: They're the ones who leave.
- No. Any fare rise loses passengers to rivals.
  - **Duke Mergeworth**: Rivals raised theirs.
  - **Gus**: Business travelers stay.

**Duke Mergeworth**: Puffin Airways says fuel is eating it alive. Your fix?

*Pitch 3 of 4 (The Fuel Farm)*

- ✓ Fly lighter now and swap the 10 thirstiest planes: $30M a year saved.
- Cut crew pay by $25M a year.
  - **Duke Mergeworth**: And when they strike?
  - **Gus**: Fuel was the bigger lever.
- Add a fuel surcharge to every ticket.
  - **Duke Mergeworth**: That's not a cost cut.

**Duke Mergeworth**: Bigsky wants $300M for a three-plane airline. Madness?

*Pitch 4 of 4 (Gridlock Field)*

- ✓ No: its 20 slots earn $40M a year and pay back in 7.5 years.
- Yes. Three little planes aren't worth $300M.
  - **Duke Mergeworth**: Who said anything about planes?
  - **Gus**: It's the slots.
- No, and bid $500M to be sure of winning.
  - **Duke Mergeworth**: My checkbook winces.
  - **Gus**: That's 12.5 years to pay back.

*Last question. What ties all of Hubbub Isles together?*

- ✓ A seat is perishable and flights cost the same full or empty, so fill them at the right price.
- The cheapest fare always wins, so whoever cuts prices most fills the most planes.
  - **Duke Mergeworth**: And pays for fuel with what?
  - **Okafor**: Full planes can still lose money.
- Bigger planes are always better, because more seats means more tickets to sell.
  - **Duke Mergeworth**: More seats, more empty seats.
  - **Gus**: Empty seats earn nothing.

**Duke Mergeworth**: Fill the seats, price by who's flying, burn less fuel, and own the slots. I'm writing checks.
*(narration)*: Planes lift off from the hub in every direction, one down each spoke.
**Okafor**: Hubbub Isles is cleared for takeoff! Come back any time. There's always another flight.

## 4. Lugnut Loop: the Automotive world

*The Loop: parts, factory, dealer, garage, and round again*

### Loop HQ (the world's HQ)

**Moss**: Wren! Gus! Welcome to Lugnut Loop. At sundown the Duke drives in to decide whether to fund the whole track.
**Moss**: Except every stop on the loop is stuck. My clipboard is overheating.
**Gus**: Then show us the loop. What's at each stop?
**Moss**: The Loop is the life of one car. Parts get made, the factory builds the car, the dealer sells it, and the garage keeps it running.
**Moss**: Here's the funny part. Building and selling a car barely makes money. A car is sold once, but it pays for years: loans, parts, repairs.
**Wren**: So the money comes on the laps after the first one.
**Gus**: Then we follow a car around. Click the stops on the map, in order.

### The Parts Yard (Market sizing)

*Host: Okafor*

*What this place teaches:*

**Okafor**: Stop one! A car is about 30,000 parts. Carmakers make very few of them. Suppliers like me make the rest.
**Okafor**: We get paid for every new car built. And every year the carmakers ask us for a lower price.
**Gus**: So a supplier's market is new cars built, times how many get your part, times the price.

*After the case is solved, clicking the host:*

**Okafor**: Forty million in warm hands. I've ordered the wires.

**Case brief (Boltwright):** Your client is Boltwright, a supplier that makes steering wheels for Gearland's carmakers. It could build a new line of heated steering wheels. The CEO will only build it if the market is worth at least $30M a year, and has asked how big the heated wheel market is.

*Case type: Market sizing*

#### The prompt

**Okafor**: Heated steering wheels! Warm hands, happy drivers. I want a factory line by Friday.
**Wren**: How many would you sell?
**Okafor**: Lots. Many. A heap. Is 'a heap' a number?

#### Objective

*Goal*

- ✓ size Gearland's yearly market for heated steering wheels
- size the market for every steering wheel ever sold in Gearland
  - **Gus**: Every wheel isn't the question. Only the heated ones.
- decide how to build a heated wheel as cheaply as possible
  - **Okafor**: Cheap warm hands!
  - **Gus**: That's a cost question. First, is there a market?

*Metric*

- ✓ yearly sales of heated wheels, in dollars
- the number of cars on Gearland's roads
  - **Gus**: That's an input, not the answer. The CEO wants dollars a year.
- Boltwright's profit on each heated wheel
  - **Gus**: Useful later. The question is how big the market is.

*Bar to clear*

- ✓ at least $30M a year
- at least $30M in total, over all years
  - **Gus**: Listen again. The CEO said a year.
- bigger than the plain steering wheel market
  - **Gus**: The CEO set a dollar bar, not a race between wheels.

**Wren**: So you want the size of Gearland's heated steering wheel market in dollars a year, and you'll build the line only if it's at least $30M.
**Okafor**: Thirty million or no warm hands. Correct.

#### Question Lanterns

- ✓ How many new cars does Gearland build each year?
  - **Okafor**: About 4M. Each one needs exactly one steering wheel. I checked twice.
- ✓ How many buyers pick a heated wheel?
  - **Okafor**: About 1 in 4. Mostly people up north, where the wheels freeze.
- ✓ What do carmakers pay for one?
  - **Okafor**: Around $40 a wheel. And they ask for less every year.
- How does a heated wheel work?
  - **Okafor**: Tiny wires! Very cozy.
  - **Gus**: Cozy, and it doesn't size the market.
- Who invented the steering wheel?
  - **Gus**: Somebody clever. Not today's question.
- Is a heap a number?
  - **Gus**: No. That's why we're here.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How many new cars are built each year? (carmakers, models, one wheel per car)
- ✓ How many get a heated wheel? (cold places, fancy trims, extras buyers pick)
- ✓ What does a carmaker pay per wheel? (price, yearly price cuts)
- ✓ Does the answer make sense? (check against heated seats sold)
- How many cars are already on the road? (all cars, old and new)
  - **Gus**: Old cars keep their wheels. Suppliers sell one wheel per new car.
- How do we cut the cost of the wires? (cheaper parts)
  - **Gus**: That's cost. We're sizing the market first.
- Should Boltwright make heated seats too? (new products)
  - **Okafor**: Warm everything!
  - **Gus**: A growth idea for later. One market at a time.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How many new cars are built each year?
- ~ What does a carmaker pay per wheel?
  - **Gus**: You'll need it, but start with how many cars there are.
- Does the answer make sense?
  - **Gus**: Check the answer after you have one.

*What's your hypothesis?*

- ✓ Big enough: a steady slice of every new car built
- Too small: wheels are cheap, so the market must be tiny
  - **Gus**: Cheap times millions can still be big. Do the math first.
- Huge: every car on the road could get one
  - **Gus**: Old cars don't swap wheels. Count new cars.

#### Drive the case

*Data card:* Gearland builds 4M new cars a year, and 20M cars are already on the road. About 1 in 4 new-car buyers pick a heated wheel. Carmakers pay $40 a heated wheel.

*So what?*

- ✓ About 1M heated wheels a year at $40 is $40M. That clears the $30M bar.
- 20M cars on the road at $40 a wheel is $800M. It's a real gold mine.
  - **Gus**: Cars on the road already have wheels. Count new cars only.
- 4M new cars at $40 a wheel is $160M. Build three new lines at once.
  - **Gus**: Every car gets a wheel, but only 1 in 4 gets a heated one.

*Math: Gearland builds 4M new cars a year. 1 in 4 gets a heated wheel, at $40 a wheel. How big is the market?*

- $16M
- ✓ $40M
- $160M

#### Close

*Your recommendation*

- ✓ Build the line. The market is about $40M a year: 4M new cars, 1 in 4 with a heated wheel, at $40 each. That clears the $30M bar. The risk is carmakers cutting the price, so check heated seat sales and sign a long deal.
- Build three lines. 20M cars on Gearland's roads at $40 a wheel makes an $800M market, far over the $30M bar. The risk is too few workers to keep up, so hire now and sell to every garage in the country too.
  - **Gus**: Old cars don't buy new wheels. Suppliers sell one wheel per new car built.
- Don't build it. Heated wheels sell for just $40 each, and carmakers ask for less every year, so the market can't reach the $30M bar. The risk is a rival building it first, so sell our plain wheels for less instead.
  - **Gus**: You guessed. The math says $40M, over the bar.

**Okafor**: Forty million. A heap is forty million!
**Wren**: Now it's a number.
**Okafor**: Warm hands by Friday.

#### The Partner's debrief

**Okafor**: What if carmakers want $35 a wheel next year?
**Wren**: Then it's $35M. Still over the bar, but lock in the price now.

#### Hints

1. Okafor counts in heaps.
2. Suppliers sell one part per new car built. Start with how many cars are built.
3. New cars, times the share with a heated wheel, times the price.

### The Assembly Line (Operations)

*Host: Dr. Helga Sprocket*

*What this place teaches:*

**Dr. Helga Sprocket**: Stop two. Here parts become cars. The building and robots cost a fortune every year, busy or not.
**Dr. Helga Sprocket**: Each car earns only a little over its parts and labor. So we need lots of cars, and a full line.
**Gus**: Big fixed costs, thin margins. An empty line is the most expensive thing in the building.

*After the case is solved, clicking the host:*

**Dr. Helga Sprocket**: Cars on one side, vans on the other. Not one robot napping.

**Case brief (Zoomline Motors):** Your client is Zoomline Motors. Its car plant can build 200,000 cars a year but built only 100,000 last year, and lost $100M. The plant boss wants the plant to make a profit next year, and has asked how.

*Case type: Operations*

#### The prompt

**Dr. Helga Sprocket**: My line can build two hundred thousand cars. It built one hundred thousand. Half my robots are napping!
**Wren**: Could you just build fewer and spend less?
**Dr. Helga Sprocket**: The robots cost the same, napping or not. I checked. I yelled at them too.

#### Objective

*Goal*

- ✓ turn the plant's $100M loss into a profit
- cut the plant's costs as far as they'll go
  - **Gus**: Cutting is one tool. The goal is a profit.
- design a new car for Zoomline to sell
  - **Dr. Helga Sprocket**: I build cars. I don't draw them.
  - **Gus**: A new car takes years. The plant needs a fix.

*Metric*

- ✓ the plant's yearly profit
- the number of cars built
  - **Gus**: Cars nobody buys are just expensive parking.
- what each robot costs to run
  - **Dr. Helga Sprocket**: My robots are worth it!
  - **Gus**: Too small. Look at profit.

*Timeframe*

- ✓ next year
- next month
  - **Gus**: The boss said next year.
- within 5 years
  - **Gus**: Too slow. The boss said next year.

**Wren**: So the plant is half empty and lost $100M, and you want it making a profit next year.
**Dr. Helga Sprocket**: Yes. And my robots awake.

#### Question Lanterns

- ✓ What does the plant cost to run?
  - **Dr. Helga Sprocket**: $600M a year for the building, the robots and the managers. Busy or not.
- ✓ What does each car earn?
  - **Dr. Helga Sprocket**: Dealers pay us $25,000. The parts and labor in it cost $20,000.
- ✓ Could anyone use the empty line?
  - **Dr. Helga Sprocket**: Bolt Brothers asked to build delivery vans here. I laughed. Was that wrong?
- How fast are the robots?
  - **Dr. Helga Sprocket**: Very fast. When awake.
  - **Gus**: Speed isn't the problem. Empty hours are.
- What color sells best?
  - **Gus**: Red, probably. It won't fill the line.
- Should we just close the plant?
  - **Dr. Helga Sprocket**: And build cars where, my kitchen?
  - **Gus**: Ask for facts, not permission.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How far are we from break-even? (fixed costs, earnings per car, cars built)
- ✓ Why is half the line empty? (demand for our car, an old model, dealer stock)
- ✓ What could fill the empty line? (more of our cars, building for another company)
- ✓ Which costs can shrink without losing the plant? (energy, shifts, suppliers)
- Should Zoomline start a racing team? (marketing)
  - **Dr. Helga Sprocket**: Vroom!
  - **Gus**: Fun, expensive, and it won't fill the line next year.
- How do the robots work? (welding, painting)
  - **Gus**: How they work doesn't matter. How often they sit idle does.
- What should next year's car look like? (styling)
  - **Gus**: A new design takes years. The fix is needed next year.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How far are we from break-even?
- ~ Why is half the line empty?
  - **Gus**: Good question, but first see how many cars it takes to stop losing money.
- What could fill the empty line?
  - **Gus**: That's a fix. Measure the gap first.

*What's your hypothesis?*

- ✓ The plant is too empty to cover its fixed costs. Fill it.
- Cars are too expensive. Cut the price to sell more of them.
  - **Gus**: Each car only earns $5,000. Cut the price and each one earns less.
- The plant is too big. Close half of it to cut costs.
  - **Gus**: The building and robots still cost money, open or shut.

#### Drive the case

*Data card:* The plant costs $600M a year, whatever it builds. Dealers pay $25,000 a car, and each car costs $20,000 in parts and labor. Bolt Brothers want 50,000 vans a year built here, paying $4,000 over parts and labor per van.

*So what?*

- ✓ Each car earns $5,000 toward $600M of fixed costs. Bolt's vans would add $200M a year.
- 100,000 cars at $25,000 bring in $2.5B. The plant is fine; it's just bad accounting.
  - **Gus**: That's revenue. After parts and labor, it doesn't cover the $600M.
- Bolt pays $4,000 a van, less than our $5,000 a car. The deal would lose us money.
  - **Gus**: Those vans fill an empty line. $4,000 a van beats nothing.

*Math: The plant costs $600M a year. Each car earns $5,000 over its parts and labor. How many cars does it take to break even?*

- 100,000
- ✓ 120,000
- 150,000

#### Close

*Your recommendation*

- ✓ Build Bolt Brothers' 50,000 vans on the empty line. At $4,000 a van that adds $200M, turning the $100M loss into a $100M profit. Don't cut prices; a car only earns $5,000. The risk is Bolt leaving, so sign a 3-year deal.
- Cut the car price by $2,000 to sell 40,000 more cars and fill the line. More cars spread the $600M of fixed costs, so the loss shrinks fast. The risk is dealers wanting bigger discounts, so cap them.
  - **Gus**: Each car would earn $3,000, not $5,000. 140,000 cars at $3,000 still loses $180M.
- Close the empty half of the plant and keep building 100,000 cars a year. A smaller plant has smaller costs, so the $100M loss goes away. The risk is losing good workers, so retrain them for Zoomline's other plants.
  - **Gus**: The building and robots cost the same, half shut or not. The $600M barely moves.

**Dr. Helga Sprocket**: Vans! My robots will love vans.
**Wren**: And the robots stop napping.
**Dr. Helga Sprocket**: Nobody naps on my line.

#### The Partner's debrief

**Dr. Helga Sprocket**: What if Bolt Brothers want a lower price?
**Wren**: Anything over parts and labor still beats an empty line. Just not below that.

#### Hints

1. Half the robots are napping, and they cost the same awake.
2. Fixed costs need lots of cars to cover them. How many?
3. What could the empty half of the line build?

### The Dealer Lot (Profitability)

*Host: Barnaby Bunch*

*What this place teaches:*

**Barnaby Bunch**: Stop three, the dealer! The carmaker sells cars to me, and I sell them to you.
**Barnaby Bunch**: Secret: a new car earns me hardly anything. The money is in the loan, the trade-in and the service bay.
**Gus**: So the sale is the front door, not the whole house.

*After the case is solved, clicking the host:*

**Barnaby Bunch**: The garage is back. So are the customers. Still raining, though.

**Case brief (Sunnyside Motors):** Your client is Sunnyside Motors, a car dealer. Last year it turned its repair garage into extra parking for new cars and sold more cars than ever, but profit fell from $4M to $1M. The owner wants profit back to $4M next year, and has asked why it fell and how to fix it.

*Case type: Profitability*

#### The prompt

**Barnaby Bunch**: Two thousand cars! My best year ever! I turned the old garage into more parking. More shiny!
**Wren**: And profit?
**Barnaby Bunch**: Down. It's the rain. It's always the rain.

#### Objective

*Goal*

- ✓ find why profit fell and how to fix it
- find how to sell even more new cars
  - **Gus**: He sold more than ever, and profit still fell.
- decide which car brands to stock on the lot
  - **Barnaby Bunch**: The shiny ones!
  - **Gus**: Diagnose first. Then pick.

*Metric*

- ✓ profit, back to $4M
- cars sold, above two thousand
  - **Gus**: Cars sold went up. That's not what's broken.
- revenue from car sales
  - **Gus**: Revenue is only half of profit. He asked about profit.

*Timeframe*

- ✓ next year
- this weekend's sale
  - **Gus**: He said next year.
- within 5 years
  - **Gus**: He said next year.

**Wren**: So profit fell from $4M to $1M even though you sold more cars, and you want to know why, and how to get back to $4M next year.
**Barnaby Bunch**: Unless it's the rain.
**Wren**: It isn't the rain.

#### Question Lanterns

- ✓ What does one new car earn you?
  - **Barnaby Bunch**: About $500. Buyers check the price online and haggle hard.
- ✓ What did the repair garage earn?
  - **Barnaby Bunch**: Grease and noise, I thought. My books say... $3.2M a year. Oh.
- ✓ Do old customers still come back?
  - **Barnaby Bunch**: Not since the garage closed. They used to visit every few months for oil and brakes.
- Is it the rain?
  - **Barnaby Bunch**: Thank you! Finally!
  - **Gus**: It's not the rain. Ask about the money.
- What's the shiniest car on the lot?
  - **Barnaby Bunch**: The red one.
  - **Gus**: Shiny doesn't tell you where the profit went.
- How do car engines work?
  - **Gus**: Explosions, mostly. Not why profit fell.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Which parts of the business earn the profit? (new cars, used cars, loans, service)
- ✓ What changed when the garage closed? (service profit, customers coming back)
- ✓ What does each new car really earn? (price, haggling, carmaker bonuses)
- ✓ How do we win back service customers? (reopen, reminders, deals)
- Should we buy a bigger lot? (more parking, more cars)
  - **Barnaby Bunch**: More shiny!
  - **Gus**: More cars is how this started.
- How do we raise new-car prices? (haggle harder)
  - **Gus**: Buyers check prices online. That margin stays thin.
- Should we repaint the showroom? (looks)
  - **Gus**: Too small to explain $3M.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Which parts of the business earn profit?
- ~ What changed when the garage closed?
  - **Gus**: Likely, but first see what each part earns, so you know what the garage was worth.
- How do we win back the service customers?
  - **Gus**: That's a fix. Find what broke first.

*What's your hypothesis?*

- ✓ The garage earned most of the profit; new cars earn very little
- Cars are priced too low, so raising prices will fix profit
  - **Gus**: Buyers check prices online. They'd drive to the next lot.
- Selling more cars raised costs, so cut costs back down
  - **Gus**: Extra parking doesn't cost $3M. Look at what went missing.

#### Drive the case

*Data card:* Before: 1,600 new cars at $500 profit each, plus $3.2M from the garage. Now: 2,000 new cars at $500 profit each, and no garage.

*So what?*

- ✓ 400 more cars added $200K; closing the garage lost $3.2M. It was the real business.
- New cars now earn $1M, more than before. Keep growing car sales to get back to $4M.
  - **Gus**: At $500 a car, you'd need 6,000 more cars. The garage earned more than all of them.
- Profit fell $3M, so cut $3M of costs, like the salespeople and the ads.
  - **Gus**: Costs didn't jump. The garage's money is what disappeared.

*Math: Sunnyside sells 2,000 new cars and earns $500 on each. What's its profit from new cars?*

- $100K
- ✓ $1M
- $10M

#### Close

*Your recommendation*

- ✓ Reopen the garage. It earned $3.2M a year, while 400 extra cars added only $200K, so it brings profit back near $4M. The risk is customers now using other garages, so give every buyer a free first oil change.
- Sell more cars. Each earns $500, so 6,000 more cars a year adds back the missing $3M. Buy a bigger lot and run more ads. The risk is the cost of the ads, so pay for them with a small discount on every car.
  - **Gus**: Triple the cars on a lot that sells 2,000? And a discount eats the $500.
- Cut $3M of costs, since profit fell by $3M. Let some salespeople go and stop the ads. The risk is selling fewer cars, so keep the best salespeople and the extra parking for all the new cars.
  - **Gus**: Costs didn't cause this. The garage was the money, and it's gone.

**Barnaby Bunch**: The garage was the treasure. I paved over the treasure.
**Wren**: You can un-pave it.
**Barnaby Bunch**: And it wasn't the rain.

#### The Partner's debrief

**Barnaby Bunch**: What if people don't come back to the garage?
**Wren**: Then we give every new buyer a reason: a free first oil change.

#### Hints

1. Barnaby sold more cars and made less money.
2. Which part of a dealer actually earns the profit?
3. What did the garage earn before it became parking?

### The Pit Stop (M&A)

*Host: Fizz*

*What this place teaches:*

**Fizz**: Last stop, and the car keeps coming back! Oil, brakes, tires, again and again.
**Fizz**: A car is sold once, but it needs parts and repairs for fifteen years. That's where the fat margins live.
**Gus**: And then it goes round the loop again.

*After the case is solved, clicking the host:*

**Fizz**: Two hundred garages, every brand welcome. I said yes slowly.

**Case brief (Gearhart Motors):** Your client is Gearhart Motors, a carmaker. It can buy QuickLug, a chain of 200 repair garages, for $300M. The board will only buy if the deal pays for itself within 8 years. The CEO has asked whether Gearhart should buy QuickLug.

*Case type: M&A*

#### The prompt

**Fizz**: Two hundred garages! Lifts! Wrenches! Gearhart wants them all, and I want to be the one who says yes!
**Wren**: What does QuickLug earn?
**Fizz**: Money. In wrench form. I'll find the exact number.

#### Objective

*Goal*

- ✓ decide whether Gearhart should buy QuickLug
- find how Gearhart can sell more new cars
  - **Gus**: Different question. This one's about buying the garages.
- decide how many new garages QuickLug should open
  - **Fizz**: More lifts!
  - **Gus**: Gearhart doesn't own them yet. First, should it buy?

*Metric*

- ✓ years for the $300M price to pay back
- QuickLug's revenue next year
  - **Gus**: Revenue doesn't say if the price pays back.
- how many garages Gearhart ends up owning
  - **Gus**: The board set a payback bar, not a garage count.

*Bar to clear*

- ✓ pays for itself within 8 years
- pays for itself within 2 years
  - **Gus**: That's not the board's bar. Listen for the number.
- costs less than $100M
  - **Gus**: The price is $300M. Don't change it.

**Wren**: So you want to know whether to buy QuickLug for $300M, and the board says yes only if it pays back within 8 years.
**Fizz**: And I get to say yes! Maybe.

#### Question Lanterns

- ✓ What does QuickLug earn a year?
  - **Fizz**: $30M profit, steady as a lug nut. People need brakes in good years and bad.
- ✓ What cars does QuickLug fix?
  - **Fizz**: Every brand! Only 1 in 5 cars it fixes is a Gearhart.
- ✓ What could Gearhart add to it?
  - **Fizz**: Our own parts! Sold in every QuickLug garage. Our parts team is already drooling.
- How does a car lift work?
  - **Fizz**: Up! And down!
  - **Gus**: Thrilling. Not the payback.
- Should we buy a racing team too?
  - **Gus**: One deal at a time.
- Can I say yes now?
  - **Fizz**: Please?
  - **Gus**: Not until the numbers do.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is QuickLug a good business on its own? (profit, steady repairs, growth)
- ✓ What extra can Gearhart add? (our parts, warranty repairs)
- ✓ Is the price right? (payback, other buyers)
- ✓ What could go wrong? (other brands' drivers leaving, mechanics quitting)
- How do we sell more new Gearharts? (ads, discounts)
  - **Gus**: That's the thin-margin business. The deal is about repairs.
- Should QuickLug build its own cars? (new products)
  - **Fizz**: A garage that builds cars!
  - **Gus**: No. Keep it fixing them.
- How do engines get fixed? (tools, training)
  - **Gus**: Mechanics know. We need the money side.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Is QuickLug good on its own?
- ~ Is the price right?
  - **Gus**: That's the test, but you need QuickLug's profit first.
- What extra can Gearhart add to it?
  - **Gus**: Don't buy for the extras before checking the base.

*What's your hypothesis?*

- ✓ Buy: repairs earn steady money, and our parts add more
- Pass: carmakers should stick to building new cars
  - **Gus**: Building cars is the thin part. Repairs are where the steady money is.
- Buy, then fix only Gearhart cars to push our brand
  - **Gus**: 4 in 5 of its customers drive other brands. They'd leave.

#### Drive the case

*Data card:* QuickLug earns $30M a year. Selling Gearhart parts in its garages would add $10M a year. 4 in 5 cars it fixes are other brands.

*So what?*

- ✓ Alone it takes 10 years. With our parts it earns $40M a year and clears the bar.
- $30M a year on $300M is a steady 10% return. That's a bargain, so buy it now.
  - **Gus**: That's 10 years to pay back. The board said 8.
- 4 in 5 cars it fixes aren't Gearharts, so it can't help us much. Pass on it.
  - **Gus**: Those drivers still buy parts. That's the whole point.

*Math: QuickLug costs $300M. It earns $30M a year, plus $10M from selling Gearhart parts. How many years to pay back?*

- 6 years
- ✓ 7.5 years
- 10 years

#### Close

*Your recommendation*

- ✓ Buy QuickLug. With our parts it earns $40M a year, so $300M pays back in 7.5 years, inside the 8-year bar. Keep fixing every brand: 4 in 5 customers aren't ours. The risk is the parts plan falling short, so tie some of the price to it.
- Pass. QuickLug earns $30M a year, so the $300M price takes 10 years to pay back, well past the 8-year bar. The risk is a rival buying it, so build our own Gearhart-only garages instead, which we can fully control.
  - **Gus**: You left out the $10M from our parts. And Gearhart-only garages miss 4 in 5 drivers.
- Buy QuickLug and make it fix only Gearhart cars, so every visit sells our parts and builds the brand. At $40M a year it pays back well inside the bar. The risk is mechanics quitting, so give every mechanic a raise.
  - **Gus**: 4 in 5 of QuickLug's customers drive other brands. Turn them away and the $40M goes too.

**Fizz**: Yes! I said yes! With numbers!
**Wren**: Seven and a half years.
**Fizz**: I'll say yes slower next time.

#### The Partner's debrief

**Fizz**: What if the parts only add $5M?
**Wren**: Then it's $35M a year, about 8.6 years. Too slow, so tie the price to the parts.

#### Hints

1. Fizz wants to say yes before seeing a number.
2. Is it good alone, what can we add, and does the price pay back in time?
3. Price divided by yearly earnings. Don't forget the parts.

*Every case solved:*

**Moss**: Every stop is moving! The Duke's car just pulled in. Race Day is on.
**Gus**: Click Moss when you're ready to pitch the whole Loop.

### Finale: Race Day

*(narration)*: Engines rumble. The checkered flag waves. The Duke steps out of a very long car.
**Duke Mergeworth**: Four stops. Four pitches. One sentence each. Make it fast; I'm double parked.

**Duke Mergeworth**: The Parts Yard. Is Boltwright's heated wheel worth building?

*Pitch 1 of 4 (The Parts Yard)*

- ✓ Yes: 4M new cars, 1 in 4 heated, $40 a wheel. A $40M market.
- Yes: 20M cars on the road make it an $800M market.
  - **Duke Mergeworth**: Old cars buy new wheels?
  - **Gus**: Suppliers sell per new car built.
- No: a $40 wheel can never add up to much.
  - **Duke Mergeworth**: Forty dollars, four million cars.
  - **Gus**: Cheap times millions is big.

**Duke Mergeworth**: The factory. Why should I back a half-empty plant?

*Pitch 2 of 4 (The Assembly Line)*

- ✓ Fill the empty line with Bolt's vans: $200M more, a $100M profit.
- Cut the car price $2,000 and sell 40,000 more cars.
  - **Duke Mergeworth**: And each car earns?
  - **Gus**: $3,000. It still loses money.
- Close half the plant and keep building 100,000 cars.
  - **Duke Mergeworth**: The robots still cost money.
  - **Gus**: Fixed costs don't shut.

**Duke Mergeworth**: The dealer. Sunnyside's profit fell three million. Why lend it a cent?

*Pitch 3 of 4 (The Dealer Lot)*

- ✓ Reopening the garage brings back $3.2M; new cars earn just $500 each.
- Sell 6,000 more cars a year from a bigger lot.
  - **Duke Mergeworth**: At $500 a car?
  - **Gus**: The garage beat all of them.
- Cut $3M of costs: salespeople and ads.
  - **Duke Mergeworth**: Costs didn't move.
  - **Gus**: The garage money vanished.

**Duke Mergeworth**: The Pit Stop. Should Gearhart buy QuickLug?

*Pitch 4 of 4 (The Pit Stop)*

- ✓ Yes: with our parts it pays back in 7.5 years, fixing every brand.
- No: it takes 10 years to pay back.
  - **Duke Mergeworth**: Without the parts, yes.
  - **Gus**: Add the $10M and it's 7.5.
- Yes, and only fix Gearhart cars from now on.
  - **Duke Mergeworth**: 4 in 5 drivers leave?
  - **Gus**: Keep every brand.

*Last question. What ties the whole Loop together?*

- ✓ Building and selling a car earns little; the money is in full factories and cars coming back for years.
- The factory matters most, because every other stop needs the cars it builds.
  - **Duke Mergeworth**: And then it earns five thousand a car?
  - **Dr. Helga Sprocket**: Thin, but proud!
- Every stop should sell more new cars, because more cars means more money for all.
  - **Duke Mergeworth**: At five hundred dollars a car?
  - **Barnaby Bunch**: I tried that. I paved a garage.

**Duke Mergeworth**: Parts, factory, dealer, garage. Sized, filled, fixed and bought. I'm writing checks.
*(narration)*: The Duke's long car takes a victory lap, and every stop on the loop flashes its lights.
**Moss**: Lugnut Loop is racing! Come back any time. There's always another lap.

## 5. Pipeline Pass: the Energy world

*Follow the barrel: rig, pipe, pump, then the wind*

### Refinery HQ (the world's HQ)

**Okafor**: Wren. Gus. Welcome to Pipeline Pass. I run the refinery, right in the middle of the pipe.
**Okafor**: Energy is a journey. Oil comes up at a rig at sea, flows down the pipe, becomes fuel here, and ends up in a car.
**Gus**: And someone makes money at every stop?
**Okafor**: Each in its own way. Here's the catch: nobody picks the price of oil. The whole world sets it, and it swings.
**Okafor**: So every stop wins on what it can control. And up on the hill, the wind farm is trying to skip the pipe entirely.
**Okafor**: The Duke is coming for Investor Day. Every stop on the pipe is stuck, and he wants one pitch from each.
**Gus**: Then we follow the barrel. Start at the rig on the map and work down the pipe.

### The Oil Rig (Profitability)

*Host: Dr. Helga Sprocket*

*What this place teaches:*

**Dr. Helga Sprocket**: Welcome to the start of the pipe: the well. Upstream, they call it.
**Dr. Helga Sprocket**: The funny part: we don't pick our price. The world sets the oil price every day, and everyone gets the same one.
**Gus**: So what can you control?
**Dr. Helga Sprocket**: What it costs us to pump each barrel. When the price falls below that, every barrel loses money.

*After the case is solved, clicking the host:*

**Dr. Helga Sprocket**: Two wells pumping, one well napping. And we're making money at fifty.

**Case brief (Gusher Oil):** Your client is Gusher Oil, which pumps oil from three wells under the sea. The oil price fell from $80 to $50 a barrel this year, and Gusher went from a big profit to a loss. The CEO wants Gusher profitable again within a year, even if oil stays at $50, and has asked what to do.

*Case type: Profitability*

#### The prompt

**Dr. Helga Sprocket**: Last year oil was eighty dollars a barrel. We were rich! I put a hot tub on the rig!
**Wren**: And now?
**Dr. Helga Sprocket**: Fifty. The hot tub is now a very expensive fish tank.

#### Objective

*Goal*

- ✓ get Gusher profitable again, even with oil at $50
- find a way to push the oil price back up to $80
  - **Dr. Helga Sprocket**: I shall shout at the ocean!
  - **Gus**: Nobody controls the oil price. Not even Helga.
- pump as many barrels as possible to make up the gap
  - **Gus**: If a barrel loses money, more barrels lose more money.

*Metric*

- ✓ profit, with oil at $50 a barrel
- revenue, back to last year's level
  - **Gus**: Revenue follows a price Gusher can't set. Profit is what she can fix.
- barrels pumped per day
  - **Gus**: Barrels are a driver. The CEO asked for profit.

*Timeframe*

- ✓ within a year
- whenever the oil price recovers
  - **Gus**: Waiting for the price isn't a plan. She said within a year.
- by the end of this week
  - **Dr. Helga Sprocket**: The fish would like more time.
  - **Gus**: Listen for the deadline: a year.

**Wren**: So oil fell from $80 to $50, Gusher is losing money, and you want it profitable again within a year, even if oil stays at $50.
**Dr. Helga Sprocket**: Yes. And the fish stay.

#### Question Lanterns

- ✓ Did anything change besides the oil price?
  - **Dr. Helga Sprocket**: Nothing! Same barrels, same crew, same costs. Only the price fell.
- ✓ Do all three wells cost the same to pump?
  - **Dr. Helga Sprocket**: No. Grandpa Gush is our oldest well. Very deep. Very thirsty.
- ✓ Can we sell next year's oil at a fixed price?
  - **Dr. Helga Sprocket**: A trader offered to buy next year's barrels at $55, locked in today.
- Why did the oil price fall?
  - **Gus**: Lots of reasons, none Gusher controls. Ask about what it can change.
- Will the price go back up?
  - **Dr. Helga Sprocket**: Ask the ocean.
  - **Gus**: Nobody knows. Plan for $50.
- How deep is the sea here?
  - **Dr. Helga Sprocket**: Very.
  - **Gus**: Deep, and not on the board.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Which wells make money at $50? (cost per barrel, well by well)
- ✓ Can we cut what each barrel costs? (crew, repairs, boats, the hot tub)
- ✓ Can we lock in a price? (sell future barrels at a fixed price)
- ✓ Is it the price or just us? (are other oil companies losing money too?)
- How do we push the oil price up? (ask others to pump less)
  - **Gus**: Gusher is one small rig. It takes the price, it doesn't make it.
- Should we buy another rig? (more wells, more barrels)
  - **Gus**: Buying more when barrels lose money makes it worse. Fix this one first.
- How is oil made? (old sea plankton, rocks, time)
  - **Dr. Helga Sprocket**: Not dinosaurs! Plankton!
  - **Gus**: Either way, it's not on the board.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Which wells make money at $50?
- ~ Can we cut what each barrel costs?
  - **Gus**: Good, but first find which wells are the problem.
- Can we lock in a price?
  - **Gus**: That protects next year. First stop today's losses.

*What's your hypothesis?*

- ✓ One high-cost well loses money at $50 and sinks the rest
- Every well loses money at $50, so shut the rig and wait
  - **Gus**: Check well by well before you switch everything off.
- The crew costs too much, so cut the crew on every well
  - **Gus**: Nothing says the crew changed. Only the price did.

#### Drive the case

*Data card:* Each day: Big Bertha pumps 6,000 barrels at $30 each, Little Lou 3,000 at $45, Grandpa Gush 1,000 at $90. Boats, helicopters and the office cost $120K a day on top. Oil sells for $50.

*So what?*

- ✓ Grandpa Gush loses $40 on every barrel. Without it, Gusher makes money even at $50.
- The wells average about $40 a barrel, under $50, so the wells are fine. Cut the office.
  - **Gus**: The average hides Grandpa Gush. Look well by well.
- Big Bertha is the cheapest, so pump harder there and keep all three wells running.
  - **Gus**: Grandpa still loses $40 a barrel. More Bertha doesn't stop that leak.

*Math: Bertha earns $20 on each of 6,000 barrels a day, Lou $5 on each of 3,000. Shared costs are $120K a day. Profit a day without Grandpa Gush?*

- ✓ $15K
- A $25K loss
- $135K

#### Close

*Your recommendation*

- ✓ Shut Grandpa Gush. It pumps $90 barrels that sell for $50, losing $40K a day; without it Gusher earns about $15K a day even at $50 oil. Then trim shared costs and lock in next year at $55. The risk is a price jump, so keep Grandpa ready to restart.
- Keep all three wells pumping and wait for the price to come back. Oil was $80 last year and prices bounce, so a loss now is fine. The risk is waiting too long, so cut the crew by a quarter on every well to save cash while we wait.
  - **Gus**: The price might not bounce. And Grandpa loses $40 on every barrel while you wait.
- Shut the whole rig until oil is back above $80. Every barrel sold at $50 is one we could sell later for more, and the rig is losing money today. The risk is losing the crew, so pay them a small fee to stay ready for the restart.
  - **Gus**: Bertha and Lou make money at $50. Shutting them throws away profit, and the boats still cost $120K a day.

**Dr. Helga Sprocket**: Goodnight, Grandpa Gush.
**Gus**: He had a good run.
**Dr. Helga Sprocket**: The hot tub stays. For the fish.

#### The Partner's debrief

**Dr. Helga Sprocket**: What if oil goes back to $80?
**Wren**: Then Grandpa earns again and we restart him. We plan for the price we can't control.

#### Hints

1. Helga can't change the oil price. What can she change?
2. Look at each well's cost per barrel, not the average.
3. Which well costs more to pump a barrel than the barrel sells for?

### The Pump Station (Corporate M&A)

*Host: Quill*

*What this place teaches:*

**Quill**: The middle of the pipe! Midstream. I don't own any oil. I own the road it travels on.
**Quill**: Every barrel pays me a toll, whatever oil sells for. Steady as a clock.
**Gus**: As long as barrels keep coming.
**Quill**: Ah. Yes. That bit.

*After the case is solved, clicking the host:*

**Quill**: Two dollars a barrel, every barrel, rain or shine. I love a toll.

**Case brief (Longpipe Partners):** Your client is Longpipe Partners, an investment firm. It wants to buy the Sandy Pipe, the pipeline that carries oil from the coast to the refinery, for $600M. Longpipe wants about 10% of what it pays back in cash every year. Its boss has asked whether to buy the pipe at that price.

*Case type: Corporate M&A*

#### The prompt

**Quill**: A pipe! Oil goes in one end, money comes out the other! I'd like to buy it before lunch.
**Wren**: For how much?
**Quill**: $600M. Which is mostly... a very long straw.

#### Objective

*Goal*

- ✓ decide whether to buy the Sandy Pipe at that price
- decide whether to build a second pipe next to it
  - **Gus**: Building is a different question. Quill asked about buying this one.
- find how to raise the toll on the pipe
  - **Gus**: That's after you own it. First, is it worth the price?

*Metric*

- ✓ cash back each year, about 10% of the price
- the number of barrels the pipe carries
  - **Gus**: Barrels drive the cash. The test is the cash.
- the size of the deal, the bigger the better
  - **Quill**: Big is nice!
  - **Gus**: Big is nice when it pays.

*Terms*

- ✓ at the asking price of $600M
- at whatever price beats the other bidders
  - **Gus**: Winning at any price isn't winning. Judge the real price.
- only once the oil price goes back up
  - **Gus**: A pipe earns a toll per barrel, whatever oil sells for. That's the point of one.

**Wren**: So you want to know whether buying the Sandy Pipe for $600M gets you about 10% of the price back in cash every year.
**Quill**: And whether I can paint it gold.
**Wren**: Later.

#### Question Lanterns

- ✓ How does the pipe make money?
  - **Quill**: A toll! Every barrel that flows through pays $2, whatever oil sells for. Like a bridge for oil.
- ✓ Who sends oil through it?
  - **Quill**: Big oil companies on 10-year contracts. Plus some small, old wells that ship when they feel like it.
- ✓ Could someone build a rival pipe?
  - **Quill**: It's the only pipe through the canyon. Permits take ten years.
- What's the oil price today?
  - **Gus**: The toll is $2 a barrel either way. Ask about the barrels.
- How long is the pipe?
  - **Quill**: Very!
  - **Gus**: Length doesn't tell you what it earns.
- Should we buy it?
  - **Quill**: Yes!
  - **Gus**: That's your job, friend.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How steady are the barrels? (contracts, who ships, for how long)
- ✓ What is the pipe worth? (toll, barrels, running costs, cash a year)
- ✓ Could a rival take the barrels? (other pipes, trucks, permits)
- ✓ What could go wrong after we buy it? (leaks, repairs, rules)
- Will the oil price go up? (bet on the barrel)
  - **Gus**: The pipe earns a toll. Buying it is the opposite of a price bet.
- Should we drill our own wells? (rigs, fields)
  - **Gus**: That's upstream. We're buying the road, not the cars.
- How wide is the pipe? (inches, steel)
  - **Quill**: Wide enough for a cat!
  - **Gus**: Too small a detail to decide a $600M deal.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How steady are the barrels?
- ~ What is the pipe worth?
  - **Gus**: It's only worth what flows through it. Check how steady the barrels are first.
- What could go wrong after we buy it?
  - **Gus**: Risks matter, but value comes first.

*What's your hypothesis?*

- ✓ The toll is steady, but only contracted barrels are safe
- It's the only pipe in the canyon, so it's worth any price
  - **Gus**: No rivals is great. It still only earns on the barrels that flow.
- Oil fell, so the pipe's earnings fell; walk away now
  - **Gus**: The toll doesn't care about the oil price. The barrels do.

#### Drive the case

*Data card:* The pipe carries 40M barrels a year at a $2 toll, and costs $20M a year to run. 30M barrels are on 10-year ship-or-pay contracts: shippers pay even if they don't ship. The other 10M come from old wells that cost $90 a barrel to pump. Oil sells for $50.

*So what?*

- ✓ The 10M barrels without contracts come from wells losing money at $50. Value the pipe on the 30M.
- 40M barrels at $2 is $80M a year, so $600M pays back in under 8 years. Buy it at the price.
  - **Gus**: Those old wells lose $40 a barrel. They may close, and their barrels go with them.
- Ship-or-pay means shippers can stop any time, so only the old wells' barrels are reliable.
  - **Gus**: Other way round. Ship-or-pay means they pay even if they don't ship.

*Math: Count only the 30M contracted barrels, at a $2 toll, with $20M a year to run the pipe. What price gives Longpipe 10% back each year?*

- $200M
- ✓ $400M
- $600M

#### Close

*Your recommendation*

- ✓ Buy, but offer about $400M, not $600M. Only the 30M contracted barrels are safe: $40M a year after running costs, which is 10% of $400M. The old wells' barrels are a bonus. The risk is contracts ending in 10 years, so pay more only for longer ones.
- Buy at $600M. It's the only pipe through the canyon, and 40M barrels at $2 earns $60M a year after running costs, exactly the 10% Longpipe wants. The risk is a leak, so set aside part of the cash each year for repairs and check the pipe every spring.
  - **Quill**: Splendid!
  - **Gus**: That counts 10M barrels from wells losing money at $50. If they close, the cash drops to $40M.
- Don't buy. Oil fell to $50, so the oil companies are struggling, and the pipe's earnings will fall along with the oil price. The risk is missing a bargain, so wait a year and offer less once the oil price has settled down.
  - **Gus**: The toll doesn't move with the oil price, and the contracted barrels pay either way.

**Quill**: Four hundred million. I'll paint it gold with the change.
**Gus**: Silver is also a lovely color.

#### The Partner's debrief

**Quill**: What if the old wells keep pumping?
**Wren**: Then it's a bonus. We just don't pay up front for barrels that might stop.

#### Hints

1. Quill wants to buy the pipe at the asking price.
2. A pipe earns a toll on every barrel. How sure are the barrels?
3. Which barrels are on contracts, and which come from wells losing money?

### The Gas Station (Growth strategy)

*Host: Barnaby Bunch*

*What this place teaches:*

**Barnaby Bunch**: End of the line! Downstream. The refinery turned oil into fuel, and here it goes into cars.
**Barnaby Bunch**: Fuel is a river of money in and a trickle of profit out. A few cents a gallon.
**Gus**: So where's the money?
**Barnaby Bunch**: In the shop! Hot dogs! Coffee! Gummy worms!

*After the case is solved, clicking the host:*

**Barnaby Bunch**: The coffee bar is open. Somebody charged their car for an hour just to finish a muffin.

**Case brief (Pump & Munch):** Your client is Pump & Munch, a chain of 50 gas stations. Fuel brings in most of its sales but surprisingly little profit. The owner wants profit up 20% within 2 years. She has heard chargers for electric cars might help, and has asked how Pump & Munch should grow.

*Case type: Growth strategy*

#### The prompt

**Barnaby Bunch**: We sell a river of fuel! A river! And somehow we make our money on hot dogs.
**Wren**: How much more on hot dogs?
**Barnaby Bunch**: I don't know. I've been too busy selling hot dogs.

#### Objective

*Goal*

- ✓ find the best ways for Pump & Munch to grow profit
- sell more fuel than the station across the road
  - **Gus**: Fuel is most of the sales and little of the profit. Careful what you chase.
- decide whether to turn every pump into a charger
  - **Gus**: Chargers are one idea. The question is how to grow profit.

*Metric*

- ✓ profit, up 20%
- gallons of fuel sold
  - **Gus**: Gallons are sales. The owner asked about profit.
- the number of chargers installed
  - **Gus**: That's a tool, not the goal.

*Timeframe*

- ✓ within 2 years
- by this weekend
  - **Barnaby Bunch**: I can sell a lot of hot dogs by Sunday.
  - **Gus**: She said 2 years.
- once everyone drives an electric car
  - **Gus**: Nobody knows when that is. She said 2 years.

**Wren**: So you want profit up 20% within 2 years, and you want to know the best ways to grow, chargers included.
**Barnaby Bunch**: And hot dogs. Always include hot dogs.

#### Question Lanterns

- ✓ Where does the profit come from: fuel or the shop?
  - **Barnaby Bunch**: Fuel is most of the money coming in. But a gallon only earns us a few cents. The shop keeps way more of each dollar.
- ✓ Why not charge more for fuel?
  - **Barnaby Bunch**: The station across the road has a giant price sign. Drivers switch for one cent.
- ✓ How long do electric-car drivers stay?
  - **Barnaby Bunch**: Charging takes about 30 minutes. They get bored. Bored people buy snacks.
- How is gasoline made?
  - **Gus**: At the refinery up the pipe. Not our problem today.
- What's the best hot dog topping?
  - **Barnaby Bunch**: Mustard. Obviously.
  - **Gus**: Delicious, and off topic.
- When will everyone drive electric?
  - **Gus**: Nobody knows. Plan for the next 2 years.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Can we earn more from each driver? (get them into the shop: coffee, fresh food)
- ✓ Can we bring in new kinds of customers? (electric-car charging, car wash)
- ✓ What does each idea cost, and how fast does it pay? (chargers, shop upgrades)
- ✓ What are rivals doing? (the station across the road, price wars)
- How do we sell fuel cheaper than everyone? (price cuts)
  - **Gus**: Fuel earns cents. Cut the price and you earn nothing on a river.
- Should we build our own refinery? (make our own fuel)
  - **Gus**: That's way up the pipe. Stay at the station.
- What color should the canopy be? (branding)
  - **Barnaby Bunch**: Hot dog red!
  - **Gus**: Not where the money is.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Can we earn more from each driver?
- ~ Can we bring in new kinds of customers?
  - **Gus**: Good, but start with the drivers already at the pump.
- What are rivals doing?
  - **Gus**: Rivals matter, but start where the profit already is.

*What's your hypothesis?*

- ✓ The shop, not the fuel, is where profit grows, and chargers bring shoppers
- Cut fuel prices to win more drivers, and the shop gains from them too
  - **Gus**: The station across the road cuts too, and both of you earn nothing.
- Swap the pumps for chargers now, since cars are going electric anyway
  - **Gus**: Most drivers still buy fuel today. Test chargers, don't bet the station.

#### Drive the case

*Data card:* A station sells 100,000 gallons a month and keeps 10 cents a gallon. Its shop sells $50K a month and keeps 30%. Only 1 in 5 drivers goes inside. Charging drivers wait 30 minutes, and 4 in 5 go inside.

*So what?*

- ✓ The shop earns more than the fuel, from 1 in 5 drivers. Getting more drivers inside is the growth.
- Fuel brings in far more money than the shop, so selling more gallons is the way to grow profit.
  - **Gus**: More money in, but only 10 cents a gallon stays. The shop keeps 30%.
- Charging drivers go inside four times as often, so swap every fuel pump for a charger now.
  - **Gus**: Only a few drivers have electric cars yet. Start with a few chargers.

*Math: A station sells 100,000 gallons a month and keeps 10 cents a gallon. What's its fuel profit a month?*

- $1K
- ✓ $10K
- $100K

#### Close

*Your recommendation*

- ✓ Grow the shop, not the fuel. A station keeps $10K a month on fuel but $15K on the shop, from 1 in 5 drivers. Add coffee and fresh food to pull more drivers in, and chargers at the busiest stations, since charging drivers shop. The risk is slow electric-car growth, so start with ten.
- Win the fuel war. Cut fuel by 5 cents a gallon so drivers pick us over the station across the road, and the extra drivers will spend more in the shop. The risk is the rival cutting too, so add a loyalty card that gives drivers points on every gallon of fuel they buy from us.
  - **Gus**: At 10 cents a gallon, a 5-cent cut halves fuel profit. And the rival just cuts too.
- Go electric. Replace every fuel pump with fast chargers within 2 years, since 4 in 5 charging drivers go inside and cars are going electric anyway. The risk is what chargers cost, so pay for them by raising fuel prices a little until the switch is done.
  - **Gus**: Most drivers still need fuel today. You'd lose them before the electric cars arrive.

**Barnaby Bunch**: Coffee, hot dogs and chargers. The pump is just the doorbell!
**Gus**: That's... actually right.

#### The Partner's debrief

**Barnaby Bunch**: What if electric drivers don't come?
**Wren**: Then coffee and food still pull fuel drivers inside. The chargers start small.

#### Hints

1. Barnaby sells a river of fuel and makes his money on hot dogs.
2. Where does each dollar of profit come from: the pump or the shop?
3. How many drivers go inside, and what would bring more of them in?

### The Wind Farm (Market entry)

*Host: Moss*

*What this place teaches:*

**Moss**: Up on Breezy Hill: energy with no pipe at all. And the wind is free!
**Moss**: But a turbine costs a fortune to build, all up front. Then it spins for decades for almost nothing.
**Gus**: So all the money goes out on day one, and comes back slowly. The question is how slowly.

*After the case is solved, clicking the host:*

**Moss**: The town signed! I named the first turbine Whooshy.

**Case brief (Gusher Oil):** Your client is Gusher Oil. Its oil wells will run dry in about 15 years, so the CEO is thinking about entering wind power, starting with a $300M wind farm on Breezy Hill. The board wants the money back within 10 years. The CEO has asked whether Gusher should enter wind, and how.

*Case type: Market entry*

#### The prompt

**Moss**: Helga put me in charge of wind! I've never been in charge of weather before.
**Wren**: What's the plan?
**Moss**: A hundred turbines on Breezy Hill. Wind is free! It's basically money blowing around.

#### Objective

*Goal*

- ✓ decide whether Gusher should enter wind, and how
- find how to keep the oil wells pumping for longer
  - **Gus**: The wells run dry either way. The question is what comes next.
- decide whether to sell Gusher's oil wells now
  - **Gus**: A different question. The CEO asked about wind.

*Metric*

- ✓ getting the $300M back within 10 years
- the number of turbines built
  - **Moss**: A hundred!
  - **Gus**: Turbines are the cost. The board set a payback test.
- how green Gusher looks to the public
  - **Gus**: Nice to have. The board wants its money back.

*Constraint*

- ✓ the money must come back within 10 years
- the farm must cost less than $30M
  - **Gus**: The CEO said $300M. Don't shrink it.
- the turbines must work even with no wind
  - **Moss**: Can they?
  - **Gus**: No. That's why we check how windy the hill is.

**Wren**: So you want to know whether Gusher should enter wind power and how, starting with a $300M farm that pays back within 10 years.
**Moss**: And whether I can name the turbines.

#### Question Lanterns

- ✓ Why wind, and why now?
  - **Moss**: Our wells run dry in 15 years. And wind farms keep getting cheaper to build.
- ✓ What does Gusher already do well?
  - **Moss**: Build huge steel things in rough weather, on time. That's what a rig is!
- ✓ Who would buy the power?
  - **Moss**: The town wants clean power. It offered a 20-year deal at a fixed price.
- How does a turbine make electricity?
  - **Gus**: Magnets and spinning. Lovely. Not the payback.
- How tall is a turbine?
  - **Moss**: Taller than the rig!
  - **Gus**: Height doesn't pay back $300M.
- Is wind better than oil?
  - **Moss**: Philosophically?
  - **Gus**: Ask what decides the money.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is the market attractive? (demand for clean power, prices, buyers)
- ✓ Can Gusher win? (big-project skills, land, rivals)
- ✓ Does it pay back in 10 years? (build cost, wind, power price, running costs)
- ✓ How should we enter? (build, buy a wind company, partner)
- How do we pump oil faster before the wells run dry?
  - **Gus**: That's the old business. Stay on wind.
- Should we make our own turbines? (a turbine factory)
  - **Gus**: A factory is a whole new business. We'd buy the turbines.
- How does wind work? (weather, air pressure)
  - **Moss**: Air goes whoosh!
  - **Gus**: It fits inside payback: how windy is the hill?

#### Plant your flag

*Which bucket do you start with?*

- ✓ Does it pay back in 10 years?
- ~ Is the market attractive?
  - **Gus**: Demand is clear: the town already asked. The board's test is payback.
- How should we enter: build, buy or partner?
  - **Gus**: Decide whether before deciding how.

*What's your hypothesis?*

- ✓ Enter: wind pays back if the price is locked in for years
- Stay out: Gusher only knows oil, so it can't win at wind
  - **Gus**: Building giant steel things in bad weather is exactly what wind farms need.
- Enter fast: wind is free, so build turbines everywhere
  - **Gus**: Free wind, expensive turbines. Check the payback first.

#### Drive the case

*Data card:* A turbine costs $3M to build. It sells $400K of power a year and costs $100K a year to run. It lasts about 25 years. The town's deal fixes the price for 20 years; on the open market, power prices swing a lot.

*So what?*

- ✓ Each turbine pays back in 10 years, then earns for 15 more. The town's deal makes it safe.
- Power prices swing a lot, so wind is as risky as oil. Gusher should stay out of it.
  - **Gus**: That's what the town's 20-year deal fixes. The price is locked.
- The wind is free, so each turbine is almost pure profit. Build as many as possible now.
  - **Gus**: Free wind, but $3M up front per turbine. That takes 10 years to earn back.

*Math: A $3M turbine sells $400K of power a year and costs $100K a year to run. How long until it pays for itself?*

- About 7.5 years
- ✓ 10 years
- 30 years

#### Close

*Your recommendation*

- ✓ Enter, starting with Breezy Hill. Each $3M turbine nets $300K a year, so it pays back in 10 years, inside the board's test, then runs on free wind. Sign the town's 20-year fixed-price deal to keep that safe. The risk is a calm year, so measure the wind first.
- Enter big. Wind is free, so build turbines on every hill Gusher owns this year, and each $3M turbine pays back in about 7.5 years on $400K a year. The risk is a calm year, so sell power on the open market when prices spike to make up for it.
  - **Gus**: 7.5 years forgets the $100K a year to run each turbine. And open-market prices swing both ways.
- Stay out. Gusher knows oil, not wind, and power prices swing too much to trust, so the $300M is safer pumping the last wells harder. The risk is the wells running dry, so buy a small share of someone else's wind farm instead.
  - **Gus**: The town's 20-year deal takes the swing away. And Gusher's big-project skills fit wind.

**Moss**: A hundred turbines. Ten years. Then free wind!
**Gus**: For about fifteen more years. Turbines retire too.
**Moss**: Like Grandpa Gush.

#### The Partner's debrief

**Moss**: What if the town backs out?
**Wren**: Then we don't build until someone signs. No buyer, no turbines.

#### Hints

1. Moss thinks free wind means free money.
2. The wind is free. What isn't?
3. How many years of earnings pay back one $3M turbine, after running costs?

*Every case solved:*

**Okafor**: Every stop on the pipe is flowing again. The Duke just pulled up in a very long car.
**Gus**: Click Okafor when you're ready to pitch the whole pipeline.

### Finale: Investor Day

*(narration)*: The refinery tanks glow. The Duke sits on a barrel and taps his checkbook.
**Duke Mergeworth**: Four stops on the pipe. Four pitches. One sentence each. Go.

**Duke Mergeworth**: The rig. Oil is at fifty. Why fund Gusher?

*Pitch 1 of 4 (The Oil Rig)*

- ✓ Shut the $90 well, and Gusher makes money even at $50 oil.
- Keep every well pumping until oil is back at $80.
  - **Duke Mergeworth**: And if it never comes back?
  - **Gus**: Plan for the price you can't control.
- Shut the whole rig and wait for a better price.
  - **Duke Mergeworth**: Two of the wells make money today.

**Duke Mergeworth**: The pipe. Should Longpipe pay $600M?

*Pitch 2 of 4 (The Pump Station)*

- ✓ No: about $400M, paying only for barrels under contract.
- Yes: 40M barrels at a $2 toll is worth every cent.
  - **Duke Mergeworth**: Including the wells losing money?
  - **Gus**: Those barrels may stop.
- No: oil fell, so the toll will fall too.
  - **Duke Mergeworth**: Tolls don't care about the price.

**Duke Mergeworth**: The gas station. How does Pump & Munch grow?

*Pitch 3 of 4 (The Gas Station)*

- ✓ Grow the shop and add chargers, since fuel only earns cents.
- Cut fuel prices and win the war across the road.
  - **Duke Mergeworth**: And earn nothing on a river.
- Swap every pump for a charger within two years.
  - **Gus**: Most drivers still need fuel today.

**Duke Mergeworth**: The wind farm. Is wind worth $300M?

*Pitch 4 of 4 (The Wind Farm)*

- ✓ Yes: each turbine pays back in 10 years on a locked-in price.
- Yes: the wind is free, so build on every hill now.
  - **Duke Mergeworth**: Free wind. Three-million-dollar turbines.
- No: power prices swing, so stick to the last oil wells.
  - **Gus**: A 20-year deal fixes the price.

*Last question. What ties the whole pipeline together?*

- ✓ Nobody sets the energy price, so each stop wins on what it controls: costs, contracts and shoppers.
- Whoever owns the most oil wins, so every stop should buy wells and pump harder.
  - **Duke Mergeworth**: Grandpa Gush pumped hard. He lost forty dollars a barrel.
- Oil prices always bounce back, so every stop should wait out the bad years.
  - **Duke Mergeworth**: Waiting is not a business plan.

**Duke Mergeworth**: Rig, pipe, pump and wind. Each one fixed in a world that sets its own price. I'm writing checks.
*(narration)*: Oil flows, the turbines spin, and every light along Pipeline Pass blinks on.
**Okafor**: Pipeline Pass is flowing. Come back any time. The price will have changed by then.

## 6. Penny River: the Financial Services world

*Follow the coin: spend, save, protect, grow*

### The Counting House (the world's HQ)

**Quill**: Wren! Gus! Welcome to Penny River. Every coin in the valley flows past my Counting House.
**Quill**: Tomorrow is Harvest Day, when the Duke picks which riverside businesses to back. But four stations on the river are stuck.
**Gus**: What is this river, exactly?
**Quill**: Money! Banks, cards, insurers, funds. Funny thing: they don't make anything you can hold.
**Quill**: They move other people's money, and keep a tiny slice every time it flows past.
**Gus**: So a coin gets spent, saved, protected and grown, and someone takes a slice at each stop.
**Quill**: Exactly. Follow the coin downstream. Click each station on the map, in order.

### The Toll Bridge (Market sizing)

*Host: Fizz*

*What this place teaches:*

**Fizz**: Welcome to the Toll Bridge! Every coin you spend crosses here: by card, by tap, by phone.
**Fizz**: Each time, the bridge keeps a crumb. Two or three cents on a dollar, shared by the banks, the card network and the reader.
**Gus**: That's tiny.
**Fizz**: Times billions of swipes! Payments win on scale. Tiny slice, giant river.

*After the case is solved, clicking the host:*

**Fizz**: Food trucks signed up! Half a percent of every taco. Crumbs add up.

**Case brief (Tapster):** Your client is Tapster, a startup that makes tap-to-pay card readers for farmers' market stalls. It charges stalls 2.5% of every card sale. Investors will back it only if it can reach $10M of revenue a year within 3 years. The founder has asked how big the farmers' market opportunity is, and whether it's enough.

*Case type: Market sizing*

#### The prompt

**Fizz**: Every stall! Every market! Every swipe! Two and a half percent of all of it! We'll be rich by lunch!
**Wren**: How much do the stalls actually sell?
**Fizz**: Lots of turnips. Lots. I haven't counted the turnips.

#### Objective

*Goal*

- ✓ size Tapster's market and say if it's enough
- design a cheaper card reader so more stalls buy one
  - **Gus**: That's a fix for a problem we haven't found. Size it first.
- pick which farmers' markets to visit first
  - **Fizz**: The big one! With the goats!
  - **Gus**: A sales plan. The founder asked how big the market is.

*Metric*

- ✓ yearly revenue for Tapster, against the $10M bar
- total yearly sales at every farmers' market stall
  - **Gus**: That's the stalls' money. Tapster only keeps a slice of it.
- the number of stalls that could use a reader
  - **Gus**: Worth counting, but investors asked about revenue, not stalls.

*Timeframe*

- ✓ within 3 years
- by this Saturday's market
  - **Fizz**: I could be very fast!
  - **Gus**: The investors said 3 years.
- within 10 years
  - **Gus**: Listen for the deadline. It's 3 years.

**Wren**: So you want to know how much revenue farmers' markets could bring Tapster, and whether it reaches the $10M a year investors want within 3 years.
**Fizz**: And whether I'm rich by lunch.
**Gus**: Probably not by lunch.

#### Question Lanterns

- ✓ Does Tapster keep the whole 2.5%?
  - **Fizz**: Oh. No. The card network and the shopper's bank take 2%. We keep half a percent.
- ✓ How do shoppers pay at markets now?
  - **Fizz**: About half in cash. Grandmas love cash. The rest by card, on clunky old readers.
- ✓ Who else hates clunky card readers?
  - **Fizz**: Food trucks! Craft fairs! Lemonade stands! They all grumble at me.
- How does tapping a card work?
  - **Gus**: A tiny radio in the card. Clever, and it doesn't size a market.
- How many turnips get sold?
  - **Fizz**: So many.
  - **Gus**: Count dollars, not turnips.
- What color should the reader be?
  - **Fizz**: Turnip purple!
  - **Gus**: Later. First find out if anyone pays for it.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How much do stalls sell by card each year? (markets, stalls, days open, sales per day, card share)
- ✓ How much of each swipe does Tapster keep? (its fee, minus the network's and banks' cut)
- ✓ What share of stalls can Tapster win? (rival readers, switching, price)
- ✓ Is there more beyond farmers' markets? (food trucks, craft fairs, cash turning into cards)
- How do we build the reader cheaper? (parts, factory)
  - **Gus**: Costs matter later. Right now we're measuring the size of the pie.
- Should Tapster lend money to farmers? (loans)
  - **Gus**: A whole new business. Size the one we have first.
- When do turnips grow? (seasons)
  - **Fizz**: In the ground!
  - **Gus**: Markets open on set days. That fits in the first bucket.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How much do stalls sell by card each year?
- ~ How much of each swipe does Tapster keep?
  - **Gus**: Important, but find the size of the river before the size of the slice.
- Is there more beyond farmers' markets?
  - **Gus**: Size the core market first. Then look past it if it falls short.

*What's your hypothesis?*

- ✓ Card sales are big, but Tapster's slice is thin, so markets may fall short
- 2.5% of every sale at every market is plenty, so the answer is an easy yes
  - **Gus**: Not every sale is by card, and Tapster doesn't keep all 2.5%.
- Farmers' markets are tiny, so drop them now and find another idea
  - **Gus**: You haven't sized it yet. Don't kill an idea on a hunch.

#### Drive the case

*Data card:* There are 2,000 farmers' markets with 50 stalls each, open 50 days a year. A stall sells $1,000 a day, and half of that is paid by card, so stalls take $2.5B a year by card. Tapster keeps 0.5% of each card sale.

*So what?*

- ✓ Even with every stall, Tapster keeps about $12.5M a year. $10M means winning 80% of them.
- Stalls take $2.5B by card and Tapster charges 2.5%, so that's over $60M a year. Easy.
  - **Gus**: Tapster only keeps 0.5%. The network and the banks take the other 2%.
- Stalls sell $5B a year, and half a percent of that is $25M. Well over the $10M bar.
  - **Gus**: Half of that $5B is cash. Tapster only earns on card sales.

*Math: Stalls take $2.5B a year by card, and Tapster keeps 0.5% of each card sale. What would Tapster earn if it won every stall?*

- $1.25M
- ✓ $12.5M
- $125M

#### Close

*Your recommendation*

- ✓ Farmers' markets alone aren't enough: winning every stall earns about $12.5M a year, so $10M needs 80% of them. Add food trucks and craft fairs, who hate their readers too. The risk is rivals there, so size those next.
- It's enough. Stalls take $2.5B a year by card and Tapster charges 2.5%, so even a quarter of the stalls brings in over $15M. The risk is rival readers, so give the first three months free to win stalls fast.
  - **Gus**: Tapster keeps 0.5%, not 2.5%. The network and the banks take the rest.
- It's too small. Half of all market sales are cash, so drop farmers' markets and turn Tapster into a lending app for farmers. The risk is that lending is new to us, so hire a banker first and start with small loans.
  - **Gus**: Too quick to quit. The same reader works at food trucks and fairs. Grow the market, don't leave it.

**Fizz**: Half a percent. Of a lot. In more places.
**Gus**: Every swipe a crumb. Enough crumbs make a loaf.
**Fizz**: Now I'm hungry.

#### The Partner's debrief

**Fizz**: What if the grandmas switch from cash to cards?
**Wren**: Then the card share goes up, and so do we. That's a good risk to have.

#### Hints

1. Fizz thinks Tapster keeps all 2.5% of everything.
2. Size the card sales first, then the slice Tapster actually keeps.
3. If every stall isn't enough, who else hates their card reader?

### The Deposit Dam (Profitability)

*Host: Barnaby Bunch*

*What this place teaches:*

**Barnaby Bunch**: This is the Deposit Dam. People park their savings here, and we pay them a little interest.
**Barnaby Bunch**: Then we lend those same coins out, for homes and cars, at a higher rate. The gap is called the spread.
**Gus**: Borrow low, lend high. Where's the catch?
**Barnaby Bunch**: Some borrowers never pay back. That's called default. It's always raining somewhere.

*After the case is solved, clicking the host:*

**Barnaby Bunch**: Loans going out, coins coming back. I may have to put my umbrella away.

**Case brief (Bunch Savings):** Your client is Bunch Savings, a small-town bank. It takes in savings and lends them out as home and car loans. Its profit fell from $20M to $8M last year, even though it lent more than ever. The owner wants profit back to $20M within 2 years, and has asked why it fell.

*Case type: Profitability*

#### The prompt

**Barnaby Bunch**: We lent more money than ever. More loans, more people, more everything. And somehow, less profit. It's always raining on me.
**Wren**: Who did the new loans go to?
**Barnaby Bunch**: Anyone who asked nicely. And a few who asked rudely.

#### Objective

*Goal*

- ✓ find why profit fell and how to bring it back
- find how to lend out even more money next year
  - **Gus**: Lending more is what they just did. Diagnose first.
- find how to bring in more savers' deposits
  - **Gus**: That's a fix. We don't know what broke yet.

*Metric*

- ✓ profit, back to $20M
- total loans, as many as possible
  - **Gus**: Loans went up and profit went down. That's the puzzle.
- the number of customers at the bank
  - **Barnaby Bunch**: We have loads. That's not cheering me up.
  - **Gus**: The owner asked about profit.

*Timeframe*

- ✓ within 2 years
- within one quarter
  - **Gus**: The owner said 2 years. Don't rush a bank.
- by the end of the decade
  - **Barnaby Bunch**: I'll be soggy by then.
  - **Gus**: He said 2 years.

**Wren**: So profit fell from $20M to $8M while lending grew, and you want to know why, and how to get back to $20M within 2 years.
**Barnaby Bunch**: Yes. And an umbrella, if you have one.

#### Question Lanterns

- ✓ What do you pay savers, and charge borrowers?
  - **Barnaby Bunch**: Savers get 2%. Borrowers pay 7%. We keep the gap, the spread. Same as last year.
- ✓ Are more borrowers failing to pay back?
  - **Barnaby Bunch**: Lots of the new ones. The rude ones, mostly. We call that default.
- ✓ How are loan officers paid?
  - **Barnaby Bunch**: A bonus for every loan they make. I thought it would cheer them up. It did.
- What does the bank's logo look like?
  - **Barnaby Bunch**: A cloud.
  - **Gus**: Fitting, but not why profit fell.
- How do banks work in other countries?
  - **Gus**: Much the same. The problem is in this bank.
- Should we open a branch on the moon?
  - **Barnaby Bunch**: It never rains there.
  - **Gus**: Fix the leak before building anything new.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is it revenue or costs? (interest earned, interest paid, staff, loan losses)
- ✓ Is the spread shrinking? (what we pay savers vs what we charge borrowers)
- ✓ Are loans going bad? (defaults, who the new borrowers are, how loans get approved)
- ✓ Is it the market or just us? (are other banks' profits down too?)
- Should we open branches in new towns? (expansion)
  - **Gus**: That's growth. Find the leak first.
- How do we approve loans even faster? (online forms)
  - **Gus**: Faster lending is how we got here.
- What color should the vault be? (decor)
  - **Barnaby Bunch**: Gray. Like the sky.
  - **Gus**: Not a profit driver.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Is it revenue or costs?
- ~ Are loans going bad?
  - **Gus**: Good instinct, but first find which side of the sum moved.
- Is the spread shrinking?
  - **Gus**: Maybe, but split revenue and costs before you pick one piece.

*What's your hypothesis?*

- ✓ Many new loans went to risky borrowers, and their defaults ate the profit
- Savers are paid too much, so cut the savings rate to widen the spread
  - **Gus**: Barnaby said the spread is the same as last year. Lending is what changed.
- Lending more always earns more, so a cost like staff must have jumped
  - **Gus**: Staff grew a little. The new loans themselves are the bigger change.

#### Drive the case

*Data card:* Bunch lent $200M more last year and earned a $10M spread on it, a 5% spread like the year before. But 10% of the new loans defaulted, and each lost about its whole amount. Loan officers earn a bonus for every loan, good or bad.

*So what?*

- ✓ The new loans lost about $20M to defaults and earned $10M. Bonuses paid for lending, not for being repaid.
- The spread held at 5%, so lending isn't the problem. Look for some other cost that jumped last year.
  - **Gus**: The spread is fine. The defaults are not.
- Only 10% defaulted, so 90% of the new loans are fine. Keep lending; it's mostly working.
  - **Gus**: A default loses the whole loan. One bad loan wipes out the spread on many good ones.

*Math: The $200M of new loans earned a $10M spread, but 10% of them defaulted and were lost completely. What did the new loans do to profit?*

- Added $10M
- ✓ Cut it by $10M
- Cut it by $20M

#### Close

*Your recommendation*

- ✓ Profit fell because the new loans lost more to defaults than they earned: about $20M lost against a $10M spread. Pay bonuses for loans repaid, not loans made, and tighten approvals. The risk is lending less, so grow only with borrowers who repay.
- Profit fell because the spread is too thin. Raise loan rates from 7% to 9% so every loan earns more, which adds millions on the loans we already have. The risk is borrowers leaving, so offer a lower rate to our best customers to keep them.
  - **Gus**: The spread didn't change. And higher rates draw riskier borrowers, not fewer defaults.
- Profit fell because costs grew when we hired more loan officers. Cut the team back to last year's size and keep lending the same amount through an online form. The risk is slower service, so add a chatbot to answer savers' questions.
  - **Gus**: Staff is a small cost. Lending to anyone through a form would make the defaults worse.

**Barnaby Bunch**: Pay for loans that come back, not loans that go out.
**Wren**: Exactly.
**Barnaby Bunch**: Is that... a sunbeam?

#### The Partner's debrief

**Barnaby Bunch**: What if we turn away good people?
**Wren**: Check who repays. Lend to them first, and start the others with small loans.

#### Hints

1. Barnaby lent more than ever, and profit fell.
2. A bank earns the spread, but loses the whole loan when someone doesn't pay.
3. Who got the new loans, and what were the loan officers paid for?

### The Rainy Day Pond (Pricing)

*Host: Dr. Helga Sprocket*

*What this place teaches:*

**Dr. Helga Sprocket**: The Rainy Day Pond! Everyone tosses in a small coin, called a premium.
**Dr. Helga Sprocket**: When a storm hits one person, the pond pays them. Most people never need it, so everyone's coins cover the few who do.
**Gus**: Pooling risk. And the coins sit in the pond until a claim comes?
**Dr. Helga Sprocket**: Yes! We invest them in the meantime. Insurers adore a calm year.

*After the case is solved, clicking the host:*

**Dr. Helga Sprocket**: Five dollars a trip, and the pond is filling up. My suitcase is still missing.

**Case brief (Bagsafe):** Your client is Bagsafe, a new insurance company that pays travelers when an airline loses their suitcase. It plans to sell its policy on 100K trips next year. The founder has asked what price to charge per trip so that Bagsafe makes a profit.

*Case type: Pricing*

#### The prompt

**Dr. Helga Sprocket**: I have lost eleven suitcases! Eleven! So I shall insure everyone's, for one dollar a trip!
**Wren**: How often do bags actually get lost?
**Dr. Helga Sprocket**: To me? Always. To other people? I assumed always too.

#### Objective

*Goal*

- ✓ set the price per trip for Bagsafe's suitcase policy
- find how to stop airlines losing suitcases
  - **Gus**: Noble, but Bagsafe sells insurance, not luggage tags.
- decide which countries to launch Bagsafe in first
  - **Gus**: A launch question. The founder asked for a price.

*Metric*

- ✓ profit per trip, at a price people pay
- the number of travelers who sign up next year
  - **Gus**: At one dollar you'd sign up lots of travelers and lose money on every one.
- the number of lost bags found again
  - **Dr. Helga Sprocket**: Mine are never found.
  - **Gus**: Nice for travelers. The founder asked about profit.

*Scale*

- ✓ for 100K trips next year
- for every trip in the world
  - **Gus**: Ambitious. The plan is 100K trips next year.
- for Helga's own trips only
  - **Dr. Helga Sprocket**: I'd go broke on myself!
  - **Gus**: The policy is for travelers in general.

**Wren**: So you need a price per trip for the suitcase policy that makes Bagsafe a profit and that travelers will pay, for 100K trips next year.
**Dr. Helga Sprocket**: Yes! And maybe not one dollar?
**Gus**: Let's find out.

#### Question Lanterns

- ✓ How often does an airline lose a bag for good?
  - **Dr. Helga Sprocket**: The airport says about 1 trip in 200. Not 1 in 1. That surprised me.
- ✓ What do we pay when one is lost?
  - **Dr. Helga Sprocket**: $400, for a new suitcase and new socks. Socks are important.
- ✓ What would travelers pay?
  - **Dr. Helga Sprocket**: I asked at the gate. Most would pay $5 a trip. Nobody would pay $10.
- Why do airlines lose bags?
  - **Gus**: Interesting, but we're pricing the risk, not fixing it.
- What's in Helga's suitcase?
  - **Dr. Helga Sprocket**: Socks. And a smaller suitcase.
  - **Gus**: That's not a price.
- Should we insure umbrellas too?
  - **Gus**: A new product. Price this one first.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What will claims cost per trip? (how often bags are lost, what we pay each time)
- ✓ What else does a policy cost? (selling it, handling claims, a safety cushion)
- ✓ What will travelers pay? (what it's worth to them, what the airline pays anyway, rivals)
- ✓ Who buys, and are they riskier? (people who lose bags a lot, how we sell it)
- How do we help airlines lose fewer bags? (better tags)
  - **Gus**: That's the airline's job. We price the risk as it is.
- Should we insure cars too? (new products)
  - **Gus**: A growth idea. Today is one price for one policy.
- What should the logo be? (a suitcase with wings)
  - **Dr. Helga Sprocket**: Wings!
  - **Gus**: Logos don't price risk.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What will claims cost per trip?
- ~ What will travelers pay?
  - **Gus**: That's the ceiling. Find what a trip costs us first, the floor.
- Who buys, and are they riskier?
  - **Gus**: Important, but find the average claim cost first, then adjust it.

*What's your hypothesis?*

- ✓ Lost bags are rare, so a few dollars a trip covers claims with profit left
- Price at one dollar so lots of people buy, then raise the price later
  - **Gus**: Every policy sold below cost is a bigger loss with more buyers.
- Price high, around $20, because one lost bag costs us $400
  - **Gus**: Most trips never lose a bag. Price the average, not the worst case.

#### Drive the case

*Data card:* 1 trip in 200 has a bag lost for good, and Bagsafe pays $400 each time. Selling and handling cost $1 per trip. Most travelers would pay $5, nobody $10. Travelers who've lost bags before are twice as likely to buy.

*So what?*

- ✓ Claims cost about $2 a trip, plus $1 to sell. At $5 we keep $2, if not only the unlucky buy.
- A lost bag costs $400, so price near the most anyone mentioned. Charge $10 to be safe.
  - **Gus**: Only 1 trip in 200 loses a bag. And nobody would pay $10.
- Claims cost $2 a trip, so charging $3 covers it with a dollar to spare. Cheapest wins.
  - **Gus**: You forgot the $1 to sell and handle each trip. At $3 we earn nothing.

*Math: 1 trip in 200 has a bag lost for good, and Bagsafe pays $400 each time. What do claims cost per trip, on average?*

- $0.50
- ✓ $2
- $8

#### Close

*Your recommendation*

- ✓ Charge $5 a trip. Claims cost about $2 and selling $1, so we keep $2 a trip, about $200K on 100K trips. Sell it with the plane ticket so everyone joins the pool, not just the unlucky. The risk is riskier buyers, so watch claims monthly.
- Charge $1 a trip, so every traveler signs up and Bagsafe wins the market before rivals do. Claims are rare, so we'll profit once millions join. The risk is losses at first, so raise money from investors to cover the first year.
  - **Gus**: Claims alone cost $2 a trip. More travelers at $1 just means a bigger loss.
- Charge $10 a trip. A lost bag costs us $400, so a high price keeps Bagsafe safe even if lots of bags go missing at once. The risk is fewer buyers, so add free socks to every policy so the price feels fair.
  - **Gus**: Nobody would pay $10. A safe price nobody buys earns nothing.

**Dr. Helga Sprocket**: Five dollars, sold with the ticket. And I'm buying one.
**Gus**: You're the risky one.
**Dr. Helga Sprocket**: That's why I'm buying one!

#### The Partner's debrief

**Dr. Helga Sprocket**: What if one airport loses everybody's bags in a single day?
**Wren**: Then the pond pays a lot at once. We keep a cushion, and insure the insurer.

#### Hints

1. Helga wants to charge one dollar because she loses bags a lot.
2. Price = what claims cost on average, plus selling costs, plus profit.
3. Who joins the pool? If only the unlucky buy, the average breaks.

### The Coin Orchard (Growth)

*Host: Plum*

*What this place teaches:*

**Plum**: The Coin Orchard. Savers plant their money here and we tend it: stocks, bonds, little coin trees.
**Plum**: Every year we keep a small percent of everything we look after. About one coin in a hundred.
**Gus**: So the bigger the orchard, the bigger the slice.
**Plum**: Exactly. Grow the trees, plant new ones, and don't let anyone dig theirs up.

*After the case is solved, clicking the host:*

**Plum**: Three companies signed their workplace plans. New coins every payday.

**Case brief (Orchard Funds):** Your client is Orchard Funds, which looks after savers' money for a fee of 1% a year. It manages $5B today, so it earns $50M a year. The CEO wants to double revenue to $100M within 5 years, and has asked how.

*Case type: Growth*

#### The prompt

**Plum**: We grow people's money in the orchard and keep one coin in a hundred each year. My plan: keep two coins in a hundred! Instant double!
**Wren**: Would the savers stay?
**Plum**: That's the part of the plan with a question mark.

#### Objective

*Goal*

- ✓ find how Orchard Funds can double its revenue
- find how to make the funds beat the market every year
  - **Gus**: Lovely if it happens. No one can promise it, and the CEO asked about revenue.
- decide whether to raise the fee from 1% to 2%
  - **Gus**: That's one idea. Don't put the answer in the question.

*Metric*

- ✓ yearly revenue, from $50M to $100M
- the funds' returns for savers each year
  - **Gus**: Good for savers. The CEO asked about Orchard's revenue.
- the number of savers signed up
  - **Gus**: A saver with $100 and one with $1M aren't the same. Count the money.

*Timeframe*

- ✓ within 5 years
- by next year
  - **Plum**: With the fee trick, yes!
  - **Gus**: The CEO said 5 years.
- within 20 years
  - **Gus**: Too slow. The CEO said 5.

**Wren**: So you want to double revenue from $50M to $100M within 5 years, and you're asking how.
**Plum**: And whether two coins in a hundred is the how.
**Gus**: We'll see.

#### Question Lanterns

- ✓ Where does growth in managed money come from?
  - **Plum**: Two places. The trees grow by themselves, the market, about 5% a year. And new savers plant new coins.
- ✓ Are savers moving to cheaper funds?
  - **Plum**: Yes. Index funds charge 0.1%. Our fee gets squeezed a little every year.
- ✓ Which kind of saving grows fastest?
  - **Plum**: Workplace retirement plans. A company signs up all its staff at once, and they add money every payday.
- Which stocks should we pick?
  - **Gus**: That's the fund's job. It isn't a plan for revenue.
- What's the CEO's favorite tree?
  - **Plum**: The money tree.
  - **Gus**: Of course it is.
- How did the market do a hundred years ago?
  - **Gus**: Long ago. We're planning the next 5 years.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What will the market add to our $5B? (yearly returns, good and bad years)
- ✓ How do we bring in new money? (new savers, workplace plans, new funds)
- ✓ Can we keep our fee? (cheap index funds, what savers get for 1%)
- ✓ How do we keep savers from leaving? (performance, service, switching)
- Should Orchard start lending money? (loans)
  - **Gus**: That's a bank. Grow the business we have.
- Which stocks will go up next year? (stock tips)
  - **Gus**: Nobody knows. Don't build a plan on a guess.
- How do we decorate the orchard? (office)
  - **Plum**: More windmills.
  - **Gus**: Not a revenue driver.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What will the market add?
- ~ How do we bring in new money?
  - **Gus**: That's where the gap closes. First see what the market does for free.
- Can we keep our fee?
  - **Gus**: It matters, but start with what's coming for free, then the gap.

*What's your hypothesis?*

- ✓ The market gets part of the way; new money from workplace plans fills the gap
- Raise the fee to 2% and revenue doubles on the money we already manage
  - **Gus**: Savers are already leaving for 0.1% funds. At 2%, many more would go.
- The market will roughly double the money by itself, so mostly just wait
  - **Gus**: At about 5% a year, money doesn't double in 5 years.

#### Drive the case

*Data card:* Growing 5% a year, $5B becomes about $6.4B in 5 years. Fees are drifting down from 1% toward 0.8%. Workplace retirement plans are the fastest-growing kind of saving.

*So what?*

- ✓ Market growth and fee cuts roughly cancel out, so new money must do almost all of the doubling.
- The market adds $1.4B, almost 30%, so we're a third of the way there already. Push sales a bit.
  - **Gus**: At 0.8%, $6.4B earns about $51M. The fee cut eats the growth.
- Fees are falling, so the only way to double is to stop the cuts and push the fee back above 1%.
  - **Gus**: Savers are leaving for 0.1% funds. Fighting the fee trend loses them.

*Math: Orchard's fee drifts down to 0.8%. How much money must it manage to earn $100M a year?*

- $8B
- ✓ $12.5B
- $80B

#### Close

*Your recommendation*

- ✓ Double revenue with new money: about $12.5B managed at a 0.8% fee. The market only gets us to $6.4B, so win workplace retirement plans, where whole companies join and add money every payday. The risk is fees falling further, so add a low-cost fund.
- Double revenue by raising the fee from 1% to 2%. On the $5B we manage, that's $100M a year straight away, well inside 5 years. The risk is some savers leaving, so add nicer reports and a friendly helpline to keep them happy and staying.
  - **Gus**: Savers are already leaving for 0.1% funds. At 2%, the orchard empties.
- Double revenue mostly by waiting. The market grows 5% a year, so $5B becomes about $6.4B, and a bigger sales push can cover the rest. The risk is a bad year in the market, so move into safer stocks to protect the trees.
  - **Gus**: At 0.8%, $6.4B earns about $51M. Waiting gets you nowhere near $100M.

**Plum**: Plant more trees, not pricier fruit.
**Gus**: Workplace plans: new coins every payday.
**Plum**: I'm going to need a bigger windmill.

#### The Partner's debrief

**Plum**: What if the companies want a lower fee too?
**Wren**: Then charge less per dollar and win on size. Scale is the whole game here.

#### Hints

1. Plum wants to double the fee.
2. Revenue = money managed × fee. Which of those can grow?
3. How much does the market grow by itself, and what is the fee doing meanwhile?

*Every case solved:*

**Quill**: Every station is flowing again! The Duke has arrived for Harvest Day.
**Gus**: Click Quill when you're ready to pitch the whole river.

### Finale: Harvest Day

*(narration)*: The Counting House fills up. The Duke sits by the window, watching coins drift past.
**Duke Mergeworth**: Four stations. Four pitches. One sentence each. Make it worth my coin.

**Duke Mergeworth**: The bridge. Is Tapster worth backing?

*Pitch 1 of 4 (The Toll Bridge)*

- ✓ Yes, beyond markets: farmers' stalls cap at $12.5M, so add food trucks and fairs.
- Yes: 2.5% of $2.5B in market card sales is over $60M a year.
  - **Duke Mergeworth**: Is all of that theirs?
  - **Gus**: They keep half a percent.
- No. Half the stalls take cash, so card readers are a dead end.
  - **Duke Mergeworth**: Food trucks take cards.
  - **Gus**: The reader works far beyond the market.

**Duke Mergeworth**: The dam. Why did Bunch Savings earn less by lending more?

*Pitch 2 of 4 (The Deposit Dam)*

- ✓ Defaults on risky new loans cost more than the spread. Pay for loans repaid.
- Its spread was too thin. Raise loan rates to 9%.
  - **Duke Mergeworth**: The spread never changed.
  - **Gus**: Higher rates draw riskier borrowers.
- It hired too many loan officers. Cut the team.
  - **Gus**: A small cost. The bad loans were the leak.

**Duke Mergeworth**: The pond. What should Bagsafe charge?

*Pitch 3 of 4 (The Rainy Day Pond)*

- ✓ $5 a trip, sold with the ticket: $2 of claims, $1 of costs, $2 profit.
- $1 a trip, to win the whole market fast.
  - **Duke Mergeworth**: And pay the claims with what?
  - **Gus**: Claims alone cost $2 a trip.
- $10 a trip, because a lost bag costs $400.
  - **Gus**: Nobody would pay $10. Price the average, not the worst.

**Duke Mergeworth**: The orchard. How does Orchard Funds double?

*Pitch 4 of 4 (The Coin Orchard)*

- ✓ New money from workplace plans. Market growth and fee cuts cancel out.
- Double the fee to 2%.
  - **Duke Mergeworth**: Savers would walk to the cheap funds.
- Wait for the market to grow the money.
  - **Gus**: With fees falling, that's about flat.

*Last question. What ties the whole river together?*

- ✓ Finance moves other people's money and keeps a small slice, so it wins on scale and on pricing risk well.
- Finance makes money by making things people can hold, like coins and cards.
  - **Duke Mergeworth**: Then where's the factory?
  - **Quill**: We just move the coins!
- Bigger is always better: lend, insure and sell to everyone you possibly can.
  - **Duke Mergeworth**: Bunch Savings tried that.
  - **Gus**: Risk is the cost you don't see at first.

**Duke Mergeworth**: Spending, saving, protecting, growing. Every slice earned, every risk priced. I'm investing.
*(narration)*: The coin river glitters all the way down to the harbor.
**Quill**: Penny River is flowing! Come back any time. Money never stops moving.

## 7. Bandage Bay: the Healthcare world

*The Patient Path: the patient walks, the doctor chooses, the insurer pays*

### The Front Desk (the world's HQ)

**Barnaby Bunch**: Wren! Gus! Welcome to Bandage Bay. I run the front desk. I point people to the right door, and I hand out lollipops.
**Barnaby Bunch**: Tomorrow is Grand Rounds. Okafor, the big investor, tours the whole bay and decides who gets money.
**Barnaby Bunch**: Except every stop on the path is stuck.
**Gus**: Then teach us the bay. Who pays whom?
**Barnaby Bunch**: That's the funny part. In my grocery, whoever buys the banana pays for the banana. Not here.
**Barnaby Bunch**: The patient gets the care. The doctor chooses the care. And the insurer, up in that palace on the hill, pays for it.
**Gus**: Three different people for one checkup?
**Barnaby Bunch**: Every time. Patients pay the palace a little each month, and the palace pipes the money down to everyone else.
**Gus**: So we follow the patient down the path, then follow the money up the hill. Click the map, stop by stop.

### The Corner Clinic (Pricing)

*Host: Quill*

*What this place teaches:*

**Quill**: First stop on the Patient Path! The family doctor. Sniffles in, prescriptions out.
**Quill**: Here's the odd bit. The patient sits in my chair, but the insurer pays the bill. Usually a fee for every visit.
**Gus**: So more visits means more money for the clinic?
**Quill**: Exactly. Which is why some insurers want to pay us to keep people well instead.

*After the case is solved, clicking the host:*

**Quill**: Nurse calls for sniffles, visits for the rest. My feelings chart is framed.

**Case brief (Quillside Clinics):** Your client is Quillside Clinics, a group of family doctors' clinics. Its biggest insurer, Bluepeak, pays $100 per visit today. Bluepeak has offered instead to pay a flat $380 per patient per year, whether the patient visits or not. Quillside must answer within 3 months. The head doctor has asked whether to take the deal.

*Case type: Pricing*

#### The prompt

**Quill**: Bluepeak wants to pay us $380 a year per patient, even if they never come in! Free money? Or a trap?
**Wren**: How often do patients come in now?
**Quill**: Lots. Mostly sniffles. I've drawn a chart of my feelings about it.

#### Objective

*Goal*

- ✓ decide whether to take Bluepeak's flat fee instead of pay per visit
- find how to get Bluepeak to pay more for every single visit we see
  - **Gus**: Bluepeak made its offer. The question is yes or no to the flat fee.
- decide whether to stop taking Bluepeak's patients altogether
  - **Quill**: But I like them! They bring me drawings!
  - **Gus**: Nobody asked about leaving. Stay on the deal.

*Metric*

- ✓ profit from Bluepeak's patients, with care as good or better
- revenue from Bluepeak's patients, as high as it can go each year
  - **Gus**: Revenue is half of it. Fewer visits also cost less.
- the number of patient visits each doctor can fit into a day
  - **Gus**: Under a flat fee, more visits isn't the goal. Profit is.

*Timeframe*

- ✓ an answer within 3 months
- an answer by next week
  - **Gus**: She has 3 months. Use them.
- an answer within the next year or two
  - **Quill**: Bluepeak won't wait that long!
  - **Gus**: Listen for the deadline.

**Wren**: So you want to know whether to take Bluepeak's flat fee instead of pay per visit, judged on profit with care as good or better, and you need an answer within 3 months.
**Quill**: Yes. Updating my feelings chart.

#### Question Lanterns

- ✓ How often do Bluepeak patients visit?
  - **Quill**: Four times a year on average. One of those is usually a sniffle a phone call could fix.
- ✓ What does a visit cost us to run?
  - **Quill**: About $70. Doctor time, a nurse, the room, the paper gowns.
- ✓ What about our sickest patients?
  - **Quill**: A few come in every month. If they get sicker, a flat fee doesn't grow with them.
- How many doctors work here?
  - **Gus**: Headcount won't tell you whether the deal pays.
- Do other clinics like Bluepeak?
  - **Quill**: Dr. Moss says they send nice cards.
  - **Gus**: Gossip. The numbers decide this.
- Should we just take it?
  - **Quill**: You tell me!
  - **Gus**: Ask what you need to find out, not for a yes.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What do we earn today? (visits per patient, the visit price, cost per visit)
- ✓ What would we earn on the flat fee? (the yearly fee, visits we'd still need)
- ✓ Can we keep patients well with fewer visits? (nurse calls, check-ups, prevention)
- ✓ What could go wrong? (very sick patients, flu season, care getting worse)
- Should we open more clinics? (new towns, more doctors)
  - **Gus**: Growth is another day. Today it's one deal with Bluepeak.
- How do we get Bluepeak to raise the visit price? (negotiate)
  - **Gus**: They offered a flat fee or the old way. Compare those two.
- Which new medical machines should we buy? (equipment)
  - **Quill**: A shiny X-ray?
  - **Gus**: Not what Bluepeak's deal is about.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What do we earn today?
- ~ What would we earn on the flat fee?
  - **Gus**: You'll need today's number to compare it with. Start there.
- What could go wrong?
  - **Gus**: Risks come once you know whether the deal pays.

*What's your hypothesis?*

- ✓ The flat fee pays more if easy visits become cheaper care
- The flat fee is less than four visits, so it can only pay less
  - **Gus**: Only if visits stay the same. Fewer visits mean lower costs too.
- Take it: money for patients who never visit is free money
  - **Gus**: Not for the very sick ones. The fee doesn't grow when they need more.

#### Drive the case

*Data card:* Today a patient visits 4 times a year at $100 a visit, and each visit costs $70 to run. A nurse phone call costs $10, and could replace one visit in four.

*So what?*

- ✓ Today a patient makes $120 profit a year. With calls on the flat fee, about $160. It pays if we change how we work.
- Four visits bring in $400 and the flat fee is $380, so the deal loses $20 on every single patient. Say no.
  - **Gus**: That's revenue. Fewer visits also cost less. Compare profit.
- With a flat fee, every visit is a cost. Replace all the visits with phone calls and keep almost the whole $380.
  - **Gus**: Skip needed care and people get sicker, then land in the hospital. Cut the easy visits only.

*Math: On the flat fee of $380, a patient makes 3 visits at $70 each, plus one $10 nurse call. What's the profit per patient?*

- $120
- ✓ $160
- $170

#### Close

*Your recommendation*

- ✓ Take the flat fee. A patient makes $120 profit today; with nurse calls replacing one visit in four, about $160. Patients get care sooner, too. The risk is very sick patients costing more, so ask Bluepeak to cover costs above a limit, and start at one clinic.
- Turn it down. Four visits bring in $400 a year and the flat fee is only $380, so Quillside would lose $20 on every patient. The risk is upsetting Bluepeak, our biggest insurer, so offer to talk about a flat fee again next year, once we know more.
  - **Gus**: That compares revenue, not profit. Fewer visits also cost less.
- Take the flat fee and cut visits to one a year, so a patient costs $70 and earns about $310 profit. Phone calls cover the rest. The risk is unhappy patients, so add a phone line for anything urgent and a yearly check-up reminder.
  - **Gus**: Cutting needed care makes people sicker, and a sick patient costs far more. Cut the easy visits only.

**Quill**: Fewer sniffle visits, more phone calls, and more money.
**Wren**: And patients who stay well.
**Quill**: My feelings chart is all smiley faces now.

#### The Partner's debrief

**Quill**: What if flu season hits and everybody comes in at once?
**Wren**: That's why we ask Bluepeak to cover costs above a limit.

#### Hints

1. Quill is comparing $380 with four visits.
2. Compare profit, not revenue. What does a visit cost to run?
3. On a flat fee, a visit nobody needed is money saved.

### Plumtree General (Operations and cost)

*Host: Plum*

*What this place teaches:*

**Plum**: Welcome to the hospital! Two hundred beds, and every one of them is expensive.
**Plum**: The building, the machines and the nurses cost the same whether a bed is empty or full. Those are fixed costs.
**Plum**: And insurers often pay one flat amount per stay. So we need beds full, and patients moving through them.
**Gus**: Full beds, moving fast. Got it.

*After the case is solved, clicking the host:*

**Plum**: Same beds, more patients. The car park is just a car park again.

**Case brief (Plumtree General):** Your client is Plumtree General, a 200-bed hospital. Every bed is full and there is a waiting list, yet its profit has halved this year. Insurers pay it a flat amount for each patient's stay, however many days it lasts. The CEO wants profit back to last year's level by next year, and has asked why it fell.

*Case type: Operations and cost*

#### The prompt

**Plum**: Every bed is full! There's a queue in the car park! And somehow the money's gone! Is it hiding under the beds?
**Wren**: Full beds, and less money. Interesting.
**Plum**: Interesting is not the word. The word is 'help'.

#### Objective

*Goal*

- ✓ find why profit fell with every bed full, and how to fix it
- find how to get more patients to come to the hospital
  - **Gus**: There's already a waiting list. Patients aren't the problem.
- decide whether to build more beds for the waiting list
  - **Plum**: Ooh, a new wing!
  - **Gus**: A fix before a diagnosis. And beds cost a fortune.

*Metric*

- ✓ profit, back to last year's level
- how full the beds are each night
  - **Gus**: They're full already and profit still fell. Fullness isn't the goal.
- patient happiness scores
  - **Gus**: Important, but the CEO asked about profit.

*Timeframe*

- ✓ by next year
- by the end of this month
  - **Gus**: The CEO said next year. Don't rush the diagnosis.
- within the next ten years
  - **Plum**: Ten years? I'll be a patient by then!
  - **Gus**: Next year.

**Wren**: So every bed is full but profit halved, and you want to know why, and how to get it back to last year's level by next year.
**Plum**: Yes. And whether the money is under the beds.
**Wren**: It isn't.

#### Question Lanterns

- ✓ Did revenue or costs change?
  - **Plum**: Revenue's down. We treated fewer patients than last year. Costs barely moved.
- ✓ How long do patients stay?
  - **Plum**: Longer than before. Lots are well enough to go, but they wait days for a care-home place.
- ✓ How do insurers pay us?
  - **Plum**: A flat amount per stay. Day two or day six, same money.
- How many nurses do we have?
  - **Gus**: Staffing matters, but it isn't what changed.
- What's the hospital food like?
  - **Plum**: Beige.
  - **Gus**: Not why profit fell.
- Should we build a new wing?
  - **Gus**: That's a fix. We haven't found the problem yet.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is it revenue or costs? (patients treated, payment per stay vs staff, buildings)
- ✓ Why are fewer patients getting through? (length of stay, discharge delays)
- ✓ What does each extra day cost us? (cost per bed-day vs the flat payment)
- ✓ Is it the market or just us? (are other hospitals' stays longer too?)
- Should we build more beds? (a new wing)
  - **Gus**: Beds cost the same whether they're used or not. Fix the flow first.
- How do we cut nurse pay? (wages, hours)
  - **Gus**: Costs barely moved. And tired nurses don't make anyone leave faster.
- Should we advertise the hospital? (billboards)
  - **Plum**: With my face on it?
  - **Gus**: There's a waiting list. Ads won't help.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Is it revenue or costs?
- ~ Why are fewer patients getting through?
  - **Gus**: Good hunch. But first check which side of the equation moved.
- What does each extra day cost us?
  - **Gus**: You don't know extra days are the problem yet.

*What's your hypothesis?*

- ✓ Stays got longer, so fewer patients get through each bed
- Insurers cut what they pay the hospital for each stay this year
  - **Gus**: Nothing says the payment changed. Plum said fewer patients.
- Staff costs rose, so the hospital should cut staff
  - **Gus**: Plum said costs barely moved. Revenue fell.

#### Drive the case

*Data card:* The average stay rose from 4 days to 5. One patient in five is well enough to leave but waits for a care-home place. Insurers pay $10,000 a stay; a bed-day costs $1,500.

*So what?*

- ✓ Each extra day costs $1,500 and earns nothing, and it blocks a bed a new patient needs. Fix the waiting.
- Stays got longer, so the fix is to ask the insurers to pay per day instead of per stay from now on.
  - **Gus**: Insurers set the payment. Plum can fix the stays faster than the contract.
- One patient in five is waiting, so add more beds to clear the waiting list and stop turning people away.
  - **Gus**: New beds cost the same full or empty. Free up the ones you have.

*Math: An insurer pays $10,000 for a stay, and a bed-day costs $1,500. What's the profit on a 5-day stay?*

- ✓ $2,500
- $4,000
- $8,500

#### Close

*Your recommendation*

- ✓ Profit halved because stays grew from 4 days to 5, and insurers pay the same per stay. Get well patients out faster with a care-home team and weekend discharges, which frees beds for the waiting list. The risk is sending people home too soon, so track who comes back.
- Profit halved because the hospital is too small for its waiting list. Build a new wing so more patients can be treated and the queue clears. The risk is the cost of building, so borrow over 20 years to spread the payments out, and open it ward by ward as it fills.
  - **Gus**: The beds are full of patients who could leave. A new wing would fill up the same way, at a huge fixed cost.
- Profit halved because staff costs are too high for a hospital this full. Cut nurse hours by 10% across every ward to bring costs back down. The risk is tired nurses, so hire cheaper temporary staff for busy weekends and holidays.
  - **Gus**: Costs barely moved. Revenue fell because fewer patients got through.

**Plum**: A care-home team! Weekend discharges! The car park queue is moving!
**Gus**: Same beds, more patients.
**Plum**: I'm going to hug a bed.

#### The Partner's debrief

**Plum**: What if the care homes are full too?
**Wren**: Then we partner with one, or send nurses to patients' homes. Any bed is cheaper than ours.

#### Hints

1. The beds are full, but the money isn't.
2. Insurers pay per stay. What happens when a stay gets longer?
3. Who is in the beds, and do they still need to be?

### The Border Docks (Market entry)

*Host: Dr. Helga Sprocket*

*What this place teaches:*

**Dr. Helga Sprocket**: The docks! Sprocket Surgical makes surgical robots. We sell them to hospitals, never to patients.
**Dr. Helga Sprocket**: The surgeon chooses the robot. The hospital's money committee pays for it. The insurer pays the hospital for each operation.
**Gus**: Three people to convince for one robot.
**Dr. Helga Sprocket**: And then the hospital buys fresh instruments from us for every operation. That is where the steady money is.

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

### The Premium Palace (Investment (break-even))

*Host: Duke Mergeworth*

*What this place teaches:*

**Duke Mergeworth**: The top of the hill! The Premium Palace. Everyone pays me a little every month. That's a premium.
**Duke Mergeworth**: When someone gets sick, I pay the doctor and the hospital. Those are claims.
**Gus**: So you make money when premiums are bigger than claims.
**Duke Mergeworth**: Precisely. Healthy members are my favorite members.

*After the case is solved, clicking the host:*

**Duke Mergeworth**: The senior members are walking around the block. I'm walking around the vault.

**Case brief (Bluepeak Health):** Your client is Bluepeak Health, an insurer. A startup offers a coaching program that helps members at risk of diabetes eat better and walk more, for $500 per member. The CEO, Duke Mergeworth, wants to know within 6 months whether Bluepeak should pay for it: does it save more than it costs?

*Case type: Investment (break-even)*

#### The prompt

**Duke Mergeworth**: A startup wants $500 a member to teach people to eat salad and walk around the block. Salad! For money!
**Wren**: And if they don't eat the salad?
**Duke Mergeworth**: Some get diabetes. Then I pay their doctors' bills. Forever. Or until they switch insurers.

#### Objective

*Goal*

- ✓ decide whether Bluepeak should pay for the coaching program
- find how Bluepeak can sign up more new members this year
  - **Gus**: Growth is another question. Duke asked about one program.
- decide whether Bluepeak should build its own coaching app
  - **Duke Mergeworth**: I can't even work my phone.
  - **Gus**: Build or buy comes after we know it pays at all.

*Metric*

- ✓ whether the savings beat the $500 per member
- how many at-risk members sign up for the program
  - **Gus**: Every sign-up costs money. Does it save more than it costs?
- how happy members feel about Bluepeak's service
  - **Duke Mergeworth**: Happy is lovely. Cheap is lovelier.
  - **Gus**: He asked whether it pays for itself.

*Timeframe*

- ✓ a decision within 6 months
- a decision by Friday
  - **Gus**: He said 6 months. Take the time to get it right.
- savings over the next 20 years
  - **Gus**: That's a guess at how long savings last. He needs a decision within 6 months.

**Wren**: So you want to decide within 6 months whether to pay $500 a member for the coaching, and the test is whether the savings beat the cost.
**Duke Mergeworth**: Precisely. And whether salad is a scam.

#### Question Lanterns

- ✓ What does a member with diabetes cost us?
  - **Duke Mergeworth**: About $5,000 more a year. Doctor visits, medicine, supplies. Every year.
- ✓ Does the program actually work?
  - **Duke Mergeworth**: Out of 100 at-risk members, about 10 would get diabetes in the next few years. It stops about half of those.
- ✓ How long do members stay with Bluepeak?
  - **Duke Mergeworth**: Job-plan members switch when they switch jobs, every couple of years. Senior-plan members stay for ages.
- How does diabetes work?
  - **Gus**: Important, but the question is whether the program pays.
- Who pays for the salad?
  - **Duke Mergeworth**: The members. I'm not made of lettuce.
  - **Gus**: Not our cost, then.
- Is the startup's office nice?
  - **Duke Mergeworth**: Beanbags. Everywhere.
  - **Gus**: That won't tell you what it saves.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What does the program cost? (price per member, who joins, who finishes)
- ✓ What does it save? (cases prevented, cost of each case per year)
- ✓ Who's still a member when the savings arrive? (job plans vs the senior plan)
- ✓ How should we buy it? (which members first, paying only for results)
- Should we charge at-risk members more? (premiums)
  - **Gus**: That's pricing, and often not allowed. The question is the program.
- How big is the coaching app market? (startups, growth)
  - **Gus**: We're buying the program, not selling it.
- How do we pay hospitals less? (contracts)
  - **Duke Mergeworth**: Always a good idea.
  - **Gus**: Another day. Stay on this program.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What does it save?
- ~ Who's still a member when the savings arrive?
  - **Gus**: Crucial, but first find out how big the savings are.
- How should we buy it?
  - **Gus**: Whether comes before how.

*What's your hypothesis?*

- ✓ It pays back, but only for members who stay long enough
- Prevention always saves money, so pay for every member
  - **Gus**: Only if the savings arrive before the member leaves.
- $500 is a lot for salad advice, so it can't pay back
  - **Gus**: One case of diabetes costs $5,000 a year. Do the math first.

#### Drive the case

*Data card:* Coaching 100 members costs $50,000 and prevents 5 cases of diabetes, each costing Bluepeak $5,000 a year. Job-plan members stay about 2 years. Senior-plan members stay about 8.

*So what?*

- ✓ It pays back in about 2 years. Job-plan members leave around then, so start with senior members, who stay 8.
- It saves $25,000 a year per 100 members, so offer it to every at-risk member right away, whatever their plan.
  - **Gus**: Job-plan members leave at about 2 years, just as it breaks even. The next insurer gets the savings.
- Only 5 in 100 members avoid diabetes, so 95 of every 100 coached are wasted money. Don't pay for it at all.
  - **Gus**: Those 5 save enough to pay for all 100. Count the savings, not the people.

*Math: Coaching 100 members costs $50,000. It prevents 5 cases of diabetes, each costing $5,000 a year. How many years until it pays back?*

- 1 year
- ✓ 2 years
- 10 years

#### Close

*Your recommendation*

- ✓ Pay for it, starting with the senior plan. Coaching 100 members costs $50,000 and saves $25,000 a year, so it pays back in 2 years, and senior members stay about 8. The risk is weaker results than promised, so pay the startup partly on results.
- Pay for it for every at-risk member. It saves $25,000 a year per 100 members and pays back in 2 years, and healthier members are happier. The risk is the cost up front, so spread the sign-ups over the whole year and start with the members who ask first.
  - **Gus**: Job-plan members leave at about 2 years. Bluepeak would pay and a rival would save.
- Don't pay for it. Only 5 in 100 members avoid diabetes, so 95 are coached for nothing at $500 each. The risk is looking stingy, so send every at-risk member a free leaflet about healthy eating and walking instead.
  - **Gus**: Those 5 save more than the whole group costs, for members who stay.

**Duke Mergeworth**: Salad, for money. For the members who stay.
**Wren**: And paid on results.
**Duke Mergeworth**: My favorite kind of salad.

#### The Partner's debrief

**Duke Mergeworth**: And if a rival insurer copies us?
**Wren**: Good. Then members who switch to Bluepeak arrive healthier.

#### Hints

1. Duke thinks it's money for salad.
2. The cost is easy. What does one case of diabetes cost each year?
3. Who is still a Bluepeak member when the savings arrive?

*Every case solved:*

**Barnaby Bunch**: Every stop on the path is unstuck! Okafor's here for Grand Rounds.
**Gus**: Click Barnaby when you're ready to pitch the whole bay.

### Finale: Grand Rounds

*(narration)*: Okafor arrives at the front desk with a clipboard and a very serious stethoscope.
**Okafor**: Four stops. Four pitches. One sentence each. Then tell me how this bay works.

**Okafor**: The clinic. What's Quillside's move?

*Pitch 1 of 4 (The Corner Clinic)*

- ✓ Take the flat fee and swap easy visits for nurse calls: more profit, healthier patients.
- Turn down the flat fee, since it's $20 less than four visits bring in.
  - **Okafor**: Less revenue, perhaps.
  - **Gus**: Less cost too. Profit goes up.
- Take the flat fee and cut every patient down to one visit a year.
  - **Okafor**: And when they get sicker?
  - **Gus**: Cut the easy visits, not the needed ones.

**Okafor**: The hospital. Full beds and half the profit. Why fund Plumtree?

*Pitch 2 of 4 (Plumtree General)*

- ✓ Stays grew a day. Get well patients home faster and the same beds earn again.
- Build a new wing so the waiting list finally clears.
  - **Okafor**: Same jam, bigger building.
- Cut nurse hours to bring costs back down.
  - **Okafor**: Costs didn't move.
  - **Gus**: Stays did.

**Okafor**: The docks. Should Sprocket Surgical sail to America?

*Pitch 3 of 4 (The Border Docks)*

- ✓ Yes, but not head-on: hospitals with no robot yet, with FDA clearance filed first.
- Yes, head-on, with big discounts to win the incumbent's hospitals.
  - **Okafor**: Hospitals keep a robot 7 to 10 years.
  - **Gus**: A discount won't beat a contract.
- No. The incumbent holds 80%, so Sprocket should stay in Europe.
  - **Okafor**: And the hospitals with no robot?
  - **Gus**: New hospitals and surgery centers are still open.

**Okafor**: The palace. Should Bluepeak pay for salad coaching?

*Pitch 4 of 4 (The Premium Palace)*

- ✓ Yes, for senior members first: it pays back in 2 years, and they stay 8.
- Yes, for every at-risk member, starting right away.
  - **Okafor**: Job-plan members leave at 2 years.
  - **Gus**: A rival insurer would get the savings.
- No. Only 5 in 100 members avoid diabetes.
  - **Okafor**: Those 5 pay for all 100.

*Last question. What ties the whole bay together?*

- ✓ The patient, the doctor and the insurer are different people, so a plan only works if it works for all three.
- The patient is the customer, so win over patients and the money will follow along the path.
  - **Okafor**: Patients rarely see the bill.
  - **Barnaby Bunch**: The doctor chooses! The palace pays!
- More care means more money, so fill every bed and run every test on every patient.
  - **Okafor**: Until the payer stops paying.
  - **Gus**: That's exactly what insurers are trying to change.

**Okafor**: Clinic, hospital, robots, insurer. Each one priced, fixed and paid for. I'm investing.
*(narration)*: Lanterns light up along the path, from the front desk all the way up to the palace.
**Barnaby Bunch**: Bandage Bay is open! Lollipops for everyone. Sugar-free. The palace insists.

## 8. Sprocket Valley: the Manufacturing world

*The Belt: materials in, money out*

### The Shipping Dock (the world's HQ)

**Dr. Helga Sprocket**: Wren! Gus! Welcome to Sprocket Valley. I'm Helga, boss of the Belt.
**Dr. Helga Sprocket**: See that conveyor winding across the valley? Stuff goes in at one end and products come out here, at the Dock.
**Gus**: And where does the money come in?
**Dr. Helga Sprocket**: Only here, at the very end, when a product ships and someone pays for it.
**Dr. Helga Sprocket**: Every stop before that costs money: materials, machines, people, shelves. A factory wins by turning cost into products, with nothing wasted, idle or waiting.
**Dr. Helga Sprocket**: Friday is Ship Day. The Duke buys the whole valley's output, if every station is running. Right now, none of them are.
**Gus**: Then we follow the Belt from the start. Click each station on the map, in order.

### The Hopper (M&A)

*Host: Barnaby Bunch*

*What this place teaches:*

**Barnaby Bunch**: First stop, the Hopper! Raw materials go in here. Steel, rubber, the odd log.
**Barnaby Bunch**: Materials are often a factory's biggest cost. You pay for every bit, whether it ends up in a bike or not.
**Gus**: And if the Hopper runs empty?
**Barnaby Bunch**: The whole Belt stops. Workers still get paid, machines still cost rent, and nothing comes out the end.

*After the case is solved, clicking the host:*

**Barnaby Bunch**: Two tube suppliers, zero pets. The line hasn't stopped once.

**Case brief (Spokesmith):** Your client is Spokesmith, a bicycle maker. Its steel tube supplier, Tubeco, is for sale for $60M. Last year Tubeco ran short and Spokesmith's line stood still for 3 weeks. The CEO has asked whether Spokesmith should buy Tubeco. The board wants any deal to pay back within 8 years.

*Case type: M&A*

#### The prompt

**Barnaby Bunch**: Three weeks! Three weeks with no tubes! The whole line just sat there, eating money and looking sad.
**Wren**: So now you want to buy the tube company?
**Barnaby Bunch**: For $60M! Then the tubes can never leave me. Like a very expensive pet.

#### Objective

*Goal*

- ✓ decide whether to buy Tubeco to protect the tube supply
- find the cheapest steel tubes Spokesmith can buy anywhere
  - **Gus**: Price wasn't the problem. Running out was.
- find how Spokesmith can sell more bicycles next year
  - **Barnaby Bunch**: We can't even make the ones we sell!
  - **Gus**: He asked about buying Tubeco.

*Metric*

- ✓ whether the deal pays for itself
- how many tubes Spokesmith gets each year
  - **Gus**: Tubes matter, but the board wants to know if $60M comes back.
- Spokesmith's share of the bicycle market
  - **Gus**: Share doesn't tell you if a supplier is worth buying.

*Constraint*

- ✓ the deal must pay back within 8 years
- the deal must cost less than $30M
  - **Gus**: Tubeco costs $60M. Don't shrink the price tag.
- Spokesmith must own every supplier it uses
  - **Gus**: Nobody said that. The board set a payback rule.

**Wren**: So you want to know whether to buy Tubeco for $60M to protect your tube supply, and the deal has to pay back within 8 years.
**Barnaby Bunch**: And whether I can name it. The supplier. Not the deal.

#### Question Lanterns

- ✓ Who else buys Tubeco's tubes?
  - **Barnaby Bunch**: Lots of folks! We only buy 20% of what they make. The rest goes to lawnmower and wheelchair makers.
- ✓ What does Tubeco earn?
  - **Barnaby Bunch**: About $5M profit a year. Steady as a bike on a kickstand.
- ✓ What did the 3-week stop cost us?
  - **Barnaby Bunch**: About $3M. Workers still got paid, the machines still cost rent, and no bikes came out.
- How are steel tubes made?
  - **Gus**: Rolled and welded. Doesn't tell you if the deal pays.
- What color bikes sell best?
  - **Barnaby Bunch**: Red! Obviously.
  - **Gus**: And nothing to do with Tubeco.
- Is $60M a good price?
  - **Barnaby Bunch**: Is it?!
  - **Gus**: That's what the case is for. Ask for facts.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What problem are we solving? (how often tubes run short, what a stop costs)
- ✓ Does the deal pay back? (Tubeco's profit, the price, stops avoided)
- ✓ Can we keep Tubeco's other customers? (most of its sales go to others)
- ✓ Is there a cheaper way to protect supply? (second supplier, contract, spare stock)
- How do we make better bikes? (design, gears)
  - **Gus**: Lovely bikes. The question is the supplier.
- Should we also buy a chain of bike shops? (selling direct)
  - **Gus**: A different deal at the other end of the Belt.
- How is steel priced around the world? (ore, mills)
  - **Gus**: Interesting, but it doesn't decide this deal.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What problem are we solving?
- ~ Does the deal pay back?
  - **Gus**: That's the test, but first know what the deal is meant to fix.
- Is there a cheaper way to protect supply?
  - **Gus**: Alternatives come once you know the problem and the deal.

*What's your hypothesis?*

- ✓ A cheaper backup fixes the stops better than buying
- Buy it: owning your supplier always makes your parts cheaper
  - **Gus**: Only by the supplier's profit. And you pay $60M for that.
- Don't buy: customers should never own their suppliers
  - **Gus**: Sometimes it works. Run the numbers before ruling it out.

#### Drive the case

*Data card:* Tubeco earns $5M a year. A 3-week stop cost Spokesmith $3M, and stops come about once every 3 years. A second tube supplier would cost $0.5M a year more.

*So what?*

- ✓ Buying pays back too slowly for the board. A second supplier fixes stops for far less.
- Tubeco makes $5M a year, so the $60M comes back in about 8 years. Just inside the target.
  - **Gus**: $60M over $5M a year is 12 years, not 8.
- A stop costs $3M, so the deal pays back fast from the stops it avoids alone.
  - **Gus**: One stop every 3 years is about $1M a year. Small next to $60M.

*Math: Tubeco earns $5M a year, and owning it would also avoid one $3M stop every 3 years. How long until the $60M is paid back?*

- About 7.5 years
- ✓ About 10 years
- About 12 years

#### Close

*Your recommendation*

- ✓ Don't buy Tubeco. Its $5M profit plus about $1M a year of avoided stops pays back $60M in about 10 years, past the 8-year limit. Add a second supplier for $0.5M a year instead. The risk is a rival buying Tubeco, so sign a 3-year contract now.
- Buy Tubeco. It earns $5M a year and each stop costs $3M, so the $60M pays back in about 7.5 years, inside the 8-year limit. The risk is Tubeco's other customers leaving, so promise them steady prices and first pick of tubes for 3 years.
  - **Gus**: $3M a stop, but only one stop every 3 years. That's $1M a year, so 10 years.
- Don't buy Tubeco, and don't add a supplier either. Stops only come about once every 3 years, so the cheapest plan is to wait the next one out. The risk is another stop, so keep a few extra tubes in the warehouse.
  - **Gus**: A stopped line still pays its workers and rent. $0.5M a year of backup beats a $3M stop.

**Barnaby Bunch**: No pet supplier.
**Wren**: Two suppliers. If one runs dry, the line keeps rolling.
**Barnaby Bunch**: Like a spare tire. For tubes.

#### The Partner's debrief

**Barnaby Bunch**: What if the second supplier's tubes are worse?
**Wren**: Start them on a small share, and test their tubes before the big orders.

#### Hints

1. Barnaby wants to buy his way out of a bad three weeks.
2. What does the deal fix, and does it pay back in 8 years?
3. How often do stops happen, and what's a backup supplier worth?

### The Foundry (Operations and cost)

*Host: Fizz*

*What this place teaches:*

**Fizz**: Second stop, the Foundry! Metal goes in hot and comes out as parts.
**Fizz**: Here's the trick. Every part in the scrap bin was already paid for: metal, machine time, labor. All of it, clang.
**Gus**: So making fewer bad parts is as good as making more good ones.
**Fizz**: Better. You don't need a single new customer.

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

### The Machine Hall (Pricing)

*Host: Okafor*

*What this place teaches:*

**Okafor**: Third stop, the Machine Hall. These machines cost the same every year, busy or idle. Those are fixed costs.
**Okafor**: The tin and springs in each robot cost more with every robot we make. Those are variable costs.
**Okafor**: Make more robots on the same machines, and each one carries less of the machine cost. That's why idle machines hurt.
**Gus**: So a factory wants its machines busy.
**Okafor**: Busy making things that sell. Ask the Warehouse about that.

*After the case is solved, clicking the host:*

**Okafor**: Gigglemart's robots come in a green box. Our usual stores never noticed.

**Case brief (Clatterbox Toys):** Your client is Clatterbox Toys, which makes wind-up tin robots. Its plant could make 1M robots a year but makes only 500,000. A big store, Gigglemart, wants 100,000 robots at $8 each, below the usual $12 price. The owner must answer Gigglemart this week, and has asked whether to take the order.

*Case type: Pricing*

#### The prompt

**Okafor**: Gigglemart wants a hundred thousand robots at eight dollars. Each robot costs us ten dollars to make!
**Okafor**: I'm not paying two dollars a robot to give them away.
**Wren**: Where does the ten dollars come from?
**Okafor**: The accountant. He's very confident. He also wears two watches.

#### Objective

*Goal*

- ✓ decide whether to take Gigglemart's order
- find how to raise the usual $12 price for every store
  - **Gus**: One order on the table. Stay on Gigglemart.
- decide whether to build a second plant for more robots
  - **Okafor**: We're using half of this one!
  - **Gus**: Exactly. No new plant.

*Metric*

- ✓ the extra profit the order adds to the whole plant
- profit per robot on the order, using the accountant's cost
  - **Gus**: That cost includes machines you pay for anyway. Look at the whole plant.
- the number of robots the plant makes in a year
  - **Gus**: Busy machines are nice. Profit is the point.

*Timeframe*

- ✓ by the end of this week
- before the holiday season
  - **Okafor**: Gigglemart wants an answer this week!
  - **Gus**: Listen for the deadline.
- within the next 12 months
  - **Gus**: The order is on the table now. He said this week.

**Wren**: So you need to decide this week whether Gigglemart's order of 100,000 robots at $8 adds profit to the whole plant.
**Okafor**: And whether the accountant may keep both watches.

#### Question Lanterns

- ✓ What's in the $10 cost?
  - **Okafor**: Six dollars of tin, springs and labor for each robot. Four dollars is its share of the machines and the building.
- ✓ What do the machines cost?
  - **Okafor**: $2M a year. Rent, loans, upkeep. Running or not.
- ✓ Would our usual stores notice?
  - **Okafor**: If they see our robots cheaper at Gigglemart, they'll want $8 too.
- How does a wind-up robot work?
  - **Okafor**: Spring goes in, robot goes clank.
  - **Gus**: Charming. Doesn't price the order.
- Do kids still like tin robots?
  - **Gus**: Gigglemart wants 100,000. Someone likes them.
- Should I just say yes?
  - **Okafor**: Should you?!
  - **Gus**: Ask for facts, not for the answer.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Does the order pay for itself? (tin, springs and labor per robot vs $8)
- ✓ Do we have room on the line? (spare machines, overtime, the busy season)
- ✓ Will it hurt our usual sales? (stores asking for $8, robots side by side)
- ✓ What else can the deal include? (a special model, its own box, a longer order)
- How do we cut the $10 cost per robot? (cheaper tin)
  - **Gus**: A cost project. Today it's yes or no on one order.
- Should we make robot dogs too? (new products)
  - **Okafor**: Ooh.
  - **Gus**: Later. One order first.
- Who runs Gigglemart? (their bosses, their stores)
  - **Gus**: Nice to know. It doesn't tell you if the order pays.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Does the order pay for itself?
- ~ Do we have room on the line?
  - **Gus**: Important, but first see if the order makes money at all.
- What else could the deal include?
  - **Gus**: Terms come last, once you know the order is worth it.

*What's your hypothesis?*

- ✓ Machines cost the same anyway, so $8 beats the extra cost
- $8 is below the $10 cost, so every robot in the order loses $2
  - **Gus**: Part of that $10 is machines you pay for whether you make the robots or not.
- Say yes to any order at all that keeps the machines busy
  - **Gus**: Busy at a loss is still a loss. Check the extra cost first.

#### Drive the case

*Data card:* Each robot needs $6 of tin, springs and labor. The machines cost $2M a year, spread over 500,000 robots: $4 each. The plant could make 1M robots a year.

*So what?*

- ✓ An extra robot costs $6, so $8 earns $2 each, and there's room for all of them.
- Spread over 600,000 robots, a robot still costs $9.33. That's still a loss at $8.
  - **Gus**: The $2M doesn't grow with the order. Judge it by the extra cost, $6.
- The plant is half idle, so any price above zero is better than nothing.
  - **Gus**: Any price above $6, not above zero. Below $6, each robot loses money.

*Math: Each extra robot costs $6 to make and Gigglemart pays $8. How much profit do 100,000 robots add?*

- ✓ $200K
- -$200K
- $800K

#### Close

*Your recommendation*

- ✓ Take the order. Each robot costs $6 more to make and sells for $8, so 100,000 robots add $200K on half-idle machines. Make it a Gigglemart-only model in its own box, so usual stores keep paying $12. The risk is others asking for $8, so keep it to one season.
- Turn it down. Each robot costs $10 to make, so selling 100,000 at $8 loses $2 each, or $200K in total. Counter at $11, just under the usual $12 price, and walk away if Gigglemart says no. The risk is losing a big store, so offer faster delivery.
  - **Gus**: $4 of that $10 is machines you pay for anyway. The order adds $200K, it doesn't lose it.
- Take the order and offer the same $8 price to every store. The plant is half idle, so more robots spread the $2M of machine costs and lower the cost of each one. The risk is a thinner margin per robot, so make it up with bigger orders.
  - **Gus**: Then the usual stores stop paying $12. That's $4 lost on every robot you already sell.

**Okafor**: So the two-watch accountant was...
**Wren**: Right about the average robot. Wrong about the extra one.
**Okafor**: He may keep one watch.

#### The Partner's debrief

**Okafor**: What if Gigglemart orders again next year?
**Wren**: Fine, while the machines have room. If they fill up, the price has to cover the machines too.

#### Hints

1. Okafor is about to say no because of one number.
2. Which costs grow with the order, and which are paid anyway?
3. The machines cost $2M a year, busy or idle.

### The Warehouse (Profitability)

*Host: Quill*

*What this place teaches:*

**Quill**: Fourth stop, the Warehouse. Finished umbrellas wait here until someone buys them.
**Quill**: Waiting isn't free. Stock takes up space, needs insurance and goes out of style.
**Quill**: And every umbrella on a shelf is cash we spent and haven't gotten back.
**Gus**: So the machines should run as fast as things sell, not faster.

*After the case is solved, clicking the host:*

**Quill**: Half the shelves are empty now. I've never been so happy to see nothing.

**Case brief (Brollyworks):** Your client is Brollyworks, an umbrella maker. Its profit fell from $12M to $4M in two years, even though sales held steady. Last year the plant won a prize for keeping its machines 95% busy. The CEO wants profit back to $12M within 18 months, and has asked what went wrong.

*Case type: Profitability*

#### The prompt

**Quill**: Our machines have never been busier! We won a trophy! It's shaped like an umbrella!
**Quill**: And somehow we're making less money.
**Wren**: Where do all the umbrellas go?
**Quill**: Into the warehouse. And the hallway. And, since Tuesday, my office.

#### Objective

*Goal*

- ✓ find why profit fell while sales held, and fix it
- find how to sell more umbrellas over the next year
  - **Gus**: Sales held steady. Selling more may not fix what broke.
- find how to keep the machines even busier than 95%
  - **Quill**: A hundred percent!?
  - **Gus**: Busy might be the problem.

*Metric*

- ✓ profit, back to $12M
- machines kept at least 95% busy
  - **Gus**: That won the trophy. It didn't earn the money.
- umbrellas made each year
  - **Quill**: We make loads!
  - **Gus**: Making isn't selling.

*Timeframe*

- ✓ within 18 months
- by the next rainy season
  - **Gus**: The CEO said 18 months, rain or shine.
- within 5 years
  - **Gus**: The CEO said 18 months.

**Wren**: So profit fell from $12M to $4M while sales held, and you want to know why, and how to get back to $12M within 18 months.
**Quill**: And how to get my office back.

#### Question Lanterns

- ✓ How much stock is in the warehouse?
  - **Quill**: $40M of umbrellas. Two years ago it was $8M. We rented a second warehouse.
- ✓ What happens to old umbrellas?
  - **Quill**: Last year's colors go out of style. We sell them at half price, or throw them out.
- ✓ How do you plan what to make?
  - **Quill**: Plan? We run the machines all day and hope it rains.
- Do umbrellas work in wind?
  - **Quill**: Briefly.
  - **Gus**: Doesn't explain the profit.
- What's the best umbrella color?
  - **Quill**: Yellow! Wait, that's last year's.
  - **Gus**: A clue, but ask for the facts behind it.
- How do rival umbrellas price?
  - **Gus**: Sales held. Prices aren't what moved.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is it revenue or costs? (sales, prices vs storage, markdowns, write-offs)
- ✓ Why is stock piling up? (making vs selling, planning, the busy-machines prize)
- ✓ What does all that stock cost? (warehouse rent, half-price sales, old styles)
- ✓ How do we make only what sells? (plan to orders, smaller batches, a new prize)
- How do we sell more umbrellas? (ads, new stores)
  - **Gus**: Sales didn't fall. Selling more doesn't explain the drop.
- Should we build a bigger warehouse? (more space)
  - **Gus**: That's paying more to store the problem.
- How do the machines work? (stitching, frames)
  - **Quill**: Beautifully!
  - **Gus**: They work too well, if anything.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Is it revenue or costs?
- ~ Why is stock piling up?
  - **Gus**: Probably it, but first prove the drop is on the cost side.
- How do we make only what sells?
  - **Gus**: That's a fix. Diagnose first.

*What's your hypothesis?*

- ✓ The plant makes more than it sells, and storing it eats the profit
- Prices fell, so each umbrella earns less than it did two years ago
  - **Gus**: Sales held. Look at what grew instead.
- The machines got slower, so each umbrella costs more to make
  - **Quill**: They're 95% busy!
  - **Gus**: Speed isn't the issue. Where the umbrellas go is.

#### Drive the case

*Data card:* Stock grew from $8M to $40M. Holding stock costs about 25% of its value a year: rent, insurance, half-price sales and umbrellas thrown out. Sales are flat at $100M.

*So what?*

- ✓ Stock grew five times while sales didn't move. Holding all that extra explains the drop.
- Stock is worth $40M, so sell it all at half price and bring in $20M. Problem solved.
  - **Gus**: A one-time fire sale. If the plant keeps overmaking, the pile comes back.
- Holding stock costs 25% of $40M, which is $10M. That's more than the whole drop.
  - **Gus**: The old $8M cost money two years ago too. Count only the growth.

*Math: Stock grew from $8M to $40M, and holding stock costs 25% of its value a year. How much more does it cost each year now?*

- $2M
- ✓ $8M
- $10M

#### Close

*Your recommendation*

- ✓ Profit fell because the plant makes more than it sells, and holding $32M of extra stock costs about $8M a year, the whole drop. Make to orders, sell off old stock steadily, and reward on-time orders, not busy machines. The risk is a rainy spell, so keep a small safety stock.
- Profit fell because prices are too low. Raise prices 10% on $100M of sales to add $10M a year, more than the whole drop, and keep the machines 95% busy so there's stock ready for the rise. The risk is buyers going elsewhere, so start with the bestsellers.
  - **Gus**: Prices didn't move. Stock did. And more stock is the problem.
- Profit fell because the plant ran out of room. Build one big warehouse so we stop renting a second one, and keep the machines 95% busy so every umbrella is ready when it rains. The risk is the cost of building, so borrow the money while rates are low.
  - **Gus**: A bigger warehouse stores the problem. Old styles still go out of fashion.

**Quill**: So the trophy...
**Wren**: Was for the wrong thing.
**Quill**: I'm turning it into an umbrella stand. We'll need fewer.

#### The Partner's debrief

**Quill**: What if a huge storm comes and we have nothing?
**Wren**: Keep a small safety stock of the bestsellers, and make more as the orders come in.

#### Hints

1. Quill's machines are busy. Where do the umbrellas go?
2. Revenue or costs? Only one of them moved.
3. What does it cost to keep an umbrella on a shelf for a year?

*Every case solved:*

**Dr. Helga Sprocket**: Every station's rolling! The Duke's trucks are backing up to the Dock. Ship Day is on.
**Gus**: Click Helga when you're ready to pitch the whole Belt.

### Finale: Ship Day

*(narration)*: Trucks line up at the Dock. The Belt hums. The Duke steps down from the first truck.
**Duke Mergeworth**: Four stations. Four pitches. One sentence each. Then I sign for the lot.

**Duke Mergeworth**: The Hopper. Is Spokesmith buying its tube supplier?

*Pitch 1 of 4 (The Hopper)*

- ✓ No. A second supplier for $0.5M a year keeps the line from stopping.
- Yes. Owning Tubeco for $60M means the tubes can never run out.
  - **Duke Mergeworth**: Ten years to pay back?
  - **Gus**: The board said 8. A backup supplier is far cheaper.
- No, and it just waits out the next stop. They only come every 3 years.
  - **Duke Mergeworth**: A stopped line still costs money.
  - **Gus**: $3M a stop. The backup is cheaper.

**Duke Mergeworth**: The Foundry. How does Fizzwick take out 10%?

*Pitch 2 of 4 (The Foundry)*

- ✓ Halve scrap and lift OEE from 60% to 70%, without touching locked materials.
- Reopen the materials contract, since materials are half the cost.
  - **Duke Mergeworth**: Locked, I hear.
  - **Fizz**: By contract! I keep telling people!
- Cut 40% of the labor and run the line with a smaller crew.
  - **Duke Mergeworth**: And the deliveries?
  - **Gus**: Late. That was off-limits.

**Duke Mergeworth**: The Machine Hall. Did Clatterbox really sell robots below cost?

*Pitch 3 of 4 (The Machine Hall)*

- ✓ Below average cost, above extra cost: $8 for robots that cost $6 more to make.
- No. It turned the order down, since each robot costs $10.
  - **Duke Mergeworth**: And left $200K on the table?
  - **Gus**: The machines cost the same either way.
- Yes, and now it sells at $8 to every store, to keep machines busy.
  - **Duke Mergeworth**: Then nobody pays $12.
  - **Okafor**: Not even my mother.

**Duke Mergeworth**: The Warehouse. Why should I trust Brollyworks again?

*Pitch 4 of 4 (The Warehouse)*

- ✓ It now makes what sells, saving the $8M a year that stock was costing.
- Its machines are 95% busy. Nobody makes umbrellas faster.
  - **Duke Mergeworth**: Into a full warehouse?
  - **Gus**: Busy making stock nobody ordered.
- It's building a bigger warehouse to hold all its umbrellas.
  - **Duke Mergeworth**: A bigger box for the same problem.

*Last question. What ties the whole Belt together?*

- ✓ Money only comes in at the end, so every station wins by turning cost into sold products with nothing wasted, idle or waiting.
- Keep every machine busy all the time, because busy machines always make every product cheaper.
  - **Duke Mergeworth**: And who buys them?
  - **Quill**: Not my office. My office is full.
- Cut the price at every station along the Belt, so the products are cheaper and sell faster.
  - **Duke Mergeworth**: Then who pays for the machines?
  - **Dr. Helga Sprocket**: Not the Belt. The Belt has no wallet.

**Duke Mergeworth**: Materials in, products out, nothing wasted on the way. Load the trucks.
*(narration)*: The whistle blows. The Belt rolls, and the first trucks pull away from the Dock.
**Dr. Helga Sprocket**: Sprocket Valley ships! Come back any time. The Belt never stands still for long.

## 9. Filmstrip Valley: the Media & Entertainment world

*One story, many paydays: set, screen, TV, toys*

### The Projector (the world's HQ)

**Reel**: Wren! Gus! Welcome to Filmstrip Valley. Tonight is Premiere Night, and the Duke is coming to fund the whole valley.
**Reel**: But my film is jammed at every frame. Nothing's moving!
**Gus**: What's the strip?
**Reel**: It's one movie's whole life. Here's the secret of this business: you make a story once, then sell it again and again.
**Reel**: First it's made on the Sound Stage. Then theaters show it first. Then TV, where ads pay for it. Then toys and theme parks, forever.
**Reel**: Each frame is another payday from the same movie. And the hits pay for all the flops.
**Gus**: So we follow the strip, frame by frame. Click each frame on the map.

### The Sound Stage (Investment)

*Host: Dr. Helga Sprocket*

*What this place teaches:*

**Dr. Helga Sprocket**: First frame: where the movie gets made. Most movies lose money. Did you know that?
**Dr. Helga Sprocket**: But a hit can earn back many times its cost. One hit pays for a pile of flops.
**Gus**: So a studio is really a bet on a bunch of movies, not on one.
**Dr. Helga Sprocket**: Precisely. Now, about my hamster.

*After the case is solved, clicking the host:*

**Dr. Helga Sprocket**: Four films in the can. One of them has a small, sensible hamster.

**Case brief (Sprocket Pictures):** Your client is Sprocket Pictures, a small film studio with $200M to spend on movies next year. It can make one $200M monster movie, or four $50M family films. The owner has asked which choice earns the studio more, without betting the whole studio on one movie.

*Case type: Investment*

#### The prompt

**Dr. Helga Sprocket**: One giant monster movie! Two hundred million dollars! The monster is a hamster the size of a bus!
**Wren**: Or four smaller films?
**Dr. Helga Sprocket**: Four little films with no hamster at all? Where is the drama?

#### Objective

*Goal*

- ✓ choose between one $200M monster movie and four $50M films
- pick the monster to star in the $200M monster movie, and its co-stars
  - **Dr. Helga Sprocket**: The hamster is perfect!
  - **Gus**: Whether to make it comes before who stars in it.
- find ways to cut what each of next year's movies costs to make
  - **Gus**: Costs matter, but she asked which bet to make.

*Metric*

- ✓ profit from next year's movies, without betting the studio
- box office from the single biggest opening weekend of next year
  - **Gus**: One big weekend can still lose money. She asked what earns more.
- the number of awards the studio's movies win at next year's shows
  - **Dr. Helga Sprocket**: I do love a trophy.
  - **Gus**: Trophies don't pay for hamsters.

*Timeframe*

- ✓ next year's movies
- the next ten years of movies
  - **Gus**: The $200M is for next year. Stay on that.
- this weekend's opening
  - **Gus**: Nothing's made yet. It's next year's choice.

**Wren**: So next year's $200M goes into one monster movie or four family films, and you want the choice that earns the most without betting the studio.
**Dr. Helga Sprocket**: Correct. And the hamster wants to know too.

#### Question Lanterns

- ✓ How often do movies like these become hits?
  - **Dr. Helga Sprocket**: Monster movies are a coin flip. Family films hit about one time in four.
- ✓ What does a hit earn back, and a flop?
  - **Dr. Helga Sprocket**: A hit earns back many times its cost. A flop earns back a little, from TV and streaming later.
- ✓ How big a loss can the studio survive?
  - **Dr. Helga Sprocket**: A small one. Lose $100M and Sprocket Pictures becomes Sprocket Parking Lot.
- Who would play the hamster?
  - **Dr. Helga Sprocket**: A very brave hamster.
  - **Gus**: Casting doesn't pick between the two bets.
- How do special effects work?
  - **Gus**: With computers and patience. Not why one bet beats the other.
- Is the monster movie a good idea?
  - **Dr. Helga Sprocket**: Yes!
  - **Gus**: Ask for facts, not for a yes.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How often do movies hit? (hit rate for monster movies vs family films)
- ✓ What does a hit earn, and what does a flop? (box office, TV, streaming)
- ✓ What's each bet worth on average? (expected profit of one big film vs four small)
- ✓ How bad is the worst case? (biggest possible loss, can the studio survive it)
- Who should star in the monster movie? (casting, the hamster)
  - **Dr. Helga Sprocket**: The hamster!
  - **Gus**: That's after we decide to make it.
- Should Sprocket buy a movie theater? (owning screens)
  - **Gus**: A different business. Today is about which films to make.
- How are movie cameras built? (lenses, film)
  - **Gus**: Too small to matter. Look at hits and flops.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How often do movies hit?
- ~ What's each bet worth on average?
  - **Gus**: That's where we're headed, but you need hit rates and earnings first.
- How bad is the worst case?
  - **Gus**: Important, but you can't size the worst case before you know the odds.

*What's your hypothesis?*

- ✓ Four films is the better bet, because one hit can pay for the flops
- The monster movie is better, because big movies earn the most
  - **Gus**: Big hits earn the most. Big flops lose the most, too.
- Make no movies this year, since most movies lose money
  - **Dr. Helga Sprocket**: A studio that makes no movies is a very quiet building.
  - **Gus**: The hits pay for the flops. You need tickets in the draw.

#### Drive the case

*Data card:* Half of monster movies are hits, earning $400M back; the other half earn $100M. About 1 in 4 family films is a hit, earning $200M back; the others earn $30M.

*So what?*

- ✓ The monster movie is a coin flip between +$200M and -$100M. Four films expect one hit, which pays for the three flops.
- A monster hit earns $400M, twice what a family hit earns, so the monster movie is clearly the bigger winner.
  - **Gus**: Only half the time. The other half, the studio loses $100M.
- Three of every four family films flop, so the four-film plan is much riskier than one monster movie.
  - **Gus**: One hit earns back more than all three flops lose. That's the whole trick.

*Math: Four $50M films: one is a hit earning $200M back, and the other three earn $30M each. What's the profit on all four?*

- $290M
- ✓ $90M
- $50M

#### Close

*Your recommendation*

- ✓ Make the four $50M family films. One hit in four pays for the flops, so the slate earns about $90M, against $50M on average for the monster movie, and no single flop sinks the studio. The risk is no hit at all, so sell TV rights early to cover part of the cost.
- Make the $200M monster movie. A hit earns back $400M, twice a family hit, and big movies get the most attention and the best release dates. The risk is a flop, so spend extra on marketing to make sure the opening weekend is huge.
  - **Gus**: It's a coin flip, and losing it costs $100M. That's betting the studio.
- Make two $50M family films and keep $100M in the bank. Fewer films means fewer flops, so the studio stays safe whatever happens. The risk is a slow year, so add more films later if the first two do well at the box office.
  - **Gus**: Fewer films means fewer chances at a hit, and the hits pay for everything.

**Dr. Helga Sprocket**: Four films. No bus-sized hamster.
**Dr. Helga Sprocket**: Can one of the four have a normal-sized hamster?
**Wren**: As long as it's a hit.

#### The Partner's debrief

**Dr. Helga Sprocket**: What if none of the four is a hit?
**Wren**: That's why we sell the TV rights early. The next frame pays even for flops.

#### Hints

1. Helga wants to put everything on one giant hamster.
2. Look at how often each kind of movie hits, and what hits and flops earn.
3. One hit in four: does it pay for the other three?

### The Movie Palace (Pricing)

*Host: Barnaby Bunch*

*What this place teaches:*

**Barnaby Bunch**: Second frame! Theaters get every movie first, for a few weeks, before anyone else. That's called a window.
**Barnaby Bunch**: But the studio takes about half of every ticket. My secret is the snack bar. The popcorn money is all mine.
**Gus**: So the theater sells tickets to sell popcorn.

*After the case is solved, clicking the host:*

**Barnaby Bunch**: Eight-dollar Tuesdays! The seats are full and the popcorn never stops.

**Case brief (Starlight Cinemas):** Your client is Starlight Cinemas, a grand old movie palace with 500 seats. Weekend shows sell out, but on weeknights only 100 seats are filled. Tickets cost $12 every night. The owner has asked what weeknight tickets should cost, starting next month.

*Case type: Pricing*

#### The prompt

**Barnaby Bunch**: The movie studio takes half of every ticket! Half! So I'll raise weeknight tickets to $15 and get my money back.
**Wren**: With 400 empty seats?
**Barnaby Bunch**: Empty seats are very comfortable. Nobody complains.

#### Objective

*Goal*

- ✓ set the weeknight ticket price
- set one new ticket price for every night of the week
  - **Gus**: Weekends sell out already. The problem is weeknights.
- talk the studio into taking a smaller share of tickets
  - **Barnaby Bunch**: They never listen to me!
  - **Gus**: Maybe later. He asked about price.

*Metric*

- ✓ the theater's weeknight profit, tickets and snacks together
- ticket money per weeknight, before the studio's share
  - **Gus**: Half of that goes to the studio. And you're forgetting the popcorn.
- the number of seats filled, as many as possible
  - **Gus**: Free tickets would fill every seat and earn nothing.

*Timeframe*

- ✓ starting next month
- starting next year
  - **Gus**: The owner said next month.
- for the next big summer movie only
  - **Gus**: The question is every weeknight, not one movie.

**Wren**: So only 100 of 500 seats fill on weeknights at $12, and you want the weeknight price that earns the theater the most, from next month.
**Barnaby Bunch**: Most money. Fewest empty seats. Some popcorn for me.

#### Question Lanterns

- ✓ How much of each ticket do you keep?
  - **Barnaby Bunch**: Half. The studio that made the movie takes the other half.
- ✓ What do guests spend on snacks?
  - **Barnaby Bunch**: About $5 each. Popcorn costs me pennies. The studio gets none of it!
- ✓ Would more people come if tickets were cheaper?
  - **Barnaby Bunch**: We tried $8 once. The place was buzzing. Twice as full.
- What's playing next month?
  - **Barnaby Bunch**: Something with a hamster.
  - **Gus**: The price question is the same whatever plays.
- How old is the building?
  - **Barnaby Bunch**: Older than me. Barely.
  - **Gus**: Lovely. Not a price.
- Should we sell hot dogs too?
  - **Gus**: A menu idea. Let's set the price first.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What do we keep from each ticket? (the studio's share)
- ✓ What does each guest earn us at the snack bar? (popcorn, soda, their cost)
- ✓ How many more guests come at a lower price? (weeknight demand)
- ✓ Would cheap weeknights pull guests off weekends? (weekend sell-outs)
- Should we build a giant new screen? (big screen, new seats)
  - **Gus**: An investment idea. Today is just the price.
- Which movies get the best reviews? (critics)
  - **Gus**: The studio picks the movies. We pick the price.
- How does a popcorn machine work? (kernels, heat)
  - **Barnaby Bunch**: Pop!
  - **Gus**: We need what popcorn earns, not how it pops.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What do we keep from each ticket?
- ~ How many more guests come at a lower price?
  - **Gus**: Good, but first learn what one guest is worth to us.
- Would cheap weeknights pull guests off weekends?
  - **Gus**: That's a risk to check at the end, once you have a price.

*What's your hypothesis?*

- ✓ A lower weeknight price wins, because full seats buy popcorn
- A higher price wins, because the studio takes half of each ticket
  - **Gus**: Fewer guests means fewer popcorn buckets, and popcorn is all ours.
- The price doesn't matter, because people come for the movie
  - **Barnaby Bunch**: They came at $8!
  - **Gus**: Twice as many came. Price matters.

#### Drive the case

*Data card:* The studio keeps half of each ticket. Each guest buys $5 of snacks that cost $1 to make. On weeknights, 100 guests come at $12; at $8, about 200 would come.

*So what?*

- ✓ At $12 we earn $10 a guest, $1,000 a night. At $8 we earn $8 a guest, but twice as many guests: $1,600.
- At $8 we keep $4 a ticket instead of $6, so every guest earns us less. Keep the price at $12.
  - **Gus**: Count the snacks, and count the extra guests. The night earns more.
- Twice the guests means twice the ticket money, so $8 tickets earn $2,400 a night for the theater.
  - **Gus**: Half of every ticket goes to the studio. Keep only our share.

*Math: At $8, 200 guests come. The theater keeps $4 of each ticket and earns $4 on each guest's snacks. What does the theater earn per weeknight?*

- $800
- ✓ $1,600
- $2,400

#### Close

*Your recommendation*

- ✓ Cut weeknight tickets to $8. We keep half of each ticket, but all the snack money, so twice the guests lifts a weeknight from $1,000 to $1,600. Weekends stay at $12. The risk is weekend guests moving to weeknights, so check weekend sales each month.
- Raise weeknight tickets to $15. The studio takes half of every ticket, so a higher price is the only way to win back what it takes from us. The risk is fewer guests, so offer free popcorn refills to the guests who do come.
  - **Gus**: Fewer guests means fewer snacks. And snacks are the one thing the studio doesn't share.
- Make weeknight tickets free. Every seat fills, and with $4 of snack profit per guest, 500 guests earn $2,000 a night. The risk is the studio objecting, so offer it a small flat fee per night instead of half the ticket.
  - **Gus**: The studio won't show its movie for free. And free tickets on weeknights empty the weekends.

**Barnaby Bunch**: Eight dollars. Twice the guests. All the popcorn.
**Barnaby Bunch**: I'm going to need a bigger popcorn machine.

#### The Partner's debrief

**Barnaby Bunch**: What if weekend guests wait for cheap Tuesdays?
**Wren**: Weekends sell out, so a few moving is fine. Watch the numbers each month.

#### Hints

1. Barnaby wants to raise prices with 400 empty seats.
2. What does the theater keep from a ticket, and from the snack bar?
3. Twice the guests means twice the popcorn.

### The TV Tower (Market sizing)

*Host: Okafor*

*What this place teaches:*

**Okafor**: Third frame: TV. After theaters, the movie comes here, and lots of TV is free to watch.
**Okafor**: The viewers aren't the customers. Advertisers are. They pay for every thousand people who see an ad.
**Gus**: So a free channel sells its viewers' attention.

*After the case is solved, clicking the host:*

**Okafor**: Ten ads an hour, not one more. The singing ducks are on at four.

**Case brief (Lumen TV):** Your client is Lumen TV, which runs news channels. It wants to start a free channel showing old cartoons, paid for by ads. The cartoons would cost $15M a year to license. The CEO has asked how much ad money the channel could earn in a year, and whether that beats the cost.

*Case type: Market sizing*

#### The prompt

**Okafor**: A free channel! Free for everybody! Cartoons all day, and nobody pays a cent.
**Wren**: Then who pays for the cartoons?
**Okafor**: Hmm. I had not got to that slide yet.

#### Objective

*Goal*

- ✓ size yearly ad money and test it against the cost
- size the whole TV ad market across the country, every channel
  - **Gus**: Huge, and not the question. How much would this channel earn?
- pick which old cartoons the channel should show, and in what order
  - **Okafor**: The one with the singing ducks!
  - **Gus**: First, can the channel pay for any cartoons?

*Metric*

- ✓ ad money per year, against the $15M cost
- the number of people who tune in on day one
  - **Gus**: Viewers matter, but the CEO asked about money.
- subscription money per viewer each month
  - **Gus**: It's a free channel. Advertisers pay, not viewers.

*Timeframe*

- ✓ one year
- one day
  - **Gus**: A day is a step. The cost is yearly, so compare a year.
- ten years
  - **Gus**: The licenses are priced per year. Compare a year.

**Wren**: So you want to know how much ad money the free cartoon channel could earn in a year, and whether it beats the $15M the cartoons cost.
**Okafor**: Yes. And who pays. I see that now.

#### Question Lanterns

- ✓ How many people would watch, and when?
  - **Okafor**: Our research says about 50,000 at a time, during ten busy hours a day.
- ✓ How many ads fit in an hour?
  - **Okafor**: Ten ads an hour. More and people switch to the singing ducks on another channel.
- ✓ What do advertisers pay?
  - **Okafor**: They pay for every thousand people who see an ad.
- What's the funniest old cartoon?
  - **Okafor**: The singing ducks.
  - **Gus**: Funny doesn't size a market.
- How do TV antennas work?
  - **Gus**: Very well, and not why the channel pays or doesn't.
- What should we charge viewers?
  - **Gus**: Nothing. It's a free channel. The viewers' attention is what's sold.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How many people watch? (viewers at a time, busy hours a day)
- ✓ How many ads can we show? (ads per hour before viewers leave)
- ✓ What do advertisers pay for an ad? (price per thousand viewers)
- ✓ Does it beat the cost? (cartoon licenses, running the channel)
- What should a monthly subscription cost? (price, plans)
  - **Gus**: The channel is free. Advertisers are the customers.
- Which cartoons are the funniest? (ratings, reviews)
  - **Okafor**: The singing ducks.
  - **Gus**: Fun later. Size the money first.
- How big is the whole TV industry? (every channel)
  - **Gus**: Top-down is too broad here. Build it up from one channel's viewers.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How many people watch?
- ~ What do advertisers pay for an ad?
  - **Gus**: A price per viewer means little until you know the viewers.
- Does it beat the cost?
  - **Gus**: That's the last step. Size the money first.

*What's your hypothesis?*

- ✓ Ads cover the cost, but only if viewers stay for the ads
- Ads can't cover the cost, because the channel is free
  - **Gus**: Free to viewers isn't free to advertisers. They pay for attention.
- Ads will cover it easily, since you can always add more ads
  - **Okafor**: Ten an hour, or they leave!
  - **Gus**: More ads, fewer viewers.

#### Drive the case

*Data card:* About 50,000 people watch at a time, for 10 busy hours a day. Each hour has 10 ads. Advertisers pay $10 for every 1,000 viewers who see an ad.

*So what?*

- ✓ Each ad earns $500, so an hour earns $5,000 and a day $50,000: about $18M a year, just above the $15M cost.
- Each ad earns $500,000 from 50,000 viewers at $10 each, so the channel earns far more than it costs.
  - **Gus**: The $10 is per thousand viewers, not per viewer. Divide by 1,000.
- Each hour earns $5,000, so the channel makes about $1.8M a year, far below the cost. Don't launch.
  - **Gus**: You counted one hour a day. There are ten busy hours.

*Math: 50,000 people see an ad. Advertisers pay $10 per 1,000 viewers. With 10 ads an hour, what does one hour earn?*

- $500
- ✓ $5,000
- $50,000

#### Close

*Your recommendation*

- ✓ Launch, but carefully. Ads earn about $18M a year, from $5,000 an hour over ten busy hours a day, just above the $15M cost. The margin is thin, so license the cartoons for one year first. The risk is fewer viewers, so keep it to ten ads an hour.
- Launch and double the ads to twenty an hour. Ten ads earn about $18M a year, so twenty earn about $36M, more than twice the $15M cost. The risk is advertisers paying less for crowded breaks, so sell the ads in bundles of ten.
  - **Gus**: Okafor said more than ten ads and people switch channels. Fewer viewers, less money.
- Don't launch. A free channel has no subscription money, so it depends on ads, which rise and fall with the economy. The risk is missing out on the cartoons, so offer them inside a paid news channel bundle instead of for free.
  - **Gus**: The ads do cover the cost: about $18M against $15M. Selling attention is the business.

**Okafor**: Eighteen million in ads. Fifteen for the cartoons. The viewers pay nothing.
**Gus**: The viewers pay attention. That's what we sell.

#### The Partner's debrief

**Okafor**: What if fewer people watch than we think?
**Wren**: Then the money drops with them. That's why we license for one year first.

#### Hints

1. Okafor forgot who pays for a free channel.
2. Viewers, times hours, times ads, times the price per viewer.
3. Advertisers pay per thousand viewers. Divide by 1,000.

### The Toy Castle (M&A)

*Host: Plum*

*What this place teaches:*

**Plum**: Last frame! Toys, lunchboxes, theme park rides. All from characters in a story.
**Plum**: Whoever owns a character gets paid every time someone else uses it. That's a license, and the slice is a royalty.
**Gus**: So a character keeps earning long after the movie leaves theaters.

*After the case is solved, clicking the host:*

**Plum**: Captain Waffle's new cartoon starts filming next week. Extra syrup.

**Case brief (Gumdrop Toys):** Your client is Gumdrop Toys. Its best seller is the Captain Waffle toy line, made under license from Waffle Works, the small cartoon studio that owns the character. Waffle Works is for sale for $300M. Gumdrop's board will buy only if the deal earns back its price within 6 years.

*Case type: M&A*

#### The prompt

**Plum**: We make every Captain Waffle toy, and we pay Waffle Works for every single one! Let's buy them! Then Captain Waffle is ours!
**Wren**: For $300M?
**Plum**: Is that a lot of waffles?

#### Objective

*Goal*

- ✓ decide whether Gumdrop should buy Waffle Works
- decide how many Captain Waffle toys to make next year
  - **Gus**: That's running the toy line. The question is buying the owner.
- find a new character to replace Captain Waffle
  - **Plum**: Nobody replaces the Captain!
  - **Gus**: And nobody asked for one.

*Metric*

- ✓ earn back the $300M within 6 years
- Gumdrop's total toy sales next year
  - **Gus**: Sales don't change much by owning the Captain. The board set a payback test.
- pay the lowest price possible for Waffle Works
  - **Gus**: A cheap price for a bad deal is still a bad deal. Check the payback.

*Constraint*

- ✓ the price comes back within 6 years
- the deal must close within 6 months
  - **Gus**: Nobody set a deadline. The board set a payback time.
- Gumdrop can't spend more than $200M
  - **Gus**: Nobody said $200M. The board's test is payback.

**Wren**: So you want to know whether to buy Waffle Works for $300M, and the board needs the price back within 6 years.
**Plum**: Six years of waffles. Got it.

#### Question Lanterns

- ✓ What does Gumdrop pay Waffle Works today?
  - **Plum**: A royalty: a slice of every toy we sell. Ten cents of every dollar.
- ✓ Who else pays to use Captain Waffle?
  - **Plum**: A TV channel shows the cartoon, and a theme park has a Waffle ride. They both pay Waffle Works.
- ✓ What keeps kids loving the Captain?
  - **Plum**: New cartoons. When the cartoon stops, kids move on to the next hero.
- What's Captain Waffle's favorite topping?
  - **Plum**: Syrup. Obviously.
  - **Gus**: Lovely, but it doesn't price a deal.
- How are plush toys stitched?
  - **Gus**: With tiny needles. Not the question.
- Should we just buy it?
  - **Plum**: Yes!
  - **Gus**: Find facts first, not a yes.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What would owning the Captain earn? (royalties we stop paying, licenses from others)
- ✓ Does it pay back in 6 years? (price vs yearly earnings)
- ✓ Will kids keep loving the Captain? (new cartoons, fads fading)
- ✓ What could go wrong after we buy? (studio staff leaving, other licensees)
- Should Gumdrop open its own toy stores? (shops)
  - **Gus**: A different idea. Today it's one deal.
- How do we make toys cheaper? (factories, plastic)
  - **Gus**: Making toys cheaper helps either way. It doesn't decide the deal.
- How are cartoons drawn? (animation)
  - **Plum**: With crayons?
  - **Gus**: Only whether new ones keep coming matters here.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What would owning the Captain earn?
- ~ Does it pay back in 6 years?
  - **Gus**: That's the test, but you need the yearly earnings first.
- What could go wrong after we buy?
  - **Gus**: Risks come once you know the deal is worth doing.

*What's your hypothesis?*

- ✓ Buy: owning the Captain earns from every license
- Don't buy: the royalty is a small cost next to $300M
  - **Gus**: It's paid every year, forever. Add up the years.
- Buy at any price: Captain Waffle is our best seller
  - **Gus**: A best seller can still be bought for too much. Test the payback.

#### Drive the case

*Data card:* Gumdrop sells $400M of Captain Waffle toys a year and pays a 10% royalty. Waffle Works earns $20M more a year from TV and theme park licenses. Toy sales halve within 3 years without new cartoons.

*So what?*

- ✓ Owning the Captain brings $60M a year, our $40M royalty plus $20M from others: paid back in 5 years, if cartoons continue.
- Gumdrop would keep its $400M of toy sales, so $300M pays back in under one year. It's an easy yes for the board.
  - **Gus**: We already have the toy sales. What changes is the royalty we stop paying.
- We'd save the $40M royalty, so it takes 7.5 years to pay back, past the 6-year limit. Don't buy.
  - **Gus**: You forgot the $20M from the TV channel and the theme park. They'd pay us now.

*Math: Owning the Captain brings $60M a year. How many years until the $300M price is earned back?*

- ✓ 5 years
- 6 years
- 7.5 years

#### Close

*Your recommendation*

- ✓ Buy Waffle Works for $300M. Owning the Captain brings about $60M a year, our $40M royalty plus $20M from TV and the park, so it pays back in 5 years, inside the 6-year limit. The risk is kids moving on, so keep making new cartoons.
- Buy Waffle Works, then stop making new cartoons to save money. Gumdrop sells $400M of toys a year already, so the toys will keep selling without them. The risk is the TV channel leaving, so sign it to a long license.
  - **Gus**: Toy sales halve within 3 years without new cartoons. The stories keep the toys selling.
- Don't buy. Saving the $40M royalty would take 7.5 years to pay back $300M, past the board's 6-year limit. The risk is a rival buying Waffle Works, so sign a longer license now at today's royalty rate.
  - **Gus**: You left out the $20M from TV and the theme park. With it, it's 5 years.

**Plum**: Captain Waffle is ours! And so are all the new cartoons we have to make.
**Gus**: The stories keep the toys selling.

#### The Partner's debrief

**Plum**: What if kids get bored of waffles?
**Wren**: Then new cartoons bring them back. That's why we keep making them.

#### Hints

1. Plum wants to buy her favorite character.
2. What would owning the Captain earn every year, and how long to earn back $300M?
3. Count the royalty you stop paying, and the licenses others pay.

*Every case solved:*

**Reel**: Every frame is unjammed! The film is rolling, and the Duke just took his seat.
**Gus**: Click Reel when you're ready to pitch the whole strip.

### Finale: Premiere Night

*(narration)*: The projector clatters to life. A spotlight finds Wren on the red carpet. The Duke folds his arms.
**Duke Mergeworth**: Four frames. Four pitches. One sentence each. Make me laugh, or make me money.

**Duke Mergeworth**: The Sound Stage. What should Sprocket Pictures make?

*Pitch 1 of 4 (The Sound Stage)*

- ✓ Four $50M family films, where one hit pays for the flops.
- One $200M monster movie, because big hits earn the most.
  - **Duke Mergeworth**: And when it flops?
  - **Gus**: It's a coin flip that could sink the studio.
- Two films and $100M in the bank, to keep it safe.
  - **Duke Mergeworth**: Fewer tickets in the draw.
  - **Gus**: The hits pay for everything.

**Duke Mergeworth**: The Movie Palace. How does Starlight earn more?

*Pitch 2 of 4 (The Movie Palace)*

- ✓ $8 weeknight tickets fill twice the seats, and the popcorn is all theirs.
- $15 weeknight tickets win back what the studio takes.
  - **Duke Mergeworth**: From the empty seats?
  - **Gus**: Fewer guests, less popcorn.
- Free weeknight tickets, and make it all back on snacks.
  - **Duke Mergeworth**: The studio might have a word.
  - **Gus**: Studios don't show movies for free.

**Duke Mergeworth**: The TV Tower. Why fund a channel nobody pays for?

*Pitch 3 of 4 (The TV Tower)*

- ✓ Advertisers pay for viewers: about $18M a year against $15M of cartoons.
- Twenty ads an hour would bring in about $36M a year.
  - **Duke Mergeworth**: And the viewers?
  - **Gus**: Gone to the singing ducks on another channel.
- Don't. A free channel can't pay for itself.
  - **Duke Mergeworth**: Then who pays for all of TV?
  - **Gus**: Advertisers, for attention.

**Duke Mergeworth**: The Toy Castle. Should Gumdrop own Captain Waffle?

*Pitch 4 of 4 (The Toy Castle)*

- ✓ Yes: $60M a year pays back $300M in 5 years, if new cartoons keep coming.
- No: saving the royalty takes 7.5 years to pay back.
  - **Duke Mergeworth**: Forgot the theme park?
  - **Gus**: Other licenses pay the owner too.
- Yes, then stop the cartoons to save money.
  - **Duke Mergeworth**: And sell toys of whom?
  - **Gus**: No new stories, no toy sales.

*Last question. What ties the whole strip together?*

- ✓ Make a story once and sell it again and again: hits pay for flops, and each frame pays again.
- Opening weekend is all that matters; everything after the theater is spare change.
  - **Duke Mergeworth**: Tell that to Captain Waffle.
  - **Reel**: The toys earn for years!
- Only make safe movies, so nothing ever flops and every frame stays cheap.
  - **Duke Mergeworth**: Safe movies make safe little money.
  - **Gus**: You need the big hits to pay for the misses.

**Duke Mergeworth**: Made, shown, aired and sold as toys. One story, four paydays. I'm writing checks.
*(narration)*: The giant film strip rolls across the valley, and every frame lights up, one after another.
**Reel**: Filmstrip Valley is a hit! Come back any time. There's always a sequel.

## 10. Kindwater Valley: the Non-Profit world

*Follow the dollar down the Giving River*

### The Mill (the world's HQ)

**Barnaby Bunch**: Wren! Gus! Welcome to Kindwater Valley. Mind the river. It's full of money.
**Gus**: The river is money?
**Barnaby Bunch**: Donated money. Here, nobody keeps a profit. Every dollar flows in, and every dollar flows out to do some good.
**Barnaby Bunch**: It comes in at Gala Falls, pools here at my mill, and flows down to the kitchen, the schoolhouse and the orchard.
**Barnaby Bunch**: No profit doesn't mean no math. What comes in has to cover what goes out, or the river runs dry.
**Barnaby Bunch**: And instead of profit, we measure impact: meals served, kids reading, good actually done.
**Barnaby Bunch**: Helga, the valley's biggest donor, comes at Harvest Day to pick who gets her gift. Everybody downstream is stuck.
**Gus**: Then we follow the dollar. Start at the falls and go with the flow.

### Gala Falls (Grow funding)

*Host: Plum*

*What this place teaches:*

**Plum**: Welcome to Gala Falls, where the money comes in! Mostly in fancy dresses.
**Plum**: Money comes from donors big and small, grants from foundations, and earned income, like selling things.
**Gus**: And raising it costs money too?
**Plum**: Apparently! Tents. Bands. Fountains. What's left after the party is what reaches the animals.

*After the case is solved, clicking the host:*

**Plum**: Four hundred monthly donors and counting. The goose signed up twice.

**Case brief (Second Chance Paws):** Your client is Second Chance Paws, an animal shelter. Nearly all its money comes from one big gala each spring, and this year's gala raised $200K less than last year's. The director has asked how to close the $200K gap and make funding steadier within a year.

*Case type: Grow funding*

#### The prompt

**Plum**: The gala raised $200K less! So next spring: a bigger gala! Two chocolate fountains!
**Wren**: What does the gala cost to throw?
**Plum**: Cost? It's a party. Parties are free. ...Aren't they?

#### Objective

*Goal*

- ✓ close the $200K gap and make funding steadier
- plan a bigger, fancier gala for next spring
  - **Plum**: Two fountains!
  - **Gus**: That's a fix. We don't know what's wrong yet.
- cut the shelter's spending by $200K
  - **Plum**: That's fewer dogs fed!
  - **Gus**: She asked how to grow funding, not shrink the shelter.

*Metric*

- ✓ money raised, after what it costs to raise it
- total dollars raised on gala night, before any costs
  - **Gus**: If the party eats the money, the dogs don't get it. Count what's left.
- how many guests come to the gala
  - **Gus**: Guests are nice. Dog food costs money.

*Timeframe*

- ✓ within a year
- by tonight's dessert
  - **Plum**: I wish!
  - **Gus**: She said within a year.
- over the next ten years
  - **Gus**: The gap is this year's. Steady comes after.

**Wren**: So you need to close a $200K gap within a year, counting money after what it costs to raise, and make funding steadier.
**Plum**: Yes. And keep at least one fountain.

#### Question Lanterns

- ✓ What does the gala cost to throw?
  - **Plum**: The tent, the band, the fountains... about $300K. Is that a lot?
- ✓ Where else does money come from?
  - **Plum**: Some people give a little every month. And a foundation keeps sending us grant forms. I use them as coasters.
- ✓ Who gives at the gala?
  - **Plum**: The same fifty big donors every year. Two of them moved away.
- What kind of animals do you have?
  - **Plum**: Dogs, cats, one very judgmental goose.
  - **Gus**: Adorable. Doesn't close the gap.
- How do other shelters decorate their galas?
  - **Gus**: With money they shouldn't spend, probably. Ask about funding.
- Should we add a third fountain?
  - **Plum**: Ooh!
  - **Gus**: No.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Where does our money come from today? (gala, grants, monthly donors, adoption fees)
- ✓ What does each dollar cost to raise? (gala costs, staff time, mailings)
- ✓ Which donors stay, and which leave? (big donors, small donors, repeat giving)
- ✓ Which sources could grow? (monthly giving, grants, earned income)
- How do we make the gala fancier? (theme, band, fountains)
  - **Plum**: Fountains!
  - **Gus**: Fancier costs more. That's the problem, not the fix.
- Should we cut animal care to save money? (food, vets)
  - **Gus**: Cutting the mission isn't growing funding. Stay on the money coming in.
- How do we get the shelter on TV? (fame, viral videos)
  - **Gus**: Fame might bring donors, but it fits in 'which sources could grow'.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Where does our money come from today?
- ~ What does each dollar cost to raise?
  - **Gus**: Close. But first know every source, then what each one costs.
- Which sources could grow?
  - **Gus**: That's picking fixes before you know what's broken.

*What's your hypothesis?*

- ✓ Relying on one costly gala is the problem; spread funding out
- The gala isn't exciting enough, so a bigger one will raise more
  - **Gus**: Bigger also costs more. And two big donors moved away.
- The shelter spends too much on animals, so trim care to fit
  - **Plum**: The goose would riot.
  - **Gus**: The question is funding. Don't cut the mission first.

#### Drive the case

*Data card:* The gala raised $800K and cost $300K to throw. 400 monthly donors give $20 a month each, cost almost nothing to keep, and nearly all stay each year. A local foundation offers grants of up to $100K.

*So what?*

- ✓ The gala only nets $500K. Monthly donors are cheap and steady, so grow them and add the grant.
- The gala raised $800K, far more than anything else. It's still the best source, so grow it.
  - **Gus**: $300K of that went on the party. Count what's left, not what came in.
- Monthly donors give only $20 each. Too small to matter, so chase more big donors instead.
  - **Gus**: Small, but four hundred of them, and they stay. Do the math.

*Math: 400 monthly donors each give $20 a month. How much do they give in a year?*

- $8,000
- ✓ $96,000
- $960,000

#### Close

*Your recommendation*

- ✓ Close the $200K gap by leaning less on the gala: it costs $300K to raise $800K, while monthly donors cost almost nothing and stay. Turn gala guests into monthly donors and apply for the $100K grant. The risk is a slow start, so keep a smaller gala this year.
- Throw a bigger gala with a second band and more guests, since it raised $800K last year, more than every other source put together. The risk is costs going up, so find a local business to sponsor the chocolate fountains, the band and the tent.
  - **Gus**: A bigger party costs more and still leans on fifty donors. Two already left.
- Cut $200K from animal care so the budget balances this year, since new donors are slow and uncertain to find. The risk is fewer animals adopted, so ask volunteers to do more of the daily care for free while funding recovers.
  - **Gus**: That balances the budget by shrinking the shelter. She asked to grow funding.

**Plum**: Monthly donors! Like a subscription. For puppies.
**Gus**: ...That's actually the pitch.

#### The Partner's debrief

**Plum**: What if the big donors feel left out?
**Wren**: Invite them to a smaller gala. Fewer fountains, more thank-yous.

#### Hints

1. Plum wants a bigger party.
2. Where does the money come from, and what does each source cost to raise?
3. Count what the gala nets, not what it raises.

### The Soup Kitchen (Cost per person helped)

*Host: Fizz*

*What this place teaches:*

**Fizz**: Down the river, the money turns into soup! That's program spending: money doing the actual good.
**Fizz**: The rest is overhead: rent, managers, the electric bill. Donors love to hate it.
**Gus**: But somebody has to keep the stove on.
**Fizz**: Exactly! What we really watch is cost per meal. Lower cost, more bowls for the same money.

*After the case is solved, clicking the host:*

**Fizz**: Four dollars a bowl again. The chandelier approves.

**Case brief (Full Bowl Kitchen):** Your client is Full Bowl Kitchen, a community kitchen that serves 500 free meals a day. Its cost per meal rose from $4 to $6 in a year, and its donors give a fixed amount. The director has asked why, and how to get back to $4 a meal within 6 months without serving fewer meals.

*Case type: Cost per person helped*

#### The prompt

**Fizz**: Our soup got expensive! Same soup! Same spoons! I may have to start charging the spoons.
**Wren**: Did anything change this year?
**Fizz**: Someone donated a chandelier. It's the only thing anyone gave us all year.

#### Objective

*Goal*

- ✓ find why cost per meal rose, and bring it back down
- find new donors to pay for the higher cost of each meal
  - **Gus**: Maybe later. First find out what got more expensive.
- serve fewer meals so the money lasts
  - **Fizz**: People are hungry!
  - **Gus**: The director said no fewer meals.

*Metric*

- ✓ cost per meal, back to $4
- total meals served each day
  - **Gus**: Meals are the thing we protect. The cost of each is what broke.
- the share of spending on overhead, as low as possible
  - **Gus**: Low overhead sounds good, but it's not the goal. Cost per meal is.

*Constraint*

- ✓ within 6 months, still serving 500 meals a day
- within 6 months, serving as many meals as the money allows
  - **Gus**: That lets meals shrink. The director said no fewer.
- no constraints, as long as cost falls
  - **Fizz**: Even the soup?
  - **Gus**: There's a deadline and a meal count. Use them.

**Wren**: So cost per meal went from $4 to $6, and you want to know why, and get back to $4 within 6 months, still serving 500 meals a day.
**Fizz**: And keep the chandelier. It's grown on me.

#### Question Lanterns

- ✓ What goes into the cost of one meal?
  - **Fizz**: Food, the cooks, and the kitchen's rent. The receipts are in a soup pot somewhere.
- ✓ Where does the food come from?
  - **Fizz**: We buy some. A grocery store used to give us its leftovers every day. It closed in the spring.
- ✓ Did the number of meals change?
  - **Fizz**: Still 500 a day. Same hungry folks, same soup.
- What's in the soup?
  - **Fizz**: Carrots, love, and a secret.
  - **Gus**: Delicious. Not the cost.
- Is the chandelier real crystal?
  - **Gus**: It was free. It's not why the soup got expensive.
- What do restaurants charge for soup?
  - **Gus**: The meals are free. Price isn't the question here.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Which part of the meal cost rose? (food, cooks, kitchen rent)
- ✓ Did we lose free help? (donated food, volunteers)
- ✓ Can we get food cheaper? (food banks, farms, bulk deals)
- ✓ Is it just us? (did other kitchens' costs rise too?)
- How do we cut overhead to zero? (no rent, no managers)
  - **Gus**: Overhead keeps the lights on and the soup hot. Find what moved first.
- Should we charge a little for meals? (fees)
  - **Fizz**: It's a free kitchen!
  - **Gus**: Charging would turn away the people it's for.
- How do we make the soup tastier? (recipes)
  - **Gus**: Nobody's complaining about the taste. It's the cost.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Which part of the meal cost rose?
- ~ Did we lose free help?
  - **Gus**: Good instinct. But split the cost first so you know where to look.
- Can we get food cheaper from somewhere else?
  - **Gus**: That's a fix. We don't know food is the problem yet.

*What's your hypothesis?*

- ✓ Food got pricier because the free grocery leftovers stopped
- Overhead grew, so the kitchen's running costs pushed it up
  - **Gus**: Overhead is the easy suspect. The clue was the grocery store closing.
- The cooks got slower, so staff cost per meal went up
  - **Gus**: Nothing says the cooks changed. Same 500 meals a day.

#### Drive the case

*Data card:* Cost per meal, last year vs now: food $1.50 to $3.50, cooks $2 to $2, kitchen rent $0.50 to $0.50. The grocery store that gave its leftovers closed in the spring.

*So what?*

- ✓ Nearly the whole rise is food: we lost free donated food. Replace it with new food donors.
- Cooks are the biggest cost at $2 a meal, so cut a cook to get back down to $4.
  - **Gus**: The cooks cost the same as last year. They're not what moved.
- Rent is pure overhead, so move to a cheaper kitchen and put the savings into food.
  - **Gus**: Rent didn't change, and it's only fifty cents a meal.

*Math: Food went from $1.50 to $3.50 a meal, for 500 meals a day. How much more does food cost each day?*

- $750
- ✓ $1,000
- $1,750

#### Close

*Your recommendation*

- ✓ Cost per meal rose because the free grocery food stopped, adding $1,000 a day. Partner with the regional food bank and two farms for donated and bulk food to get back to $4. Keep the cooks and the kitchen. The risk is supply gaps, so line up two donors, not one.
- Cost per meal rose to $6, so cut a cook and move to a cheaper kitchen to bring overhead down, since overhead is money not spent on food. The risk is slower service, so ask volunteers to cover the missing cook's lunch shifts for the next 6 months.
  - **Gus**: Cooks and rent didn't move. You'd cut the kitchen and the soup would still cost $6.
- Cost per meal rose to $6, so ask every donor to give 50% more this year to cover it, since donors care about hungry people and the meals matter. The risk is donors saying no, so send them photos of the empty soup pots and the long line outside.
  - **Gus**: Donors give a fixed amount. And we haven't fixed why food got pricier.

**Fizz**: Food bank on Monday. Farms on Tuesday. Chandelier stays.
**Gus**: Over the soup, please. For the ambience.

#### The Partner's debrief

**Fizz**: Why not just cut overhead? Donors hate overhead.
**Wren**: Overhead didn't move. Cutting the cooks means fewer meals, not cheaper ones.

#### Hints

1. Same soup, same meals, higher cost.
2. Split the meal into food, cooks and rent. Which one moved?
3. What did the grocery store used to give for free?

### The Schoolhouse (Expand to a new town)

*Host: Quill*

*What this place teaches:*

**Quill**: Over the bridge! A new town! Growing a non-profit means opening new places, like this one.
**Quill**: Grants love to start new things. They hate paying the bills in year two.
**Gus**: So before you open, you find who pays once the grant runs out.

*After the case is solved, clicking the host:*

**Quill**: The council signed! Future Quill says thank you.

**Case brief (Bookworm Club):** Your client is Bookworm Club, an after-school reading program that helps 200 kids a year in its home town. A foundation will give $150K to open a second site in Far Bank, a town across the river, but only for the first year. The director has asked whether to open there, and how to keep it going after that.

*Case type: Expand to a new town*

#### The prompt

**Quill**: Free money for a new town! And a bridge! And kids! Yes! Yes! Yes!
**Wren**: Who pays in year two?
**Quill**: Future Quill. She's very responsible. I've never met her.

#### Objective

*Goal*

- ✓ decide whether to open in Far Bank, and how to keep it going
- spend the $150K on growing the home town's program instead
  - **Gus**: The grant is for Far Bank. And the question is whether to go there.
- open a site in every town along the river, starting with Far Bank
  - **Quill**: Yes!
  - **Gus**: One town, one grant. Start there.

*Metric*

- ✓ kids helped, at a site we can keep paying for
- how quickly we can spend the whole grant on the new site
  - **Gus**: Spending fast isn't helping. And then it's gone.
- the number of sites Bookworm Club runs by the end of the year
  - **Gus**: More sites isn't more kids helped if one closes.

*Constraint*

- ✓ the $150K only covers the first year
- the foundation will pay every year
  - **Quill**: Will it?
  - **Gus**: Only the first year. That's the whole puzzle.
- the new site must cost nothing to run
  - **Gus**: Teachers and books cost money. The question is who pays.

**Wren**: So you want to know whether to open in Far Bank and how to keep it running, when the $150K only covers the first year.
**Quill**: Yes. And Future Quill would like a plan.

#### Question Lanterns

- ✓ What does a site cost to run each year?
  - **Quill**: Ours costs $100K a year: two teachers, books and a lot of snacks.
- ✓ Do Far Bank kids need it?
  - **Quill**: Their school says a third of kids read below grade level. Nobody runs a program there.
- ✓ Who in Far Bank might help pay?
  - **Quill**: The library offered us a free room. The town council hasn't been asked yet.
- What's your favorite book?
  - **Quill**: All of them!
  - **Gus**: Lovely. Doesn't pay for year two.
- How wide is the river?
  - **Gus**: The bridge is half built. That's not the hard part.
- Could we open a site on the moon?
  - **Quill**: Moon kids need books too!
  - **Gus**: Far Bank first.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Do Far Bank kids need us? (reading levels, other programs)
- ✓ What does a site cost, to start and each year? (teachers, room, books)
- ✓ Who pays after year one? (town council, local donors, other grants)
- ✓ Can we run two sites well? (staff, training, keeping quality)
- How do we spend the grant as fast as possible? (big launch)
  - **Gus**: Fast spending leaves nothing for year two.
- Should we rename ourselves for the new town? (branding)
  - **Quill**: Bookworm Club International!
  - **Gus**: A name doesn't pay teachers.
- How do other programs teach reading? (methods)
  - **Gus**: Our method already works at home. The question is the new site.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Do Far Bank kids need us?
- ~ Who pays after year one?
  - **Gus**: That's the hard part. But first make sure the need is real.
- Can we run two sites well?
  - **Gus**: That's how. Decide whether first.

*What's your hypothesis?*

- ✓ Open, but only once local funders are lined up for year two
- Open right away, since free money for a year is free money
  - **Gus**: Free for one year. Then a room full of kids and no teachers.
- Don't open, since one-year grants always leave you stuck
  - **Gus**: Grants that start things are normal. You just plan the handoff.

#### Drive the case

*Data card:* A new site costs $50K to set up and $100K a year to run, or $80K a year with the library's free room. Far Bank's council could give $30K a year, and local businesses say about $40K a year.

*So what?*

- ✓ The grant covers setup and year one with $20K left. After that, local money covers $70K of the $80K.
- The grant is $150K and a site costs $100K a year, so it lasts a year and a half. No plan needed yet.
  - **Gus**: That forgets the $50K setup. And it still runs out.
- Local money is only $70K, less than the $100K a site costs a year. It can't last, so don't open.
  - **Gus**: With the free library room it's $80K, not $100K. The gap is small.

*Math: Setup costs $50K and running costs $80K a year with the free room. How much of the $150K grant is left after year one?*

- $0
- ✓ $20K
- $70K

#### Close

*Your recommendation*

- ✓ Open in Far Bank, in the library's free room. The $150K covers setup and year one with $20K left, and local money covers $70K of the $80K a year after. Save the $20K for the gap and sign the council before opening. The risk is pledges falling through, so start with one class.
- Open in Far Bank right away and spend the whole $150K in year one on a bigger site with three teachers, since a third of the kids there read below grade level. The risk is year two, so apply for another big grant next spring to cover the second year.
  - **Gus**: A bigger site with no money for year two closes on the kids it just started helping.
- Don't open in Far Bank. A site costs $100K a year and local money only covers $70K of it, so it can't last past year one. The risk is Far Bank kids going without, so put our reading lessons online for Far Bank kids for free instead.
  - **Gus**: With the free room it's $80K. A $10K gap is a plan, not a no.

**Quill**: The council signs first. Then the bridge. Then the kids.
**Gus**: Then the snacks.

#### The Partner's debrief

**Quill**: What if the council says no?
**Wren**: Then we wait. A site that closes after a year hurts kids more than one that never opened.

#### Hints

1. Quill hears 'free money' and says yes three times.
2. Is the need real, what does a site cost, and who pays after the grant?
3. Add the setup to the first year. What's left for year two?

### The Orchard (Which program to fund)

*Host: Okafor*

*What this place teaches:*

**Okafor**: The river ends here. This is where we count what the money actually did.
**Okafor**: A business counts profit. A non-profit counts impact: the good each dollar buys.
**Gus**: So the best program isn't the busiest one. It's the one that does the most good per dollar.

*After the case is solved, clicking the host:*

**Okafor**: Tutoring is funded. I'm counting diplomas, not brochures.

**Case brief (The Kindwater Fund):** Your client is the Kindwater Fund, a foundation with $300K to give this year to help more kids in the valley finish school. Three programs have asked for the whole $300K. The fund's head has asked which one to fund, and how to show by year end that it worked.

*Case type: Which program to fund*

#### The prompt

**Okafor**: Three programs. One pot. Each says it's amazing. What's the return?
**Wren**: On a charity?
**Okafor**: On anything. Here, the return is kids helped. Show me.

#### Objective

*Goal*

- ✓ choose which program gets the $300K
- find more money so all three can be funded
  - **Okafor**: There is no more.
  - **Gus**: The pot is $300K. Choose.
- pick the program with the most exciting pitch
  - **Okafor**: They're all exciting. That's the problem.

*Metric*

- ✓ extra kids who finish school, per dollar
- number of kids each program reaches
  - **Gus**: Reaching a kid isn't helping one. Count kids who finish.
- the lowest overhead of the three programs
  - **Gus**: Low overhead says how money is split, not whether it works.

*Timeframe*

- ✓ choose now, show results by year end
- choose after watching all three for a year
  - **Okafor**: The money goes out this year.
  - **Gus**: He has to choose now.
- measure in twenty years, when the kids are grown
  - **Gus**: He asked to show it worked by year end.

**Wren**: So you want to pick which program gets the $300K, judged by extra kids who finish school per dollar, and show it worked by year end.
**Okafor**: Yes. I like a return I can count.

#### Question Lanterns

- ✓ What does each program do?
  - **Okafor**: Tutoring after school. Free bus passes so kids get to class. A laptop for every kid.
- ✓ Has any program been tested?
  - **Okafor**: Tutoring ran a pilot last year. The others have brochures. Very glossy.
- ✓ What would success look like to the fund?
  - **Okafor**: More kids walking across a stage with a diploma. Not more brochures.
- Which program has the nicest logo?
  - **Okafor**: The laptops. It's shiny.
  - **Gus**: Logos don't graduate.
- Which founder is the friendliest?
  - **Gus**: Friendly isn't the return. Ask what each one changes.
- How many apples grow here?
  - **Okafor**: Several.
  - **Gus**: Nice orchard. Wrong question.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What does each program actually change? (kids reached vs kids who finish)
- ✓ What does each extra graduate cost? (cost per result)
- ✓ How sure are we it works? (pilots, tests, proof)
- ✓ Can we measure it by year end? (school records, tracking)
- Which has the lowest overhead? (admin share)
  - **Gus**: Overhead tells you how money is split, not whether kids finish school.
- Which program reaches the most kids? (headcount)
  - **Gus**: Reach is what a program does. We want what it changes.
- Which program is most famous? (press, awards)
  - **Okafor**: Awards don't graduate either.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What does each program actually change?
- ~ What does each extra graduate cost?
  - **Gus**: That's the comparison. First be clear what counts as a result.
- Can we measure the results by year end?
  - **Gus**: Measuring comes after choosing what to measure.

*What's your hypothesis?*

- ✓ The cheapest proven result per kid wins, not the biggest reach
- The program that reaches the most kids will do the most good
  - **Gus**: Reaching isn't helping. Watch the kids who finish.
- The program with the lowest overhead is the best use of money
  - **Gus**: A cheap office doesn't mean kids finish school.

#### Drive the case

*Data card:* Each program costs $300K. Tutoring: reaches 300 kids, 150 more finish school (tested in a pilot). Bus passes: reaches 600, 100 more finish. Laptops: reaches 3,000, 50 more finish.

*So what?*

- ✓ Tutoring reaches the fewest kids but gets the most to finish school, and it's been tested.
- Laptops reach 3,000 kids, ten times tutoring, so they spread the money furthest.
  - **Gus**: Furthest, but only 50 more kids finish. Reach isn't the result.
- Bus passes sit in the middle on both counts, so they're the safe, sensible choice here.
  - **Gus**: Middle isn't best. Tutoring gets 50 more kids through for the same money.

*Math: Tutoring costs $300K and gets 150 more kids to finish school. What does each extra graduate cost?*

- $200
- ✓ $2,000
- $20,000

#### Close

*Your recommendation*

- ✓ Fund tutoring. For $300K it gets 150 more kids to finish school, $2,000 each, versus $3,000 for bus passes and $6,000 for laptops, and it's the only one tested. Track finishers with the schools by year end. The risk is it not scaling, so pay in two halves.
- Fund laptops. They reach 3,000 kids for $300K, just $100 per kid reached, a tenth of what tutoring costs per kid. Count the laptops handed out by year end. The risk is broken screens, so set aside some of the money for repairs and spare chargers.
  - **Gus**: Cheap per kid reached, but only 50 more finish. That's $6,000 a graduate.
- Split the $300K evenly, $100K to each program, so every group of kids gets some help and nobody is left out. Count the kids each one reaches by year end. The risk is small results, so renew all three next year and compare them after.
  - **Okafor**: Three small bets on two weaker programs.
  - **Gus**: Put the money where it does the most.

**Okafor**: Two thousand dollars a graduate. That's a return.
**Gus**: He smiled. Somebody write it down.

#### The Partner's debrief

**Okafor**: What if bus passes would work better than we think?
**Wren**: Then fund a small test next year. Put this year's money on what's proven.

#### Hints

1. Okafor wants a return, counted in kids.
2. Reaching a kid and helping a kid finish school are different numbers.
3. Divide each program's cost by the extra kids who finish.

*Every case solved:*

**Barnaby Bunch**: The whole river's flowing again! Helga's arrived for Harvest Day.
**Gus**: Click Barnaby when you're ready to pitch the whole valley.

### Finale: Harvest Day

*(narration)*: Lanterns line the river. The whole valley gathers at the mill. Helga sits, checkbook open.
**Dr. Helga Sprocket**: Four stops down the river. One sentence each. Convince me my money does good.

**Dr. Helga Sprocket**: The falls. Why should the shelter get my money?

*Pitch 1 of 4 (Gala Falls)*

- ✓ It's swapping a costly gala for steady monthly donors and a grant.
- It's throwing an even bigger gala, with two chocolate fountains.
  - **Dr. Helga Sprocket**: And who pays for the fountains?
  - **Gus**: The gala ate $300K. Bigger eats more.
- It's trimming animal care by $200K so the budget balances.
  - **Dr. Helga Sprocket**: Then I fund fewer dogs.
  - **Gus**: The fix was funding, not cuts.

**Dr. Helga Sprocket**: The kitchen. What happens to a dollar there?

*Pitch 2 of 4 (The Soup Kitchen)*

- ✓ New food donors bring a meal back from $6 to $4, with no fewer meals.
- Cutting a cook trims overhead, so more of each dollar is food.
  - **Dr. Helga Sprocket**: The cooks didn't change.
  - **Gus**: Food did. Fix the food.
- Asking donors for 50% more covers the higher cost of soup.
  - **Dr. Helga Sprocket**: I am the donors.
  - **Gus**: Fix the cost before asking for more.

**Dr. Helga Sprocket**: The schoolhouse. Why trust a new site?

*Pitch 3 of 4 (The Schoolhouse)*

- ✓ Local funders sign before it opens, so it lasts past the one-year grant.
- The grant pays for a big site with three teachers right away.
  - **Dr. Helga Sprocket**: And in year two?
  - **Gus**: It closes. That's why we sign locals first.
- It stays closed, and the lessons go online for free instead.
  - **Dr. Helga Sprocket**: A $10K gap stopped you?
  - **Gus**: It was a small gap with a plan.

**Dr. Helga Sprocket**: The orchard. Where does the fund's money go?

*Pitch 4 of 4 (The Orchard)*

- ✓ Tutoring: 150 more kids finish school, at $2,000 each, and it's proven.
- Laptops: 3,000 kids reached, more than the other two combined.
  - **Dr. Helga Sprocket**: Reached. Did they finish?
  - **Gus**: Only 50 did.
- All three, $100K each, so nobody feels left out.
  - **Dr. Helga Sprocket**: My money is not a participation trophy.

*Last question. What ties the whole river together?*

- ✓ No profit to keep, so every dollar must be raised steadily, spent well, and proven to do good.
- Lowest overhead wins, so every dollar should go to programs and none to running things.
  - **Dr. Helga Sprocket**: Then who cooks the soup?
  - **Fizz**: Not the chandelier!
- Raise as much as you can, because more money in always means more good done.
  - **Dr. Helga Sprocket**: Money in isn't good done.
  - **Gus**: Ask what each dollar bought.

**Dr. Helga Sprocket**: Raised, spent, counted. Every stop on the river. I am writing a very large check.
*(narration)*: The lanterns float downstream, past the falls, the mill, the kitchen and the bridge, all the way to the orchard.
**Barnaby Bunch**: Kindwater Valley is flowing! Come back any time. The river always needs another dollar.

## 11. Buyout Bay: the Private Equity & M&A world

*The Deal Loop: buy it, fund it, fix it, sell it, repeat*

### The Station House (the world's HQ)

**Plum**: All aboard! Welcome to Buyout Bay, home of the Deal Express. I'm the conductor. I have a hat.
**Plum**: The Express runs around the Deal Loop, because private equity is a loop.
**Plum**: Find a company. Buy it, mostly with borrowed money. Make it better. Sell it for more. Then go round again.
**Gus**: And each stop on the Loop is one of those steps?
**Plum**: The Auction Hall, where companies are bought. The Vault, where the money and the debt live. The Fix-Up Shop. And the Exit Dock, where they're sold.
**Plum**: But every station is stuck, and the investment committee rides tonight. If the Loop doesn't turn, nobody gets their money back.
**Gus**: Then we ride the whole Loop, one stop at a time. Click a station on the map.

### The Auction Hall (Corporate M&A)

*Host: Duke Mergeworth*

*What this place teaches:*

**Duke Mergeworth**: First stop on the Loop! The Auction Hall, where companies are bought.
**Duke Mergeworth**: To win, you bid more than a company is worth on its own. The extra is called the premium.
**Duke Mergeworth**: A company buying another can afford a premium only if together they earn more. Those are synergies.
**Gus**: So pay more than the synergies are worth, and you've just bought a very expensive lamp.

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

### The Vault (PE due diligence)

*Host: Okafor*

*What this place teaches:*

**Okafor**: Second stop. The Vault. A fund's money lives here: money from investors, plus money we borrow.
**Okafor**: We buy a $200M company with $100M of ours and $100M of debt. The company's own profits pay the debt down.
**Gus**: So when it sells for more, the whole gain lands on the fund's half.
**Okafor**: That's leverage. We count what comes back divided by what we put in: the multiple of money. Now, what's the exit?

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

### The Fix-Up Shop (Value creation)

*Host: Barnaby Bunch*

*What this place teaches:*

**Barnaby Bunch**: Third stop, the Fix-Up Shop. The fund bought a company. Now it has to make it better.
**Barnaby Bunch**: Sell more. Waste less. Buy small companies cheaply and bolt them on. That's value creation.
**Gus**: Because a buyer pays a multiple of profit. More profit, bigger price.
**Barnaby Bunch**: And paint is not on the list. I checked twice.

*After the case is solved, clicking the host:*

**Barnaby Bunch**: Thirty million, no paint. I've kept one can, for sentimental reasons.

**Case brief (Bunchberry Bakes):** Your client is Bunchberry Bakes, a chain of 50 bakeries that the fund Loopstone Partners bought a year ago at 10x EBITDA. EBITDA is $20M today, and the fund needs it at $30M within 4 years. The CEO, Barnaby Bunch, has asked where the extra $10M should come from.

*Case type: Value creation*

#### The prompt

**Barnaby Bunch**: A fund bought my bakeries! Now they want $30M of profit. So I've ordered four hundred cans of gold paint.
**Wren**: Paint?
**Barnaby Bunch**: Shiny shops sell for more. Everyone knows that. Mostly me.

#### Objective

*Goal*

- ✓ find where the extra $10M of EBITDA should come from
- make the bakeries look shiny for whoever buys them next
  - **Barnaby Bunch**: Gold paint!
  - **Gus**: Buyers pay for profit, not paint.
- decide whether the fund should sell Bunchberry right now
  - **Gus**: It bought them a year ago. This is the fix-up stop, not the exit.

*Metric*

- ✓ EBITDA, from $20M to $30M
- revenue, as high as it will go
  - **Gus**: Sales that earn nothing don't help. A buyer pays a multiple of EBITDA.
- the multiple a buyer pays at the exit
  - **Gus**: Nobody controls that. Hoping for a higher multiple isn't a plan.

*Timeframe*

- ✓ within 4 years
- by the end of this year
  - **Gus**: The fund said 4 years. No need to sprint into a wall.
- within ten years or so
  - **Barnaby Bunch**: Lovely and slow.
  - **Gus**: A fund has to give the money back. 4 years.

**Wren**: So the fund needs Bunchberry's EBITDA to grow from $20M to $30M within 4 years, and you want to know where the extra $10M comes from.
**Barnaby Bunch**: And whether gold paint is involved.
**Gus**: It isn't.

#### Question Lanterns

- ✓ Do all the bakeries earn the same?
  - **Barnaby Bunch**: No. Half keep 14 cents of every dollar. The other half keep 6. Same ovens, same recipes.
- ✓ Do customers want more than we sell?
  - **Barnaby Bunch**: We sell out of croissants by ten. People cry. I cry too, but about the rain.
- ✓ Are there bakeries we could buy?
  - **Barnaby Bunch**: Three little family chains nearby. The owners want to retire. About 6x EBITDA.
- What color should the shops be?
  - **Barnaby Bunch**: Gold!
  - **Gus**: That's a wish, not a lever.
- What will a buyer pay at the exit?
  - **Gus**: We can't control the multiple. We can control the EBITDA.
- What's the best pastry?
  - **Barnaby Bunch**: The rain-soaked bun.
  - **Gus**: Delicious, and it doesn't move EBITDA.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Can each bakery earn more per sale? (weak shops, waste, flour buying)
- ✓ Can we sell more? (sold-out croissants, longer hours, new shops)
- ✓ Can we buy and bolt on? (small chains at a lower multiple)
- ✓ Can we pay for it and still pay the debt? (cash, ovens, add-on prices)
- How do we get a buyer to pay a higher multiple? (gold paint, a new logo)
  - **Barnaby Bunch**: Finally, the paint bucket!
  - **Gus**: A higher multiple is luck. Build the plan on EBITDA.
- Should we ship bread across the country? (online orders)
  - **Gus**: A whole new business, far from the 50 shops. Too slow for 4 years.
- Where did croissants come from? (pastry history)
  - **Barnaby Bunch**: France, I think. Or a cloud.
  - **Gus**: Interesting. Not a lever.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Can each bakery earn more per sale?
- ~ Can we buy and bolt on?
  - **Gus**: Add-ons work best once our own shops run well. Fix the core first.
- Can we pay for it and still pay the debt?
  - **Gus**: Check the cash once you know what the plan costs.

*What's your hypothesis?*

- ✓ Lifting the weaker shops and adding cheap ones closes most of the gap
- A shinier brand makes a buyer pay 14x, so EBITDA can stay where it is
  - **Gus**: That's betting on the multiple. Buyers pay for profit.
- Cut costs hard in every shop, including the best ones
  - **Gus**: The best shops are the model to copy. Fix where it's broken.

#### Drive the case

*Data card:* Half the shops earn a 14% margin, half earn 6%, on $100M of sales each. Three small chains with $4M of EBITDA in all sell for 6x. Croissants sell out by 10 a.m.; baking more would add $2M.

*So what?*

- ✓ Lifting the weak half to 14% is worth up to $8M, and the add-ons bring $4M more. The gap can close.
- The shops average 10%, which is normal for bakeries. Margins are fine, so only add-ons can grow.
  - **Gus**: The average hides two very different halves. That gap is the prize.
- Add-ons at 6x are a bargain, so buy every chain we can and leave our own shops as they are.
  - **Gus**: Each one adds debt and work. Fix our own shops first; they're cheaper to improve.

*Math: Bunchberry buys chains with $4M of EBITDA at 6x. At the exit, a buyer pays 10x for all of it. Value added, after the price paid?*

- ✓ $16M
- $24M
- $40M

#### Close

*Your recommendation*

- ✓ Pull three levers. Bring the weak shops halfway to 14% for about $4M, bake more croissants for $2M, and buy three chains at 6x for $4M. That reaches $30M within 4 years. The risk is the debt, so buy add-ons only with spare cash.
- Paint every shop gold and launch a new logo, so a buyer pays 14x instead of 10x at the exit. That lifts the price without touching EBITDA. The risk is cost, so borrow a little more for the paint and do it this year.
  - **Barnaby Bunch**: Yes!
  - **Gus**: A buyer pays for profit. Counting on a higher multiple is hoping, not planning.
- Buy as many small chains at 6x as the fund can borrow for, since each is worth 10x at the exit. Ten chains would add the $10M alone. The risk is managing them, so hire a new boss for each chain.
  - **Gus**: Ten add-ons on borrowed money, with weak shops at home? One bad year and the debt bites.

**Barnaby Bunch**: No gold paint?
**Wren**: Paint the ovens if you like. Then count the flour.
**Barnaby Bunch**: I'll return three hundred and ninety-nine cans.

#### The Partner's debrief

**Barnaby Bunch**: What if flour prices go up?
**Wren**: Then the margin work matters even more, and a bigger chain buying flour together gets a better price.

#### Hints

1. Barnaby wants to fix it with paint.
2. A buyer pays a multiple of EBITDA. So grow the EBITDA.
3. Compare the best shops with the weakest, then look for cheap shops to add.

### The Exit Dock (Exit decision)

*Host: Dr. Helga Sprocket*

*What this place teaches:*

**Dr. Helga Sprocket**: Last stop, the Exit Dock. Companies sail off to new owners: a bigger company, another fund, or the stock market.
**Dr. Helga Sprocket**: A fund must give the money back in a few years, so it counts how fast it grew, not just how much. That's IRR: the return per year.
**Gus**: So doubling in three years beats doubling in six.
**Dr. Helga Sprocket**: Precisely. Then the money goes back to investors, into the next fund, and the Loop starts again.

*After the case is solved, clicking the host:*

**Dr. Helga Sprocket**: Sold, signed, sailed. The money's on its way back around.

**Case brief (Pawprint Pantry):** Your client is the fund Loopstone Partners. Four years ago it put $100M into Pawprint Pantry, a pet food maker. A buyer now offers $250M for the fund's stake. The fund promised its investors about 20% a year. The partner, Helga, has asked whether to sell Pawprint Pantry now or hold it one more year.

*Case type: Exit decision*

#### The prompt

**Dr. Helga Sprocket**: The suitcases are packed. The company is packed. A buyer waits at the dock with $250M.
**Wren**: And if you wait a year?
**Dr. Helga Sprocket**: My spreadsheet says $290M. My spreadsheet is very optimistic. It wears sunglasses.

#### Objective

*Goal*

- ✓ decide whether to sell now or hold one more year
- find how to grow Pawprint Pantry's sales next year
  - **Gus**: Growing it was the Fix-Up Shop's job. Now it's when to sell.
- decide what higher price to ask the buyer for
  - **Dr. Helga Sprocket**: The offer is on the table.
  - **Gus**: The question is take it or wait.

*Metric*

- ✓ the fund's return, about 20% a year
- the biggest sale price, whenever it comes
  - **Gus**: More dollars later isn't better if it took too long. Time costs money.
- Pawprint Pantry's profit next year
  - **Gus**: A driver, not the goal. The fund cares about its own return.

*Choice*

- ✓ sell now, or hold one more year
- hold for another five years
  - **Dr. Helga Sprocket**: Nine years? The investors would visit me personally.
  - **Gus**: Compare the real choices: now or next year.
- sell on the day the price peaks
  - **Gus**: Nobody can time the peak. Compare the real choices.

**Wren**: So you want to know whether to take $250M for Pawprint Pantry now or hold one more year, judged by the fund's return of about 20% a year.
**Dr. Helga Sprocket**: Precisely. The suitcases are getting impatient.

#### Question Lanterns

- ✓ What does the extra year depend on?
  - **Dr. Helga Sprocket**: A new factory opening in March. Factories love being late.
- ✓ Who is the buyer, and is the offer firm?
  - **Dr. Helga Sprocket**: Mergeworth Foods. Cash, signed, ready. They want our pet food on their trucks.
- ✓ What happens to the money if we sell?
  - **Dr. Helga Sprocket**: It goes back to our investors, who put it into our next fund.
- How big is the pet food market?
  - **Gus**: Big. But the offer is already on the table. Size won't change it.
- Do pets like the food?
  - **Dr. Helga Sprocket**: Very much. My cat is a reference.
  - **Gus**: Sweet, and not the question.
- Can we get $300M?
  - **Gus**: Ask what you need to know, not for a wish.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What does selling now return? (multiple of money, return per year)
- ✓ What does one more year really add? (the $290M plan, return on the $250M)
- ✓ How sure is each path? (a firm offer vs the factory, the market)
- ✓ Could another buyer pay more? (synergies, other funds, timing)
- How do we grow pet food sales? (new flavors, new stores)
  - **Gus**: That's the next owner's job now.
- Should the fund keep it forever? (yearly dividends)
  - **Dr. Helga Sprocket**: Forever is not on the menu.
  - **Gus**: A fund has to give the money back.
- What do pets want to eat? (taste tests)
  - **Dr. Helga Sprocket**: Everything. Always.
  - **Gus**: Not a selling question.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What does selling now return?
- ~ What does one more year really add?
  - **Gus**: That's the comparison. Know today's return first, so you have something to compare.
- Could another buyer pay more?
  - **Gus**: Mergeworth's offer is firm. First see whether it's good enough.

*What's your hypothesis?*

- ✓ Sell now: the extra year adds too little for its risk
- Hold: $290M is more than $250M, so waiting a year wins
  - **Gus**: More dollars, but a year later and less sure. Compare the yearly return.
- Hold until some buyer offers a round $300M
  - **Gus**: Waiting for a round number isn't a plan.

#### Drive the case

*Data card:* The fund put in $100M four years ago. Today's offer: $250M, firm, in cash. Next year: $290M if the factory opens on time, $240M if it's late.

*So what?*

- ✓ Waiting turns $250M into $290M at best, just 16%, under the 20% target. And the factory may be late.
- Waiting adds $40M, which is 40% more on the fund's $100M. That beats 20%, so hold another year.
  - **Gus**: The fund doesn't have $100M at stake now. It has the $250M it could take today.
- Holding makes 2.9x the money instead of 2.5x. A higher multiple of money means holding is better.
  - **Gus**: The multiple goes up, but it took a year longer. Per year, the return falls.

*Math: Today's offer is $250M. Next year it might be $290M. What return does that extra year earn?*

- ✓ 16%
- 29%
- 40%

#### Close

*Your recommendation*

- ✓ Sell to Mergeworth now. $100M became $250M in 4 years, about 26% a year. Waiting earns at most 16% on $250M, under the 20% target, and a late factory makes it worse. Sign while the offer is firm.
- Hold one more year. $290M is $40M more, and 2.9x beats 2.5x, so investors get more money back. The risk is the factory, so put an extra manager on the factory to make sure it opens in March.
  - **Gus**: More dollars, but less per year, and only if the factory is on time.
- Sell, but first run a six-month auction to get other funds bidding above $250M, then take the highest bid. The risk is Mergeworth walking away, so ask them politely to wait until the auction is over.
  - **Dr. Helga Sprocket**: Mergeworth pays for synergies. Nobody else will.
  - **Gus**: Six months of shopping is a hold in disguise, and the firm buyer may walk.

**Dr. Helga Sprocket**: Sold! The suitcases sail tonight.
**Gus**: And the money goes back to the investors.
**Dr. Helga Sprocket**: Who give it to us for the next fund. Around we go.

#### The Partner's debrief

**Dr. Helga Sprocket**: What if the factory opens early?
**Wren**: Then Mergeworth enjoys it. Part of that is already in their price.

#### Hints

1. Helga's spreadsheet wears sunglasses.
2. Compare the return per year, not just the total.
3. What does the extra year earn on the $250M you could take today?

*Every case solved:*

**Plum**: Every station's unstuck! The Deal Express is running, and the investment committee just boarded.
**Gus**: Click Plum when you're ready to pitch the whole Loop.

### Finale: The Committee Ride

*(narration)*: The Deal Express rolls out. In the dining car sits the investment committee: Okafor, and a vending machine.
**Vending Oracle**: I am an independent director.
**Okafor**: Four stops. Four pitches. One line each. Then tell me what makes the Loop go round.

**Okafor**: The Auction Hall. Should Mergeworth buy Crunchwell at a 40% premium?

*Pitch 1 of 4 (The Auction Hall)*

- ✓ No. Net synergies cover only about $150M of a $400M premium.
- Yes. Revenue synergies in the snack aisle will fill the gap.
  - **Okafor**: Uncertain synergies don't fill a known hole.
- No. Never pay any premium over a company's value alone.
  - **Vending Oracle**: It depends.
  - **Gus**: Real synergies justify some premium.

**Okafor**: My own Vault. StrideWell at 10x EBITDA?

*Pitch 2 of 4 (The Vault)*

- ✓ Not at 10x. A Medicare cut breaks it, but 8x still works.
- Yes at 10x. The base case returns 3.0x, over target.
  - **Okafor**: The base case assumes flat rates.
  - **Gus**: The cut breaks it.
- Walk away. Clinics are a bad deal at any price.
  - **Okafor**: At 8x the downside still works.
  - **Gus**: Price fixes this one.

**Okafor**: The Fix-Up Shop. How does Bunchberry reach $30M?

*Pitch 3 of 4 (The Fix-Up Shop)*

- ✓ Lift the weak shops, bake more, and bolt on cheap chains.
- Paint the shops gold so a buyer pays 14x.
  - **Okafor**: I buy profit, not paint.
- Buy ten small chains on borrowed money.
  - **Okafor**: And when a bad year comes?
  - **Gus**: The debt bites.

**Okafor**: The Exit Dock. Sell Pawprint Pantry, or hold?

*Pitch 4 of 4 (The Exit Dock)*

- ✓ Sell now. One more year earns only 16%, under the 20% target.
- Hold. $290M next year beats $250M today.
  - **Okafor**: A year later, and less sure.
  - **Gus**: Per year, it's worse.
- Shop it around for six months for a higher bid.
  - **Okafor**: And lose the firm buyer?

*Last question. What makes the whole Loop go round?*

- ✓ Buy at a price the plan supports, make the company truly better, and sell when waiting stops paying.
- Borrow as much as you can, because debt makes every deal bigger and every return higher.
  - **Okafor**: Debt makes losses bigger too.
  - **Gus**: Leverage helps only if the company can pay it.
- Win every auction, because owning more companies always means more profit for the fund.
  - **Vending Oracle**: It depends.
  - **Okafor**: Overpay at the auction and the Loop never closes.

**Okafor**: Bought right. Fixed for real. Sold on time. Approved.
**Vending Oracle**: It depends. But yes.
*(narration)*: The Deal Express toots twice and sets off around the Loop again.
**Plum**: Buyout Bay is back on track! Come back any time. There's always another lap.

## 12. Pillwater Valley: the Pharmaceutical world

*The Pipeline: lab, trials, toll bridge, cliff*

### Pillwater HQ (the world's HQ)

**Dr. Helga Sprocket**: Wren! Gus! Welcome to Pillwater Valley. I'm Dr. Helga. I keep count of the boats.
**Dr. Helga Sprocket**: Every boat on this river is a new medicine. They launch up at the spring, and they sail down The Pipeline to the sea.
**Gus**: That's a lot of boats up there.
**Dr. Helga Sprocket**: Thousands of ideas start at the spring. Gates along the river stop the ones that don't work. About one in ten that start trials reaches the pharmacy.
**Dr. Helga Sprocket**: So the few winners have to pay for all the losers. And they have to do it fast.
**Wren**: Why fast?
**Dr. Helga Sprocket**: The patent. It's a clock. While it runs, nobody can copy your medicine. When it stops, the river ends in a cliff.
**Dr. Helga Sprocket**: Okafor sails in at sundown, looking for a river to invest in. Every stop is stuck. Start at the spring and float down.

### Discovery Spring (Investment)

*Host: Moss*

*What this place teaches:*

**Moss**: The top of The Pipeline! Every boat starts here as an idea in a beaker.
**Moss**: Most of them sink. So a drug isn't worth its prize. It's worth its prize times its chance of getting there.
**Gus**: Worth if it wins, times the chance it wins.
**Moss**: That's called risk-adjusted value. I could hug it.

*After the case is solved, clicking the host:*

**Moss**: The bone drug has sailed. Four in ten. I've stopped rounding it to five.

**Case brief (Sniffle & Co):** Your client is Sniffle & Co, a small drug company with two drug ideas ready for clinical trials: a hay fever pill and a drug for a rare bone disease. It has $150M, enough to put only one of them through trials. The CEO has asked which one to fund before the board meets next month.

*Case type: Investment*

#### The prompt

**Moss**: Hay fever! Millions of people sneeze! The pill would be worth two billion dollars! Fund it, obviously.
**Wren**: If it works.
**Moss**: Well. Yes. If. I hadn't calculated the 'if'. I calculate everything, so that's awkward.

#### Objective

*Goal*

- ✓ pick which of the two drugs to put through trials with the $150M
- find a way to raise enough money to put both drugs through trials
  - **Gus**: Nice dream. The CEO has $150M and asked us to pick one.
- invent a third drug that's better than both
  - **Moss**: I'd need a third spring.
  - **Gus**: Choose between the two you have.

*Metric*

- ✓ what each drug is worth, allowing for its chance of failing
- what each drug would earn over its whole patent if it succeeds
  - **Gus**: Most drugs fail. A prize you probably won't win isn't worth its full size.
- how many patients each drug could help
  - **Gus**: It matters, but the CEO needs which bet is worth the money.

*Timeframe*

- ✓ before the board meets next month
- once the trials show which drug works
  - **Moss**: That's years! And we can only afford one trial.
  - **Gus**: We decide before we know. That's the job.
- by the end of the decade
  - **Gus**: The board meets next month. Listen for the deadline.

**Wren**: So you can fund only one drug's trials with your $150M, and you want to know which is the better bet, counting the chance it fails, before the board meets next month.
**Moss**: Counting the chance. Yes. My favorite kind of counting.

#### Question Lanterns

- ✓ How often does a drug like each one succeed?
  - **Moss**: Hay fever pills have lots of rivals and fail a lot. About 1 in 10 make it. Our bone drug fixes a known gene. More like 4 in 10.
- ✓ What does each trial cost?
  - **Moss**: The hay fever trials need thousands of sneezers: $150M. The bone drug needs a few hundred patients: $100M.
- ✓ What's each one worth if it works?
  - **Moss**: Hay fever: $2B of profit over its patent. The bone drug: $800M. Fewer patients, but no rivals.
- What makes people sneeze?
  - **Moss**: Pollen. And pepper. And cats.
  - **Gus**: Doesn't tell us which bet to make.
- What do our rivals' stock prices look like?
  - **Gus**: That's their business. We're picking between our two drugs.
- Which drug do you like more?
  - **Moss**: The sneezy one!
  - **Gus**: That's a feeling. Ask for what you need to compare them.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What is each drug worth if it works? (patients, price, years of patent left)
- ✓ How likely is each to make it through trials? (success rates, rivals, the science)
- ✓ What does each cost to get there? (trial size, years, cash)
- ✓ What else could change the bet? (rival drugs, partners who'd share the cost)
- How do we market the winner? (ads, salespeople)
  - **Gus**: That's years away. First pick which one sails.
- How do we cut lab costs? (cheaper beakers)
  - **Moss**: These beakers are very reasonably priced!
  - **Gus**: Small costs. The big question is which bet.
- How does the immune system work? (biology)
  - **Gus**: Fascinating, but it fits inside 'how likely is it to work.'

#### Plant your flag

*Which bucket do you start with?*

- ✓ How likely is each to make it through trials?
- ~ What is each drug worth if it works?
  - **Gus**: Fine, but the big prize is what's fooling Moss. Check the odds first.
- What else could change the bet, like rivals or partners?
  - **Gus**: That's the last check, once you know which bet looks better.

*What's your hypothesis?*

- ✓ The bone drug is the better bet, because it's far more likely to work
- The hay fever pill wins, because its prize is more than twice as big
  - **Gus**: A big prize with small odds can be worth less than a smaller sure-ish thing.
- It's a coin flip, so fund whichever is cheaper
  - **Gus**: It's not a coin flip. Moss just told you the odds are very different.

#### Drive the case

*Data card:* Hay fever pill: worth $2B if it works, 1 in 10 chance, $150M of trials. Bone drug: worth $800M if it works, 4 in 10 chance, $100M of trials.

*So what?*

- ✓ Allowing for the odds, the hay fever pill is worth $200M and the bone drug $320M. The bone drug wins.
- The hay fever pill is worth $2B and the bone drug $800M, so the hay fever pill wins, and easily.
  - **Gus**: Only if both are sure to work. Nine in ten hay fever pills don't.
- The bone drug only has a 4 in 10 chance, so it's more likely to fail than to work. Fund neither drug.
  - **Gus**: Every drug is a long shot. Compare the bets, don't skip them.

*Math: The bone drug is worth $800M if it works, and has a 4 in 10 chance. What is it worth, allowing for the risk?*

- $80M
- ✓ $320M
- $800M

#### Close

*Your recommendation*

- ✓ Fund the bone drug. Allowing for the odds, it's worth $320M for $100M of trials, while the hay fever pill is worth $200M for $150M. It also leaves $50M spare. The risk is the trial failing anyway, so offer the hay fever pill to a partner.
- Fund the hay fever pill. If it works it's worth $2B, more than twice the bone drug, and millions of people sneeze every spring. The risk is that 9 in 10 fail, so run a small trial first and stop it early if the pill isn't working out.
  - **Gus**: Allowing for the odds, it's worth $200M for $150M of trials. The bone drug is the better bet.
- Fund neither. Both drugs are more likely to fail than to work, so the $150M is safer kept in the bank for now. The risk is the company having nothing new to sell, so license in a drug that's already been approved somewhere else.
  - **Gus**: Every drug is a long shot. That's the business. The bone drug's odds are worth paying for.

**Moss**: Three hundred and twenty million. Exactly. I love an 'if' with a number on it.
**Gus**: The sneezers will have to wait.

#### The Partner's debrief

**Moss**: What if the bone drug fails?
**Wren**: Then we lost $100M on the best bet we had. That's why we pick by odds, not by prize size.

#### Hints

1. Moss is dazzled by the bigger prize.
2. Most drugs fail. Multiply the prize by the chance of winning it.
3. Then compare each bet with what its trials cost.

### Trial Locks (Operations)

*Host: Fizz*

*What this place teaches:*

**Fizz**: The Trial Locks! Three gates. Each one tests the drug on more people: a few, then hundreds, then thousands.
**Fizz**: Each gate takes years and costs more than the last. And the patent clock started back at the spring.
**Gus**: So every month in the locks is a month less to sell it with no copycats.
**Fizz**: Exactly. Here, slow is expensive.

*After the case is solved, clicking the host:*

**Fizz**: Forty clinics, a hundred patients a month. The gates are opening twice as fast.

**Case brief (Pebble Pharma):** Your client is Pebble Pharma. Its migraine pill is in its last big trial, which needs 2,000 patients, but they're signing up slowly. Every month of delay is a month less of patent protection, worth $25M in sales. The CEO has asked how to finish the trial sooner without changing its safety rules.

*Case type: Operations*

#### The prompt

**Fizz**: The trial is slow AND expensive! Biggest cost is paying the trial clinics. I say we pay them less. Problem solved!
**Wren**: Would paying them less make it faster?
**Fizz**: It would make it... cheaper. Faster is a different lever. I see that now.

#### Objective

*Goal*

- ✓ find how to finish the trial sooner
- find how to cut the trial's cost
  - **Fizz**: That was my plan!
  - **Gus**: The CEO asked for sooner. Cheaper and slower loses patent months.
- decide whether to stop the trial and start a new drug
  - **Gus**: The pill is in its last trial. The question is speed, not quitting.

*Metric*

- ✓ months saved, each worth $25M in sales
- the trial's total cost, as low as possible
  - **Gus**: Cost matters, but each month of delay costs more than most savings.
- how many clinics run the trial
  - **Gus**: Clinics are a lever, not the goal.

*Constraint*

- ✓ no changes to the trial's safety rules
- no extra money can be spent
  - **Gus**: Nobody said that. A month is worth $25M; spending to save months may pay.
- the trial can use fewer than 2,000 patients
  - **Gus**: That would change the trial. The safety rules stay.

**Wren**: So you want the trial finished sooner, since each month is worth $25M of patent sales, without changing its safety rules.
**Fizz**: Faster, not cheaper. Writing it on my hand.

#### Question Lanterns

- ✓ Why are patients signing up slowly?
  - **Fizz**: Only 20 clinics run the trial, all in big cities. Most migraine patients live far away and won't drive two hours with a headache.
- ✓ How many sign up each month now?
  - **Fizz**: About 50 a month across all 20 clinics. Each one gets two or three.
- ✓ What would one more clinic cost?
  - **Fizz**: About $2M to set up and run. Each new clinic signs up about as many as the old ones.
- How does a migraine pill work?
  - **Fizz**: It tells your head to stop shouting.
  - **Gus**: Nice. Doesn't speed up the trial.
- Can we skip the trial?
  - **Gus**: No trial, no approval, no sales. The trial is the gate.
- What color should the pill be?
  - **Fizz**: Purple.
  - **Gus**: Decide that after it's approved.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Where is the bottleneck? (sign-ups, clinic visits, data checks)
- ✓ How do we get more patients in? (more clinics, closer clinics, home visits)
- ✓ What is a month saved worth vs what the fix costs? (patent months, clinic costs)
- ✓ What could go wrong? (safety rules, data quality, rival drugs)
- How do we pay clinics less? (renegotiate fees)
  - **Fizz**: My favorite!
  - **Gus**: Cheaper isn't sooner. It might even be slower.
- Should we make a migraine app too? (new products)
  - **Gus**: A new business. First get this pill through the lock.
- How do migraines start? (the science)
  - **Gus**: The science is done. The trial is the problem.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Where is the bottleneck?
- ~ How do we get more patients in?
  - **Gus**: Probably right, but prove sign-ups are the bottleneck first.
- What could go wrong?
  - **Gus**: Check the risks once you have a fix to check.

*What's your hypothesis?*

- ✓ Sign-ups are the bottleneck, and more clinics near patients would fix it
- The clinics are too expensive, and paying less would free up money
  - **Gus**: That's a cost fix for a speed problem.
- The trial is too big, and fewer patients would finish it sooner
  - **Gus**: That changes the trial. The safety rules stay as they are.

#### Drive the case

*Data card:* 20 clinics sign up 50 patients a month. The trial needs 2,000. Each extra clinic costs $2M and signs up about as many as the others. A month of delay costs $25M of protected sales.

*So what?*

- ✓ At 50 a month it takes 40 months. Twenty more clinics, for $40M, would double sign-ups and halve the wait.
- Clinics cost $2M each, so the cheapest plan is to keep the 20 we have and simply wait the 40 months.
  - **Gus**: Cheapest on paper. Each of those months costs $25M of patent.
- Adding clinics costs money, so pay patients to drive the extra miles to the 20 clinics we already have.
  - **Gus**: With a headache, two hours each way? Bring the clinics to them.

*Math: The trial needs 2,000 patients. More clinics would raise sign-ups from 50 to 100 a month. How many months would that save?*

- 10 months
- ✓ 20 months
- 40 months

#### Close

*Your recommendation*

- ✓ Add 20 clinics in the towns where patients live. For $40M, sign-ups double to 100 a month, cutting the trial from 40 to 20 months and saving 20 months of patent worth about $500M. The risk is new clinics making mistakes, so train them first.
- Pay the 20 clinics 10% less and use the savings to advertise the trial on the radio. That cuts cost and brings in more patients at the same time. The risk is some clinics leaving the trial, so offer them a bonus for every patient instead.
  - **Gus**: Patients aren't missing because nobody heard of it. They live too far from the clinics.
- Keep the trial as it is. It finishes in 40 months, and adding clinics would cost $40M for a drug that might still fail. The risk is losing patent time, so file for a longer patent once the pill is approved.
  - **Gus**: $40M to save 20 months worth $25M each is a bargain. And you can't just ask for a longer patent.

**Fizz**: Spend forty to save five hundred. That's my kind of lever.
**Gus**: Faster, not cheaper. It's still on your hand.

#### The Partner's debrief

**Fizz**: What if the new clinics are slower than the old ones?
**Wren**: Then we add home visits by nurses too. We'll watch sign-ups every month.

#### Hints

1. Fizz wants cheaper. The CEO wants sooner.
2. Find the bottleneck: is it clinics, patients or paperwork?
3. What is a month worth, and what does a clinic cost?

### The Toll Bridge (Pricing)

*Host: Quill*

*What this place teaches:*

**Quill**: You made it through the locks! The drug is approved. Now it has to cross the Toll Bridge.
**Quill**: Patients rarely pay the whole price. Insurers do. They decide which medicines they'll pay for, and how much.
**Gus**: So the price has to make sense to the insurer, not just to us.
**Quill**: Yes! Price it by what it's worth to them, and they open the gate.

*After the case is solved, clicking the host:*

**Quill**: Three insurers signed! I said yes to all of them. That was the right yes.

**Case brief (Bramblegene):** Your client is Bramblegene. Its new one-time shot cures Wobble Fever, a rare disease that 2,000 people have. Today insurers pay $50K a year per patient to treat it, for life. The shot launches in six months, and the CEO has asked what price to ask insurers to pay.

*Case type: Pricing*

#### The prompt

**Quill**: Should we charge a million dollars? Yes! Should we charge a thousand, so everyone can have it? Also yes!
**Wren**: Who actually pays?
**Quill**: The insurers. They pay the toll so patients can cross. And they're very grumpy about tolls.

#### Objective

*Goal*

- ✓ set the price to ask insurers to pay for the shot
- set the price patients pay at the pharmacy counter
  - **Gus**: Insurers pay almost all of it. They're the ones we're pricing for.
- decide whether to sell the shot at all
  - **Quill**: Of course we're selling it!
  - **Gus**: The question is the price.

*Metric*

- ✓ money earned, with insurers still agreeing to pay
- the highest price we can name
  - **Gus**: If insurers refuse, nobody gets the shot and we earn nothing.
- the number of shots given in the first month after launch
  - **Gus**: Nice to have. A price that earns money and gets paid for is the goal.

*Timeframe*

- ✓ before launch, in six months
- after a year of sales, once we see demand
  - **Gus**: Insurers need a price before the first shot. That's in six months.
- this week, before the shot is finished
  - **Gus**: Launch is in six months. Use the time to get it right.

**Wren**: So you want the price to ask insurers for the Wobble Fever shot, one that earns money and that they'll still pay, set before launch in six months.
**Quill**: Yes! And also... yes.

#### Question Lanterns

- ✓ How long do patients need today's treatment?
  - **Quill**: About 20 more years each, at $50K a year. Every year, forever. Well, for 20 years.
- ✓ What does one shot cost us to make?
  - **Quill**: About $40K. Making it is tricky. Inventing it cost much more.
- ✓ What do insurers worry about?
  - **Quill**: Paying a huge bill all at once. And paying for a cure that stops working in year three.
- How does the shot work?
  - **Quill**: It fixes the wobble!
  - **Gus**: Great science. Doesn't set the price.
- What do hay fever pills cost?
  - **Gus**: A different disease with lots of rivals. Compare with what Wobble Fever costs today.
- Can we charge whatever we want?
  - **Quill**: Yes!
  - **Gus**: Only if someone pays. Ask what they'd pay.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What is the cure worth to insurers? (treatment costs it ends: the ceiling)
- ✓ What does it cost us? (making each shot, paying back the research: the floor)
- ✓ What will insurers accept? (budgets, paying all at once, proof it lasts)
- ✓ How else could they pay? (pay over years, money back if it stops working)
- What do other cures cost? (any famous drug price)
  - **Gus**: Other diseases, other value. Start from what this one costs today.
- How do we sell more shots? (more patients)
  - **Gus**: There are 2,000 patients. The price is the question.
- How do we make the shot cheaper? (factories)
  - **Quill**: Cheaper shots! Yes!
  - **Gus**: Good later. It fits in 'what does it cost us.'

#### Plant your flag

*Which bucket do you start with?*

- ✓ What is the cure worth to insurers?
- ~ What does each shot cost us to make?
  - **Gus**: That's the floor, and it's far below the value. Start with the ceiling.
- How else could insurers pay for it?
  - **Gus**: Payment terms come once you know the price range.

*What's your hypothesis?*

- ✓ The cure saves insurers a lot, so price below that, paid over time
- Price at what the shot costs to make, plus a fair margin on top
  - **Gus**: That ignores years of research, and what the cure is worth.
- Price at the full lifetime cost of the treatment it replaces
  - **Gus**: Then insurers save nothing by switching. Leave them part of the value.

#### Drive the case

*Data card:* Today's treatment: $50K a year for about 20 years per patient. One shot costs $40K to make. Insurers say they can't pay more than $300K at once for any patient.

*So what?*

- ✓ The cure saves insurers $1M a patient, but they can't pay it at once. Price below $1M and spread it out.
- Insurers can't pay more than $300K at once, so $300K is the highest price we could ever charge.
  - **Gus**: That's a limit on one payment, not the price. Spread it out.
- It costs $40K to make, so $100K is already a big profit. Price it there and keep things nice and simple.
  - **Gus**: That gives away most of what it's worth, and doesn't pay back the research.

*Math: Insurers pay $50K a year for about 20 years to treat each patient today. What does that add up to?*

- $100K
- ✓ $1M
- $10M

#### Close

*Your recommendation*

- ✓ Ask $600K per patient, paid as $120K a year for five years, with money back if the cure stops working. It saves insurers $400K against today's $1M, and each payment stays under $300K. The risk is insurers still saying no, so start with the biggest one.
- Ask $1M per patient, the full cost of today's treatment, because the cure is worth exactly that to insurers. Paid up front, it brings in $2B from 2,000 patients. The risk is pushback, so offer a small discount to the first insurers who sign.
  - **Gus**: Insurers save nothing at $1M, and they can't pay it all at once.
- Ask $100K per patient. It costs $40K to make, so we still earn $60K each, and insurers will say yes right away because it's far below today's costs. The risk is a thin margin, so ask for a higher price in a few years.
  - **Gus**: That leaves most of the value on the table, and prices rarely go up later.

**Quill**: Six hundred thousand, five payments, money back if it wobbles. Yes!
**Gus**: Finally, a yes I agree with.

#### The Partner's debrief

**Quill**: What if the cure stops working after ten years?
**Wren**: Then the insurer already paid less than ten years of the old treatment. They still win.

#### Hints

1. Quill says yes to every price.
2. What does the cure save insurers? That's the ceiling.
3. Insurers can't pay $300K at once. Can they pay over time?

### The Patent Cliff (M&A)

*Host: Duke Mergeworth*

*What this place teaches:*

**Duke Mergeworth**: The end of the river. The Patent Cliff. Lovely view. Terrible fall.
**Duke Mergeworth**: When a patent ends, anyone can copy the pill. Those grey boats down there are generics, sold for pennies.
**Gus**: So sales fall off the cliff, and you need new boats coming down the river before then.
**Duke Mergeworth**: Or you buy someone else's boat. Which is my favorite hobby.

*After the case is solved, clicking the host:*

**Duke Mergeworth**: Fernleaf said yes. The cake is on hold until the trial. A delicious kind of waiting.

**Case brief (Mergeworth Medicines):** Your client is Mergeworth Medicines. Its sleep pill earns $1B of profit a year, but the patent ends in 2 years, and then copycat generics will take most of its sales. The CEO wants to buy Fernleaf Bio, a small drug company, for $4B, and has asked whether it's a good deal.

*Case type: M&A*

#### The prompt

**Duke Mergeworth**: Fernleaf Bio! Shiny labs! A drug in its last trial! Four billion dollars! I've already ordered the cake.
**Wren**: What happens if the drug fails its trial?
**Duke Mergeworth**: Then the cake would be... less festive.

#### Objective

*Goal*

- ✓ decide whether buying Fernleaf Bio for $4B is a good deal
- find how to stop generics copying the sleep pill
  - **Gus**: Patents end. That's the rule. The question is the deal.
- find the biggest drug company Mergeworth could afford to buy
  - **Duke Mergeworth**: Bigger is shinier!
  - **Gus**: We were asked about one company at one price.

*Metric*

- ✓ whether Fernleaf is worth more to us than the $4B
- whether Fernleaf replaces the whole $1B of lost profit
  - **Gus**: Nice if it does, but a deal can be good without filling the whole hole.
- how many drugs Mergeworth owns after the deal
  - **Gus**: Counting drugs isn't value. Compare worth with price.

*Timeframe*

- ✓ before the patent ends in 2 years
- after Fernleaf's trial results come in
  - **Duke Mergeworth**: Then everyone will want it!
  - **Gus**: The price would jump. We decide now.
- within 10 years
  - **Gus**: The cliff is 2 years away. That's the clock.

**Wren**: So you want to know whether buying Fernleaf Bio for $4B is worth it, before the sleep pill's patent ends in 2 years.
**Duke Mergeworth**: And whether I can keep the cake.

#### Question Lanterns

- ✓ How likely is Fernleaf's drug to pass its trial?
  - **Duke Mergeworth**: My scientists say 60%. Last trials are kinder than first ones.
- ✓ What is the drug worth if it's approved?
  - **Duke Mergeworth**: About $5B of profit over its patent. It treats sore joints, and lots of people have those.
- ✓ What would we add that Fernleaf can't do alone?
  - **Duke Mergeworth**: Our salespeople already visit every joint doctor. They'd sell it faster. Worth about $500M more.
- Why is Fernleaf's lab so shiny?
  - **Duke Mergeworth**: Polish. Lots of polish.
  - **Gus**: Shiny isn't value.
- Can we make the sleep pill's patent longer?
  - **Gus**: No. The clock runs out, and generics sail in. That's why we're here.
- What flavor is the cake?
  - **Duke Mergeworth**: Lemon.
  - **Gus**: Ask about the deal, not dessert.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What is Fernleaf worth on its own? (the drug's value, its chance of passing)
- ✓ What can we add? (our salespeople, our factories: the synergies)
- ✓ Is the $4B price below that? (worth vs price, how to pay)
- ✓ Does it help the cliff? (timing of launch, other options to fill the gap)
- How shiny is Fernleaf's lab? (buildings, equipment)
  - **Duke Mergeworth**: Very!
  - **Gus**: Buildings aren't why anyone buys a drug company.
- How do we stop generics? (lawsuits, lobbying)
  - **Gus**: The patent ends. Plan for it instead of fighting it.
- What should we name the merged company? (branding)
  - **Gus**: Decide whether to buy before you print the logo.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What is Fernleaf worth on its own?
- ~ Is the $4B price below that?
  - **Gus**: That's the test, but you need the worth before you can compare.
- Does it help with the patent cliff?
  - **Gus**: Only matters if the deal is worth doing. Value first.

*What's your hypothesis?*

- ✓ With trial risk, $4B is too much, unless part is paid only if it works
- The drug is worth $5B if approved, so paying $4B for it is a bargain
  - **Gus**: Only if it passes. There's a 40% chance it doesn't.
- Any deal is good, because the patent cliff is coming in 2 years
  - **Gus**: Panic is how people overpay. The cliff doesn't change what Fernleaf is worth.

#### Drive the case

*Data card:* Fernleaf's drug: worth $5B if approved, 60% chance. Our salespeople add $500M of value if it's approved. Fernleaf's owners want $4B.

*So what?*

- ✓ Allowing for the odds it's worth about $3.3B to us, below $4B. Pay part only if the drug passes.
- With our salespeople it's worth $5.5B, so $4B leaves $1.5B of value. Buy it today, before rivals do.
  - **Gus**: That's if it passes. Multiply by the 60% chance first.
- It's worth less than $4B, so walk away and let the sleep pill fall off the cliff.
  - **Gus**: Walking away leaves the cliff. Change how you pay instead.

*Math: Mergeworth pays $2.5B now and $1.5B more only if the drug passes (a 60% chance). Allowing for the odds, what does it expect to pay?*

- $3.1B
- ✓ $3.4B
- $4B

#### Close

*Your recommendation*

- ✓ Buy Fernleaf, but not for $4B up front. Offer $2.5B now and $1.5B more if the drug passes. That's about $3.4B expected, close to its $3.3B risk-adjusted worth, and Fernleaf still gets $4B if it works. The risk is Fernleaf saying no, so ask early.
- Buy Fernleaf for the full $4B today. The drug is worth $5B, plus $500M from our salespeople, so we make $1.5B and fill most of the $1B profit gap. The risk is a rival bidding more, so sign before the trial results are out.
  - **Gus**: Those numbers assume the drug passes. Four times in ten it doesn't.
- Don't buy Fernleaf. It's worth about $3.3B allowing for the odds, less than the $4B asked. Instead cut costs by $1B a year to protect profit after the cliff. The risk is fewer new drugs later, so restart research once the cuts are done.
  - **Gus**: Cutting can't replace a pipeline. A better price beats walking away.

**Duke Mergeworth**: Pay if it works. Like a cake I only pay for if it's delicious.
**Gus**: That's... actually exactly right.

#### The Partner's debrief

**Duke Mergeworth**: What if Fernleaf wants all $4B up front?
**Wren**: Then we walk. At that price we'd pay for a 100% chance and only get 60%.

#### Hints

1. The Duke loves shiny things. Drugs in trials can fail.
2. Multiply what the drug is worth by its chance of passing.
3. Could Mergeworth pay part of the price only if it works?

*Every case solved:*

**Dr. Helga Sprocket**: Every stop on the river is moving again! And there's Okafor's boat at the dock.
**Gus**: Click Helga when you're ready to pitch the whole Pipeline.

### Finale: Sundown at the Dock

*(narration)*: The sun sets on the river. A sleek boat bumps the dock. Okafor steps off with a spreadsheet.
**Okafor**: Four stops on the river. One sentence each. Then tell me the exit.

**Okafor**: The spring. Which of Sniffle's drugs gets the money?

*Pitch 1 of 4 (Discovery Spring)*

- ✓ The bone drug: a 4 in 10 shot worth $320M, for $100M of trials.
- The hay fever pill: a $2B prize, the biggest on the river.
  - **Okafor**: And the odds?
  - **Gus**: One in ten. That makes it $200M.
- Neither. Both are more likely to fail than to work.
  - **Okafor**: Then there's no river.
  - **Gus**: Every drug is a long shot. Pick the best bet.

**Okafor**: The locks. Why fund Pebble's trial clinics?

*Pitch 2 of 4 (Trial Locks)*

- ✓ $40M of new clinics saves 20 months of patent, worth $500M.
- Paying clinics less makes the trial cheaper.
  - **Okafor**: Cheaper and slower?
  - **Gus**: Each slow month costs $25M.
- A smaller trial finishes sooner.
  - **Okafor**: And breaks the rules.
  - **Gus**: The safety rules stay.

**Okafor**: The bridge. How does Bramblegene get paid?

*Pitch 3 of 4 (The Toll Bridge)*

- ✓ $600K a patient over five years, money back if the cure fails.
- $1M a patient up front, the full lifetime cost.
  - **Okafor**: Insurers can't pay that at once.
  - **Gus**: And they save nothing.
- $100K a patient, so insurers say yes fast.
  - **Okafor**: Fast and cheap.
  - **Gus**: It gives away most of the value.

**Okafor**: The cliff. Should Mergeworth buy Fernleaf?

*Pitch 4 of 4 (The Patent Cliff)*

- ✓ Yes: $2.5B now, $1.5B more only if the drug passes.
- Yes: the full $4B today, before anyone else bids.
  - **Okafor**: For a 60% chance?
  - **Gus**: That's paying for a sure thing.
- No: cut $1B of costs instead.
  - **Okafor**: Then what comes down the river next?

*Last question. What ties the whole Pipeline together?*

- ✓ Most drugs fail, so the few winners must pay for all the losers before the patent clock runs out.
- Drugs cost little to make, so every drug that reaches the pharmacy is pure profit.
  - **Okafor**: And the thousand boats that sank?
  - **Dr. Helga Sprocket**: Someone paid for every one of them.
- The only gate that matters is approval. After that the money flows forever.
  - **Okafor**: Until the cliff.
  - **Duke Mergeworth**: It's a very steep cliff.

**Okafor**: Odds, speed, price, and a plan for the cliff. That's an exit I like.
*(narration)*: Down the river, the lock gates swing open one by one, and a little capsule boat sails all the way to the sea.
**Dr. Helga Sprocket**: Pillwater Valley is flowing! Come back any time. There are always new boats at the spring.

## 13. Platter Bay: the Restaurant world

*The Big Plate: every dollar gets sliced*

### Barnaby's Kitchen (the world's HQ)

**Barnaby Bunch**: Wren! Gus! Welcome to Platter Bay. Tomorrow night is the Grand Tasting, and the Duke is coming to invest.
**Barnaby Bunch**: Except every kitchen on the plate is in a pickle. And not the tasty kind.
**Gus**: Then teach us fast. How does a restaurant make money?
**Barnaby Bunch**: Barely! A guest pays a dollar, and the dollar gets sliced up like a pie on this plate.
**Barnaby Bunch**: About 30 cents for food, 30 for the people who cook and serve it. Those two are called prime cost.
**Barnaby Bunch**: Then rent, lights, napkins... A good restaurant keeps maybe a nickel or a dime.
**Gus**: So we follow the dollar around the plate. In through the Dining Room, out through every slice. Click a wedge on the map.

### The Dining Room (Revenue growth)

*Host: Plum*

*What this place teaches:*

**Plum**: First slice! This is where the money comes in. Every dollar starts at a table.
**Plum**: Revenue is seats, times how many times each seat fills, times what each guest spends.
**Plum**: Filling a seat again is called a table turn. The guest's bill is the check.
**Gus**: So you can't add seats? Turn them faster, or make each check bigger.

*After the case is solved, clicking the host:*

**Plum**: Check with the coffee, juice with the pancakes. The line moves now!

**Case brief (Flapjack Junction):** Your client is Flapjack Junction, a 50-seat diner famous for weekend brunch. There's a line out the door every weekend, but brunch revenue has been flat for a year. The owner wants weekend brunch revenue up 20% by summer, in the same 50 seats, and has asked how.

*Case type: Revenue growth*

#### The prompt

**Plum**: Look at that line! People love us! So why is my money exactly the same as last year?
**Wren**: How many people in the line give up?
**Plum**: Lots. They leave sad. Some of them leave hungry. One left with a fork. I want it back.

#### Objective

*Goal*

- ✓ grow weekend brunch revenue in the seats we have
- open a second diner for the people in the line
  - **Plum**: In the same 50 seats, I said!
  - **Gus**: No new building. Grow inside this one.
- cut brunch costs so more money is left over
  - **Gus**: Costs aren't the question. The owner wants more revenue.

*Metric*

- ✓ weekend brunch revenue, up 20%
- the number of guests served, as many as possible
  - **Gus**: More guests helps, but revenue is the target. Bigger checks count too.
- how happy the guests are with their pancakes
  - **Plum**: They love them!
  - **Gus**: They already do. Revenue is the number.

*Constraint*

- ✓ the same 50 seats, no more tables
- no price changes on the brunch menu
  - **Gus**: Nobody said that. Keep it on the table.
- brunch only on weekends, never weekdays
  - **Gus**: It's already only brunch on weekends. The limit is the seats.

**Wren**: So you want weekend brunch revenue up 20% by summer, without adding a single seat.
**Plum**: And my fork back.

#### Question Lanterns

- ✓ How long does a table stay?
  - **Plum**: About 80 minutes. They eat, then they sit. And sit. And ask for more coffee.
- ✓ How long is brunch open?
  - **Plum**: Four hours, eight to noon. Then I lie down on a booth.
- ✓ What does a guest spend?
  - **Plum**: About $20. Almost nobody orders a side or a juice. We never ask.
- What's the secret pancake recipe?
  - **Plum**: Love. And butter. Mostly butter.
  - **Gus**: Delicious, but it won't move the number.
- Should we open on Mondays?
  - **Gus**: That's an answer, not a question. And the line is on weekends.
- How old is the diner?
  - **Gus**: History doesn't fill a seat.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Can each seat serve more guests? (table turns: how long guests stay, waits for the check)
- ✓ Can each guest spend more? (average check: sides, drinks, specials)
- ✓ How many guests are we losing? (the line, people who give up and leave)
- ✓ Can we use quiet hours better? (empty seats before or after the rush)
- Should we build a second diner? (new location, rent)
  - **Gus**: The owner said the same 50 seats. Squeeze these first.
- How do we cut food costs? (suppliers, waste)
  - **Gus**: That's profit, not revenue. A good question for the Pantry.
- How do we get more people to know about us? (ads, posters)
  - **Plum**: There's a line out the door!
  - **Gus**: Demand isn't the problem. Seats are.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Can each seat serve more guests?
- ~ Can each guest spend more?
  - **Gus**: Worth it, but the line says the seats are the bottleneck. Start there.
- Can we use quiet hours better?
  - **Gus**: The rush is the problem. Every seat is full and the line is long.

*What's your hypothesis?*

- ✓ Tables sit too long, so faster turns and add-ons get 20%
- Raise every price by 20% and the revenue follows
  - **Gus**: Maybe some, but that ignores the line. Those guests are money walking away.
- Brunch is full, so revenue can't grow without more seats
  - **Gus**: Full seats can still turn faster and sell more per guest.

#### Drive the case

*Data card:* 50 seats, 4 hours of brunch. Guests stay 80 minutes, so each seat turns 3 times. The average check is $20. Tables wait 15 minutes for the check. Only 1 guest in 10 orders a side.

*So what?*

- ✓ A sooner check could fit part of a 4th turn, and offering sides lifts the check.
- Guests stay 80 minutes because they love it, so rushing them would ruin the whole diner.
  - **Gus**: Nobody's rushing the eating. They're waiting 15 minutes for a check.
- Only 1 in 10 orders a side, so sides don't sell. Take them off the menu to save time.
  - **Gus**: They don't sell because nobody offers them. That's room to grow.

*Math: 50 seats each turn 3 times a brunch, and the average check is $20. What's the revenue per brunch?*

- $1,000
- ✓ $3,000
- $6,000

#### Close

*Your recommendation*

- ✓ Turn seats faster and lift the check. Bring the check with the last coffee to cut the 15-minute wait, adding part of a 4th turn, and offer a side or juice. Together that tops 20%. The risk is guests feeling rushed, so test it for two weekends.
- Raise every menu price by 20%. The line out the door proves guests would pay more, so revenue rises 20% with no change in how the diner runs. The risk is losing some regulars, so keep the classic pancake stack at its old price as a treat.
  - **Gus**: Some price rise could work, but the line is guests you're turning away. Fix the seats first.
- Add ten more seats by squeezing in small tables. More seats with the same 3 turns and $20 check means more revenue right away. The risk is a cramped room, so use the small tables only during the weekend rush and fold them away after.
  - **Plum**: I said the same 50 seats!
  - **Gus**: Listen for the constraint. No new tables.

**Plum**: Check with the coffee. Juice with the pancakes.
**Plum**: And the fork guy can come back. As a guest.

#### The Partner's debrief

**Plum**: What if guests feel rushed?
**Wren**: We never hurry the eating. We just stop the waiting at the end.

#### Hints

1. Plum has a line and the same money as last year.
2. Revenue is seats, times turns, times the check.
3. How long do tables wait after they've finished eating?

### The Pantry (Cost reduction)

*Host: Dr. Helga Sprocket*

*What this place teaches:*

**Dr. Helga Sprocket**: Second slice. Here the dollar leaves. Food goes in the pantry, cooks go in the kitchen.
**Dr. Helga Sprocket**: Food plus labor is prime cost. Keep it near 60 cents of every dollar, or there is nothing left.
**Gus**: And food you throw away still costs money.
**Dr. Helga Sprocket**: The bin is the most expensive guest in the building.

*After the case is solved, clicking the host:*

**Dr. Helga Sprocket**: The bin is almost empty. I check it every week. It fears me.

**Case brief (Bramble Burgers):** Your client is Bramble Burgers, a chain of 20 burger restaurants with $50M in sales a year. Its profit margin fell from 10% to 4% of sales in one year, while sales stayed flat. The CEO wants the margin back to 10% within a year, and has asked where the money went.

*Case type: Cost reduction*

#### The prompt

**Dr. Helga Sprocket**: Same customers. Same sales. Less money. Someone is stealing from my pantry and I will find them.
**Wren**: Did anything change on the menu?
**Dr. Helga Sprocket**: We added more burger sizes. Small, medium, large, huge and 'the Unstoppable.' Customers love choice.

#### Objective

*Goal*

- ✓ find where the money went and how to get it back
- find how to grow sales across the 20 restaurants
  - **Gus**: Sales are flat and fine. The money is leaking somewhere else.
- decide which of the 20 restaurants to close
  - **Dr. Helga Sprocket**: Close my restaurants?!
  - **Gus**: That's a fix before a diagnosis.

*Metric*

- ✓ profit margin, back to 10% of sales
- total sales across all 20 restaurants
  - **Gus**: Sales didn't fall. The margin did.
- customers served in each restaurant a week
  - **Gus**: Same customers, Helga said. Watch the margin.

*Timeframe*

- ✓ within a year
- by next month
  - **Gus**: The CEO said within a year. A fix that fast is usually a cut you regret.
- over the next five years
  - **Gus**: Too slow. The CEO said within a year.

**Wren**: So sales are flat but the margin fell from 10% to 4%, and you want to know where the money went and get back to 10% within a year.
**Dr. Helga Sprocket**: And who took it.

#### Question Lanterns

- ✓ Which costs grew?
  - **Dr. Helga Sprocket**: Food. The food bill is up. Rent is the same. Wages are the same.
- ✓ Did beef prices go up?
  - **Dr. Helga Sprocket**: A little. Five percent, the butcher says. He shrugged while saying it.
- ✓ How much food gets thrown away?
  - **Dr. Helga Sprocket**: More than before. Five sizes means five kinds of patty going stale in the fridge.
- Which burger is the most popular?
  - **Dr. Helga Sprocket**: The medium. Boring and beloved.
  - **Gus**: Nice to know, but it doesn't find the leak.
- Should we raise prices?
  - **Gus**: That's a fix. Find what broke first.
- How do other chains advertise?
  - **Gus**: Sales are fine. Advertising won't find a cost leak.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Which costs rose? (food, labor, rent, as a share of sales)
- ✓ Is it the price of food or how much we use? (beef prices vs portions and waste)
- ✓ What did we change? (the new burger sizes, recipes, suppliers)
- ✓ Is it every restaurant or a few? (compare the 20 kitchens)
- How do we get more customers? (ads, deals, new menu items)
  - **Gus**: Sales are flat and fine. This is a cost problem.
- Should we open more restaurants? (new cities)
  - **Gus**: More restaurants would copy the leak. Fix it first.
- What do burgers cost to make? (bun, beef, cheese)
  - **Dr. Helga Sprocket**: Delicious things!
  - **Gus**: That fits inside 'which costs rose.' Too small for its own bucket.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Which costs rose?
- ~ What did we change?
  - **Gus**: A great clue, but first confirm which cost moved.
- Is it every restaurant or a few?
  - **Gus**: Useful later. First find which cost grew, then where.

*What's your hypothesis?*

- ✓ The new burger sizes raised waste, so food cost jumped
- Beef got more expensive, so the whole food bill jumped
  - **Gus**: Only 5%. Too small to explain a margin that fell by more than half.
- Wages rose, so the people cost ate up the margin
  - **Dr. Helga Sprocket**: Wages are the same!
  - **Gus**: Listen to the lanterns.

#### Drive the case

*Data card:* Food cost rose from 28% to 34% of sales. Labor stayed at 30%. Beef prices rose 5%. Kitchens now throw away 1 patty in 6, up from 1 in 20, since the new sizes.

*So what?*

- ✓ Prime cost rose from 58% to 64%, all from food, mostly waste from the new sizes, not beef.
- Labor is 30% of sales, the biggest single cost, so cut staff hours to win the margin back.
  - **Gus**: Labor didn't move. Cutting it fixes a problem you don't have.
- Food cost rose 6 points and beef rose 5%, so beef prices explain nearly all of the drop.
  - **Gus**: Careful: 6 points of sales isn't 6% more beef. And beef is only part of the food bill.

*Math: Sales are $50M a year. Food cost rose from 28% to 34% of sales. How much more goes to food each year?*

- ✓ $3M
- $6M
- $17M

#### Close

*Your recommendation*

- ✓ The money went to waste. Food cost rose from 28% to 34% of sales, about $3M a year, mostly from the new sizes. Go back to two patty sizes and order to forecast, so food cost falls and the margin recovers. The risk is fans of the Unstoppable, so keep it as a weekend special.
- The money went to beef prices, up 5% this year. Raise burger prices by 6% to cover the higher food bill, which brings the margin back to 10%. The risk is customers noticing and visiting less, so raise prices a little at a time over the whole next year.
  - **Gus**: Beef only explains a sliver. Customers would pay for kitchens throwing food away.
- The money went to labor, the biggest cost at 30% of sales. Cut a shift in every restaurant, which saves enough to bring the margin back to 10%. The risk is slower service, so add order screens at the counter to make up for fewer staff on each shift.
  - **Dr. Helga Sprocket**: Labor didn't change!
  - **Gus**: Big isn't the same as growing. Food is what moved.

**Dr. Helga Sprocket**: Two sizes. Medium and large. Small was always a lie.
**Dr. Helga Sprocket**: And the Unstoppable lives on Saturdays.

#### The Partner's debrief

**Dr. Helga Sprocket**: What if waste comes back?
**Wren**: Track the bin every week, per kitchen. What you measure, you stop throwing away.

#### Hints

1. Helga thinks someone is stealing. Someone is: the bin.
2. Sales are flat. Which cost grew, as a share of sales?
3. Five patty sizes means five kinds of leftovers.

### The Delivery Window (Pricing)

*Host: Fizz*

*What this place teaches:*

**Fizz**: Third slice! The apps! They bring the guests to us, from their couches!
**Fizz**: But they keep a big bite of every order, often around 30 cents of the dollar. For a scooter ride!
**Gus**: So a delivery order can be busy and barely profitable.

*After the case is solved, clicking the host:*

**Fizz**: Pickup orders are up! No fee, no scooter, just noodles and smiles.

**Case brief (Sizzle Wok):** Your client is Sizzle Wok, a noodle restaurant. Delivery apps now bring half its orders, but the apps keep 30% of every delivery order. The owner has asked what prices to charge on the apps, and the new app menu goes live next month.

*Case type: Pricing*

#### The prompt

**Fizz**: We're SO busy! Bags everywhere! Scooters everywhere! And somehow we're poorer than ever!
**Wren**: Do the noodles cost the same on the apps as in here?
**Fizz**: Of course! Same noodles, same price. It's only fair. Right? ...Right?

#### Objective

*Goal*

- ✓ set menu prices on the delivery apps
- decide whether to stop doing delivery for good
  - **Fizz**: Half our orders!
  - **Gus**: The owner asked about price, not quitting.
- raise prices in the dining room as well
  - **Gus**: The dining room isn't losing money. The apps are the question.

*Metric*

- ✓ profit per delivery order, without losing many orders
- the number of delivery orders, as many as possible
  - **Gus**: More orders that barely pay is how Fizz got here.
- the restaurant's star rating on the apps
  - **Gus**: Nice to keep, but the question is money.

*Timeframe*

- ✓ before the app menu goes live next month
- after a year of watching how orders go
  - **Gus**: The menu goes live next month. Decide before then.
- today, before lunch
  - **Fizz**: I can do anything before lunch!
  - **Gus**: Not this. Next month is the deadline.

**Wren**: So you need prices for the delivery apps, ones that make each order worth it without scaring off customers, before the app menu goes live next month.
**Fizz**: And I'd like to stop feeling poorer while being busier.

#### Question Lanterns

- ✓ What does a bowl cost to make?
  - **Fizz**: Food $6, the box and bag $1, the cook's time $4. That's $11 a bowl.
- ✓ Do app customers care about price?
  - **Fizz**: Not much! The place next door raised app prices 15% and lost only 3% of orders.
- ✓ Can people order straight from us?
  - **Fizz**: We have a website nobody uses. Pickup orders there pay no app fee at all.
- Which noodle sells the most?
  - **Fizz**: The Firecracker!
  - **Gus**: Fun, but every bowl has the same problem.
- How do delivery apps make money?
  - **Gus**: The brief told us: they keep 30%. Ask about our side.
- Should we buy our own scooters?
  - **Gus**: An answer, not a question. And a big cost before we fix the price.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What do we keep per app order? (price, app fee, food, packaging, labor)
- ✓ How much do app customers care about price? (orders lost when prices rise)
- ✓ What do rivals charge on the apps? (nearby noodle and takeout prices)
- ✓ Can we move regulars to ordering direct? (website, pickup, no fee)
- Should we open a second restaurant? (new location)
  - **Gus**: Growth can wait. Every order has to pay first.
- How do we make the noodles tastier? (recipes)
  - **Fizz**: They're perfect!
  - **Gus**: Taste isn't the leak. The fee is.
- How do we get more delivery orders? (app ads, promos)
  - **Gus**: More orders that lose money just lose more money.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What do we keep per app order?
- ~ How much do app customers care about price?
  - **Gus**: That comes next. First see how little each order keeps.
- Can we move regulars to ordering direct?
  - **Gus**: A great fix later. First find out how big the problem is.

*What's your hypothesis?*

- ✓ App orders barely pay, and a higher app price won't lose many orders
- The apps are a loss, so leave them and keep the dining room
  - **Gus**: That throws away half the orders. Fix the price before quitting.
- Lower app prices bring so many orders that volume makes up for it
  - **Gus**: Each order barely pays now. Cheaper orders would pay even less.

#### Drive the case

*Data card:* A bowl costs $20 in the dining room and on the apps. The app keeps 30%. Food, box and cook cost $11. When the place next door raised app prices 15%, it lost 3% of orders.

*So what?*

- ✓ An app order keeps $3 after costs, $9 inside. A 15% app price rise loses few orders and adds a lot.
- The app keeps $6 a bowl, so app orders lose money. Every delivery is a loss, and we should stop them.
  - **Gus**: Check it: $20 minus $6 minus $11 is $3. Small, but not a loss.
- To keep $9 like the dining room, the app price needs to be $26. Set every bowl there.
  - **Gus**: $26 isn't enough after 30%. And a 40% jump would scare off far more people.

*Math: A bowl costs $20 on the app, and the app keeps 30%. How much reaches Sizzle Wok?*

- $6
- ✓ $14
- $17

#### Close

*Your recommendation*

- ✓ Raise app prices about 15%, to $23 a bowl. After the app's 30% and $11 of costs, each order keeps about $5 instead of $3, and similar rises lost only 3% of orders. Move regulars to website pickup, which skips the fee. The risk is ranking lower in the app, so watch orders weekly.
- Leave the delivery apps for good. They keep 30% of every order, so each bowl earns far less than in the dining room. Move all delivery customers to pickup on our website. The risk is losing some orders at first, so give a free spring roll with every pickup.
  - **Gus**: Half the orders would vanish. App orders still earn money, just too little. Fix the price.
- Keep app prices at $20 and run app promos to double delivery orders. More orders spread the cook's time and boxes over more bowls, so each one earns more. The risk is the kitchen getting swamped, so hire one more cook for the busy dinner rush.
  - **Gus**: Each order keeps $3. Doubling orders at a promo price can keep even less.

**Fizz**: Twenty-three dollars on the app. Twenty in here.
**Fizz**: Busy AND less poor! Is this what grown-ups feel like?

#### The Partner's debrief

**Fizz**: Isn't it unfair to charge app customers more?
**Wren**: They're paying for the trip to their door. The app fee is part of that trip.

#### Hints

1. Fizz is busier and poorer at the same time.
2. Follow one $20 bowl: what's left after the app and the costs?
3. The place next door raised app prices. What happened to its orders?

### The Franchise Sign (M&A)

*Host: Okafor*

*What this place teaches:*

**Okafor**: Last slice. The sign out front. Here you don't run the restaurant at all.
**Okafor**: Other owners pay to use your name and recipes. They build, they cook, they pay you a slice of their sales.
**Gus**: A royalty. A small bite of many plates, with almost no pantry of your own.

*After the case is solved, clicking the host:*

**Okafor**: Three new Waffle Wagons opened this month. I didn't lift a spatula.

**Case brief (Okafor Holdings):** Your client is Okafor Holdings, an investment firm. It could buy Waffle Wagon, a chain of 200 waffle restaurants that are all owned and run by franchisees, for $150M. Okafor wants the money back within 10 years, and has asked whether to buy.

*Case type: M&A*

#### The prompt

**Okafor**: Two hundred waffle restaurants, and the owner wants to sell me the sign. Just the sign! And the recipe. And the name.
**Wren**: Who owns the restaurants?
**Okafor**: Other people. They pay Waffle Wagon a slice of every waffle. It sounds like a magic trick. I don't trust magic tricks.

#### Objective

*Goal*

- ✓ decide whether to buy Waffle Wagon for $150M
- decide whether to open waffle restaurants of our own
  - **Gus**: The question is buying this chain, not starting one.
- find how to sell more waffles in each restaurant
  - **Okafor**: I don't own any waffles yet!
  - **Gus**: Buy or don't buy. That's the question.

*Metric*

- ✓ Waffle Wagon's yearly profit, against the $150M
- the waffle sales of all 200 restaurants, added up
  - **Gus**: Those sales belong to the franchisees. Waffle Wagon only gets a slice.
- the number of restaurants with the sign, the more the better
  - **Gus**: Restaurants matter only for the slice they pay.

*Timeframe*

- ✓ money back within 10 years
- money back within 2 years
  - **Gus**: Okafor said 10. Don't make it impossible.
- no deadline, as long as it pays back someday
  - **Gus**: There's a deadline: 10 years.

**Wren**: So you want to know whether to buy Waffle Wagon for $150M, and it has to pay that back within 10 years.
**Okafor**: And whether the magic trick is real.

#### Question Lanterns

- ✓ How does Waffle Wagon make money?
  - **Okafor**: Each restaurant pays it 6% of its sales, called a royalty. Waffle Wagon runs the brand and the recipe book.
- ✓ Do the franchisees make money?
  - **Okafor**: They do. A new restaurant pays its owner back in about 4 years. Happy owners open more.
- ✓ Are more restaurants coming?
  - **Okafor**: Franchisees have signed up to open 100 more in the next 3 years. With their own money.
- Are the waffles any good?
  - **Okafor**: Crispy. Fluffy. I had four.
  - **Gus**: Taste helps the owners, but it won't tell you the price is right.
- What do other investors think?
  - **Gus**: Their opinion isn't a number. Ask about the business.
- Should we buy a pancake chain instead?
  - **Gus**: A different deal. Stay on the one in front of us.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What does Waffle Wagon earn today? (royalties, its own costs, profit)
- ✓ Are the franchisees healthy? (their profit, payback, closings)
- ✓ Will it grow? (new restaurants signed, sales per restaurant)
- ✓ Is $150M a fair price? (payback in years, the risks, deal terms)
- How do we make the waffles cheaper? (batter, syrup suppliers)
  - **Gus**: The franchisees buy the batter. Waffle Wagon earns on sales, not on batter.
- Should we buy all the restaurants from the franchisees? (owning them)
  - **Gus**: That's a far bigger, riskier deal. First decide on this one.
- What's the history of the waffle? (Belgium, irons)
  - **Okafor**: Fascinating!
  - **Gus**: And worth zero dollars in this deal.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What does it earn today?
- ~ Is $150M a fair price?
  - **Gus**: That's the answer we're building to. You need the earnings first.
- Will it grow, and how fast?
  - **Gus**: Growth matters, but start with what it earns right now.

*What's your hypothesis?*

- ✓ Today's profit is too slow, but signed growth makes $150M work
- 200 restaurants' sales are huge, so $150M is a bargain
  - **Gus**: Waffle Wagon doesn't get those sales. Only a 6% slice.
- It owns no restaurants, so there's no real business. Don't buy
  - **Gus**: The royalty is a real business, and it needs little money to grow.

#### Drive the case

*Data card:* Each restaurant sells $1M a year and pays a 6% royalty. Running the brand costs Waffle Wagon $2M a year. 100 more restaurants are signed, paid for by franchisees. Owners earn back a new restaurant in 4 years.

*So what?*

- ✓ Today it earns $10M a year: 15 years to pay back. With 300 restaurants, about $16M, under 10 years.
- Royalties are $12M a year, so $150M pays back in about 12 years. It misses the target. Walk away.
  - **Gus**: Two slips: brand costs come off the $12M, and the 100 signed restaurants are missing.
- 200 restaurants sell $200M a year, more than the price. It pays back in under a year.
  - **Gus**: That's the franchisees' money. Waffle Wagon keeps 6% of it.

*Math: 200 restaurants each sell $1M a year and pay a 6% royalty. How much do royalties bring in a year?*

- $6M
- ✓ $12M
- $120M

#### Close

*Your recommendation*

- ✓ Buy, but tie part of the price to growth. Today's $10M profit takes 15 years, but 100 signed restaurants lift it to about $16M: under 10 years. Franchisees earn back a restaurant in 4 years, so they keep opening. The risk is delays, so pay part of the $150M as they open.
- Don't buy. Waffle Wagon earns about $10M a year, so $150M takes 15 years to pay back, well past the 10-year target. The risk is missing a good brand, so offer $100M instead, which pays back in 10 years at today's profit, and walk away if they refuse.
  - **Gus**: Fair math on today, but it ignores the 100 restaurants already signed. Growth is the point of franchising.
- Buy at the full $150M right away. All 200 restaurants together sell $200M a year, so the brand is worth far more than the price. The risk is a bad year for waffles, so also buy some of the restaurants from the franchisees and keep all of their sales.
  - **Gus**: Those sales are the franchisees'. Waffle Wagon keeps a 6% slice.

**Okafor**: It's not magic. It's a slice of two hundred plates. Soon three hundred.
**Okafor**: I'm buying. Carefully. With a waffle in each hand.

#### The Partner's debrief

**Okafor**: What if the franchisees stop opening?
**Wren**: Then we don't pay the rest. That's why part of the price waits for the openings.

#### Hints

1. Okafor thinks franchising is a magic trick.
2. Waffle Wagon gets a slice of each restaurant's sales, not the whole plate.
3. What does it earn today, and with the 100 new restaurants?

*Every case solved:*

**Barnaby Bunch**: Every slice is sorted! The Duke has arrived and he brought a very large napkin.
**Gus**: Click Barnaby when you're ready to serve up the whole plate.

### Finale: The Grand Tasting

*(narration)*: Candles flicker. Four covered plates sit on a long table. The Duke tucks in his napkin.
**Duke Mergeworth**: Four plates. Four pitches. One sentence each. Make me hungry.

**Duke Mergeworth**: The Dining Room. How does Flapjack Junction grow without a single new seat?

*Pitch 1 of 4 (The Dining Room)*

- ✓ Faster turns and bigger checks: the check with the coffee, a side with every stack.
- A 20% price rise, because the line proves guests would pay it.
  - **Duke Mergeworth**: And the people in the line?
  - **Gus**: They're revenue walking away. Turn the seats.
- Squeeze in ten more seats for the weekend rush.
  - **Duke Mergeworth**: I was told the same 50 seats.
  - **Gus**: No new tables.

**Duke Mergeworth**: The Pantry. How does Bramble Burgers get back to 10%?

*Pitch 2 of 4 (The Pantry)*

- ✓ Cut the extra burger sizes that fill the bin, and food cost falls back.
- Raise prices to cover the higher beef bill.
  - **Duke Mergeworth**: Beef rose 5%.
  - **Gus**: Waste was the leak, not beef.
- Cut a shift in every restaurant.
  - **Duke Mergeworth**: Wages didn't move.
  - **Gus**: Fix the cost that grew.

**Duke Mergeworth**: The Delivery Window. Why is Sizzle Wok worth a cent?

*Pitch 3 of 4 (The Delivery Window)*

- ✓ App prices up about 15%, so each delivery pays, and regulars move to pickup.
- It quits the apps and keeps the whole dollar.
  - **Duke Mergeworth**: And half the orders?
  - **Gus**: Fix the price before quitting.
- Promos to double app orders at $20 a bowl.
  - **Duke Mergeworth**: Doubling an order that keeps $3?
  - **Gus**: Busier and poorer.

**Duke Mergeworth**: The Franchise Sign. Should Okafor buy Waffle Wagon?

*Pitch 4 of 4 (The Franchise Sign)*

- ✓ Yes, with part of the price paid as the 100 signed restaurants open.
- No, 15 years to pay back is too slow.
  - **Duke Mergeworth**: And the new restaurants?
  - **Gus**: Growth is what makes the price work.
- Yes, because 200 restaurants sell $200M a year.
  - **Duke Mergeworth**: Whose $200M?
  - **Gus**: The franchisees'. Waffle Wagon keeps 6%.

*Last question. What ties the whole plate together?*

- ✓ Every dollar gets sliced, so winners fill every seat and keep each slice small.
- Great food is all that matters. The money follows the flavor.
  - **Duke Mergeworth**: Delicious restaurants close every day.
  - **Barnaby Bunch**: Usually with very sad chefs.
- Charge more everywhere. Guests always pay for a good meal.
  - **Duke Mergeworth**: Until they don't come back.
  - **Gus**: Price is one slice, not the plate.

**Duke Mergeworth**: Seats, food, fees and franchises. Every slice accounted for. I'm writing checks. On a napkin.
*(narration)*: The lights come on all around the plate, wedge by wedge, until the whole bay glows.
**Barnaby Bunch**: Platter Bay is open for business! Come back hungry. There's always a new pickle.

## 14. Aisle Isle: the Consumer & Retail world

*The Conveyor: maker, warehouse, shelf, checkout*

### The Cart (the world's HQ)

**Dr. Helga Sprocket**: Wren! Gus! Welcome to Aisle Isle. Tomorrow is the Grand Opening, and Okafor is coming to invest.
**Dr. Helga Sprocket**: But every stop on the Conveyor is jammed. Nothing moves. Nobody buys.
**Gus**: The Conveyor?
**Dr. Helga Sprocket**: Everything you buy rides it. A maker makes it, a warehouse holds it, a store shelves it, and you pay at the checkout.
**Dr. Helga Sprocket**: Your money rides back the other way. The store keeps a slice and pays the maker. Everyone shares one price tag.
**Gus**: So we follow the belt from the maker to the checkout, one stop at a time.
**Dr. Helga Sprocket**: Click the stops on the map. And mind the belt. It eats shoelaces.

### Abacus Heights (Market sizing)

*Host: Moss*

*What this place teaches:*

**Moss**: Welcome to the first stop! Brands like Moss & Bead dream up products and make them.
**Moss**: We don't sell to you. We sell to stores, and stores sell to you. They keep a slice of the price.
**Moss**: The best products get bought again and again. You buy a brush handle once. The heads, forever.
**Gus**: So before you make one, count how many people would keep buying it.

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

### The Stockpile (Operations)

*Host: Plum*

*What this place teaches:*

**Plum**: Second stop, the warehouse! Stores buy toys long before anybody buys them from the store.
**Plum**: So every toy on these shelves is cash, sitting very, very still.
**Plum**: How many times a year the stock sells out and gets replaced is called inventory turnover. Faster is better.
**Gus**: So a store wins by selling fast, not by storing a lot.

*After the case is solved, clicking the host:*

**Plum**: Monthly orders! The forklift came down off the roof. It cried a little.

**Case brief (Plum's Toy Barn):** Your client is Plum's Toy Barn, a chain of 40 toy stores. Its warehouse is overflowing and its bank wants a loan paid down. The CEO wants to free up $20M of cash stuck in toys within 12 months, without running out of best-sellers at the holidays, and has asked how.

*Case type: Operations*

#### The prompt

**Plum**: Our warehouse is so full, the forklift lives on the roof now.
**Wren**: What's in there?
**Plum**: Toys! Last year's toys. The year before's. There's a yo-yo from 2009 that has seen things.

#### Objective

*Goal*

- ✓ free up $20M of cash stuck in toys
- find a bigger warehouse so all the toys fit
  - **Gus**: That's more room for the problem.
- sell more toys at the holidays to grow revenue
  - **Gus**: Sales are fine. The cash is stuck on the shelves.

*Metric*

- ✓ cash freed from stock, $20M
- total toy sales this year
  - **Gus**: Plum asked for cash back, not more sales.
- number of toys in the warehouse
  - **Gus**: A $2 yo-yo isn't a $200 robot. Count the cash, not the toys.

*Constraint*

- ✓ no empty shelves of best-sellers at the holidays
- no toy may be dropped from the range, even slow ones
  - **Gus**: Plum never said that. Dropping slow toys may be the fix.
- no discounts or clearance sales of any kind, ever
  - **Gus**: Clearing old toys may need a sale. Plum only said keep the best-sellers.

**Wren**: So you want $20M of cash back out of the warehouse within 12 months, without running out of best-sellers at the holidays.
**Plum**: And the forklift back on the ground.

#### Question Lanterns

- ✓ How fast do toys leave the warehouse?
  - **Plum**: Some fly out in a week. Some have been here three years. The yo-yo has a pension.
- ✓ How do rivals handle their stock?
  - **Plum**: Toy Rocket orders small batches every month. We order once a year, one giant pile.
- ✓ Why order once a year?
  - **Plum**: The factory gives us 5% off for one big order. It felt like free money.
- Which toy is your favorite?
  - **Plum**: The yo-yo. We've grown close.
  - **Gus**: That's a feeling, not data.
- How big is the toy market?
  - **Gus**: We're not entering it. We're emptying a warehouse.
- Should we just have a big sale?
  - **Gus**: That's an answer dressed up as a question.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What's stuck in the warehouse? (fast vs slow toys, how old, cash in each)
- ✓ How do we clear the slow stock? (sales, bundles, selling to discount stores)
- ✓ How do we order less at a time? (monthly orders, the 5% bulk discount)
- ✓ How do we keep best-sellers in stock? (forecasts, spare stock, fast reorders)
- Where can we rent more space? (a second warehouse)
  - **Gus**: More room for the problem. We want fewer toys sitting still.
- Should we open more stores to sell the toys? (new towns)
  - **Gus**: New stores need even more stock. Wrong direction.
- Should we raise toy prices? (price increases)
  - **Gus**: Pricier toys sit even longer. The question is stock, not price.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What's stuck in the warehouse?
- ~ How do we clear the slow stock?
  - **Gus**: Find which toys are slow first, or you'll put the best-sellers on sale.
- How do we order less at a time?
  - **Gus**: That stops new piles. First find what's in the old pile.

*What's your hypothesis?*

- ✓ Most of the cash sits in a few slow toys, piled up by yearly orders
- The warehouse is just too small for a busy chain of 40 stores
  - **Gus**: Toy Rocket sells the same with far less stock.
- Every toy is overstocked about the same, so cut every order
  - **Gus**: Some toys fly out in a week. Cut those and the holiday shelves go bare.

#### Drive the case

*Data card:* Plum's sells $120M of toys a year (at what it paid for them) and keeps $40M in stock. Toy Rocket turns its stock 6 times a year. 20% of Plum's toys hold 70% of the stock, and they sell slowly.

*So what?*

- ✓ Plum's turns its stock 3 times a year, half Toy Rocket's speed. The extra sits in a few slow toys.
- Plum's turns its stock about 6 times a year, the same as Toy Rocket. Stock isn't the problem here.
  - **Gus**: $120M divided by $40M is 3, not 6. Plum's is half as fast.
- Stock is a third of sales, so cut every toy order by a third and the warehouse empties out.
  - **Gus**: That cuts the best-sellers too. The slow 20% hold most of the cash.

*Math: Plum's sells $120M of toys a year. If it turned its stock 6 times a year, like Toy Rocket, how much stock would it hold?*

- $10M
- ✓ $20M
- $30M

#### Close

*Your recommendation*

- ✓ Free up $20M by turning stock 6 times a year, like Toy Rocket: $120M of sales needs only $20M of stock. Clear the slow 20% of toys with bundles, and order monthly, not yearly. The risk is holiday gaps, so keep spare best-sellers.
- Free up $20M by cutting every toy order in half from now on, so stock falls fast across the whole range, just like Toy Rocket's. The risk is empty shelves, so check sales weekly and reorder any toy that runs low.
  - **Gus**: Halving the best-sellers empties the holiday shelves. The slow 20% hold most of the cash.
- Free up $20M by moving all $40M of stock to a cheaper warehouse outside town, and keep the 5% bulk discount on yearly orders. The risk is slower deliveries to stores, so add a second delivery truck.
  - **Gus**: Cheaper rent saves a little. The $40M of toys is the cash that's stuck.

**Plum**: Monthly orders. Bundles. Goodbye, yo-yo.
*(narration)*: The yo-yo goes into a bundle with a kite. It looks happy.

#### The Partner's debrief

**Plum**: But we lose the 5% bulk discount!
**Wren**: 5% off doesn't pay for a toy that sits in a warehouse for three years.

#### Hints

1. Plum's warehouse is full, and the cash is stuck in it.
2. Which toys are stuck, and why do new piles keep arriving?
3. Sales divided by stock: how many times a year does it turn?

### Margin Market (Profitability)

*Host: Barnaby Bunch*

*What this place teaches:*

**Barnaby Bunch**: The shelf! Here's the secret of grocery: we keep about two cents of every dollar.
**Wren**: Two cents?
**Barnaby Bunch**: So we need lots of shoppers buying lots of things. Brands even pay us for the best shelf spots.
**Gus**: Thin margins, huge volume. Lose the shoppers and you lose the lot.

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

### Checkout Lane (Growth)

*Host: Reel*

*What this place teaches:*

**Reel**: Last stop! The checkout, where the money finally shows up.
**Reel**: To grow, a chain can open new stores, or sell more in the stores it already has.
**Reel**: That second one is called same-store sales. Investors watch it like hawks.
**Gus**: Because shiny new stores can hide old stores getting tired.

*After the case is solved, clicking the host:*

**Reel**: Saturday classes are full! Someone made a googly-eye portrait of me.

**Case brief (Reelcraft):** Your client is Reelcraft, a chain of 50 arts-and-crafts stores selling $100M a year. Sales have been flat for two years. The CEO wants sales to reach $150M within 3 years, and has asked how to get there.

*Case type: Growth*

#### The prompt

**Reel**: Fifty stores! Glitter! Glue! Googly eyes! And sales haven't moved in two years.
**Reel**: So I'll open twenty-five more. More stores, more glitter, more sales.
**Gus**: Have you looked at the fifty you've got?
**Reel**: They're very sparkly.

#### Objective

*Goal*

- ✓ grow sales from $100M to $150M
- open as many new stores as possible
  - **Gus**: Stores are one way to grow. The goal is sales.
- cut costs so the chain makes more money
  - **Gus**: Reel asked about sales, not costs.

*Metric*

- ✓ total yearly sales, $150M
- number of stores, up to 75
  - **Reel**: Seventy-five sounds great!
  - **Gus**: That's Reel's plan, not his goal.
- sales per square foot of store
  - **Gus**: A good health check, but the target is total sales.

*Timeframe*

- ✓ within 3 years
- by next holiday season
  - **Gus**: He said 3 years. Don't rush the plan.
- within 10 years
  - **Reel**: I'll be all glitter by then.
  - **Gus**: He said 3.

**Wren**: So you want sales to grow from $100M to $150M within 3 years, and how to get there.
**Reel**: With glitter.
**Wren**: Optional.

#### Question Lanterns

- ✓ Are shoppers coming less, or buying less?
  - **Reel**: Same number of shoppers. They buy less each trip. They look here, then buy online at home.
- ✓ Where would the new stores go?
  - **Reel**: Mostly in the same towns, closer to our fans!
  - **Gus**: Closer to your own stores, too.
- ✓ What do your best stores do differently?
  - **Reel**: Five stores run Saturday craft classes. Their sales grew 10% last year.
- What's the most popular craft?
  - **Reel**: Googly eyes. Always.
  - **Gus**: Fun, but not a growth plan.
- How big is the craft market?
  - **Gus**: Big enough. The question is how Reelcraft grows in it.
- Should we just sell online?
  - **Gus**: That's a fix before a diagnosis. Ask for facts first.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Can our stores sell more? (same-store sales: shoppers per store, basket size)
- ✓ Where can new stores go? (open towns, stealing from our own stores, payback)
- ✓ Can we sell in new ways? (classes, kits, online)
- ✓ What's happening in the market? (online rivals, what shoppers want)
- How do we cut store costs? (rent, staff hours)
  - **Gus**: Costs matter for profit. The goal is growing sales.
- Which glitter colors sell best? (product details)
  - **Reel**: Gold!
  - **Gus**: Too small. Think in big buckets.
- How do we raise money from investors? (funding)
  - **Gus**: That pays for a plan. Find the plan first.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Can our stores sell more?
- ~ Where can new stores go?
  - **Gus**: That's Reel's plan. Check the 50 he has first: are they still growing?
- Can we sell in new ways?
  - **Gus**: Find where growth got stuck before adding new ways to sell.

*What's your hypothesis?*

- ✓ The stores we have can grow first; stores next door just split shoppers
- Sales are flat because there are too few stores, so open 25 more
  - **Gus**: Baskets are shrinking in the stores he has. More of the same won't fix that.
- Crafting is fading, so sales can't grow; keep only the best stores
  - **Gus**: Five stores grew 10% with classes. Shoppers still want this.

#### Drive the case

*Data card:* Shoppers per store are flat. The average basket fell from $40 to $34. Stores with Saturday classes grew 10%, and class-goers spend twice as much. A new store near an old one takes 25% of the old store's sales.

*So what?*

- ✓ Baskets are shrinking, not traffic. Classes grow baskets, and new stores belong in new towns, not next door.
- Shoppers per store are flat, so the stores are fine. Open the 25 new stores near our fans, as planned.
  - **Gus**: Flat shoppers with smaller baskets means each store sells less. And stores next door steal 25%.
- Classes only grew sales 10%, which can't reach $150M on its own. Skip classes and look elsewhere.
  - **Gus**: 10% a year across all 50 stores adds up fast. And it's the cheapest growth there is.

*Math: 50 stores sell $100M. Same-store sales grow 10% this year, and 10 new stores open selling $2M each. What are total sales next year?*

- $120M
- ✓ $130M
- $132M

#### Close

*Your recommendation*

- ✓ Grow the 50 stores first: classes in all of them lift same-store sales 10% a year, to about $133M. Then open 10 stores in new towns, not next door, adding about $20M. The risk is classes flopping, so test them in 10 stores.
- Open 25 new stores in the towns we know best, at $2M each, adding the $50M we need to reach $150M. Our fans already live there. The risk is the cost of opening, so spread the openings evenly over the 3 years.
  - **Gus**: Stores next door take 25% from the old ones. And baskets keep shrinking in all 50.
- Move to online. Shoppers already look in store and then buy online, so close the 20 weakest stores and put the rent into a website. The risk is losing fans who love the stores, so keep the 30 best open.
  - **Gus**: Closing stores shrinks sales, and the goal is $150M. The classes show stores still pull shoppers in.

**Reel**: Classes first. New towns second. Glitter always.
**Gus**: Glitter is not a strategy.
**Reel**: Glitter is a lifestyle.

#### The Partner's debrief

**Reel**: What if the classes are only popular because they're new?
**Wren**: Then the test in 10 stores shows it before we spend on all 50.

#### Hints

1. Reel wants new stores before checking the ones he has.
2. Same-store sales: are the stores you already have growing?
3. Shoppers per store times what each one spends. Which one shrank?

*Every case solved:*

**Dr. Helga Sprocket**: The Conveyor is moving! Okafor is here for the Grand Opening.
**Gus**: Click Helga when you're ready to pitch the whole belt.

### Finale: Grand Opening

*(narration)*: The belt hums. A ribbon stretches across the checkout. Okafor taps a stopwatch.
**Okafor**: Four stops. Four pitches. One sentence each. Then I cut the ribbon, or I don't.

**Okafor**: The maker. How big is the toothbrush head market Moss & Bead wants?

*Pitch 1 of 4 (Abacus Heights)*

- ✓ About $1.5B a year, and people rebuy heads every few months.
- Exactly $1,560,000,000 a year, to the dollar.
  - **Okafor**: To the dollar?
  - **Gus**: An estimate is a round number.
- About $3B a year, the whole electric toothbrush category.
  - **Okafor**: Handles included?
  - **Gus**: Heads are about half of that.

**Okafor**: The warehouse. How does Plum's Toy Barn find $20M?

*Pitch 2 of 4 (The Stockpile)*

- ✓ Turn stock twice as fast: clear the slow toys, order monthly.
- Cut every toy order in half, best-sellers included.
  - **Okafor**: At the holidays?
  - **Gus**: Empty shelves. The slow toys hold the cash.
- Move the stock to a cheaper warehouse outside town.
  - **Okafor**: Cheaper shelves, same stuck toys.

**Okafor**: The shelf. How does Barnaby's Market get its profit back?

*Pitch 3 of 4 (Margin Market)*

- ✓ Win shoppers back from the discounter with store brands and sharp deals.
- Cut staff hours and squeeze suppliers to rebuild the margin.
  - **Okafor**: Is the whole industry hurting?
  - **Gus**: No. Shoppers walked across the street.
- Match the discounter's price on every single item, starting now.
  - **Okafor**: On two cents a dollar?
  - **Gus**: A price war Barnaby can't win.

**Okafor**: The checkout. How does Reelcraft reach $150M?

*Pitch 4 of 4 (Checkout Lane)*

- ✓ Grow the stores it has with classes, then open in new towns.
- Open 25 new stores next to its fans in the towns it knows.
  - **Okafor**: Next to its own stores?
  - **Gus**: They'd steal from each other.
- Close the weakest stores and move the money online.
  - **Okafor**: Shrinking to grow?
  - **Gus**: The classes prove the stores still work.

*Last question. What ties the whole Conveyor together?*

- ✓ One price tag is split down the belt: brands earn on what people rebuy, stores on thin margins sold fast to lots of shoppers.
- The store matters most, because it's the only stop a shopper ever sees, so it should keep most of the price.
  - **Okafor**: And who makes the stuff?
  - **Moss**: Us! With an abacus!
- Volume is everything, so every stop should sell as cheaply as it can and make it up on more sales.
  - **Okafor**: At two cents a dollar?
  - **Barnaby Bunch**: Cheaper than two cents is zero cents.

**Okafor**: Maker, warehouse, shelf, checkout. Every stop earns its slice. I'm in.
*(narration)*: Okafor cuts the ribbon. The Conveyor rolls, carrying a toothbrush head, a yo-yo, a lettuce and some glitter.
**Dr. Helga Sprocket**: Aisle Isle is open! Come back any time. There's always a new cart to fill.

## 15. Circuit Cove: the Technology world

*The Stack: chips, cloud, software, apps*

### Cove HQ (the world's HQ)

**Fizz**: Wren! Gus! Welcome to Circuit Cove. Tonight is Launch Night, when everybody in the tower shows off for investors.
**Fizz**: Except every floor is stuck. The Duke arrives at midnight with his checkbook.
**Gus**: Then we'd better learn the tower fast. What's on each floor?
**Fizz**: It's called The Stack. Tech is built in layers, like a sandwich nobody should eat.
**Fizz**: Chips at the bottom. The cloud runs on chips. Software runs on the cloud. Apps run on software, and you hold the apps.
**Fizz**: And money flows down: you pay the app, the app pays the cloud, the cloud buys the chips.
**Gus**: So we start at the bottom and climb. Click the tower on the map, floor by floor.

### The Chip Lab (Pricing)

*Host: Moss*

*What this place teaches:*

**Moss**: Welcome to the bottom of The Stack. Everything above us runs on chips.
**Moss**: Secret: we don't own a factory. Most chip companies only design. A foundry prints the chips onto wafers of silicon.
**Gus**: So the cost is the wafer?
**Moss**: The wafer costs the same whether the chips on it work or not. How many work is called yield, and it's everything.

*After the case is solved, clicking the host:*

**Moss**: Fifty dollars a chip. I've framed the clipboard.

**Case brief (Tinyvolt):** Your client is Tinyvolt, a startup that designs tiny, low-power chips for smartwatches. A big watch maker, Tock, wants 2M chips a year for its next watch, and price talks start next month. The founder has asked what price per chip Tinyvolt should ask.

*Case type: Pricing*

#### The prompt

**Moss**: Tock wants two million of my chips! Two million! I'm going to ask for one dollar each so they definitely say yes.
**Wren**: What does a chip cost you to make?
**Moss**: That's... a great question for a clipboard I don't have yet.

#### Objective

*Goal*

- ✓ set the price per chip to ask Tock for its 2M-chip order
- set a list price for every customer who might buy the chip someday
  - **Gus**: One buyer, one deal, one price to set. Stay on Tock.
- decide whether Tinyvolt should build its own smartwatch instead
  - **Moss**: I can't even make the chips myself!
  - **Gus**: Different question. She asked for a price.

*Metric*

- ✓ profit on the Tock deal, without losing the deal
- the number of chips sold, as many as possible
  - **Gus**: Volume at one dollar a chip is how startups go broke.
- Tinyvolt's share of the whole smartwatch chip market
  - **Gus**: Share is nice. The founder needs a price that makes money.

*Timeframe*

- ✓ before price talks start next month
- by the end of next year
  - **Moss**: Talks start next month!
  - **Gus**: Listen for the deadline.
- over the life of the watch, five years or so
  - **Gus**: The deal runs that long. The price is needed next month.

**Wren**: So you need the price per chip to ask Tock for 2M chips a year, one that makes a profit and still wins the deal, ready before talks start next month.
**Moss**: And not one dollar. I'm getting that now.

#### Question Lanterns

- ✓ Who actually makes the chips?
  - **Moss**: A foundry across the bay. We design, they print. They charge $3,000 a wafer, whether the chips on it work or not.
- ✓ What does Tock use today?
  - **Moss**: A rival chip for $30. It drains the watch in one day. Ours lasts two.
- ✓ What's two-day battery worth to Tock?
  - **Moss**: Their marketing chief thinks it lets them charge $40 more per watch.
- How do microchips work?
  - **Gus**: Tiny switches. Lovely. Doesn't set a price.
- What's Tock's stock price?
  - **Gus**: That doesn't tell you what they'd pay for a chip.
- Is one dollar too low?
  - **Moss**: Is it?!
  - **Gus**: Ask what you need to find out, not for a yes.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What does a working chip cost us? (wafer cost, chips per wafer, yield: the floor)
- ✓ What is the chip worth to Tock? (battery life, extra watch price: the ceiling)
- ✓ What are Tock's other options? (the rival chip, switching cost)
- ✓ What else can the deal include? (volume, years, exclusivity, 'powered by' logo)
- How do we cut the foundry's price? (negotiate, switch foundry)
  - **Gus**: Cost matters, but the question is our price. That fits in the floor bucket.
- Should we sell the chip to phone makers too? (new markets)
  - **Gus**: A growth question. Today it's one deal with Tock.
- How do microchips get made? (silicon, lithography)
  - **Moss**: With lasers!
  - **Gus**: Only the cost matters here, not the chemistry.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What does a working chip cost us?
- ~ What is the chip worth to Tock?
  - **Gus**: That's the ceiling. Find the floor first so you know where the room is.
- What else can the deal include?
  - **Gus**: Terms come last, once you know the price range.

*What's your hypothesis?*

- ✓ The chip is worth far more to Tock than it costs, so price near its value
- Price just under the rival's $30 to make sure Tock switches
  - **Gus**: That leaves the battery life on the table. Tock would pay for it.
- Price at cost plus a fair margin, since we're the small company
  - **Gus**: Cost sets the floor. It shouldn't set the price when we're better.

#### Drive the case

*Data card:* One $3,000 wafer holds 200 chips, but only 75% work. Tock pays $30 for the rival chip and expects to charge $40 more per watch for two-day battery.

*So what?*

- ✓ A working chip costs about $20, and it's worth up to about $70 to Tock. There's a lot of room.
- A chip costs $15, so even $30 is double our cost. Match the rival and take the easy win.
  - **Gus**: Only 75% of chips work. And matching the rival gives away the battery value.
- Tock can charge $40 more per watch, so the chip should cost $40. That's what it's worth.
  - **Gus**: Tock was already paying $30 for a chip. The $40 is on top of that.

*Math: A $3,000 wafer holds 200 chips and 75% of them work. What does one working chip cost?*

- $15
- ✓ $20
- $25

#### Close

*Your recommendation*

- ✓ Ask about $50 per chip. It costs $20 and is worth up to $70 to Tock, so $50 splits the battery value and still beats switching. Offer a lower price for a 3-year deal and a 'powered by Tinyvolt' logo. The risk is the rival catching up on battery, so lock in years now.
- Ask $29 per chip. It's just under the rival's $30, so Tock switches for sure, and at $20 cost we still earn $9 a chip on 2M chips. The risk is a thin margin, so ask Tock for a bigger order next year to make it up.
  - **Gus**: Safe, but it gives away most of what the battery is worth. Tock would happily pay more.
- Ask $70 per chip, the full value to Tock, because our battery life is unique and Tock can charge $40 more per watch. The risk is Tock saying no, so offer a free sample batch so they fall in love with it first.
  - **Gus**: At $70, Tock gains nothing by switching. Leave them part of the value or they walk.

**Moss**: Fifty dollars. Not one dollar.
**Wren**: Fifty times two million.
**Moss**: I need to sit on my clipboard.

#### The Partner's debrief

**Moss**: What if Tock says $40?
**Wren**: Still double our cost. Trade down only for more years or more volume.

#### Hints

1. Moss is about to price by gut.
2. Find the floor (cost) and the ceiling (value). The price lives in between.
3. How many chips on a wafer actually work?

### The Server Farm (Market entry)

*Host: Plum*

*What this place teaches:*

**Plum**: Second floor! The cloud. It's not fluffy. It's this: buildings full of computers you can rent.
**Plum**: We buy servers up front, which costs a fortune, then rent them out by the hour. A server only makes money when it's busy.
**Gus**: Big costs first, small rent forever. Got it.

*After the case is solved, clicking the host:*

**Plum**: Three startups signed. The servers are humming. So am I.

**Case brief (Plumcloud):** Your client is Plumcloud, a cloud company that rents servers to small businesses. It is thinking about entering AI computing: renting powerful AI servers to AI startups. Entry would cost $200M, and the board wants the money back within 4 years. The CEO has asked whether Plumcloud should enter, and how.

*Case type: Market entry*

#### The prompt

**Plum**: Everybody wants AI servers! The big clouds are sold out! We have a building! Can we just... plug some in?
**Wren**: What would it cost?
**Plum**: About $200M. Which is a lot of plugs.

#### Objective

*Goal*

- ✓ decide whether to enter AI computing, and how
- find how to win more small-business customers for the servers we rent today
  - **Gus**: That's the business they have. The question is the new one.
- pick which AI startups to invest in
  - **Plum**: We rent them servers, we don't buy them!
  - **Gus**: Renting, not investing.

*Metric*

- ✓ earn back the $200M within 4 years
- be the biggest AI cloud in the market
  - **Gus**: The board set a payback target, not a size target.
- revenue from AI servers in the first year
  - **Gus**: Revenue doesn't say if you get $200M back.

*Constraint*

- ✓ the money must come back within 4 years
- entry must cost less than $50M
  - **Gus**: Plum said $200M. Don't shrink the budget.
- no new customers, only today's small businesses
  - **Gus**: The whole point is new customers: AI startups.

**Wren**: So you want to know whether to enter AI computing and how, and the $200M has to come back within 4 years.
**Plum**: Yes! Also, can I keep the plugs?

#### Question Lanterns

- ✓ Why are the big clouds sold out?
  - **Plum**: AI servers need tons of power. New data centers can't get it fast. Startups wait months.
- ✓ What do we have that others don't?
  - **Plum**: Spare power and cooling in our buildings. We built them big and never filled them.
- ✓ Do any startups want to sign now?
  - **Plum**: Three asked last week if they could rent servers for two years.
- How does AI work?
  - **Gus**: Fascinating, and nothing to do with the payback.
- How big is the whole cloud market?
  - **Gus**: Huge. The question is whether this slice pays back for Plumcloud.
- Which AI startup will win?
  - **Gus**: We rent servers to all of them. We don't need to pick.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is the market attractive? (demand, growth, prices, how long the shortage lasts)
- ✓ Can Plumcloud win? (spare power and cooling, customers, the big clouds)
- ✓ Does it pay back in 4 years? (server cost, rent, how busy the servers stay)
- ✓ How should we enter? (build, partner, start small, sign customers first)
- Should we start an AI app of our own? (chatbots, assistants)
  - **Gus**: That's a different business. We'd be the customer, not the landlord.
- How do we cut today's server prices? (discounts)
  - **Gus**: That's the old business. Stay on the new market.
- What is AI used for? (use cases, history)
  - **Gus**: Interesting context, but it fits inside 'is the market attractive.'

#### Plant your flag

*Which bucket do you start with?*

- ✓ Is the market attractive?
- ~ Does it pay back in 4 years?
  - **Gus**: That's the test, but you need prices and demand from the market first.
- How should we enter?
  - **Gus**: Decide whether before deciding how.

*What's your hypothesis?*

- ✓ Enter: the spare power is a real edge, if we keep the servers busy
- Don't enter: the big clouds will always win on price
  - **Gus**: They're sold out. Right now the bottleneck is power, and Plum has it.
- Enter big: spend all $200M at once before the shortage ends
  - **Gus**: A bet on speed with no customers signed. Test the payback first.

#### Drive the case

*Data card:* A $1M AI server rents for $40K a month when busy. The big clouds keep theirs 90% busy. A newcomer is about 60% busy in year one, unless customers sign up in advance.

*So what?*

- ✓ Payback depends on how busy the servers are. Signing customers in advance is what makes it work.
- At $40K a month, a $1M server pays back in about two years. It's an easy yes.
  - **Gus**: Only when it's busy all the time. A newcomer starts at 60%.
- The big clouds are 90% busy and we'd be 60%, so we can't compete. Stay out.
  - **Gus**: That gap is what pre-signed customers close. It's a plan, not a no.

*Math: A $1M server rents for $40K a month and is busy 60% of the time. About how long until it pays for itself? (Ignore running costs.)*

- About 2 years
- ✓ About 3.5 years
- About 6 years

#### Close

*Your recommendation*

- ✓ Enter, but in steps. Spend $50M first and only after startups sign two-year contracts, so servers start busy and pay back in about 3.5 years, inside the 4-year target. Our spare power is the edge. The risk is prices falling as supply catches up, so lock in contracts now.
- Enter big. Spend the full $200M this year while the big clouds are sold out, since demand is huge and each server pays back in about two years. The risk is the shortage ending, so move fast and fill servers with discounts later.
  - **Gus**: Two years assumes 100% busy. With no customers signed, you'd start at 60%.
- Stay out. The big clouds keep servers 90% busy and we'd only reach 60%, so we'd lose on cost. The risk is missing the AI wave, so partner with a big cloud and resell its servers to our customers instead.
  - **Gus**: Plum's spare power is exactly what's scarce. That's a reason to enter.

**Plum**: Fifty million first. Customers first. Plugs later.
**Gus**: That's the most sensible plug plan I've heard.

#### The Partner's debrief

**Plum**: What if the startups don't sign?
**Wren**: Then we don't buy the servers. That's why we sign first.

#### Hints

1. Plum wants to plug in first and ask later.
2. Is the market good, can we win it, and does it pay back in time?
3. A server only earns money when someone's renting it.

### The Greenhouse (Growth strategy)

*Host: Quill*

*What this place teaches:*

**Quill**: Third floor, where software grows! Customers rent our app every month instead of buying it once.
**Quill**: That's called recurring revenue. Keep customers happy and they pay more each year. Lose them and it leaks.
**Gus**: So growing the customers you already have can beat finding new ones.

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

### The Stream Studio (Profitability)

*Host: Reel*

*What this place teaches:*

**Reel**: Top floor! This is what people actually see. Apps! Shows! Me!
**Reel**: People pay a little each month. We spend a lot up front making shows, and hope people stay.
**Gus**: Lots of fixed costs, small payments, and everything depends on people not leaving.

*After the case is solved, clicking the host:*

**Reel**: Fewer shows, bigger hits. The lighthouse is getting a cameo.

**Case brief (ReelBox):** Your client is ReelBox, a streaming app with 10M subscribers paying $10 a month. Its profit fell from $200M to $50M over the past two years. The founder wants profit back to $200M within 2 years, and has asked why it fell and how to fix it.

*Case type: Profitability*

#### The prompt

**Reel**: We made forty new shows! Everybody watched one! Then everybody left! Where did my money go?
**Wren**: Forty shows?
**Reel**: Forty-one. One was about a sad lighthouse. Nobody watched it. Not even the lighthouse.

#### Objective

*Goal*

- ✓ find why profit fell and how to fix it
- find how to double subscribers
  - **Gus**: More subscribers might help. The question is why profit fell.
- decide which new shows to make next
  - **Reel**: Ooh, more shows!
  - **Gus**: That might be the problem. Diagnose first.

*Metric*

- ✓ profit, back to $200M
- subscribers, back above 10M
  - **Gus**: Subscribers haven't fallen. Profit has.
- hours watched per subscriber
  - **Gus**: Nice to grow, but the founder asked about profit.

*Timeframe*

- ✓ within 2 years
- by next quarter
  - **Gus**: He said within 2 years. Don't rush the fix.
- within 5 years
  - **Gus**: He said within 2.

**Wren**: So profit fell from $200M to $50M, and you want to know why, and how to get it back to $200M within 2 years.
**Reel**: And whether the lighthouse show deserves a sequel.
**Wren**: No.

#### Question Lanterns

- ✓ Did revenue or costs change?
  - **Reel**: Revenue is flat. Same people, same price. Costs went way up.
- ✓ Which costs grew most?
  - **Reel**: New shows. We doubled down to keep up with the other apps.
- ✓ Do people stay subscribed?
  - **Reel**: More of them cancel now. They join for one show, watch it all weekend, then leave.
- What's your favorite show?
  - **Reel**: The lighthouse one.
  - **Gus**: That's a feeling, not data.
- How do the other streaming apps price?
  - **Gus**: Revenue is flat. The problem is on the cost side first.
- How does video streaming work?
  - **Gus**: Very cleverly, and it's not why profit fell.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is it revenue or costs? (subscribers, price, ads vs show spending, servers)
- ✓ Which shows earn their cost? (viewing per dollar, hits vs the long tail)
- ✓ Why are people leaving? (churn, one-show signups, annual plans, bundles)
- ✓ Is it the market or just us? (are rival apps' profits down too?)
- Should ReelBox make movies for theaters? (box office)
  - **Gus**: A new business. We're fixing the old one first.
- How do we get more people to download the app? (app store ads)
  - **Gus**: Subscribers aren't the problem. Costs are.
- Which cameras should the studio buy? (equipment)
  - **Reel**: The shiny ones!
  - **Gus**: Too small to matter. Focus on the big costs.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Is it revenue or costs?
- ~ Why are people leaving?
  - **Gus**: Important, but first find which side of the equation moved.
- Which shows earn their cost?
  - **Gus**: You don't know it's show costs yet. Split revenue and costs first.

*What's your hypothesis?*

- ✓ Show spending grew faster than revenue, and people leave after one hit
- The price is too low, so raise it to fix profit
  - **Gus**: More people would cancel. The costs moved, not the price.
- Fewer people are subscribing, so profit fell
  - **Gus**: Reel said revenue is flat. Same people, same price.

#### Drive the case

*Data card:* Show spending rose from $500M to $650M a year. 10% of shows get 60% of all viewing. Monthly cancellations doubled, from 3% to 6% of subscribers.

*So what?*

- ✓ Most of the new spending buys shows few people watch. Spend on fewer, bigger hits, and give people a reason to stay.
- Viewing is spread too thin, so make even more shows to give everyone something to watch.
  - **Gus**: That's how spending grew in the first place. More shows, same viewing.
- Cancellations doubled, so the shows must be bad. Cut all new shows until people come back.
  - **Gus**: The hits are working. Cut the long tail, not everything.

*Math: 10M subscribers pay $10 a month. What's ReelBox's revenue in a year?*

- $120M
- ✓ $1.2B
- $12B

#### Close

*Your recommendation*

- ✓ Profit fell because show spending rose $150M while revenue stayed flat. Cut the long tail of shows few people watch and keep the hits, which brings back most of it. Add discounted yearly plans so people stay after one hit. The risk is losing a future hit, so test cuts on the weakest shows first.
- Profit fell because subscribers pay too little. Raise the price from $10 to $13 a month, which adds about $360M a year on 10M subscribers. The risk is more cancellations, so add a cheaper plan with ads for people who want to pay less.
  - **Gus**: Revenue didn't fall; costs rose. And with cancellations already doubling, a price rise pushes more people out.
- Profit fell because rival apps took viewers. Spend more on shows than the rivals for two years, then cut back once ReelBox has the most viewers. The risk is the cost, so pay for it with a small price increase and ads.
  - **Gus**: Spending more is what caused this. Viewers didn't leave for rivals; they left after one show.

**Reel**: Fewer shows. Bigger hits. Yearly plans.
**Reel**: Can the lighthouse be a hit?
**Wren**: Ask the 60%.

#### The Partner's debrief

**Reel**: What if we cut a show that would've become a hit?
**Wren**: That's why we start with the shows with the least viewing, and watch the numbers.

#### Hints

1. Reel made forty shows and everybody left.
2. Revenue or costs? Only one of them moved.
3. Which shows earn their cost, and why do people cancel?

*Every case solved:*

**Fizz**: Every floor's unstuck! The Duke's here. Launch Night is on.
**Gus**: Click Fizz when you're ready to pitch the whole Stack.

### Finale: Launch Night

*(narration)*: The lobby fills up. A spotlight finds Wren. The Duke taps his checkbook.
**Duke Mergeworth**: Four floors. Four pitches. One sentence each. Impress me.

**Duke Mergeworth**: The chip floor. What's Tinyvolt's pitch?

*Pitch 1 of 4 (The Chip Lab)*

- ✓ A $20 chip worth $70 to its buyer, sold at $50 on a 3-year deal.
- The cheapest smartwatch chip on the market, at $29 a chip.
  - **Duke Mergeworth**: Cheap is not a moat.
  - **Gus**: The battery life is worth more than that.
- A chip so good it can charge whatever it likes, $70 and up.
  - **Duke Mergeworth**: Then nobody switches.
  - **Gus**: Leave the buyer part of the value.

**Duke Mergeworth**: The cloud floor. Should I fund Plumcloud's AI servers?

*Pitch 2 of 4 (The Server Farm)*

- ✓ Yes, in steps: $50M first, with customers signed before servers are bought.
- Yes, all $200M now, before the big clouds catch up.
  - **Duke Mergeworth**: With no customers signed?
  - **Gus**: Empty servers earn nothing.
- No. The big clouds keep servers busier, so Plumcloud can't compete.
  - **Duke Mergeworth**: But they're sold out.
  - **Gus**: Spare power is exactly what's scarce.

**Duke Mergeworth**: Software. How does Quillwork double?

*Pitch 3 of 4 (The Greenhouse)*

- ✓ Sell more modules to the customers it has, then add one new vertical.
- Launch in Europe and two new verticals in year one.
  - **Duke Mergeworth**: With a small sales team?
  - **Gus**: New customers are the slow road here.
- Raise prices 20% and keep raising them.
  - **Duke Mergeworth**: Customers leave first.
  - **Gus**: Price alone can't double it.

**Duke Mergeworth**: The top floor. Why should ReelBox get a cent?

*Pitch 4 of 4 (The Stream Studio)*

- ✓ Fewer, bigger shows and yearly plans bring profit back to $200M.
- A price rise to $13 a month adds $360M a year.
  - **Duke Mergeworth**: And cancellations?
  - **Gus**: They'd rise again. Costs were the problem.
- Outspend every rival on shows for two years.
  - **Duke Mergeworth**: That's how they got here.

*Last question. What ties the whole Stack together?*

- ✓ Money flows down the Stack, and every layer wins by keeping what it built busy and its customers staying.
- The top floor matters most, because the app is the only layer customers ever see.
  - **Duke Mergeworth**: And it runs on what, air?
  - **Fizz**: It runs on all of us!
- Every layer should cut prices, so the whole Stack grows together faster.
  - **Duke Mergeworth**: Then nobody can pay for the layer below.

**Duke Mergeworth**: Chips, cloud, software, apps. Each one priced, sized and fixed. I'm writing checks.
*(narration)*: The tower's lights blink on, floor by floor, all the way up to the dish.
**Fizz**: Circuit Cove is launched! Come back any time. The Stack always has a new problem.

## 16. Ringtone Ridge: the Telecommunications world

*Build it once, fill it up, keep them on the line*

### The Switchboard (the world's HQ)

**Quill**: Wren! Gus! Welcome to Ringtone Ridge! I run the Switchboard. I connect every call. Sometimes to the right person!
**Quill**: Okafor's fund decides tonight whether to back the Ridge. And every stop on the line is stuck.
**Gus**: Then show us the line. What's out there?
**Quill**: Follow the glowing cable! Tower Peak, the Fiber Trench, the Phone Shop, the Call Center.
**Quill**: Here's the funny thing about phone companies. The network costs a fortune to build. Then each extra customer costs almost nothing!
**Gus**: So once it's built, the whole game is filling it, and stopping people from leaving.
**Quill**: Build it, fill it, keep it! Click the stops on the map, in order down the line.

### Tower Peak (Market entry)

*Host: Dr. Helga Sprocket*

*What this place teaches:*

**Dr. Helga Sprocket**: Welcome to Tower Peak! Every phone network starts with towers, and each one costs millions.
**Dr. Helga Sprocket**: The trick: a tower costs the same whether ten people use it or ten thousand.
**Gus**: So the first customers pay for the tower, and every one after that is nearly free?
**Dr. Helga Sprocket**: Exactly. What each customer pays a month is called ARPU. Average revenue per user. Say it like a sneeze.

*After the case is solved, clicking the host:*

**Dr. Helga Sprocket**: Rented towers, full of grannies who no longer hang up by accident.

**Case brief (Peakline Mobile):** Your client is Peakline Mobile, a mobile phone network. It wants to enter Pebble Valley, where 200K people use one network, Bigbar, and complain about its signal. Building 60 towers would cost $120M. The board wants the valley network to pay its own way within 3 years. The CEO has asked whether Peakline should enter, and how.

*Case type: Market entry*

#### The prompt

**Dr. Helga Sprocket**: We are entering Pebble Valley. Sixty towers! I have packed the towers.
**Wren**: You packed... the towers?
**Dr. Helga Sprocket**: In very large suitcases. Now tell me it pays.

#### Objective

*Goal*

- ✓ decide whether to enter Pebble Valley, and how
- find how to win more customers where Peakline has towers today
  - **Gus**: That's the business it has. The question is the new valley.
- decide how tall each of the new towers should be
  - **Dr. Helga Sprocket**: Tall! Next question.
  - **Gus**: Engineering detail. The CEO asked whether to go at all.

*Metric*

- ✓ whether the valley network pays its own way
- Peakline's share of the valley's 200K people
  - **Gus**: Share only matters if it pays for the towers.
- how many towers Peakline owns in total
  - **Gus**: More towers isn't the goal. Paying for them is.

*Timeframe*

- ✓ within 3 years
- by the end of this year
  - **Gus**: The board gave 3 years. Towers take time to fill.
- within 10 years, the life of a tower
  - **Gus**: Towers last that long, but the board said 3.

**Wren**: So you want to know whether to enter Pebble Valley and how, and the network has to pay its own way within 3 years.
**Dr. Helga Sprocket**: Yes. And the suitcases are non-refundable.

#### Question Lanterns

- ✓ Why do people complain about Bigbar?
  - **Dr. Helga Sprocket**: Its signal drops in the hills. People hang up on their grannies by accident.
- ✓ Do we have to build every tower ourselves?
  - **Dr. Helga Sprocket**: No. Spire Co already owns towers. It rents space on them for half what our own would cost us each year.
- ✓ What do customers pay?
  - **Dr. Helga Sprocket**: About $40 a month. Same as Bigbar.
- How do cell towers work?
  - **Gus**: Radio waves. Lovely. Doesn't tell you if it pays.
- What color should the towers be?
  - **Dr. Helga Sprocket**: Red. Obviously.
  - **Gus**: Ask what decides the money.
- Should we enter?
  - **Gus**: That's yours to answer, not hers.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Is the valley attractive? (200K people, unhappy with Bigbar, what they pay)
- ✓ Can Peakline win customers? (better signal, price, how Bigbar fights back)
- ✓ How many customers pay for the network? (tower cost, running cost, break-even)
- ✓ How should we enter? (build, rent towers, start in the worst-signal hills)
- Should Peakline make its own phones? (handsets)
  - **Gus**: A different business. We sell the network, not the phones.
- How do radio waves travel? (physics)
  - **Dr. Helga Sprocket**: Through the air. Next.
  - **Gus**: Interesting, but it doesn't decide the money.
- How do we cut costs in our other valleys? (old towers)
  - **Gus**: That's the business we have. Stay on the new valley.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Is the valley attractive?
- ~ How many customers pay for the network?
  - **Gus**: That's the test, but you need people and prices from the market first.
- How should we enter?
  - **Gus**: Decide whether before deciding how.

*What's your hypothesis?*

- ✓ Enter, if enough unhappy Bigbar customers switch to fill the towers
- Enter with the lowest prices, since price is all customers care about
  - **Gus**: They complain about signal, not price. And a price war empties both networks.
- Stay out, because Bigbar already has every customer in the valley
  - **Gus**: Every unhappy customer. That's an opening, not a wall.

#### Drive the case

*Data card:* 60 towers cost $120M: about $12M a year spread over 10 years, plus $12M a year to run. $24M a year in all. Customers pay $40 a month. A new network usually wins about 15% of a valley in 3 years.

*So what?*

- ✓ Building it all needs about 50K customers, a quarter of the valley. Newcomers win 15%, so building alone won't pay.
- 200K people at $40 a month is $8M a month. The valley easily pays for $24M a year of towers. Build them all.
  - **Gus**: Only if Peakline wins everyone. It'll win a slice.
- A quarter of the valley is far too many people to win away from Bigbar. Peakline should stay out of Pebble Valley.
  - **Gus**: Too many if we build alone. Is there a cheaper way to get towers?

*Math: The network costs $24M a year. Each customer pays $40 a month. How many customers does it take to cover the cost?*

- 5K
- ✓ 50K
- 600K

#### Close

*Your recommendation*

- ✓ Enter on Spire Co's rented towers, not 60 of our own. That halves the cost, so about 25K customers pay for it, under the 15% a newcomer wins in 3 years. Start where Bigbar's signal drops. The risk is a price war, so compete on signal.
- Enter big. Build all 60 towers now, since 200K unhappy people paying $40 a month is almost $100M a year. The risk is a slow start, so price well below Bigbar to fill the network fast and win as much share as we can in the first year.
  - **Gus**: That counts every person in the valley. A newcomer wins about 15%, and a price war shrinks what each one pays.
- Stay out. Paying for 60 towers takes 50K customers, a quarter of the valley, and newcomers only win about 15% in 3 years. The risk is missing out on the valley, so sell Peakline phone plans through Bigbar's shops instead and share the money.
  - **Gus**: That's the cost if we build alone. Renting towers changes the math.

**Dr. Helga Sprocket**: Rented towers. I can unpack the suitcases!
**Wren**: All sixty?
**Dr. Helga Sprocket**: I will keep one. For sentiment.

#### The Partner's debrief

**Dr. Helga Sprocket**: What if Spire Co raises the rent later?
**Wren**: Sign a long lease now, while Peakline is the new tenant it wants.

#### Hints

1. Helga wants to build sixty towers before checking who will use them.
2. A tower costs the same whether ten people use it or ten thousand. How many does it take to pay?
3. Do the towers have to be Peakline's own?

### The Fiber Trench (M&A)

*Host: Duke Mergeworth*

*What this place teaches:*

**Duke Mergeworth**: A trench! Inside: fiber. Glass threads that carry the internet as light.
**Duke Mergeworth**: Most of the cost is the digging, not the glass. Once it's dug, the cable lasts thirty years.
**Gus**: So one cable past each door is plenty. A second one just splits the customers.
**Duke Mergeworth**: And then each sits there, half-empty, glowing at nobody.

*After the case is solved, clicking the host:*

**Duke Mergeworth**: My glowing worm is filling up nicely.

**Case brief (Burrow Broadband):** Your client is Burrow Broadband, which sells internet over old copper wires to 15K homes in Mossbury, a town of 40K homes. Its customers are leaving for Glowline, a small company that already laid fiber past every home in town. Burrow can dig its own fiber for $80M, or buy Glowline, whose owner asks $100M. The CEO has asked which to do.

*Case type: M&A*

#### The prompt

**Duke Mergeworth**: I could dig my own trench, or buy Glowline's. Glowline's glows! I want to buy it.
**Wren**: Even though digging is cheaper?
**Duke Mergeworth**: Digging is muddy. Glowing is not.

#### Objective

*Goal*

- ✓ decide whether to buy Glowline or dig Burrow's own fiber
- find how to stop customers leaving the copper network
  - **Gus**: Copper is the old business. The question is how Burrow gets fiber.
- decide which new town to lay fiber in next
  - **Gus**: Mossbury is the town. Stay on the choice in front of you.

*Metric*

- ✓ the cheaper path once time and lost customers are counted
- the lower price tag, whichever of the two numbers is smaller
  - **Gus**: The price tag isn't the whole cost. Ask what each choice loses on the way.
- the number of homes the new fiber passes
  - **Gus**: Both choices pass every home. That can't decide it.

*Scope*

- ✓ Mossbury's 40K homes
- every town Burrow serves
  - **Gus**: The choice is about one town.
- only today's copper customers
  - **Gus**: The fiber passes every home. Count the whole town.

**Wren**: So you want to know whether to buy Glowline or dig your own fiber in Mossbury, whichever costs least once you count time and lost customers.
**Duke Mergeworth**: And which one glows.

#### Question Lanterns

- ✓ How many homes buy from Glowline?
  - **Duke Mergeworth**: Hardly any. It never opened a shop or ran an ad. Lovely cables, no customers.
- ✓ How long would digging take?
  - **Duke Mergeworth**: Two years. Meanwhile our copper customers keep walking over to Glowline.
- ✓ What if both of us have fiber?
  - **Duke Mergeworth**: Two cables past every door. We'd fight on price for the same homes.
- How does fiber carry light?
  - **Gus**: Very quickly. It doesn't pick between buy and dig.
- Can we buy the whole town too?
  - **Duke Mergeworth**: Can we?
  - **Gus**: No.
- What is Glowline's logo?
  - **Duke Mergeworth**: A glowing worm.
  - **Gus**: Charming. Not a reason to pay for it.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What does digging really cost? (the price, 2 years, customers lost meanwhile)
- ✓ What does buying really get us? (fiber in the ground, Glowline's customers, its condition)
- ✓ How fast can we fill the network? (moving our customers over, homes that don't buy yet)
- ✓ What's a fair price for Glowline? (what it earns, what digging costs, other buyers)
- Should Burrow keep its copper wires forever? (old network)
  - **Gus**: Copper's on its way out. The choice is how fiber arrives.
- How does fiber work? (glass, light)
  - **Duke Mergeworth**: Magic glowing spaghetti.
  - **Gus**: Only its cost and customers matter here.
- Should Burrow buy other companies too? (more deals)
  - **Gus**: One deal at a time. Mossbury first.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What does digging really cost?
- ~ What does buying really get us?
  - **Gus**: Good, but you need the cost of digging to know what buying is worth.
- What's a fair price for Glowline?
  - **Gus**: Price comes last, once you know what both paths are worth.

*What's your hypothesis?*

- ✓ Buy: Glowline's fiber is mostly empty, and our customers can fill it
- Dig: it's $20M cheaper, and Burrow would own every inch of it
  - **Gus**: Cheaper on paper. Two years of lost customers and a price war cost more.
- Wait: Glowline is struggling, so buy it much more cheaply later on
  - **Gus**: And keep losing customers to it while you wait.

#### Drive the case

*Data card:* Glowline's fiber passes all 40K homes, but only 10% buy from it. Digging takes 2 years, and Burrow loses about 3K customers a year meanwhile. Customers pay $50 a month.

*So what?*

- ✓ Glowline's network is 90% empty. Buying it and moving our 15K customers on fills it now; digging splits the town.
- Digging saves $20M and Burrow owns the whole network. Lost customers will come back once our fiber is ready.
  - **Gus**: Would they? They'd be happy Glowline customers by then.
- Only 10% buy from Glowline, so its fiber must be poor. Dig our own network instead, and do it properly.
  - **Duke Mergeworth**: Its cables glow beautifully.
  - **Gus**: Few buy because it never advertised, not because the fiber is bad.

*Math: While Burrow digs for 2 years, it loses 3K customers a year, each paying $50 a month. How much yearly revenue is gone by the end?*

- $300K
- $1.8M
- ✓ $3.6M

#### Close

*Your recommendation*

- ✓ Buy Glowline. Its fiber passes all 40K homes but is 90% empty, so moving our 15K customers on fills it now. Digging takes 2 years, loses $3.6M a year of customers and splits the town. Offer under $100M. The risk is hidden damage, so inspect it first.
- Dig our own fiber. It costs $80M, $20M less than Glowline, and Burrow owns every inch. Win back the customers we lose with a discount once it's ready. The risk is the 2-year wait, so dig the busiest streets first and switch them over early.
  - **Gus**: Two networks past every door means both stay half-empty. A price war eats the $20M saving.
- Wait for Glowline to struggle. Only 10% of homes buy from it, so its owner will have to sell for far less within a year or two. The risk is losing customers meanwhile, so cut copper prices to keep them until the deal is done.
  - **Gus**: You'd lose 3K customers a year waiting, and they'd be the ones filling Glowline's network.

**Duke Mergeworth**: I'm buying a glowing worm!
**Wren**: You're buying an empty network, and filling it.
**Duke Mergeworth**: Also that.

#### The Partner's debrief

**Duke Mergeworth**: What if the owner won't go under $100M?
**Wren**: Then compare it with digging plus two years of lost customers. That's the most it's worth to us.

#### Hints

1. The Duke likes things that glow.
2. Digging's price tag isn't its whole cost. What happens during the 2 years?
3. A network only earns when it's full. How full is Glowline's?

### The Phone Shop (Pricing)

*Host: Barnaby Bunch*

*What this place teaches:*

**Barnaby Bunch**: The Phone Shop! This is where the network gets filled, one customer at a time.
**Barnaby Bunch**: Ads, staff, a free phone... it all adds up. That's the cost to win a customer.
**Gus**: And it's only worth it if they stay long enough to pay it back.
**Barnaby Bunch**: People who buy two things from us, phone and internet, stay longest. That's a bundle. I call it a hug.

*After the case is solved, clicking the host:*

**Barnaby Bunch**: Bundles are flying off the shelves. It's still raining. I don't mind.

**Case brief (Bramble Mobile):** Your client is Bramble Mobile, a phone network that also sells home internet. Its shop gives a free $600 phone to everyone who signs up for a $30-a-month plan. Sign-ups are high, but each new customer loses money. The head of sales has asked how to change the offer so new customers make money, within the next year.

*Case type: Pricing*

#### The prompt

**Barnaby Bunch**: Free phones! Everyone loves free phones! We sign up hundreds a week. And we lose money on every one.
**Wren**: Why?
**Barnaby Bunch**: It's the rain. People come in to get dry and leave with a phone.

#### Objective

*Goal*

- ✓ change the sign-up offer so new customers make money
- sign up even more new customers every single week
  - **Gus**: More customers who lose money just loses more money.
- stop selling phones in the shop, and sell only plans
  - **Barnaby Bunch**: But the shop is all phones!
  - **Gus**: Too far. The question is the offer, not the shop.

*Metric*

- ✓ profit from each customer over the time they stay
- the number of sign-ups each week
  - **Gus**: Sign-ups are high already. They're not the problem to fix.
- profit from each customer in their first month
  - **Gus**: Customers pay for many months. Count all of them.

*Timeframe*

- ✓ within the next year
- by this coming weekend
  - **Barnaby Bunch**: This weekend it might rain.
  - **Gus**: The ask was within the next year.
- within five years
  - **Gus**: He said within the next year.

**Wren**: So you want an offer that makes each new customer profitable over the time they stay, within the next year.
**Barnaby Bunch**: And that works in the rain.

#### Question Lanterns

- ✓ What does it cost to win one customer?
  - **Barnaby Bunch**: The phone, plus about $150 in ads and shop staff.
- ✓ How long do customers stay?
  - **Barnaby Bunch**: Under two years. Many leave as soon as their free phone gets old.
- ✓ Do any customers stay longer?
  - **Barnaby Bunch**: The ones who also take our home internet. Leaving means changing two things. Nobody can be bothered.
- What's the most popular phone color?
  - **Barnaby Bunch**: Puddle blue.
  - **Gus**: Doesn't set the offer.
- How much do rival shops spend on balloons?
  - **Gus**: Balloons aren't the cost that matters.
- Is it the rain?
  - **Barnaby Bunch**: Yes.
  - **Gus**: Ask for a fact, not a feeling.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What does it cost to win a customer? (free phone, ads, shop staff)
- ✓ What is a customer worth? (profit each month, how many months they stay)
- ✓ Which offers keep people longer? (bundles with home internet, phone payments)
- ✓ What are rivals offering? (would customers walk without a free phone?)
- How do we get more people into the shop? (signs, balloons)
  - **Gus**: The shop is busy. What each sign-up costs is the problem.
- Should Bramble build more towers? (network)
  - **Gus**: The network has room. Filling it profitably is the job.
- How much do phones cost to make? (factories)
  - **Gus**: We buy phones, we don't make them. Only our cost matters.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What does it cost to win a customer?
- ~ What is a customer worth over time?
  - **Gus**: Good, but the free phone is the clue. Start with what winning one costs.
- What are rivals offering in their shops?
  - **Gus**: Check rivals once you know your own numbers.

*What's your hypothesis?*

- ✓ Winning a customer costs more than they bring in before they leave
- The $30 plan is priced too low, so raise it to cover the phone
  - **Gus**: A higher price pushes people out sooner. The phone is the big cost.
- People want better phones, so give away pricier ones for free
  - **Barnaby Bunch**: Pricier free phones!
  - **Gus**: That makes each customer lose even more.

#### Drive the case

*Data card:* A plan pays $30 a month and costs $5 a month to serve. Winning a customer costs $750: the $600 phone plus $150 in ads. Customers stay 20 months; those who also take home internet stay 40.

*So what?*

- ✓ A customer brings in $500 but costs $750 to win. One who also takes home internet brings $1,000, so win those.
- A customer pays $30 for 20 months, which is $600 and covers the phone. The offer basically works as it is.
  - **Gus**: That's revenue, not profit, and the ads cost too. Use $25 a month.
- Customers only stay 20 months, so the network must be poor. Spend on better signal so they stay longer.
  - **Gus**: Bundled customers stay twice as long on the same network. It's the offer, not the signal.

*Math: A customer brings $25 a month of profit and stays 20 months. What is one customer worth?*

- $300
- ✓ $500
- $600

#### Close

*Your recommendation*

- ✓ Stop the free phone. Sell phones in monthly payments, with a discount for adding home internet. A $500 customer can't cover a $750 cost to win, but a bundled one stays 40 months, worth about $1,000. The risk is fewer sign-ups, so test it in one shop.
- Keep the free phone but raise the plan from $30 to $40 a month. That adds $10 a month, so 20 months covers far more of the phone. The risk is people leaving sooner, so add free texts and extra data to make the price rise feel fair to them.
  - **Gus**: A higher price makes people leave sooner, and the $750 cost to win doesn't move.
- Keep the free phone and push harder, with more ads and longer opening hours, since sign-ups are high and the network has room. The risk is the ad bill, so put up more balloons outside the shop instead, because balloons are cheap and cheerful.
  - **Barnaby Bunch**: I do love balloons.
  - **Gus**: Every new customer loses $250. More of them loses more.

**Barnaby Bunch**: No more free phones. Bundles instead.
**Wren**: And it's sunny outside.
**Barnaby Bunch**: Don't jinx it.

#### The Partner's debrief

**Barnaby Bunch**: What if rivals keep giving phones away?
**Wren**: Let them. Their customers leave after 20 months. Ours stay 40.

#### Hints

1. Barnaby's shop is busy, and losing money.
2. What does winning a customer cost, and what do they bring in before leaving?
3. Which customers stay twice as long?

### The Call Center (Operations)

*Host: Fizz*

*What this place teaches:*

**Fizz**: Last stop. People call here about bills, broken internet, or to cancel.
**Fizz**: Every month, some customers leave. That's called churn.
**Gus**: And each one who leaves has to be won again at the shop, at full price.
**Fizz**: So keeping a customer is cheaper than winning a new one. Corporate still wants a cut, though.

*After the case is solved, clicking the host:*

**Fizz**: Half the calls, all the customers. And I made lunch.

**Case brief (Chatterbox Telecom):** Your client is Chatterbox Telecom, a phone and internet company with 1M customers. Its call center costs $60M a year, and the finance chief wants that cut by 20% within a year. The head of the call center has asked where to cut.

*Case type: Operations*

#### The prompt

**Fizz**: Twenty percent. Easy. See that team? They only talk to people who want to quit. Close it. Lunch?
**Wren**: Who are they?
**Fizz**: The save team. They save people. From leaving. Hm.

#### Objective

*Goal*

- ✓ find where to cut the call center's costs
- find how to win more new customers
  - **Gus**: That's the shop's job. This is about the call center's cost.
- decide whether to close the call center
  - **Fizz**: Tempting.
  - **Gus**: The ask is a cut, not closing it.

*Metric*

- ✓ 20% off the $60M cost, without losing customers
- the number of calls answered per hour
  - **Gus**: Faster calls might help. The target is cost.
- 20% fewer people working in the call center
  - **Gus**: The target is cost, not people. There may be better ways.

*Timeframe*

- ✓ within a year
- by next month
  - **Fizz**: Lunch is next month.
  - **Gus**: The finance chief said within a year.
- over three years
  - **Gus**: Within a year.

**Wren**: So you need 20% off the call center's $60M cost within a year, without losing customers.
**Fizz**: And without missing lunch.

#### Question Lanterns

- ✓ Why do people call?
  - **Fizz**: Mostly bills. Our bill has fourteen lines. Nobody knows what line nine is. Not even me.
- ✓ What does the save team do?
  - **Fizz**: When someone calls to cancel, they offer a better deal. Half the callers stay.
- ✓ Can customers fix things themselves?
  - **Fizz**: Our app can't show the bill. So everyone calls.
- What music plays on hold?
  - **Fizz**: Panpipes.
  - **Gus**: Soothing. Not the cost.
- How many chairs are in here?
  - **Gus**: Too small to matter.
- Can we just stop answering?
  - **Fizz**: Ooh.
  - **Gus**: Customers would leave. That's the opposite of the goal.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ Why do people call? (bills, broken internet, cancellations)
- ✓ Which calls could we prevent? (clearer bills, the app, fixing faults first)
- ✓ What does each team cost, and what does it earn? (the save team keeps customers)
- ✓ How cheaply can we answer what's left? (chat, the app, sending calls to the right team)
- How do we cut a fifth of the agents? (layoffs)
  - **Gus**: That's a fix, and maybe the wrong one. First find why people call.
- Should we move to a fancier office? (rent)
  - **Fizz**: Fancier is not cheaper.
  - **Gus**: Rent is small next to the calls.
- How do we sell more phones? (the shop)
  - **Gus**: That's revenue at the shop. This is the call center's cost.

#### Plant your flag

*Which bucket do you start with?*

- ✓ Why do people call?
- ~ What does each team cost, and earn?
  - **Gus**: Useful, but the biggest cost is calls. Find what drives them first.
- How cheaply can we answer what's left?
  - **Gus**: You don't know what's left yet. Start with why they call.

*What's your hypothesis?*

- ✓ Most calls are avoidable bill questions, and the save team pays for itself
- The save team is the waste, since everyone it talks to wants to leave
  - **Fizz**: That was my plan.
  - **Gus**: Half of them stay. That's not waste.
- Agents are too slow, so making every call shorter is the big saving
  - **Gus**: Shorter calls trim a little. Fewer calls cut a lot.

#### Drive the case

*Data card:* 6M calls a year, at about $10 each. 40% are questions about the bill. The save team takes 300K cancel calls a year and keeps half of those customers, who pay $40 a month.

*So what?*

- ✓ Bill calls cost $24M a year, and a clearer bill prevents many. The save team costs $3M and keeps far more.
- The save team takes 300K calls a year. Closing it cuts $3M at once, the easiest saving on the list.
  - **Gus**: And loses 150K customers. At $40 a month, that's $72M a year walking out.
- 6M calls at $10 each is $60M. Cut 20% of calls by only answering the phones on weekdays.
  - **Gus**: People would still have questions, just angrier ones. Remove the reason for the call.

*Math: 6M calls a year cost $10 each, and 40% are about the bill. If a clearer bill halves the bill calls, how much is saved a year?*

- ✓ $12M
- $24M
- $30M

#### Close

*Your recommendation*

- ✓ Cut the calls, not the save team. A clearer bill halves bill questions and saves $12M, the full 20%. The save team costs $3M a year but keeps 150K customers paying $40 a month, worth $72M a year. The risk is a new bill confusing people too, so test it in one region.
- Close the save team and trim agents evenly. The save team costs $3M a year and only talks to people who want to leave anyway, and trimming 15% of agents covers the rest of the 20%. The risk is longer waits, so add a friendly hold message and a call-back button.
  - **Gus**: Half of those callers stay. Closing the save team loses $72M a year to save $3M.
- Move all calls to a cheaper call center abroad. Calls cost $10 each, and cheaper agents could halve that, saving up to $30M a year, well over the 20% target. The risk is worse service, so keep a small local team just for complaints and cancels.
  - **Gus**: Cheaper calls about a confusing bill are still calls. And worse service means more people cancel.

**Fizz**: A clearer bill. Who knew line nine cost twelve million?
**Wren**: What was line nine?
**Fizz**: Still nobody knows. It's gone now.

#### The Partner's debrief

**Fizz**: What if the new bill makes people call more?
**Wren**: That's why we test it in one region first, and count the calls.

#### Hints

1. Fizz wants to close the team that keeps customers.
2. Don't cut anything until you know why people call.
3. Which calls could be prevented, and what does the save team keep?

*Every case solved:*

**Quill**: Every stop is unstuck! Okafor's here. I put the call straight through. To the lobby.
**Gus**: Click Quill when you're ready to pitch the whole Ridge.

### Finale: The Big Call

*(narration)*: Quill plugs in one last cable. Every light on the Switchboard glows.
**Okafor**: Four stops on the line. One sentence each. Then I decide.

**Okafor**: Tower Peak. Should Peakline enter Pebble Valley?

*Pitch 1 of 4 (Tower Peak)*

- ✓ Yes, on rented towers: half the cost, so 25K customers pay for it.
- Yes, build all 60 towers now and win the valley on price.
  - **Okafor**: With a newcomer's 15%?
  - **Gus**: Building alone needs a quarter of the valley.
- No. It takes a quarter of the valley to pay for the towers.
  - **Okafor**: Only if you build them.
  - **Gus**: Renting halves the bill.

**Okafor**: The Fiber Trench. Dig or buy?

*Pitch 2 of 4 (The Fiber Trench)*

- ✓ Buy Glowline's empty fiber and fill it with Burrow's customers.
- Dig our own. It's $20M cheaper than buying.
  - **Okafor**: And two years of losses?
  - **Gus**: Plus a price war over the same homes.
- Wait for Glowline to struggle, then buy it cheap.
  - **Okafor**: While your customers walk over to it?

**Okafor**: The Phone Shop. How does Bramble make money on new customers?

*Pitch 3 of 4 (The Phone Shop)*

- ✓ Swap the free phone for bundles, which keep customers twice as long.
- Raise the plan price until it pays for the free phone.
  - **Okafor**: And they leave sooner.
  - **Gus**: The cost to win them doesn't move.
- More ads, more sign-ups. The network has plenty of room.
  - **Okafor**: More customers, each one losing money?

**Okafor**: The Call Center. Where does the 20% come from?

*Pitch 4 of 4 (The Call Center)*

- ✓ A clearer bill halves the bill calls, and the save team stays.
- Close the save team. Its callers want to leave anyway.
  - **Okafor**: Half of them stay.
  - **Gus**: That's $72M a year lost to save $3M.
- Move every call abroad, where agents are cheaper.
  - **Okafor**: Cheaper confusion is still confusion.

*Last question. What ties the whole Ridge together?*

- ✓ Build the network once, then fill it and keep people on it, because each extra customer costs almost nothing.
- Whoever builds the biggest network wins, so keep building more towers and trenches than every rival.
  - **Okafor**: Empty towers earn nothing.
  - **Quill**: Ask Glowline!
- Win customers at any price, because on a network that's already built every sign-up is pure profit.
  - **Okafor**: Not if winning them costs more than they pay.
  - **Gus**: Ask Barnaby's free phones.

**Okafor**: Rent the towers, buy the trench, bundle the shop, fix the bill. I'm in.
*(narration)*: Down the valley, the glowing cable lights up, stop by stop, all the way to the giant phone.
**Quill**: Ringtone Ridge is connected! Call any time. I'll put you through. Probably.

## 17. Kilowatt Creek: the Utilities world

*Follow the line downhill: power and water flow down, money flows back up*

### The Powerhouse (the world's HQ)

**Moss**: Wren! Gus! Welcome to Kilowatt Creek. This powerhouse lights the whole valley.
**Moss**: Tomorrow is the Big Hearing, when Commissioner Helga decides what we may charge. And every stop down the line has a problem.
**Gus**: Wait. Somebody else decides your price?
**Moss**: We're the only power company in town. One set of wires, one set of pipes. No rivals to keep us honest, so Helga does.
**Wren**: Then how do you make money?
**Moss**: We earn a fair return on what we build: poles, pipes, plants. Helga lets us earn it, if we build wisely and keep the lights on.
**Moss**: Power and water flow downhill to the houses. Money flows back up, at the price Helga sets.
**Gus**: So we follow the line downhill, from here to the houses. Click each stop on the map.

### The Substation (Operations)

*Host: Okafor*

*What this place teaches:*

**Okafor**: Welcome to the substation! It steps the power down so it's safe for houses.
**Okafor**: Here's the thing: power can't wait on a shelf. We make it the moment someone flips a switch.
**Okafor**: So everything must be big enough for the hottest afternoon of the year. That's called the peak.
**Gus**: And the rest of the year, it's bigger than it needs to be. Expensive.

*After the case is solved, clicking the host:*

**Okafor**: Five thousand thermostats, and a substation that finally stopped sweating.

**Case brief (Creek Light & Power):** Your client is Creek Light & Power, the only power company in the town of Kilowatt Creek. On the hottest summer afternoons, everyone's air conditioning overloads the Maple Street substation, and next summer it could fail. Upgrading it would cost $30M. The operations chief has asked how to keep the lights on next summer at the lowest cost to customers.

*Case type: Operations*

#### The prompt

**Okafor**: The Maple Street substation is sweating! Every hot afternoon it hums like a kettle about to boil over.
**Wren**: Every afternoon?
**Okafor**: Well, about 40 hours a year. But those 40 hours are terrifying. I want the $30M upgrade by next summer.

#### Objective

*Goal*

- ✓ keep the lights on at the peak, at the lowest cost
- find how to sell more power on hot afternoons
  - **Gus**: Selling more at the peak is the problem, not the goal.
- decide whether to build a bigger power plant for town
  - **Gus**: The plant makes plenty. The squeeze is at the substation.

*Metric*

- ✓ cost to customers, with no blackouts
- the size of the upgrade, as big as we can get
  - **Gus**: Bigger isn't the goal. Customers pay for every bolt.
- the return Creek earns on what it builds
  - **Gus**: The regulator only lets you earn on wise spending. Start from what customers pay.

*Timeframe*

- ✓ before next summer
- over the next 30 years
  - **Gus**: The substation might fail next summer. That's the deadline.
- by this afternoon
  - **Okafor**: It's winter! It's fine today.
  - **Gus**: Listen for the deadline.

**Wren**: So you need the cheapest way to keep Maple Street's lights on through the hottest afternoons, with no blackouts, ready before next summer.
**Okafor**: And my kettle stops sweating.

#### Question Lanterns

- ✓ How far over its limit does it get?
  - **Okafor**: At the peak, the street needs 110 megawatts. The substation is built for 100. The rest of the year it's half that.
- ✓ What causes the peak?
  - **Okafor**: Air conditioners. Everyone gets home at five on a hot day and cranks them up at once.
- ✓ Would the regulator approve the $30M?
  - **Okafor**: Only if it's the wise choice. Commissioner Helga always asks what cheaper fixes we tried.
- How does a transformer work?
  - **Gus**: Magnets and coils. Lovely. Doesn't make the fix cheaper.
- Could we sell power to the next town?
  - **Gus**: That's a growth idea. We're fixing a squeeze.
- Is $30M a lot?
  - **Gus**: Compared with what? That's what the case will tell us.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How big and how long is the peak? (megawatts over the limit, hours a year)
- ✓ What are all the ways to cover it? (upgrade, pay homes to cut use, a battery)
- ✓ What does each option cost customers? (up front, each year, per megawatt)
- ✓ Will it keep the lights on, and will the regulator approve? (reliability, prudence)
- How do we sell more power at the peak? (promotions)
  - **Gus**: The peak is the problem. Selling more makes it worse.
- Should we build a new power plant? (plant size, fuel)
  - **Gus**: The plant makes enough. The bottleneck is the substation.
- How do we earn the most on what we build? (bigger projects)
  - **Gus**: Building more just to earn more is exactly what the regulator is there to stop.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How big and how long is the peak?
- ~ What are all the ways to cover it?
  - **Gus**: Good, but size the problem first, so you know how much to cover.
- What does each option cost customers?
  - **Gus**: You need the options before you can price them.

*What's your hypothesis?*

- ✓ The peak is short, so a cheaper fix than the upgrade can cover it
- Build the $30M upgrade now, because reliability always beats cost
  - **Gus**: Reliability matters, but customers pay. Does a 40-hour problem need $30M?
- Ask everyone in town to use less power, all year round
  - **Gus**: The problem is 40 hours a year, not the whole year.

#### Drive the case

*Data card:* At the peak, Maple Street needs 110 MW but the substation carries 100 MW, for about 40 hours a year. A smart thermostat program pays homes $100 a year to pre-cool and dial back at the peak. Every 1,000 homes cut 2 MW.

*So what?*

- ✓ The gap is 10 MW for 40 hours. Thermostats in 5,000 homes cover it for far less than $30M.
- The substation is only 10% over its limit, which is small. It can ride out one more summer.
  - **Gus**: 10% over on the hottest day is how substations melt. Cover the gap.
- Thermostats only cut 2 MW, far short of the 10 MW gap. The upgrade is the only real fix.
  - **Gus**: That's 2 MW per 1,000 homes. 5,000 homes cut 10.

*Math: A thermostat program pays 5,000 homes $100 a year each. What does it cost a year?*

- $50K
- ✓ $500K
- $5M

#### Close

*Your recommendation*

- ✓ Skip the $30M upgrade for now. Pay 5,000 homes $100 a year to pre-cool and dial back, which covers the 10 MW gap for $500K a year. Show the regulator the savings. The risk is homes opting out at the peak, so add a small battery as backup.
- Build the $30M upgrade before next summer. The street needs 110 MW on a 100 MW substation, and blackouts are never okay. The regulator will approve it, since it adds to the rate base and Creek earns a return on it for years.
  - **Gus**: Earning on it isn't a reason the regulator accepts. A much cheaper fix covers 40 hours.
- Ask everyone in town to use less power all summer, with ads and a 'Cool It' pledge, cutting use by 10%. It costs almost nothing and covers the gap. The risk is people forgetting, so send reminder texts and fridge magnets on hot days.
  - **Gus**: A pledge can't promise 10 MW at five o'clock on the hottest day. Paid thermostats can.

**Okafor**: Five thousand thermostats. Zero boiling kettles.
**Gus**: And a regulator who can say yes.

#### The Partner's debrief

**Okafor**: What if the town keeps growing?
**Wren**: Then we upgrade later, when the peak is big enough to need it.

#### Hints

1. Okafor wants $30M for 40 hours a year.
2. How big is the peak, and how long does it last?
3. Cover the gap at the lowest cost to customers.

### The Water Tower (Investment)

*Host: Barnaby Bunch*

*What this place teaches:*

**Barnaby Bunch**: Water works like power. One company, one set of pipes, and Helga sets the price.
**Barnaby Bunch**: Everything we build goes in the rate base. Each year, Helga lets us earn a set return on it, like interest.
**Gus**: So building earns money. Doesn't that make you want to build everything?
**Barnaby Bunch**: It would! That's why Helga only counts what's wise.

*After the case is solved, clicking the host:*

**Barnaby Bunch**: New pipes, no leaks. I've taught the buckets to knit.

**Case brief (Clearbrook Water):** Your client is Clearbrook Water, the only water company in Kilowatt Creek. The town is growing and will run short of water in 5 years. The CEO plans a $150M new reservoir, but a third of the clean water leaks out of old pipes before it reaches a tap. The CEO has asked which to build, and how to win the regulator's approval.

*Case type: Investment*

#### The prompt

**Barnaby Bunch**: A reservoir! A beautiful lake of our very own! With ducks!
**Wren**: And the leaky pipes?
**Barnaby Bunch**: Oh, they've always dripped. I just put out more buckets.

#### Objective

*Goal*

- ✓ decide whether to build the reservoir or fix the leaks
- find how to get customers to use a lot less water at home
  - **Gus**: That could help, but the choice on the table is what to build.
- find the best place to put more buckets
  - **Barnaby Bunch**: I'm very good at buckets!
  - **Gus**: The buckets are a symptom.

*Metric*

- ✓ enough water, at the lowest cost to customers
- the biggest project, since we earn on what we build
  - **Gus**: The regulator only lets you earn on wise building. Bigger isn't wiser.
- the size of the new reservoir, in gallons
  - **Gus**: Gallons stored don't help if a third leaks out on the way.

*Timeframe*

- ✓ before the town runs short in 5 years
- by the start of this coming summer
  - **Gus**: The shortage is years away. There's time to plan properly.
- over the next 50 years, as long as pipes last
  - **Gus**: Pipes do last that long, but the town runs short much sooner.

**Wren**: So the town runs short of water in 5 years, and you need to choose between a $150M reservoir and fixing leaks, at the lowest cost, in a way the regulator approves.
**Barnaby Bunch**: And the ducks?
**Gus**: Pending.

#### Question Lanterns

- ✓ How much water do you clean, and how much leaks?
  - **Barnaby Bunch**: We clean 30M gallons a day. About 10M leak out before anyone drinks them.
- ✓ How much more will the town need?
  - **Barnaby Bunch**: About 4M more gallons a day in 5 years. New houses everywhere!
- ✓ What does the regulator look for?
  - **Barnaby Bunch**: Commissioner Helga says: solve the problem at the lowest cost to customers. Then we earn our 8% on it.
- What kind of ducks?
  - **Barnaby Bunch**: Mallards!
  - **Gus**: Not a factor.
- How do you clean water?
  - **Gus**: Filters and science. Not the question.
- Should we bottle our water and sell it?
  - **Gus**: A new business. We're choosing what to build.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How short will we be? (water needed in 5 years vs water reaching taps)
- ✓ What does each fix deliver? (new gallons from a reservoir vs gallons saved from leaks)
- ✓ What does each cost customers? (build cost, running costs, the return we earn)
- ✓ Will the regulator approve it? (lowest cost, reliability, the town's support)
- How do we sell more water? (new customers, swimming pools)
  - **Gus**: We're running short. Selling more makes it worse.
- Where do the happiest ducks live? (ponds, lakes)
  - **Barnaby Bunch**: Ponds!
  - **Gus**: Charming. Not a bucket.
- How do we raise prices to pay for it? (rate increases)
  - **Gus**: Pick the project first. And the regulator sets the price.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How short will we be?
- ~ What does each fix deliver?
  - **Gus**: Size the gap first, so you know what 'enough' means.
- Will the regulator approve it?
  - **Gus**: Approval comes from the numbers. Get them first.

*What's your hypothesis?*

- ✓ Fixing leaks frees enough water for less money than a reservoir
- Build the reservoir, because extra water is always the safer bet
  - **Gus**: Safer? A third of the new water would leak out too.
- Build both, since we earn a return on everything we build
  - **Gus**: The regulator won't make customers pay for both if one does the job.

#### Drive the case

*Data card:* Clearbrook cleans 30M gallons a day and 10M leak out. Fixing the worst pipes would cost $100M and stop half the leaks. The town needs 4M more gallons a day in 5 years. The reservoir costs $150M.

*So what?*

- ✓ Fixing half the leaks saves 5M gallons a day, more than the 4M needed, for $50M less.
- The pipe fix only stops half the leaks, so it can't do the job. Build the reservoir.
  - **Gus**: Half the leaks is 5M gallons a day. The town needs 4M.
- 10M gallons leak, so $100M of pipes saves 10M gallons a day. That's plenty.
  - **Gus**: The $100M fixes the worst pipes: half the leaks. That's 5M.

*Math: The regulator adds $100M of new pipes to the rate base and allows an 8% return. What does Clearbrook earn on it each year?*

- $800K
- ✓ $8M
- $80M

#### Close

*Your recommendation*

- ✓ Fix the leaks, not the reservoir. $100M of new pipes saves 5M gallons a day, more than the 4M the town needs, for $50M less. The regulator should approve, and Clearbrook earns 8% on the pipes. The risk is faster growth, so keep the reservoir plan ready.
- Build the $150M reservoir. The town needs 4M more gallons a day in 5 years, and a new reservoir gives far more than that, with room to grow for decades. It also adds more to the rate base, so Clearbrook earns more for its owners each year.
  - **Gus**: A third of the new water leaks out too. And the regulator won't pay extra just so we earn more.
- Build both, the pipes and the reservoir, for $250M. The town is growing fast, and running dry would be a disaster. Clearbrook earns 8% on all of it. The risk is higher bills, so spread the cost over 30 years.
  - **Gus**: Customers would pay for a reservoir they don't need yet. The regulator says no.

**Barnaby Bunch**: No reservoir. No ducks.
**Gus**: But the buckets can retire.
**Barnaby Bunch**: They've earned it.

#### The Partner's debrief

**Barnaby Bunch**: What if the town grows faster?
**Wren**: Then the reservoir plan is ready. We just don't pay for it before we need it.

#### Hints

1. Barnaby wants a lake. The pipes want a plumber.
2. How short will the town be, and what does each fix deliver?
3. A third of the water leaks. What if half of that stopped?

### The Hearing Room (Pricing)

*Host: Quill*

*What this place teaches:*

**Quill**: The Hearing Room! This is where our price gets made, like a recipe.
**Quill**: Running costs, plus a fair return on the rate base. Divide by the power customers use. That's the price.
**Gus**: So you can't just charge more. You have to prove it.

*After the case is solved, clicking the host:*

**Quill**: Ten cents, every cent explained. My calculator wrote a thank-you note.

**Case brief (Creek Light & Power):** Your client is Creek Light & Power. The regulator sets its price for power, which hasn't changed in 5 years while the company's costs have grown. At next month's rate hearing, it must ask for a new price per kilowatt-hour. The CFO has asked what price to ask for, and how to justify it.

*Case type: Pricing*

#### The prompt

**Quill**: We need a raise! I'll ask Commissioner Helga for 15 cents a kilowatt-hour. Big numbers sound confident!
**Wren**: What do you charge now?
**Quill**: Nine cents. For five years. Same nine cents. My calculator is bored.

#### Objective

*Goal*

- ✓ set the price to ask for at the hearing, with reasons
- find how to sell more power so the old price is enough
  - **Gus**: Sales are steady. The question is the price.
- decide whether to move to a bigger town
  - **Quill**: We are the wires! We can't leave!
  - **Gus**: Stay in town.

*Metric*

- ✓ a fair price that covers costs plus the allowed return
- the highest price the regulator could be talked into
  - **Gus**: Ask too high and Helga trims everything. And customers get angry.
- the lowest price of any town in the region
  - **Gus**: Too low and you can't pay for the wires.

*Timeframe*

- ✓ by next month's hearing
- by the end of the year
  - **Gus**: The hearing is next month.
- over the next 5 years
  - **Gus**: That's how long the old price lasted. The hearing is next month.

**Wren**: So you need a price per kilowatt-hour to ask for at next month's hearing, one that covers your costs plus a fair return, with reasons the regulator will accept.
**Quill**: Fifteen cents?
**Wren**: We'll see.

#### Question Lanterns

- ✓ What does it cost to run the company each year?
  - **Quill**: Running costs are $60M a year: crews, trucks, fuel, fixing poles.
- ✓ What have you built, and what can you earn on it?
  - **Quill**: Our wires, poles and plant are worth $500M after wear and tear. That's our rate base. Helga allows 8% a year on it.
- ✓ How much power do customers use a year?
  - **Quill**: One billion kilowatt-hours. Steady as a sleepy turtle.
- What do other towns charge?
  - **Gus**: Interesting, but the regulator sets our price from our own costs.
- Can we ask for 15 cents and haggle down?
  - **Gus**: Helga isn't a flea market. She checks the math.
- How does electricity get into the wires?
  - **Gus**: Very fast. Not the question.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ What does it cost to run the company? (crews, fuel, repairs, each year)
- ✓ What return are we allowed on what we've built? (rate base times allowed return)
- ✓ How much power will customers buy? (kilowatt-hours a year, to divide by)
- ✓ Will the regulator and customers accept it? (bill change, proof, reliability)
- How do we beat rival power companies? (marketing, deals)
  - **Gus**: There are no rivals. One set of wires per town.
- What's the most customers would pay? (willingness to pay)
  - **Gus**: That works for chips. Here the regulator sets the price from costs.
- Should we build a fancy new head office? (offices, fountains)
  - **Quill**: With a fountain!
  - **Gus**: Helga would trim that in a heartbeat.

#### Plant your flag

*Which bucket do you start with?*

- ✓ What does it cost to run the company?
- ~ What return are we allowed on what we've built?
  - **Gus**: Part of the same recipe. Start with running costs, then add the return.
- Will the regulator and customers accept it?
  - **Gus**: Find the fair price first, then check it will fly.

*What's your hypothesis?*

- ✓ The fair price is costs plus the return, divided by power sold
- Ask for 15 cents, then let the regulator trim it down to fair
  - **Gus**: Asking high wastes trust. Helga trims, and she remembers.
- Ask for whatever the towns nearby are charging for power
  - **Gus**: The regulator sets our price from our costs, not theirs.

#### Drive the case

*Data card:* Running costs: $60M a year. Rate base: $500M, with an 8% allowed return. Customers use 1 billion kWh a year. Today's price: 9 cents per kWh.

*So what?*

- ✓ Costs plus the return come to $100M a year. Over 1 billion kWh, that's 10 cents.
- $60M of costs over 1 billion kWh is 6 cents. At 9 cents we already overcharge.
  - **Gus**: You forgot the return on the $500M. That's what pays for the wires.
- Add the $500M rate base to the $60M of costs: $560M a year, so 56 cents.
  - **Gus**: Customers pay a return on the rate base each year, not the whole thing.

*Math: Running costs are $60M a year, and the regulator allows 8% on a $500M rate base. How much must the price bring in each year?*

- $68M
- ✓ $100M
- $560M

#### Close

*Your recommendation*

- ✓ Ask for 10 cents per kWh, up from 9. Costs of $60M plus an 8% return on the $500M rate base need $100M a year, over 1 billion kWh. Show where the money goes. The risk is angry customers, so phase the rise in over 2 years.
- Ask for 15 cents per kWh. Costs have grown for 5 years, and asking high leaves room for the regulator to trim it back to something we like. The risk is a bad headline, so promise faster repairs in return.
  - **Gus**: The regulator checks the math. Ask for 15 and she won't trust anything else you say.
- Keep 9 cents for another year. Customers like steady bills, and raising prices makes everybody angry at the hearing. The risk is falling behind on costs, so cut tree trimming and pole repairs.
  - **Gus**: Cut repairs and the lights go out. That's the one thing a utility can't do.

**Quill**: Ten cents. A real raise, with real reasons.
**Quill**: My calculator is thrilled.

#### The Partner's debrief

**Quill**: What if Helga offers 9.5 cents?
**Wren**: Then we show her which costs she missed. Facts, not haggling.

#### Hints

1. Quill wants 15 cents because it sounds confident.
2. A regulated price is a recipe: costs plus a fair return.
3. Divide what you need each year by the power you sell.

### Solar Street (Strategy)

*Host: Plum*

*What this place teaches:*

**Plum**: End of the line! Sunny Street, where the power reaches homes and the meters spin.
**Plum**: But look at the roofs. Lots of homes make their own power now. Their meters barely spin.
**Plum**: They still need our wires at night. They just pay us way less for them.
**Gus**: So the wires cost the same, but the money shrinks. Tricky.

*After the case is solved, clicking the host:*

**Plum**: Sunshine by day, batteries at six, wires all night. Nobody unplugged!

**Case brief (Creek Light & Power):** Your client is Creek Light & Power. On Sunny Street, 1 in 5 homes now has rooftop solar, and power sales there have fallen 15%. The wires cost the same to run, so the price for everyone else may have to rise. The CEO has asked how to respond over the next 3 years.

*Case type: Strategy*

#### The prompt

**Plum**: Everyone on Sunny Street is making their own power! On their roofs! Should I... unplug them?
**Wren**: Do they still use your wires?
**Plum**: Every night. And every cloudy day. They just pay us way less.

#### Objective

*Goal*

- ✓ decide how to respond to rooftop solar
- stop people putting solar on their roofs
  - **Gus**: You can't, and the regulator wouldn't let you try.
- find new towns to sell power to
  - **Gus**: The wires stop at the town line. One town, one utility.

*Metric*

- ✓ pay for the wires fairly, without bills jumping
- the number of solar panels on roofs across town
  - **Gus**: Nice for the planet. Not how Creek pays for its wires.
- power sales on Sunny Street back up by 15%
  - **Gus**: Those sales aren't coming back. Plan around it.

*Timeframe*

- ✓ over the next 3 years
- by tomorrow morning
  - **Plum**: The sun's not even up!
  - **Gus**: The CEO said 3 years.
- over the next 30 years
  - **Gus**: Long, but the CEO asked about the next 3.

**Wren**: So 1 in 5 homes on Sunny Street makes its own power, sales fell 15%, and you need a fair way to keep paying for the wires over the next 3 years.
**Plum**: Without unplugging anyone.
**Wren**: Without unplugging anyone.

#### Question Lanterns

- ✓ When do solar homes still use the grid?
  - **Plum**: Evenings, nights and cloudy days. And right at the 6pm peak, the sun is going down.
- ✓ How are bills set today?
  - **Plum**: Almost all per kilowatt-hour. Use less, pay less, even though the wires to your house cost the same.
- ✓ What do solar homes want next?
  - **Plum**: Batteries! To save the sunshine for the evening. But they cost a lot up front.
- How do solar panels work?
  - **Gus**: Sunlight in, power out. Not the question.
- Can we sue the sun?
  - **Plum**: Can we?!
  - **Gus**: No.
- Which solar panel brand is best?
  - **Gus**: We're not selling panels. Stay on our wires.

#### Board: Build the Board

*Pick 3 or 4 buckets. Each one should be a question. (pick 3 to 4)*

- ✓ How much do solar homes still use the grid? (nights, cloudy days, the evening peak)
- ✓ Who pays for the wires now? (per-kWh bills, costs shifting to homes without solar)
- ✓ How can bills be fairer? (a small fixed grid fee, evening prices, solar credits)
- ✓ Can we earn from solar instead of fighting it? (batteries, shared solar)
- How do we stop new solar? (fees to block it)
  - **Gus**: The regulator won't allow it, and customers would hate us.
- How do we sell more power to solar homes? (ads, deals)
  - **Gus**: They make their own. Ads won't change that.
- Which solar panels are shiniest? (brands)
  - **Plum**: The shiny ones!
  - **Gus**: We're not in the panel business.

#### Plant your flag

*Which bucket do you start with?*

- ✓ How much do solar homes still use the grid?
- ~ Who pays for the wires now?
  - **Gus**: Close. First see how much solar homes still lean on the wires.
- Can we earn from solar instead of fighting it?
  - **Gus**: A good idea for later. Understand the problem first.

*What's your hypothesis?*

- ✓ Solar homes still need wires: make bills fair, and help at peak
- Charge solar homes a big monthly fee so fewer people go solar
  - **Gus**: Punishing customers isn't a plan the regulator approves.
- Solar is still small, so wait a few years and see what happens
  - **Gus**: Sales already fell 15%. One home in five isn't small.

#### Drive the case

*Data card:* The wires to each Sunny Street home cost about $40 a month, solar or not. A solar home now pays about $15 a month. Solar homes use the most power at 6pm, as the sun sets. A home battery program could shift that.

*So what?*

- ✓ Solar homes pay $25 less than their wires cost, so others cover it. Fix bills and help at 6pm.
- Solar homes pay $15 and use little power, so they're cheap to serve. Nothing to fix here.
  - **Gus**: The wires to their house cost $40 either way.
- Solar homes underpay, so charge them $40 more a month. Then it's fair for everyone else.
  - **Gus**: They're $25 short, not $40. And a big fee starts a fight.

*Math: The wires to a home cost $40 a month. A solar home pays $15 a month. How much does each solar home leave for others to cover in a year?*

- $25
- ✓ $300
- $480

#### Close

*Your recommendation*

- ✓ Work with solar, not against it. Ask the regulator for a small fixed grid fee so every home pays for its wires, and cut the price per kWh so other bills don't rise. Offer home batteries for the 6pm peak. The risk is solar owners feeling punished, so phase the fee in.
- Charge solar homes a $40 monthly fee, so their wires are paid for and nobody else is stuck with the bill. It's fair, and it slows new solar, which protects sales. The risk is complaints at the hearing, so explain the wire costs clearly to everyone.
  - **Gus**: $40 on top of what they pay is charging twice. And slowing solar isn't the regulator's job.
- Wait and see for 3 years. Only 1 in 5 homes has solar, the wires work fine, and the price can rise a little for everyone else to cover the gap. The risk is more homes going solar, so check the numbers again next year.
  - **Gus**: Higher prices push more homes to solar. Then prices rise again. That's a spiral.

**Plum**: Fair fees, cheaper power, and batteries for six o'clock.
**Plum**: And nobody gets unplugged!

#### The Partner's debrief

**Plum**: What if everyone gets batteries and leaves the grid?
**Wren**: Batteries run out in a cloudy week. The wires are the backup everyone still needs.

#### Hints

1. Plum wants to unplug Sunny Street.
2. Solar homes still use the wires. Who pays for them?
3. Make bills match what the wires cost, and help at the evening peak.

*Every case solved:*

**Moss**: Every stop down the line is fixed! The Big Hearing is ready, and Helga's warming up her gavel.
**Gus**: Click Moss when you're ready to make the case.

### Finale: The Big Hearing

*(narration)*: The Hearing Room is packed. Commissioner Helga bangs a gavel shaped like a light bulb.
**Dr. Helga Sprocket**: Four plans. One sentence each. The whole town is watching its bills.

**Dr. Helga Sprocket**: The Maple Street substation. Why shouldn't I approve the $30M upgrade?

*Pitch 1 of 4 (The Substation)*

- ✓ Paid thermostats in 5,000 homes cover the 40-hour peak for $500K a year.
- You should approve it: Creek earns a return on the $30M for years.
  - **Dr. Helga Sprocket**: That's a reason for you, not for customers.
- A town pledge to use less power all summer covers the peak for free.
  - **Dr. Helga Sprocket**: A pledge isn't a megawatt.

**Dr. Helga Sprocket**: Clearbrook Water. Reservoir or pipes?

*Pitch 2 of 4 (The Water Tower)*

- ✓ Pipes: $100M saves 5M gallons a day, more than the town needs.
- The reservoir: $150M of new water, with room to grow for decades.
  - **Dr. Helga Sprocket**: And a third of it leaks out?
- Both, for $250M, because the town is growing so fast.
  - **Dr. Helga Sprocket**: Customers pay for what's needed, when it's needed.

**Dr. Helga Sprocket**: Creek Light & Power's new price. What, and why?

*Pitch 3 of 4 (The Hearing Room)*

- ✓ 10 cents: $60M of costs plus 8% on $500M, over a billion kWh.
- 15 cents, so there's room for you to trim it down to fair.
  - **Dr. Helga Sprocket**: I trim. I also remember.
- Still 9 cents, paid for by cutting tree trimming and pole repairs.
  - **Dr. Helga Sprocket**: And when the poles fall over?

**Dr. Helga Sprocket**: Sunny Street's rooftop solar. What's your plan?

*Pitch 4 of 4 (Solar Street)*

- ✓ A small grid fee, a lower price per kWh, and batteries for 6pm.
- A $40 monthly fee on solar homes, to slow new solar down.
  - **Dr. Helga Sprocket**: Denied. Punishing customers isn't a plan.
- Wait and see, and nudge everyone else's price up to cover it.
  - **Dr. Helga Sprocket**: Then more homes go solar, and prices rise again.

*Last question. What ties Kilowatt Creek together?*

- ✓ One utility per town, so a regulator sets its price; it earns a fair return by building wisely and keeping the lights on.
- A utility should build as much as it can, because it earns a return on everything it builds.
  - **Dr. Helga Sprocket**: Only on what's wise. That's why I'm here.
- A utility wins like any business: by beating its rivals to more customers.
  - **Dr. Helga Sprocket**: What rivals? There's one set of wires per town.

**Dr. Helga Sprocket**: Wise building. Fair prices. Lights on, taps running. Approved, all four.
*(narration)*: Down the valley, every pole, pipe and porch light blinks on, one after another, all the way to Sunny Street.
**Moss**: Kilowatt Creek is humming! Come back any time. There's always another hot afternoon.

## 18. Finale: the Two Doors, the rooftop and the Blank Page

### Arriving at the Two Doors

*(narration)*: Two doors stand at the base of the skyline. One is grand and formal. One is plain and waiting.
**Gus**: Click a door to run the finale again, or the plaque for a Case Quiz.
**Gus**: The doors run a game show! Click the plaque. The finale opens once all … districts are cleared.
**Gus**: The doors open once all … districts are cleared. The quiz opens after ….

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

## 19. Minigames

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

## 20. Industry Practice (Quick Math)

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

### Automotive (host: Moss)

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

### Consumer & Retail (host: Dr. Helga Sprocket)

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

### Energy (host: Okafor)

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

### Financial Services (host: Quill)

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

### Healthcare (host: Barnaby Bunch)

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

### Manufacturing (host: Dr. Helga Sprocket)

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

### Media & Entertainment (host: Reel)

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

### Non-Profit (host: Barnaby Bunch)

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

### Pharmaceutical (host: Dr. Helga Sprocket)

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

### Private Equity & M&A (host: Plum)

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

### Restaurant (host: Barnaby Bunch)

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

### Technology (host: Fizz)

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

### Telecommunications (host: Quill)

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

### Utilities (host: Moss)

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
