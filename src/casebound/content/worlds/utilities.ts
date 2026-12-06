import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Kilowatt Creek, the Utilities world. Its quirk: a utility is a regulated monopoly. There is one set of wires and
 * one set of pipes per town, so nobody competes on price: a regulator (Commissioner Helga) sets it, and the utility
 * earns an allowed return on what it has built (its rate base). It profits by building wisely and keeping the lights
 * on, not by winning customers. The map follows the line downhill through a little valley town, from the powerhouse
 * to the homes: power and water flow down, money flows back up at the price the Hearing Room sets. One case per stop:
 * the Substation (operations: peak demand), the Water Tower (investment: the rate base), the Hearing Room (pricing:
 * a rate case), Solar Street (strategy: customers making their own power). Cases are original, written for the game.
 */

const substation: CaseData = {
    id: "util_substation",
    brief: {
        company: "Creek Light & Power",
        text: "Your client is Creek Light & Power, the only power company in the town of Kilowatt Creek. On the hottest summer afternoons, everyone's air conditioning overloads the Maple Street substation, and next summer it could fail. Upgrading it would cost $30M. The operations chief wants a plan, and customers will pay for whatever gets built.",
    },
    host: "okafor",
    title: "The Substation",
    caseType: "Operations",
    prompt: [
        ["okafor", "The Maple Street substation is sweating! Every hot afternoon it hums like a kettle about to boil over."],
        ["wren", "Every afternoon?"],
        ["okafor", "Well, about 40 hours a year. But those 40 hours are terrifying. I want the $30M upgrade by next summer."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "keep the lights on at the peak, at the lowest cost", ok: true },
                { text: "find how to sell more power on hot afternoons", reply: [["gus", "Selling more at the peak is the problem, not the goal."]] },
                { text: "decide whether to build a bigger power plant for town", reply: [["gus", "The plant makes plenty. The squeeze is at the substation."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "cost to customers, with no blackouts", ok: true },
                { text: "the size of the upgrade, as big as we can get", reply: [["gus", "Bigger isn't the goal. Customers pay for every bolt."]] },
                { text: "the return Creek earns on what it builds", reply: [["gus", "The regulator only lets you earn on wise spending. Start from what customers pay."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "before next summer", ok: true },
                { text: "over the next 30 years", reply: [["gus", "The substation might fail next summer. That's the deadline."]] },
                { text: "by this afternoon", reply: [["okafor", "It's winter! It's fine today."], ["gus", "Listen for the deadline."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you need the cheapest way to keep Maple Street's lights on through the hottest afternoons, with no blackouts, ready before next summer."],
        ["okafor", "And my kettle stops sweating."],
    ],
    lanterns: [
        { q: "How far over its limit does it get?", useful: true, reply: [["okafor", "At the peak, the street needs 110 megawatts. The substation is built for 100. The rest of the year it's half that."]] },
        { q: "What causes the peak?", useful: true, reply: [["okafor", "Air conditioners. Everyone gets home at five on a hot day and cranks them up at once."]] },
        { q: "Would the regulator approve the $30M?", useful: true, reply: [["okafor", "Only if it's the wise choice. Commissioner Helga always asks what cheaper fixes we tried."]] },
        { q: "How does a transformer work?", useful: false, reply: [["gus", "Magnets and coils. Lovely. Doesn't make the fix cheaper."]] },
        { q: "Could we sell power to the next town?", useful: false, reply: [["gus", "That's a growth idea. We're fixing a squeeze."]] },
        { q: "Is $30M a lot?", useful: false, reply: [["gus", "Compared with what? That's what the case will tell us."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "How big and how long is the peak? (megawatts over the limit, hours a year)", critical: true },
            { text: "What are all the ways to cover it? (upgrade, pay homes to cut use, a battery)", critical: true },
            { text: "What does each option cost customers? (up front, each year, per megawatt)", critical: true },
            { text: "Will it keep the lights on, and will the regulator approve? (reliability, prudence)", critical: true },
            { text: "How do we sell more power at the peak? (promotions)", critical: false, coach: [["gus", "The peak is the problem. Selling more makes it worse."]] },
            { text: "Should we build a new power plant? (plant size, fuel)", critical: false, coach: [["gus", "The plant makes enough. The bottleneck is the substation."]] },
            { text: "How do we earn the most on what we build? (bigger projects)", critical: false, coach: [["gus", "Building more just to earn more is exactly what the regulator is there to stop."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "How big and how long is the peak?", ok: true },
            { text: "What are all the ways to cover it?", partial: true, reply: [["gus", "Good, but size the problem first, so you know how much to cover."]] },
            { text: "What does each option cost customers?", reply: [["gus", "You need the options before you can price them."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The peak is short, so a cheaper fix than the upgrade can cover it", ok: true },
            { text: "Build the $30M upgrade now, because reliability always beats cost", reply: [["gus", "Reliability matters, but customers pay. Does a 40-hour problem need $30M?"]] },
            { text: "Ask everyone in town to use less power, all year round", reply: [["gus", "The problem is 40 hours a year, not the whole year."]] },
        ],
    },
    data: {
        card: "At the peak, Maple Street needs 110 MW but the substation carries 100 MW, for about 40 hours a year. A smart thermostat program pays homes $100 a year to pre-cool and dial back at the peak. Every 1,000 homes cut 2 MW.",
        options: [
            { text: "The gap is 10 MW for 40 hours. Thermostats in 5,000 homes cover it for far less than $30M.", ok: true },
            { text: "The substation is only 10% over its limit, which is small. It can ride out one more summer.", reply: [["gus", "10% over on the hottest day is how substations melt. Cover the gap."]] },
            { text: "Thermostats only cut 2 MW, far short of the 10 MW gap. The upgrade is the only real fix.", reply: [["gus", "That's 2 MW per 1,000 homes. 5,000 homes cut 10."]] },
        ],
    },
    math: {
        q: "A thermostat program pays 5,000 homes $100 a year each. What does it cost a year?",
        options: [{ text: "$50K" }, { text: "$500K", ok: true }, { text: "$5M" }],
    },
    close: {
        options: [
            {
                text: "Skip the $30M upgrade for now. Pay 5,000 homes $100 a year to pre-cool and dial back, which covers the 10 MW gap for $500K a year. Show the regulator the savings. The risk is homes opting out at the peak, so add a small battery as backup.",
                ok: true,
            },
            {
                text: "Build the $30M upgrade before next summer. The street needs 110 MW on a 100 MW substation, and blackouts are never okay. The regulator will approve it, since it adds to the rate base and Creek earns a return on it for years.",
                reply: [["gus", "Earning on it isn't a reason the regulator accepts. A much cheaper fix covers 40 hours."]],
            },
            {
                text: "Ask everyone in town to use less power all summer, with ads and a 'Cool It' pledge, cutting use by 10%. It costs almost nothing and covers the gap. The risk is people forgetting, so send reminder texts and fridge magnets on hot days.",
                reply: [["gus", "A pledge can't promise 10 MW at five o'clock on the hottest day. Paid thermostats can."]],
            },
        ],
        after: [["okafor", "Five thousand thermostats. Zero boiling kettles."], ["gus", "And a regulator who can say yes."]],
    },
    partner: [["okafor", "What if the town keeps growing?"], ["wren", "Then we upgrade later, when the peak is big enough to need it."]],
    hints: ["Okafor wants $30M for 40 hours a year.", "How big is the peak, and how long does it last?", "Cover the gap at the lowest cost to customers."],
};

const waterTower: CaseData = {
    id: "util_water_tower",
    brief: {
        company: "Clearbrook Water",
        text: "Your client is Clearbrook Water, the only water company in Kilowatt Creek. The town is growing and will run short of water in 5 years. The CEO plans a $150M new reservoir, but a third of the clean water leaks out of old pipes before it reaches a tap. The CEO wants your advice, and the regulator must approve it.",
    },
    host: "barnaby",
    title: "The Water Tower",
    caseType: "Investment",
    prompt: [
        ["barnaby", "A reservoir! A beautiful lake of our very own! With ducks!"],
        ["wren", "And the leaky pipes?"],
        ["barnaby", "Oh, they've always dripped. I just put out more buckets."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to build the reservoir or fix the leaks", ok: true },
                { text: "find how to get customers to use a lot less water at home", reply: [["gus", "That could help, but the choice on the table is what to build."]] },
                { text: "find how to raise money for the $150M reservoir", reply: [["barnaby", "A bake sale?"], ["gus", "That assumes the reservoir wins. First decide what to build."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "enough water, at the lowest cost to customers", ok: true },
                { text: "the biggest project, since we earn on what we build", reply: [["gus", "The regulator only lets you earn on wise building. Bigger isn't wiser."]] },
                { text: "the size of the new reservoir, in gallons", reply: [["gus", "Gallons stored don't help if a third leaks out on the way."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "before the town runs short in 5 years", ok: true },
                { text: "by the start of this coming summer", reply: [["gus", "The shortage is years away. There's time to plan properly."]] },
                { text: "over the next 50 years, as long as pipes last", reply: [["gus", "Pipes do last that long, but the town runs short much sooner."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So the town runs short of water in 5 years, and you need to choose between a $150M reservoir and fixing leaks, at the lowest cost, in a way the regulator approves."],
        ["barnaby", "And the ducks?"],
        ["gus", "Pending."],
    ],
    lanterns: [
        { q: "How much water do you clean, and how much leaks?", useful: true, reply: [["barnaby", "We clean 30M gallons a day. About 10M leak out before anyone drinks them."]] },
        { q: "How much more will the town need?", useful: true, reply: [["barnaby", "About 4M more gallons a day in 5 years. New houses everywhere!"]] },
        { q: "What does the regulator look for?", useful: true, reply: [["barnaby", "Commissioner Helga says: solve the problem at the lowest cost to customers. Then we earn our 8% on it."]] },
        { q: "What kind of ducks?", useful: false, reply: [["barnaby", "Mallards!"], ["gus", "Not a factor."]] },
        { q: "How do you clean water?", useful: false, reply: [["gus", "Filters and science. Not the question."]] },
        { q: "Should we bottle our water and sell it?", useful: false, reply: [["gus", "A new business. We're choosing what to build."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "How short will we be? (water needed in 5 years vs water reaching taps)", critical: true },
            { text: "What does each fix deliver? (new gallons from a reservoir vs gallons saved from leaks)", critical: true },
            { text: "What does each cost customers? (build cost, running costs, the return we earn)", critical: true },
            { text: "Will the regulator approve it? (lowest cost, reliability, the town's support)", critical: true },
            { text: "How do we sell more water? (new customers, swimming pools)", critical: false, coach: [["gus", "We're running short. Selling more makes it worse."]] },
            { text: "Where do the happiest ducks live? (ponds, lakes)", critical: false, coach: [["barnaby", "Ponds!"], ["gus", "Charming. Not a bucket."]] },
            { text: "How do we raise prices to pay for it? (rate increases)", critical: false, coach: [["gus", "Pick the project first. And the regulator sets the price."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "How short will we be?", ok: true },
            { text: "What does each fix deliver?", partial: true, reply: [["gus", "Size the gap first, so you know what 'enough' means."]] },
            { text: "Will the regulator approve it?", reply: [["gus", "Approval comes from the numbers. Get them first."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Fixing leaks frees enough water for less money than a reservoir", ok: true },
            { text: "Build the reservoir, because extra water is always the safer bet", reply: [["gus", "Safer? A third of the new water would leak out too."]] },
            { text: "Build both, since we earn a return on everything we build", reply: [["gus", "The regulator won't make customers pay for both if one does the job."]] },
        ],
    },
    data: {
        card: "Clearbrook cleans 30M gallons a day and 10M leak out. Fixing the worst pipes would cost $100M and stop half the leaks. The town needs 4M more gallons a day in 5 years. The reservoir costs $150M.",
        options: [
            { text: "Fixing half the leaks saves 5M gallons a day, more than the 4M needed, for $50M less.", ok: true },
            { text: "The pipe fix only stops half the leaks, so it can't do the job. Build the reservoir.", reply: [["gus", "Half the leaks is 5M gallons a day. The town needs 4M."]] },
            { text: "10M gallons leak, so $100M of pipes saves 10M gallons a day. That's plenty.", reply: [["gus", "The $100M fixes the worst pipes: half the leaks. That's 5M."]] },
        ],
    },
    math: {
        q: "The regulator adds $100M of new pipes to the rate base and allows an 8% return. What does Clearbrook earn on it each year?",
        options: [{ text: "$800K" }, { text: "$8M", ok: true }, { text: "$80M" }],
    },
    close: {
        options: [
            {
                text: "Fix the leaks, not the reservoir. $100M of new pipes saves 5M gallons a day, more than the 4M the town needs, for $50M less. The regulator should approve, and Clearbrook earns 8% on the pipes. The risk is faster growth, so keep the reservoir plan ready.",
                ok: true,
            },
            {
                text: "Build the $150M reservoir. The town needs 4M more gallons a day in 5 years, and a new reservoir gives far more than that, with room to grow for decades. It also adds more to the rate base, so Clearbrook earns more for its owners each year.",
                reply: [["gus", "A third of the new water leaks out too. And the regulator won't pay extra just so we earn more."]],
            },
            {
                text: "Build both, the pipes and the reservoir, for $250M. The town is growing fast, and running dry would be a disaster. Clearbrook earns 8% on all of it. The risk is higher bills, so spread the cost over 30 years.",
                reply: [["gus", "Customers would pay for a reservoir they don't need yet. The regulator says no."]],
            },
        ],
        after: [["barnaby", "No reservoir. No ducks."], ["gus", "But the buckets can retire."], ["barnaby", "They've earned it."]],
    },
    partner: [["barnaby", "What if the town grows faster?"], ["wren", "Then the reservoir plan is ready. We just don't pay for it before we need it."]],
    hints: ["Barnaby wants a lake. The pipes want a plumber.", "How short will the town be, and what does each fix deliver?", "A third of the water leaks. What if half of that stopped?"],
};

const hearingRoom: CaseData = {
    id: "util_hearing_room",
    brief: {
        company: "Creek Light & Power",
        text: "Your client is Creek Light & Power. The regulator sets its price for power, which hasn't changed in 5 years while the company's costs have grown. A rate hearing is coming up next month, where it can ask for a new price per kilowatt-hour. The CFO wants your help.",
    },
    host: "quill",
    title: "The Hearing Room",
    caseType: "Pricing",
    prompt: [
        ["quill", "We need a raise! I'll ask Commissioner Helga for 15 cents a kilowatt-hour. Big numbers sound confident!"],
        ["wren", "What do you charge now?"],
        ["quill", "Nine cents. For five years. Same nine cents. My calculator is bored."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "set the price to ask for at the hearing, with reasons", ok: true },
                { text: "find how to sell more power so the old price is enough", reply: [["gus", "Sales are steady. The question is the price."]] },
                { text: "plan how to explain a higher bill to customers", reply: [["quill", "Very gently!"], ["gus", "Good manners, but first you need the price itself, and why."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "a fair price that covers costs plus the allowed return", ok: true },
                { text: "the highest price the regulator could be talked into", reply: [["gus", "Ask too high and Helga trims everything. And customers get angry."]] },
                { text: "the lowest price of any town in the region", reply: [["gus", "Too low and you can't pay for the wires."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "by next month's hearing", ok: true },
                { text: "by the end of the year", reply: [["gus", "The hearing is next month."]] },
                { text: "over the next 5 years", reply: [["gus", "That's how long the old price lasted. The hearing is next month."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you need a price per kilowatt-hour to ask for at next month's hearing, one that covers your costs plus a fair return, with reasons the regulator will accept."],
        ["quill", "Fifteen cents?"],
        ["wren", "We'll see."],
    ],
    lanterns: [
        { q: "What does it cost to run the company each year?", useful: true, reply: [["quill", "Running costs are $60M a year: crews, trucks, fuel, fixing poles."]] },
        { q: "What have you built, and what can you earn on it?", useful: true, reply: [["quill", "Our wires, poles and plant are worth $500M after wear and tear. That's our rate base. Helga allows 8% a year on it."]] },
        { q: "How much power do customers use a year?", useful: true, reply: [["quill", "One billion kilowatt-hours. Steady as a sleepy turtle."]] },
        { q: "What do other towns charge?", useful: false, reply: [["gus", "Interesting, but the regulator sets our price from our own costs."]] },
        { q: "Can we ask for 15 cents and haggle down?", useful: false, reply: [["gus", "Helga isn't a flea market. She checks the math."]] },
        { q: "How does electricity get into the wires?", useful: false, reply: [["gus", "Very fast. Not the question."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What does it cost to run the company? (crews, fuel, repairs, each year)", critical: true },
            { text: "What return are we allowed on what we've built? (rate base times allowed return)", critical: true },
            { text: "How much power will customers buy? (kilowatt-hours a year, to divide by)", critical: true },
            { text: "Will the regulator and customers accept it? (bill change, proof, reliability)", critical: true },
            { text: "How do we beat rival power companies? (marketing, deals)", critical: false, coach: [["gus", "There are no rivals. One set of wires per town."]] },
            { text: "What's the most customers would pay? (willingness to pay)", critical: false, coach: [["gus", "That works for chips. Here the regulator sets the price from costs."]] },
            { text: "Should we build a fancy new head office? (offices, fountains)", critical: false, coach: [["quill", "With a fountain!"], ["gus", "Helga would trim that in a heartbeat."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What does it cost to run the company?", ok: true },
            { text: "What return are we allowed on what we've built?", partial: true, reply: [["gus", "Part of the same recipe. Start with running costs, then add the return."]] },
            { text: "Will the regulator and customers accept it?", reply: [["gus", "Find the fair price first, then check it will fly."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The fair price is costs plus the return, divided by power sold", ok: true },
            { text: "Ask for 15 cents, then let the regulator trim it down to fair", reply: [["gus", "Asking high wastes trust. Helga trims, and she remembers."]] },
            { text: "Ask for whatever the towns nearby are charging for power", reply: [["gus", "The regulator sets our price from our costs, not theirs."]] },
        ],
    },
    data: {
        card: "Running costs: $60M a year. Rate base: $500M, with an 8% allowed return. Customers use 1 billion kWh a year. Today's price: 9 cents per kWh.",
        options: [
            { text: "Costs plus the return come to $100M a year. Over 1 billion kWh, that's 10 cents.", ok: true },
            { text: "$60M of costs over 1 billion kWh is 6 cents. At 9 cents we already overcharge.", reply: [["gus", "You forgot the return on the $500M. That's what pays for the wires."]] },
            { text: "Add the $500M rate base to the $60M of costs: $560M a year, so 56 cents.", reply: [["gus", "Customers pay a return on the rate base each year, not the whole thing."]] },
        ],
    },
    math: {
        q: "Running costs are $60M a year, and the regulator allows 8% on a $500M rate base. How much must the price bring in each year?",
        options: [{ text: "$68M" }, { text: "$100M", ok: true }, { text: "$560M" }],
    },
    close: {
        options: [
            {
                text: "Ask for 10 cents per kWh, up from 9. Costs of $60M plus an 8% return on the $500M rate base need $100M a year, over 1 billion kWh. Show where the money goes. The risk is angry customers, so phase the rise in over 2 years.",
                ok: true,
            },
            {
                text: "Ask for 15 cents per kWh. Costs have grown for 5 years, and asking high leaves room for the regulator to trim it back to something we like. The risk is a bad headline, so promise faster repairs in return.",
                reply: [["gus", "The regulator checks the math. Ask for 15 and she won't trust anything else you say."]],
            },
            {
                text: "Keep 9 cents for another year. Customers like steady bills, and raising prices makes everybody angry at the hearing. The risk is falling behind on costs, so cut tree trimming and pole repairs.",
                reply: [["gus", "Cut repairs and the lights go out. That's the one thing a utility can't do."]],
            },
        ],
        after: [["quill", "Ten cents. A real raise, with real reasons."], ["quill", "My calculator is thrilled."]],
    },
    partner: [["quill", "What if Helga offers 9.5 cents?"], ["wren", "Then we show her which costs she missed. Facts, not haggling."]],
    hints: ["Quill wants 15 cents because it sounds confident.", "A regulated price is a recipe: costs plus a fair return.", "Divide what you need each year by the power you sell."],
};

const solarStreet: CaseData = {
    id: "util_solar_street",
    brief: {
        company: "Creek Light & Power",
        text: "Your client is Creek Light & Power. On Sunny Street, 1 in 5 homes now has rooftop solar, and power sales there have fallen 15%. The wires cost the same to run, so the price for everyone else may have to rise. The CEO wants a plan, looking 3 years ahead.",
    },
    host: "plum",
    title: "Solar Street",
    caseType: "Strategy",
    prompt: [
        ["plum", "Everyone on Sunny Street is making their own power! On their roofs! Should I... unplug them?"],
        ["wren", "Do they still use your wires?"],
        ["plum", "Every night. And every cloudy day. They just pay us way less."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide how to respond to rooftop solar", ok: true },
                { text: "stop people putting solar on their roofs", reply: [["gus", "You can't, and the regulator wouldn't let you try."]] },
                { text: "raise the power price for homes without solar", reply: [["gus", "That's one option, and the unfair one. Weigh all the choices first."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "pay for the wires fairly, without bills jumping", ok: true },
                { text: "the number of solar panels on roofs across town", reply: [["gus", "Nice for the planet. Not how Creek pays for its wires."]] },
                { text: "power sales on Sunny Street back up by 15%", reply: [["gus", "Those sales aren't coming back. Plan around it."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "over the next 3 years", ok: true },
                { text: "by tomorrow morning", reply: [["plum", "The sun's not even up!"], ["gus", "The CEO said 3 years."]] },
                { text: "over the next 30 years", reply: [["gus", "Long, but the CEO asked about the next 3."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So 1 in 5 homes on Sunny Street makes its own power, sales fell 15%, and you need a fair way to keep paying for the wires over the next 3 years."],
        ["plum", "Without unplugging anyone."],
        ["wren", "Without unplugging anyone."],
    ],
    lanterns: [
        { q: "When do solar homes still use the grid?", useful: true, reply: [["plum", "Evenings, nights and cloudy days. And right at the 6pm peak, the sun is going down."]] },
        { q: "How are bills set today?", useful: true, reply: [["plum", "Almost all per kilowatt-hour. Use less, pay less, even though the wires to your house cost the same."]] },
        { q: "What do solar homes want next?", useful: true, reply: [["plum", "Batteries! To save the sunshine for the evening. But they cost a lot up front."]] },
        { q: "How do solar panels work?", useful: false, reply: [["gus", "Sunlight in, power out. Not the question."]] },
        { q: "Can we sue the sun?", useful: false, reply: [["plum", "Can we?!"], ["gus", "No."]] },
        { q: "Which solar panel brand is best?", useful: false, reply: [["gus", "We're not selling panels. Stay on our wires."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "How much do solar homes still use the grid? (nights, cloudy days, the evening peak)", critical: true },
            { text: "Who pays for the wires now? (per-kWh bills, costs shifting to homes without solar)", critical: true },
            { text: "How can bills be fairer? (a small fixed grid fee, evening prices, solar credits)", critical: true },
            { text: "Can we earn from solar instead of fighting it? (batteries, shared solar)", critical: true },
            { text: "How do we stop new solar? (fees to block it)", critical: false, coach: [["gus", "The regulator won't allow it, and customers would hate us."]] },
            { text: "How do we sell more power to solar homes? (ads, deals)", critical: false, coach: [["gus", "They make their own. Ads won't change that."]] },
            { text: "Which solar panels are shiniest? (brands)", critical: false, coach: [["plum", "The shiny ones!"], ["gus", "We're not in the panel business."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "How much do solar homes still use the grid?", ok: true },
            { text: "Who pays for the wires now?", partial: true, reply: [["gus", "Close. First see how much solar homes still lean on the wires."]] },
            { text: "Can we earn from solar instead of fighting it?", reply: [["gus", "A good idea for later. Understand the problem first."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Solar homes still need wires: make bills fair, and help at peak", ok: true },
            { text: "Charge solar homes a big monthly fee so fewer people go solar", reply: [["gus", "Punishing customers isn't a plan the regulator approves."]] },
            { text: "Solar is still small, so wait a few years and see what happens", reply: [["gus", "Sales already fell 15%. One home in five isn't small."]] },
        ],
    },
    data: {
        card: "The wires to each Sunny Street home cost about $40 a month, solar or not. A solar home now pays about $15 a month. Solar homes use the most power at 6pm, as the sun sets. A home battery program could shift that.",
        options: [
            { text: "Solar homes pay $25 less than their wires cost, so others cover it. Fix bills and help at 6pm.", ok: true },
            { text: "Solar homes pay $15 and use little power, so they're cheap to serve. Nothing to fix here.", reply: [["gus", "The wires to their house cost $40 either way."]] },
            { text: "Solar homes underpay, so charge them $40 more a month. Then it's fair for everyone else.", reply: [["gus", "They're $25 short, not $40. And a big fee starts a fight."]] },
        ],
    },
    math: {
        q: "The wires to a home cost $40 a month. A solar home pays $15 a month. How much does each solar home leave for others to cover in a year?",
        options: [{ text: "$25" }, { text: "$300", ok: true }, { text: "$480" }],
    },
    close: {
        options: [
            {
                text: "Work with solar, not against it. Ask the regulator for a small fixed grid fee so every home pays for its wires, and cut the price per kWh so other bills don't rise. Offer home batteries for the 6pm peak. The risk is solar owners feeling punished, so phase the fee in.",
                ok: true,
            },
            {
                text: "Charge solar homes a $40 monthly fee, so their wires are paid for and nobody else is stuck with the bill. It's fair, and it slows new solar, which protects sales. The risk is complaints at the hearing, so explain the wire costs clearly to everyone.",
                reply: [["gus", "$40 on top of what they pay is charging twice. And slowing solar isn't the regulator's job."]],
            },
            {
                text: "Wait and see for 3 years. Only 1 in 5 homes has solar, the wires work fine, and the price can rise a little for everyone else to cover the gap. The risk is more homes going solar, so check the numbers again next year.",
                reply: [["gus", "Higher prices push more homes to solar. Then prices rise again. That's a spiral."]],
            },
        ],
        after: [["plum", "Fair fees, cheaper power, and batteries for six o'clock."], ["plum", "And nobody gets unplugged!"]],
    },
    partner: [["plum", "What if everyone gets batteries and leaves the grid?"], ["wren", "Batteries run out in a cloudy week. The wires are the backup everyone still needs."]],
    hints: ["Plum wants to unplug Sunny Street.", "Solar homes still use the wires. Who pays for them?", "Make bills match what the wires cost, and help at the evening peak."],
};

export const world: WorldDef = {
    id: "utilities",
    placeDefs: {
        utilities: {
            id: "utilities",
            bg: "room_industry_utilities",
            title: "The Powerhouse",
            wrenX: 240,
            gusX: 400,
            host: { speaker: "moss", key: "char_moss_closed", x: 1000 },
            formulas: true,
            props: [],
        },
        util_substation: {
            id: "util_substation",
            bg: "room_utilities_substation",
            title: "The Substation",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "okafor", key: "char_okafor_closed", x: 1040 },
            caseId: "util_substation",
            props: [],
            doneLines: [["okafor", "Five thousand thermostats, and a substation that finally stopped sweating."]],
        },
        util_water_tower: {
            id: "util_water_tower",
            bg: "room_utilities_water_tower",
            title: "The Water Tower",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1040 },
            caseId: "util_water_tower",
            props: [],
            doneLines: [["barnaby", "New pipes, no leaks. I've taught the buckets to knit."]],
        },
        util_hearing_room: {
            id: "util_hearing_room",
            bg: "room_utilities_hearing_room",
            title: "The Hearing Room",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "quill", key: "char_quill_closed", x: 1040 },
            caseId: "util_hearing_room",
            props: [],
            doneLines: [["quill", "Ten cents, every cent explained. My calculator wrote a thank-you note."]],
        },
        util_solar_street: {
            id: "util_solar_street",
            bg: "room_utilities_solar_street",
            title: "Solar Street",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "plum", key: "char_plum_closed", x: 1040 },
            caseId: "util_solar_street",
            props: [],
            doneLines: [["plum", "Sunshine by day, batteries at six, wires all night. Nobody unplugged!"]],
        },
    },
    cases: {
        util_substation: substation,
        util_water_tower: waterTower,
        util_hearing_room: hearingRoom,
        util_solar_street: solarStreet,
    },
    rooms: ["world_utilities_map", "utilities_substation", "utilities_water_tower", "utilities_hearing_room", "utilities_solar_street"],
    industry: "utilities",
    name: "Kilowatt Creek",
    tagline: "Follow the line downhill: power and water flow down, money flows back up",
    map: "room_world_utilities_map",
    hq: "utilities",
    places: ["util_substation", "util_water_tower", "util_hearing_room", "util_solar_street"],
    areas: {
        utilities: {
            what: "Moss's powerhouse, where the line begins",
            label: [400, 390],
            outline: [[120, 100], [330, 0], [610, 0], [690, 180], [680, 260], [450, 300], [300, 330], [125, 310]],
        },
        util_substation: {
            what: "the substation: sized for the hottest afternoon",
            label: [1120, 365],
            outline: [[1000, 60], [1850, 60], [1855, 190], [1300, 330], [940, 215]],
        },
        util_water_tower: {
            what: "the water tower: pipes in the rate base",
            label: [745, 770],
            outline: [[620, 313], [765, 313], [765, 450], [875, 610], [875, 712], [700, 712], [620, 690]],
        },
        util_hearing_room: {
            what: "the town hall, where the regulator sets the price",
            label: [1792, 560],
            outline: [[1345, 285], [1665, 285], [1665, 705], [1450, 710], [1345, 690]],
        },
        util_solar_street: {
            what: "the end of the line: homes, meters and rooftop solar",
            label: [1050, 960],
            outline: [[1190, 800], [1400, 735], [1800, 755], [1805, 1000], [1640, 1035], [1190, 910]],
        },
    },
    intro: [
        ["moss", "Wren! Gus! Welcome to Kilowatt Creek. This powerhouse lights the whole valley."],
        ["moss", "Tomorrow is the Big Hearing, when Commissioner Helga decides what we may charge. And every stop down the line has a problem."],
        ["gus", "Wait. Somebody else decides your price?"],
        ["moss", "We're the only power company in town. One set of wires, one set of pipes. No rivals to keep us honest, so Helga does."],
        ["wren", "Then how do you make money?"],
        ["moss", "We earn a fair return on what we build: poles, pipes, plants. Helga lets us earn it, if we build wisely and keep the lights on."],
        ["moss", "Power and water flow downhill to the houses. Money flows back up, at the price Helga sets."],
        ["gus", "So we follow the line downhill, from here to the houses. Click each stop on the map."],
    ],
    lessons: {
        util_substation: [
            ["okafor", "Welcome to the substation! It steps the power down so it's safe for houses."],
            ["okafor", "Here's the thing: power can't wait on a shelf. We make it the moment someone flips a switch."],
            ["okafor", "So everything must be big enough for the hottest afternoon of the year. That's called the peak."],
            ["gus", "And the rest of the year, it's bigger than it needs to be. Expensive."],
        ],
        util_water_tower: [
            ["barnaby", "Water works like power. One company, one set of pipes, and Helga sets the price."],
            ["barnaby", "Everything we build goes in the rate base. Each year, Helga lets us earn a set return on it, like interest."],
            ["gus", "So building earns money. Doesn't that make you want to build everything?"],
            ["barnaby", "It would! That's why Helga only counts what's wise."],
        ],
        util_hearing_room: [
            ["quill", "The Hearing Room! This is where our price gets made, like a recipe."],
            ["quill", "Running costs, plus a fair return on the rate base. Divide by the power customers use. That's the price."],
            ["gus", "So you can't just charge more. You have to prove it."],
        ],
        util_solar_street: [
            ["plum", "End of the line! Sunny Street, where the power reaches homes and the meters spin."],
            ["plum", "But look at the roofs. Lots of homes make their own power now. Their meters barely spin."],
            ["plum", "They still need our wires at night. They just pay us way less for them."],
            ["gus", "So the wires cost the same, but the money shrinks. Tricky."],
        ],
    },
    ready: [
        ["moss", "Every stop down the line is fixed! The Big Hearing is ready, and Helga's warming up her gavel."],
        ["gus", "Click Moss when you're ready to make the case."],
    ],
    finale: {
        title: "The Big Hearing",
        intro: [
            ["narrator", "The Hearing Room is packed. Commissioner Helga bangs a gavel shaped like a light bulb."],
            ["helga", "Four plans. One sentence each. The whole town is watching its bills."],
        ],
        steps: [
            {
                caseId: "util_substation",
                ask: [["helga", "The Maple Street substation. Why shouldn't I approve the $30M upgrade?"]],
                options: [
                    { text: "Paid thermostats in 5,000 homes cover the 40-hour peak for $500K a year.", ok: true },
                    { text: "You should approve it: Creek earns a return on the $30M for years.", reply: [["helga", "That's a reason for you, not for customers."]] },
                    { text: "A town pledge to use less power all summer covers the peak for free.", reply: [["helga", "A pledge isn't a megawatt."]] },
                ],
            },
            {
                caseId: "util_water_tower",
                ask: [["helga", "Clearbrook Water. Reservoir or pipes?"]],
                options: [
                    { text: "Pipes: $100M saves 5M gallons a day, more than the town needs.", ok: true },
                    { text: "The reservoir: $150M of new water, with room to grow for decades.", reply: [["helga", "And a third of it leaks out?"]] },
                    { text: "Both, for $250M, because the town is growing so fast.", reply: [["helga", "Customers pay for what's needed, when it's needed."]] },
                ],
            },
            {
                caseId: "util_hearing_room",
                ask: [["helga", "Creek Light & Power's new price. What, and why?"]],
                options: [
                    { text: "10 cents: $60M of costs plus 8% on $500M, over a billion kWh.", ok: true },
                    { text: "15 cents, so there's room for you to trim it down to fair.", reply: [["helga", "I trim. I also remember."]] },
                    { text: "Still 9 cents, paid for by cutting tree trimming and pole repairs.", reply: [["helga", "And when the poles fall over?"]] },
                ],
            },
            {
                caseId: "util_solar_street",
                ask: [["helga", "Sunny Street's rooftop solar. What's your plan?"]],
                options: [
                    { text: "A small grid fee, a lower price per kWh, and batteries for 6pm.", ok: true },
                    { text: "A $40 monthly fee on solar homes, to slow new solar down.", reply: [["helga", "Denied. Punishing customers isn't a plan."]] },
                    { text: "Wait and see, and nudge everyone else's price up to cover it.", reply: [["helga", "Then more homes go solar, and prices rise again."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties Kilowatt Creek together?",
            options: [
                { text: "One utility per town, so a regulator sets its price; it earns a fair return by building wisely and keeping the lights on.", ok: true },
                { text: "A utility should build as much as it can, because it earns a return on everything it builds.", reply: [["helga", "Only on what's wise. That's why I'm here."]] },
                { text: "A utility wins like any business: by beating its rivals to more customers.", reply: [["helga", "What rivals? There's one set of wires per town."]] },
            ],
        },
        outro: [
            ["helga", "Wise building. Fair prices. Lights on, taps running. Approved, all four."],
            ["narrator", "Down the valley, every pole, pipe and porch light blinks on, one after another, all the way to Sunny Street."],
            ["moss", "Kilowatt Creek is humming! Come back any time. There's always another hot afternoon."],
        ],
    },
};
