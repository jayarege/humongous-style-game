import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Aisle Isle, the Consumer & Retail world. Its quirk: everything you buy rides one long chain from the maker to your
 * cart, and your money rides back the other way, split at every stop. So the map is an island with a giant conveyor
 * belt, The Conveyor, winding past one stop per link: the brand maker (Abacus Heights: market sizing; moved in from
 * the Undercase), the warehouse (The Stockpile: operations, inventory turnover), the store shelf (Margin Market:
 * profitability, thin margins; moved in from the Undercase) and the checkout (Checkout Lane: growth, same-store
 * sales). The HQ is The Cart, a giant shopping cart. Moved-in places and cases stay in places.ts and cases.ts.
 * Cases are original, written for the game.
 */

const stockpile: CaseData = {
    id: "stock_depot",
    brief: {
        company: "Plum's Toy Barn",
        text: "Your client is Plum's Toy Barn, a chain of 40 toy stores. Its warehouse is overflowing, and its bank wants $20M of its loan paid back within 12 months. Shoppers who can't find the hit toys at the holidays go elsewhere. The CEO wants a plan.",
    },
    host: "plum",
    title: "The Stockpile",
    caseType: "Operations",
    prompt: [
        ["plum", "Our warehouse is so full, the forklift lives on the roof now."],
        ["wren", "What's in there?"],
        ["plum", "Toys! Last year's toys. The year before's. There's a yo-yo from 2009 that has seen things."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "turn $20M of extra stock back into cash", ok: true },
                { text: "borrow $20M more to pay the bank on time", reply: [["gus", "That swaps one loan for another. The cash is already sitting in the warehouse."]] },
                { text: "sell more toys at the holidays to grow revenue", reply: [["gus", "Sales are fine. The cash is stuck on the shelves."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "cash freed from stock, $20M", ok: true },
                { text: "total toy sales this year", reply: [["gus", "Plum asked for cash back, not more sales."]] },
                { text: "number of toys in the warehouse", reply: [["gus", "A $2 yo-yo isn't a $200 robot. Count the cash, not the toys."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "no empty shelves of best-sellers at the holidays", ok: true },
                { text: "no toy may be dropped from the range, even slow ones", reply: [["gus", "Plum never said that. Dropping slow toys may be the fix."]] },
                { text: "no discounts or clearance sales of any kind, ever", reply: [["gus", "Clearing old toys may need a sale. Only the best-sellers must stay in stock."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want $20M of cash back out of the warehouse within 12 months, without running out of best-sellers at the holidays."],
        ["plum", "And the forklift back on the ground."],
    ],
    lanterns: [
        { q: "How fast do toys leave the warehouse?", useful: true, reply: [["plum", "Some fly out in a week. Some have been here three years. The yo-yo has a pension."]] },
        { q: "How do rivals handle their stock?", useful: true, reply: [["plum", "Toy Rocket orders small batches every month. We order once a year, one giant pile."]] },
        { q: "Why order once a year?", useful: true, reply: [["plum", "The factory gives us 5% off for one big order. It felt like free money."]] },
        { q: "Which toy is your favorite?", useful: false, reply: [["plum", "The yo-yo. We've grown close."], ["gus", "That's a feeling, not data."]] },
        { q: "How big is the toy market?", useful: false, reply: [["gus", "We're not entering it. We're emptying a warehouse."]] },
        { q: "Should we just have a big sale?", useful: false, reply: [["gus", "That's an answer dressed up as a question."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What's stuck in the warehouse? (fast vs slow toys, how old, cash in each)", critical: true },
            { text: "How do we clear the slow stock? (sales, bundles, selling to discount stores)", critical: true },
            { text: "How do we order less at a time? (monthly orders, the 5% bulk discount)", critical: true },
            { text: "How do we keep best-sellers in stock? (forecasts, spare stock, fast reorders)", critical: true },
            { text: "Where can we rent more space? (a second warehouse)", critical: false, coach: [["gus", "More room for the problem. We want fewer toys sitting still."]] },
            { text: "Should we open more stores to sell the toys? (new towns)", critical: false, coach: [["gus", "New stores need even more stock. Wrong direction."]] },
            { text: "Should we raise toy prices? (price increases)", critical: false, coach: [["gus", "Pricier toys sit even longer. The question is stock, not price."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What's stuck in the warehouse?", ok: true },
            { text: "How do we clear the slow stock?", partial: true, reply: [["gus", "Find which toys are slow first, or you'll put the best-sellers on sale."]] },
            { text: "How do we order less at a time?", reply: [["gus", "That stops new piles. First find what's in the old pile."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Most of the cash sits in a few slow toys, piled up by yearly orders", ok: true },
            { text: "The warehouse is just too small for a busy chain of 40 stores", reply: [["gus", "Toy Rocket sells the same with far less stock."]] },
            { text: "Every toy is overstocked about the same, so cut every order", reply: [["gus", "Some toys fly out in a week. Cut those and the holiday shelves go bare."]] },
        ],
    },
    data: {
        card: "Plum's sells $120M of toys a year (at what it paid for them) and keeps $40M in stock. Toy Rocket turns its stock 6 times a year. 20% of Plum's toys hold 70% of the stock, and they sell slowly.",
        options: [
            { text: "Plum's turns its stock 3 times a year, half Toy Rocket's speed. The extra sits in a few slow toys.", ok: true },
            { text: "Plum's turns its stock about 6 times a year, the same as Toy Rocket. Stock isn't the problem here.", reply: [["gus", "$120M divided by $40M is 3, not 6. Plum's is half as fast."]] },
            { text: "Stock is a third of sales, so cut every toy order by a third and the warehouse empties out.", reply: [["gus", "That cuts the best-sellers too. The slow 20% hold most of the cash."]] },
        ],
    },
    math: {
        q: "Plum's sells $120M of toys a year. If it turned its stock 6 times a year, like Toy Rocket, how much stock would it hold?",
        options: [{ text: "$10M" }, { text: "$20M", ok: true }, { text: "$30M" }],
    },
    close: {
        options: [
            {
                text: "Free up $20M by turning stock 6 times a year, like Toy Rocket: $120M of sales needs only $20M of stock. Clear the slow 20% of toys with bundles, and order monthly, not yearly. The risk is holiday gaps, so keep spare best-sellers.",
                ok: true,
            },
            {
                text: "Free up $20M by cutting every toy order in half from now on, so stock falls fast across the whole range, just like Toy Rocket's. The risk is empty shelves, so check sales weekly and reorder any toy that runs low.",
                reply: [["gus", "Halving the best-sellers empties the holiday shelves. The slow 20% hold most of the cash."]],
            },
            {
                text: "Free up $20M by moving all $40M of stock to a cheaper warehouse outside town, and keep the 5% bulk discount on yearly orders. The risk is slower deliveries to stores, so add a second delivery truck.",
                reply: [["gus", "Cheaper rent saves a little. The $40M of toys is the cash that's stuck."]],
            },
        ],
        after: [["plum", "Monthly orders. Bundles. Goodbye, yo-yo."], ["narrator", "The yo-yo goes into a bundle with a kite. It looks happy."]],
    },
    partner: [["plum", "But we lose the 5% bulk discount!"], ["wren", "5% off doesn't pay for a toy that sits in a warehouse for three years."]],
    hints: ["Plum's warehouse is full, and the cash is stuck in it.", "Which toys are stuck, and why do new piles keep arriving?", "Sales divided by stock: how many times a year does it turn?"],
};

const checkoutLane: CaseData = {
    id: "checkout_lane",
    brief: {
        company: "Reelcraft",
        text: "Your client is Reelcraft, a chain of 50 arts-and-crafts stores selling $100M a year. Sales have been flat for two years. The CEO has set a target of $150M in sales, 3 years from now, and wants a plan.",
    },
    host: "reel",
    title: "Checkout Lane",
    caseType: "Growth",
    prompt: [
        ["reel", "Fifty stores! Glitter! Glue! Googly eyes! And sales haven't moved in two years."],
        ["reel", "So I'll open twenty-five more. More stores, more glitter, more sales."],
        ["gus", "Have you looked at the fifty you've got?"],
        ["reel", "They're very sparkly."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "grow sales from $100M to $150M", ok: true },
                { text: "open as many new stores as possible", reply: [["gus", "Stores are one way to grow. The goal is sales."]] },
                { text: "cut costs so the chain makes more money", reply: [["gus", "Reel asked about sales, not costs."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "total yearly sales, $150M", ok: true },
                { text: "number of stores, up to 75", reply: [["reel", "Seventy-five sounds great!"], ["gus", "That's Reel's plan, not his goal."]] },
                { text: "sales per square foot of store", reply: [["gus", "A good health check, but the target is total sales."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within 3 years", ok: true },
                { text: "by next holiday season", reply: [["gus", "He said 3 years. Don't rush the plan."]] },
                { text: "within 10 years", reply: [["reel", "I'll be all glitter by then."], ["gus", "He said 3."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want sales to grow from $100M to $150M within 3 years, and how to get there."],
        ["reel", "With glitter."],
        ["wren", "Optional."],
    ],
    lanterns: [
        { q: "Are shoppers coming less, or buying less?", useful: true, reply: [["reel", "Same number of shoppers. They buy less each trip. They look here, then buy online at home."]] },
        { q: "Where would the new stores go?", useful: true, reply: [["reel", "Mostly in the same towns, closer to our fans!"], ["gus", "Closer to your own stores, too."]] },
        { q: "What do your best stores do differently?", useful: true, reply: [["reel", "Five stores run Saturday craft classes. Their sales grew 10% last year."]] },
        { q: "What's the most popular craft?", useful: false, reply: [["reel", "Googly eyes. Always."], ["gus", "Fun, but not a growth plan."]] },
        { q: "How big is the craft market?", useful: false, reply: [["gus", "Big enough. The question is how Reelcraft grows in it."]] },
        { q: "Should we just sell online?", useful: false, reply: [["gus", "That's a fix before a diagnosis. Ask for facts first."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Can our stores sell more? (same-store sales: shoppers per store, basket size)", critical: true },
            { text: "Where can new stores go? (open towns, stealing from our own stores, payback)", critical: true },
            { text: "Can we sell in new ways? (classes, kits, online)", critical: true },
            { text: "What's happening in the market? (online rivals, what shoppers want)", critical: true },
            { text: "How do we cut store costs? (rent, staff hours)", critical: false, coach: [["gus", "Costs matter for profit. The goal is growing sales."]] },
            { text: "Which glitter colors sell best? (product details)", critical: false, coach: [["reel", "Gold!"], ["gus", "Too small. Think in big buckets."]] },
            { text: "How do we raise money from investors? (funding)", critical: false, coach: [["gus", "That pays for a plan. Find the plan first."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Can our stores sell more?", ok: true },
            { text: "Where can new stores go?", partial: true, reply: [["gus", "That's Reel's plan. Check the 50 he has first: are they still growing?"]] },
            { text: "Can we sell in new ways?", reply: [["gus", "Find where growth got stuck before adding new ways to sell."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The stores we have can grow first; stores next door just split shoppers", ok: true },
            { text: "Sales are flat because there are too few stores, so open 25 more", reply: [["gus", "Baskets are shrinking in the stores he has. More of the same won't fix that."]] },
            { text: "Crafting is fading, so sales can't grow; keep only the best stores", reply: [["gus", "Five stores grew 10% with classes. Shoppers still want this."]] },
        ],
    },
    data: {
        card: "Shoppers per store are flat. The average basket fell from $40 to $34. Stores with Saturday classes grew 10%, and class-goers spend twice as much. A new store near an old one takes 25% of the old store's sales.",
        options: [
            { text: "Baskets are shrinking, not traffic. Classes grow baskets, and new stores belong in new towns, not next door.", ok: true },
            { text: "Shoppers per store are flat, so the stores are fine. Open the 25 new stores near our fans, as planned.", reply: [["gus", "Flat shoppers with smaller baskets means each store sells less. And stores next door steal 25%."]] },
            { text: "Classes only grew sales 10%, which can't reach $150M on its own. Skip classes and look elsewhere.", reply: [["gus", "10% a year across all 50 stores adds up fast. And it's the cheapest growth there is."]] },
        ],
    },
    math: {
        q: "50 stores sell $100M. Same-store sales grow 10% this year, and 10 new stores open selling $2M each. What are total sales next year?",
        options: [{ text: "$120M" }, { text: "$130M", ok: true }, { text: "$132M" }],
    },
    close: {
        options: [
            {
                text: "Grow the 50 stores first: classes in all of them lift same-store sales 10% a year, to about $133M. Then open 10 stores in new towns, not next door, adding about $20M. The risk is classes flopping, so test them in 10 stores.",
                ok: true,
            },
            {
                text: "Open 25 new stores in the towns we know best, at $2M each, adding the $50M we need to reach $150M. Our fans already live there. The risk is the cost of opening, so spread the openings evenly over the 3 years.",
                reply: [["gus", "Stores next door take 25% from the old ones. And baskets keep shrinking in all 50."]],
            },
            {
                text: "Move to online. Shoppers already look in store and then buy online, so close the 20 weakest stores and put the rent into a website. The risk is losing fans who love the stores, so keep the 30 best open.",
                reply: [["gus", "Closing stores shrinks sales, and the goal is $150M. The classes show stores still pull shoppers in."]],
            },
        ],
        after: [["reel", "Classes first. New towns second. Glitter always."], ["gus", "Glitter is not a strategy."], ["reel", "Glitter is a lifestyle."]],
    },
    partner: [["reel", "What if the classes are only popular because they're new?"], ["wren", "Then the test in 10 stores shows it before we spend on all 50."]],
    hints: ["Reel wants new stores before checking the ones he has.", "Same-store sales: are the stores you already have growing?", "Shoppers per store times what each one spends. Which one shrank?"],
};

export const world: WorldDef = {
    id: "retail",
    placeDefs: {
        retail: {
            id: "retail",
            bg: "room_industry_retail",
            title: "The Cart",
            wrenX: 240,
            gusX: 400,
            host: { speaker: "helga", key: "char_helga_closed", x: 1000 },
            formulas: true,
            props: [],
        },
        stock_depot: {
            id: "stock_depot",
            bg: "room_retail_stock_depot",
            title: "The Stockpile",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "plum", key: "char_plum_closed", x: 1040 },
            caseId: "stock_depot",
            props: [],
            doneLines: [["plum", "Monthly orders! The forklift came down off the roof. It cried a little."]],
        },
        checkout_lane: {
            id: "checkout_lane",
            bg: "room_retail_checkout_lane",
            title: "Checkout Lane",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "reel", key: "char_reel_closed", x: 1040 },
            caseId: "checkout_lane",
            props: [],
            doneLines: [["reel", "Saturday classes are full! Someone made a googly-eye portrait of me."]],
        },
    },
    cases: { stock_depot: stockpile, checkout_lane: checkoutLane },
    rooms: ["world_retail_map", "retail_stock_depot", "retail_checkout_lane"],
    industry: "retail",
    name: "Aisle Isle",
    tagline: "The Conveyor: maker, warehouse, shelf, checkout",
    map: "room_world_retail_map",
    hq: "retail",
    places: ["abacus_heights", "stock_depot", "margin_market", "checkout_lane"],
    areas: {
        retail: {
            what: "The Cart: Helga's clubhouse in a giant shopping cart",
            label: [300, 470],
            outline: [[95, 570], [260, 540], [520, 665], [515, 860], [440, 985], [140, 985], [140, 860], [120, 640]],
        },
        abacus_heights: {
            what: "the first stop: the brand maker, where products are dreamed up",
            label: [720, 140],
            outline: [[310, 30], [520, 30], [560, 130], [560, 200], [420, 250], [300, 230]],
        },
        stock_depot: {
            what: "the second stop: the warehouse, where stock waits to be sold",
            label: [1450, 130],
            outline: [[1080, 300], [1100, 230], [1400, 205], [1740, 260], [1780, 300], [1775, 500], [1520, 525], [1420, 500], [1100, 410]],
        },
        margin_market: {
            what: "the third stop: the store shelf, where pennies add up",
            label: [900, 360],
            outline: [[800, 505], [830, 425], [1130, 440], [1150, 540], [1140, 600], [1050, 630], [890, 620], [780, 580]],
        },
        checkout_lane: {
            what: "the last stop: the checkout, where the money shows up",
            label: [1660, 1030],
            outline: [[1610, 590], [1760, 590], [1760, 660], [1790, 700], [1820, 840], [1810, 960], [1560, 980], [1460, 900], [1460, 800], [1520, 700]],
        },
    },
    intro: [
        ["helga", "Wren! Gus! Welcome to Aisle Isle. Tomorrow is the Grand Opening, and Okafor is coming to invest."],
        ["helga", "But every stop on the Conveyor is jammed. Nothing moves. Nobody buys."],
        ["gus", "The Conveyor?"],
        ["helga", "Everything you buy rides it. A maker makes it, a warehouse holds it, a store shelves it, and you pay at the checkout."],
        ["helga", "Your money rides back the other way. The store keeps a slice and pays the maker. Everyone shares one price tag."],
        ["gus", "So we follow the belt from the maker to the checkout, one stop at a time."],
        ["helga", "Click the stops on the map. And mind the belt. It eats shoelaces."],
    ],
    lessons: {
        abacus_heights: [
            ["moss", "Welcome to the first stop! Brands like Moss & Bead dream up products and make them."],
            ["moss", "We don't sell to you. We sell to stores, and stores sell to you. They keep a slice of the price."],
            ["moss", "The best products get bought again and again. You buy a brush handle once. The heads, forever."],
            ["gus", "So before you make one, count how many people would keep buying it."],
        ],
        stock_depot: [
            ["plum", "Second stop, the warehouse! Stores buy toys long before anybody buys them from the store."],
            ["plum", "So every toy on these shelves is cash, sitting very, very still."],
            ["plum", "How many times a year the stock sells out and gets replaced is called inventory turnover. Faster is better."],
            ["gus", "So a store wins by selling fast, not by storing a lot."],
        ],
        margin_market: [
            ["barnaby", "The shelf! Here's the secret of grocery: we keep about two cents of every dollar."],
            ["wren", "Two cents?"],
            ["barnaby", "So we need lots of shoppers buying lots of things. Brands even pay us for the best shelf spots."],
            ["gus", "Thin margins, huge volume. Lose the shoppers and you lose the lot."],
        ],
        checkout_lane: [
            ["reel", "Last stop! The checkout, where the money finally shows up."],
            ["reel", "To grow, a chain can open new stores, or sell more in the stores it already has."],
            ["reel", "That second one is called same-store sales. Investors watch it like hawks."],
            ["gus", "Because shiny new stores can hide old stores getting tired."],
        ],
    },
    ready: [
        ["helga", "The Conveyor is moving! Okafor is here for the Grand Opening."],
        ["gus", "Click Helga when you're ready to pitch the whole belt."],
    ],
    finale: {
        title: "Grand Opening",
        intro: [
            ["narrator", "The belt hums. A ribbon stretches across the checkout. Okafor taps a stopwatch."],
            ["okafor", "Four stops. Four pitches. One sentence each. Then I cut the ribbon, or I don't."],
        ],
        steps: [
            {
                caseId: "abacus_heights",
                ask: [["okafor", "The maker. How big is the toothbrush head market Moss & Bead wants?"]],
                options: [
                    { text: "About $1.5B a year, and people rebuy heads every few months.", ok: true },
                    { text: "Exactly $1,560,000,000 a year, to the dollar.", reply: [["okafor", "To the dollar?"], ["gus", "An estimate is a round number."]] },
                    { text: "About $3B a year, the whole electric toothbrush category.", reply: [["okafor", "Handles included?"], ["gus", "Heads are about half of that."]] },
                ],
            },
            {
                caseId: "stock_depot",
                ask: [["okafor", "The warehouse. How does Plum's Toy Barn find $20M?"]],
                options: [
                    { text: "Turn stock twice as fast: clear the slow toys, order monthly.", ok: true },
                    { text: "Cut every toy order in half, best-sellers included.", reply: [["okafor", "At the holidays?"], ["gus", "Empty shelves. The slow toys hold the cash."]] },
                    { text: "Move the stock to a cheaper warehouse outside town.", reply: [["okafor", "Cheaper shelves, same stuck toys."]] },
                ],
            },
            {
                caseId: "margin_market",
                ask: [["okafor", "The shelf. How does Barnaby's Market get its profit back?"]],
                options: [
                    { text: "Win shoppers back from the discounter with store brands and sharp deals.", ok: true },
                    { text: "Cut staff hours and squeeze suppliers to rebuild the margin.", reply: [["okafor", "Is the whole industry hurting?"], ["gus", "No. Shoppers walked across the street."]] },
                    { text: "Match the discounter's price on every single item, starting now.", reply: [["okafor", "On two cents a dollar?"], ["gus", "A price war Barnaby can't win."]] },
                ],
            },
            {
                caseId: "checkout_lane",
                ask: [["okafor", "The checkout. How does Reelcraft reach $150M?"]],
                options: [
                    { text: "Grow the stores it has with classes, then open in new towns.", ok: true },
                    { text: "Open 25 new stores next to its fans in the towns it knows.", reply: [["okafor", "Next to its own stores?"], ["gus", "They'd steal from each other."]] },
                    { text: "Close the weakest stores and move the money online.", reply: [["okafor", "Shrinking to grow?"], ["gus", "The classes prove the stores still work."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole Conveyor together?",
            options: [
                { text: "One price tag is split down the belt: brands earn on what people rebuy, stores on thin margins sold fast to lots of shoppers.", ok: true },
                { text: "The store matters most, because it's the only stop a shopper ever sees, so it should keep most of the price.", reply: [["okafor", "And who makes the stuff?"], ["moss", "Us! With an abacus!"]] },
                { text: "Volume is everything, so every stop should sell as cheaply as it can and make it up on more sales.", reply: [["okafor", "At two cents a dollar?"], ["barnaby", "Cheaper than two cents is zero cents."]] },
            ],
        },
        outro: [
            ["okafor", "Maker, warehouse, shelf, checkout. Every stop earns its slice. I'm in."],
            ["narrator", "Okafor cuts the ribbon. The Conveyor rolls, carrying a toothbrush head, a yo-yo, a lettuce and some glitter."],
            ["helga", "Aisle Isle is open! Come back any time. There's always a new cart to fill."],
        ],
    },
};
