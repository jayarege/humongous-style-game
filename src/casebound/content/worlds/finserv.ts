import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Penny River, the Financial Services world. Its quirk: finance doesn't make anything you can hold. It moves other
 * people's money and keeps a small slice each time the money passes by. So the map is a river of coins, and you follow
 * one coin downstream past the four things people do with money, each with a business taking its slice: spend it
 * (the Toll Bridge, payments: market sizing), save it (the Deposit Dam, a bank: profitability), protect it (the Rainy
 * Day Pond, insurance: pricing), grow it (the Coin Orchard, asset management: growth). Cases are original, written
 * for the game.
 */

const tollBridge: CaseData = {
    id: "toll_bridge",
    brief: {
        company: "Tapster",
        text: "Your client is Tapster, a startup that makes tap-to-pay card readers for farmers' market stalls. It charges stalls 2.5% of every card sale. Investors will back it only if it can reach $10M of revenue a year within 3 years. The founder has asked how big the farmers' market opportunity is, and whether it's enough.",
    },
    host: "fizz",
    title: "The Toll Bridge",
    caseType: "Market sizing",
    prompt: [
        ["fizz", "Every stall! Every market! Every swipe! Two and a half percent of all of it! We'll be rich by lunch!"],
        ["wren", "How much do the stalls actually sell?"],
        ["fizz", "Lots of turnips. Lots. I haven't counted the turnips."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "size Tapster's market and say if it's enough", ok: true },
                { text: "design a cheaper card reader so more stalls buy one", reply: [["gus", "That's a fix for a problem we haven't found. Size it first."]] },
                { text: "pick which farmers' markets to visit first", reply: [["fizz", "The big one! With the goats!"], ["gus", "A sales plan. The founder asked how big the market is."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "yearly revenue for Tapster, against the $10M bar", ok: true },
                { text: "total yearly sales at every farmers' market stall", reply: [["gus", "That's the stalls' money. Tapster only keeps a slice of it."]] },
                { text: "the number of stalls that could use a reader", reply: [["gus", "Worth counting, but investors asked about revenue, not stalls."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within 3 years", ok: true },
                { text: "by this Saturday's market", reply: [["fizz", "I could be very fast!"], ["gus", "The investors said 3 years."]] },
                { text: "within 10 years", reply: [["gus", "Listen for the deadline. It's 3 years."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know how much revenue farmers' markets could bring Tapster, and whether it reaches the $10M a year investors want within 3 years."],
        ["fizz", "And whether I'm rich by lunch."],
        ["gus", "Probably not by lunch."],
    ],
    lanterns: [
        { q: "Does Tapster keep the whole 2.5%?", useful: true, reply: [["fizz", "Oh. No. The card network and the shopper's bank take 2%. We keep half a percent."]] },
        { q: "How do shoppers pay at markets now?", useful: true, reply: [["fizz", "About half in cash. Grandmas love cash. The rest by card, on clunky old readers."]] },
        { q: "Who else hates clunky card readers?", useful: true, reply: [["fizz", "Food trucks! Craft fairs! Lemonade stands! They all grumble at me."]] },
        { q: "How does tapping a card work?", useful: false, reply: [["gus", "A tiny radio in the card. Clever, and it doesn't size a market."]] },
        { q: "How many turnips get sold?", useful: false, reply: [["fizz", "So many."], ["gus", "Count dollars, not turnips."]] },
        { q: "What color should the reader be?", useful: false, reply: [["fizz", "Turnip purple!"], ["gus", "Later. First find out if anyone pays for it."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "How much do stalls sell by card each year? (markets, stalls, days open, sales per day, card share)", critical: true },
            { text: "How much of each swipe does Tapster keep? (its fee, minus the network's and banks' cut)", critical: true },
            { text: "What share of stalls can Tapster win? (rival readers, switching, price)", critical: true },
            { text: "Is there more beyond farmers' markets? (food trucks, craft fairs, cash turning into cards)", critical: true },
            { text: "How do we build the reader cheaper? (parts, factory)", critical: false, coach: [["gus", "Costs matter later. Right now we're measuring the size of the pie."]] },
            { text: "Should Tapster lend money to farmers? (loans)", critical: false, coach: [["gus", "A whole new business. Size the one we have first."]] },
            { text: "When do turnips grow? (seasons)", critical: false, coach: [["fizz", "In the ground!"], ["gus", "Markets open on set days. That fits in the first bucket."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "How much do stalls sell by card each year?", ok: true },
            { text: "How much of each swipe does Tapster keep?", partial: true, reply: [["gus", "Important, but find the size of the river before the size of the slice."]] },
            { text: "Is there more beyond farmers' markets?", reply: [["gus", "Size the core market first. Then look past it if it falls short."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Card sales are big, but Tapster's slice is thin, so markets may fall short", ok: true },
            { text: "2.5% of every sale at every market is plenty, so the answer is an easy yes", reply: [["gus", "Not every sale is by card, and Tapster doesn't keep all 2.5%."]] },
            { text: "Farmers' markets are tiny, so drop them now and find another idea", reply: [["gus", "You haven't sized it yet. Don't kill an idea on a hunch."]] },
        ],
    },
    data: {
        card: "There are 2,000 farmers' markets with 50 stalls each, open 50 days a year. A stall sells $1,000 a day, and half of that is paid by card, so stalls take $2.5B a year by card. Tapster keeps 0.5% of each card sale.",
        options: [
            { text: "Even with every stall, Tapster keeps about $12.5M a year. $10M means winning 80% of them.", ok: true },
            { text: "Stalls take $2.5B by card and Tapster charges 2.5%, so that's over $60M a year. Easy.", reply: [["gus", "Tapster only keeps 0.5%. The network and the banks take the other 2%."]] },
            { text: "Stalls sell $5B a year, and half a percent of that is $25M. Well over the $10M bar.", reply: [["gus", "Half of that $5B is cash. Tapster only earns on card sales."]] },
        ],
    },
    math: {
        q: "Stalls take $2.5B a year by card, and Tapster keeps 0.5% of each card sale. What would Tapster earn if it won every stall?",
        options: [{ text: "$1.25M" }, { text: "$12.5M", ok: true }, { text: "$125M" }],
    },
    close: {
        options: [
            {
                text: "Farmers' markets alone aren't enough: winning every stall earns about $12.5M a year, so $10M needs 80% of them. Add food trucks and craft fairs, who hate their readers too. The risk is rivals there, so size those next.",
                ok: true,
            },
            {
                text: "It's enough. Stalls take $2.5B a year by card and Tapster charges 2.5%, so even a quarter of the stalls brings in over $15M. The risk is rival readers, so give the first three months free to win stalls fast.",
                reply: [["gus", "Tapster keeps 0.5%, not 2.5%. The network and the banks take the rest."]],
            },
            {
                text: "It's too small. Half of all market sales are cash, so drop farmers' markets and turn Tapster into a lending app for farmers. The risk is that lending is new to us, so hire a banker first and start with small loans.",
                reply: [["gus", "Too quick to quit. The same reader works at food trucks and fairs. Grow the market, don't leave it."]],
            },
        ],
        after: [["fizz", "Half a percent. Of a lot. In more places."], ["gus", "Every swipe a crumb. Enough crumbs make a loaf."], ["fizz", "Now I'm hungry."]],
    },
    partner: [["fizz", "What if the grandmas switch from cash to cards?"], ["wren", "Then the card share goes up, and so do we. That's a good risk to have."]],
    hints: ["Fizz thinks Tapster keeps all 2.5% of everything.", "Size the card sales first, then the slice Tapster actually keeps.", "If every stall isn't enough, who else hates their card reader?"],
};

const depositDam: CaseData = {
    id: "deposit_dam",
    brief: {
        company: "Bunch Savings",
        text: "Your client is Bunch Savings, a small-town bank. It takes in savings and lends them out as home and car loans. Its profit fell from $20M to $8M last year, even though it lent more than ever. The owner wants profit back to $20M within 2 years, and has asked why it fell.",
    },
    host: "barnaby",
    title: "The Deposit Dam",
    caseType: "Profitability",
    prompt: [
        ["barnaby", "We lent more money than ever. More loans, more people, more everything. And somehow, less profit. It's always raining on me."],
        ["wren", "Who did the new loans go to?"],
        ["barnaby", "Anyone who asked nicely. And a few who asked rudely."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find why profit fell and how to bring it back", ok: true },
                { text: "find how to lend out even more money next year", reply: [["gus", "Lending more is what they just did. Diagnose first."]] },
                { text: "find how to bring in more savers' deposits", reply: [["gus", "That's a fix. We don't know what broke yet."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit, back to $20M", ok: true },
                { text: "total loans, as many as possible", reply: [["gus", "Loans went up and profit went down. That's the puzzle."]] },
                { text: "the number of customers at the bank", reply: [["barnaby", "We have loads. That's not cheering me up."], ["gus", "The owner asked about profit."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within 2 years", ok: true },
                { text: "within one quarter", reply: [["gus", "The owner said 2 years. Don't rush a bank."]] },
                { text: "by the end of the decade", reply: [["barnaby", "I'll be soggy by then."], ["gus", "He said 2 years."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So profit fell from $20M to $8M while lending grew, and you want to know why, and how to get back to $20M within 2 years."],
        ["barnaby", "Yes. And an umbrella, if you have one."],
    ],
    lanterns: [
        { q: "What do you pay savers, and charge borrowers?", useful: true, reply: [["barnaby", "Savers get 2%. Borrowers pay 7%. We keep the gap, the spread. Same as last year."]] },
        { q: "Are more borrowers failing to pay back?", useful: true, reply: [["barnaby", "Lots of the new ones. The rude ones, mostly. We call that default."]] },
        { q: "How are loan officers paid?", useful: true, reply: [["barnaby", "A bonus for every loan they make. I thought it would cheer them up. It did."]] },
        { q: "What does the bank's logo look like?", useful: false, reply: [["barnaby", "A cloud."], ["gus", "Fitting, but not why profit fell."]] },
        { q: "How do banks work in other countries?", useful: false, reply: [["gus", "Much the same. The problem is in this bank."]] },
        { q: "Should we open a branch on the moon?", useful: false, reply: [["barnaby", "It never rains there."], ["gus", "Fix the leak before building anything new."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Is it revenue or costs? (interest earned, interest paid, staff, loan losses)", critical: true },
            { text: "Is the spread shrinking? (what we pay savers vs what we charge borrowers)", critical: true },
            { text: "Are loans going bad? (defaults, who the new borrowers are, how loans get approved)", critical: true },
            { text: "Is it the market or just us? (are other banks' profits down too?)", critical: true },
            { text: "Should we open branches in new towns? (expansion)", critical: false, coach: [["gus", "That's growth. Find the leak first."]] },
            { text: "How do we approve loans even faster? (online forms)", critical: false, coach: [["gus", "Faster lending is how we got here."]] },
            { text: "What color should the vault be? (decor)", critical: false, coach: [["barnaby", "Gray. Like the sky."], ["gus", "Not a profit driver."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Is it revenue or costs?", ok: true },
            { text: "Are loans going bad?", partial: true, reply: [["gus", "Good instinct, but first find which side of the sum moved."]] },
            { text: "Is the spread shrinking?", reply: [["gus", "Maybe, but split revenue and costs before you pick one piece."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Many new loans went to risky borrowers, and their defaults ate the profit", ok: true },
            { text: "Savers are paid too much, so cut the savings rate to widen the spread", reply: [["gus", "Barnaby said the spread is the same as last year. Lending is what changed."]] },
            { text: "Lending more always earns more, so a cost like staff must have jumped", reply: [["gus", "Staff grew a little. The new loans themselves are the bigger change."]] },
        ],
    },
    data: {
        card: "Bunch lent $200M more last year and earned a $10M spread on it, a 5% spread like the year before. But 10% of the new loans defaulted, and each lost about its whole amount. Loan officers earn a bonus for every loan, good or bad.",
        options: [
            { text: "The new loans lost about $20M to defaults and earned $10M. Bonuses paid for lending, not for being repaid.", ok: true },
            { text: "The spread held at 5%, so lending isn't the problem. Look for some other cost that jumped last year.", reply: [["gus", "The spread is fine. The defaults are not."]] },
            { text: "Only 10% defaulted, so 90% of the new loans are fine. Keep lending; it's mostly working.", reply: [["gus", "A default loses the whole loan. One bad loan wipes out the spread on many good ones."]] },
        ],
    },
    math: {
        q: "The $200M of new loans earned a $10M spread, but 10% of them defaulted and were lost completely. What did the new loans do to profit?",
        options: [{ text: "Added $10M" }, { text: "Cut it by $10M", ok: true }, { text: "Cut it by $20M" }],
    },
    close: {
        options: [
            {
                text: "Profit fell because the new loans lost more to defaults than they earned: about $20M lost against a $10M spread. Pay bonuses for loans repaid, not loans made, and tighten approvals. The risk is lending less, so grow only with borrowers who repay.",
                ok: true,
            },
            {
                text: "Profit fell because the spread is too thin. Raise loan rates from 7% to 9% so every loan earns more, which adds millions on the loans we already have. The risk is borrowers leaving, so offer a lower rate to our best customers to keep them.",
                reply: [["gus", "The spread didn't change. And higher rates draw riskier borrowers, not fewer defaults."]],
            },
            {
                text: "Profit fell because costs grew when we hired more loan officers. Cut the team back to last year's size and keep lending the same amount through an online form. The risk is slower service, so add a chatbot to answer savers' questions.",
                reply: [["gus", "Staff is a small cost. Lending to anyone through a form would make the defaults worse."]],
            },
        ],
        after: [["barnaby", "Pay for loans that come back, not loans that go out."], ["wren", "Exactly."], ["barnaby", "Is that... a sunbeam?"]],
    },
    partner: [["barnaby", "What if we turn away good people?"], ["wren", "Check who repays. Lend to them first, and start the others with small loans."]],
    hints: ["Barnaby lent more than ever, and profit fell.", "A bank earns the spread, but loses the whole loan when someone doesn't pay.", "Who got the new loans, and what were the loan officers paid for?"],
};

const rainyPond: CaseData = {
    id: "rainy_pond",
    brief: {
        company: "Bagsafe",
        text: "Your client is Bagsafe, a new insurance company that pays travelers when an airline loses their suitcase. It plans to sell its policy on 100K trips next year. The founder has asked what price to charge per trip so that Bagsafe makes a profit.",
    },
    host: "helga",
    title: "The Rainy Day Pond",
    caseType: "Pricing",
    prompt: [
        ["helga", "I have lost eleven suitcases! Eleven! So I shall insure everyone's, for one dollar a trip!"],
        ["wren", "How often do bags actually get lost?"],
        ["helga", "To me? Always. To other people? I assumed always too."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "set the price per trip for Bagsafe's suitcase policy", ok: true },
                { text: "find how to stop airlines losing suitcases", reply: [["gus", "Noble, but Bagsafe sells insurance, not luggage tags."]] },
                { text: "decide which countries to launch Bagsafe in first", reply: [["gus", "A launch question. The founder asked for a price."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit per trip, at a price people pay", ok: true },
                { text: "the number of travelers who sign up next year", reply: [["gus", "At one dollar you'd sign up lots of travelers and lose money on every one."]] },
                { text: "the number of lost bags found again", reply: [["helga", "Mine are never found."], ["gus", "Nice for travelers. The founder asked about profit."]] },
            ],
        },
        {
            label: "Scale",
            options: [
                { text: "for 100K trips next year", ok: true },
                { text: "for every trip in the world", reply: [["gus", "Ambitious. The plan is 100K trips next year."]] },
                { text: "for Helga's own trips only", reply: [["helga", "I'd go broke on myself!"], ["gus", "The policy is for travelers in general."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you need a price per trip for the suitcase policy that makes Bagsafe a profit and that travelers will pay, for 100K trips next year."],
        ["helga", "Yes! And maybe not one dollar?"],
        ["gus", "Let's find out."],
    ],
    lanterns: [
        { q: "How often does an airline lose a bag for good?", useful: true, reply: [["helga", "The airport says about 1 trip in 200. Not 1 in 1. That surprised me."]] },
        { q: "What do we pay when one is lost?", useful: true, reply: [["helga", "$400, for a new suitcase and new socks. Socks are important."]] },
        { q: "What would travelers pay?", useful: true, reply: [["helga", "I asked at the gate. Most would pay $5 a trip. Nobody would pay $10."]] },
        { q: "Why do airlines lose bags?", useful: false, reply: [["gus", "Interesting, but we're pricing the risk, not fixing it."]] },
        { q: "What's in Helga's suitcase?", useful: false, reply: [["helga", "Socks. And a smaller suitcase."], ["gus", "That's not a price."]] },
        { q: "Should we insure umbrellas too?", useful: false, reply: [["gus", "A new product. Price this one first."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What will claims cost per trip? (how often bags are lost, what we pay each time)", critical: true },
            { text: "What else does a policy cost? (selling it, handling claims, a safety cushion)", critical: true },
            { text: "What will travelers pay? (what it's worth to them, what the airline pays anyway, rivals)", critical: true },
            { text: "Who buys, and are they riskier? (people who lose bags a lot, how we sell it)", critical: true },
            { text: "How do we help airlines lose fewer bags? (better tags)", critical: false, coach: [["gus", "That's the airline's job. We price the risk as it is."]] },
            { text: "Should we insure cars too? (new products)", critical: false, coach: [["gus", "A growth idea. Today is one price for one policy."]] },
            { text: "What should the logo be? (a suitcase with wings)", critical: false, coach: [["helga", "Wings!"], ["gus", "Logos don't price risk."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What will claims cost per trip?", ok: true },
            { text: "What will travelers pay?", partial: true, reply: [["gus", "That's the ceiling. Find what a trip costs us first, the floor."]] },
            { text: "Who buys, and are they riskier?", reply: [["gus", "Important, but find the average claim cost first, then adjust it."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Lost bags are rare, so a few dollars a trip covers claims with profit left", ok: true },
            { text: "Price at one dollar so lots of people buy, then raise the price later", reply: [["gus", "Every policy sold below cost is a bigger loss with more buyers."]] },
            { text: "Price high, around $20, because one lost bag costs us $400", reply: [["gus", "Most trips never lose a bag. Price the average, not the worst case."]] },
        ],
    },
    data: {
        card: "1 trip in 200 has a bag lost for good, and Bagsafe pays $400 each time. Selling and handling cost $1 per trip. Most travelers would pay $5, nobody $10. Travelers who've lost bags before are twice as likely to buy.",
        options: [
            { text: "Claims cost about $2 a trip, plus $1 to sell. At $5 we keep $2, if not only the unlucky buy.", ok: true },
            { text: "A lost bag costs $400, so price near the most anyone mentioned. Charge $10 to be safe.", reply: [["gus", "Only 1 trip in 200 loses a bag. And nobody would pay $10."]] },
            { text: "Claims cost $2 a trip, so charging $3 covers it with a dollar to spare. Cheapest wins.", reply: [["gus", "You forgot the $1 to sell and handle each trip. At $3 we earn nothing."]] },
        ],
    },
    math: {
        q: "1 trip in 200 has a bag lost for good, and Bagsafe pays $400 each time. What do claims cost per trip, on average?",
        options: [{ text: "$0.50" }, { text: "$2", ok: true }, { text: "$8" }],
    },
    close: {
        options: [
            {
                text: "Charge $5 a trip. Claims cost about $2 and selling $1, so we keep $2 a trip, about $200K on 100K trips. Sell it with the plane ticket so everyone joins the pool, not just the unlucky. The risk is riskier buyers, so watch claims monthly.",
                ok: true,
            },
            {
                text: "Charge $1 a trip, so every traveler signs up and Bagsafe wins the market before rivals do. Claims are rare, so we'll profit once millions join. The risk is losses at first, so raise money from investors to cover the first year.",
                reply: [["gus", "Claims alone cost $2 a trip. More travelers at $1 just means a bigger loss."]],
            },
            {
                text: "Charge $10 a trip. A lost bag costs us $400, so a high price keeps Bagsafe safe even if lots of bags go missing at once. The risk is fewer buyers, so add free socks to every policy so the price feels fair.",
                reply: [["gus", "Nobody would pay $10. A safe price nobody buys earns nothing."]],
            },
        ],
        after: [["helga", "Five dollars, sold with the ticket. And I'm buying one."], ["gus", "You're the risky one."], ["helga", "That's why I'm buying one!"]],
    },
    partner: [["helga", "What if one airport loses everybody's bags in a single day?"], ["wren", "Then the pond pays a lot at once. We keep a cushion, and insure the insurer."]],
    hints: ["Helga wants to charge one dollar because she loses bags a lot.", "Price = what claims cost on average, plus selling costs, plus profit.", "Who joins the pool? If only the unlucky buy, the average breaks."],
};

const coinOrchard: CaseData = {
    id: "coin_orchard",
    brief: {
        company: "Orchard Funds",
        text: "Your client is Orchard Funds, which looks after savers' money for a fee of 1% a year. It manages $5B today, so it earns $50M a year. The CEO wants to double revenue to $100M within 5 years, and has asked how.",
    },
    host: "plum",
    title: "The Coin Orchard",
    caseType: "Growth",
    prompt: [
        ["plum", "We grow people's money in the orchard and keep one coin in a hundred each year. My plan: keep two coins in a hundred! Instant double!"],
        ["wren", "Would the savers stay?"],
        ["plum", "That's the part of the plan with a question mark."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find how Orchard Funds can double its revenue", ok: true },
                { text: "find how to make the funds beat the market every year", reply: [["gus", "Lovely if it happens. No one can promise it, and the CEO asked about revenue."]] },
                { text: "decide whether to raise the fee from 1% to 2%", reply: [["gus", "That's one idea. Don't put the answer in the question."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "yearly revenue, from $50M to $100M", ok: true },
                { text: "the funds' returns for savers each year", reply: [["gus", "Good for savers. The CEO asked about Orchard's revenue."]] },
                { text: "the number of savers signed up", reply: [["gus", "A saver with $100 and one with $1M aren't the same. Count the money."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "within 5 years", ok: true },
                { text: "by next year", reply: [["plum", "With the fee trick, yes!"], ["gus", "The CEO said 5 years."]] },
                { text: "within 20 years", reply: [["gus", "Too slow. The CEO said 5."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to double revenue from $50M to $100M within 5 years, and you're asking how."],
        ["plum", "And whether two coins in a hundred is the how."],
        ["gus", "We'll see."],
    ],
    lanterns: [
        { q: "Where does growth in managed money come from?", useful: true, reply: [["plum", "Two places. The trees grow by themselves, the market, about 5% a year. And new savers plant new coins."]] },
        { q: "Are savers moving to cheaper funds?", useful: true, reply: [["plum", "Yes. Index funds charge 0.1%. Our fee gets squeezed a little every year."]] },
        { q: "Which kind of saving grows fastest?", useful: true, reply: [["plum", "Workplace retirement plans. A company signs up all its staff at once, and they add money every payday."]] },
        { q: "Which stocks should we pick?", useful: false, reply: [["gus", "That's the fund's job. It isn't a plan for revenue."]] },
        { q: "What's the CEO's favorite tree?", useful: false, reply: [["plum", "The money tree."], ["gus", "Of course it is."]] },
        { q: "How did the market do a hundred years ago?", useful: false, reply: [["gus", "Long ago. We're planning the next 5 years."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What will the market add to our $5B? (yearly returns, good and bad years)", critical: true },
            { text: "How do we bring in new money? (new savers, workplace plans, new funds)", critical: true },
            { text: "Can we keep our fee? (cheap index funds, what savers get for 1%)", critical: true },
            { text: "How do we keep savers from leaving? (performance, service, switching)", critical: true },
            { text: "Should Orchard start lending money? (loans)", critical: false, coach: [["gus", "That's a bank. Grow the business we have."]] },
            { text: "Which stocks will go up next year? (stock tips)", critical: false, coach: [["gus", "Nobody knows. Don't build a plan on a guess."]] },
            { text: "How do we decorate the orchard? (office)", critical: false, coach: [["plum", "More windmills."], ["gus", "Not a revenue driver."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What will the market add?", ok: true },
            { text: "How do we bring in new money?", partial: true, reply: [["gus", "That's where the gap closes. First see what the market does for free."]] },
            { text: "Can we keep our fee?", reply: [["gus", "It matters, but start with what's coming for free, then the gap."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The market gets part of the way; new money from workplace plans fills the gap", ok: true },
            { text: "Raise the fee to 2% and revenue doubles on the money we already manage", reply: [["gus", "Savers are already leaving for 0.1% funds. At 2%, many more would go."]] },
            { text: "The market will roughly double the money by itself, so mostly just wait", reply: [["gus", "At about 5% a year, money doesn't double in 5 years."]] },
        ],
    },
    data: {
        card: "Growing 5% a year, $5B becomes about $6.4B in 5 years. Fees are drifting down from 1% toward 0.8%. Workplace retirement plans are the fastest-growing kind of saving.",
        options: [
            { text: "Market growth and fee cuts roughly cancel out, so new money must do almost all of the doubling.", ok: true },
            { text: "The market adds $1.4B, almost 30%, so we're a third of the way there already. Push sales a bit.", reply: [["gus", "At 0.8%, $6.4B earns about $51M. The fee cut eats the growth."]] },
            { text: "Fees are falling, so the only way to double is to stop the cuts and push the fee back above 1%.", reply: [["gus", "Savers are leaving for 0.1% funds. Fighting the fee trend loses them."]] },
        ],
    },
    math: {
        q: "Orchard's fee drifts down to 0.8%. How much money must it manage to earn $100M a year?",
        options: [{ text: "$8B" }, { text: "$12.5B", ok: true }, { text: "$80B" }],
    },
    close: {
        options: [
            {
                text: "Double revenue with new money: about $12.5B managed at a 0.8% fee. The market only gets us to $6.4B, so win workplace retirement plans, where whole companies join and add money every payday. The risk is fees falling further, so add a low-cost fund.",
                ok: true,
            },
            {
                text: "Double revenue by raising the fee from 1% to 2%. On the $5B we manage, that's $100M a year straight away, well inside 5 years. The risk is some savers leaving, so add nicer reports and a friendly helpline to keep them happy and staying.",
                reply: [["gus", "Savers are already leaving for 0.1% funds. At 2%, the orchard empties."]],
            },
            {
                text: "Double revenue mostly by waiting. The market grows 5% a year, so $5B becomes about $6.4B, and a bigger sales push can cover the rest. The risk is a bad year in the market, so move into safer stocks to protect the trees.",
                reply: [["gus", "At 0.8%, $6.4B earns about $51M. Waiting gets you nowhere near $100M."]],
            },
        ],
        after: [["plum", "Plant more trees, not pricier fruit."], ["gus", "Workplace plans: new coins every payday."], ["plum", "I'm going to need a bigger windmill."]],
    },
    partner: [["plum", "What if the companies want a lower fee too?"], ["wren", "Then charge less per dollar and win on size. Scale is the whole game here."]],
    hints: ["Plum wants to double the fee.", "Revenue = money managed × fee. Which of those can grow?", "How much does the market grow by itself, and what is the fee doing meanwhile?"],
};

export const world: WorldDef = {
    id: "finserv",
    placeDefs: {
        finserv: {
            id: "finserv",
            bg: "room_industry_finserv",
            title: "The Counting House",
            formulas: true,
            wrenX: 240,
            gusX: 400,
            host: { speaker: "quill", key: "char_quill_closed", x: 1000 },
            props: [],
        },
        toll_bridge: {
            id: "toll_bridge",
            bg: "room_finserv_toll_bridge",
            title: "The Toll Bridge",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "fizz", key: "char_fizz_closed", x: 1040 },
            caseId: "toll_bridge",
            props: [],
            doneLines: [["fizz", "Food trucks signed up! Half a percent of every taco. Crumbs add up."]],
        },
        deposit_dam: {
            id: "deposit_dam",
            bg: "room_finserv_deposit_dam",
            title: "The Deposit Dam",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1040 },
            caseId: "deposit_dam",
            props: [],
            doneLines: [["barnaby", "Loans going out, coins coming back. I may have to put my umbrella away."]],
        },
        rainy_pond: {
            id: "rainy_pond",
            bg: "room_finserv_rainy_pond",
            title: "The Rainy Day Pond",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "helga", key: "char_helga_closed", x: 1040 },
            caseId: "rainy_pond",
            props: [],
            doneLines: [["helga", "Five dollars a trip, and the pond is filling up. My suitcase is still missing."]],
        },
        coin_orchard: {
            id: "coin_orchard",
            bg: "room_finserv_coin_orchard",
            title: "The Coin Orchard",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "plum", key: "char_plum_closed", x: 1040 },
            caseId: "coin_orchard",
            props: [],
            doneLines: [["plum", "Three companies signed their workplace plans. New coins every payday."]],
        },
    },
    cases: { toll_bridge: tollBridge, deposit_dam: depositDam, rainy_pond: rainyPond, coin_orchard: coinOrchard },
    rooms: ["world_finserv_map", "finserv_toll_bridge", "finserv_deposit_dam", "finserv_rainy_pond", "finserv_coin_orchard"],
    industry: "finserv",
    name: "Penny River",
    tagline: "Follow the coin: spend, save, protect, grow",
    map: "room_world_finserv_map",
    hq: "finserv",
    places: ["toll_bridge", "deposit_dam", "rainy_pond", "coin_orchard"],
    areas: {
        finserv: {
            what: "Quill's Counting House, where the coin river starts",
            label: [225, 545],
            outline: [[128, 350], [200, 315], [300, 328], [318, 380], [316, 470], [130, 470]],
        },
        toll_bridge: {
            what: "spend it: every swipe across the bridge pays a crumb",
            label: [680, 262],
            outline: [[520, 440], [560, 345], [780, 365], [842, 400], [847, 500], [790, 520], [600, 485], [520, 470]],
        },
        deposit_dam: {
            what: "save it: the bank lends out the coins it holds",
            label: [1540, 490],
            outline: [[905, 250], [960, 170], [1345, 20], [1780, 20], [1780, 230], [1720, 380], [1380, 435], [1100, 400], [905, 360]],
        },
        rainy_pond: {
            what: "protect it: everyone chips in, the unlucky get paid",
            label: [1090, 792],
            outline: [[885, 575], [960, 520], [1090, 495], [1220, 520], [1295, 575], [1270, 640], [1200, 700], [1090, 712], [960, 700], [910, 650]],
        },
        coin_orchard: {
            what: "grow it: the orchard keeps a coin in a hundred",
            label: [1620, 865],
            outline: [[1390, 650], [1420, 610], [1560, 575], [1780, 560], [1790, 490], [1905, 490], [1912, 780], [1780, 790], [1650, 745], [1450, 725], [1390, 700]],
        },
    },
    intro: [
        ["quill", "Wren! Gus! Welcome to Penny River. Every coin in the valley flows past my Counting House."],
        ["quill", "Tomorrow is Harvest Day, when the Duke picks which riverside businesses to back. But four stations on the river are stuck."],
        ["gus", "What is this river, exactly?"],
        ["quill", "Money! Banks, cards, insurers, funds. Funny thing: they don't make anything you can hold."],
        ["quill", "They move other people's money, and keep a tiny slice every time it flows past."],
        ["gus", "So a coin gets spent, saved, protected and grown, and someone takes a slice at each stop."],
        ["quill", "Exactly. Follow the coin downstream. Click each station on the map, in order."],
    ],
    lessons: {
        toll_bridge: [
            ["fizz", "Welcome to the Toll Bridge! Every coin you spend crosses here: by card, by tap, by phone."],
            ["fizz", "Each time, the bridge keeps a crumb. Two or three cents on a dollar, shared by the banks, the card network and the reader."],
            ["gus", "That's tiny."],
            ["fizz", "Times billions of swipes! Payments win on scale. Tiny slice, giant river."],
        ],
        deposit_dam: [
            ["barnaby", "This is the Deposit Dam. People park their savings here, and we pay them a little interest."],
            ["barnaby", "Then we lend those same coins out, for homes and cars, at a higher rate. The gap is called the spread."],
            ["gus", "Borrow low, lend high. Where's the catch?"],
            ["barnaby", "Some borrowers never pay back. That's called default. It's always raining somewhere."],
        ],
        rainy_pond: [
            ["helga", "The Rainy Day Pond! Everyone tosses in a small coin, called a premium."],
            ["helga", "When a storm hits one person, the pond pays them. Most people never need it, so everyone's coins cover the few who do."],
            ["gus", "Pooling risk. And the coins sit in the pond until a claim comes?"],
            ["helga", "Yes! We invest them in the meantime. Insurers adore a calm year."],
        ],
        coin_orchard: [
            ["plum", "The Coin Orchard. Savers plant their money here and we tend it: stocks, bonds, little coin trees."],
            ["plum", "Every year we keep a small percent of everything we look after. About one coin in a hundred."],
            ["gus", "So the bigger the orchard, the bigger the slice."],
            ["plum", "Exactly. Grow the trees, plant new ones, and don't let anyone dig theirs up."],
        ],
    },
    ready: [
        ["quill", "Every station is flowing again! The Duke has arrived for Harvest Day."],
        ["gus", "Click Quill when you're ready to pitch the whole river."],
    ],
    finale: {
        title: "Harvest Day",
        intro: [
            ["narrator", "The Counting House fills up. The Duke sits by the window, watching coins drift past."],
            ["duke", "Four stations. Four pitches. One sentence each. Make it worth my coin."],
        ],
        steps: [
            {
                caseId: "toll_bridge",
                ask: [["duke", "The bridge. Is Tapster worth backing?"]],
                options: [
                    { text: "Yes, beyond markets: farmers' stalls cap at $12.5M, so add food trucks and fairs.", ok: true },
                    { text: "Yes: 2.5% of $2.5B in market card sales is over $60M a year.", reply: [["duke", "Is all of that theirs?"], ["gus", "They keep half a percent."]] },
                    { text: "No. Half the stalls take cash, so card readers are a dead end.", reply: [["duke", "Food trucks take cards."], ["gus", "The reader works far beyond the market."]] },
                ],
            },
            {
                caseId: "deposit_dam",
                ask: [["duke", "The dam. Why did Bunch Savings earn less by lending more?"]],
                options: [
                    { text: "Defaults on risky new loans cost more than the spread. Pay for loans repaid.", ok: true },
                    { text: "Its spread was too thin. Raise loan rates to 9%.", reply: [["duke", "The spread never changed."], ["gus", "Higher rates draw riskier borrowers."]] },
                    { text: "It hired too many loan officers. Cut the team.", reply: [["gus", "A small cost. The bad loans were the leak."]] },
                ],
            },
            {
                caseId: "rainy_pond",
                ask: [["duke", "The pond. What should Bagsafe charge?"]],
                options: [
                    { text: "$5 a trip, sold with the ticket: $2 of claims, $1 of costs, $2 profit.", ok: true },
                    { text: "$1 a trip, to win the whole market fast.", reply: [["duke", "And pay the claims with what?"], ["gus", "Claims alone cost $2 a trip."]] },
                    { text: "$10 a trip, because a lost bag costs $400.", reply: [["gus", "Nobody would pay $10. Price the average, not the worst."]] },
                ],
            },
            {
                caseId: "coin_orchard",
                ask: [["duke", "The orchard. How does Orchard Funds double?"]],
                options: [
                    { text: "New money from workplace plans. Market growth and fee cuts cancel out.", ok: true },
                    { text: "Double the fee to 2%.", reply: [["duke", "Savers would walk to the cheap funds."]] },
                    { text: "Wait for the market to grow the money.", reply: [["gus", "With fees falling, that's about flat."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole river together?",
            options: [
                { text: "Finance moves other people's money and keeps a small slice, so it wins on scale and on pricing risk well.", ok: true },
                { text: "Finance makes money by making things people can hold, like coins and cards.", reply: [["duke", "Then where's the factory?"], ["quill", "We just move the coins!"]] },
                { text: "Bigger is always better: lend, insure and sell to everyone you possibly can.", reply: [["duke", "Bunch Savings tried that."], ["gus", "Risk is the cost you don't see at first."]] },
            ],
        },
        outro: [
            ["duke", "Spending, saving, protecting, growing. Every slice earned, every risk priced. I'm investing."],
            ["narrator", "The coin river glitters all the way down to the harbor."],
            ["quill", "Penny River is flowing! Come back any time. Money never stops moving."],
        ],
    },
};
