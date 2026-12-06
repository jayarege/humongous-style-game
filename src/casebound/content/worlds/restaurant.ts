import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Platter Bay, the Restaurant world. Its quirk: a restaurant keeps only a few cents of every dollar a guest pays,
 * because the dollar gets sliced up like a pie. So the map is The Big Plate, a giant dinner plate cut into four
 * wedges by a knife, fork and spoon, with Barnaby's kitchen in the middle. Going around the plate follows the
 * dollar: in through the Dining Room (seats x turns x check), out through the Pantry (food and labor: prime cost),
 * sliced again at the Delivery Window (the apps' fee), and finally the Franchise Sign, where you earn a slice of
 * other owners' plates instead. Four new cases: revenue growth, cost reduction, pricing, M&A. Original, for the game.
 */

const diningRoom: CaseData = {
    id: "dining_room",
    brief: {
        company: "Flapjack Junction",
        text: "Your client is Flapjack Junction, a 50-seat diner famous for weekend brunch. There's a line out the door every weekend, but brunch revenue has been flat for a year. The owner wants weekend brunch revenue up 20% by summer, in the same 50 seats, and has asked how.",
    },
    host: "plum",
    title: "The Dining Room",
    caseType: "Revenue growth",
    prompt: [
        ["plum", "Look at that line! People love us! So why is my money exactly the same as last year?"],
        ["wren", "How many people in the line give up?"],
        ["plum", "Lots. They leave sad. Some of them leave hungry. One left with a fork. I want it back."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "grow weekend brunch revenue in the seats we have", ok: true },
                { text: "open a second diner for the people in the line", reply: [["plum", "In the same 50 seats, I said!"], ["gus", "No new building. Grow inside this one."]] },
                { text: "cut brunch costs so more money is left over", reply: [["gus", "Costs aren't the question. The owner wants more revenue."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "weekend brunch revenue, up 20%", ok: true },
                { text: "the number of guests served, as many as possible", reply: [["gus", "More guests helps, but revenue is the target. Bigger checks count too."]] },
                { text: "how happy the guests are with their pancakes", reply: [["plum", "They love them!"], ["gus", "They already do. Revenue is the number."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "the same 50 seats, no more tables", ok: true },
                { text: "no price changes on the brunch menu", reply: [["gus", "Nobody said that. Keep it on the table."]] },
                { text: "brunch only on weekends, never weekdays", reply: [["gus", "It's already only brunch on weekends. The limit is the seats."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want weekend brunch revenue up 20% by summer, without adding a single seat."],
        ["plum", "And my fork back."],
    ],
    lanterns: [
        { q: "How long does a table stay?", useful: true, reply: [["plum", "About 80 minutes. They eat, then they sit. And sit. And ask for more coffee."]] },
        { q: "How long is brunch open?", useful: true, reply: [["plum", "Four hours, eight to noon. Then I lie down on a booth."]] },
        { q: "What does a guest spend?", useful: true, reply: [["plum", "About $20. Almost nobody orders a side or a juice. We never ask."]] },
        { q: "What's the secret pancake recipe?", useful: false, reply: [["plum", "Love. And butter. Mostly butter."], ["gus", "Delicious, but it won't move the number."]] },
        { q: "Should we open on Mondays?", useful: false, reply: [["gus", "That's an answer, not a question. And the line is on weekends."]] },
        { q: "How old is the diner?", useful: false, reply: [["gus", "History doesn't fill a seat."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Can each seat serve more guests? (table turns: how long guests stay, waits for the check)", critical: true },
            { text: "Can each guest spend more? (average check: sides, drinks, specials)", critical: true },
            { text: "How many guests are we losing? (the line, people who give up and leave)", critical: true },
            { text: "Can we use quiet hours better? (empty seats before or after the rush)", critical: true },
            { text: "Should we build a second diner? (new location, rent)", critical: false, coach: [["gus", "The owner said the same 50 seats. Squeeze these first."]] },
            { text: "How do we cut food costs? (suppliers, waste)", critical: false, coach: [["gus", "That's profit, not revenue. A good question for the Pantry."]] },
            { text: "How do we get more people to know about us? (ads, posters)", critical: false, coach: [["plum", "There's a line out the door!"], ["gus", "Demand isn't the problem. Seats are."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Can each seat serve more guests?", ok: true },
            { text: "Can each guest spend more?", partial: true, reply: [["gus", "Worth it, but the line says the seats are the bottleneck. Start there."]] },
            { text: "Can we use quiet hours better?", reply: [["gus", "The rush is the problem. Every seat is full and the line is long."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Tables sit too long, so faster turns and add-ons get 20%", ok: true },
            { text: "Raise every price by 20% and the revenue follows", reply: [["gus", "Maybe some, but that ignores the line. Those guests are money walking away."]] },
            { text: "Brunch is full, so revenue can't grow without more seats", reply: [["gus", "Full seats can still turn faster and sell more per guest."]] },
        ],
    },
    data: {
        card: "50 seats, 4 hours of brunch. Guests stay 80 minutes, so each seat turns 3 times. The average check is $20. Tables wait 15 minutes for the check. Only 1 guest in 10 orders a side.",
        options: [
            { text: "A sooner check could fit part of a 4th turn, and offering sides lifts the check.", ok: true },
            { text: "Guests stay 80 minutes because they love it, so rushing them would ruin the whole diner.", reply: [["gus", "Nobody's rushing the eating. They're waiting 15 minutes for a check."]] },
            { text: "Only 1 in 10 orders a side, so sides don't sell. Take them off the menu to save time.", reply: [["gus", "They don't sell because nobody offers them. That's room to grow."]] },
        ],
    },
    math: {
        q: "50 seats each turn 3 times a brunch, and the average check is $20. What's the revenue per brunch?",
        options: [{ text: "$1,000" }, { text: "$3,000", ok: true }, { text: "$6,000" }],
    },
    close: {
        options: [
            {
                text: "Turn seats faster and lift the check. Bring the check with the last coffee to cut the 15-minute wait, adding part of a 4th turn, and offer a side or juice. Together that tops 20%. The risk is guests feeling rushed, so test it for two weekends.",
                ok: true,
            },
            {
                text: "Raise every menu price by 20%. The line out the door proves guests would pay more, so revenue rises 20% with no change in how the diner runs. The risk is losing some regulars, so keep the classic pancake stack at its old price as a treat.",
                reply: [["gus", "Some price rise could work, but the line is guests you're turning away. Fix the seats first."]],
            },
            {
                text: "Add ten more seats by squeezing in small tables. More seats with the same 3 turns and $20 check means more revenue right away. The risk is a cramped room, so use the small tables only during the weekend rush and fold them away after.",
                reply: [["plum", "I said the same 50 seats!"], ["gus", "Listen for the constraint. No new tables."]],
            },
        ],
        after: [["plum", "Check with the coffee. Juice with the pancakes."], ["plum", "And the fork guy can come back. As a guest."]],
    },
    partner: [["plum", "What if guests feel rushed?"], ["wren", "We never hurry the eating. We just stop the waiting at the end."]],
    hints: ["Plum has a line and the same money as last year.", "Revenue is seats, times turns, times the check.", "How long do tables wait after they've finished eating?"],
};

const pantry: CaseData = {
    id: "pantry",
    brief: {
        company: "Bramble Burgers",
        text: "Your client is Bramble Burgers, a chain of 20 burger restaurants with $50M in sales a year. Its profit margin fell from 10% to 4% of sales in one year, while sales stayed flat. The CEO wants the margin back to 10% within a year, and has asked where the money went.",
    },
    host: "helga",
    title: "The Pantry",
    caseType: "Cost reduction",
    prompt: [
        ["helga", "Same customers. Same sales. Less money. Someone is stealing from my pantry and I will find them."],
        ["wren", "Did anything change on the menu?"],
        ["helga", "We added more burger sizes. Small, medium, large, huge and 'the Unstoppable.' Customers love choice."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find where the money went and how to get it back", ok: true },
                { text: "find how to grow sales across the 20 restaurants", reply: [["gus", "Sales are flat and fine. The money is leaking somewhere else."]] },
                { text: "decide which of the 20 restaurants to close", reply: [["helga", "Close my restaurants?!"], ["gus", "That's a fix before a diagnosis."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit margin, back to 10% of sales", ok: true },
                { text: "total sales across all 20 restaurants", reply: [["gus", "Sales didn't fall. The margin did."]] },
                { text: "customers served in each restaurant a week", reply: [["gus", "Same customers, Helga said. Watch the margin."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within a year", ok: true },
                { text: "by next month", reply: [["gus", "The CEO said within a year. A fix that fast is usually a cut you regret."]] },
                { text: "over the next five years", reply: [["gus", "Too slow. The CEO said within a year."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So sales are flat but the margin fell from 10% to 4%, and you want to know where the money went and get back to 10% within a year."],
        ["helga", "And who took it."],
    ],
    lanterns: [
        { q: "Which costs grew?", useful: true, reply: [["helga", "Food. The food bill is up. Rent is the same. Wages are the same."]] },
        { q: "Did beef prices go up?", useful: true, reply: [["helga", "A little. Five percent, the butcher says. He shrugged while saying it."]] },
        { q: "How much food gets thrown away?", useful: true, reply: [["helga", "More than before. Five sizes means five kinds of patty going stale in the fridge."]] },
        { q: "Which burger is the most popular?", useful: false, reply: [["helga", "The medium. Boring and beloved."], ["gus", "Nice to know, but it doesn't find the leak."]] },
        { q: "Should we raise prices?", useful: false, reply: [["gus", "That's a fix. Find what broke first."]] },
        { q: "How do other chains advertise?", useful: false, reply: [["gus", "Sales are fine. Advertising won't find a cost leak."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Which costs rose? (food, labor, rent, as a share of sales)", critical: true },
            { text: "Is it the price of food or how much we use? (beef prices vs portions and waste)", critical: true },
            { text: "What did we change? (the new burger sizes, recipes, suppliers)", critical: true },
            { text: "Is it every restaurant or a few? (compare the 20 kitchens)", critical: true },
            { text: "How do we get more customers? (ads, deals, new menu items)", critical: false, coach: [["gus", "Sales are flat and fine. This is a cost problem."]] },
            { text: "Should we open more restaurants? (new cities)", critical: false, coach: [["gus", "More restaurants would copy the leak. Fix it first."]] },
            { text: "What do burgers cost to make? (bun, beef, cheese)", critical: false, coach: [["helga", "Delicious things!"], ["gus", "That fits inside 'which costs rose.' Too small for its own bucket."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Which costs rose?", ok: true },
            { text: "What did we change?", partial: true, reply: [["gus", "A great clue, but first confirm which cost moved."]] },
            { text: "Is it every restaurant or a few?", reply: [["gus", "Useful later. First find which cost grew, then where."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The new burger sizes raised waste, so food cost jumped", ok: true },
            { text: "Beef got more expensive, so the whole food bill jumped", reply: [["gus", "Only 5%. Too small to explain a margin that fell by more than half."]] },
            { text: "Wages rose, so the people cost ate up the margin", reply: [["helga", "Wages are the same!"], ["gus", "Listen to the lanterns."]] },
        ],
    },
    data: {
        card: "Food cost rose from 28% to 34% of sales. Labor stayed at 30%. Beef prices rose 5%. Kitchens now throw away 1 patty in 6, up from 1 in 20, since the new sizes.",
        options: [
            { text: "Prime cost rose from 58% to 64%, all from food, mostly waste from the new sizes, not beef.", ok: true },
            { text: "Labor is 30% of sales, the biggest single cost, so cut staff hours to win the margin back.", reply: [["gus", "Labor didn't move. Cutting it fixes a problem you don't have."]] },
            { text: "Food cost rose 6 points and beef rose 5%, so beef prices explain nearly all of the drop.", reply: [["gus", "Careful: 6 points of sales isn't 6% more beef. And beef is only part of the food bill."]] },
        ],
    },
    math: {
        q: "Sales are $50M a year. Food cost rose from 28% to 34% of sales. How much more goes to food each year?",
        options: [{ text: "$3M", ok: true }, { text: "$6M" }, { text: "$17M" }],
    },
    close: {
        options: [
            {
                text: "The money went to waste. Food cost rose from 28% to 34% of sales, about $3M a year, mostly from the new sizes. Go back to two patty sizes and order to forecast, so food cost falls and the margin recovers. The risk is fans of the Unstoppable, so keep it as a weekend special.",
                ok: true,
            },
            {
                text: "The money went to beef prices, up 5% this year. Raise burger prices by 6% to cover the higher food bill, which brings the margin back to 10%. The risk is customers noticing and visiting less, so raise prices a little at a time over the whole next year.",
                reply: [["gus", "Beef only explains a sliver. Customers would pay for kitchens throwing food away."]],
            },
            {
                text: "The money went to labor, the biggest cost at 30% of sales. Cut a shift in every restaurant, which saves enough to bring the margin back to 10%. The risk is slower service, so add order screens at the counter to make up for fewer staff on each shift.",
                reply: [["helga", "Labor didn't change!"], ["gus", "Big isn't the same as growing. Food is what moved."]],
            },
        ],
        after: [["helga", "Two sizes. Medium and large. Small was always a lie."], ["helga", "And the Unstoppable lives on Saturdays."]],
    },
    partner: [["helga", "What if waste comes back?"], ["wren", "Track the bin every week, per kitchen. What you measure, you stop throwing away."]],
    hints: ["Helga thinks someone is stealing. Someone is: the bin.", "Sales are flat. Which cost grew, as a share of sales?", "Five patty sizes means five kinds of leftovers."],
};

const deliveryWindow: CaseData = {
    id: "delivery_window",
    brief: {
        company: "Sizzle Wok",
        text: "Your client is Sizzle Wok, a noodle restaurant. Delivery apps now bring half its orders, but the apps keep 30% of every delivery order. The owner has asked what prices to charge on the apps, and the new app menu goes live next month.",
    },
    host: "fizz",
    title: "The Delivery Window",
    caseType: "Pricing",
    prompt: [
        ["fizz", "We're SO busy! Bags everywhere! Scooters everywhere! And somehow we're poorer than ever!"],
        ["wren", "Do the noodles cost the same on the apps as in here?"],
        ["fizz", "Of course! Same noodles, same price. It's only fair. Right? ...Right?"],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "set menu prices on the delivery apps", ok: true },
                { text: "decide whether to stop doing delivery for good", reply: [["fizz", "Half our orders!"], ["gus", "The owner asked about price, not quitting."]] },
                { text: "raise prices in the dining room as well", reply: [["gus", "The dining room isn't losing money. The apps are the question."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit per delivery order, without losing many orders", ok: true },
                { text: "the number of delivery orders, as many as possible", reply: [["gus", "More orders that barely pay is how Fizz got here."]] },
                { text: "the restaurant's star rating on the apps", reply: [["gus", "Nice to keep, but the question is money."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "before the app menu goes live next month", ok: true },
                { text: "after a year of watching how orders go", reply: [["gus", "The menu goes live next month. Decide before then."]] },
                { text: "today, before lunch", reply: [["fizz", "I can do anything before lunch!"], ["gus", "Not this. Next month is the deadline."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you need prices for the delivery apps, ones that make each order worth it without scaring off customers, before the app menu goes live next month."],
        ["fizz", "And I'd like to stop feeling poorer while being busier."],
    ],
    lanterns: [
        { q: "What does a bowl cost to make?", useful: true, reply: [["fizz", "Food $6, the box and bag $1, the cook's time $4. That's $11 a bowl."]] },
        { q: "Do app customers care about price?", useful: true, reply: [["fizz", "Not much! The place next door raised app prices 15% and lost only 3% of orders."]] },
        { q: "Can people order straight from us?", useful: true, reply: [["fizz", "We have a website nobody uses. Pickup orders there pay no app fee at all."]] },
        { q: "Which noodle sells the most?", useful: false, reply: [["fizz", "The Firecracker!"], ["gus", "Fun, but every bowl has the same problem."]] },
        { q: "How do delivery apps make money?", useful: false, reply: [["gus", "The brief told us: they keep 30%. Ask about our side."]] },
        { q: "Should we buy our own scooters?", useful: false, reply: [["gus", "An answer, not a question. And a big cost before we fix the price."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What do we keep per app order? (price, app fee, food, packaging, labor)", critical: true },
            { text: "How much do app customers care about price? (orders lost when prices rise)", critical: true },
            { text: "What do rivals charge on the apps? (nearby noodle and takeout prices)", critical: true },
            { text: "Can we move regulars to ordering direct? (website, pickup, no fee)", critical: true },
            { text: "Should we open a second restaurant? (new location)", critical: false, coach: [["gus", "Growth can wait. Every order has to pay first."]] },
            { text: "How do we make the noodles tastier? (recipes)", critical: false, coach: [["fizz", "They're perfect!"], ["gus", "Taste isn't the leak. The fee is."]] },
            { text: "How do we get more delivery orders? (app ads, promos)", critical: false, coach: [["gus", "More orders that lose money just lose more money."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What do we keep per app order?", ok: true },
            { text: "How much do app customers care about price?", partial: true, reply: [["gus", "That comes next. First see how little each order keeps."]] },
            { text: "Can we move regulars to ordering direct?", reply: [["gus", "A great fix later. First find out how big the problem is."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "App orders barely pay, and a higher app price won't lose many orders", ok: true },
            { text: "The apps are a loss, so leave them and keep the dining room", reply: [["gus", "That throws away half the orders. Fix the price before quitting."]] },
            { text: "Lower app prices bring so many orders that volume makes up for it", reply: [["gus", "Each order barely pays now. Cheaper orders would pay even less."]] },
        ],
    },
    data: {
        card: "A bowl costs $20 in the dining room and on the apps. The app keeps 30%. Food, box and cook cost $11. When the place next door raised app prices 15%, it lost 3% of orders.",
        options: [
            { text: "An app order keeps $3 after costs, $9 inside. A 15% app price rise loses few orders and adds a lot.", ok: true },
            { text: "The app keeps $6 a bowl, so app orders lose money. Every delivery is a loss, and we should stop them.", reply: [["gus", "Check it: $20 minus $6 minus $11 is $3. Small, but not a loss."]] },
            { text: "To keep $9 like the dining room, the app price needs to be $26. Set every bowl there.", reply: [["gus", "$26 isn't enough after 30%. And a 40% jump would scare off far more people."]] },
        ],
    },
    math: {
        q: "A bowl costs $20 on the app, and the app keeps 30%. How much reaches Sizzle Wok?",
        options: [{ text: "$6" }, { text: "$14", ok: true }, { text: "$17" }],
    },
    close: {
        options: [
            {
                text: "Raise app prices about 15%, to $23 a bowl. After the app's 30% and $11 of costs, each order keeps about $5 instead of $3, and similar rises lost only 3% of orders. Move regulars to website pickup, which skips the fee. The risk is ranking lower in the app, so watch orders weekly.",
                ok: true,
            },
            {
                text: "Leave the delivery apps for good. They keep 30% of every order, so each bowl earns far less than in the dining room. Move all delivery customers to pickup on our website. The risk is losing some orders at first, so give a free spring roll with every pickup.",
                reply: [["gus", "Half the orders would vanish. App orders still earn money, just too little. Fix the price."]],
            },
            {
                text: "Keep app prices at $20 and run app promos to double delivery orders. More orders spread the cook's time and boxes over more bowls, so each one earns more. The risk is the kitchen getting swamped, so hire one more cook for the busy dinner rush.",
                reply: [["gus", "Each order keeps $3. Doubling orders at a promo price can keep even less."]],
            },
        ],
        after: [["fizz", "Twenty-three dollars on the app. Twenty in here."], ["fizz", "Busy AND less poor! Is this what grown-ups feel like?"]],
    },
    partner: [["fizz", "Isn't it unfair to charge app customers more?"], ["wren", "They're paying for the trip to their door. The app fee is part of that trip."]],
    hints: ["Fizz is busier and poorer at the same time.", "Follow one $20 bowl: what's left after the app and the costs?", "The place next door raised app prices. What happened to its orders?"],
};

const franchiseSign: CaseData = {
    id: "franchise_sign",
    brief: {
        company: "Okafor Holdings",
        text: "Your client is Okafor Holdings, an investment firm. It could buy Waffle Wagon, a chain of 200 waffle restaurants that are all owned and run by franchisees, for $150M. Okafor wants the money back within 10 years, and has asked whether to buy.",
    },
    host: "okafor",
    title: "The Franchise Sign",
    caseType: "M&A",
    prompt: [
        ["okafor", "Two hundred waffle restaurants, and the owner wants to sell me the sign. Just the sign! And the recipe. And the name."],
        ["wren", "Who owns the restaurants?"],
        ["okafor", "Other people. They pay Waffle Wagon a slice of every waffle. It sounds like a magic trick. I don't trust magic tricks."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to buy Waffle Wagon for $150M", ok: true },
                { text: "decide whether to open waffle restaurants of our own", reply: [["gus", "The question is buying this chain, not starting one."]] },
                { text: "find how to sell more waffles in each restaurant", reply: [["okafor", "I don't own any waffles yet!"], ["gus", "Buy or don't buy. That's the question."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "Waffle Wagon's yearly profit, against the $150M", ok: true },
                { text: "the waffle sales of all 200 restaurants, added up", reply: [["gus", "Those sales belong to the franchisees. Waffle Wagon only gets a slice."]] },
                { text: "the number of restaurants with the sign, the more the better", reply: [["gus", "Restaurants matter only for the slice they pay."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "money back within 10 years", ok: true },
                { text: "money back within 2 years", reply: [["gus", "Okafor said 10. Don't make it impossible."]] },
                { text: "no deadline, as long as it pays back someday", reply: [["gus", "There's a deadline: 10 years."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether to buy Waffle Wagon for $150M, and it has to pay that back within 10 years."],
        ["okafor", "And whether the magic trick is real."],
    ],
    lanterns: [
        { q: "How does Waffle Wagon make money?", useful: true, reply: [["okafor", "Each restaurant pays it 6% of its sales, called a royalty. Waffle Wagon runs the brand and the recipe book."]] },
        { q: "Do the franchisees make money?", useful: true, reply: [["okafor", "They do. A new restaurant pays its owner back in about 4 years. Happy owners open more."]] },
        { q: "Are more restaurants coming?", useful: true, reply: [["okafor", "Franchisees have signed up to open 100 more in the next 3 years. With their own money."]] },
        { q: "Are the waffles any good?", useful: false, reply: [["okafor", "Crispy. Fluffy. I had four."], ["gus", "Taste helps the owners, but it won't tell you the price is right."]] },
        { q: "What do other investors think?", useful: false, reply: [["gus", "Their opinion isn't a number. Ask about the business."]] },
        { q: "Should we buy a pancake chain instead?", useful: false, reply: [["gus", "A different deal. Stay on the one in front of us."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What does Waffle Wagon earn today? (royalties, its own costs, profit)", critical: true },
            { text: "Are the franchisees healthy? (their profit, payback, closings)", critical: true },
            { text: "Will it grow? (new restaurants signed, sales per restaurant)", critical: true },
            { text: "Is $150M a fair price? (payback in years, the risks, deal terms)", critical: true },
            { text: "How do we make the waffles cheaper? (batter, syrup suppliers)", critical: false, coach: [["gus", "The franchisees buy the batter. Waffle Wagon earns on sales, not on batter."]] },
            { text: "Should we buy all the restaurants from the franchisees? (owning them)", critical: false, coach: [["gus", "That's a far bigger, riskier deal. First decide on this one."]] },
            { text: "What's the history of the waffle? (Belgium, irons)", critical: false, coach: [["okafor", "Fascinating!"], ["gus", "And worth zero dollars in this deal."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What does it earn today?", ok: true },
            { text: "Is $150M a fair price?", partial: true, reply: [["gus", "That's the answer we're building to. You need the earnings first."]] },
            { text: "Will it grow, and how fast?", reply: [["gus", "Growth matters, but start with what it earns right now."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Today's profit is too slow, but signed growth makes $150M work", ok: true },
            { text: "200 restaurants' sales are huge, so $150M is a bargain", reply: [["gus", "Waffle Wagon doesn't get those sales. Only a 6% slice."]] },
            { text: "It owns no restaurants, so there's no real business. Don't buy", reply: [["gus", "The royalty is a real business, and it needs little money to grow."]] },
        ],
    },
    data: {
        card: "Each restaurant sells $1M a year and pays a 6% royalty. Running the brand costs Waffle Wagon $2M a year. 100 more restaurants are signed, paid for by franchisees. Owners earn back a new restaurant in 4 years.",
        options: [
            { text: "Today it earns $10M a year: 15 years to pay back. With 300 restaurants, about $16M, under 10 years.", ok: true },
            { text: "Royalties are $12M a year, so $150M pays back in about 12 years. It misses the target. Walk away.", reply: [["gus", "Two slips: brand costs come off the $12M, and the 100 signed restaurants are missing."]] },
            { text: "200 restaurants sell $200M a year, more than the price. It pays back in under a year.", reply: [["gus", "That's the franchisees' money. Waffle Wagon keeps 6% of it."]] },
        ],
    },
    math: {
        q: "200 restaurants each sell $1M a year and pay a 6% royalty. How much do royalties bring in a year?",
        options: [{ text: "$6M" }, { text: "$12M", ok: true }, { text: "$120M" }],
    },
    close: {
        options: [
            {
                text: "Buy, but tie part of the price to growth. Today's $10M profit takes 15 years, but 100 signed restaurants lift it to about $16M: under 10 years. Franchisees earn back a restaurant in 4 years, so they keep opening. The risk is delays, so pay part of the $150M as they open.",
                ok: true,
            },
            {
                text: "Don't buy. Waffle Wagon earns about $10M a year, so $150M takes 15 years to pay back, well past the 10-year target. The risk is missing a good brand, so offer $100M instead, which pays back in 10 years at today's profit, and walk away if they refuse.",
                reply: [["gus", "Fair math on today, but it ignores the 100 restaurants already signed. Growth is the point of franchising."]],
            },
            {
                text: "Buy at the full $150M right away. All 200 restaurants together sell $200M a year, so the brand is worth far more than the price. The risk is a bad year for waffles, so also buy some of the restaurants from the franchisees and keep all of their sales.",
                reply: [["gus", "Those sales are the franchisees'. Waffle Wagon keeps a 6% slice."]],
            },
        ],
        after: [["okafor", "It's not magic. It's a slice of two hundred plates. Soon three hundred."], ["okafor", "I'm buying. Carefully. With a waffle in each hand."]],
    },
    partner: [["okafor", "What if the franchisees stop opening?"], ["wren", "Then we don't pay the rest. That's why part of the price waits for the openings."]],
    hints: ["Okafor thinks franchising is a magic trick.", "Waffle Wagon gets a slice of each restaurant's sales, not the whole plate.", "What does it earn today, and with the 100 new restaurants?"],
};

export const world: WorldDef = {
    id: "restaurant",
    placeDefs: {
        restaurant: {
            id: "restaurant",
            bg: "room_industry_restaurant",
            title: "Barnaby's Kitchen",
            wrenX: 240,
            gusX: 400,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1000 },
            formulas: true,
            props: [],
        },
        dining_room: {
            id: "dining_room",
            bg: "room_restaurant_dining_room",
            title: "The Dining Room",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "plum", key: "char_plum_closed", x: 1050 },
            caseId: "dining_room",
            props: [],
            doneLines: [["plum", "Check with the coffee, juice with the pancakes. The line moves now!"]],
        },
        pantry: {
            id: "pantry",
            bg: "room_restaurant_pantry",
            title: "The Pantry",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "helga", key: "char_helga_closed", x: 1040 },
            caseId: "pantry",
            props: [],
            doneLines: [["helga", "The bin is almost empty. I check it every week. It fears me."]],
        },
        delivery_window: {
            id: "delivery_window",
            bg: "room_restaurant_delivery_window",
            title: "The Delivery Window",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "fizz", key: "char_fizz_closed", x: 1040 },
            caseId: "delivery_window",
            props: [],
            doneLines: [["fizz", "Pickup orders are up! No fee, no scooter, just noodles and smiles."]],
        },
        franchise_sign: {
            id: "franchise_sign",
            bg: "room_restaurant_franchise_sign",
            title: "The Franchise Sign",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "okafor", key: "char_okafor_closed", x: 1040 },
            caseId: "franchise_sign",
            props: [],
            doneLines: [["okafor", "Three new Waffle Wagons opened this month. I didn't lift a spatula."]],
        },
    },
    cases: { dining_room: diningRoom, pantry, delivery_window: deliveryWindow, franchise_sign: franchiseSign },
    rooms: ["world_restaurant_map", "restaurant_dining_room", "restaurant_pantry", "restaurant_delivery_window", "restaurant_franchise_sign"],
    industry: "restaurant",
    name: "Platter Bay",
    tagline: "The Big Plate: every dollar gets sliced",
    map: "room_world_restaurant_map",
    hq: "restaurant",
    places: ["dining_room", "pantry", "delivery_window", "franchise_sign"],
    areas: {
        restaurant: {
            what: "Barnaby's kitchen, right in the middle of the plate",
            label: [985, 625],
            outline: [[890, 450], [935, 430], [945, 365], [975, 365], [985, 430], [1080, 450], [1080, 520], [985, 545], [890, 520]],
        },
        dining_room: {
            what: "the first slice: where the dollar comes in",
            label: [370, 640],
            outline: [[190, 420], [240, 330], [410, 320], [480, 380], [555, 440], [555, 520], [420, 560], [200, 520]],
        },
        pantry: {
            what: "the second slice: food and the people who cook it",
            label: [720, 135],
            outline: [[540, 300], [620, 260], [640, 205], [760, 205], [810, 270], [890, 310], [920, 390], [830, 440], [650, 450], [545, 400]],
        },
        delivery_window: {
            what: "the third slice: the apps take their bite",
            label: [1140, 165],
            outline: [[1020, 320], [1055, 250], [1250, 245], [1255, 330], [1230, 375], [1100, 385], [1020, 355]],
        },
        franchise_sign: {
            what: "the last slice: a bite of other people's plates",
            label: [1540, 740],
            outline: [
                [1270, 600], [1290, 490], [1400, 455], [1505, 450], [1520, 250], [1505, 195], [1630, 190], [1635, 260],
                [1590, 280], [1595, 460], [1700, 480], [1790, 580], [1770, 640], [1550, 650], [1300, 640],
            ],
        },
    },
    intro: [
        ["barnaby", "Wren! Gus! Welcome to Platter Bay. Tomorrow night is the Grand Tasting, and the Duke is coming to invest."],
        ["barnaby", "Except every kitchen on the plate is in a pickle. And not the tasty kind."],
        ["gus", "Then teach us fast. How does a restaurant make money?"],
        ["barnaby", "Barely! A guest pays a dollar, and the dollar gets sliced up like a pie on this plate."],
        ["barnaby", "About 30 cents for food, 30 for the people who cook and serve it. Those two are called prime cost."],
        ["barnaby", "Then rent, lights, napkins... A good restaurant keeps maybe a nickel or a dime."],
        ["gus", "So we follow the dollar around the plate. In through the Dining Room, out through every slice. Click a wedge on the map."],
    ],
    lessons: {
        dining_room: [
            ["plum", "First slice! This is where the money comes in. Every dollar starts at a table."],
            ["plum", "Revenue is seats, times how many times each seat fills, times what each guest spends."],
            ["plum", "Filling a seat again is called a table turn. The guest's bill is the check."],
            ["gus", "So you can't add seats? Turn them faster, or make each check bigger."],
        ],
        pantry: [
            ["helga", "Second slice. Here the dollar leaves. Food goes in the pantry, cooks go in the kitchen."],
            ["helga", "Food plus labor is prime cost. Keep it near 60 cents of every dollar, or there is nothing left."],
            ["gus", "And food you throw away still costs money."],
            ["helga", "The bin is the most expensive guest in the building."],
        ],
        delivery_window: [
            ["fizz", "Third slice! The apps! They bring the guests to us, from their couches!"],
            ["fizz", "But they keep a big bite of every order, often around 30 cents of the dollar. For a scooter ride!"],
            ["gus", "So a delivery order can be busy and barely profitable."],
        ],
        franchise_sign: [
            ["okafor", "Last slice. The sign out front. Here you don't run the restaurant at all."],
            ["okafor", "Other owners pay to use your name and recipes. They build, they cook, they pay you a slice of their sales."],
            ["gus", "A royalty. A small bite of many plates, with almost no pantry of your own."],
        ],
    },
    ready: [
        ["barnaby", "Every slice is sorted! The Duke has arrived and he brought a very large napkin."],
        ["gus", "Click Barnaby when you're ready to serve up the whole plate."],
    ],
    finale: {
        title: "The Grand Tasting",
        intro: [
            ["narrator", "Candles flicker. Four covered plates sit on a long table. The Duke tucks in his napkin."],
            ["duke", "Four plates. Four pitches. One sentence each. Make me hungry."],
        ],
        steps: [
            {
                caseId: "dining_room",
                ask: [["duke", "The Dining Room. How does Flapjack Junction grow without a single new seat?"]],
                options: [
                    { text: "Faster turns and bigger checks: the check with the coffee, a side with every stack.", ok: true },
                    { text: "A 20% price rise, because the line proves guests would pay it.", reply: [["duke", "And the people in the line?"], ["gus", "They're revenue walking away. Turn the seats."]] },
                    { text: "Squeeze in ten more seats for the weekend rush.", reply: [["duke", "I was told the same 50 seats."], ["gus", "No new tables."]] },
                ],
            },
            {
                caseId: "pantry",
                ask: [["duke", "The Pantry. How does Bramble Burgers get back to 10%?"]],
                options: [
                    { text: "Cut the extra burger sizes that fill the bin, and food cost falls back.", ok: true },
                    { text: "Raise prices to cover the higher beef bill.", reply: [["duke", "Beef rose 5%."], ["gus", "Waste was the leak, not beef."]] },
                    { text: "Cut a shift in every restaurant.", reply: [["duke", "Wages didn't move."], ["gus", "Fix the cost that grew."]] },
                ],
            },
            {
                caseId: "delivery_window",
                ask: [["duke", "The Delivery Window. Why is Sizzle Wok worth a cent?"]],
                options: [
                    { text: "App prices up about 15%, so each delivery pays, and regulars move to pickup.", ok: true },
                    { text: "It quits the apps and keeps the whole dollar.", reply: [["duke", "And half the orders?"], ["gus", "Fix the price before quitting."]] },
                    { text: "Promos to double app orders at $20 a bowl.", reply: [["duke", "Doubling an order that keeps $3?"], ["gus", "Busier and poorer."]] },
                ],
            },
            {
                caseId: "franchise_sign",
                ask: [["duke", "The Franchise Sign. Should Okafor buy Waffle Wagon?"]],
                options: [
                    { text: "Yes, with part of the price paid as the 100 signed restaurants open.", ok: true },
                    { text: "No, 15 years to pay back is too slow.", reply: [["duke", "And the new restaurants?"], ["gus", "Growth is what makes the price work."]] },
                    { text: "Yes, because 200 restaurants sell $200M a year.", reply: [["duke", "Whose $200M?"], ["gus", "The franchisees'. Waffle Wagon keeps 6%."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole plate together?",
            options: [
                { text: "Every dollar gets sliced, so winners fill every seat and keep each slice small.", ok: true },
                { text: "Great food is all that matters. The money follows the flavor.", reply: [["duke", "Delicious restaurants close every day."], ["barnaby", "Usually with very sad chefs."]] },
                { text: "Charge more everywhere. Guests always pay for a good meal.", reply: [["duke", "Until they don't come back."], ["gus", "Price is one slice, not the plate."]] },
            ],
        },
        outro: [
            ["duke", "Seats, food, fees and franchises. Every slice accounted for. I'm writing checks. On a napkin."],
            ["narrator", "The lights come on all around the plate, wedge by wedge, until the whole bay glows."],
            ["barnaby", "Platter Bay is open for business! Come back hungry. There's always a new pickle."],
        ],
    },
};
