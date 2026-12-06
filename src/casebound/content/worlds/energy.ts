import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Pipeline Pass, the Energy world. Its quirk: nobody sets the price of energy, the world does, and energy is a
 * journey. So the map is one long pipeline you follow like a barrel: from the oil rig at sea (upstream), along the
 * pipe through the pump station (midstream), past the refinery (Okafor's HQ) to the gas station (downstream), and
 * up to the wind farm (energy with no pipe at all). Every stop makes money a different way under a price it can't
 * control: cost per barrel, a toll, the snack shop, and paying everything up front. Cases are original, written for
 * the game: Oil Rig (profitability), Pump Station (M&A), Gas Station (growth), Wind Farm (market entry).
 */

const oilRig: CaseData = {
    id: "oil_rig",
    brief: {
        company: "Gusher Oil",
        text: "Your client is Gusher Oil, which pumps oil from three wells under the sea. The oil price fell from $80 to $50 a barrel this year, and Gusher went from a big profit to a loss. The CEO wants Gusher profitable again within a year, even if oil stays at $50, and has asked what to do.",
    },
    host: "helga",
    title: "The Oil Rig",
    caseType: "Profitability",
    prompt: [
        ["helga", "Last year oil was eighty dollars a barrel. We were rich! I put a hot tub on the rig!"],
        ["wren", "And now?"],
        ["helga", "Fifty. The hot tub is now a very expensive fish tank."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "get Gusher profitable again, even with oil at $50", ok: true },
                { text: "find a way to push the oil price back up to $80", reply: [["helga", "I shall shout at the ocean!"], ["gus", "Nobody controls the oil price. Not even Helga."]] },
                { text: "pump as many barrels as possible to make up the gap", reply: [["gus", "If a barrel loses money, more barrels lose more money."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit, with oil at $50 a barrel", ok: true },
                { text: "revenue, back to last year's level", reply: [["gus", "Revenue follows a price Gusher can't set. Profit is what she can fix."]] },
                { text: "barrels pumped per day", reply: [["gus", "Barrels are a driver. The CEO asked for profit."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within a year", ok: true },
                { text: "whenever the oil price recovers", reply: [["gus", "Waiting for the price isn't a plan. She said within a year."]] },
                { text: "by the end of this week", reply: [["helga", "The fish would like more time."], ["gus", "Listen for the deadline: a year."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So oil fell from $80 to $50, Gusher is losing money, and you want it profitable again within a year, even if oil stays at $50."],
        ["helga", "Yes. And the fish stay."],
    ],
    lanterns: [
        { q: "Did anything change besides the oil price?", useful: true, reply: [["helga", "Nothing! Same barrels, same crew, same costs. Only the price fell."]] },
        { q: "Do all three wells cost the same to pump?", useful: true, reply: [["helga", "No. Grandpa Gush is our oldest well. Very deep. Very thirsty."]] },
        { q: "Can we sell next year's oil at a fixed price?", useful: true, reply: [["helga", "A trader offered to buy next year's barrels at $55, locked in today."]] },
        { q: "Why did the oil price fall?", useful: false, reply: [["gus", "Lots of reasons, none Gusher controls. Ask about what it can change."]] },
        { q: "Will the price go back up?", useful: false, reply: [["helga", "Ask the ocean."], ["gus", "Nobody knows. Plan for $50."]] },
        { q: "How deep is the sea here?", useful: false, reply: [["helga", "Very."], ["gus", "Deep, and not on the board."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Which wells make money at $50? (cost per barrel, well by well)", critical: true },
            { text: "Can we cut what each barrel costs? (crew, repairs, boats, the hot tub)", critical: true },
            { text: "Can we lock in a price? (sell future barrels at a fixed price)", critical: true },
            { text: "Is it the price or just us? (are other oil companies losing money too?)", critical: true },
            { text: "How do we push the oil price up? (ask others to pump less)", critical: false, coach: [["gus", "Gusher is one small rig. It takes the price, it doesn't make it."]] },
            { text: "Should we buy another rig? (more wells, more barrels)", critical: false, coach: [["gus", "Buying more when barrels lose money makes it worse. Fix this one first."]] },
            { text: "How is oil made? (old sea plankton, rocks, time)", critical: false, coach: [["helga", "Not dinosaurs! Plankton!"], ["gus", "Either way, it's not on the board."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Which wells make money at $50?", ok: true },
            { text: "Can we cut what each barrel costs?", partial: true, reply: [["gus", "Good, but first find which wells are the problem."]] },
            { text: "Can we lock in a price?", reply: [["gus", "That protects next year. First stop today's losses."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "One high-cost well loses money at $50 and sinks the rest", ok: true },
            { text: "Every well loses money at $50, so shut the rig and wait", reply: [["gus", "Check well by well before you switch everything off."]] },
            { text: "The crew costs too much, so cut the crew on every well", reply: [["gus", "Nothing says the crew changed. Only the price did."]] },
        ],
    },
    data: {
        card: "Each day: Big Bertha pumps 6,000 barrels at $30 each, Little Lou 3,000 at $45, Grandpa Gush 1,000 at $90. Boats, helicopters and the office cost $120K a day on top. Oil sells for $50.",
        options: [
            { text: "Grandpa Gush loses $40 on every barrel. Without it, Gusher makes money even at $50.", ok: true },
            { text: "The wells average about $40 a barrel, under $50, so the wells are fine. Cut the office.", reply: [["gus", "The average hides Grandpa Gush. Look well by well."]] },
            { text: "Big Bertha is the cheapest, so pump harder there and keep all three wells running.", reply: [["gus", "Grandpa still loses $40 a barrel. More Bertha doesn't stop that leak."]] },
        ],
    },
    math: {
        q: "Bertha earns $20 on each of 6,000 barrels a day, Lou $5 on each of 3,000. Shared costs are $120K a day. Profit a day without Grandpa Gush?",
        options: [{ text: "$15K", ok: true }, { text: "A $25K loss" }, { text: "$135K" }],
    },
    close: {
        options: [
            {
                text: "Shut Grandpa Gush. It pumps $90 barrels that sell for $50, losing $40K a day; without it Gusher earns about $15K a day even at $50 oil. Then trim shared costs and lock in next year at $55. The risk is a price jump, so keep Grandpa ready to restart.",
                ok: true,
            },
            {
                text: "Keep all three wells pumping and wait for the price to come back. Oil was $80 last year and prices bounce, so a loss now is fine. The risk is waiting too long, so cut the crew by a quarter on every well to save cash while we wait.",
                reply: [["gus", "The price might not bounce. And Grandpa loses $40 on every barrel while you wait."]],
            },
            {
                text: "Shut the whole rig until oil is back above $80. Every barrel sold at $50 is one we could sell later for more, and the rig is losing money today. The risk is losing the crew, so pay them a small fee to stay ready for the restart.",
                reply: [["gus", "Bertha and Lou make money at $50. Shutting them throws away profit, and the boats still cost $120K a day."]],
            },
        ],
        after: [["helga", "Goodnight, Grandpa Gush."], ["gus", "He had a good run."], ["helga", "The hot tub stays. For the fish."]],
    },
    partner: [["helga", "What if oil goes back to $80?"], ["wren", "Then Grandpa earns again and we restart him. We plan for the price we can't control."]],
    hints: ["Helga can't change the oil price. What can she change?", "Look at each well's cost per barrel, not the average.", "Which well costs more to pump a barrel than the barrel sells for?"],
};

const pumpStation: CaseData = {
    id: "pump_station",
    brief: {
        company: "Longpipe Partners",
        text: "Your client is Longpipe Partners, an investment firm. It wants to buy the Sandy Pipe, the pipeline that carries oil from the coast to the refinery, for $600M. Longpipe wants about 10% of what it pays back in cash every year. Its boss has asked whether to buy the pipe at that price.",
    },
    host: "quill",
    title: "The Pump Station",
    caseType: "Corporate M&A",
    prompt: [
        ["quill", "A pipe! Oil goes in one end, money comes out the other! I'd like to buy it before lunch."],
        ["wren", "For how much?"],
        ["quill", "$600M. Which is mostly... a very long straw."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to buy the Sandy Pipe at that price", ok: true },
                { text: "decide whether to build a second pipe next to it", reply: [["gus", "Building is a different question. Quill asked about buying this one."]] },
                { text: "find how to raise the toll on the pipe", reply: [["gus", "That's after you own it. First, is it worth the price?"]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "cash back each year, about 10% of the price", ok: true },
                { text: "the number of barrels the pipe carries", reply: [["gus", "Barrels drive the cash. The test is the cash."]] },
                { text: "the size of the deal, the bigger the better", reply: [["quill", "Big is nice!"], ["gus", "Big is nice when it pays."]] },
            ],
        },
        {
            label: "Terms",
            options: [
                { text: "at the asking price of $600M", ok: true },
                { text: "at whatever price beats the other bidders", reply: [["gus", "Winning at any price isn't winning. Judge the real price."]] },
                { text: "only once the oil price goes back up", reply: [["gus", "A pipe earns a toll per barrel, whatever oil sells for. That's the point of one."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether buying the Sandy Pipe for $600M gets you about 10% of the price back in cash every year."],
        ["quill", "And whether I can paint it gold."],
        ["wren", "Later."],
    ],
    lanterns: [
        { q: "How does the pipe make money?", useful: true, reply: [["quill", "A toll! Every barrel that flows through pays $2, whatever oil sells for. Like a bridge for oil."]] },
        { q: "Who sends oil through it?", useful: true, reply: [["quill", "Big oil companies on 10-year contracts. Plus some small, old wells that ship when they feel like it."]] },
        { q: "Could someone build a rival pipe?", useful: true, reply: [["quill", "It's the only pipe through the canyon. Permits take ten years."]] },
        { q: "What's the oil price today?", useful: false, reply: [["gus", "The toll is $2 a barrel either way. Ask about the barrels."]] },
        { q: "How long is the pipe?", useful: false, reply: [["quill", "Very!"], ["gus", "Length doesn't tell you what it earns."]] },
        { q: "Should we buy it?", useful: false, reply: [["quill", "Yes!"], ["gus", "That's your job, friend."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "How steady are the barrels? (contracts, who ships, for how long)", critical: true },
            { text: "What is the pipe worth? (toll, barrels, running costs, cash a year)", critical: true },
            { text: "Could a rival take the barrels? (other pipes, trucks, permits)", critical: true },
            { text: "What could go wrong after we buy it? (leaks, repairs, rules)", critical: true },
            { text: "Will the oil price go up? (bet on the barrel)", critical: false, coach: [["gus", "The pipe earns a toll. Buying it is the opposite of a price bet."]] },
            { text: "Should we drill our own wells? (rigs, fields)", critical: false, coach: [["gus", "That's upstream. We're buying the road, not the cars."]] },
            { text: "How wide is the pipe? (inches, steel)", critical: false, coach: [["quill", "Wide enough for a cat!"], ["gus", "Too small a detail to decide a $600M deal."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "How steady are the barrels?", ok: true },
            { text: "What is the pipe worth?", partial: true, reply: [["gus", "It's only worth what flows through it. Check how steady the barrels are first."]] },
            { text: "What could go wrong after we buy it?", reply: [["gus", "Risks matter, but value comes first."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The toll is steady, but only contracted barrels are safe", ok: true },
            { text: "It's the only pipe in the canyon, so it's worth any price", reply: [["gus", "No rivals is great. It still only earns on the barrels that flow."]] },
            { text: "Oil fell, so the pipe's earnings fell; walk away now", reply: [["gus", "The toll doesn't care about the oil price. The barrels do."]] },
        ],
    },
    data: {
        card: "The pipe carries 40M barrels a year at a $2 toll, and costs $20M a year to run. 30M barrels are on 10-year ship-or-pay contracts: shippers pay even if they don't ship. The other 10M come from old wells that cost $90 a barrel to pump. Oil sells for $50.",
        options: [
            { text: "The 10M barrels without contracts come from wells losing money at $50. Value the pipe on the 30M.", ok: true },
            { text: "40M barrels at $2 is $80M a year, so $600M pays back in under 8 years. Buy it at the price.", reply: [["gus", "Those old wells lose $40 a barrel. They may close, and their barrels go with them."]] },
            { text: "Ship-or-pay means shippers can stop any time, so only the old wells' barrels are reliable.", reply: [["gus", "Other way round. Ship-or-pay means they pay even if they don't ship."]] },
        ],
    },
    math: {
        q: "Count only the 30M contracted barrels, at a $2 toll, with $20M a year to run the pipe. What price gives Longpipe 10% back each year?",
        options: [{ text: "$200M" }, { text: "$400M", ok: true }, { text: "$600M" }],
    },
    close: {
        options: [
            {
                text: "Buy, but offer about $400M, not $600M. Only the 30M contracted barrels are safe: $40M a year after running costs, which is 10% of $400M. The old wells' barrels are a bonus. The risk is contracts ending in 10 years, so pay more only for longer ones.",
                ok: true,
            },
            {
                text: "Buy at $600M. It's the only pipe through the canyon, and 40M barrels at $2 earns $60M a year after running costs, exactly the 10% Longpipe wants. The risk is a leak, so set aside part of the cash each year for repairs and check the pipe every spring.",
                reply: [["quill", "Splendid!"], ["gus", "That counts 10M barrels from wells losing money at $50. If they close, the cash drops to $40M."]],
            },
            {
                text: "Don't buy. Oil fell to $50, so the oil companies are struggling, and the pipe's earnings will fall along with the oil price. The risk is missing a bargain, so wait a year and offer less once the oil price has settled down.",
                reply: [["gus", "The toll doesn't move with the oil price, and the contracted barrels pay either way."]],
            },
        ],
        after: [["quill", "Four hundred million. I'll paint it gold with the change."], ["gus", "Silver is also a lovely color."]],
    },
    partner: [["quill", "What if the old wells keep pumping?"], ["wren", "Then it's a bonus. We just don't pay up front for barrels that might stop."]],
    hints: ["Quill wants to buy the pipe at the asking price.", "A pipe earns a toll on every barrel. How sure are the barrels?", "Which barrels are on contracts, and which come from wells losing money?"],
};

const gasStation: CaseData = {
    id: "gas_station",
    brief: {
        company: "Pump & Munch",
        text: "Your client is Pump & Munch, a chain of 50 gas stations. Fuel brings in most of its sales but surprisingly little profit. The owner wants profit up 20% within 2 years. She has heard chargers for electric cars might help, and has asked how Pump & Munch should grow.",
    },
    host: "barnaby",
    title: "The Gas Station",
    caseType: "Growth strategy",
    prompt: [
        ["barnaby", "We sell a river of fuel! A river! And somehow we make our money on hot dogs."],
        ["wren", "How much more on hot dogs?"],
        ["barnaby", "I don't know. I've been too busy selling hot dogs."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find the best ways for Pump & Munch to grow profit", ok: true },
                { text: "sell more fuel than the station across the road", reply: [["gus", "Fuel is most of the sales and little of the profit. Careful what you chase."]] },
                { text: "decide whether to turn every pump into a charger", reply: [["gus", "Chargers are one idea. The question is how to grow profit."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit, up 20%", ok: true },
                { text: "gallons of fuel sold", reply: [["gus", "Gallons are sales. The owner asked about profit."]] },
                { text: "the number of chargers installed", reply: [["gus", "That's a tool, not the goal."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within 2 years", ok: true },
                { text: "by this weekend", reply: [["barnaby", "I can sell a lot of hot dogs by Sunday."], ["gus", "She said 2 years."]] },
                { text: "once everyone drives an electric car", reply: [["gus", "Nobody knows when that is. She said 2 years."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want profit up 20% within 2 years, and you want to know the best ways to grow, chargers included."],
        ["barnaby", "And hot dogs. Always include hot dogs."],
    ],
    lanterns: [
        { q: "Where does the profit come from: fuel or the shop?", useful: true, reply: [["barnaby", "Fuel is most of the money coming in. But a gallon only earns us a few cents. The shop keeps way more of each dollar."]] },
        { q: "Why not charge more for fuel?", useful: true, reply: [["barnaby", "The station across the road has a giant price sign. Drivers switch for one cent."]] },
        { q: "How long do electric-car drivers stay?", useful: true, reply: [["barnaby", "Charging takes about 30 minutes. They get bored. Bored people buy snacks."]] },
        { q: "How is gasoline made?", useful: false, reply: [["gus", "At the refinery up the pipe. Not our problem today."]] },
        { q: "What's the best hot dog topping?", useful: false, reply: [["barnaby", "Mustard. Obviously."], ["gus", "Delicious, and off topic."]] },
        { q: "When will everyone drive electric?", useful: false, reply: [["gus", "Nobody knows. Plan for the next 2 years."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Can we earn more from each driver? (get them into the shop: coffee, fresh food)", critical: true },
            { text: "Can we bring in new kinds of customers? (electric-car charging, car wash)", critical: true },
            { text: "What does each idea cost, and how fast does it pay? (chargers, shop upgrades)", critical: true },
            { text: "What are rivals doing? (the station across the road, price wars)", critical: true },
            { text: "How do we sell fuel cheaper than everyone? (price cuts)", critical: false, coach: [["gus", "Fuel earns cents. Cut the price and you earn nothing on a river."]] },
            { text: "Should we build our own refinery? (make our own fuel)", critical: false, coach: [["gus", "That's way up the pipe. Stay at the station."]] },
            { text: "What color should the canopy be? (branding)", critical: false, coach: [["barnaby", "Hot dog red!"], ["gus", "Not where the money is."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Can we earn more from each driver?", ok: true },
            { text: "Can we bring in new kinds of customers?", partial: true, reply: [["gus", "Good, but start with the drivers already at the pump."]] },
            { text: "What are rivals doing?", reply: [["gus", "Rivals matter, but start where the profit already is."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The shop, not the fuel, is where profit grows, and chargers bring shoppers", ok: true },
            { text: "Cut fuel prices to win more drivers, and the shop gains from them too", reply: [["gus", "The station across the road cuts too, and both of you earn nothing."]] },
            { text: "Swap the pumps for chargers now, since cars are going electric anyway", reply: [["gus", "Most drivers still buy fuel today. Test chargers, don't bet the station."]] },
        ],
    },
    data: {
        card: "A station sells 100,000 gallons a month and keeps 10 cents a gallon. Its shop sells $50K a month and keeps 30%. Only 1 in 5 drivers goes inside. Charging drivers wait 30 minutes, and 4 in 5 go inside.",
        options: [
            { text: "The shop earns more than the fuel, from 1 in 5 drivers. Getting more drivers inside is the growth.", ok: true },
            { text: "Fuel brings in far more money than the shop, so selling more gallons is the way to grow profit.", reply: [["gus", "More money in, but only 10 cents a gallon stays. The shop keeps 30%."]] },
            { text: "Charging drivers go inside four times as often, so swap every fuel pump for a charger now.", reply: [["gus", "Only a few drivers have electric cars yet. Start with a few chargers."]] },
        ],
    },
    math: {
        q: "A station sells 100,000 gallons a month and keeps 10 cents a gallon. What's its fuel profit a month?",
        options: [{ text: "$1K" }, { text: "$10K", ok: true }, { text: "$100K" }],
    },
    close: {
        options: [
            {
                text: "Grow the shop, not the fuel. A station keeps $10K a month on fuel but $15K on the shop, from 1 in 5 drivers. Add coffee and fresh food to pull more drivers in, and chargers at the busiest stations, since charging drivers shop. The risk is slow electric-car growth, so start with ten.",
                ok: true,
            },
            {
                text: "Win the fuel war. Cut fuel by 5 cents a gallon so drivers pick us over the station across the road, and the extra drivers will spend more in the shop. The risk is the rival cutting too, so add a loyalty card that gives drivers points on every gallon of fuel they buy from us.",
                reply: [["gus", "At 10 cents a gallon, a 5-cent cut halves fuel profit. And the rival just cuts too."]],
            },
            {
                text: "Go electric. Replace every fuel pump with fast chargers within 2 years, since 4 in 5 charging drivers go inside and cars are going electric anyway. The risk is what chargers cost, so pay for them by raising fuel prices a little until the switch is done.",
                reply: [["gus", "Most drivers still need fuel today. You'd lose them before the electric cars arrive."]],
            },
        ],
        after: [["barnaby", "Coffee, hot dogs and chargers. The pump is just the doorbell!"], ["gus", "That's... actually right."]],
    },
    partner: [["barnaby", "What if electric drivers don't come?"], ["wren", "Then coffee and food still pull fuel drivers inside. The chargers start small."]],
    hints: ["Barnaby sells a river of fuel and makes his money on hot dogs.", "Where does each dollar of profit come from: the pump or the shop?", "How many drivers go inside, and what would bring more of them in?"],
};

const windFarm: CaseData = {
    id: "wind_farm",
    brief: {
        company: "Gusher Oil",
        text: "Your client is Gusher Oil. Its oil wells will run dry in about 15 years, so the CEO is thinking about entering wind power, starting with a $300M wind farm on Breezy Hill. The board wants the money back within 10 years. The CEO has asked whether Gusher should enter wind, and how.",
    },
    host: "moss",
    title: "The Wind Farm",
    caseType: "Market entry",
    prompt: [
        ["moss", "Helga put me in charge of wind! I've never been in charge of weather before."],
        ["wren", "What's the plan?"],
        ["moss", "A hundred turbines on Breezy Hill. Wind is free! It's basically money blowing around."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether Gusher should enter wind, and how", ok: true },
                { text: "find how to keep the oil wells pumping for longer", reply: [["gus", "The wells run dry either way. The question is what comes next."]] },
                { text: "decide whether to sell Gusher's oil wells now", reply: [["gus", "A different question. The CEO asked about wind."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "getting the $300M back within 10 years", ok: true },
                { text: "the number of turbines built", reply: [["moss", "A hundred!"], ["gus", "Turbines are the cost. The board set a payback test."]] },
                { text: "how green Gusher looks to the public", reply: [["gus", "Nice to have. The board wants its money back."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "the money must come back within 10 years", ok: true },
                { text: "the farm must cost less than $30M", reply: [["gus", "The CEO said $300M. Don't shrink it."]] },
                { text: "the turbines must work even with no wind", reply: [["moss", "Can they?"], ["gus", "No. That's why we check how windy the hill is."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether Gusher should enter wind power and how, starting with a $300M farm that pays back within 10 years."],
        ["moss", "And whether I can name the turbines."],
    ],
    lanterns: [
        { q: "Why wind, and why now?", useful: true, reply: [["moss", "Our wells run dry in 15 years. And wind farms keep getting cheaper to build."]] },
        { q: "What does Gusher already do well?", useful: true, reply: [["moss", "Build huge steel things in rough weather, on time. That's what a rig is!"]] },
        { q: "Who would buy the power?", useful: true, reply: [["moss", "The town wants clean power. It offered a 20-year deal at a fixed price."]] },
        { q: "How does a turbine make electricity?", useful: false, reply: [["gus", "Magnets and spinning. Lovely. Not the payback."]] },
        { q: "How tall is a turbine?", useful: false, reply: [["moss", "Taller than the rig!"], ["gus", "Height doesn't pay back $300M."]] },
        { q: "Is wind better than oil?", useful: false, reply: [["moss", "Philosophically?"], ["gus", "Ask what decides the money."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Is the market attractive? (demand for clean power, prices, buyers)", critical: true },
            { text: "Can Gusher win? (big-project skills, land, rivals)", critical: true },
            { text: "Does it pay back in 10 years? (build cost, wind, power price, running costs)", critical: true },
            { text: "How should we enter? (build, buy a wind company, partner)", critical: true },
            { text: "How do we pump oil faster before the wells run dry?", critical: false, coach: [["gus", "That's the old business. Stay on wind."]] },
            { text: "Should we make our own turbines? (a turbine factory)", critical: false, coach: [["gus", "A factory is a whole new business. We'd buy the turbines."]] },
            { text: "How does wind work? (weather, air pressure)", critical: false, coach: [["moss", "Air goes whoosh!"], ["gus", "It fits inside payback: how windy is the hill?"]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Does it pay back in 10 years?", ok: true },
            { text: "Is the market attractive?", partial: true, reply: [["gus", "Demand is clear: the town already asked. The board's test is payback."]] },
            { text: "How should we enter: build, buy or partner?", reply: [["gus", "Decide whether before deciding how."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Enter: wind pays back if the price is locked in for years", ok: true },
            { text: "Stay out: Gusher only knows oil, so it can't win at wind", reply: [["gus", "Building giant steel things in bad weather is exactly what wind farms need."]] },
            { text: "Enter fast: wind is free, so build turbines everywhere", reply: [["gus", "Free wind, expensive turbines. Check the payback first."]] },
        ],
    },
    data: {
        card: "A turbine costs $3M to build. It sells $400K of power a year and costs $100K a year to run. It lasts about 25 years. The town's deal fixes the price for 20 years; on the open market, power prices swing a lot.",
        options: [
            { text: "Each turbine pays back in 10 years, then earns for 15 more. The town's deal makes it safe.", ok: true },
            { text: "Power prices swing a lot, so wind is as risky as oil. Gusher should stay out of it.", reply: [["gus", "That's what the town's 20-year deal fixes. The price is locked."]] },
            { text: "The wind is free, so each turbine is almost pure profit. Build as many as possible now.", reply: [["gus", "Free wind, but $3M up front per turbine. That takes 10 years to earn back."]] },
        ],
    },
    math: {
        q: "A $3M turbine sells $400K of power a year and costs $100K a year to run. How long until it pays for itself?",
        options: [{ text: "About 7.5 years" }, { text: "10 years", ok: true }, { text: "30 years" }],
    },
    close: {
        options: [
            {
                text: "Enter, starting with Breezy Hill. Each $3M turbine nets $300K a year, so it pays back in 10 years, inside the board's test, then runs on free wind. Sign the town's 20-year fixed-price deal to keep that safe. The risk is a calm year, so measure the wind first.",
                ok: true,
            },
            {
                text: "Enter big. Wind is free, so build turbines on every hill Gusher owns this year, and each $3M turbine pays back in about 7.5 years on $400K a year. The risk is a calm year, so sell power on the open market when prices spike to make up for it.",
                reply: [["gus", "7.5 years forgets the $100K a year to run each turbine. And open-market prices swing both ways."]],
            },
            {
                text: "Stay out. Gusher knows oil, not wind, and power prices swing too much to trust, so the $300M is safer pumping the last wells harder. The risk is the wells running dry, so buy a small share of someone else's wind farm instead.",
                reply: [["gus", "The town's 20-year deal takes the swing away. And Gusher's big-project skills fit wind."]],
            },
        ],
        after: [["moss", "A hundred turbines. Ten years. Then free wind!"], ["gus", "For about fifteen more years. Turbines retire too."], ["moss", "Like Grandpa Gush."]],
    },
    partner: [["moss", "What if the town backs out?"], ["wren", "Then we don't build until someone signs. No buyer, no turbines."]],
    hints: ["Moss thinks free wind means free money.", "The wind is free. What isn't?", "How many years of earnings pay back one $3M turbine, after running costs?"],
};

export const world: WorldDef = {
    id: "energy",
    placeDefs: {
        energy: {
            id: "energy",
            bg: "room_industry_energy",
            title: "Refinery HQ",
            wrenX: 240,
            gusX: 400,
            host: { speaker: "okafor", key: "char_okafor_closed", x: 1000 },
            formulas: true,
            props: [],
        },
        oil_rig: {
            id: "oil_rig",
            bg: "room_energy_oil_rig",
            title: "The Oil Rig",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "helga", key: "char_helga_closed", x: 1040 },
            caseId: "oil_rig",
            props: [],
            doneLines: [["helga", "Two wells pumping, one well napping. And we're making money at fifty."]],
        },
        pump_station: {
            id: "pump_station",
            bg: "room_energy_pump_station",
            title: "The Pump Station",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "quill", key: "char_quill_closed", x: 1040 },
            caseId: "pump_station",
            props: [],
            doneLines: [["quill", "Two dollars a barrel, every barrel, rain or shine. I love a toll."]],
        },
        gas_station: {
            id: "gas_station",
            bg: "room_energy_gas_station",
            title: "The Gas Station",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1040 },
            caseId: "gas_station",
            props: [],
            doneLines: [["barnaby", "The coffee bar is open. Somebody charged their car for an hour just to finish a muffin."]],
        },
        wind_farm: {
            id: "wind_farm",
            bg: "room_energy_wind_farm",
            title: "The Wind Farm",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "moss", key: "char_moss_closed", x: 1040 },
            caseId: "wind_farm",
            props: [],
            doneLines: [["moss", "The town signed! I named the first turbine Whooshy."]],
        },
    },
    cases: { oil_rig: oilRig, pump_station: pumpStation, gas_station: gasStation, wind_farm: windFarm },
    rooms: ["world_energy_map", "energy_oil_rig", "energy_pump_station", "energy_gas_station", "energy_wind_farm"],
    industry: "energy",
    name: "Pipeline Pass",
    tagline: "Follow the barrel: rig, pipe, pump, then the wind",
    map: "room_world_energy_map",
    hq: "energy",
    places: ["oil_rig", "pump_station", "gas_station", "wind_farm"],
    areas: {
        energy: {
            what: "Okafor's refinery, where crude oil becomes fuel",
            label: [1780, 80],
            outline: [[1600, 140], [1920, 140], [1920, 468], [1640, 468], [1630, 482], [1412, 482], [1412, 372], [1595, 350]],
        },
        oil_rig: {
            what: "the oil rig at sea, where every barrel starts",
            label: [600, 210],
            outline: [[330, 95], [400, 95], [445, 175], [445, 330], [285, 330], [285, 175]],
        },
        pump_station: {
            what: "the pipeline, carrying every barrel to the refinery",
            label: [1300, 960],
            outline: [[380, 1080], [395, 820], [700, 720], [1300, 655], [1520, 580], [1600, 565], [1635, 640], [1560, 760], [1000, 900], [900, 1080]],
        },
        gas_station: {
            what: "the gas station, where the fuel meets the cars",
            label: [1770, 660],
            outline: [[1645, 476], [1895, 476], [1900, 606], [1645, 606]],
        },
        wind_farm: {
            what: "the wind farm: energy with no pipe at all",
            label: [1390, 110],
            outline: [[1195, 185], [1585, 165], [1585, 345], [1400, 358], [1195, 335]],
        },
    },
    intro: [
        ["okafor", "Wren. Gus. Welcome to Pipeline Pass. I run the refinery, right in the middle of the pipe."],
        ["okafor", "Energy is a journey. Oil comes up at a rig at sea, flows down the pipe, becomes fuel here, and ends up in a car."],
        ["gus", "And someone makes money at every stop?"],
        ["okafor", "Each in its own way. Here's the catch: nobody picks the price of oil. The whole world sets it, and it swings."],
        ["okafor", "So every stop wins on what it can control. And up on the hill, the wind farm is trying to skip the pipe entirely."],
        ["okafor", "The Duke is coming for Investor Day. Every stop on the pipe is stuck, and he wants one pitch from each."],
        ["gus", "Then we follow the barrel. Start at the rig on the map and work down the pipe."],
    ],
    lessons: {
        oil_rig: [
            ["helga", "Welcome to the start of the pipe: the well. Upstream, they call it."],
            ["helga", "The funny part: we don't pick our price. The world sets the oil price every day, and everyone gets the same one."],
            ["gus", "So what can you control?"],
            ["helga", "What it costs us to pump each barrel. When the price falls below that, every barrel loses money."],
        ],
        pump_station: [
            ["quill", "The middle of the pipe! Midstream. I don't own any oil. I own the road it travels on."],
            ["quill", "Every barrel pays me a toll, whatever oil sells for. Steady as a clock."],
            ["gus", "As long as barrels keep coming."],
            ["quill", "Ah. Yes. That bit."],
        ],
        gas_station: [
            ["barnaby", "End of the line! Downstream. The refinery turned oil into fuel, and here it goes into cars."],
            ["barnaby", "Fuel is a river of money in and a trickle of profit out. A few cents a gallon."],
            ["gus", "So where's the money?"],
            ["barnaby", "In the shop! Hot dogs! Coffee! Gummy worms!"],
        ],
        wind_farm: [
            ["moss", "Up on Breezy Hill: energy with no pipe at all. And the wind is free!"],
            ["moss", "But a turbine costs a fortune to build, all up front. Then it spins for decades for almost nothing."],
            ["gus", "So all the money goes out on day one, and comes back slowly. The question is how slowly."],
        ],
    },
    ready: [
        ["okafor", "Every stop on the pipe is flowing again. The Duke just pulled up in a very long car."],
        ["gus", "Click Okafor when you're ready to pitch the whole pipeline."],
    ],
    finale: {
        title: "Investor Day",
        intro: [
            ["narrator", "The refinery tanks glow. The Duke sits on a barrel and taps his checkbook."],
            ["duke", "Four stops on the pipe. Four pitches. One sentence each. Go."],
        ],
        steps: [
            {
                caseId: "oil_rig",
                ask: [["duke", "The rig. Oil is at fifty. Why fund Gusher?"]],
                options: [
                    { text: "Shut the $90 well, and Gusher makes money even at $50 oil.", ok: true },
                    { text: "Keep every well pumping until oil is back at $80.", reply: [["duke", "And if it never comes back?"], ["gus", "Plan for the price you can't control."]] },
                    { text: "Shut the whole rig and wait for a better price.", reply: [["duke", "Two of the wells make money today."]] },
                ],
            },
            {
                caseId: "pump_station",
                ask: [["duke", "The pipe. Should Longpipe pay $600M?"]],
                options: [
                    { text: "No: about $400M, paying only for barrels under contract.", ok: true },
                    { text: "Yes: 40M barrels at a $2 toll is worth every cent.", reply: [["duke", "Including the wells losing money?"], ["gus", "Those barrels may stop."]] },
                    { text: "No: oil fell, so the toll will fall too.", reply: [["duke", "Tolls don't care about the price."]] },
                ],
            },
            {
                caseId: "gas_station",
                ask: [["duke", "The gas station. How does Pump & Munch grow?"]],
                options: [
                    { text: "Grow the shop and add chargers, since fuel only earns cents.", ok: true },
                    { text: "Cut fuel prices and win the war across the road.", reply: [["duke", "And earn nothing on a river."]] },
                    { text: "Swap every pump for a charger within two years.", reply: [["gus", "Most drivers still need fuel today."]] },
                ],
            },
            {
                caseId: "wind_farm",
                ask: [["duke", "The wind farm. Is wind worth $300M?"]],
                options: [
                    { text: "Yes: each turbine pays back in 10 years on a locked-in price.", ok: true },
                    { text: "Yes: the wind is free, so build on every hill now.", reply: [["duke", "Free wind. Three-million-dollar turbines."]] },
                    { text: "No: power prices swing, so stick to the last oil wells.", reply: [["gus", "A 20-year deal fixes the price."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole pipeline together?",
            options: [
                { text: "Nobody sets the energy price, so each stop wins on what it controls: costs, contracts and shoppers.", ok: true },
                { text: "Whoever owns the most oil wins, so every stop should buy wells and pump harder.", reply: [["duke", "Grandpa Gush pumped hard. He lost forty dollars a barrel."]] },
                { text: "Oil prices always bounce back, so every stop should wait out the bad years.", reply: [["duke", "Waiting is not a business plan."]] },
            ],
        },
        outro: [
            ["duke", "Rig, pipe, pump and wind. Each one fixed in a world that sets its own price. I'm writing checks."],
            ["narrator", "Oil flows, the turbines spin, and every light along Pipeline Pass blinks on."],
            ["okafor", "Pipeline Pass is flowing. Come back any time. The price will have changed by then."],
        ],
    },
};
