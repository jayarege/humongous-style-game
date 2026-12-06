import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Sprocket Valley, the Manufacturing world. Its quirk: a factory is a line, and money only comes in at the end of it.
 * So the map is The Belt, one giant conveyor that winds across the valley, with a station at each step: materials in,
 * the furnace and its scrap bin, the machines, the warehouse, and the shipping dock where products finally turn into
 * money. One case per station, in the order the Belt runs: the Hopper (M&A: buy your supplier?), the Foundry
 * (operations and cost; moved in from the Undercase, its place and case stay in places.ts and cases.ts), the Machine
 * Hall (pricing: fixed vs variable cost) and the Warehouse (profitability: inventory). Cases are original.
 */

const hopper: CaseData = {
    id: "hopper",
    brief: {
        company: "Spokesmith",
        text: "Your client is Spokesmith, a bicycle maker. Its steel tube supplier, Tubeco, is for sale for $60M. Last year Tubeco ran short and Spokesmith's line stood still for 3 weeks. The CEO has asked whether Spokesmith should buy Tubeco. The board wants any deal to pay back within 8 years.",
    },
    host: "barnaby",
    title: "The Hopper",
    caseType: "M&A",
    prompt: [
        ["barnaby", "Three weeks! Three weeks with no tubes! The whole line just sat there, eating money and looking sad."],
        ["wren", "So now you want to buy the tube company?"],
        ["barnaby", "For $60M! Then the tubes can never leave me. Like a very expensive pet."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to buy Tubeco to protect the tube supply", ok: true },
                { text: "find the cheapest steel tubes Spokesmith can buy anywhere", reply: [["gus", "Price wasn't the problem. Running out was."]] },
                { text: "find how Spokesmith can sell more bicycles next year", reply: [["barnaby", "We can't even make the ones we sell!"], ["gus", "He asked about buying Tubeco."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "whether the deal pays for itself", ok: true },
                { text: "how many tubes Spokesmith gets each year", reply: [["gus", "Tubes matter, but the board wants to know if $60M comes back."]] },
                { text: "Spokesmith's share of the bicycle market", reply: [["gus", "Share doesn't tell you if a supplier is worth buying."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "the deal must pay back within 8 years", ok: true },
                { text: "the deal must cost less than $30M", reply: [["gus", "Tubeco costs $60M. Don't shrink the price tag."]] },
                { text: "Spokesmith must own every supplier it uses", reply: [["gus", "Nobody said that. The board set a payback rule."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether to buy Tubeco for $60M to protect your tube supply, and the deal has to pay back within 8 years."],
        ["barnaby", "And whether I can name it. The supplier. Not the deal."],
    ],
    lanterns: [
        { q: "Who else buys Tubeco's tubes?", useful: true, reply: [["barnaby", "Lots of folks! We only buy 20% of what they make. The rest goes to lawnmower and wheelchair makers."]] },
        { q: "What does Tubeco earn?", useful: true, reply: [["barnaby", "About $5M profit a year. Steady as a bike on a kickstand."]] },
        { q: "What did the 3-week stop cost us?", useful: true, reply: [["barnaby", "About $3M. Workers still got paid, the machines still cost rent, and no bikes came out."]] },
        { q: "How are steel tubes made?", useful: false, reply: [["gus", "Rolled and welded. Doesn't tell you if the deal pays."]] },
        { q: "What color bikes sell best?", useful: false, reply: [["barnaby", "Red! Obviously."], ["gus", "And nothing to do with Tubeco."]] },
        { q: "Is $60M a good price?", useful: false, reply: [["barnaby", "Is it?!"], ["gus", "That's what the case is for. Ask for facts."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What problem are we solving? (how often tubes run short, what a stop costs)", critical: true },
            { text: "Does the deal pay back? (Tubeco's profit, the price, stops avoided)", critical: true },
            { text: "Can we keep Tubeco's other customers? (most of its sales go to others)", critical: true },
            { text: "Is there a cheaper way to protect supply? (second supplier, contract, spare stock)", critical: true },
            { text: "How do we make better bikes? (design, gears)", critical: false, coach: [["gus", "Lovely bikes. The question is the supplier."]] },
            { text: "Should we also buy a chain of bike shops? (selling direct)", critical: false, coach: [["gus", "A different deal at the other end of the Belt."]] },
            { text: "How is steel priced around the world? (ore, mills)", critical: false, coach: [["gus", "Interesting, but it doesn't decide this deal."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What problem are we solving?", ok: true },
            { text: "Does the deal pay back?", partial: true, reply: [["gus", "That's the test, but first know what the deal is meant to fix."]] },
            { text: "Is there a cheaper way to protect supply?", reply: [["gus", "Alternatives come once you know the problem and the deal."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "A cheaper backup fixes the stops better than buying", ok: true },
            { text: "Buy it: owning your supplier always makes your parts cheaper", reply: [["gus", "Only by the supplier's profit. And you pay $60M for that."]] },
            { text: "Don't buy: customers should never own their suppliers", reply: [["gus", "Sometimes it works. Run the numbers before ruling it out."]] },
        ],
    },
    data: {
        card: "Tubeco earns $5M a year. A 3-week stop cost Spokesmith $3M, and stops come about once every 3 years. A second tube supplier would cost $0.5M a year more.",
        options: [
            { text: "Buying pays back too slowly for the board. A second supplier fixes stops for far less.", ok: true },
            { text: "Tubeco makes $5M a year, so the $60M comes back in about 8 years. Just inside the target.", reply: [["gus", "$60M over $5M a year is 12 years, not 8."]] },
            { text: "A stop costs $3M, so the deal pays back fast from the stops it avoids alone.", reply: [["gus", "One stop every 3 years is about $1M a year. Small next to $60M."]] },
        ],
    },
    math: {
        q: "Tubeco earns $5M a year, and owning it would also avoid one $3M stop every 3 years. How long until the $60M is paid back?",
        options: [{ text: "About 7.5 years" }, { text: "About 10 years", ok: true }, { text: "About 12 years" }],
    },
    close: {
        options: [
            {
                text: "Don't buy Tubeco. Its $5M profit plus about $1M a year of avoided stops pays back $60M in about 10 years, past the 8-year limit. Add a second supplier for $0.5M a year instead. The risk is a rival buying Tubeco, so sign a 3-year contract now.",
                ok: true,
            },
            {
                text: "Buy Tubeco. It earns $5M a year and each stop costs $3M, so the $60M pays back in about 7.5 years, inside the 8-year limit. The risk is Tubeco's other customers leaving, so promise them steady prices and first pick of tubes for 3 years.",
                reply: [["gus", "$3M a stop, but only one stop every 3 years. That's $1M a year, so 10 years."]],
            },
            {
                text: "Don't buy Tubeco, and don't add a supplier either. Stops only come about once every 3 years, so the cheapest plan is to wait the next one out. The risk is another stop, so keep a few extra tubes in the warehouse.",
                reply: [["gus", "A stopped line still pays its workers and rent. $0.5M a year of backup beats a $3M stop."]],
            },
        ],
        after: [["barnaby", "No pet supplier."], ["wren", "Two suppliers. If one runs dry, the line keeps rolling."], ["barnaby", "Like a spare tire. For tubes."]],
    },
    partner: [["barnaby", "What if the second supplier's tubes are worse?"], ["wren", "Start them on a small share, and test their tubes before the big orders."]],
    hints: ["Barnaby wants to buy his way out of a bad three weeks.", "What does the deal fix, and does it pay back in 8 years?", "How often do stops happen, and what's a backup supplier worth?"],
};

const machineHall: CaseData = {
    id: "machine_hall",
    brief: {
        company: "Clatterbox Toys",
        text: "Your client is Clatterbox Toys, which makes wind-up tin robots. Its plant could make 1M robots a year but makes only 500,000. A big store, Gigglemart, wants 100,000 robots at $8 each, below the usual $12 price. The owner must answer Gigglemart this week, and has asked whether to take the order.",
    },
    host: "okafor",
    title: "The Machine Hall",
    caseType: "Pricing",
    prompt: [
        ["okafor", "Gigglemart wants a hundred thousand robots at eight dollars. Each robot costs us ten dollars to make!"],
        ["okafor", "I'm not paying two dollars a robot to give them away."],
        ["wren", "Where does the ten dollars come from?"],
        ["okafor", "The accountant. He's very confident. He also wears two watches."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to take Gigglemart's order", ok: true },
                { text: "find how to raise the usual $12 price for every store", reply: [["gus", "One order on the table. Stay on Gigglemart."]] },
                { text: "decide whether to build a second plant for more robots", reply: [["okafor", "We're using half of this one!"], ["gus", "Exactly. No new plant."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "the extra profit the order adds to the whole plant", ok: true },
                { text: "profit per robot on the order, using the accountant's cost", reply: [["gus", "That cost includes machines you pay for anyway. Look at the whole plant."]] },
                { text: "the number of robots the plant makes in a year", reply: [["gus", "Busy machines are nice. Profit is the point."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "by the end of this week", ok: true },
                { text: "before the holiday season", reply: [["okafor", "Gigglemart wants an answer this week!"], ["gus", "Listen for the deadline."]] },
                { text: "within the next 12 months", reply: [["gus", "The order is on the table now. He said this week."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you need to decide this week whether Gigglemart's order of 100,000 robots at $8 adds profit to the whole plant."],
        ["okafor", "And whether the accountant may keep both watches."],
    ],
    lanterns: [
        { q: "What's in the $10 cost?", useful: true, reply: [["okafor", "Six dollars of tin, springs and labor for each robot. Four dollars is its share of the machines and the building."]] },
        { q: "What do the machines cost?", useful: true, reply: [["okafor", "$2M a year. Rent, loans, upkeep. Running or not."]] },
        { q: "Would our usual stores notice?", useful: true, reply: [["okafor", "If they see our robots cheaper at Gigglemart, they'll want $8 too."]] },
        { q: "How does a wind-up robot work?", useful: false, reply: [["okafor", "Spring goes in, robot goes clank."], ["gus", "Charming. Doesn't price the order."]] },
        { q: "Do kids still like tin robots?", useful: false, reply: [["gus", "Gigglemart wants 100,000. Someone likes them."]] },
        { q: "Should I just say yes?", useful: false, reply: [["okafor", "Should you?!"], ["gus", "Ask for facts, not for the answer."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Does the order pay for itself? (tin, springs and labor per robot vs $8)", critical: true },
            { text: "Do we have room on the line? (spare machines, overtime, the busy season)", critical: true },
            { text: "Will it hurt our usual sales? (stores asking for $8, robots side by side)", critical: true },
            { text: "What else can the deal include? (a special model, its own box, a longer order)", critical: true },
            { text: "How do we cut the $10 cost per robot? (cheaper tin)", critical: false, coach: [["gus", "A cost project. Today it's yes or no on one order."]] },
            { text: "Should we make robot dogs too? (new products)", critical: false, coach: [["okafor", "Ooh."], ["gus", "Later. One order first."]] },
            { text: "Who runs Gigglemart? (their bosses, their stores)", critical: false, coach: [["gus", "Nice to know. It doesn't tell you if the order pays."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Does the order pay for itself?", ok: true },
            { text: "Do we have room on the line?", partial: true, reply: [["gus", "Important, but first see if the order makes money at all."]] },
            { text: "What else could the deal include?", reply: [["gus", "Terms come last, once you know the order is worth it."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Machines cost the same anyway, so $8 beats the extra cost", ok: true },
            { text: "$8 is below the $10 cost, so every robot in the order loses $2", reply: [["gus", "Part of that $10 is machines you pay for whether you make the robots or not."]] },
            { text: "Say yes to any order at all that keeps the machines busy", reply: [["gus", "Busy at a loss is still a loss. Check the extra cost first."]] },
        ],
    },
    data: {
        card: "Each robot needs $6 of tin, springs and labor. The machines cost $2M a year, spread over 500,000 robots: $4 each. The plant could make 1M robots a year.",
        options: [
            { text: "An extra robot costs $6, so $8 earns $2 each, and there's room for all of them.", ok: true },
            { text: "Spread over 600,000 robots, a robot still costs $9.33. That's still a loss at $8.", reply: [["gus", "The $2M doesn't grow with the order. Judge it by the extra cost, $6."]] },
            { text: "The plant is half idle, so any price above zero is better than nothing.", reply: [["gus", "Any price above $6, not above zero. Below $6, each robot loses money."]] },
        ],
    },
    math: {
        q: "Each extra robot costs $6 to make and Gigglemart pays $8. How much profit do 100,000 robots add?",
        options: [{ text: "$200K", ok: true }, { text: "-$200K" }, { text: "$800K" }],
    },
    close: {
        options: [
            {
                text: "Take the order. Each robot costs $6 more to make and sells for $8, so 100,000 robots add $200K on half-idle machines. Make it a Gigglemart-only model in its own box, so usual stores keep paying $12. The risk is others asking for $8, so keep it to one season.",
                ok: true,
            },
            {
                text: "Turn it down. Each robot costs $10 to make, so selling 100,000 at $8 loses $2 each, or $200K in total. Counter at $11, just under the usual $12 price, and walk away if Gigglemart says no. The risk is losing a big store, so offer faster delivery.",
                reply: [["gus", "$4 of that $10 is machines you pay for anyway. The order adds $200K, it doesn't lose it."]],
            },
            {
                text: "Take the order and offer the same $8 price to every store. The plant is half idle, so more robots spread the $2M of machine costs and lower the cost of each one. The risk is a thinner margin per robot, so make it up with bigger orders.",
                reply: [["gus", "Then the usual stores stop paying $12. That's $4 lost on every robot you already sell."]],
            },
        ],
        after: [["okafor", "So the two-watch accountant was..."], ["wren", "Right about the average robot. Wrong about the extra one."], ["okafor", "He may keep one watch."]],
    },
    partner: [["okafor", "What if Gigglemart orders again next year?"], ["wren", "Fine, while the machines have room. If they fill up, the price has to cover the machines too."]],
    hints: ["Okafor is about to say no because of one number.", "Which costs grow with the order, and which are paid anyway?", "The machines cost $2M a year, busy or idle."],
};

const warehouse: CaseData = {
    id: "warehouse",
    brief: {
        company: "Brollyworks",
        text: "Your client is Brollyworks, an umbrella maker. Its profit fell from $12M to $4M in two years, even though sales held steady. Last year the plant won a prize for keeping its machines 95% busy. The CEO wants profit back to $12M within 18 months, and has asked what went wrong.",
    },
    host: "quill",
    title: "The Warehouse",
    caseType: "Profitability",
    prompt: [
        ["quill", "Our machines have never been busier! We won a trophy! It's shaped like an umbrella!"],
        ["quill", "And somehow we're making less money."],
        ["wren", "Where do all the umbrellas go?"],
        ["quill", "Into the warehouse. And the hallway. And, since Tuesday, my office."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find why profit fell while sales held, and fix it", ok: true },
                { text: "find how to sell more umbrellas over the next year", reply: [["gus", "Sales held steady. Selling more may not fix what broke."]] },
                { text: "find how to keep the machines even busier than 95%", reply: [["quill", "A hundred percent!?"], ["gus", "Busy might be the problem."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit, back to $12M", ok: true },
                { text: "machines kept at least 95% busy", reply: [["gus", "That won the trophy. It didn't earn the money."]] },
                { text: "umbrellas made each year", reply: [["quill", "We make loads!"], ["gus", "Making isn't selling."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within 18 months", ok: true },
                { text: "by the next rainy season", reply: [["gus", "The CEO said 18 months, rain or shine."]] },
                { text: "within 5 years", reply: [["gus", "The CEO said 18 months."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So profit fell from $12M to $4M while sales held, and you want to know why, and how to get back to $12M within 18 months."],
        ["quill", "And how to get my office back."],
    ],
    lanterns: [
        { q: "How much stock is in the warehouse?", useful: true, reply: [["quill", "$40M of umbrellas. Two years ago it was $8M. We rented a second warehouse."]] },
        { q: "What happens to old umbrellas?", useful: true, reply: [["quill", "Last year's colors go out of style. We sell them at half price, or throw them out."]] },
        { q: "How do you plan what to make?", useful: true, reply: [["quill", "Plan? We run the machines all day and hope it rains."]] },
        { q: "Do umbrellas work in wind?", useful: false, reply: [["quill", "Briefly."], ["gus", "Doesn't explain the profit."]] },
        { q: "What's the best umbrella color?", useful: false, reply: [["quill", "Yellow! Wait, that's last year's."], ["gus", "A clue, but ask for the facts behind it."]] },
        { q: "How do rival umbrellas price?", useful: false, reply: [["gus", "Sales held. Prices aren't what moved."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Is it revenue or costs? (sales, prices vs storage, markdowns, write-offs)", critical: true },
            { text: "Why is stock piling up? (making vs selling, planning, the busy-machines prize)", critical: true },
            { text: "What does all that stock cost? (warehouse rent, half-price sales, old styles)", critical: true },
            { text: "How do we make only what sells? (plan to orders, smaller batches, a new prize)", critical: true },
            { text: "How do we sell more umbrellas? (ads, new stores)", critical: false, coach: [["gus", "Sales didn't fall. Selling more doesn't explain the drop."]] },
            { text: "Should we build a bigger warehouse? (more space)", critical: false, coach: [["gus", "That's paying more to store the problem."]] },
            { text: "How do the machines work? (stitching, frames)", critical: false, coach: [["quill", "Beautifully!"], ["gus", "They work too well, if anything."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Is it revenue or costs?", ok: true },
            { text: "Why is stock piling up?", partial: true, reply: [["gus", "Probably it, but first prove the drop is on the cost side."]] },
            { text: "How do we make only what sells?", reply: [["gus", "That's a fix. Diagnose first."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The plant makes more than it sells, and storing it eats the profit", ok: true },
            { text: "Prices fell, so each umbrella earns less than it did two years ago", reply: [["gus", "Sales held. Look at what grew instead."]] },
            { text: "The machines got slower, so each umbrella costs more to make", reply: [["quill", "They're 95% busy!"], ["gus", "Speed isn't the issue. Where the umbrellas go is."]] },
        ],
    },
    data: {
        card: "Stock grew from $8M to $40M. Holding stock costs about 25% of its value a year: rent, insurance, half-price sales and umbrellas thrown out. Sales are flat at $100M.",
        options: [
            { text: "Stock grew five times while sales didn't move. Holding all that extra explains the drop.", ok: true },
            { text: "Stock is worth $40M, so sell it all at half price and bring in $20M. Problem solved.", reply: [["gus", "A one-time fire sale. If the plant keeps overmaking, the pile comes back."]] },
            { text: "Holding stock costs 25% of $40M, which is $10M. That's more than the whole drop.", reply: [["gus", "The old $8M cost money two years ago too. Count only the growth."]] },
        ],
    },
    math: {
        q: "Stock grew from $8M to $40M, and holding stock costs 25% of its value a year. How much more does it cost each year now?",
        options: [{ text: "$2M" }, { text: "$8M", ok: true }, { text: "$10M" }],
    },
    close: {
        options: [
            {
                text: "Profit fell because the plant makes more than it sells, and holding $32M of extra stock costs about $8M a year, the whole drop. Make to orders, sell off old stock steadily, and reward on-time orders, not busy machines. The risk is a rainy spell, so keep a small safety stock.",
                ok: true,
            },
            {
                text: "Profit fell because prices are too low. Raise prices 10% on $100M of sales to add $10M a year, more than the whole drop, and keep the machines 95% busy so there's stock ready for the rise. The risk is buyers going elsewhere, so start with the bestsellers.",
                reply: [["gus", "Prices didn't move. Stock did. And more stock is the problem."]],
            },
            {
                text: "Profit fell because the plant ran out of room. Build one big warehouse so we stop renting a second one, and keep the machines 95% busy so every umbrella is ready when it rains. The risk is the cost of building, so borrow the money while rates are low.",
                reply: [["gus", "A bigger warehouse stores the problem. Old styles still go out of fashion."]],
            },
        ],
        after: [["quill", "So the trophy..."], ["wren", "Was for the wrong thing."], ["quill", "I'm turning it into an umbrella stand. We'll need fewer."]],
    },
    partner: [["quill", "What if a huge storm comes and we have nothing?"], ["wren", "Keep a small safety stock of the bestsellers, and make more as the orders come in."]],
    hints: ["Quill's machines are busy. Where do the umbrellas go?", "Revenue or costs? Only one of them moved.", "What does it cost to keep an umbrella on a shelf for a year?"],
};

export const world: WorldDef = {
    id: "manufacturing",
    placeDefs: {
        manufacturing: {
            id: "manufacturing",
            bg: "room_industry_manufacturing",
            title: "The Shipping Dock",
            wrenX: 240,
            gusX: 400,
            host: { speaker: "helga", key: "char_helga_closed", x: 1000 },
            formulas: true,
            props: [],
        },
        hopper: {
            id: "hopper",
            bg: "room_manufacturing_hopper",
            title: "The Hopper",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1040 },
            caseId: "hopper",
            props: [],
            doneLines: [["barnaby", "Two tube suppliers, zero pets. The line hasn't stopped once."]],
        },
        machine_hall: {
            id: "machine_hall",
            bg: "room_manufacturing_machine_hall",
            title: "The Machine Hall",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "okafor", key: "char_okafor_closed", x: 1040 },
            caseId: "machine_hall",
            props: [],
            doneLines: [["okafor", "Gigglemart's robots come in a green box. Our usual stores never noticed."]],
        },
        warehouse: {
            id: "warehouse",
            bg: "room_manufacturing_warehouse",
            title: "The Warehouse",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "quill", key: "char_quill_closed", x: 1040 },
            caseId: "warehouse",
            props: [],
            doneLines: [["quill", "Half the shelves are empty now. I've never been so happy to see nothing."]],
        },
    },
    cases: { hopper, machine_hall: machineHall, warehouse },
    rooms: ["world_manufacturing_map", "manufacturing_hopper", "manufacturing_machine_hall", "manufacturing_warehouse"],
    industry: "manufacturing",
    name: "Sprocket Valley",
    tagline: "The Belt: materials in, money out",
    map: "room_world_manufacturing_map",
    hq: "manufacturing",
    places: ["hopper", "foundry", "machine_hall", "warehouse"],
    areas: {
        manufacturing: {
            what: "the end of the Belt, where products ship and the money comes in",
            label: [1050, 1000],
            outline: [[1255, 915], [1450, 840], [1630, 800], [1850, 790], [1895, 900], [1890, 1050], [1600, 1053], [1255, 980]],
        },
        hopper: {
            what: "station one: raw materials pour in",
            label: [250, 110],
            outline: [[400, 140], [660, 125], [680, 80], [730, 85], [740, 300], [860, 330], [850, 395], [400, 375]],
        },
        foundry: {
            what: "station two: hot metal becomes parts, or scrap",
            label: [1000, 110],
            outline: [[1170, 240], [1340, 200], [1350, 170], [1520, 60], [1680, 60], [1750, 240], [1740, 440], [1360, 415], [1170, 340]],
        },
        machine_hall: {
            what: "station three: machines that cost the same, busy or idle",
            label: [300, 720],
            outline: [[250, 390], [620, 390], [620, 560], [690, 600], [690, 655], [250, 640]],
        },
        warehouse: {
            what: "station four: finished products wait for a buyer",
            label: [1780, 560],
            outline: [[1150, 640], [1300, 590], [1560, 600], [1560, 720], [1630, 730], [1630, 790], [1260, 815], [1150, 760]],
        },
    },
    intro: [
        ["helga", "Wren! Gus! Welcome to Sprocket Valley. I'm Helga, boss of the Belt."],
        ["helga", "See that conveyor winding across the valley? Stuff goes in at one end and products come out here, at the Dock."],
        ["gus", "And where does the money come in?"],
        ["helga", "Only here, at the very end, when a product ships and someone pays for it."],
        ["helga", "Every stop before that costs money: materials, machines, people, shelves. A factory wins by turning cost into products, with nothing wasted, idle or waiting."],
        ["helga", "Friday is Ship Day. The Duke buys the whole valley's output, if every station is running. Right now, none of them are."],
        ["gus", "Then we follow the Belt from the start. Click each station on the map, in order."],
    ],
    lessons: {
        hopper: [
            ["barnaby", "First stop, the Hopper! Raw materials go in here. Steel, rubber, the odd log."],
            ["barnaby", "Materials are often a factory's biggest cost. You pay for every bit, whether it ends up in a bike or not."],
            ["gus", "And if the Hopper runs empty?"],
            ["barnaby", "The whole Belt stops. Workers still get paid, machines still cost rent, and nothing comes out the end."],
        ],
        foundry: [
            ["fizz", "Second stop, the Foundry! Metal goes in hot and comes out as parts."],
            ["fizz", "Here's the trick. Every part in the scrap bin was already paid for: metal, machine time, labor. All of it, clang."],
            ["gus", "So making fewer bad parts is as good as making more good ones."],
            ["fizz", "Better. You don't need a single new customer."],
        ],
        machine_hall: [
            ["okafor", "Third stop, the Machine Hall. These machines cost the same every year, busy or idle. Those are fixed costs."],
            ["okafor", "The tin and springs in each robot cost more with every robot we make. Those are variable costs."],
            ["okafor", "Make more robots on the same machines, and each one carries less of the machine cost. That's why idle machines hurt."],
            ["gus", "So a factory wants its machines busy."],
            ["okafor", "Busy making things that sell. Ask the Warehouse about that."],
        ],
        warehouse: [
            ["quill", "Fourth stop, the Warehouse. Finished umbrellas wait here until someone buys them."],
            ["quill", "Waiting isn't free. Stock takes up space, needs insurance and goes out of style."],
            ["quill", "And every umbrella on a shelf is cash we spent and haven't gotten back."],
            ["gus", "So the machines should run as fast as things sell, not faster."],
        ],
    },
    ready: [
        ["helga", "Every station's rolling! The Duke's trucks are backing up to the Dock. Ship Day is on."],
        ["gus", "Click Helga when you're ready to pitch the whole Belt."],
    ],
    finale: {
        title: "Ship Day",
        intro: [
            ["narrator", "Trucks line up at the Dock. The Belt hums. The Duke steps down from the first truck."],
            ["duke", "Four stations. Four pitches. One sentence each. Then I sign for the lot."],
        ],
        steps: [
            {
                caseId: "hopper",
                ask: [["duke", "The Hopper. Is Spokesmith buying its tube supplier?"]],
                options: [
                    { text: "No. A second supplier for $0.5M a year keeps the line from stopping.", ok: true },
                    { text: "Yes. Owning Tubeco for $60M means the tubes can never run out.", reply: [["duke", "Ten years to pay back?"], ["gus", "The board said 8. A backup supplier is far cheaper."]] },
                    { text: "No, and it just waits out the next stop. They only come every 3 years.", reply: [["duke", "A stopped line still costs money."], ["gus", "$3M a stop. The backup is cheaper."]] },
                ],
            },
            {
                caseId: "foundry",
                ask: [["duke", "The Foundry. How does Fizzwick take out 10%?"]],
                options: [
                    { text: "Halve scrap and lift OEE from 60% to 70%, without touching locked materials.", ok: true },
                    { text: "Reopen the materials contract, since materials are half the cost.", reply: [["duke", "Locked, I hear."], ["fizz", "By contract! I keep telling people!"]] },
                    { text: "Cut 40% of the labor and run the line with a smaller crew.", reply: [["duke", "And the deliveries?"], ["gus", "Late. That was off-limits."]] },
                ],
            },
            {
                caseId: "machine_hall",
                ask: [["duke", "The Machine Hall. Did Clatterbox really sell robots below cost?"]],
                options: [
                    { text: "Below average cost, above extra cost: $8 for robots that cost $6 more to make.", ok: true },
                    { text: "No. It turned the order down, since each robot costs $10.", reply: [["duke", "And left $200K on the table?"], ["gus", "The machines cost the same either way."]] },
                    { text: "Yes, and now it sells at $8 to every store, to keep machines busy.", reply: [["duke", "Then nobody pays $12."], ["okafor", "Not even my mother."]] },
                ],
            },
            {
                caseId: "warehouse",
                ask: [["duke", "The Warehouse. Why should I trust Brollyworks again?"]],
                options: [
                    { text: "It now makes what sells, saving the $8M a year that stock was costing.", ok: true },
                    { text: "Its machines are 95% busy. Nobody makes umbrellas faster.", reply: [["duke", "Into a full warehouse?"], ["gus", "Busy making stock nobody ordered."]] },
                    { text: "It's building a bigger warehouse to hold all its umbrellas.", reply: [["duke", "A bigger box for the same problem."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole Belt together?",
            options: [
                { text: "Money only comes in at the end, so every station wins by turning cost into sold products with nothing wasted, idle or waiting.", ok: true },
                { text: "Keep every machine busy all the time, because busy machines always make every product cheaper.", reply: [["duke", "And who buys them?"], ["quill", "Not my office. My office is full."]] },
                { text: "Cut the price at every station along the Belt, so the products are cheaper and sell faster.", reply: [["duke", "Then who pays for the machines?"], ["helga", "Not the Belt. The Belt has no wallet."]] },
            ],
        },
        outro: [
            ["duke", "Materials in, products out, nothing wasted on the way. Load the trucks."],
            ["narrator", "The whistle blows. The Belt rolls, and the first trucks pull away from the Dock."],
            ["helga", "Sprocket Valley ships! Come back any time. The Belt never stands still for long."],
        ],
    },
};
