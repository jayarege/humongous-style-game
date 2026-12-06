import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Lugnut Loop, the Automotive world. Its quirk: a car is sold once but earns money for years, so the map is a race
 * track loop that follows one car's life, lap by lap: parts are made, the factory builds the car, the dealer sells it,
 * and the garage keeps it running, then round again. The first lap (building and selling) earns little; the laps
 * after (loans, parts, service) earn the most. One case per stop, in loop order: Parts Yard (market sizing),
 * Assembly Line (operations: break-even and utilization), Dealer Lot (profitability), Pit Stop (M&A).
 * Cases are original, written for the game.
 */

const partsYard: CaseData = {
    id: "parts_yard",
    brief: {
        company: "Boltwright",
        text: "Your client is Boltwright, a supplier that makes steering wheels for Gearland's carmakers. It could build a new line of heated steering wheels. The CEO will only build it if the market is worth at least $30M a year, and has asked how big the heated wheel market is.",
    },
    host: "okafor",
    title: "The Parts Yard",
    caseType: "Market sizing",
    prompt: [
        ["okafor", "Heated steering wheels! Warm hands, happy drivers. I want a factory line by Friday."],
        ["wren", "How many would you sell?"],
        ["okafor", "Lots. Many. A heap. Is 'a heap' a number?"],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "size Gearland's yearly market for heated steering wheels", ok: true },
                { text: "size the market for every steering wheel ever sold in Gearland", reply: [["gus", "Every wheel isn't the question. Only the heated ones."]] },
                { text: "decide how to build a heated wheel as cheaply as possible", reply: [["okafor", "Cheap warm hands!"], ["gus", "That's a cost question. First, is there a market?"]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "yearly sales of heated wheels, in dollars", ok: true },
                { text: "the number of cars on Gearland's roads", reply: [["gus", "That's an input, not the answer. The CEO wants dollars a year."]] },
                { text: "Boltwright's profit on each heated wheel", reply: [["gus", "Useful later. The question is how big the market is."]] },
            ],
        },
        {
            label: "Bar to clear",
            options: [
                { text: "at least $30M a year", ok: true },
                { text: "at least $30M in total, over all years", reply: [["gus", "Listen again. The CEO said a year."]] },
                { text: "bigger than the plain steering wheel market", reply: [["gus", "The CEO set a dollar bar, not a race between wheels."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want the size of Gearland's heated steering wheel market in dollars a year, and you'll build the line only if it's at least $30M."],
        ["okafor", "Thirty million or no warm hands. Correct."],
    ],
    lanterns: [
        { q: "How many new cars does Gearland build each year?", useful: true, reply: [["okafor", "About 4M. Each one needs exactly one steering wheel. I checked twice."]] },
        { q: "How many buyers pick a heated wheel?", useful: true, reply: [["okafor", "About 1 in 4. Mostly people up north, where the wheels freeze."]] },
        { q: "What do carmakers pay for one?", useful: true, reply: [["okafor", "Around $40 a wheel. And they ask for less every year."]] },
        { q: "How does a heated wheel work?", useful: false, reply: [["okafor", "Tiny wires! Very cozy."], ["gus", "Cozy, and it doesn't size the market."]] },
        { q: "Who invented the steering wheel?", useful: false, reply: [["gus", "Somebody clever. Not today's question."]] },
        { q: "Is a heap a number?", useful: false, reply: [["gus", "No. That's why we're here."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "How many new cars are built each year? (carmakers, models, one wheel per car)", critical: true },
            { text: "How many get a heated wheel? (cold places, fancy trims, extras buyers pick)", critical: true },
            { text: "What does a carmaker pay per wheel? (price, yearly price cuts)", critical: true },
            { text: "Does the answer make sense? (check against heated seats sold)", critical: true },
            { text: "How many cars are already on the road? (all cars, old and new)", critical: false, coach: [["gus", "Old cars keep their wheels. Suppliers sell one wheel per new car."]] },
            { text: "How do we cut the cost of the wires? (cheaper parts)", critical: false, coach: [["gus", "That's cost. We're sizing the market first."]] },
            { text: "Should Boltwright make heated seats too? (new products)", critical: false, coach: [["okafor", "Warm everything!"], ["gus", "A growth idea for later. One market at a time."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "How many new cars are built each year?", ok: true },
            { text: "What does a carmaker pay per wheel?", partial: true, reply: [["gus", "You'll need it, but start with how many cars there are."]] },
            { text: "Does the answer make sense?", reply: [["gus", "Check the answer after you have one."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Big enough: a steady slice of every new car built", ok: true },
            { text: "Too small: wheels are cheap, so the market must be tiny", reply: [["gus", "Cheap times millions can still be big. Do the math first."]] },
            { text: "Huge: every car on the road could get one", reply: [["gus", "Old cars don't swap wheels. Count new cars."]] },
        ],
    },
    data: {
        card: "Gearland builds 4M new cars a year, and 20M cars are already on the road. About 1 in 4 new-car buyers pick a heated wheel. Carmakers pay $40 a heated wheel.",
        options: [
            { text: "About 1M heated wheels a year at $40 is $40M. That clears the $30M bar.", ok: true },
            { text: "20M cars on the road at $40 a wheel is $800M. It's a real gold mine.", reply: [["gus", "Cars on the road already have wheels. Count new cars only."]] },
            { text: "4M new cars at $40 a wheel is $160M. Build three new lines at once.", reply: [["gus", "Every car gets a wheel, but only 1 in 4 gets a heated one."]] },
        ],
    },
    math: {
        q: "Gearland builds 4M new cars a year. 1 in 4 gets a heated wheel, at $40 a wheel. How big is the market?",
        options: [{ text: "$16M" }, { text: "$40M", ok: true }, { text: "$160M" }],
    },
    close: {
        options: [
            {
                text: "Build the line. The market is about $40M a year: 4M new cars, 1 in 4 with a heated wheel, at $40 each. That clears the $30M bar. The risk is carmakers cutting the price, so check heated seat sales and sign a long deal.",
                ok: true,
            },
            {
                text: "Build three lines. 20M cars on Gearland's roads at $40 a wheel makes an $800M market, far over the $30M bar. The risk is too few workers to keep up, so hire now and sell to every garage in the country too.",
                reply: [["gus", "Old cars don't buy new wheels. Suppliers sell one wheel per new car built."]],
            },
            {
                text: "Don't build it. Heated wheels sell for just $40 each, and carmakers ask for less every year, so the market can't reach the $30M bar. The risk is a rival building it first, so sell our plain wheels for less instead.",
                reply: [["gus", "You guessed. The math says $40M, over the bar."]],
            },
        ],
        after: [["okafor", "Forty million. A heap is forty million!"], ["wren", "Now it's a number."], ["okafor", "Warm hands by Friday."]],
    },
    partner: [["okafor", "What if carmakers want $35 a wheel next year?"], ["wren", "Then it's $35M. Still over the bar, but lock in the price now."]],
    hints: ["Okafor counts in heaps.", "Suppliers sell one part per new car built. Start with how many cars are built.", "New cars, times the share with a heated wheel, times the price."],
};

const assemblyLine: CaseData = {
    id: "assembly_line",
    brief: {
        company: "Zoomline Motors",
        text: "Your client is Zoomline Motors. Its car plant can build 200,000 cars a year but built only 100,000 last year, and lost $100M. The plant boss wants the plant to make a profit next year, and has asked how.",
    },
    host: "helga",
    title: "The Assembly Line",
    caseType: "Operations",
    prompt: [
        ["helga", "My line can build two hundred thousand cars. It built one hundred thousand. Half my robots are napping!"],
        ["wren", "Could you just build fewer and spend less?"],
        ["helga", "The robots cost the same, napping or not. I checked. I yelled at them too."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "turn the plant's $100M loss into a profit", ok: true },
                { text: "cut the plant's costs as far as they'll go", reply: [["gus", "Cutting is one tool. The goal is a profit."]] },
                { text: "design a new car for Zoomline to sell", reply: [["helga", "I build cars. I don't draw them."], ["gus", "A new car takes years. The plant needs a fix."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "the plant's yearly profit", ok: true },
                { text: "the number of cars built", reply: [["gus", "Cars nobody buys are just expensive parking."]] },
                { text: "what each robot costs to run", reply: [["helga", "My robots are worth it!"], ["gus", "Too small. Look at profit."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "next year", ok: true },
                { text: "next month", reply: [["gus", "The boss said next year."]] },
                { text: "within 5 years", reply: [["gus", "Too slow. The boss said next year."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So the plant is half empty and lost $100M, and you want it making a profit next year."],
        ["helga", "Yes. And my robots awake."],
    ],
    lanterns: [
        { q: "What does the plant cost to run?", useful: true, reply: [["helga", "$600M a year for the building, the robots and the managers. Busy or not."]] },
        { q: "What does each car earn?", useful: true, reply: [["helga", "Dealers pay us $25,000. The parts and labor in it cost $20,000."]] },
        { q: "Could anyone use the empty line?", useful: true, reply: [["helga", "Bolt Brothers asked to build delivery vans here. I laughed. Was that wrong?"]] },
        { q: "How fast are the robots?", useful: false, reply: [["helga", "Very fast. When awake."], ["gus", "Speed isn't the problem. Empty hours are."]] },
        { q: "What color sells best?", useful: false, reply: [["gus", "Red, probably. It won't fill the line."]] },
        { q: "Should we just close the plant?", useful: false, reply: [["helga", "And build cars where, my kitchen?"], ["gus", "Ask for facts, not permission."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "How far are we from break-even? (fixed costs, earnings per car, cars built)", critical: true },
            { text: "Why is half the line empty? (demand for our car, an old model, dealer stock)", critical: true },
            { text: "What could fill the empty line? (more of our cars, building for another company)", critical: true },
            { text: "Which costs can shrink without losing the plant? (energy, shifts, suppliers)", critical: true },
            { text: "Should Zoomline start a racing team? (marketing)", critical: false, coach: [["helga", "Vroom!"], ["gus", "Fun, expensive, and it won't fill the line next year."]] },
            { text: "How do the robots work? (welding, painting)", critical: false, coach: [["gus", "How they work doesn't matter. How often they sit idle does."]] },
            { text: "What should next year's car look like? (styling)", critical: false, coach: [["gus", "A new design takes years. The fix is needed next year."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "How far are we from break-even?", ok: true },
            { text: "Why is half the line empty?", partial: true, reply: [["gus", "Good question, but first see how many cars it takes to stop losing money."]] },
            { text: "What could fill the empty line?", reply: [["gus", "That's a fix. Measure the gap first."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The plant is too empty to cover its fixed costs. Fill it.", ok: true },
            { text: "Cars are too expensive. Cut the price to sell more of them.", reply: [["gus", "Each car only earns $5,000. Cut the price and each one earns less."]] },
            { text: "The plant is too big. Close half of it to cut costs.", reply: [["gus", "The building and robots still cost money, open or shut."]] },
        ],
    },
    data: {
        card: "The plant costs $600M a year, whatever it builds. Dealers pay $25,000 a car, and each car costs $20,000 in parts and labor. Bolt Brothers want 50,000 vans a year built here, paying $4,000 over parts and labor per van.",
        options: [
            { text: "Each car earns $5,000 toward $600M of fixed costs. Bolt's vans would add $200M a year.", ok: true },
            { text: "100,000 cars at $25,000 bring in $2.5B. The plant is fine; it's just bad accounting.", reply: [["gus", "That's revenue. After parts and labor, it doesn't cover the $600M."]] },
            { text: "Bolt pays $4,000 a van, less than our $5,000 a car. The deal would lose us money.", reply: [["gus", "Those vans fill an empty line. $4,000 a van beats nothing."]] },
        ],
    },
    math: {
        q: "The plant costs $600M a year. Each car earns $5,000 over its parts and labor. How many cars does it take to break even?",
        options: [{ text: "100,000" }, { text: "120,000", ok: true }, { text: "150,000" }],
    },
    close: {
        options: [
            {
                text: "Build Bolt Brothers' 50,000 vans on the empty line. At $4,000 a van that adds $200M, turning the $100M loss into a $100M profit. Don't cut prices; a car only earns $5,000. The risk is Bolt leaving, so sign a 3-year deal.",
                ok: true,
            },
            {
                text: "Cut the car price by $2,000 to sell 40,000 more cars and fill the line. More cars spread the $600M of fixed costs, so the loss shrinks fast. The risk is dealers wanting bigger discounts, so cap them.",
                reply: [["gus", "Each car would earn $3,000, not $5,000. 140,000 cars at $3,000 still loses $180M."]],
            },
            {
                text: "Close the empty half of the plant and keep building 100,000 cars a year. A smaller plant has smaller costs, so the $100M loss goes away. The risk is losing good workers, so retrain them for Zoomline's other plants.",
                reply: [["gus", "The building and robots cost the same, half shut or not. The $600M barely moves."]],
            },
        ],
        after: [["helga", "Vans! My robots will love vans."], ["wren", "And the robots stop napping."], ["helga", "Nobody naps on my line."]],
    },
    partner: [["helga", "What if Bolt Brothers want a lower price?"], ["wren", "Anything over parts and labor still beats an empty line. Just not below that."]],
    hints: ["Half the robots are napping, and they cost the same awake.", "Fixed costs need lots of cars to cover them. How many?", "What could the empty half of the line build?"],
};

const dealerLot: CaseData = {
    id: "dealer_lot",
    brief: {
        company: "Sunnyside Motors",
        text: "Your client is Sunnyside Motors, a car dealer. Last year it turned its repair garage into extra parking for new cars and sold more cars than ever, but profit fell from $4M to $1M. The owner wants profit back to $4M next year, and has asked why it fell and how to fix it.",
    },
    host: "barnaby",
    title: "The Dealer Lot",
    caseType: "Profitability",
    prompt: [
        ["barnaby", "Two thousand cars! My best year ever! I turned the old garage into more parking. More shiny!"],
        ["wren", "And profit?"],
        ["barnaby", "Down. It's the rain. It's always the rain."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find why profit fell and how to fix it", ok: true },
                { text: "find how to sell even more new cars", reply: [["gus", "He sold more than ever, and profit still fell."]] },
                { text: "decide which car brands to stock on the lot", reply: [["barnaby", "The shiny ones!"], ["gus", "Diagnose first. Then pick."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit, back to $4M", ok: true },
                { text: "cars sold, above two thousand", reply: [["gus", "Cars sold went up. That's not what's broken."]] },
                { text: "revenue from car sales", reply: [["gus", "Revenue is only half of profit. He asked about profit."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "next year", ok: true },
                { text: "this weekend's sale", reply: [["gus", "He said next year."]] },
                { text: "within 5 years", reply: [["gus", "He said next year."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So profit fell from $4M to $1M even though you sold more cars, and you want to know why, and how to get back to $4M next year."],
        ["barnaby", "Unless it's the rain."],
        ["wren", "It isn't the rain."],
    ],
    lanterns: [
        { q: "What does one new car earn you?", useful: true, reply: [["barnaby", "About $500. Buyers check the price online and haggle hard."]] },
        { q: "What did the repair garage earn?", useful: true, reply: [["barnaby", "Grease and noise, I thought. My books say... $3.2M a year. Oh."]] },
        { q: "Do old customers still come back?", useful: true, reply: [["barnaby", "Not since the garage closed. They used to visit every few months for oil and brakes."]] },
        { q: "Is it the rain?", useful: false, reply: [["barnaby", "Thank you! Finally!"], ["gus", "It's not the rain. Ask about the money."]] },
        { q: "What's the shiniest car on the lot?", useful: false, reply: [["barnaby", "The red one."], ["gus", "Shiny doesn't tell you where the profit went."]] },
        { q: "How do car engines work?", useful: false, reply: [["gus", "Explosions, mostly. Not why profit fell."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Which parts of the business earn the profit? (new cars, used cars, loans, service)", critical: true },
            { text: "What changed when the garage closed? (service profit, customers coming back)", critical: true },
            { text: "What does each new car really earn? (price, haggling, carmaker bonuses)", critical: true },
            { text: "How do we win back service customers? (reopen, reminders, deals)", critical: true },
            { text: "Should we buy a bigger lot? (more parking, more cars)", critical: false, coach: [["barnaby", "More shiny!"], ["gus", "More cars is how this started."]] },
            { text: "How do we raise new-car prices? (haggle harder)", critical: false, coach: [["gus", "Buyers check prices online. That margin stays thin."]] },
            { text: "Should we repaint the showroom? (looks)", critical: false, coach: [["gus", "Too small to explain $3M."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Which parts of the business earn profit?", ok: true },
            { text: "What changed when the garage closed?", partial: true, reply: [["gus", "Likely, but first see what each part earns, so you know what the garage was worth."]] },
            { text: "How do we win back the service customers?", reply: [["gus", "That's a fix. Find what broke first."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The garage earned most of the profit; new cars earn very little", ok: true },
            { text: "Cars are priced too low, so raising prices will fix profit", reply: [["gus", "Buyers check prices online. They'd drive to the next lot."]] },
            { text: "Selling more cars raised costs, so cut costs back down", reply: [["gus", "Extra parking doesn't cost $3M. Look at what went missing."]] },
        ],
    },
    data: {
        card: "Before: 1,600 new cars at $500 profit each, plus $3.2M from the garage. Now: 2,000 new cars at $500 profit each, and no garage.",
        options: [
            { text: "400 more cars added $200K; closing the garage lost $3.2M. It was the real business.", ok: true },
            { text: "New cars now earn $1M, more than before. Keep growing car sales to get back to $4M.", reply: [["gus", "At $500 a car, you'd need 6,000 more cars. The garage earned more than all of them."]] },
            { text: "Profit fell $3M, so cut $3M of costs, like the salespeople and the ads.", reply: [["gus", "Costs didn't jump. The garage's money is what disappeared."]] },
        ],
    },
    math: {
        q: "Sunnyside sells 2,000 new cars and earns $500 on each. What's its profit from new cars?",
        options: [{ text: "$100K" }, { text: "$1M", ok: true }, { text: "$10M" }],
    },
    close: {
        options: [
            {
                text: "Reopen the garage. It earned $3.2M a year, while 400 extra cars added only $200K, so it brings profit back near $4M. The risk is customers now using other garages, so give every buyer a free first oil change.",
                ok: true,
            },
            {
                text: "Sell more cars. Each earns $500, so 6,000 more cars a year adds back the missing $3M. Buy a bigger lot and run more ads. The risk is the cost of the ads, so pay for them with a small discount on every car.",
                reply: [["gus", "Triple the cars on a lot that sells 2,000? And a discount eats the $500."]],
            },
            {
                text: "Cut $3M of costs, since profit fell by $3M. Let some salespeople go and stop the ads. The risk is selling fewer cars, so keep the best salespeople and the extra parking for all the new cars.",
                reply: [["gus", "Costs didn't cause this. The garage was the money, and it's gone."]],
            },
        ],
        after: [["barnaby", "The garage was the treasure. I paved over the treasure."], ["wren", "You can un-pave it."], ["barnaby", "And it wasn't the rain."]],
    },
    partner: [["barnaby", "What if people don't come back to the garage?"], ["wren", "Then we give every new buyer a reason: a free first oil change."]],
    hints: ["Barnaby sold more cars and made less money.", "Which part of a dealer actually earns the profit?", "What did the garage earn before it became parking?"],
};

const pitStop: CaseData = {
    id: "pit_stop",
    brief: {
        company: "Gearhart Motors",
        text: "Your client is Gearhart Motors, a carmaker. It can buy QuickLug, a chain of 200 repair garages, for $300M. The board will only buy if the deal pays for itself within 8 years. The CEO has asked whether Gearhart should buy QuickLug.",
    },
    host: "fizz",
    title: "The Pit Stop",
    caseType: "M&A",
    prompt: [
        ["fizz", "Two hundred garages! Lifts! Wrenches! Gearhart wants them all, and I want to be the one who says yes!"],
        ["wren", "What does QuickLug earn?"],
        ["fizz", "Money. In wrench form. I'll find the exact number."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether Gearhart should buy QuickLug", ok: true },
                { text: "find how Gearhart can sell more new cars", reply: [["gus", "Different question. This one's about buying the garages."]] },
                { text: "decide how many new garages QuickLug should open", reply: [["fizz", "More lifts!"], ["gus", "Gearhart doesn't own them yet. First, should it buy?"]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "years for the $300M price to pay back", ok: true },
                { text: "QuickLug's revenue next year", reply: [["gus", "Revenue doesn't say if the price pays back."]] },
                { text: "how many garages Gearhart ends up owning", reply: [["gus", "The board set a payback bar, not a garage count."]] },
            ],
        },
        {
            label: "Bar to clear",
            options: [
                { text: "pays for itself within 8 years", ok: true },
                { text: "pays for itself within 2 years", reply: [["gus", "That's not the board's bar. Listen for the number."]] },
                { text: "costs less than $100M", reply: [["gus", "The price is $300M. Don't change it."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether to buy QuickLug for $300M, and the board says yes only if it pays back within 8 years."],
        ["fizz", "And I get to say yes! Maybe."],
    ],
    lanterns: [
        { q: "What does QuickLug earn a year?", useful: true, reply: [["fizz", "$30M profit, steady as a lug nut. People need brakes in good years and bad."]] },
        { q: "What cars does QuickLug fix?", useful: true, reply: [["fizz", "Every brand! Only 1 in 5 cars it fixes is a Gearhart."]] },
        { q: "What could Gearhart add to it?", useful: true, reply: [["fizz", "Our own parts! Sold in every QuickLug garage. Our parts team is already drooling."]] },
        { q: "How does a car lift work?", useful: false, reply: [["fizz", "Up! And down!"], ["gus", "Thrilling. Not the payback."]] },
        { q: "Should we buy a racing team too?", useful: false, reply: [["gus", "One deal at a time."]] },
        { q: "Can I say yes now?", useful: false, reply: [["fizz", "Please?"], ["gus", "Not until the numbers do."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Is QuickLug a good business on its own? (profit, steady repairs, growth)", critical: true },
            { text: "What extra can Gearhart add? (our parts, warranty repairs)", critical: true },
            { text: "Is the price right? (payback, other buyers)", critical: true },
            { text: "What could go wrong? (other brands' drivers leaving, mechanics quitting)", critical: true },
            { text: "How do we sell more new Gearharts? (ads, discounts)", critical: false, coach: [["gus", "That's the thin-margin business. The deal is about repairs."]] },
            { text: "Should QuickLug build its own cars? (new products)", critical: false, coach: [["fizz", "A garage that builds cars!"], ["gus", "No. Keep it fixing them."]] },
            { text: "How do engines get fixed? (tools, training)", critical: false, coach: [["gus", "Mechanics know. We need the money side."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Is QuickLug good on its own?", ok: true },
            { text: "Is the price right?", partial: true, reply: [["gus", "That's the test, but you need QuickLug's profit first."]] },
            { text: "What extra can Gearhart add to it?", reply: [["gus", "Don't buy for the extras before checking the base."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Buy: repairs earn steady money, and our parts add more", ok: true },
            { text: "Pass: carmakers should stick to building new cars", reply: [["gus", "Building cars is the thin part. Repairs are where the steady money is."]] },
            { text: "Buy, then fix only Gearhart cars to push our brand", reply: [["gus", "4 in 5 of its customers drive other brands. They'd leave."]] },
        ],
    },
    data: {
        card: "QuickLug earns $30M a year. Selling Gearhart parts in its garages would add $10M a year. 4 in 5 cars it fixes are other brands.",
        options: [
            { text: "Alone it takes 10 years. With our parts it earns $40M a year and clears the bar.", ok: true },
            { text: "$30M a year on $300M is a steady 10% return. That's a bargain, so buy it now.", reply: [["gus", "That's 10 years to pay back. The board said 8."]] },
            { text: "4 in 5 cars it fixes aren't Gearharts, so it can't help us much. Pass on it.", reply: [["gus", "Those drivers still buy parts. That's the whole point."]] },
        ],
    },
    math: {
        q: "QuickLug costs $300M. It earns $30M a year, plus $10M from selling Gearhart parts. How many years to pay back?",
        options: [{ text: "6 years" }, { text: "7.5 years", ok: true }, { text: "10 years" }],
    },
    close: {
        options: [
            {
                text: "Buy QuickLug. With our parts it earns $40M a year, so $300M pays back in 7.5 years, inside the 8-year bar. Keep fixing every brand: 4 in 5 customers aren't ours. The risk is the parts plan falling short, so tie some of the price to it.",
                ok: true,
            },
            {
                text: "Pass. QuickLug earns $30M a year, so the $300M price takes 10 years to pay back, well past the 8-year bar. The risk is a rival buying it, so build our own Gearhart-only garages instead, which we can fully control.",
                reply: [["gus", "You left out the $10M from our parts. And Gearhart-only garages miss 4 in 5 drivers."]],
            },
            {
                text: "Buy QuickLug and make it fix only Gearhart cars, so every visit sells our parts and builds the brand. At $40M a year it pays back well inside the bar. The risk is mechanics quitting, so give every mechanic a raise.",
                reply: [["gus", "4 in 5 of QuickLug's customers drive other brands. Turn them away and the $40M goes too."]],
            },
        ],
        after: [["fizz", "Yes! I said yes! With numbers!"], ["wren", "Seven and a half years."], ["fizz", "I'll say yes slower next time."]],
    },
    partner: [["fizz", "What if the parts only add $5M?"], ["wren", "Then it's $35M a year, about 8.6 years. Too slow, so tie the price to the parts."]],
    hints: ["Fizz wants to say yes before seeing a number.", "Is it good alone, what can we add, and does the price pay back in time?", "Price divided by yearly earnings. Don't forget the parts."],
};

export const world: WorldDef = {
    id: "automotive",
    placeDefs: {
        automotive: {
            id: "automotive",
            bg: "room_industry_automotive",
            title: "Loop HQ",
            wrenX: 240,
            gusX: 400,
            host: { speaker: "moss", key: "char_moss_closed", x: 1000 },
            formulas: true,
            props: [],
        },
        parts_yard: {
            id: "parts_yard",
            bg: "room_automotive_parts_yard",
            title: "The Parts Yard",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "okafor", key: "char_okafor_closed", x: 1040 },
            caseId: "parts_yard",
            props: [],
            doneLines: [["okafor", "Forty million in warm hands. I've ordered the wires."]],
        },
        assembly_line: {
            id: "assembly_line",
            bg: "room_automotive_assembly_line",
            title: "The Assembly Line",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "helga", key: "char_helga_closed", x: 1040 },
            caseId: "assembly_line",
            props: [],
            doneLines: [["helga", "Cars on one side, vans on the other. Not one robot napping."]],
        },
        dealer_lot: {
            id: "dealer_lot",
            bg: "room_automotive_dealer_lot",
            title: "The Dealer Lot",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1040 },
            caseId: "dealer_lot",
            props: [],
            doneLines: [["barnaby", "The garage is back. So are the customers. Still raining, though."]],
        },
        pit_stop: {
            id: "pit_stop",
            bg: "room_automotive_pit_stop",
            title: "The Pit Stop",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "fizz", key: "char_fizz_closed", x: 1040 },
            caseId: "pit_stop",
            props: [],
            doneLines: [["fizz", "Two hundred garages, every brand welcome. I said yes slowly."]],
        },
    },
    cases: { parts_yard: partsYard, assembly_line: assemblyLine, dealer_lot: dealerLot, pit_stop: pitStop },
    rooms: ["world_automotive_map", "automotive_parts_yard", "automotive_assembly_line", "automotive_dealer_lot", "automotive_pit_stop"],
    industry: "automotive",
    name: "Lugnut Loop",
    tagline: "The Loop: parts, factory, dealer, garage, and round again",
    map: "room_world_automotive_map",
    hq: "automotive",
    places: ["parts_yard", "assembly_line", "dealer_lot", "pit_stop"],
    areas: {
        automotive: {
            what: "Moss's clubhouse in the middle of the track",
            label: [965, 650],
            outline: [[900, 400], [1030, 400], [1040, 480], [1095, 500], [1090, 600], [970, 610], [845, 580], [850, 495], [900, 480]],
        },
        parts_yard: {
            what: "lap stop one: the parts every car is made of",
            label: [880, 250],
            outline: [[30, 250], [110, 165], [310, 95], [440, 40], [560, 45], [650, 120], [750, 170], [750, 280], [600, 340], [300, 370], [180, 400], [30, 390]],
        },
        assembly_line: {
            what: "lap stop two: the factory where parts become cars",
            label: [1500, 480],
            outline: [[1160, 130], [1840, 200], [1880, 320], [1820, 420], [1720, 410], [1700, 380], [1350, 330], [1100, 310], [1100, 230]],
        },
        dealer_lot: {
            what: "lap stop three: where the car gets sold, and the loan too",
            label: [1530, 1020],
            outline: [[1190, 760], [1500, 700], [1880, 730], [1910, 860], [1740, 950], [1540, 970], [1150, 880]],
        },
        pit_stop: {
            what: "lap stop four: where the car comes back for years",
            label: [300, 610],
            outline: [[25, 725], [100, 690], [625, 675], [640, 760], [730, 790], [820, 920], [460, 1030], [290, 1000], [30, 950]],
        },
    },
    intro: [
        ["moss", "Wren! Gus! Welcome to Lugnut Loop. At sundown the Duke drives in to decide whether to fund the whole track."],
        ["moss", "Except every stop on the loop is stuck. My clipboard is overheating."],
        ["gus", "Then show us the loop. What's at each stop?"],
        ["moss", "The Loop is the life of one car. Parts get made, the factory builds the car, the dealer sells it, and the garage keeps it running."],
        ["moss", "Here's the funny part. Building and selling a car barely makes money. A car is sold once, but it pays for years: loans, parts, repairs."],
        ["wren", "So the money comes on the laps after the first one."],
        ["gus", "Then we follow a car around. Click the stops on the map, in order."],
    ],
    lessons: {
        parts_yard: [
            ["okafor", "Stop one! A car is about 30,000 parts. Carmakers make very few of them. Suppliers like me make the rest."],
            ["okafor", "We get paid for every new car built. And every year the carmakers ask us for a lower price."],
            ["gus", "So a supplier's market is new cars built, times how many get your part, times the price."],
        ],
        assembly_line: [
            ["helga", "Stop two. Here parts become cars. The building and robots cost a fortune every year, busy or not."],
            ["helga", "Each car earns only a little over its parts and labor. So we need lots of cars, and a full line."],
            ["gus", "Big fixed costs, thin margins. An empty line is the most expensive thing in the building."],
        ],
        dealer_lot: [
            ["barnaby", "Stop three, the dealer! The carmaker sells cars to me, and I sell them to you."],
            ["barnaby", "Secret: a new car earns me hardly anything. The money is in the loan, the trade-in and the service bay."],
            ["gus", "So the sale is the front door, not the whole house."],
        ],
        pit_stop: [
            ["fizz", "Last stop, and the car keeps coming back! Oil, brakes, tires, again and again."],
            ["fizz", "A car is sold once, but it needs parts and repairs for fifteen years. That's where the fat margins live."],
            ["gus", "And then it goes round the loop again."],
        ],
    },
    ready: [
        ["moss", "Every stop is moving! The Duke's car just pulled in. Race Day is on."],
        ["gus", "Click Moss when you're ready to pitch the whole Loop."],
    ],
    finale: {
        title: "Race Day",
        intro: [
            ["narrator", "Engines rumble. The checkered flag waves. The Duke steps out of a very long car."],
            ["duke", "Four stops. Four pitches. One sentence each. Make it fast; I'm double parked."],
        ],
        steps: [
            {
                caseId: "parts_yard",
                ask: [["duke", "The Parts Yard. Is Boltwright's heated wheel worth building?"]],
                options: [
                    { text: "Yes: 4M new cars, 1 in 4 heated, $40 a wheel. A $40M market.", ok: true },
                    { text: "Yes: 20M cars on the road make it an $800M market.", reply: [["duke", "Old cars buy new wheels?"], ["gus", "Suppliers sell per new car built."]] },
                    { text: "No: a $40 wheel can never add up to much.", reply: [["duke", "Forty dollars, four million cars."], ["gus", "Cheap times millions is big."]] },
                ],
            },
            {
                caseId: "assembly_line",
                ask: [["duke", "The factory. Why should I back a half-empty plant?"]],
                options: [
                    { text: "Fill the empty line with Bolt's vans: $200M more, a $100M profit.", ok: true },
                    { text: "Cut the car price $2,000 and sell 40,000 more cars.", reply: [["duke", "And each car earns?"], ["gus", "$3,000. It still loses money."]] },
                    { text: "Close half the plant and keep building 100,000 cars.", reply: [["duke", "The robots still cost money."], ["gus", "Fixed costs don't shut."]] },
                ],
            },
            {
                caseId: "dealer_lot",
                ask: [["duke", "The dealer. Sunnyside's profit fell three million. Why lend it a cent?"]],
                options: [
                    { text: "Reopening the garage brings back $3.2M; new cars earn just $500 each.", ok: true },
                    { text: "Sell 6,000 more cars a year from a bigger lot.", reply: [["duke", "At $500 a car?"], ["gus", "The garage beat all of them."]] },
                    { text: "Cut $3M of costs: salespeople and ads.", reply: [["duke", "Costs didn't move."], ["gus", "The garage money vanished."]] },
                ],
            },
            {
                caseId: "pit_stop",
                ask: [["duke", "The Pit Stop. Should Gearhart buy QuickLug?"]],
                options: [
                    { text: "Yes: with our parts it pays back in 7.5 years, fixing every brand.", ok: true },
                    { text: "No: it takes 10 years to pay back.", reply: [["duke", "Without the parts, yes."], ["gus", "Add the $10M and it's 7.5."]] },
                    { text: "Yes, and only fix Gearhart cars from now on.", reply: [["duke", "4 in 5 drivers leave?"], ["gus", "Keep every brand."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole Loop together?",
            options: [
                { text: "Building and selling a car earns little; the money is in full factories and cars coming back for years.", ok: true },
                { text: "The factory matters most, because every other stop needs the cars it builds.", reply: [["duke", "And then it earns five thousand a car?"], ["helga", "Thin, but proud!"]] },
                { text: "Every stop should sell more new cars, because more cars means more money for all.", reply: [["duke", "At five hundred dollars a car?"], ["barnaby", "I tried that. I paved a garage."]] },
            ],
        },
        outro: [
            ["duke", "Parts, factory, dealer, garage. Sized, filled, fixed and bought. I'm writing checks."],
            ["narrator", "The Duke's long car takes a victory lap, and every stop on the loop flashes its lights."],
            ["moss", "Lugnut Loop is racing! Come back any time. There's always another lap."],
        ],
    },
};
