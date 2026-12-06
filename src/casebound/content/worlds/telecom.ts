import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Ringtone Ridge, the Telecommunications world. Its quirk: a network costs a fortune to build once, then every
 * extra customer costs almost nothing, so the whole game is filling it and keeping people on it. The map is one
 * glowing cable winding across a valley, and following it is the lesson: build it (Tower Peak, market entry; the
 * Fiber Trench, M&A), fill it (the Phone Shop, pricing) and keep it (the Call Center, operations/cost). Quill's
 * Switchboard is the HQ. Cases are original, written for the game.
 */

const tower: CaseData = {
    id: "telecom_tower",
    brief: {
        company: "Peakline Mobile",
        text: "Your client is Peakline Mobile, a mobile phone network. It wants to enter Pebble Valley, where 200K people use one network, Bigbar, and complain about its signal. Building 60 towers would cost $120M. The board wants the valley network to pay its own way within 3 years. The CEO has asked whether Peakline should enter, and how.",
    },
    host: "helga",
    title: "Tower Peak",
    caseType: "Market entry",
    prompt: [
        ["helga", "We are entering Pebble Valley. Sixty towers! I have packed the towers."],
        ["wren", "You packed... the towers?"],
        ["helga", "In very large suitcases. Now tell me it pays."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to enter Pebble Valley, and how", ok: true },
                { text: "find how to win more customers where Peakline has towers today", reply: [["gus", "That's the business it has. The question is the new valley."]] },
                { text: "decide how tall each of the new towers should be", reply: [["helga", "Tall! Next question."], ["gus", "Engineering detail. The CEO asked whether to go at all."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "whether the valley network pays its own way", ok: true },
                { text: "Peakline's share of the valley's 200K people", reply: [["gus", "Share only matters if it pays for the towers."]] },
                { text: "how many towers Peakline owns in total", reply: [["gus", "More towers isn't the goal. Paying for them is."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within 3 years", ok: true },
                { text: "by the end of this year", reply: [["gus", "The board gave 3 years. Towers take time to fill."]] },
                { text: "within 10 years, the life of a tower", reply: [["gus", "Towers last that long, but the board said 3."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether to enter Pebble Valley and how, and the network has to pay its own way within 3 years."],
        ["helga", "Yes. And the suitcases are non-refundable."],
    ],
    lanterns: [
        { q: "Why do people complain about Bigbar?", useful: true, reply: [["helga", "Its signal drops in the hills. People hang up on their grannies by accident."]] },
        { q: "Do we have to build every tower ourselves?", useful: true, reply: [["helga", "No. Spire Co already owns towers. It rents space on them for half what our own would cost us each year."]] },
        { q: "What do customers pay?", useful: true, reply: [["helga", "About $40 a month. Same as Bigbar."]] },
        { q: "How do cell towers work?", useful: false, reply: [["gus", "Radio waves. Lovely. Doesn't tell you if it pays."]] },
        { q: "What color should the towers be?", useful: false, reply: [["helga", "Red. Obviously."], ["gus", "Ask what decides the money."]] },
        { q: "Should we enter?", useful: false, reply: [["gus", "That's yours to answer, not hers."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Is the valley attractive? (200K people, unhappy with Bigbar, what they pay)", critical: true },
            { text: "Can Peakline win customers? (better signal, price, how Bigbar fights back)", critical: true },
            { text: "How many customers pay for the network? (tower cost, running cost, break-even)", critical: true },
            { text: "How should we enter? (build, rent towers, start in the worst-signal hills)", critical: true },
            { text: "Should Peakline make its own phones? (handsets)", critical: false, coach: [["gus", "A different business. We sell the network, not the phones."]] },
            { text: "How do radio waves travel? (physics)", critical: false, coach: [["helga", "Through the air. Next."], ["gus", "Interesting, but it doesn't decide the money."]] },
            { text: "How do we cut costs in our other valleys? (old towers)", critical: false, coach: [["gus", "That's the business we have. Stay on the new valley."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Is the valley attractive?", ok: true },
            { text: "How many customers pay for the network?", partial: true, reply: [["gus", "That's the test, but you need people and prices from the market first."]] },
            { text: "How should we enter?", reply: [["gus", "Decide whether before deciding how."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Enter, if enough unhappy Bigbar customers switch to fill the towers", ok: true },
            { text: "Enter with the lowest prices, since price is all customers care about", reply: [["gus", "They complain about signal, not price. And a price war empties both networks."]] },
            { text: "Stay out, because Bigbar already has every customer in the valley", reply: [["gus", "Every unhappy customer. That's an opening, not a wall."]] },
        ],
    },
    data: {
        card: "60 towers cost $120M: about $12M a year spread over 10 years, plus $12M a year to run. $24M a year in all. Customers pay $40 a month. A new network usually wins about 15% of a valley in 3 years.",
        options: [
            { text: "Building it all needs about 50K customers, a quarter of the valley. Newcomers win 15%, so building alone won't pay.", ok: true },
            { text: "200K people at $40 a month is $8M a month. The valley easily pays for $24M a year of towers. Build them all.", reply: [["gus", "Only if Peakline wins everyone. It'll win a slice."]] },
            { text: "A quarter of the valley is far too many people to win away from Bigbar. Peakline should stay out of Pebble Valley.", reply: [["gus", "Too many if we build alone. Is there a cheaper way to get towers?"]] },
        ],
    },
    math: {
        q: "The network costs $24M a year. Each customer pays $40 a month. How many customers does it take to cover the cost?",
        options: [{ text: "5K" }, { text: "50K", ok: true }, { text: "600K" }],
    },
    close: {
        options: [
            {
                text: "Enter on Spire Co's rented towers, not 60 of our own. That halves the cost, so about 25K customers pay for it, under the 15% a newcomer wins in 3 years. Start where Bigbar's signal drops. The risk is a price war, so compete on signal.",
                ok: true,
            },
            {
                text: "Enter big. Build all 60 towers now, since 200K unhappy people paying $40 a month is almost $100M a year. The risk is a slow start, so price well below Bigbar to fill the network fast and win as much share as we can in the first year.",
                reply: [["gus", "That counts every person in the valley. A newcomer wins about 15%, and a price war shrinks what each one pays."]],
            },
            {
                text: "Stay out. Paying for 60 towers takes 50K customers, a quarter of the valley, and newcomers only win about 15% in 3 years. The risk is missing out on the valley, so sell Peakline phone plans through Bigbar's shops instead and share the money.",
                reply: [["gus", "That's the cost if we build alone. Renting towers changes the math."]],
            },
        ],
        after: [["helga", "Rented towers. I can unpack the suitcases!"], ["wren", "All sixty?"], ["helga", "I will keep one. For sentiment."]],
    },
    partner: [["helga", "What if Spire Co raises the rent later?"], ["wren", "Sign a long lease now, while Peakline is the new tenant it wants."]],
    hints: [
        "Helga wants to build sixty towers before checking who will use them.",
        "A tower costs the same whether ten people use it or ten thousand. How many does it take to pay?",
        "Do the towers have to be Peakline's own?",
    ],
};

const trench: CaseData = {
    id: "telecom_trench",
    brief: {
        company: "Burrow Broadband",
        text: "Your client is Burrow Broadband, which sells internet over old copper wires to 15K homes in Mossbury, a town of 40K homes. Its customers are leaving for Glowline, a small company that already laid fiber past every home in town. Burrow can dig its own fiber for $80M, or buy Glowline, whose owner asks $100M. The CEO has asked which to do.",
    },
    host: "duke",
    title: "The Fiber Trench",
    caseType: "M&A",
    prompt: [
        ["duke", "I could dig my own trench, or buy Glowline's. Glowline's glows! I want to buy it."],
        ["wren", "Even though digging is cheaper?"],
        ["duke", "Digging is muddy. Glowing is not."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to buy Glowline or dig Burrow's own fiber", ok: true },
                { text: "find how to stop customers leaving the copper network", reply: [["gus", "Copper is the old business. The question is how Burrow gets fiber."]] },
                { text: "decide which new town to lay fiber in next", reply: [["gus", "Mossbury is the town. Stay on the choice in front of you."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "the cheaper path once time and lost customers are counted", ok: true },
                { text: "the lower price tag, whichever of the two numbers is smaller", reply: [["gus", "The price tag isn't the whole cost. Ask what each choice loses on the way."]] },
                { text: "the number of homes the new fiber passes", reply: [["gus", "Both choices pass every home. That can't decide it."]] },
            ],
        },
        {
            label: "Scope",
            options: [
                { text: "Mossbury's 40K homes", ok: true },
                { text: "every town Burrow serves", reply: [["gus", "The choice is about one town."]] },
                { text: "only today's copper customers", reply: [["gus", "The fiber passes every home. Count the whole town."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether to buy Glowline or dig your own fiber in Mossbury, whichever costs least once you count time and lost customers."],
        ["duke", "And which one glows."],
    ],
    lanterns: [
        { q: "How many homes buy from Glowline?", useful: true, reply: [["duke", "Hardly any. It never opened a shop or ran an ad. Lovely cables, no customers."]] },
        { q: "How long would digging take?", useful: true, reply: [["duke", "Two years. Meanwhile our copper customers keep walking over to Glowline."]] },
        { q: "What if both of us have fiber?", useful: true, reply: [["duke", "Two cables past every door. We'd fight on price for the same homes."]] },
        { q: "How does fiber carry light?", useful: false, reply: [["gus", "Very quickly. It doesn't pick between buy and dig."]] },
        { q: "Can we buy the whole town too?", useful: false, reply: [["duke", "Can we?"], ["gus", "No."]] },
        { q: "What is Glowline's logo?", useful: false, reply: [["duke", "A glowing worm."], ["gus", "Charming. Not a reason to pay for it."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What does digging really cost? (the price, 2 years, customers lost meanwhile)", critical: true },
            { text: "What does buying really get us? (fiber in the ground, Glowline's customers, its condition)", critical: true },
            { text: "How fast can we fill the network? (moving our customers over, homes that don't buy yet)", critical: true },
            { text: "What's a fair price for Glowline? (what it earns, what digging costs, other buyers)", critical: true },
            { text: "Should Burrow keep its copper wires forever? (old network)", critical: false, coach: [["gus", "Copper's on its way out. The choice is how fiber arrives."]] },
            { text: "How does fiber work? (glass, light)", critical: false, coach: [["duke", "Magic glowing spaghetti."], ["gus", "Only its cost and customers matter here."]] },
            { text: "Should Burrow buy other companies too? (more deals)", critical: false, coach: [["gus", "One deal at a time. Mossbury first."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What does digging really cost?", ok: true },
            { text: "What does buying really get us?", partial: true, reply: [["gus", "Good, but you need the cost of digging to know what buying is worth."]] },
            { text: "What's a fair price for Glowline?", reply: [["gus", "Price comes last, once you know what both paths are worth."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Buy: Glowline's fiber is mostly empty, and our customers can fill it", ok: true },
            { text: "Dig: it's $20M cheaper, and Burrow would own every inch of it", reply: [["gus", "Cheaper on paper. Two years of lost customers and a price war cost more."]] },
            { text: "Wait: Glowline is struggling, so buy it much more cheaply later on", reply: [["gus", "And keep losing customers to it while you wait."]] },
        ],
    },
    data: {
        card: "Glowline's fiber passes all 40K homes, but only 10% buy from it. Digging takes 2 years, and Burrow loses about 3K customers a year meanwhile. Customers pay $50 a month.",
        options: [
            { text: "Glowline's network is 90% empty. Buying it and moving our 15K customers on fills it now; digging splits the town.", ok: true },
            { text: "Digging saves $20M and Burrow owns the whole network. Lost customers will come back once our fiber is ready.", reply: [["gus", "Would they? They'd be happy Glowline customers by then."]] },
            { text: "Only 10% buy from Glowline, so its fiber must be poor. Dig our own network instead, and do it properly.", reply: [["duke", "Its cables glow beautifully."], ["gus", "Few buy because it never advertised, not because the fiber is bad."]] },
        ],
    },
    math: {
        q: "While Burrow digs for 2 years, it loses 3K customers a year, each paying $50 a month. How much yearly revenue is gone by the end?",
        options: [{ text: "$300K" }, { text: "$1.8M" }, { text: "$3.6M", ok: true }],
    },
    close: {
        options: [
            {
                text: "Buy Glowline. Its fiber passes all 40K homes but is 90% empty, so moving our 15K customers on fills it now. Digging takes 2 years, loses $3.6M a year of customers and splits the town. Offer under $100M. The risk is hidden damage, so inspect it first.",
                ok: true,
            },
            {
                text: "Dig our own fiber. It costs $80M, $20M less than Glowline, and Burrow owns every inch. Win back the customers we lose with a discount once it's ready. The risk is the 2-year wait, so dig the busiest streets first and switch them over early.",
                reply: [["gus", "Two networks past every door means both stay half-empty. A price war eats the $20M saving."]],
            },
            {
                text: "Wait for Glowline to struggle. Only 10% of homes buy from it, so its owner will have to sell for far less within a year or two. The risk is losing customers meanwhile, so cut copper prices to keep them until the deal is done.",
                reply: [["gus", "You'd lose 3K customers a year waiting, and they'd be the ones filling Glowline's network."]],
            },
        ],
        after: [["duke", "I'm buying a glowing worm!"], ["wren", "You're buying an empty network, and filling it."], ["duke", "Also that."]],
    },
    partner: [["duke", "What if the owner won't go under $100M?"], ["wren", "Then compare it with digging plus two years of lost customers. That's the most it's worth to us."]],
    hints: [
        "The Duke likes things that glow.",
        "Digging's price tag isn't its whole cost. What happens during the 2 years?",
        "A network only earns when it's full. How full is Glowline's?",
    ],
};

const shop: CaseData = {
    id: "telecom_shop",
    brief: {
        company: "Bramble Mobile",
        text: "Your client is Bramble Mobile, a phone network that also sells home internet. Its shop gives a free $600 phone to everyone who signs up for a $30-a-month plan. Sign-ups are high, but each new customer loses money. The head of sales has asked how to change the offer so new customers make money, within the next year.",
    },
    host: "barnaby",
    title: "The Phone Shop",
    caseType: "Pricing",
    prompt: [
        ["barnaby", "Free phones! Everyone loves free phones! We sign up hundreds a week. And we lose money on every one."],
        ["wren", "Why?"],
        ["barnaby", "It's the rain. People come in to get dry and leave with a phone."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "change the sign-up offer so new customers make money", ok: true },
                { text: "sign up even more new customers every single week", reply: [["gus", "More customers who lose money just loses more money."]] },
                { text: "stop selling phones in the shop, and sell only plans", reply: [["barnaby", "But the shop is all phones!"], ["gus", "Too far. The question is the offer, not the shop."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit from each customer over the time they stay", ok: true },
                { text: "the number of sign-ups each week", reply: [["gus", "Sign-ups are high already. They're not the problem to fix."]] },
                { text: "profit from each customer in their first month", reply: [["gus", "Customers pay for many months. Count all of them."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within the next year", ok: true },
                { text: "by this coming weekend", reply: [["barnaby", "This weekend it might rain."], ["gus", "The ask was within the next year."]] },
                { text: "within five years", reply: [["gus", "He said within the next year."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want an offer that makes each new customer profitable over the time they stay, within the next year."],
        ["barnaby", "And that works in the rain."],
    ],
    lanterns: [
        { q: "What does it cost to win one customer?", useful: true, reply: [["barnaby", "The phone, plus about $150 in ads and shop staff."]] },
        { q: "How long do customers stay?", useful: true, reply: [["barnaby", "Under two years. Many leave as soon as their free phone gets old."]] },
        { q: "Do any customers stay longer?", useful: true, reply: [["barnaby", "The ones who also take our home internet. Leaving means changing two things. Nobody can be bothered."]] },
        { q: "What's the most popular phone color?", useful: false, reply: [["barnaby", "Puddle blue."], ["gus", "Doesn't set the offer."]] },
        { q: "How much do rival shops spend on balloons?", useful: false, reply: [["gus", "Balloons aren't the cost that matters."]] },
        { q: "Is it the rain?", useful: false, reply: [["barnaby", "Yes."], ["gus", "Ask for a fact, not a feeling."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What does it cost to win a customer? (free phone, ads, shop staff)", critical: true },
            { text: "What is a customer worth? (profit each month, how many months they stay)", critical: true },
            { text: "Which offers keep people longer? (bundles with home internet, phone payments)", critical: true },
            { text: "What are rivals offering? (would customers walk without a free phone?)", critical: true },
            { text: "How do we get more people into the shop? (signs, balloons)", critical: false, coach: [["gus", "The shop is busy. What each sign-up costs is the problem."]] },
            { text: "Should Bramble build more towers? (network)", critical: false, coach: [["gus", "The network has room. Filling it profitably is the job."]] },
            { text: "How much do phones cost to make? (factories)", critical: false, coach: [["gus", "We buy phones, we don't make them. Only our cost matters."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What does it cost to win a customer?", ok: true },
            { text: "What is a customer worth over time?", partial: true, reply: [["gus", "Good, but the free phone is the clue. Start with what winning one costs."]] },
            { text: "What are rivals offering in their shops?", reply: [["gus", "Check rivals once you know your own numbers."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Winning a customer costs more than they bring in before they leave", ok: true },
            { text: "The $30 plan is priced too low, so raise it to cover the phone", reply: [["gus", "A higher price pushes people out sooner. The phone is the big cost."]] },
            { text: "People want better phones, so give away pricier ones for free", reply: [["barnaby", "Pricier free phones!"], ["gus", "That makes each customer lose even more."]] },
        ],
    },
    data: {
        card: "A plan pays $30 a month and costs $5 a month to serve. Winning a customer costs $750: the $600 phone plus $150 in ads. Customers stay 20 months; those who also take home internet stay 40.",
        options: [
            { text: "A customer brings in $500 but costs $750 to win. One who also takes home internet brings $1,000, so win those.", ok: true },
            { text: "A customer pays $30 for 20 months, which is $600 and covers the phone. The offer basically works as it is.", reply: [["gus", "That's revenue, not profit, and the ads cost too. Use $25 a month."]] },
            { text: "Customers only stay 20 months, so the network must be poor. Spend on better signal so they stay longer.", reply: [["gus", "Bundled customers stay twice as long on the same network. It's the offer, not the signal."]] },
        ],
    },
    math: {
        q: "A customer brings $25 a month of profit and stays 20 months. What is one customer worth?",
        options: [{ text: "$300" }, { text: "$500", ok: true }, { text: "$600" }],
    },
    close: {
        options: [
            {
                text: "Stop the free phone. Sell phones in monthly payments, with a discount for adding home internet. A $500 customer can't cover a $750 cost to win, but a bundled one stays 40 months, worth about $1,000. The risk is fewer sign-ups, so test it in one shop.",
                ok: true,
            },
            {
                text: "Keep the free phone but raise the plan from $30 to $40 a month. That adds $10 a month, so 20 months covers far more of the phone. The risk is people leaving sooner, so add free texts and extra data to make the price rise feel fair to them.",
                reply: [["gus", "A higher price makes people leave sooner, and the $750 cost to win doesn't move."]],
            },
            {
                text: "Keep the free phone and push harder, with more ads and longer opening hours, since sign-ups are high and the network has room. The risk is the ad bill, so put up more balloons outside the shop instead, because balloons are cheap and cheerful.",
                reply: [["barnaby", "I do love balloons."], ["gus", "Every new customer loses $250. More of them loses more."]],
            },
        ],
        after: [["barnaby", "No more free phones. Bundles instead."], ["wren", "And it's sunny outside."], ["barnaby", "Don't jinx it."]],
    },
    partner: [["barnaby", "What if rivals keep giving phones away?"], ["wren", "Let them. Their customers leave after 20 months. Ours stay 40."]],
    hints: [
        "Barnaby's shop is busy, and losing money.",
        "What does winning a customer cost, and what do they bring in before leaving?",
        "Which customers stay twice as long?",
    ],
};

const callCenter: CaseData = {
    id: "telecom_call_center",
    brief: {
        company: "Chatterbox Telecom",
        text: "Your client is Chatterbox Telecom, a phone and internet company with 1M customers. Its call center costs $60M a year, and the finance chief wants that cut by 20% within a year. The head of the call center has asked where to cut.",
    },
    host: "fizz",
    title: "The Call Center",
    caseType: "Operations",
    prompt: [
        ["fizz", "Twenty percent. Easy. See that team? They only talk to people who want to quit. Close it. Lunch?"],
        ["wren", "Who are they?"],
        ["fizz", "The save team. They save people. From leaving. Hm."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find where to cut the call center's costs", ok: true },
                { text: "find how to win more new customers", reply: [["gus", "That's the shop's job. This is about the call center's cost."]] },
                { text: "decide whether to close the call center", reply: [["fizz", "Tempting."], ["gus", "The ask is a cut, not closing it."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "20% off the $60M cost, without losing customers", ok: true },
                { text: "the number of calls answered per hour", reply: [["gus", "Faster calls might help. The target is cost."]] },
                { text: "20% fewer people working in the call center", reply: [["gus", "The target is cost, not people. There may be better ways."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within a year", ok: true },
                { text: "by next month", reply: [["fizz", "Lunch is next month."], ["gus", "The finance chief said within a year."]] },
                { text: "over three years", reply: [["gus", "Within a year."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you need 20% off the call center's $60M cost within a year, without losing customers."],
        ["fizz", "And without missing lunch."],
    ],
    lanterns: [
        { q: "Why do people call?", useful: true, reply: [["fizz", "Mostly bills. Our bill has fourteen lines. Nobody knows what line nine is. Not even me."]] },
        { q: "What does the save team do?", useful: true, reply: [["fizz", "When someone calls to cancel, they offer a better deal. Half the callers stay."]] },
        { q: "Can customers fix things themselves?", useful: true, reply: [["fizz", "Our app can't show the bill. So everyone calls."]] },
        { q: "What music plays on hold?", useful: false, reply: [["fizz", "Panpipes."], ["gus", "Soothing. Not the cost."]] },
        { q: "How many chairs are in here?", useful: false, reply: [["gus", "Too small to matter."]] },
        { q: "Can we just stop answering?", useful: false, reply: [["fizz", "Ooh."], ["gus", "Customers would leave. That's the opposite of the goal."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Why do people call? (bills, broken internet, cancellations)", critical: true },
            { text: "Which calls could we prevent? (clearer bills, the app, fixing faults first)", critical: true },
            { text: "What does each team cost, and what does it earn? (the save team keeps customers)", critical: true },
            { text: "How cheaply can we answer what's left? (chat, the app, sending calls to the right team)", critical: true },
            { text: "How do we cut a fifth of the agents? (layoffs)", critical: false, coach: [["gus", "That's a fix, and maybe the wrong one. First find why people call."]] },
            { text: "Should we move to a fancier office? (rent)", critical: false, coach: [["fizz", "Fancier is not cheaper."], ["gus", "Rent is small next to the calls."]] },
            { text: "How do we sell more phones? (the shop)", critical: false, coach: [["gus", "That's revenue at the shop. This is the call center's cost."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Why do people call?", ok: true },
            { text: "What does each team cost, and earn?", partial: true, reply: [["gus", "Useful, but the biggest cost is calls. Find what drives them first."]] },
            { text: "How cheaply can we answer what's left?", reply: [["gus", "You don't know what's left yet. Start with why they call."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Most calls are avoidable bill questions, and the save team pays for itself", ok: true },
            { text: "The save team is the waste, since everyone it talks to wants to leave", reply: [["fizz", "That was my plan."], ["gus", "Half of them stay. That's not waste."]] },
            { text: "Agents are too slow, so making every call shorter is the big saving", reply: [["gus", "Shorter calls trim a little. Fewer calls cut a lot."]] },
        ],
    },
    data: {
        card: "6M calls a year, at about $10 each. 40% are questions about the bill. The save team takes 300K cancel calls a year and keeps half of those customers, who pay $40 a month.",
        options: [
            { text: "Bill calls cost $24M a year, and a clearer bill prevents many. The save team costs $3M and keeps far more.", ok: true },
            { text: "The save team takes 300K calls a year. Closing it cuts $3M at once, the easiest saving on the list.", reply: [["gus", "And loses 150K customers. At $40 a month, that's $72M a year walking out."]] },
            { text: "6M calls at $10 each is $60M. Cut 20% of calls by only answering the phones on weekdays.", reply: [["gus", "People would still have questions, just angrier ones. Remove the reason for the call."]] },
        ],
    },
    math: {
        q: "6M calls a year cost $10 each, and 40% are about the bill. If a clearer bill halves the bill calls, how much is saved a year?",
        options: [{ text: "$12M", ok: true }, { text: "$24M" }, { text: "$30M" }],
    },
    close: {
        options: [
            {
                text: "Cut the calls, not the save team. A clearer bill halves bill questions and saves $12M, the full 20%. The save team costs $3M a year but keeps 150K customers paying $40 a month, worth $72M a year. The risk is a new bill confusing people too, so test it in one region.",
                ok: true,
            },
            {
                text: "Close the save team and trim agents evenly. The save team costs $3M a year and only talks to people who want to leave anyway, and trimming 15% of agents covers the rest of the 20%. The risk is longer waits, so add a friendly hold message and a call-back button.",
                reply: [["gus", "Half of those callers stay. Closing the save team loses $72M a year to save $3M."]],
            },
            {
                text: "Move all calls to a cheaper call center abroad. Calls cost $10 each, and cheaper agents could halve that, saving up to $30M a year, well over the 20% target. The risk is worse service, so keep a small local team just for complaints and cancels.",
                reply: [["gus", "Cheaper calls about a confusing bill are still calls. And worse service means more people cancel."]],
            },
        ],
        after: [["fizz", "A clearer bill. Who knew line nine cost twelve million?"], ["wren", "What was line nine?"], ["fizz", "Still nobody knows. It's gone now."]],
    },
    partner: [["fizz", "What if the new bill makes people call more?"], ["wren", "That's why we test it in one region first, and count the calls."]],
    hints: [
        "Fizz wants to close the team that keeps customers.",
        "Don't cut anything until you know why people call.",
        "Which calls could be prevented, and what does the save team keep?",
    ],
};

export const world: WorldDef = {
    id: "telecom",
    placeDefs: {
        telecom: {
            id: "telecom",
            bg: "room_industry_telecom",
            title: "The Switchboard",
            wrenX: 240,
            gusX: 400,
            host: { speaker: "quill", key: "char_quill_closed", x: 1000 },
            formulas: true,
            props: [],
        },
        telecom_tower: {
            id: "telecom_tower",
            bg: "room_telecom_tower",
            title: "Tower Peak",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "helga", key: "char_helga_closed", x: 1040 },
            caseId: "telecom_tower",
            props: [],
            doneLines: [["helga", "Rented towers, full of grannies who no longer hang up by accident."]],
        },
        telecom_trench: {
            id: "telecom_trench",
            bg: "room_telecom_trench",
            title: "The Fiber Trench",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "duke", key: "char_duke_closed", x: 1040 },
            caseId: "telecom_trench",
            props: [],
            doneLines: [["duke", "My glowing worm is filling up nicely."]],
        },
        telecom_shop: {
            id: "telecom_shop",
            bg: "room_telecom_shop",
            title: "The Phone Shop",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1040 },
            caseId: "telecom_shop",
            props: [],
            doneLines: [["barnaby", "Bundles are flying off the shelves. It's still raining. I don't mind."]],
        },
        telecom_call_center: {
            id: "telecom_call_center",
            bg: "room_telecom_call_center",
            title: "The Call Center",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "fizz", key: "char_fizz_closed", x: 1040 },
            caseId: "telecom_call_center",
            props: [],
            doneLines: [["fizz", "Half the calls, all the customers. And I made lunch."]],
        },
    },
    cases: { telecom_tower: tower, telecom_trench: trench, telecom_shop: shop, telecom_call_center: callCenter },
    rooms: ["world_telecom_map", "telecom_tower", "telecom_trench", "telecom_shop", "telecom_call_center"],
    industry: "telecom",
    name: "Ringtone Ridge",
    tagline: "Build it once, fill it up, keep them on the line",
    map: "room_world_telecom_map",
    hq: "telecom",
    places: ["telecom_tower", "telecom_trench", "telecom_shop", "telecom_call_center"],
    areas: {
        telecom: {
            what: "Quill's Switchboard, where every call starts",
            label: [260, 140],
            outline: [[60, 300], [160, 215], [300, 250], [360, 420], [470, 450], [470, 640], [300, 665], [60, 620]],
        },
        telecom_tower: {
            what: "Tower Peak: the network, built once at huge cost",
            label: [880, 130],
            outline: [[550, 0], [625, 0], [640, 200], [740, 440], [700, 490], [440, 490], [540, 260]],
        },
        telecom_trench: {
            what: "the Fiber Trench: cables that last thirty years",
            label: [640, 780],
            outline: [[860, 390], [960, 380], [1000, 520], [1090, 700], [1240, 840], [1180, 910], [1000, 925], [820, 900], [840, 700], [870, 560]],
        },
        telecom_shop: {
            what: "the Phone Shop: where the network gets filled",
            label: [1265, 300],
            outline: [[1195, 365], [1290, 355], [1310, 470], [1335, 490], [1335, 560], [1195, 560]],
        },
        telecom_call_center: {
            what: "the Call Center: where customers stay or leave",
            label: [1600, 860],
            outline: [[1470, 420], [1560, 375], [1740, 395], [1750, 480], [1810, 620], [1820, 720], [1700, 790], [1500, 790], [1390, 720], [1400, 620], [1460, 500]],
        },
    },
    intro: [
        ["quill", "Wren! Gus! Welcome to Ringtone Ridge! I run the Switchboard. I connect every call. Sometimes to the right person!"],
        ["quill", "Okafor's fund decides tonight whether to back the Ridge. And every stop on the line is stuck."],
        ["gus", "Then show us the line. What's out there?"],
        ["quill", "Follow the glowing cable! Tower Peak, the Fiber Trench, the Phone Shop, the Call Center."],
        ["quill", "Here's the funny thing about phone companies. The network costs a fortune to build. Then each extra customer costs almost nothing!"],
        ["gus", "So once it's built, the whole game is filling it, and stopping people from leaving."],
        ["quill", "Build it, fill it, keep it! Click the stops on the map, in order down the line."],
    ],
    lessons: {
        telecom_tower: [
            ["helga", "Welcome to Tower Peak! Every phone network starts with towers, and each one costs millions."],
            ["helga", "The trick: a tower costs the same whether ten people use it or ten thousand."],
            ["gus", "So the first customers pay for the tower, and every one after that is nearly free?"],
            ["helga", "Exactly. What each customer pays a month is called ARPU. Average revenue per user. Say it like a sneeze."],
        ],
        telecom_trench: [
            ["duke", "A trench! Inside: fiber. Glass threads that carry the internet as light."],
            ["duke", "Most of the cost is the digging, not the glass. Once it's dug, the cable lasts thirty years."],
            ["gus", "So one cable past each door is plenty. A second one just splits the customers."],
            ["duke", "And then each sits there, half-empty, glowing at nobody."],
        ],
        telecom_shop: [
            ["barnaby", "The Phone Shop! This is where the network gets filled, one customer at a time."],
            ["barnaby", "Ads, staff, a free phone... it all adds up. That's the cost to win a customer."],
            ["gus", "And it's only worth it if they stay long enough to pay it back."],
            ["barnaby", "People who buy two things from us, phone and internet, stay longest. That's a bundle. I call it a hug."],
        ],
        telecom_call_center: [
            ["fizz", "Last stop. People call here about bills, broken internet, or to cancel."],
            ["fizz", "Every month, some customers leave. That's called churn."],
            ["gus", "And each one who leaves has to be won again at the shop, at full price."],
            ["fizz", "So keeping a customer is cheaper than winning a new one. Corporate still wants a cut, though."],
        ],
    },
    ready: [
        ["quill", "Every stop is unstuck! Okafor's here. I put the call straight through. To the lobby."],
        ["gus", "Click Quill when you're ready to pitch the whole Ridge."],
    ],
    finale: {
        title: "The Big Call",
        intro: [
            ["narrator", "Quill plugs in one last cable. Every light on the Switchboard glows."],
            ["okafor", "Four stops on the line. One sentence each. Then I decide."],
        ],
        steps: [
            {
                caseId: "telecom_tower",
                ask: [["okafor", "Tower Peak. Should Peakline enter Pebble Valley?"]],
                options: [
                    { text: "Yes, on rented towers: half the cost, so 25K customers pay for it.", ok: true },
                    { text: "Yes, build all 60 towers now and win the valley on price.", reply: [["okafor", "With a newcomer's 15%?"], ["gus", "Building alone needs a quarter of the valley."]] },
                    { text: "No. It takes a quarter of the valley to pay for the towers.", reply: [["okafor", "Only if you build them."], ["gus", "Renting halves the bill."]] },
                ],
            },
            {
                caseId: "telecom_trench",
                ask: [["okafor", "The Fiber Trench. Dig or buy?"]],
                options: [
                    { text: "Buy Glowline's empty fiber and fill it with Burrow's customers.", ok: true },
                    { text: "Dig our own. It's $20M cheaper than buying.", reply: [["okafor", "And two years of losses?"], ["gus", "Plus a price war over the same homes."]] },
                    { text: "Wait for Glowline to struggle, then buy it cheap.", reply: [["okafor", "While your customers walk over to it?"]] },
                ],
            },
            {
                caseId: "telecom_shop",
                ask: [["okafor", "The Phone Shop. How does Bramble make money on new customers?"]],
                options: [
                    { text: "Swap the free phone for bundles, which keep customers twice as long.", ok: true },
                    { text: "Raise the plan price until it pays for the free phone.", reply: [["okafor", "And they leave sooner."], ["gus", "The cost to win them doesn't move."]] },
                    { text: "More ads, more sign-ups. The network has plenty of room.", reply: [["okafor", "More customers, each one losing money?"]] },
                ],
            },
            {
                caseId: "telecom_call_center",
                ask: [["okafor", "The Call Center. Where does the 20% come from?"]],
                options: [
                    { text: "A clearer bill halves the bill calls, and the save team stays.", ok: true },
                    { text: "Close the save team. Its callers want to leave anyway.", reply: [["okafor", "Half of them stay."], ["gus", "That's $72M a year lost to save $3M."]] },
                    { text: "Move every call abroad, where agents are cheaper.", reply: [["okafor", "Cheaper confusion is still confusion."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole Ridge together?",
            options: [
                { text: "Build the network once, then fill it and keep people on it, because each extra customer costs almost nothing.", ok: true },
                { text: "Whoever builds the biggest network wins, so keep building more towers and trenches than every rival.", reply: [["okafor", "Empty towers earn nothing."], ["quill", "Ask Glowline!"]] },
                { text: "Win customers at any price, because on a network that's already built every sign-up is pure profit.", reply: [["okafor", "Not if winning them costs more than they pay."], ["gus", "Ask Barnaby's free phones."]] },
            ],
        },
        outro: [
            ["okafor", "Rent the towers, buy the trench, bundle the shop, fix the bill. I'm in."],
            ["narrator", "Down the valley, the glowing cable lights up, stop by stop, all the way to the giant phone."],
            ["quill", "Ringtone Ridge is connected! Call any time. I'll put you through. Probably."],
        ],
    },
};
