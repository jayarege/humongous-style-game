import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Kindwater Valley, the Non-Profit world. Its quirk: a non-profit keeps no profit, so money passes straight through
 * it like water. The map is a river valley, the Giving River, and the player follows one donated dollar downstream:
 * raised at Gala Falls (grow funding), pooled and balanced at the Mill (the HQ), spent at the Soup Kitchen (cost per
 * meal), carried across the bridge to the Schoolhouse (opening in a new town), and measured where the river ends,
 * in the Orchard (which program to fund). Cases are original, written for the game.
 */

const galaFalls: CaseData = {
    id: "gala_falls",
    brief: {
        company: "Second Chance Paws",
        text: "Your client is Second Chance Paws, an animal shelter. Nearly all its money comes from one big gala each spring, and this year's gala raised $200K less than last year's. The director has asked how to close the $200K gap and make funding steadier within a year.",
    },
    host: "plum",
    title: "Gala Falls",
    caseType: "Grow funding",
    prompt: [
        ["plum", "The gala raised $200K less! So next spring: a bigger gala! Two chocolate fountains!"],
        ["wren", "What does the gala cost to throw?"],
        ["plum", "Cost? It's a party. Parties are free. ...Aren't they?"],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "close the $200K gap and make funding steadier", ok: true },
                { text: "plan a bigger, fancier gala for next spring", reply: [["plum", "Two fountains!"], ["gus", "That's a fix. We don't know what's wrong yet."]] },
                { text: "cut the shelter's spending by $200K", reply: [["plum", "That's fewer dogs fed!"], ["gus", "She asked how to grow funding, not shrink the shelter."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "money raised, after what it costs to raise it", ok: true },
                { text: "total dollars raised on gala night, before any costs", reply: [["gus", "If the party eats the money, the dogs don't get it. Count what's left."]] },
                { text: "how many guests come to the gala", reply: [["gus", "Guests are nice. Dog food costs money."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within a year", ok: true },
                { text: "by tonight's dessert", reply: [["plum", "I wish!"], ["gus", "She said within a year."]] },
                { text: "over the next ten years", reply: [["gus", "The gap is this year's. Steady comes after."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you need to close a $200K gap within a year, counting money after what it costs to raise, and make funding steadier."],
        ["plum", "Yes. And keep at least one fountain."],
    ],
    lanterns: [
        { q: "What does the gala cost to throw?", useful: true, reply: [["plum", "The tent, the band, the fountains... about $300K. Is that a lot?"]] },
        { q: "Where else does money come from?", useful: true, reply: [["plum", "Some people give a little every month. And a foundation keeps sending us grant forms. I use them as coasters."]] },
        { q: "Who gives at the gala?", useful: true, reply: [["plum", "The same fifty big donors every year. Two of them moved away."]] },
        { q: "What kind of animals do you have?", useful: false, reply: [["plum", "Dogs, cats, one very judgmental goose."], ["gus", "Adorable. Doesn't close the gap."]] },
        { q: "How do other shelters decorate their galas?", useful: false, reply: [["gus", "With money they shouldn't spend, probably. Ask about funding."]] },
        { q: "Should we add a third fountain?", useful: false, reply: [["plum", "Ooh!"], ["gus", "No."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Where does our money come from today? (gala, grants, monthly donors, adoption fees)", critical: true },
            { text: "What does each dollar cost to raise? (gala costs, staff time, mailings)", critical: true },
            { text: "Which donors stay, and which leave? (big donors, small donors, repeat giving)", critical: true },
            { text: "Which sources could grow? (monthly giving, grants, earned income)", critical: true },
            { text: "How do we make the gala fancier? (theme, band, fountains)", critical: false, coach: [["plum", "Fountains!"], ["gus", "Fancier costs more. That's the problem, not the fix."]] },
            { text: "Should we cut animal care to save money? (food, vets)", critical: false, coach: [["gus", "Cutting the mission isn't growing funding. Stay on the money coming in."]] },
            { text: "How do we get the shelter on TV? (fame, viral videos)", critical: false, coach: [["gus", "Fame might bring donors, but it fits in 'which sources could grow'."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Where does our money come from today?", ok: true },
            { text: "What does each dollar cost to raise?", partial: true, reply: [["gus", "Close. But first know every source, then what each one costs."]] },
            { text: "Which sources could grow?", reply: [["gus", "That's picking fixes before you know what's broken."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Relying on one costly gala is the problem; spread funding out", ok: true },
            { text: "The gala isn't exciting enough, so a bigger one will raise more", reply: [["gus", "Bigger also costs more. And two big donors moved away."]] },
            { text: "The shelter spends too much on animals, so trim care to fit", reply: [["plum", "The goose would riot."], ["gus", "The question is funding. Don't cut the mission first."]] },
        ],
    },
    data: {
        card: "The gala raised $800K and cost $300K to throw. 400 monthly donors give $20 a month each, cost almost nothing to keep, and nearly all stay each year. A local foundation offers grants of up to $100K.",
        options: [
            { text: "The gala only nets $500K. Monthly donors are cheap and steady, so grow them and add the grant.", ok: true },
            { text: "The gala raised $800K, far more than anything else. It's still the best source, so grow it.", reply: [["gus", "$300K of that went on the party. Count what's left, not what came in."]] },
            { text: "Monthly donors give only $20 each. Too small to matter, so chase more big donors instead.", reply: [["gus", "Small, but four hundred of them, and they stay. Do the math."]] },
        ],
    },
    math: {
        q: "400 monthly donors each give $20 a month. How much do they give in a year?",
        options: [{ text: "$8,000" }, { text: "$96,000", ok: true }, { text: "$960,000" }],
    },
    close: {
        options: [
            {
                text: "Close the $200K gap by leaning less on the gala: it costs $300K to raise $800K, while monthly donors cost almost nothing and stay. Turn gala guests into monthly donors and apply for the $100K grant. The risk is a slow start, so keep a smaller gala this year.",
                ok: true,
            },
            {
                text: "Throw a bigger gala with a second band and more guests, since it raised $800K last year, more than every other source put together. The risk is costs going up, so find a local business to sponsor the chocolate fountains, the band and the tent.",
                reply: [["gus", "A bigger party costs more and still leans on fifty donors. Two already left."]],
            },
            {
                text: "Cut $200K from animal care so the budget balances this year, since new donors are slow and uncertain to find. The risk is fewer animals adopted, so ask volunteers to do more of the daily care for free while funding recovers.",
                reply: [["gus", "That balances the budget by shrinking the shelter. She asked to grow funding."]],
            },
        ],
        after: [["plum", "Monthly donors! Like a subscription. For puppies."], ["gus", "...That's actually the pitch."]],
    },
    partner: [["plum", "What if the big donors feel left out?"], ["wren", "Invite them to a smaller gala. Fewer fountains, more thank-yous."]],
    hints: ["Plum wants a bigger party.", "Where does the money come from, and what does each source cost to raise?", "Count what the gala nets, not what it raises."],
};

const soupKitchen: CaseData = {
    id: "soup_kitchen",
    brief: {
        company: "Full Bowl Kitchen",
        text: "Your client is Full Bowl Kitchen, a community kitchen that serves 500 free meals a day. Its cost per meal rose from $4 to $6 in a year, and its donors give a fixed amount. The director has asked why, and how to get back to $4 a meal within 6 months without serving fewer meals.",
    },
    host: "fizz",
    title: "The Soup Kitchen",
    caseType: "Cost per person helped",
    prompt: [
        ["fizz", "Our soup got expensive! Same soup! Same spoons! I may have to start charging the spoons."],
        ["wren", "Did anything change this year?"],
        ["fizz", "Someone donated a chandelier. It's the only thing anyone gave us all year."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find why cost per meal rose, and bring it back down", ok: true },
                { text: "find new donors to pay for the higher cost of each meal", reply: [["gus", "Maybe later. First find out what got more expensive."]] },
                { text: "serve fewer meals so the money lasts", reply: [["fizz", "People are hungry!"], ["gus", "The director said no fewer meals."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "cost per meal, back to $4", ok: true },
                { text: "total meals served each day", reply: [["gus", "Meals are the thing we protect. The cost of each is what broke."]] },
                { text: "the share of spending on overhead, as low as possible", reply: [["gus", "Low overhead sounds good, but it's not the goal. Cost per meal is."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "within 6 months, still serving 500 meals a day", ok: true },
                { text: "within 6 months, serving as many meals as the money allows", reply: [["gus", "That lets meals shrink. The director said no fewer."]] },
                { text: "no constraints, as long as cost falls", reply: [["fizz", "Even the soup?"], ["gus", "There's a deadline and a meal count. Use them."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So cost per meal went from $4 to $6, and you want to know why, and get back to $4 within 6 months, still serving 500 meals a day."],
        ["fizz", "And keep the chandelier. It's grown on me."],
    ],
    lanterns: [
        { q: "What goes into the cost of one meal?", useful: true, reply: [["fizz", "Food, the cooks, and the kitchen's rent. The receipts are in a soup pot somewhere."]] },
        { q: "Where does the food come from?", useful: true, reply: [["fizz", "We buy some. A grocery store used to give us its leftovers every day. It closed in the spring."]] },
        { q: "Did the number of meals change?", useful: true, reply: [["fizz", "Still 500 a day. Same hungry folks, same soup."]] },
        { q: "What's in the soup?", useful: false, reply: [["fizz", "Carrots, love, and a secret."], ["gus", "Delicious. Not the cost."]] },
        { q: "Is the chandelier real crystal?", useful: false, reply: [["gus", "It was free. It's not why the soup got expensive."]] },
        { q: "What do restaurants charge for soup?", useful: false, reply: [["gus", "The meals are free. Price isn't the question here."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Which part of the meal cost rose? (food, cooks, kitchen rent)", critical: true },
            { text: "Did we lose free help? (donated food, volunteers)", critical: true },
            { text: "Can we get food cheaper? (food banks, farms, bulk deals)", critical: true },
            { text: "Is it just us? (did other kitchens' costs rise too?)", critical: true },
            { text: "How do we cut overhead to zero? (no rent, no managers)", critical: false, coach: [["gus", "Overhead keeps the lights on and the soup hot. Find what moved first."]] },
            { text: "Should we charge a little for meals? (fees)", critical: false, coach: [["fizz", "It's a free kitchen!"], ["gus", "Charging would turn away the people it's for."]] },
            { text: "How do we make the soup tastier? (recipes)", critical: false, coach: [["gus", "Nobody's complaining about the taste. It's the cost."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Which part of the meal cost rose?", ok: true },
            { text: "Did we lose free help?", partial: true, reply: [["gus", "Good instinct. But split the cost first so you know where to look."]] },
            { text: "Can we get food cheaper from somewhere else?", reply: [["gus", "That's a fix. We don't know food is the problem yet."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Food got pricier because the free grocery leftovers stopped", ok: true },
            { text: "Overhead grew, so the kitchen's running costs pushed it up", reply: [["gus", "Overhead is the easy suspect. The clue was the grocery store closing."]] },
            { text: "The cooks got slower, so staff cost per meal went up", reply: [["gus", "Nothing says the cooks changed. Same 500 meals a day."]] },
        ],
    },
    data: {
        card: "Cost per meal, last year vs now: food $1.50 to $3.50, cooks $2 to $2, kitchen rent $0.50 to $0.50. The grocery store that gave its leftovers closed in the spring.",
        options: [
            { text: "Nearly the whole rise is food: we lost free donated food. Replace it with new food donors.", ok: true },
            { text: "Cooks are the biggest cost at $2 a meal, so cut a cook to get back down to $4.", reply: [["gus", "The cooks cost the same as last year. They're not what moved."]] },
            { text: "Rent is pure overhead, so move to a cheaper kitchen and put the savings into food.", reply: [["gus", "Rent didn't change, and it's only fifty cents a meal."]] },
        ],
    },
    math: {
        q: "Food went from $1.50 to $3.50 a meal, for 500 meals a day. How much more does food cost each day?",
        options: [{ text: "$750" }, { text: "$1,000", ok: true }, { text: "$1,750" }],
    },
    close: {
        options: [
            {
                text: "Cost per meal rose because the free grocery food stopped, adding $1,000 a day. Partner with the regional food bank and two farms for donated and bulk food to get back to $4. Keep the cooks and the kitchen. The risk is supply gaps, so line up two donors, not one.",
                ok: true,
            },
            {
                text: "Cost per meal rose to $6, so cut a cook and move to a cheaper kitchen to bring overhead down, since overhead is money not spent on food. The risk is slower service, so ask volunteers to cover the missing cook's lunch shifts for the next 6 months.",
                reply: [["gus", "Cooks and rent didn't move. You'd cut the kitchen and the soup would still cost $6."]],
            },
            {
                text: "Cost per meal rose to $6, so ask every donor to give 50% more this year to cover it, since donors care about hungry people and the meals matter. The risk is donors saying no, so send them photos of the empty soup pots and the long line outside.",
                reply: [["gus", "Donors give a fixed amount. And we haven't fixed why food got pricier."]],
            },
        ],
        after: [["fizz", "Food bank on Monday. Farms on Tuesday. Chandelier stays."], ["gus", "Over the soup, please. For the ambience."]],
    },
    partner: [["fizz", "Why not just cut overhead? Donors hate overhead."], ["wren", "Overhead didn't move. Cutting the cooks means fewer meals, not cheaper ones."]],
    hints: ["Same soup, same meals, higher cost.", "Split the meal into food, cooks and rent. Which one moved?", "What did the grocery store used to give for free?"],
};

const schoolhouse: CaseData = {
    id: "schoolhouse",
    brief: {
        company: "Bookworm Club",
        text: "Your client is Bookworm Club, an after-school reading program that helps 200 kids a year in its home town. A foundation will give $150K to open a second site in Far Bank, a town across the river, but only for the first year. The director has asked whether to open there, and how to keep it going after that.",
    },
    host: "quill",
    title: "The Schoolhouse",
    caseType: "Expand to a new town",
    prompt: [
        ["quill", "Free money for a new town! And a bridge! And kids! Yes! Yes! Yes!"],
        ["wren", "Who pays in year two?"],
        ["quill", "Future Quill. She's very responsible. I've never met her."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to open in Far Bank, and how to keep it going", ok: true },
                { text: "spend the $150K on growing the home town's program instead", reply: [["gus", "The grant is for Far Bank. And the question is whether to go there."]] },
                { text: "open a site in every town along the river, starting with Far Bank", reply: [["quill", "Yes!"], ["gus", "One town, one grant. Start there."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "kids helped, at a site we can keep paying for", ok: true },
                { text: "how quickly we can spend the whole grant on the new site", reply: [["gus", "Spending fast isn't helping. And then it's gone."]] },
                { text: "the number of sites Bookworm Club runs by the end of the year", reply: [["gus", "More sites isn't more kids helped if one closes."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "the $150K only covers the first year", ok: true },
                { text: "the foundation will pay every year", reply: [["quill", "Will it?"], ["gus", "Only the first year. That's the whole puzzle."]] },
                { text: "the new site must cost nothing to run", reply: [["gus", "Teachers and books cost money. The question is who pays."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether to open in Far Bank and how to keep it running, when the $150K only covers the first year."],
        ["quill", "Yes. And Future Quill would like a plan."],
    ],
    lanterns: [
        { q: "What does a site cost to run each year?", useful: true, reply: [["quill", "Ours costs $100K a year: two teachers, books and a lot of snacks."]] },
        { q: "Do Far Bank kids need it?", useful: true, reply: [["quill", "Their school says a third of kids read below grade level. Nobody runs a program there."]] },
        { q: "Who in Far Bank might help pay?", useful: true, reply: [["quill", "The library offered us a free room. The town council hasn't been asked yet."]] },
        { q: "What's your favorite book?", useful: false, reply: [["quill", "All of them!"], ["gus", "Lovely. Doesn't pay for year two."]] },
        { q: "How wide is the river?", useful: false, reply: [["gus", "The bridge is half built. That's not the hard part."]] },
        { q: "Could we open a site on the moon?", useful: false, reply: [["quill", "Moon kids need books too!"], ["gus", "Far Bank first."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Do Far Bank kids need us? (reading levels, other programs)", critical: true },
            { text: "What does a site cost, to start and each year? (teachers, room, books)", critical: true },
            { text: "Who pays after year one? (town council, local donors, other grants)", critical: true },
            { text: "Can we run two sites well? (staff, training, keeping quality)", critical: true },
            { text: "How do we spend the grant as fast as possible? (big launch)", critical: false, coach: [["gus", "Fast spending leaves nothing for year two."]] },
            { text: "Should we rename ourselves for the new town? (branding)", critical: false, coach: [["quill", "Bookworm Club International!"], ["gus", "A name doesn't pay teachers."]] },
            { text: "How do other programs teach reading? (methods)", critical: false, coach: [["gus", "Our method already works at home. The question is the new site."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Do Far Bank kids need us?", ok: true },
            { text: "Who pays after year one?", partial: true, reply: [["gus", "That's the hard part. But first make sure the need is real."]] },
            { text: "Can we run two sites well?", reply: [["gus", "That's how. Decide whether first."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Open, but only once local funders are lined up for year two", ok: true },
            { text: "Open right away, since free money for a year is free money", reply: [["gus", "Free for one year. Then a room full of kids and no teachers."]] },
            { text: "Don't open, since one-year grants always leave you stuck", reply: [["gus", "Grants that start things are normal. You just plan the handoff."]] },
        ],
    },
    data: {
        card: "A new site costs $50K to set up and $100K a year to run, or $80K a year with the library's free room. Far Bank's council could give $30K a year, and local businesses say about $40K a year.",
        options: [
            { text: "The grant covers setup and year one with $20K left. After that, local money covers $70K of the $80K.", ok: true },
            { text: "The grant is $150K and a site costs $100K a year, so it lasts a year and a half. No plan needed yet.", reply: [["gus", "That forgets the $50K setup. And it still runs out."]] },
            { text: "Local money is only $70K, less than the $100K a site costs a year. It can't last, so don't open.", reply: [["gus", "With the free library room it's $80K, not $100K. The gap is small."]] },
        ],
    },
    math: {
        q: "Setup costs $50K and running costs $80K a year with the free room. How much of the $150K grant is left after year one?",
        options: [{ text: "$0" }, { text: "$20K", ok: true }, { text: "$70K" }],
    },
    close: {
        options: [
            {
                text: "Open in Far Bank, in the library's free room. The $150K covers setup and year one with $20K left, and local money covers $70K of the $80K a year after. Save the $20K for the gap and sign the council before opening. The risk is pledges falling through, so start with one class.",
                ok: true,
            },
            {
                text: "Open in Far Bank right away and spend the whole $150K in year one on a bigger site with three teachers, since a third of the kids there read below grade level. The risk is year two, so apply for another big grant next spring to cover the second year.",
                reply: [["gus", "A bigger site with no money for year two closes on the kids it just started helping."]],
            },
            {
                text: "Don't open in Far Bank. A site costs $100K a year and local money only covers $70K of it, so it can't last past year one. The risk is Far Bank kids going without, so put our reading lessons online for Far Bank kids for free instead.",
                reply: [["gus", "With the free room it's $80K. A $10K gap is a plan, not a no."]],
            },
        ],
        after: [["quill", "The council signs first. Then the bridge. Then the kids."], ["gus", "Then the snacks."]],
    },
    partner: [["quill", "What if the council says no?"], ["wren", "Then we wait. A site that closes after a year hurts kids more than one that never opened."]],
    hints: ["Quill hears 'free money' and says yes three times.", "Is the need real, what does a site cost, and who pays after the grant?", "Add the setup to the first year. What's left for year two?"],
};

const orchard: CaseData = {
    id: "orchard",
    brief: {
        company: "The Kindwater Fund",
        text: "Your client is the Kindwater Fund, a foundation with $300K to give this year to help more kids in the valley finish school. Three programs have asked for the whole $300K. The fund's head has asked which one to fund, and how to show by year end that it worked.",
    },
    host: "okafor",
    title: "The Orchard",
    caseType: "Which program to fund",
    prompt: [
        ["okafor", "Three programs. One pot. Each says it's amazing. What's the return?"],
        ["wren", "On a charity?"],
        ["okafor", "On anything. Here, the return is kids helped. Show me."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "choose which program gets the $300K", ok: true },
                { text: "find more money so all three can be funded", reply: [["okafor", "There is no more."], ["gus", "The pot is $300K. Choose."]] },
                { text: "pick the program with the most exciting pitch", reply: [["okafor", "They're all exciting. That's the problem."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "extra kids who finish school, per dollar", ok: true },
                { text: "number of kids each program reaches", reply: [["gus", "Reaching a kid isn't helping one. Count kids who finish."]] },
                { text: "the lowest overhead of the three programs", reply: [["gus", "Low overhead says how money is split, not whether it works."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "choose now, show results by year end", ok: true },
                { text: "choose after watching all three for a year", reply: [["okafor", "The money goes out this year."], ["gus", "He has to choose now."]] },
                { text: "measure in twenty years, when the kids are grown", reply: [["gus", "He asked to show it worked by year end."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to pick which program gets the $300K, judged by extra kids who finish school per dollar, and show it worked by year end."],
        ["okafor", "Yes. I like a return I can count."],
    ],
    lanterns: [
        { q: "What does each program do?", useful: true, reply: [["okafor", "Tutoring after school. Free bus passes so kids get to class. A laptop for every kid."]] },
        { q: "Has any program been tested?", useful: true, reply: [["okafor", "Tutoring ran a pilot last year. The others have brochures. Very glossy."]] },
        { q: "What would success look like to the fund?", useful: true, reply: [["okafor", "More kids walking across a stage with a diploma. Not more brochures."]] },
        { q: "Which program has the nicest logo?", useful: false, reply: [["okafor", "The laptops. It's shiny."], ["gus", "Logos don't graduate."]] },
        { q: "Which founder is the friendliest?", useful: false, reply: [["gus", "Friendly isn't the return. Ask what each one changes."]] },
        { q: "How many apples grow here?", useful: false, reply: [["okafor", "Several."], ["gus", "Nice orchard. Wrong question."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What does each program actually change? (kids reached vs kids who finish)", critical: true },
            { text: "What does each extra graduate cost? (cost per result)", critical: true },
            { text: "How sure are we it works? (pilots, tests, proof)", critical: true },
            { text: "Can we measure it by year end? (school records, tracking)", critical: true },
            { text: "Which has the lowest overhead? (admin share)", critical: false, coach: [["gus", "Overhead tells you how money is split, not whether kids finish school."]] },
            { text: "Which program reaches the most kids? (headcount)", critical: false, coach: [["gus", "Reach is what a program does. We want what it changes."]] },
            { text: "Which program is most famous? (press, awards)", critical: false, coach: [["okafor", "Awards don't graduate either."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What does each program actually change?", ok: true },
            { text: "What does each extra graduate cost?", partial: true, reply: [["gus", "That's the comparison. First be clear what counts as a result."]] },
            { text: "Can we measure the results by year end?", reply: [["gus", "Measuring comes after choosing what to measure."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The cheapest proven result per kid wins, not the biggest reach", ok: true },
            { text: "The program that reaches the most kids will do the most good", reply: [["gus", "Reaching isn't helping. Watch the kids who finish."]] },
            { text: "The program with the lowest overhead is the best use of money", reply: [["gus", "A cheap office doesn't mean kids finish school."]] },
        ],
    },
    data: {
        card: "Each program costs $300K. Tutoring: reaches 300 kids, 150 more finish school (tested in a pilot). Bus passes: reaches 600, 100 more finish. Laptops: reaches 3,000, 50 more finish.",
        options: [
            { text: "Tutoring reaches the fewest kids but gets the most to finish school, and it's been tested.", ok: true },
            { text: "Laptops reach 3,000 kids, ten times tutoring, so they spread the money furthest.", reply: [["gus", "Furthest, but only 50 more kids finish. Reach isn't the result."]] },
            { text: "Bus passes sit in the middle on both counts, so they're the safe, sensible choice here.", reply: [["gus", "Middle isn't best. Tutoring gets 50 more kids through for the same money."]] },
        ],
    },
    math: {
        q: "Tutoring costs $300K and gets 150 more kids to finish school. What does each extra graduate cost?",
        options: [{ text: "$200" }, { text: "$2,000", ok: true }, { text: "$20,000" }],
    },
    close: {
        options: [
            {
                text: "Fund tutoring. For $300K it gets 150 more kids to finish school, $2,000 each, versus $3,000 for bus passes and $6,000 for laptops, and it's the only one tested. Track finishers with the schools by year end. The risk is it not scaling, so pay in two halves.",
                ok: true,
            },
            {
                text: "Fund laptops. They reach 3,000 kids for $300K, just $100 per kid reached, a tenth of what tutoring costs per kid. Count the laptops handed out by year end. The risk is broken screens, so set aside some of the money for repairs and spare chargers.",
                reply: [["gus", "Cheap per kid reached, but only 50 more finish. That's $6,000 a graduate."]],
            },
            {
                text: "Split the $300K evenly, $100K to each program, so every group of kids gets some help and nobody is left out. Count the kids each one reaches by year end. The risk is small results, so renew all three next year and compare them after.",
                reply: [["okafor", "Three small bets on two weaker programs."], ["gus", "Put the money where it does the most."]],
            },
        ],
        after: [["okafor", "Two thousand dollars a graduate. That's a return."], ["gus", "He smiled. Somebody write it down."]],
    },
    partner: [["okafor", "What if bus passes would work better than we think?"], ["wren", "Then fund a small test next year. Put this year's money on what's proven."]],
    hints: ["Okafor wants a return, counted in kids.", "Reaching a kid and helping a kid finish school are different numbers.", "Divide each program's cost by the extra kids who finish."],
};

export const world: WorldDef = {
    id: "nonprofit",
    placeDefs: {
        nonprofit: {
            id: "nonprofit",
            bg: "room_industry_nonprofit",
            title: "The Mill",
            formulas: true,
            wrenX: 240,
            gusX: 400,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1000 },
            props: [],
        },
        gala_falls: {
            id: "gala_falls",
            bg: "room_nonprofit_gala_falls",
            title: "Gala Falls",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "plum", key: "char_plum_closed", x: 1050 },
            caseId: "gala_falls",
            props: [],
            doneLines: [["plum", "Four hundred monthly donors and counting. The goose signed up twice."]],
        },
        soup_kitchen: {
            id: "soup_kitchen",
            bg: "room_nonprofit_soup_kitchen",
            title: "The Soup Kitchen",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "fizz", key: "char_fizz_closed", x: 1040 },
            caseId: "soup_kitchen",
            props: [],
            doneLines: [["fizz", "Four dollars a bowl again. The chandelier approves."]],
        },
        schoolhouse: {
            id: "schoolhouse",
            bg: "room_nonprofit_schoolhouse",
            title: "The Schoolhouse",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "quill", key: "char_quill_closed", x: 1040 },
            caseId: "schoolhouse",
            props: [],
            doneLines: [["quill", "The council signed! Future Quill says thank you."]],
        },
        orchard: {
            id: "orchard",
            bg: "room_nonprofit_orchard",
            title: "The Orchard",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "okafor", key: "char_okafor_closed", x: 1040 },
            caseId: "orchard",
            props: [],
            doneLines: [["okafor", "Tutoring is funded. I'm counting diplomas, not brochures."]],
        },
    },
    cases: { gala_falls: galaFalls, soup_kitchen: soupKitchen, schoolhouse, orchard },
    rooms: ["world_nonprofit_map", "nonprofit_gala_falls", "nonprofit_soup_kitchen", "nonprofit_schoolhouse", "nonprofit_orchard"],
    industry: "nonprofit",
    name: "Kindwater Valley",
    tagline: "Follow the dollar down the Giving River",
    map: "room_world_nonprofit_map",
    hq: "nonprofit",
    places: ["gala_falls", "soup_kitchen", "schoolhouse", "orchard"],
    areas: {
        nonprofit: {
            what: "Barnaby's mill, where every dollar pools and the budget balances",
            label: [500, 830],
            outline: [[400, 665], [560, 660], [615, 690], [615, 750], [570, 762], [405, 752]],
        },
        gala_falls: {
            what: "the waterfall where the dollars come in",
            label: [420, 200],
            outline: [[195, 10], [280, 10], [285, 300], [430, 340], [525, 440], [460, 495], [200, 495], [130, 460], [130, 440], [195, 400]],
        },
        soup_kitchen: {
            what: "the kitchen where dollars become dinners",
            label: [880, 520],
            outline: [[510, 560], [600, 528], [720, 533], [748, 565], [742, 658], [515, 658]],
        },
        schoolhouse: {
            what: "the schoolhouse across the bridge, in a brand-new town",
            label: [1395, 340],
            outline: [[1335, 505], [1335, 450], [1355, 405], [1400, 425], [1450, 440], [1455, 505]],
        },
        orchard: {
            what: "the orchard at the river's end, where good gets counted",
            label: [1600, 930],
            outline: [[1390, 760], [1440, 712], [1835, 700], [1838, 850], [1700, 865], [1400, 805]],
        },
    },
    intro: [
        ["barnaby", "Wren! Gus! Welcome to Kindwater Valley. Mind the river. It's full of money."],
        ["gus", "The river is money?"],
        ["barnaby", "Donated money. Here, nobody keeps a profit. Every dollar flows in, and every dollar flows out to do some good."],
        ["barnaby", "It comes in at Gala Falls, pools here at my mill, and flows down to the kitchen, the schoolhouse and the orchard."],
        ["barnaby", "No profit doesn't mean no math. What comes in has to cover what goes out, or the river runs dry."],
        ["barnaby", "And instead of profit, we measure impact: meals served, kids reading, good actually done."],
        ["barnaby", "Helga, the valley's biggest donor, comes at Harvest Day to pick who gets her gift. Everybody downstream is stuck."],
        ["gus", "Then we follow the dollar. Start at the falls and go with the flow."],
    ],
    lessons: {
        gala_falls: [
            ["plum", "Welcome to Gala Falls, where the money comes in! Mostly in fancy dresses."],
            ["plum", "Money comes from donors big and small, grants from foundations, and earned income, like selling things."],
            ["gus", "And raising it costs money too?"],
            ["plum", "Apparently! Tents. Bands. Fountains. What's left after the party is what reaches the animals."],
        ],
        soup_kitchen: [
            ["fizz", "Down the river, the money turns into soup! That's program spending: money doing the actual good."],
            ["fizz", "The rest is overhead: rent, managers, the electric bill. Donors love to hate it."],
            ["gus", "But somebody has to keep the stove on."],
            ["fizz", "Exactly! What we really watch is cost per meal. Lower cost, more bowls for the same money."],
        ],
        schoolhouse: [
            ["quill", "Over the bridge! A new town! Growing a non-profit means opening new places, like this one."],
            ["quill", "Grants love to start new things. They hate paying the bills in year two."],
            ["gus", "So before you open, you find who pays once the grant runs out."],
        ],
        orchard: [
            ["okafor", "The river ends here. This is where we count what the money actually did."],
            ["okafor", "A business counts profit. A non-profit counts impact: the good each dollar buys."],
            ["gus", "So the best program isn't the busiest one. It's the one that does the most good per dollar."],
        ],
    },
    ready: [
        ["barnaby", "The whole river's flowing again! Helga's arrived for Harvest Day."],
        ["gus", "Click Barnaby when you're ready to pitch the whole valley."],
    ],
    finale: {
        title: "Harvest Day",
        intro: [
            ["narrator", "Lanterns line the river. The whole valley gathers at the mill. Helga sits, checkbook open."],
            ["helga", "Four stops down the river. One sentence each. Convince me my money does good."],
        ],
        steps: [
            {
                caseId: "gala_falls",
                ask: [["helga", "The falls. Why should the shelter get my money?"]],
                options: [
                    { text: "It's swapping a costly gala for steady monthly donors and a grant.", ok: true },
                    { text: "It's throwing an even bigger gala, with two chocolate fountains.", reply: [["helga", "And who pays for the fountains?"], ["gus", "The gala ate $300K. Bigger eats more."]] },
                    { text: "It's trimming animal care by $200K so the budget balances.", reply: [["helga", "Then I fund fewer dogs."], ["gus", "The fix was funding, not cuts."]] },
                ],
            },
            {
                caseId: "soup_kitchen",
                ask: [["helga", "The kitchen. What happens to a dollar there?"]],
                options: [
                    { text: "New food donors bring a meal back from $6 to $4, with no fewer meals.", ok: true },
                    { text: "Cutting a cook trims overhead, so more of each dollar is food.", reply: [["helga", "The cooks didn't change."], ["gus", "Food did. Fix the food."]] },
                    { text: "Asking donors for 50% more covers the higher cost of soup.", reply: [["helga", "I am the donors."], ["gus", "Fix the cost before asking for more."]] },
                ],
            },
            {
                caseId: "schoolhouse",
                ask: [["helga", "The schoolhouse. Why trust a new site?"]],
                options: [
                    { text: "Local funders sign before it opens, so it lasts past the one-year grant.", ok: true },
                    { text: "The grant pays for a big site with three teachers right away.", reply: [["helga", "And in year two?"], ["gus", "It closes. That's why we sign locals first."]] },
                    { text: "It stays closed, and the lessons go online for free instead.", reply: [["helga", "A $10K gap stopped you?"], ["gus", "It was a small gap with a plan."]] },
                ],
            },
            {
                caseId: "orchard",
                ask: [["helga", "The orchard. Where does the fund's money go?"]],
                options: [
                    { text: "Tutoring: 150 more kids finish school, at $2,000 each, and it's proven.", ok: true },
                    { text: "Laptops: 3,000 kids reached, more than the other two combined.", reply: [["helga", "Reached. Did they finish?"], ["gus", "Only 50 did."]] },
                    { text: "All three, $100K each, so nobody feels left out.", reply: [["helga", "My money is not a participation trophy."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole river together?",
            options: [
                { text: "No profit to keep, so every dollar must be raised steadily, spent well, and proven to do good.", ok: true },
                { text: "Lowest overhead wins, so every dollar should go to programs and none to running things.", reply: [["helga", "Then who cooks the soup?"], ["fizz", "Not the chandelier!"]] },
                { text: "Raise as much as you can, because more money in always means more good done.", reply: [["helga", "Money in isn't good done."], ["gus", "Ask what each dollar bought."]] },
            ],
        },
        outro: [
            ["helga", "Raised, spent, counted. Every stop on the river. I am writing a very large check."],
            ["narrator", "The lanterns float downstream, past the falls, the mill, the kitchen and the bridge, all the way to the orchard."],
            ["barnaby", "Kindwater Valley is flowing! Come back any time. The river always needs another dollar."],
        ],
    },
};
