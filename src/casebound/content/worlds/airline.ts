import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Hubbub Isles, the Airline world. Its quirk: airlines fly hub and spoke, so the map is a wheel of islands, the hub
 * in the middle (Okafor's control tower) and four spoke islands joined to it by flight paths. The lesson riding along
 * every spoke: a seat is perishable (empty when the door closes, it earns nothing ever), and planes, fuel and crew
 * cost about the same full or empty, so airlines live by filling seats at the right price. One case per spoke, in
 * story order: Palm Strip (market entry: a new route fed by the hub), Runway Row (pricing by segment; moved in from
 * the Undercase, its place and case stay in places.ts and cases.ts), the Fuel Farm (cost: fuel is the biggest bill),
 * Gridlock Field (M&A: buying an airline for its slots at a full airport). Cases are original, written for the game.
 */

const palmStrip: CaseData = {
    id: "palm_strip",
    brief: {
        company: "Gullwing Air",
        text: "Your client is Gullwing Air, an airline that flies every route through its hub. It is thinking about adding one daily flight from the hub to Palm Key, a small beach island no airline serves today. The CEO wants the route to make a profit in its first year, and has asked whether to launch it.",
    },
    host: "barnaby",
    title: "Palm Strip",
    caseType: "Market entry",
    prompt: [
        ["barnaby", "Palm Key has no flights at all! Just a slow ferry and a very tired pelican. And sunshine. Actual sunshine!"],
        ["wren", "Would people fly there?"],
        ["barnaby", "Everyone! Probably! I counted the pelican twice."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to launch the daily flight to Palm Key", ok: true },
                { text: "find how to fill more seats on Gullwing's routes today", reply: [["gus", "Those routes are fine. The question is the new one."]] },
                { text: "decide whether to build a bigger airport on Palm Key", reply: [["barnaby", "We fly planes. We don't pour runways."], ["gus", "Stay on the route."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit on the new route", ok: true },
                { text: "passengers flown to Palm Key", reply: [["gus", "Lots of passengers at a loss is still a loss. The CEO said profit."]] },
                { text: "Gullwing's share of all trips to the island", reply: [["gus", "Share of what? The ferry? The CEO asked about profit."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "in the route's first year", ok: true },
                { text: "on the very first flight", reply: [["gus", "New routes start slow. The CEO gave it a year."]] },
                { text: "over the next ten years", reply: [["gus", "Too long. The CEO wants a profit in year one."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether a daily flight from the hub to Palm Key makes a profit in its first year."],
        ["barnaby", "And whether I can work there. In the sun. Without my umbrella."],
    ],
    lanterns: [
        { q: "What does one flight cost to fly?", useful: true, reply: [["barnaby", "Fuel, crew, the plane and airport fees. Almost the same whether it's full or empty."]] },
        { q: "Who would fly to Palm Key?", useful: true, reply: [["barnaby", "Islanders and tourists. And people from our other routes, who'd change planes at the hub."]] },
        { q: "How else do people get there?", useful: true, reply: [["barnaby", "The ferry. Six hours, and the pelican rides free."]] },
        { q: "What's the weather like on Palm Key?", useful: false, reply: [["barnaby", "Glorious."], ["gus", "Lovely for Barnaby. It doesn't tell us if the route pays."]] },
        { q: "How do planes stay up?", useful: false, reply: [["gus", "Wings and confidence. Not what we're here for."]] },
        { q: "Should we launch it?", useful: false, reply: [["barnaby", "You tell me. You're the consultant."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Does a flight make money? (cost per flight, fare, seats to fill to break even)", critical: true },
            { text: "Is there enough demand? (islanders, tourists, people connecting at the hub)", critical: true },
            { text: "Who else could take the travelers? (the ferry, rival airlines)", critical: true },
            { text: "Can we run it? (a free plane, crew, a gate on Palm Key, seasons)", critical: true },
            { text: "Should we build a hotel on Palm Key? (rooms, beach)", critical: false, coach: [["gus", "Different business. We sell seats, not beds."]] },
            { text: "How do we cut fares on every route? (sales)", critical: false, coach: [["gus", "That's the old routes. Stay on the new one."]] },
            { text: "What's Palm Key's history? (pirates, coconuts)", critical: false, coach: [["barnaby", "Pirates!"], ["gus", "Fun. Doesn't fill a seat."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Does a flight make money?", ok: true },
            { text: "Is there enough demand?", partial: true, reply: [["gus", "Enough compared with what? Find how many seats you need to fill first."]] },
            { text: "Can we run it?", reply: [["gus", "Decide whether it pays before planning the crew."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Launch, if hub connections fill enough seats to break even", ok: true },
            { text: "Launch: an island with no flights at all is a sure thing", reply: [["gus", "No flights might mean no demand. Check how many seats you'd fill."]] },
            { text: "Don't launch: a small island can't fill a plane every day", reply: [["gus", "On its own, maybe. But the hub sends people from every other route."]] },
        ],
    },
    data: {
        card: "A flight costs $12,000 to fly, full or empty. The plane has 100 seats and fares average $200. About 40 islanders and tourists would fly each day, plus about 30 people connecting at the hub.",
        options: [
            { text: "Locals fill 40%, short of the 60% needed. Hub connections bring it to 70%, so it works.", ok: true },
            { text: "Only 40 locals a flight is far below break-even, so the route loses money. Don't launch.", reply: [["gus", "You forgot the 30 connecting at the hub. That's what a hub is for."]] },
            { text: "70 people at $200 is $14,000 a flight, so add a second daily flight and double it.", reply: [["gus", "Then the same 70 people split across two planes, each 35% full."]] },
        ],
    },
    math: {
        q: "A flight costs $12,000 to fly. The plane has 100 seats and the average fare is $200. What share of seats must be filled to break even?",
        options: [{ text: "40%" }, { text: "60%", ok: true }, { text: "80%" }],
    },
    close: {
        options: [
            {
                text: "Launch one daily flight. It breaks even at 60% full, and islanders plus hub connections fill about 70%, so each flight earns about $2,000. The risk is quiet winters, so fly fewer days then.",
                ok: true,
            },
            {
                text: "Don't launch. Only about 40 islanders and tourists would fly each day, so planes would be 40% full, under the 60% needed to break even. The risk is a rival taking the island first, so look again next year.",
                reply: [["gus", "You left out the hub. Thirty more people a day change planes there to get to Palm Key."]],
            },
            {
                text: "Launch with a bigger 180-seat plane, so every traveler fits and there's room to grow. Fares of $200 on a bigger plane bring in more, and the risk of empty seats is small with no other flights.",
                reply: [["gus", "Same 70 people, bigger plane. It would fly under 40% full and lose money every day."]],
            },
        ],
        after: [["barnaby", "One flight a day, filled from the hub."], ["barnaby", "The pelican will have to buy a ticket."]],
    },
    partner: [["barnaby", "What if the tourists stay home in winter?"], ["wren", "Then we fly fewer days, so the flights that go still pass 60% full."]],
    hints: ["Barnaby counted the pelican twice.", "First find how full a flight must be to break even. Then count who would fly.", "Who changes planes at the hub?"],
};

const fuelFarm: CaseData = {
    id: "fuel_farm",
    brief: {
        company: "Puffin Airways",
        text: "Your client is Puffin Airways, an airline whose fuel bill jumped this year. Fuel now costs it $300M a year, its biggest cost. The CFO wants to cut $25M a year from costs within one year, without cutting any flights or safety, and has asked where to find it.",
    },
    host: "helga",
    title: "The Fuel Farm",
    caseType: "Cost reduction",
    prompt: [
        ["helga", "Fuel went up. Again. I have a plan: we cut the pilots' snacks."],
        ["wren", "How much do the snacks cost?"],
        ["helga", "Forty thousand a year. I have checked. Twice. With a calculator and a frown."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find $25M a year of cost cuts", ok: true },
                { text: "raise fares to pay for the bigger fuel bill", reply: [["gus", "That's revenue. The CFO asked to cut costs."]] },
                { text: "find which routes to stop flying", reply: [["helga", "No cutting flights. The CFO was very clear. I was there. Frowning."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "yearly cost savings, flights still flying", ok: true },
                { text: "the price Puffin pays per gallon of fuel", reply: [["gus", "Puffin can't set the price of oil. It can set how much it burns."]] },
                { text: "the share of flights that land on time", reply: [["gus", "Nice to have. The CFO asked about cost."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "no cutting flights or safety", ok: true },
                { text: "no spending any money up front", reply: [["gus", "Nobody said that. Some savings need a little spending first."]] },
                { text: "every old plane must stay in the fleet", reply: [["gus", "Nobody said that either. The old planes might be the problem."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want $25M a year of cost cuts within one year, without cutting any flights or safety."],
        ["helga", "And the snacks?"],
        ["wren", "The snacks stay."],
    ],
    lanterns: [
        { q: "Which costs are biggest?", useful: true, reply: [["helga", "Fuel first. Then crew. Then the planes and airport fees."]] },
        { q: "Which planes burn the most fuel?", useful: true, reply: [["helga", "Our ten oldest. They are thirsty. Like me after a sauna."]] },
        { q: "What have other airlines tried?", useful: true, reply: [["helga", "They taxi on one engine and carry lighter food carts. Small things. They add up."]] },
        { q: "Why did oil prices go up?", useful: false, reply: [["gus", "Big world stuff. Puffin can't change it, only how much it burns."]] },
        { q: "Can we pay the crew less?", useful: false, reply: [["helga", "Then they stop flying, and we save nothing."], ["gus", "Crew is a big cost, but not a quick one to cut."]] },
        { q: "What color are the planes?", useful: false, reply: [["helga", "Puffin colors. Black and white, orange nose."], ["gus", "Paint doesn't burn fuel."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Where does the money go? (fuel, crew, planes, airport fees)", critical: true },
            { text: "Can every flight burn less fuel? (weight, taxiing, routes, clean engines)", critical: true },
            { text: "Which planes cost the most to fly? (old vs new, fuel per seat)", critical: true },
            { text: "What does each fix cost and save in a year? (up-front cost, payback)", critical: true },
            { text: "How do we raise fares? (fuel surcharges)", critical: false, coach: [["gus", "That's revenue. The CFO asked about costs."]] },
            { text: "Which flights should we cut? (weak routes)", critical: false, coach: [["helga", "No cutting flights!"], ["gus", "Off the table."]] },
            { text: "What will oil cost in ten years? (forecasts)", critical: false, coach: [["gus", "Nobody knows, and the target is one year away."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Where does the money go?", ok: true },
            { text: "Can every flight burn less fuel?", partial: true, reply: [["gus", "Probably. But check fuel is really the big lever first."]] },
            { text: "What does each fix cost and save in a year?", reply: [["gus", "You don't have any fixes yet. Find where the money goes."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Fuel is the big lever: fly lighter and swap the thirstiest planes", ok: true },
            { text: "Cut crew pay, since people cost almost as much as fuel does", reply: [["gus", "Crew can't be cut fast without strikes, and fuel is the bigger bill."]] },
            { text: "Wait for fuel prices to fall back, then nothing needs cutting", reply: [["helga", "Hope is not a plan. I have tried it. On my suitcases."]] },
        ],
    },
    data: {
        card: "Fuel costs $300M a year. Simple fixes (taxiing on one engine, lighter carts, clean engines) save 5% of all fuel. The 10 oldest planes burn $60M of fuel a year. Leased new ones would burn 25% less, for about what the old ones cost to keep.",
        options: [
            { text: "Simple fixes save $15M and new planes save $15M. Together that beats $25M.", ok: true },
            { text: "Simple fixes save $15M of fuel. That's quick and cheap, so call it done.", reply: [["gus", "That's $15M. The target is $25M."]] },
            { text: "New planes burn 25% less, so replace every plane and save $75M.", reply: [["gus", "Only the 10 oldest are a good swap. A whole new fleet costs billions."]] },
        ],
    },
    math: {
        q: "The 10 oldest planes burn $60M of fuel a year. New planes burn 25% less. How much fuel money would swapping them save each year?",
        options: [{ text: "$6M" }, { text: "$15M", ok: true }, { text: "$45M" }],
    },
    close: {
        options: [
            {
                text: "Cut $30M a year from fuel, beating the $25M goal. Taxi on one engine and fly lighter to save $15M now, and lease new planes for the 10 thirstiest to save $15M more. The risk is late deliveries, so order them now.",
                ok: true,
            },
            {
                text: "Cut $25M from crew costs. People are the second-biggest cost after fuel, so trim pay and staff on every flight. The risk is an angry crew, so explain that fuel left no choice and promise raises later.",
                reply: [["gus", "Crew cuts bring strikes, and fuel was the bigger lever. Fuel savings get there without the fight."]],
            },
            {
                text: "Add a fuel surcharge to every ticket to raise $25M a year, so costs stay put and passengers share the pain. The risk is losing price-sensitive travelers, so keep it small on leisure routes.",
                reply: [["gus", "That's revenue, not cost. The CFO asked for cost cuts."]],
            },
        ],
        after: [["helga", "Thirty million. And the snacks survive."], ["helga", "I will tell the pilots. They will cry. Happily."]],
    },
    partner: [["helga", "What if the new planes are late?"], ["wren", "The simple fixes still save $15M. We order early and keep the old planes until the new ones land."]],
    hints: ["Helga wants to cut the snacks.", "Where does the money go? Start with the biggest bill.", "Which planes burn the most fuel?"],
};

const gridlockField: CaseData = {
    id: "gridlock_field",
    brief: {
        company: "Bigsky Airways",
        text: "Your client is Bigsky Airways, a big airline. It wants to buy Hopscotch Air, a tiny airline, for $300M, mostly for its 20 daily takeoff and landing slots at Gridlock Field, a full airport with no new slots to give. Bigsky's board wants any deal to pay back within 10 years. The CEO has asked whether to buy.",
    },
    host: "quill",
    title: "Gridlock Field",
    caseType: "M&A",
    prompt: [
        ["quill", "Hopscotch has three little planes, one hangar and a goat that lives on the roof. I want all of it!"],
        ["wren", "Why buy them?"],
        ["quill", "Not for the goat. Mostly. For the slots! At Gridlock Field, a slot is rarer than a quiet baby on a night flight."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to buy Hopscotch Air for $300M", ok: true },
                { text: "find how to make Hopscotch's three planes profitable", reply: [["gus", "Bigsky wants the slots, not the little planes."]] },
                { text: "find a less crowded airport to fly to instead", reply: [["quill", "But Gridlock is where everyone wants to go!"], ["gus", "Stay on the deal."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "the profit the slots add, against the price", ok: true },
                { text: "the number of planes Bigsky owns", reply: [["gus", "More planes isn't the point. Bigsky would sell Hopscotch's."]] },
                { text: "Bigsky's share of all flights in the country", reply: [["gus", "Share is nice. The board asked whether the deal pays back."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "the deal must pay back within 10 years", ok: true },
                { text: "the deal must close by next week", reply: [["gus", "Nobody said next week. The board set a payback rule."]] },
                { text: "Bigsky must keep every Hopscotch route", reply: [["gus", "Nobody said that. The slots can fly Bigsky's own routes."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether buying Hopscotch for $300M, mostly for its slots at Gridlock Field, pays back within 10 years."],
        ["quill", "Yes! And the goat comes free, right?"],
    ],
    lanterns: [
        { q: "Why not ask the airport for new slots?", useful: true, reply: [["quill", "There are none. Every slot is taken, and airlines keep them for decades."]] },
        { q: "What would we fly in those slots?", useful: true, reply: [["quill", "Our big jets, full of business travelers and people connecting to our network. Not little propeller planes."]] },
        { q: "Would regulators allow the deal?", useful: true, reply: [["quill", "Maybe. We already have lots of slots there, so they might make us give a few back."]] },
        { q: "What's the goat's name?", useful: false, reply: [["quill", "Captain."], ["gus", "Good name. Doesn't change the price."]] },
        { q: "How big is the whole airline market?", useful: false, reply: [["gus", "Huge. The deal is about 20 slots at one airport."]] },
        { q: "Should we buy it?", useful: false, reply: [["quill", "YES."], ["gus", "Quill would buy the hangar door. Ask for facts."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What are the slots worth to Bigsky? (bigger planes, business travelers, connections)", critical: true },
            { text: "Does it pay back within 10 years? (price vs the extra profit each year)", critical: true },
            { text: "What could go wrong? (regulators taking slots back, merging two crews)", critical: true },
            { text: "Is there a cheaper way to get slots? (swaps, leases, other airlines selling)", critical: true },
            { text: "How do we make Hopscotch's little planes profitable? (routes, fares)", critical: false, coach: [["gus", "We'd sell those planes. It's the slots we want."]] },
            { text: "Should we build a new airport? (runways, terminals)", critical: false, coach: [["gus", "That takes decades. The board wants an answer now."]] },
            { text: "What is Hopscotch's brand worth? (logo, fans)", critical: false, coach: [["quill", "The goat has fans!"], ["gus", "Nobody's paying $300M for a logo."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What are the slots worth to Bigsky?", ok: true },
            { text: "Does it pay back within 10 years?", partial: true, reply: [["gus", "That's the test, but you need what the slots earn first."]] },
            { text: "What could go wrong?", reply: [["gus", "Risks come after you know whether the deal is any good."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Buy: slots at a full airport are scarce, and earn more in Bigsky's hands", ok: true },
            { text: "Don't buy: a three-plane airline is worth far less than $300M", reply: [["gus", "The planes are. The slots are worth more with Bigsky's jets in them."]] },
            { text: "Buy at any price, because slots at Gridlock never come up for sale", reply: [["gus", "Scarce doesn't mean priceless. It still has to pay back."]] },
        ],
    },
    data: {
        card: "Flown with Bigsky's big jets, each slot would earn $2M profit a year. Hopscotch has 20. Regulators may make Bigsky give 5 back.",
        options: [
            { text: "20 slots earn $40M a year, so it pays back in 7.5 years. Even with 5 given back, it's 10.", ok: true },
            { text: "$2M a slot is $40M a year, so the deal pays back in under 5 years. Easy yes, buy now.", reply: [["gus", "$300M divided by $40M a year is 7.5 years, not under 5."]] },
            { text: "If regulators take 5 slots back, the deal falls apart. Walk away before it starts.", reply: [["gus", "15 slots at $2M is $30M a year. That still pays back in 10 years."]] },
        ],
    },
    math: {
        q: "Hopscotch costs $300M. Its 20 slots would each earn Bigsky $2M profit a year. How many years to earn back the price?",
        options: [{ text: "5 years" }, { text: "7.5 years", ok: true }, { text: "15 years" }],
    },
    close: {
        options: [
            {
                text: "Buy Hopscotch for $300M. Its 20 slots earn Bigsky $40M a year with big jets, paying back in 7.5 years, inside the 10-year rule. The risk is regulators taking 5 slots, which still pays back in 10.",
                ok: true,
            },
            {
                text: "Don't buy. Hopscotch's three small planes and one hangar earn very little, so $300M is far more than the airline is worth. The risk is a rival buying it, so ask the airport for new slots instead.",
                reply: [["gus", "You valued the planes. The slots are the prize, and the airport has none to give."]],
            },
            {
                text: "Buy, and offer $500M to win fast, since slots at Gridlock never come up for sale and are worth whatever it takes. The risk is a bidding war, so make the big offer now and scare off every rival.",
                reply: [["gus", "At $500M it takes 12.5 years to pay back. That breaks the 10-year rule."]],
            },
        ],
        after: [["quill", "Twenty slots. Big jets. Paid back in 7.5 years."], ["quill", "And the goat?"], ["wren", "Ask the regulators."]],
    },
    partner: [["quill", "What if regulators want 10 slots back?"], ["wren", "Then it's $20M a year and 15 years to pay back. We'd walk away."]],
    hints: ["Quill wants the goat too.", "What are the slots worth in Bigsky's hands, and does that pay back the price?", "Price divided by extra profit a year: how many years?"],
};

export const world: WorldDef = {
    id: "airline",
    placeDefs: {
        airline: {
            id: "airline",
            bg: "room_airline_hq",
            title: "The Control Tower",
            wrenX: 240,
            gusX: 400,
            host: { speaker: "okafor", key: "char_okafor_closed", x: 1000 },
            formulas: true,
            props: [],
        },
        palm_strip: {
            id: "palm_strip",
            bg: "room_airline_palm_strip",
            title: "Palm Strip",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1040 },
            caseId: "palm_strip",
            props: [],
            doneLines: [["barnaby", "Seventy people a day, and not one umbrella among them."]],
        },
        fuel_farm: {
            id: "fuel_farm",
            bg: "room_airline_fuel_farm",
            title: "The Fuel Farm",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "helga", key: "char_helga_closed", x: 1040 },
            caseId: "fuel_farm",
            props: [],
            doneLines: [["helga", "The planes are lighter. The snacks are safe. I am almost smiling."]],
        },
        gridlock_field: {
            id: "gridlock_field",
            bg: "room_airline_gridlock_field",
            title: "Gridlock Field",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "quill", key: "char_quill_closed", x: 1040 },
            caseId: "gridlock_field",
            props: [],
            doneLines: [["quill", "Twenty slots! Big jets! The goat has been promoted to mascot."]],
        },
    },
    cases: { palm_strip: palmStrip, fuel_farm: fuelFarm, gridlock_field: gridlockField },
    rooms: ["world_airline_map", "airline_hq", "airline_palm_strip", "airline_fuel_farm", "airline_gridlock_field"],
    industry: "airline",
    name: "Hubbub Isles",
    tagline: "Hub and spoke: every seat flies through the hub",
    map: "room_world_airline_map",
    hq: "airline",
    places: ["palm_strip", "runway_row", "fuel_farm", "gridlock_field"],
    areas: {
        airline: {
            what: "the hub in the middle, where every spoke meets",
            label: [960, 720],
            outline: [[1408, 510], [1373, 565], [1275, 611], [1127, 642], [953, 653], [779, 642], [631, 611], [533, 565], [498, 510], [533, 455], [631, 409], [779, 378], [953, 367], [1127, 378], [1275, 409], [1373, 455]],
        },
        palm_strip: {
            what: "the sleepy spoke: a beach island with no flights yet",
            label: [1050, 1030],
            outline: [[1200, 800], [1350, 700], [1520, 640], [1700, 580], [1910, 580], [1910, 1000], [1500, 1040], [1220, 1000], [1180, 900]],
        },
        runway_row: {
            what: "the ticket spoke: same seat, different prices",
            label: [340, 470],
            outline: [[20, 330], [120, 240], [330, 195], [560, 190], [730, 250], [690, 330], [480, 395], [200, 400], [30, 390]],
        },
        fuel_farm: {
            what: "the fuel spoke: the biggest bill an airline pays",
            label: [300, 1010],
            outline: [[0, 580], [170, 570], [300, 610], [440, 690], [540, 780], [500, 860], [380, 920], [150, 930], [0, 900]],
        },
        gridlock_field: {
            what: "the crowded spoke: a full airport where slots are gold",
            label: [1560, 450],
            outline: [[1220, 260], [1240, 130], [1380, 60], [1700, 70], [1760, 200], [1830, 300], [1800, 380], [1550, 395], [1300, 380]],
        },
    },
    intro: [
        ["okafor", "Wren! Gus! Welcome to Hubbub Isles. I run the control tower, right here at the hub."],
        ["okafor", "At dawn, the Duke flies in to decide which airlines get his money. And every island has a problem."],
        ["gus", "Why is the whole map shaped like a wheel?"],
        ["okafor", "Hub and spoke! Planes fly from the little islands into the hub, and people change planes here to go anywhere."],
        ["okafor", "And one rule rules them all: a seat is perishable. When the door closes, an empty seat earns nothing. Ever."],
        ["okafor", "A plane costs about the same to fly full or empty. So airlines live or die by filling seats at the right price."],
        ["gus", "Then let's fly the spokes. Click an island on the map."],
    ],
    lessons: {
        palm_strip: [
            ["barnaby", "Welcome to Palm Strip! Sunshine! And here's the big airline secret: a seat is like a banana."],
            ["barnaby", "Once the door closes, an empty seat is gone forever. You can't sell it tomorrow."],
            ["barnaby", "The share of seats you fill is called load factor. Below a certain share, every flight loses money."],
            ["gus", "And a little island can borrow travelers from the hub. People from every other route can connect here."],
        ],
        runway_row: [
            ["plum", "Runway Row! Two people sit side by side on the same flight. One paid $90. One paid $600."],
            ["plum", "The business traveler booked yesterday and has to be there. The holiday traveler booked months ago and could go anywhere."],
            ["gus", "Same seat, different customer, different price. So airlines price by segment."],
        ],
        fuel_farm: [
            ["helga", "The Fuel Farm. Fuel and crew are an airline's two biggest costs. Together, about half of every ticket."],
            ["helga", "And once the schedule is set, the plane burns the fuel whether the seats are full or not."],
            ["gus", "So every empty seat still pays its share of fuel. Cutting the burn helps every flight."],
        ],
        gridlock_field: [
            ["quill", "Gridlock Field! The busiest airport around. Every takeoff and landing time, called a slot, is taken!"],
            ["quill", "Airlines keep slots for decades. The only way to get more is to buy an airline that has them!"],
            ["gus", "So at a full airport, the slot can be worth more than the plane."],
        ],
    },
    ready: [
        ["okafor", "Every spoke is flying! I can see the Duke's plane on the radar."],
        ["gus", "Click Okafor when you're ready to pitch the whole wheel."],
    ],
    finale: {
        title: "Wheels Down at Dawn",
        intro: [
            ["narrator", "The sun comes up over the hub. A shiny little jet lands. The Duke steps out with his checkbook."],
            ["duke", "Four islands. Four pitches. One sentence each. Make it fly."],
        ],
        steps: [
            {
                caseId: "palm_strip",
                ask: [["duke", "Palm Key. Why fly to an island with a ferry and a pelican?"]],
                options: [
                    { text: "One daily flight passes break-even, because the hub fills it to 70%.", ok: true },
                    { text: "A bigger 180-seat plane fits everyone who could ever want to go.", reply: [["duke", "And flies half empty?"], ["gus", "Empty seats earn nothing."]] },
                    { text: "Skip it. Forty locals a day can't fill a plane.", reply: [["duke", "What about the hub?"], ["gus", "The connections make it work."]] },
                ],
            },
            {
                caseId: "runway_row",
                ask: [["duke", "Tugboat Air wants higher fares. Do I back it?"]],
                options: [
                    { text: "Yes, on business-heavy routes, where travelers barely react to price.", ok: true },
                    { text: "Yes, 5% on every route, leisure included.", reply: [["duke", "And the holiday crowd?"], ["gus", "They're the ones who leave."]] },
                    { text: "No. Any fare rise loses passengers to rivals.", reply: [["duke", "Rivals raised theirs."], ["gus", "Business travelers stay."]] },
                ],
            },
            {
                caseId: "fuel_farm",
                ask: [["duke", "Puffin Airways says fuel is eating it alive. Your fix?"]],
                options: [
                    { text: "Fly lighter now and swap the 10 thirstiest planes: $30M a year saved.", ok: true },
                    { text: "Cut crew pay by $25M a year.", reply: [["duke", "And when they strike?"], ["gus", "Fuel was the bigger lever."]] },
                    { text: "Add a fuel surcharge to every ticket.", reply: [["duke", "That's not a cost cut."]] },
                ],
            },
            {
                caseId: "gridlock_field",
                ask: [["duke", "Bigsky wants $300M for a three-plane airline. Madness?"]],
                options: [
                    { text: "No: its 20 slots earn $40M a year and pay back in 7.5 years.", ok: true },
                    { text: "Yes. Three little planes aren't worth $300M.", reply: [["duke", "Who said anything about planes?"], ["gus", "It's the slots."]] },
                    { text: "No, and bid $500M to be sure of winning.", reply: [["duke", "My checkbook winces."], ["gus", "That's 12.5 years to pay back."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties all of Hubbub Isles together?",
            options: [
                { text: "A seat is perishable and flights cost the same full or empty, so fill them at the right price.", ok: true },
                { text: "The cheapest fare always wins, so whoever cuts prices most fills the most planes.", reply: [["duke", "And pays for fuel with what?"], ["okafor", "Full planes can still lose money."]] },
                { text: "Bigger planes are always better, because more seats means more tickets to sell.", reply: [["duke", "More seats, more empty seats."], ["gus", "Empty seats earn nothing."]] },
            ],
        },
        outro: [
            ["duke", "Fill the seats, price by who's flying, burn less fuel, and own the slots. I'm writing checks."],
            ["narrator", "Planes lift off from the hub in every direction, one down each spoke."],
            ["okafor", "Hubbub Isles is cleared for takeoff! Come back any time. There's always another flight."],
        ],
    },
};
