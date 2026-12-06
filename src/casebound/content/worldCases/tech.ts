import type { CaseData } from "../../types";

/**
 * Circuit Cove (the Technology world): one case per floor of The Stack, bottom to top. Chips (pricing), cloud
 * (market entry), then the Greenhouse's software case (content/cases.ts), then apps (profitability). Original cases,
 * written for the game; each one teaches how its layer of the tech industry makes money.
 */

export const chipLab: CaseData = {
    id: "chip_lab",
    brief: {
        company: "Tinyvolt",
        text: "Your client is Tinyvolt, a startup that designs tiny, low-power chips for smartwatches. A big watch maker, Tock, wants 2M chips a year for its next watch, and price talks start next month. The founder has asked what price per chip Tinyvolt should ask.",
    },
    host: "moss",
    title: "The Chip Lab",
    caseType: "Pricing",
    prompt: [
        ["moss", "Tock wants two million of my chips! Two million! I'm going to ask for one dollar each so they definitely say yes."],
        ["wren", "What does a chip cost you to make?"],
        ["moss", "That's... a great question for a clipboard I don't have yet."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "set the price per chip to ask Tock for its 2M-chip order", ok: true },
                { text: "set a list price for every customer who might buy the chip someday", reply: [["gus", "One buyer, one deal, one price to set. Stay on Tock."]] },
                { text: "decide whether Tinyvolt should build its own smartwatch instead", reply: [["moss", "I can't even make the chips myself!"], ["gus", "Different question. She asked for a price."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit on the Tock deal, without losing the deal", ok: true },
                { text: "the number of chips sold, as many as possible", reply: [["gus", "Volume at one dollar a chip is how startups go broke."]] },
                { text: "Tinyvolt's share of the whole smartwatch chip market", reply: [["gus", "Share is nice. The founder needs a price that makes money."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "before price talks start next month", ok: true },
                { text: "by the end of next year", reply: [["moss", "Talks start next month!"], ["gus", "Listen for the deadline."]] },
                { text: "over the life of the watch, five years or so", reply: [["gus", "The deal runs that long. The price is needed next month."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you need the price per chip to ask Tock for 2M chips a year, one that makes a profit and still wins the deal, ready before talks start next month."],
        ["moss", "And not one dollar. I'm getting that now."],
    ],
    lanterns: [
        { q: "Who actually makes the chips?", useful: true, reply: [["moss", "A foundry across the bay. We design, they print. They charge $3,000 a wafer, whether the chips on it work or not."]] },
        { q: "What does Tock use today?", useful: true, reply: [["moss", "A rival chip for $30. It drains the watch in one day. Ours lasts two."]] },
        { q: "What's two-day battery worth to Tock?", useful: true, reply: [["moss", "Their marketing chief thinks it lets them charge $40 more per watch."]] },
        { q: "How do microchips work?", useful: false, reply: [["gus", "Tiny switches. Lovely. Doesn't set a price."]] },
        { q: "What's Tock's stock price?", useful: false, reply: [["gus", "That doesn't tell you what they'd pay for a chip."]] },
        { q: "Is one dollar too low?", useful: false, reply: [["moss", "Is it?!"], ["gus", "Ask what you need to find out, not for a yes."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What does a working chip cost us? (wafer cost, chips per wafer, yield: the floor)", critical: true },
            { text: "What is the chip worth to Tock? (battery life, extra watch price: the ceiling)", critical: true },
            { text: "What are Tock's other options? (the rival chip, switching cost)", critical: true },
            { text: "What else can the deal include? (volume, years, exclusivity, 'powered by' logo)", critical: true },
            { text: "How do we cut the foundry's price? (negotiate, switch foundry)", critical: false, coach: [["gus", "Cost matters, but the question is our price. That fits in the floor bucket."]] },
            { text: "Should we sell the chip to phone makers too? (new markets)", critical: false, coach: [["gus", "A growth question. Today it's one deal with Tock."]] },
            { text: "How do microchips get made? (silicon, lithography)", critical: false, coach: [["moss", "With lasers!"], ["gus", "Only the cost matters here, not the chemistry."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What does a working chip cost us?", ok: true },
            { text: "What is the chip worth to Tock?", partial: true, reply: [["gus", "That's the ceiling. Find the floor first so you know where the room is."]] },
            { text: "What else can the deal include?", reply: [["gus", "Terms come last, once you know the price range."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The chip is worth far more to Tock than it costs, so price near its value", ok: true },
            { text: "Price just under the rival's $30 to make sure Tock switches", reply: [["gus", "That leaves the battery life on the table. Tock would pay for it."]] },
            { text: "Price at cost plus a fair margin, since we're the small company", reply: [["gus", "Cost sets the floor. It shouldn't set the price when we're better."]] },
        ],
    },
    data: {
        card: "One $3,000 wafer holds 200 chips, but only 75% work. Tock pays $30 for the rival chip and expects to charge $40 more per watch for two-day battery.",
        options: [
            { text: "A working chip costs about $20, and it's worth up to about $70 to Tock. There's a lot of room.", ok: true },
            { text: "A chip costs $15, so even $30 is double our cost. Match the rival and take the easy win.", reply: [["gus", "Only 75% of chips work. And matching the rival gives away the battery value."]] },
            { text: "Tock can charge $40 more per watch, so the chip should cost $40. That's what it's worth.", reply: [["gus", "Tock was already paying $30 for a chip. The $40 is on top of that."]] },
        ],
    },
    math: {
        q: "A $3,000 wafer holds 200 chips and 75% of them work. What does one working chip cost?",
        options: [{ text: "$15" }, { text: "$20", ok: true }, { text: "$25" }],
    },
    close: {
        options: [
            {
                text: "Ask about $50 per chip. It costs $20 and is worth up to $70 to Tock, so $50 splits the battery value and still beats switching. Offer a lower price for a 3-year deal and a 'powered by Tinyvolt' logo. The risk is the rival catching up on battery, so lock in years now.",
                ok: true,
            },
            {
                text: "Ask $29 per chip. It's just under the rival's $30, so Tock switches for sure, and at $20 cost we still earn $9 a chip on 2M chips. The risk is a thin margin, so ask Tock for a bigger order next year to make it up.",
                reply: [["gus", "Safe, but it gives away most of what the battery is worth. Tock would happily pay more."]],
            },
            {
                text: "Ask $70 per chip, the full value to Tock, because our battery life is unique and Tock can charge $40 more per watch. The risk is Tock saying no, so offer a free sample batch so they fall in love with it first.",
                reply: [["gus", "At $70, Tock gains nothing by switching. Leave them part of the value or they walk."]],
            },
        ],
        after: [["moss", "Fifty dollars. Not one dollar."], ["wren", "Fifty times two million."], ["moss", "I need to sit on my clipboard."]],
    },
    partner: [["moss", "What if Tock says $40?"], ["wren", "Still double our cost. Trade down only for more years or more volume."]],
    hints: ["Moss is about to price by gut.", "Find the floor (cost) and the ceiling (value). The price lives in between.", "How many chips on a wafer actually work?"],
};

export const serverFarm: CaseData = {
    id: "server_farm",
    brief: {
        company: "Plumcloud",
        text: "Your client is Plumcloud, a cloud company that rents servers to small businesses. It is thinking about entering AI computing: renting powerful AI servers to AI startups. Entry would cost $200M, and the board wants the money back within 4 years. The CEO has asked whether Plumcloud should enter, and how.",
    },
    host: "plum",
    title: "The Server Farm",
    caseType: "Market entry",
    prompt: [
        ["plum", "Everybody wants AI servers! The big clouds are sold out! We have a building! Can we just... plug some in?"],
        ["wren", "What would it cost?"],
        ["plum", "About $200M. Which is a lot of plugs."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to enter AI computing, and how", ok: true },
                { text: "find how to win more small-business customers for the servers we rent today", reply: [["gus", "That's the business they have. The question is the new one."]] },
                { text: "pick which AI startups to invest in", reply: [["plum", "We rent them servers, we don't buy them!"], ["gus", "Renting, not investing."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "earn back the $200M within 4 years", ok: true },
                { text: "be the biggest AI cloud in the market", reply: [["gus", "The board set a payback target, not a size target."]] },
                { text: "revenue from AI servers in the first year", reply: [["gus", "Revenue doesn't say if you get $200M back."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "the money must come back within 4 years", ok: true },
                { text: "entry must cost less than $50M", reply: [["gus", "Plum said $200M. Don't shrink the budget."]] },
                { text: "no new customers, only today's small businesses", reply: [["gus", "The whole point is new customers: AI startups."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether to enter AI computing and how, and the $200M has to come back within 4 years."],
        ["plum", "Yes! Also, can I keep the plugs?"],
    ],
    lanterns: [
        { q: "Why are the big clouds sold out?", useful: true, reply: [["plum", "AI servers need tons of power. New data centers can't get it fast. Startups wait months."]] },
        { q: "What do we have that others don't?", useful: true, reply: [["plum", "Spare power and cooling in our buildings. We built them big and never filled them."]] },
        { q: "Do any startups want to sign now?", useful: true, reply: [["plum", "Three asked last week if they could rent servers for two years."]] },
        { q: "How does AI work?", useful: false, reply: [["gus", "Fascinating, and nothing to do with the payback."]] },
        { q: "How big is the whole cloud market?", useful: false, reply: [["gus", "Huge. The question is whether this slice pays back for Plumcloud."]] },
        { q: "Which AI startup will win?", useful: false, reply: [["gus", "We rent servers to all of them. We don't need to pick."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Is the market attractive? (demand, growth, prices, how long the shortage lasts)", critical: true },
            { text: "Can Plumcloud win? (spare power and cooling, customers, the big clouds)", critical: true },
            { text: "Does it pay back in 4 years? (server cost, rent, how busy the servers stay)", critical: true },
            { text: "How should we enter? (build, partner, start small, sign customers first)", critical: true },
            { text: "Should we start an AI app of our own? (chatbots, assistants)", critical: false, coach: [["gus", "That's a different business. We'd be the customer, not the landlord."]] },
            { text: "How do we cut today's server prices? (discounts)", critical: false, coach: [["gus", "That's the old business. Stay on the new market."]] },
            { text: "What is AI used for? (use cases, history)", critical: false, coach: [["gus", "Interesting context, but it fits inside 'is the market attractive.'"]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Is the market attractive?", ok: true },
            { text: "Does it pay back in 4 years?", partial: true, reply: [["gus", "That's the test, but you need prices and demand from the market first."]] },
            { text: "How should we enter?", reply: [["gus", "Decide whether before deciding how."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Enter: the spare power is a real edge, if we keep the servers busy", ok: true },
            { text: "Don't enter: the big clouds will always win on price", reply: [["gus", "They're sold out. Right now the bottleneck is power, and Plum has it."]] },
            { text: "Enter big: spend all $200M at once before the shortage ends", reply: [["gus", "A bet on speed with no customers signed. Test the payback first."]] },
        ],
    },
    data: {
        card: "A $1M AI server rents for $40K a month when busy. The big clouds keep theirs 90% busy. A newcomer is about 60% busy in year one, unless customers sign up in advance.",
        options: [
            { text: "Payback depends on how busy the servers are. Signing customers in advance is what makes it work.", ok: true },
            { text: "At $40K a month, a $1M server pays back in about two years. It's an easy yes.", reply: [["gus", "Only when it's busy all the time. A newcomer starts at 60%."]] },
            { text: "The big clouds are 90% busy and we'd be 60%, so we can't compete. Stay out.", reply: [["gus", "That gap is what pre-signed customers close. It's a plan, not a no."]] },
        ],
    },
    math: {
        q: "A $1M server rents for $40K a month and is busy 60% of the time. About how long until it pays for itself? (Ignore running costs.)",
        options: [{ text: "About 2 years" }, { text: "About 3.5 years", ok: true }, { text: "About 6 years" }],
    },
    close: {
        options: [
            {
                text: "Enter, but in steps. Spend $50M first and only after startups sign two-year contracts, so servers start busy and pay back in about 3.5 years, inside the 4-year target. Our spare power is the edge. The risk is prices falling as supply catches up, so lock in contracts now.",
                ok: true,
            },
            {
                text: "Enter big. Spend the full $200M this year while the big clouds are sold out, since demand is huge and each server pays back in about two years. The risk is the shortage ending, so move fast and fill servers with discounts later.",
                reply: [["gus", "Two years assumes 100% busy. With no customers signed, you'd start at 60%."]],
            },
            {
                text: "Stay out. The big clouds keep servers 90% busy and we'd only reach 60%, so we'd lose on cost. The risk is missing the AI wave, so partner with a big cloud and resell its servers to our customers instead.",
                reply: [["gus", "Plum's spare power is exactly what's scarce. That's a reason to enter."]],
            },
        ],
        after: [["plum", "Fifty million first. Customers first. Plugs later."], ["gus", "That's the most sensible plug plan I've heard."]],
    },
    partner: [["plum", "What if the startups don't sign?"], ["wren", "Then we don't buy the servers. That's why we sign first."]],
    hints: ["Plum wants to plug in first and ask later.", "Is the market good, can we win it, and does it pay back in time?", "A server only earns money when someone's renting it."],
};

export const streamStudio: CaseData = {
    id: "stream_studio",
    brief: {
        company: "ReelBox",
        text: "Your client is ReelBox, a streaming app with 10M subscribers paying $10 a month. Its profit fell from $200M to $50M over the past two years. The founder wants profit back to $200M within 2 years, and has asked why it fell and how to fix it.",
    },
    host: "reel",
    title: "The Stream Studio",
    caseType: "Profitability",
    prompt: [
        ["reel", "We made forty new shows! Everybody watched one! Then everybody left! Where did my money go?"],
        ["wren", "Forty shows?"],
        ["reel", "Forty-one. One was about a sad lighthouse. Nobody watched it. Not even the lighthouse."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find why profit fell and how to fix it", ok: true },
                { text: "find how to double subscribers", reply: [["gus", "More subscribers might help. The question is why profit fell."]] },
                { text: "decide which new shows to make next", reply: [["reel", "Ooh, more shows!"], ["gus", "That might be the problem. Diagnose first."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit, back to $200M", ok: true },
                { text: "subscribers, back above 10M", reply: [["gus", "Subscribers haven't fallen. Profit has."]] },
                { text: "hours watched per subscriber", reply: [["gus", "Nice to grow, but the founder asked about profit."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within 2 years", ok: true },
                { text: "by next quarter", reply: [["gus", "He said within 2 years. Don't rush the fix."]] },
                { text: "within 5 years", reply: [["gus", "He said within 2."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So profit fell from $200M to $50M, and you want to know why, and how to get it back to $200M within 2 years."],
        ["reel", "And whether the lighthouse show deserves a sequel."],
        ["wren", "No."],
    ],
    lanterns: [
        { q: "Did revenue or costs change?", useful: true, reply: [["reel", "Revenue is flat. Same people, same price. Costs went way up."]] },
        { q: "Which costs grew most?", useful: true, reply: [["reel", "New shows. We doubled down to keep up with the other apps."]] },
        { q: "Do people stay subscribed?", useful: true, reply: [["reel", "More of them cancel now. They join for one show, watch it all weekend, then leave."]] },
        { q: "What's your favorite show?", useful: false, reply: [["reel", "The lighthouse one."], ["gus", "That's a feeling, not data."]] },
        { q: "How do the other streaming apps price?", useful: false, reply: [["gus", "Revenue is flat. The problem is on the cost side first."]] },
        { q: "How does video streaming work?", useful: false, reply: [["gus", "Very cleverly, and it's not why profit fell."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Is it revenue or costs? (subscribers, price, ads vs show spending, servers)", critical: true },
            { text: "Which shows earn their cost? (viewing per dollar, hits vs the long tail)", critical: true },
            { text: "Why are people leaving? (churn, one-show signups, annual plans, bundles)", critical: true },
            { text: "Is it the market or just us? (are rival apps' profits down too?)", critical: true },
            { text: "Should ReelBox make movies for theaters? (box office)", critical: false, coach: [["gus", "A new business. We're fixing the old one first."]] },
            { text: "How do we get more people to download the app? (app store ads)", critical: false, coach: [["gus", "Subscribers aren't the problem. Costs are."]] },
            { text: "Which cameras should the studio buy? (equipment)", critical: false, coach: [["reel", "The shiny ones!"], ["gus", "Too small to matter. Focus on the big costs."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Is it revenue or costs?", ok: true },
            { text: "Why are people leaving?", partial: true, reply: [["gus", "Important, but first find which side of the equation moved."]] },
            { text: "Which shows earn their cost?", reply: [["gus", "You don't know it's show costs yet. Split revenue and costs first."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Show spending grew faster than revenue, and people leave after one hit", ok: true },
            { text: "The price is too low, so raise it to fix profit", reply: [["gus", "More people would cancel. The costs moved, not the price."]] },
            { text: "Fewer people are subscribing, so profit fell", reply: [["gus", "Reel said revenue is flat. Same people, same price."]] },
        ],
    },
    data: {
        card: "Show spending rose from $500M to $650M a year. 10% of shows get 60% of all viewing. Monthly cancellations doubled, from 3% to 6% of subscribers.",
        options: [
            { text: "Most of the new spending buys shows few people watch. Spend on fewer, bigger hits, and give people a reason to stay.", ok: true },
            { text: "Viewing is spread too thin, so make even more shows to give everyone something to watch.", reply: [["gus", "That's how spending grew in the first place. More shows, same viewing."]] },
            { text: "Cancellations doubled, so the shows must be bad. Cut all new shows until people come back.", reply: [["gus", "The hits are working. Cut the long tail, not everything."]] },
        ],
    },
    math: {
        q: "10M subscribers pay $10 a month. What's ReelBox's revenue in a year?",
        options: [{ text: "$120M" }, { text: "$1.2B", ok: true }, { text: "$12B" }],
    },
    close: {
        options: [
            {
                text: "Profit fell because show spending rose $150M while revenue stayed flat. Cut the long tail of shows few people watch and keep the hits, which brings back most of it. Add discounted yearly plans so people stay after one hit. The risk is losing a future hit, so test cuts on the weakest shows first.",
                ok: true,
            },
            {
                text: "Profit fell because subscribers pay too little. Raise the price from $10 to $13 a month, which adds about $360M a year on 10M subscribers. The risk is more cancellations, so add a cheaper plan with ads for people who want to pay less.",
                reply: [["gus", "Revenue didn't fall; costs rose. And with cancellations already doubling, a price rise pushes more people out."]],
            },
            {
                text: "Profit fell because rival apps took viewers. Spend more on shows than the rivals for two years, then cut back once ReelBox has the most viewers. The risk is the cost, so pay for it with a small price increase and ads.",
                reply: [["gus", "Spending more is what caused this. Viewers didn't leave for rivals; they left after one show."]],
            },
        ],
        after: [["reel", "Fewer shows. Bigger hits. Yearly plans."], ["reel", "Can the lighthouse be a hit?"], ["wren", "Ask the 60%."]],
    },
    partner: [["reel", "What if we cut a show that would've become a hit?"], ["wren", "That's why we start with the shows with the least viewing, and watch the numbers."]],
    hints: ["Reel made forty shows and everybody left.", "Revenue or costs? Only one of them moved.", "Which shows earn their cost, and why do people cancel?"],
};
