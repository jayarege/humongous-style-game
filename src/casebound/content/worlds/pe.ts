import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Buyout Bay, the Private Equity & M&A world. Its quirk: a deal is a loop. Find a company, buy it (often with
 * borrowed money), make it better, sell it for more, and start again. So the map is a railway loop, the Deal Loop,
 * around an island, with the Station House (the HQ) in the middle and one station per step, in the order the train
 * runs: the Auction Hall (corporate M&A; moved in from the Undercase), the Vault (PE due diligence, leverage and
 * multiple of money; moved in), the Fix-Up Shop (value creation) and the Exit Dock (the exit, IRR). Moved-in places
 * and cases stay in places.ts and cases.ts. New cases are original, written for the game.
 */

const fixupShop: CaseData = {
    id: "fixup_shop",
    brief: {
        company: "Bunchberry Bakes",
        text: "Your client is Bunchberry Bakes, a chain of 50 bakeries that the fund Loopstone Partners bought a year ago at 10x EBITDA. EBITDA is $20M today, and the fund needs it at $30M within 4 years. The CEO, Barnaby Bunch, has asked where the extra $10M should come from.",
    },
    host: "barnaby",
    title: "The Fix-Up Shop",
    caseType: "Value creation",
    prompt: [
        ["barnaby", "A fund bought my bakeries! Now they want $30M of profit. So I've ordered four hundred cans of gold paint."],
        ["wren", "Paint?"],
        ["barnaby", "Shiny shops sell for more. Everyone knows that. Mostly me."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find where the extra $10M of EBITDA should come from", ok: true },
                { text: "make the bakeries look shiny for whoever buys them next", reply: [["barnaby", "Gold paint!"], ["gus", "Buyers pay for profit, not paint."]] },
                { text: "decide whether the fund should sell Bunchberry right now", reply: [["gus", "It bought them a year ago. This is the fix-up stop, not the exit."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "EBITDA, from $20M to $30M", ok: true },
                { text: "revenue, as high as it will go", reply: [["gus", "Sales that earn nothing don't help. A buyer pays a multiple of EBITDA."]] },
                { text: "the multiple a buyer pays at the exit", reply: [["gus", "Nobody controls that. Hoping for a higher multiple isn't a plan."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within 4 years", ok: true },
                { text: "by the end of this year", reply: [["gus", "The fund said 4 years. No need to sprint into a wall."]] },
                { text: "within ten years or so", reply: [["barnaby", "Lovely and slow."], ["gus", "A fund has to give the money back. 4 years."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So the fund needs Bunchberry's EBITDA to grow from $20M to $30M within 4 years, and you want to know where the extra $10M comes from."],
        ["barnaby", "And whether gold paint is involved."],
        ["gus", "It isn't."],
    ],
    lanterns: [
        { q: "Do all the bakeries earn the same?", useful: true, reply: [["barnaby", "No. Half keep 14 cents of every dollar. The other half keep 6. Same ovens, same recipes."]] },
        { q: "Do customers want more than we sell?", useful: true, reply: [["barnaby", "We sell out of croissants by ten. People cry. I cry too, but about the rain."]] },
        { q: "Are there bakeries we could buy?", useful: true, reply: [["barnaby", "Three little family chains nearby. The owners want to retire. About 6x EBITDA."]] },
        { q: "What color should the shops be?", useful: false, reply: [["barnaby", "Gold!"], ["gus", "That's a wish, not a lever."]] },
        { q: "What will a buyer pay at the exit?", useful: false, reply: [["gus", "We can't control the multiple. We can control the EBITDA."]] },
        { q: "What's the best pastry?", useful: false, reply: [["barnaby", "The rain-soaked bun."], ["gus", "Delicious, and it doesn't move EBITDA."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Can each bakery earn more per sale? (weak shops, waste, flour buying)", critical: true },
            { text: "Can we sell more? (sold-out croissants, longer hours, new shops)", critical: true },
            { text: "Can we buy and bolt on? (small chains at a lower multiple)", critical: true },
            { text: "Can we pay for it and still pay the debt? (cash, ovens, add-on prices)", critical: true },
            { text: "How do we get a buyer to pay a higher multiple? (gold paint, a new logo)", critical: false, coach: [["barnaby", "Finally, the paint bucket!"], ["gus", "A higher multiple is luck. Build the plan on EBITDA."]] },
            { text: "Should we ship bread across the country? (online orders)", critical: false, coach: [["gus", "A whole new business, far from the 50 shops. Too slow for 4 years."]] },
            { text: "Where did croissants come from? (pastry history)", critical: false, coach: [["barnaby", "France, I think. Or a cloud."], ["gus", "Interesting. Not a lever."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Can each bakery earn more per sale?", ok: true },
            { text: "Can we buy and bolt on?", partial: true, reply: [["gus", "Add-ons work best once our own shops run well. Fix the core first."]] },
            { text: "Can we pay for it and still pay the debt?", reply: [["gus", "Check the cash once you know what the plan costs."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Lifting the weaker shops and adding cheap ones closes most of the gap", ok: true },
            { text: "A shinier brand makes a buyer pay 14x, so EBITDA can stay where it is", reply: [["gus", "That's betting on the multiple. Buyers pay for profit."]] },
            { text: "Cut costs hard in every shop, including the best ones", reply: [["gus", "The best shops are the model to copy. Fix where it's broken."]] },
        ],
    },
    data: {
        card: "Half the shops earn a 14% margin, half earn 6%, on $100M of sales each. Three small chains with $4M of EBITDA in all sell for 6x. Croissants sell out by 10 a.m.; baking more would add $2M.",
        options: [
            { text: "Lifting the weak half to 14% is worth up to $8M, and the add-ons bring $4M more. The gap can close.", ok: true },
            { text: "The shops average 10%, which is normal for bakeries. Margins are fine, so only add-ons can grow.", reply: [["gus", "The average hides two very different halves. That gap is the prize."]] },
            { text: "Add-ons at 6x are a bargain, so buy every chain we can and leave our own shops as they are.", reply: [["gus", "Each one adds debt and work. Fix our own shops first; they're cheaper to improve."]] },
        ],
    },
    math: {
        q: "Bunchberry buys chains with $4M of EBITDA at 6x. At the exit, a buyer pays 10x for all of it. Value added, after the price paid?",
        options: [{ text: "$16M", ok: true }, { text: "$24M" }, { text: "$40M" }],
    },
    close: {
        options: [
            {
                text: "Pull three levers. Bring the weak shops halfway to 14% for about $4M, bake more croissants for $2M, and buy three chains at 6x for $4M. That reaches $30M within 4 years. The risk is the debt, so buy add-ons only with spare cash.",
                ok: true,
            },
            {
                text: "Paint every shop gold and launch a new logo, so a buyer pays 14x instead of 10x at the exit. That lifts the price without touching EBITDA. The risk is cost, so borrow a little more for the paint and do it this year.",
                reply: [["barnaby", "Yes!"], ["gus", "A buyer pays for profit. Counting on a higher multiple is hoping, not planning."]],
            },
            {
                text: "Buy as many small chains at 6x as the fund can borrow for, since each is worth 10x at the exit. Ten chains would add the $10M alone. The risk is managing them, so hire a new boss for each chain.",
                reply: [["gus", "Ten add-ons on borrowed money, with weak shops at home? One bad year and the debt bites."]],
            },
        ],
        after: [["barnaby", "No gold paint?"], ["wren", "Paint the ovens if you like. Then count the flour."], ["barnaby", "I'll return three hundred and ninety-nine cans."]],
    },
    partner: [["barnaby", "What if flour prices go up?"], ["wren", "Then the margin work matters even more, and a bigger chain buying flour together gets a better price."]],
    hints: ["Barnaby wants to fix it with paint.", "A buyer pays a multiple of EBITDA. So grow the EBITDA.", "Compare the best shops with the weakest, then look for cheap shops to add."],
};

const exitDock: CaseData = {
    id: "exit_dock",
    brief: {
        company: "Pawprint Pantry",
        text: "Your client is the fund Loopstone Partners. Four years ago it put $100M into Pawprint Pantry, a pet food maker. A buyer now offers $250M for the fund's stake. The fund promised its investors about 20% a year. The partner, Helga, has asked whether to sell Pawprint Pantry now or hold it one more year.",
    },
    host: "helga",
    title: "The Exit Dock",
    caseType: "Exit decision",
    prompt: [
        ["helga", "The suitcases are packed. The company is packed. A buyer waits at the dock with $250M."],
        ["wren", "And if you wait a year?"],
        ["helga", "My spreadsheet says $290M. My spreadsheet is very optimistic. It wears sunglasses."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to sell now or hold one more year", ok: true },
                { text: "find how to grow Pawprint Pantry's sales next year", reply: [["gus", "Growing it was the Fix-Up Shop's job. Now it's when to sell."]] },
                { text: "decide what higher price to ask the buyer for", reply: [["helga", "The offer is on the table."], ["gus", "The question is take it or wait."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "the fund's return, about 20% a year", ok: true },
                { text: "the biggest sale price, whenever it comes", reply: [["gus", "More dollars later isn't better if it took too long. Time costs money."]] },
                { text: "Pawprint Pantry's profit next year", reply: [["gus", "A driver, not the goal. The fund cares about its own return."]] },
            ],
        },
        {
            label: "Choice",
            options: [
                { text: "sell now, or hold one more year", ok: true },
                { text: "hold for another five years", reply: [["helga", "Nine years? The investors would visit me personally."], ["gus", "Compare the real choices: now or next year."]] },
                { text: "sell on the day the price peaks", reply: [["gus", "Nobody can time the peak. Compare the real choices."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether to take $250M for Pawprint Pantry now or hold one more year, judged by the fund's return of about 20% a year."],
        ["helga", "Precisely. The suitcases are getting impatient."],
    ],
    lanterns: [
        { q: "What does the extra year depend on?", useful: true, reply: [["helga", "A new factory opening in March. Factories love being late."]] },
        { q: "Who is the buyer, and is the offer firm?", useful: true, reply: [["helga", "Mergeworth Foods. Cash, signed, ready. They want our pet food on their trucks."]] },
        { q: "What happens to the money if we sell?", useful: true, reply: [["helga", "It goes back to our investors, who put it into our next fund."]] },
        { q: "How big is the pet food market?", useful: false, reply: [["gus", "Big. But the offer is already on the table. Size won't change it."]] },
        { q: "Do pets like the food?", useful: false, reply: [["helga", "Very much. My cat is a reference."], ["gus", "Sweet, and not the question."]] },
        { q: "Can we get $300M?", useful: false, reply: [["gus", "Ask what you need to know, not for a wish."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What does selling now return? (multiple of money, return per year)", critical: true },
            { text: "What does one more year really add? (the $290M plan, return on the $250M)", critical: true },
            { text: "How sure is each path? (a firm offer vs the factory, the market)", critical: true },
            { text: "Could another buyer pay more? (synergies, other funds, timing)", critical: true },
            { text: "How do we grow pet food sales? (new flavors, new stores)", critical: false, coach: [["gus", "That's the next owner's job now."]] },
            { text: "Should the fund keep it forever? (yearly dividends)", critical: false, coach: [["helga", "Forever is not on the menu."], ["gus", "A fund has to give the money back."]] },
            { text: "What do pets want to eat? (taste tests)", critical: false, coach: [["helga", "Everything. Always."], ["gus", "Not a selling question."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What does selling now return?", ok: true },
            { text: "What does one more year really add?", partial: true, reply: [["gus", "That's the comparison. Know today's return first, so you have something to compare."]] },
            { text: "Could another buyer pay more?", reply: [["gus", "Mergeworth's offer is firm. First see whether it's good enough."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Sell now: the extra year adds too little for its risk", ok: true },
            { text: "Hold: $290M is more than $250M, so waiting a year wins", reply: [["gus", "More dollars, but a year later and less sure. Compare the yearly return."]] },
            { text: "Hold until some buyer offers a round $300M", reply: [["gus", "Waiting for a round number isn't a plan."]] },
        ],
    },
    data: {
        card: "The fund put in $100M four years ago. Today's offer: $250M, firm, in cash. Next year: $290M if the factory opens on time, $240M if it's late.",
        options: [
            { text: "Waiting turns $250M into $290M at best, just 16%, under the 20% target. And the factory may be late.", ok: true },
            { text: "Waiting adds $40M, which is 40% more on the fund's $100M. That beats 20%, so hold another year.", reply: [["gus", "The fund doesn't have $100M at stake now. It has the $250M it could take today."]] },
            { text: "Holding makes 2.9x the money instead of 2.5x. A higher multiple of money means holding is better.", reply: [["gus", "The multiple goes up, but it took a year longer. Per year, the return falls."]] },
        ],
    },
    math: {
        q: "Today's offer is $250M. Next year it might be $290M. What return does that extra year earn?",
        options: [{ text: "16%", ok: true }, { text: "29%" }, { text: "40%" }],
    },
    close: {
        options: [
            {
                text: "Sell to Mergeworth now. $100M became $250M in 4 years, about 26% a year. Waiting earns at most 16% on $250M, under the 20% target, and a late factory makes it worse. Sign while the offer is firm.",
                ok: true,
            },
            {
                text: "Hold one more year. $290M is $40M more, and 2.9x beats 2.5x, so investors get more money back. The risk is the factory, so put an extra manager on the factory to make sure it opens in March.",
                reply: [["gus", "More dollars, but less per year, and only if the factory is on time."]],
            },
            {
                text: "Sell, but first run a six-month auction to get other funds bidding above $250M, then take the highest bid. The risk is Mergeworth walking away, so ask them politely to wait until the auction is over.",
                reply: [["helga", "Mergeworth pays for synergies. Nobody else will."], ["gus", "Six months of shopping is a hold in disguise, and the firm buyer may walk."]],
            },
        ],
        after: [["helga", "Sold! The suitcases sail tonight."], ["gus", "And the money goes back to the investors."], ["helga", "Who give it to us for the next fund. Around we go."]],
    },
    partner: [["helga", "What if the factory opens early?"], ["wren", "Then Mergeworth enjoys it. Part of that is already in their price."]],
    hints: ["Helga's spreadsheet wears sunglasses.", "Compare the return per year, not just the total.", "What does the extra year earn on the $250M you could take today?"],
};

export const world: WorldDef = {
    id: "pe",
    placeDefs: {
        pe: {
            id: "pe",
            bg: "room_pe_station",
            title: "The Station House",
            formulas: true,
            wrenX: 240,
            gusX: 400,
            host: { speaker: "plum", key: "char_plum_closed", x: 1000 },
            props: [],
        },
        fixup_shop: {
            id: "fixup_shop",
            bg: "room_pe_workshop",
            title: "The Fix-Up Shop",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1040 },
            caseId: "fixup_shop",
            props: [],
            doneLines: [["barnaby", "Thirty million, no paint. I've kept one can, for sentimental reasons."]],
        },
        exit_dock: {
            id: "exit_dock",
            bg: "room_pe_exit_dock",
            title: "The Exit Dock",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "helga", key: "char_helga_closed", x: 1040 },
            caseId: "exit_dock",
            props: [],
            doneLines: [["helga", "Sold, signed, sailed. The money's on its way back around."]],
        },
    },
    cases: { fixup_shop: fixupShop, exit_dock: exitDock },
    rooms: ["world_pe_map", "pe_station", "pe_workshop", "pe_exit_dock"],
    industry: "pe",
    name: "Buyout Bay",
    tagline: "The Deal Loop: buy it, fund it, fix it, sell it, repeat",
    map: "room_world_pe_map",
    hq: "pe",
    places: ["auction_hall", "vault", "fixup_shop", "exit_dock"],
    areas: {
        pe: { what: "Plum's Station House, in the middle of the Loop", label: [975, 665], outline: [[850, 440], [975, 340], [1105, 440], [1105, 600], [845, 600]] },
        auction_hall: { what: "first stop: where companies are bought", label: [190, 200], outline: [[350, 280], [470, 90], [620, 90], [700, 230], [700, 330], [620, 395], [360, 380]] },
        vault: { what: "second stop: the fund's money and its debt", label: [1720, 200], outline: [[1240, 330], [1300, 130], [1420, 80], [1540, 120], [1580, 250], [1580, 360], [1480, 390], [1240, 350]] },
        fixup_shop: { what: "third stop: where bought companies get better", label: [1495, 668], outline: [[1355, 520], [1380, 440], [1560, 395], [1635, 440], [1630, 560], [1530, 610], [1355, 580]] },
        exit_dock: { what: "last stop: where companies are sold, and the loop starts again", label: [1100, 900], outline: [[1270, 880], [1340, 780], [1440, 780], [1500, 860], [1660, 940], [1610, 1000], [1450, 1040], [1340, 1010]] },
    },
    intro: [
        ["plum", "All aboard! Welcome to Buyout Bay, home of the Deal Express. I'm the conductor. I have a hat."],
        ["plum", "The Express runs around the Deal Loop, because private equity is a loop."],
        ["plum", "Find a company. Buy it, mostly with borrowed money. Make it better. Sell it for more. Then go round again."],
        ["gus", "And each stop on the Loop is one of those steps?"],
        ["plum", "The Auction Hall, where companies are bought. The Vault, where the money and the debt live. The Fix-Up Shop. And the Exit Dock, where they're sold."],
        ["plum", "But every station is stuck, and the investment committee rides tonight. If the Loop doesn't turn, nobody gets their money back."],
        ["gus", "Then we ride the whole Loop, one stop at a time. Click a station on the map."],
    ],
    lessons: {
        auction_hall: [
            ["duke", "First stop on the Loop! The Auction Hall, where companies are bought."],
            ["duke", "To win, you bid more than a company is worth on its own. The extra is called the premium."],
            ["duke", "A company buying another can afford a premium only if together they earn more. Those are synergies."],
            ["gus", "So pay more than the synergies are worth, and you've just bought a very expensive lamp."],
        ],
        vault: [
            ["okafor", "Second stop. The Vault. A fund's money lives here: money from investors, plus money we borrow."],
            ["okafor", "We buy a $200M company with $100M of ours and $100M of debt. The company's own profits pay the debt down."],
            ["gus", "So when it sells for more, the whole gain lands on the fund's half."],
            ["okafor", "That's leverage. We count what comes back divided by what we put in: the multiple of money. Now, what's the exit?"],
        ],
        fixup_shop: [
            ["barnaby", "Third stop, the Fix-Up Shop. The fund bought a company. Now it has to make it better."],
            ["barnaby", "Sell more. Waste less. Buy small companies cheaply and bolt them on. That's value creation."],
            ["gus", "Because a buyer pays a multiple of profit. More profit, bigger price."],
            ["barnaby", "And paint is not on the list. I checked twice."],
        ],
        exit_dock: [
            ["helga", "Last stop, the Exit Dock. Companies sail off to new owners: a bigger company, another fund, or the stock market."],
            ["helga", "A fund must give the money back in a few years, so it counts how fast it grew, not just how much. That's IRR: the return per year."],
            ["gus", "So doubling in three years beats doubling in six."],
            ["helga", "Precisely. Then the money goes back to investors, into the next fund, and the Loop starts again."],
        ],
    },
    ready: [
        ["plum", "Every station's unstuck! The Deal Express is running, and the investment committee just boarded."],
        ["gus", "Click Plum when you're ready to pitch the whole Loop."],
    ],
    finale: {
        title: "The Committee Ride",
        intro: [
            ["narrator", "The Deal Express rolls out. In the dining car sits the investment committee: Okafor, and a vending machine."],
            ["oracle", "I am an independent director."],
            ["okafor", "Four stops. Four pitches. One line each. Then tell me what makes the Loop go round."],
        ],
        steps: [
            {
                caseId: "auction_hall",
                ask: [["okafor", "The Auction Hall. Should Mergeworth buy Crunchwell at a 40% premium?"]],
                options: [
                    { text: "No. Net synergies cover only about $150M of a $400M premium.", ok: true },
                    { text: "Yes. Revenue synergies in the snack aisle will fill the gap.", reply: [["okafor", "Uncertain synergies don't fill a known hole."]] },
                    { text: "No. Never pay any premium over a company's value alone.", reply: [["oracle", "It depends."], ["gus", "Real synergies justify some premium."]] },
                ],
            },
            {
                caseId: "vault",
                ask: [["okafor", "My own Vault. StrideWell at 10x EBITDA?"]],
                options: [
                    { text: "Not at 10x. A Medicare cut breaks it, but 8x still works.", ok: true },
                    { text: "Yes at 10x. The base case returns 3.0x, over target.", reply: [["okafor", "The base case assumes flat rates."], ["gus", "The cut breaks it."]] },
                    { text: "Walk away. Clinics are a bad deal at any price.", reply: [["okafor", "At 8x the downside still works."], ["gus", "Price fixes this one."]] },
                ],
            },
            {
                caseId: "fixup_shop",
                ask: [["okafor", "The Fix-Up Shop. How does Bunchberry reach $30M?"]],
                options: [
                    { text: "Lift the weak shops, bake more, and bolt on cheap chains.", ok: true },
                    { text: "Paint the shops gold so a buyer pays 14x.", reply: [["okafor", "I buy profit, not paint."]] },
                    { text: "Buy ten small chains on borrowed money.", reply: [["okafor", "And when a bad year comes?"], ["gus", "The debt bites."]] },
                ],
            },
            {
                caseId: "exit_dock",
                ask: [["okafor", "The Exit Dock. Sell Pawprint Pantry, or hold?"]],
                options: [
                    { text: "Sell now. One more year earns only 16%, under the 20% target.", ok: true },
                    { text: "Hold. $290M next year beats $250M today.", reply: [["okafor", "A year later, and less sure."], ["gus", "Per year, it's worse."]] },
                    { text: "Shop it around for six months for a higher bid.", reply: [["okafor", "And lose the firm buyer?"]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What makes the whole Loop go round?",
            options: [
                { text: "Buy at a price the plan supports, make the company truly better, and sell when waiting stops paying.", ok: true },
                { text: "Borrow as much as you can, because debt makes every deal bigger and every return higher.", reply: [["okafor", "Debt makes losses bigger too."], ["gus", "Leverage helps only if the company can pay it."]] },
                { text: "Win every auction, because owning more companies always means more profit for the fund.", reply: [["oracle", "It depends."], ["okafor", "Overpay at the auction and the Loop never closes."]] },
            ],
        },
        outro: [
            ["okafor", "Bought right. Fixed for real. Sold on time. Approved."],
            ["oracle", "It depends. But yes."],
            ["narrator", "The Deal Express toots twice and sets off around the Loop again."],
            ["plum", "Buyout Bay is back on track! Come back any time. There's always another lap."],
        ],
    },
};
