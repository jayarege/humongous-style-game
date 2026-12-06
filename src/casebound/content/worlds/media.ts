import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Filmstrip Valley, the Media & Entertainment world. Its quirk: a story is made once and sold again and again, so the
 * map is one giant strip of film unrolling from Reel's projector across the valley, one frame per payday in a movie's
 * life: the Sound Stage where it's made (investment: hits pay for flops), the Movie Palace where it opens first
 * (pricing: the theater shares tickets but keeps the popcorn), the TV Tower where it airs for free (market sizing:
 * selling viewers' attention to advertisers), and the Toy Castle where its characters keep earning (M&A: licensing).
 * Cases are original, written for the game.
 */

const soundStage: CaseData = {
    id: "sound_stage",
    brief: {
        company: "Sprocket Pictures",
        text: "Your client is Sprocket Pictures, a small film studio with $200M to spend on movies next year. It can make one $200M monster movie, or four $50M family films. The owner has asked which choice earns the studio more, without betting the whole studio on one movie.",
    },
    host: "helga",
    title: "The Sound Stage",
    caseType: "Investment",
    prompt: [
        ["helga", "One giant monster movie! Two hundred million dollars! The monster is a hamster the size of a bus!"],
        ["wren", "Or four smaller films?"],
        ["helga", "Four little films with no hamster at all? Where is the drama?"],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "choose between one $200M monster movie and four $50M films", ok: true },
                { text: "pick the monster to star in the $200M monster movie, and its co-stars", reply: [["helga", "The hamster is perfect!"], ["gus", "Whether to make it comes before who stars in it."]] },
                { text: "find ways to cut what each of next year's movies costs to make", reply: [["gus", "Costs matter, but she asked which bet to make."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit from next year's movies, without betting the studio", ok: true },
                { text: "box office from the single biggest opening weekend of next year", reply: [["gus", "One big weekend can still lose money. She asked what earns more."]] },
                { text: "the number of awards the studio's movies win at next year's shows", reply: [["helga", "I do love a trophy."], ["gus", "Trophies don't pay for hamsters."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "next year's movies", ok: true },
                { text: "the next ten years of movies", reply: [["gus", "The $200M is for next year. Stay on that."]] },
                { text: "this weekend's opening", reply: [["gus", "Nothing's made yet. It's next year's choice."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So next year's $200M goes into one monster movie or four family films, and you want the choice that earns the most without betting the studio."],
        ["helga", "Correct. And the hamster wants to know too."],
    ],
    lanterns: [
        { q: "How often do movies like these become hits?", useful: true, reply: [["helga", "Monster movies are a coin flip. Family films hit about one time in four."]] },
        { q: "What does a hit earn back, and a flop?", useful: true, reply: [["helga", "A hit earns back many times its cost. A flop earns back a little, from TV and streaming later."]] },
        { q: "How big a loss can the studio survive?", useful: true, reply: [["helga", "A small one. Lose $100M and Sprocket Pictures becomes Sprocket Parking Lot."]] },
        { q: "Who would play the hamster?", useful: false, reply: [["helga", "A very brave hamster."], ["gus", "Casting doesn't pick between the two bets."]] },
        { q: "How do special effects work?", useful: false, reply: [["gus", "With computers and patience. Not why one bet beats the other."]] },
        { q: "Is the monster movie a good idea?", useful: false, reply: [["helga", "Yes!"], ["gus", "Ask for facts, not for a yes."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "How often do movies hit? (hit rate for monster movies vs family films)", critical: true },
            { text: "What does a hit earn, and what does a flop? (box office, TV, streaming)", critical: true },
            { text: "What's each bet worth on average? (expected profit of one big film vs four small)", critical: true },
            { text: "How bad is the worst case? (biggest possible loss, can the studio survive it)", critical: true },
            { text: "Who should star in the monster movie? (casting, the hamster)", critical: false, coach: [["helga", "The hamster!"], ["gus", "That's after we decide to make it."]] },
            { text: "Should Sprocket buy a movie theater? (owning screens)", critical: false, coach: [["gus", "A different business. Today is about which films to make."]] },
            { text: "How are movie cameras built? (lenses, film)", critical: false, coach: [["gus", "Too small to matter. Look at hits and flops."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "How often do movies hit?", ok: true },
            { text: "What's each bet worth on average?", partial: true, reply: [["gus", "That's where we're headed, but you need hit rates and earnings first."]] },
            { text: "How bad is the worst case?", reply: [["gus", "Important, but you can't size the worst case before you know the odds."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Four films is the better bet, because one hit can pay for the flops", ok: true },
            { text: "The monster movie is better, because big movies earn the most", reply: [["gus", "Big hits earn the most. Big flops lose the most, too."]] },
            { text: "Make no movies this year, since most movies lose money", reply: [["helga", "A studio that makes no movies is a very quiet building."], ["gus", "The hits pay for the flops. You need tickets in the draw."]] },
        ],
    },
    data: {
        card: "Half of monster movies are hits, earning $400M back; the other half earn $100M. About 1 in 4 family films is a hit, earning $200M back; the others earn $30M.",
        options: [
            { text: "The monster movie is a coin flip between +$200M and -$100M. Four films expect one hit, which pays for the three flops.", ok: true },
            { text: "A monster hit earns $400M, twice what a family hit earns, so the monster movie is clearly the bigger winner.", reply: [["gus", "Only half the time. The other half, the studio loses $100M."]] },
            { text: "Three of every four family films flop, so the four-film plan is much riskier than one monster movie.", reply: [["gus", "One hit earns back more than all three flops lose. That's the whole trick."]] },
        ],
    },
    math: {
        q: "Four $50M films: one is a hit earning $200M back, and the other three earn $30M each. What's the profit on all four?",
        options: [{ text: "$290M" }, { text: "$90M", ok: true }, { text: "$50M" }],
    },
    close: {
        options: [
            {
                text: "Make the four $50M family films. One hit in four pays for the flops, so the slate earns about $90M, against $50M on average for the monster movie, and no single flop sinks the studio. The risk is no hit at all, so sell TV rights early to cover part of the cost.",
                ok: true,
            },
            {
                text: "Make the $200M monster movie. A hit earns back $400M, twice a family hit, and big movies get the most attention and the best release dates. The risk is a flop, so spend extra on marketing to make sure the opening weekend is huge.",
                reply: [["gus", "It's a coin flip, and losing it costs $100M. That's betting the studio."]],
            },
            {
                text: "Make two $50M family films and keep $100M in the bank. Fewer films means fewer flops, so the studio stays safe whatever happens. The risk is a slow year, so add more films later if the first two do well at the box office.",
                reply: [["gus", "Fewer films means fewer chances at a hit, and the hits pay for everything."]],
            },
        ],
        after: [["helga", "Four films. No bus-sized hamster."], ["helga", "Can one of the four have a normal-sized hamster?"], ["wren", "As long as it's a hit."]],
    },
    partner: [["helga", "What if none of the four is a hit?"], ["wren", "That's why we sell the TV rights early. The next frame pays even for flops."]],
    hints: ["Helga wants to put everything on one giant hamster.", "Look at how often each kind of movie hits, and what hits and flops earn.", "One hit in four: does it pay for the other three?"],
};

const moviePalace: CaseData = {
    id: "movie_palace",
    brief: {
        company: "Starlight Cinemas",
        text: "Your client is Starlight Cinemas, a grand old movie palace with 500 seats. Weekend shows sell out, but on weeknights only 100 seats are filled. Tickets cost $12 every night. The owner has asked what weeknight tickets should cost, starting next month.",
    },
    host: "barnaby",
    title: "The Movie Palace",
    caseType: "Pricing",
    prompt: [
        ["barnaby", "The movie studio takes half of every ticket! Half! So I'll raise weeknight tickets to $15 and get my money back."],
        ["wren", "With 400 empty seats?"],
        ["barnaby", "Empty seats are very comfortable. Nobody complains."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "set the weeknight ticket price", ok: true },
                { text: "set one new ticket price for every night of the week", reply: [["gus", "Weekends sell out already. The problem is weeknights."]] },
                { text: "talk the studio into taking a smaller share of tickets", reply: [["barnaby", "They never listen to me!"], ["gus", "Maybe later. He asked about price."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "the theater's weeknight profit, tickets and snacks together", ok: true },
                { text: "ticket money per weeknight, before the studio's share", reply: [["gus", "Half of that goes to the studio. And you're forgetting the popcorn."]] },
                { text: "the number of seats filled, as many as possible", reply: [["gus", "Free tickets would fill every seat and earn nothing."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "starting next month", ok: true },
                { text: "starting next year", reply: [["gus", "The owner said next month."]] },
                { text: "for the next big summer movie only", reply: [["gus", "The question is every weeknight, not one movie."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So only 100 of 500 seats fill on weeknights at $12, and you want the weeknight price that earns the theater the most, from next month."],
        ["barnaby", "Most money. Fewest empty seats. Some popcorn for me."],
    ],
    lanterns: [
        { q: "How much of each ticket do you keep?", useful: true, reply: [["barnaby", "Half. The studio that made the movie takes the other half."]] },
        { q: "What do guests spend on snacks?", useful: true, reply: [["barnaby", "About $5 each. Popcorn costs me pennies. The studio gets none of it!"]] },
        { q: "Would more people come if tickets were cheaper?", useful: true, reply: [["barnaby", "We tried $8 once. The place was buzzing. Twice as full."]] },
        { q: "What's playing next month?", useful: false, reply: [["barnaby", "Something with a hamster."], ["gus", "The price question is the same whatever plays."]] },
        { q: "How old is the building?", useful: false, reply: [["barnaby", "Older than me. Barely."], ["gus", "Lovely. Not a price."]] },
        { q: "Should we sell hot dogs too?", useful: false, reply: [["gus", "A menu idea. Let's set the price first."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What do we keep from each ticket? (the studio's share)", critical: true },
            { text: "What does each guest earn us at the snack bar? (popcorn, soda, their cost)", critical: true },
            { text: "How many more guests come at a lower price? (weeknight demand)", critical: true },
            { text: "Would cheap weeknights pull guests off weekends? (weekend sell-outs)", critical: true },
            { text: "Should we build a giant new screen? (big screen, new seats)", critical: false, coach: [["gus", "An investment idea. Today is just the price."]] },
            { text: "Which movies get the best reviews? (critics)", critical: false, coach: [["gus", "The studio picks the movies. We pick the price."]] },
            { text: "How does a popcorn machine work? (kernels, heat)", critical: false, coach: [["barnaby", "Pop!"], ["gus", "We need what popcorn earns, not how it pops."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What do we keep from each ticket?", ok: true },
            { text: "How many more guests come at a lower price?", partial: true, reply: [["gus", "Good, but first learn what one guest is worth to us."]] },
            { text: "Would cheap weeknights pull guests off weekends?", reply: [["gus", "That's a risk to check at the end, once you have a price."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "A lower weeknight price wins, because full seats buy popcorn", ok: true },
            { text: "A higher price wins, because the studio takes half of each ticket", reply: [["gus", "Fewer guests means fewer popcorn buckets, and popcorn is all ours."]] },
            { text: "The price doesn't matter, because people come for the movie", reply: [["barnaby", "They came at $8!"], ["gus", "Twice as many came. Price matters."]] },
        ],
    },
    data: {
        card: "The studio keeps half of each ticket. Each guest buys $5 of snacks that cost $1 to make. On weeknights, 100 guests come at $12; at $8, about 200 would come.",
        options: [
            { text: "At $12 we earn $10 a guest, $1,000 a night. At $8 we earn $8 a guest, but twice as many guests: $1,600.", ok: true },
            { text: "At $8 we keep $4 a ticket instead of $6, so every guest earns us less. Keep the price at $12.", reply: [["gus", "Count the snacks, and count the extra guests. The night earns more."]] },
            { text: "Twice the guests means twice the ticket money, so $8 tickets earn $2,400 a night for the theater.", reply: [["gus", "Half of every ticket goes to the studio. Keep only our share."]] },
        ],
    },
    math: {
        q: "At $8, 200 guests come. The theater keeps $4 of each ticket and earns $4 on each guest's snacks. What does the theater earn per weeknight?",
        options: [{ text: "$800" }, { text: "$1,600", ok: true }, { text: "$2,400" }],
    },
    close: {
        options: [
            {
                text: "Cut weeknight tickets to $8. We keep half of each ticket, but all the snack money, so twice the guests lifts a weeknight from $1,000 to $1,600. Weekends stay at $12. The risk is weekend guests moving to weeknights, so check weekend sales each month.",
                ok: true,
            },
            {
                text: "Raise weeknight tickets to $15. The studio takes half of every ticket, so a higher price is the only way to win back what it takes from us. The risk is fewer guests, so offer free popcorn refills to the guests who do come.",
                reply: [["gus", "Fewer guests means fewer snacks. And snacks are the one thing the studio doesn't share."]],
            },
            {
                text: "Make weeknight tickets free. Every seat fills, and with $4 of snack profit per guest, 500 guests earn $2,000 a night. The risk is the studio objecting, so offer it a small flat fee per night instead of half the ticket.",
                reply: [["gus", "The studio won't show its movie for free. And free tickets on weeknights empty the weekends."]],
            },
        ],
        after: [["barnaby", "Eight dollars. Twice the guests. All the popcorn."], ["barnaby", "I'm going to need a bigger popcorn machine."]],
    },
    partner: [["barnaby", "What if weekend guests wait for cheap Tuesdays?"], ["wren", "Weekends sell out, so a few moving is fine. Watch the numbers each month."]],
    hints: ["Barnaby wants to raise prices with 400 empty seats.", "What does the theater keep from a ticket, and from the snack bar?", "Twice the guests means twice the popcorn."],
};

const tvTower: CaseData = {
    id: "tv_tower",
    brief: {
        company: "Lumen TV",
        text: "Your client is Lumen TV, which runs news channels. It wants to start a free channel showing old cartoons, paid for by ads. The cartoons would cost $15M a year to license. The CEO has asked how much ad money the channel could earn in a year, and whether that beats the cost.",
    },
    host: "okafor",
    title: "The TV Tower",
    caseType: "Market sizing",
    prompt: [
        ["okafor", "A free channel! Free for everybody! Cartoons all day, and nobody pays a cent."],
        ["wren", "Then who pays for the cartoons?"],
        ["okafor", "Hmm. I had not got to that slide yet."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "size yearly ad money and test it against the cost", ok: true },
                { text: "size the whole TV ad market across the country, every channel", reply: [["gus", "Huge, and not the question. How much would this channel earn?"]] },
                { text: "pick which old cartoons the channel should show, and in what order", reply: [["okafor", "The one with the singing ducks!"], ["gus", "First, can the channel pay for any cartoons?"]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "ad money per year, against the $15M cost", ok: true },
                { text: "the number of people who tune in on day one", reply: [["gus", "Viewers matter, but the CEO asked about money."]] },
                { text: "subscription money per viewer each month", reply: [["gus", "It's a free channel. Advertisers pay, not viewers."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "one year", ok: true },
                { text: "one day", reply: [["gus", "A day is a step. The cost is yearly, so compare a year."]] },
                { text: "ten years", reply: [["gus", "The licenses are priced per year. Compare a year."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know how much ad money the free cartoon channel could earn in a year, and whether it beats the $15M the cartoons cost."],
        ["okafor", "Yes. And who pays. I see that now."],
    ],
    lanterns: [
        { q: "How many people would watch, and when?", useful: true, reply: [["okafor", "Our research says about 50,000 at a time, during ten busy hours a day."]] },
        { q: "How many ads fit in an hour?", useful: true, reply: [["okafor", "Ten ads an hour. More and people switch to the singing ducks on another channel."]] },
        { q: "What do advertisers pay?", useful: true, reply: [["okafor", "They pay for every thousand people who see an ad."]] },
        { q: "What's the funniest old cartoon?", useful: false, reply: [["okafor", "The singing ducks."], ["gus", "Funny doesn't size a market."]] },
        { q: "How do TV antennas work?", useful: false, reply: [["gus", "Very well, and not why the channel pays or doesn't."]] },
        { q: "What should we charge viewers?", useful: false, reply: [["gus", "Nothing. It's a free channel. The viewers' attention is what's sold."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "How many people watch? (viewers at a time, busy hours a day)", critical: true },
            { text: "How many ads can we show? (ads per hour before viewers leave)", critical: true },
            { text: "What do advertisers pay for an ad? (price per thousand viewers)", critical: true },
            { text: "Does it beat the cost? (cartoon licenses, running the channel)", critical: true },
            { text: "What should a monthly subscription cost? (price, plans)", critical: false, coach: [["gus", "The channel is free. Advertisers are the customers."]] },
            { text: "Which cartoons are the funniest? (ratings, reviews)", critical: false, coach: [["okafor", "The singing ducks."], ["gus", "Fun later. Size the money first."]] },
            { text: "How big is the whole TV industry? (every channel)", critical: false, coach: [["gus", "Top-down is too broad here. Build it up from one channel's viewers."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "How many people watch?", ok: true },
            { text: "What do advertisers pay for an ad?", partial: true, reply: [["gus", "A price per viewer means little until you know the viewers."]] },
            { text: "Does it beat the cost?", reply: [["gus", "That's the last step. Size the money first."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Ads cover the cost, but only if viewers stay for the ads", ok: true },
            { text: "Ads can't cover the cost, because the channel is free", reply: [["gus", "Free to viewers isn't free to advertisers. They pay for attention."]] },
            { text: "Ads will cover it easily, since you can always add more ads", reply: [["okafor", "Ten an hour, or they leave!"], ["gus", "More ads, fewer viewers."]] },
        ],
    },
    data: {
        card: "About 50,000 people watch at a time, for 10 busy hours a day. Each hour has 10 ads. Advertisers pay $10 for every 1,000 viewers who see an ad.",
        options: [
            { text: "Each ad earns $500, so an hour earns $5,000 and a day $50,000: about $18M a year, just above the $15M cost.", ok: true },
            { text: "Each ad earns $500,000 from 50,000 viewers at $10 each, so the channel earns far more than it costs.", reply: [["gus", "The $10 is per thousand viewers, not per viewer. Divide by 1,000."]] },
            { text: "Each hour earns $5,000, so the channel makes about $1.8M a year, far below the cost. Don't launch.", reply: [["gus", "You counted one hour a day. There are ten busy hours."]] },
        ],
    },
    math: {
        q: "50,000 people see an ad. Advertisers pay $10 per 1,000 viewers. With 10 ads an hour, what does one hour earn?",
        options: [{ text: "$500" }, { text: "$5,000", ok: true }, { text: "$50,000" }],
    },
    close: {
        options: [
            {
                text: "Launch, but carefully. Ads earn about $18M a year, from $5,000 an hour over ten busy hours a day, just above the $15M cost. The margin is thin, so license the cartoons for one year first. The risk is fewer viewers, so keep it to ten ads an hour.",
                ok: true,
            },
            {
                text: "Launch and double the ads to twenty an hour. Ten ads earn about $18M a year, so twenty earn about $36M, more than twice the $15M cost. The risk is advertisers paying less for crowded breaks, so sell the ads in bundles of ten.",
                reply: [["gus", "Okafor said more than ten ads and people switch channels. Fewer viewers, less money."]],
            },
            {
                text: "Don't launch. A free channel has no subscription money, so it depends on ads, which rise and fall with the economy. The risk is missing out on the cartoons, so offer them inside a paid news channel bundle instead of for free.",
                reply: [["gus", "The ads do cover the cost: about $18M against $15M. Selling attention is the business."]],
            },
        ],
        after: [["okafor", "Eighteen million in ads. Fifteen for the cartoons. The viewers pay nothing."], ["gus", "The viewers pay attention. That's what we sell."]],
    },
    partner: [["okafor", "What if fewer people watch than we think?"], ["wren", "Then the money drops with them. That's why we license for one year first."]],
    hints: ["Okafor forgot who pays for a free channel.", "Viewers, times hours, times ads, times the price per viewer.", "Advertisers pay per thousand viewers. Divide by 1,000."],
};

const toyCastle: CaseData = {
    id: "toy_castle",
    brief: {
        company: "Gumdrop Toys",
        text: "Your client is Gumdrop Toys. Its best seller is the Captain Waffle toy line, made under license from Waffle Works, the small cartoon studio that owns the character. Waffle Works is for sale for $300M. Gumdrop's board will buy only if the deal earns back its price within 6 years.",
    },
    host: "plum",
    title: "The Toy Castle",
    caseType: "M&A",
    prompt: [
        ["plum", "We make every Captain Waffle toy, and we pay Waffle Works for every single one! Let's buy them! Then Captain Waffle is ours!"],
        ["wren", "For $300M?"],
        ["plum", "Is that a lot of waffles?"],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether Gumdrop should buy Waffle Works", ok: true },
                { text: "decide how many Captain Waffle toys to make next year", reply: [["gus", "That's running the toy line. The question is buying the owner."]] },
                { text: "find a new character to replace Captain Waffle", reply: [["plum", "Nobody replaces the Captain!"], ["gus", "And nobody asked for one."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "earn back the $300M within 6 years", ok: true },
                { text: "Gumdrop's total toy sales next year", reply: [["gus", "Sales don't change much by owning the Captain. The board set a payback test."]] },
                { text: "pay the lowest price possible for Waffle Works", reply: [["gus", "A cheap price for a bad deal is still a bad deal. Check the payback."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "the price comes back within 6 years", ok: true },
                { text: "the deal must close within 6 months", reply: [["gus", "Nobody set a deadline. The board set a payback time."]] },
                { text: "Gumdrop can't spend more than $200M", reply: [["gus", "Nobody said $200M. The board's test is payback."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether to buy Waffle Works for $300M, and the board needs the price back within 6 years."],
        ["plum", "Six years of waffles. Got it."],
    ],
    lanterns: [
        { q: "What does Gumdrop pay Waffle Works today?", useful: true, reply: [["plum", "A royalty: a slice of every toy we sell. Ten cents of every dollar."]] },
        { q: "Who else pays to use Captain Waffle?", useful: true, reply: [["plum", "A TV channel shows the cartoon, and a theme park has a Waffle ride. They both pay Waffle Works."]] },
        { q: "What keeps kids loving the Captain?", useful: true, reply: [["plum", "New cartoons. When the cartoon stops, kids move on to the next hero."]] },
        { q: "What's Captain Waffle's favorite topping?", useful: false, reply: [["plum", "Syrup. Obviously."], ["gus", "Lovely, but it doesn't price a deal."]] },
        { q: "How are plush toys stitched?", useful: false, reply: [["gus", "With tiny needles. Not the question."]] },
        { q: "Should we just buy it?", useful: false, reply: [["plum", "Yes!"], ["gus", "Find facts first, not a yes."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What would owning the Captain earn? (royalties we stop paying, licenses from others)", critical: true },
            { text: "Does it pay back in 6 years? (price vs yearly earnings)", critical: true },
            { text: "Will kids keep loving the Captain? (new cartoons, fads fading)", critical: true },
            { text: "What could go wrong after we buy? (studio staff leaving, other licensees)", critical: true },
            { text: "Should Gumdrop open its own toy stores? (shops)", critical: false, coach: [["gus", "A different idea. Today it's one deal."]] },
            { text: "How do we make toys cheaper? (factories, plastic)", critical: false, coach: [["gus", "Making toys cheaper helps either way. It doesn't decide the deal."]] },
            { text: "How are cartoons drawn? (animation)", critical: false, coach: [["plum", "With crayons?"], ["gus", "Only whether new ones keep coming matters here."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What would owning the Captain earn?", ok: true },
            { text: "Does it pay back in 6 years?", partial: true, reply: [["gus", "That's the test, but you need the yearly earnings first."]] },
            { text: "What could go wrong after we buy?", reply: [["gus", "Risks come once you know the deal is worth doing."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Buy: owning the Captain earns from every license", ok: true },
            { text: "Don't buy: the royalty is a small cost next to $300M", reply: [["gus", "It's paid every year, forever. Add up the years."]] },
            { text: "Buy at any price: Captain Waffle is our best seller", reply: [["gus", "A best seller can still be bought for too much. Test the payback."]] },
        ],
    },
    data: {
        card: "Gumdrop sells $400M of Captain Waffle toys a year and pays a 10% royalty. Waffle Works earns $20M more a year from TV and theme park licenses. Toy sales halve within 3 years without new cartoons.",
        options: [
            { text: "Owning the Captain brings $60M a year, our $40M royalty plus $20M from others: paid back in 5 years, if cartoons continue.", ok: true },
            { text: "Gumdrop would keep its $400M of toy sales, so $300M pays back in under one year. It's an easy yes for the board.", reply: [["gus", "We already have the toy sales. What changes is the royalty we stop paying."]] },
            { text: "We'd save the $40M royalty, so it takes 7.5 years to pay back, past the 6-year limit. Don't buy.", reply: [["gus", "You forgot the $20M from the TV channel and the theme park. They'd pay us now."]] },
        ],
    },
    math: {
        q: "Owning the Captain brings $60M a year. How many years until the $300M price is earned back?",
        options: [{ text: "5 years", ok: true }, { text: "6 years" }, { text: "7.5 years" }],
    },
    close: {
        options: [
            {
                text: "Buy Waffle Works for $300M. Owning the Captain brings about $60M a year, our $40M royalty plus $20M from TV and the park, so it pays back in 5 years, inside the 6-year limit. The risk is kids moving on, so keep making new cartoons.",
                ok: true,
            },
            {
                text: "Buy Waffle Works, then stop making new cartoons to save money. Gumdrop sells $400M of toys a year already, so the toys will keep selling without them. The risk is the TV channel leaving, so sign it to a long license.",
                reply: [["gus", "Toy sales halve within 3 years without new cartoons. The stories keep the toys selling."]],
            },
            {
                text: "Don't buy. Saving the $40M royalty would take 7.5 years to pay back $300M, past the board's 6-year limit. The risk is a rival buying Waffle Works, so sign a longer license now at today's royalty rate.",
                reply: [["gus", "You left out the $20M from TV and the theme park. With it, it's 5 years."]],
            },
        ],
        after: [["plum", "Captain Waffle is ours! And so are all the new cartoons we have to make."], ["gus", "The stories keep the toys selling."]],
    },
    partner: [["plum", "What if kids get bored of waffles?"], ["wren", "Then new cartoons bring them back. That's why we keep making them."]],
    hints: ["Plum wants to buy her favorite character.", "What would owning the Captain earn every year, and how long to earn back $300M?", "Count the royalty you stop paying, and the licenses others pay."],
};

export const world: WorldDef = {
    id: "media",
    placeDefs: {
        media: {
            id: "media",
            bg: "room_industry_media",
            title: "The Projector",
            formulas: true,
            wrenX: 240,
            gusX: 400,
            host: { speaker: "reel", key: "char_reel_closed", x: 1000 },
            props: [],
        },
        sound_stage: {
            id: "sound_stage",
            bg: "room_media_sound_stage",
            title: "The Sound Stage",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "helga", key: "char_helga_closed", x: 1040 },
            caseId: "sound_stage",
            props: [],
            doneLines: [["helga", "Four films in the can. One of them has a small, sensible hamster."]],
        },
        movie_palace: {
            id: "movie_palace",
            bg: "room_media_movie_palace",
            title: "The Movie Palace",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1040 },
            caseId: "movie_palace",
            props: [],
            doneLines: [["barnaby", "Eight-dollar Tuesdays! The seats are full and the popcorn never stops."]],
        },
        tv_tower: {
            id: "tv_tower",
            bg: "room_media_tv_tower",
            title: "The TV Tower",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "okafor", key: "char_okafor_closed", x: 1040 },
            caseId: "tv_tower",
            props: [],
            doneLines: [["okafor", "Ten ads an hour, not one more. The singing ducks are on at four."]],
        },
        toy_castle: {
            id: "toy_castle",
            bg: "room_media_toy_castle",
            title: "The Toy Castle",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "plum", key: "char_plum_closed", x: 1040 },
            caseId: "toy_castle",
            props: [],
            doneLines: [["plum", "Captain Waffle's new cartoon starts filming next week. Extra syrup."]],
        },
    },
    cases: { sound_stage: soundStage, movie_palace: moviePalace, tv_tower: tvTower, toy_castle: toyCastle },
    rooms: ["world_media_map", "media_sound_stage", "media_movie_palace", "media_tv_tower", "media_toy_castle"],
    industry: "media",
    name: "Filmstrip Valley",
    tagline: "One story, many paydays: set, screen, TV, toys",
    map: "room_world_media_map",
    hq: "media",
    places: ["sound_stage", "movie_palace", "tv_tower", "toy_castle"],
    areas: {
        media: {
            what: "Reel's projector on the hill, where the film strip starts",
            label: [175, 250],
            outline: [[65, 310], [260, 300], [350, 420], [340, 470], [275, 500], [275, 600], [65, 600]],
        },
        sound_stage: {
            what: "the first frame: where the movie gets made",
            label: [690, 520],
            outline: [[625, 590], [880, 640], [835, 860], [740, 830], [600, 760]],
        },
        movie_palace: {
            what: "the second frame: theaters show it first",
            label: [990, 550],
            outline: [[885, 640], [1120, 630], [1100, 880], [840, 860]],
        },
        tv_tower: {
            what: "the third frame: TV, paid for by ads",
            label: [1275, 550],
            outline: [[1140, 620], [1400, 600], [1395, 885], [1120, 880]],
        },
        toy_castle: {
            what: "the last frame: toys and rides that earn forever",
            label: [1600, 455],
            outline: [[1440, 580], [1750, 510], [1745, 905], [1425, 900]],
        },
    },
    intro: [
        ["reel", "Wren! Gus! Welcome to Filmstrip Valley. Tonight is Premiere Night, and the Duke is coming to fund the whole valley."],
        ["reel", "But my film is jammed at every frame. Nothing's moving!"],
        ["gus", "What's the strip?"],
        ["reel", "It's one movie's whole life. Here's the secret of this business: you make a story once, then sell it again and again."],
        ["reel", "First it's made on the Sound Stage. Then theaters show it first. Then TV, where ads pay for it. Then toys and theme parks, forever."],
        ["reel", "Each frame is another payday from the same movie. And the hits pay for all the flops."],
        ["gus", "So we follow the strip, frame by frame. Click each frame on the map."],
    ],
    lessons: {
        sound_stage: [
            ["helga", "First frame: where the movie gets made. Most movies lose money. Did you know that?"],
            ["helga", "But a hit can earn back many times its cost. One hit pays for a pile of flops."],
            ["gus", "So a studio is really a bet on a bunch of movies, not on one."],
            ["helga", "Precisely. Now, about my hamster."],
        ],
        movie_palace: [
            ["barnaby", "Second frame! Theaters get every movie first, for a few weeks, before anyone else. That's called a window."],
            ["barnaby", "But the studio takes about half of every ticket. My secret is the snack bar. The popcorn money is all mine."],
            ["gus", "So the theater sells tickets to sell popcorn."],
        ],
        tv_tower: [
            ["okafor", "Third frame: TV. After theaters, the movie comes here, and lots of TV is free to watch."],
            ["okafor", "The viewers aren't the customers. Advertisers are. They pay for every thousand people who see an ad."],
            ["gus", "So a free channel sells its viewers' attention."],
        ],
        toy_castle: [
            ["plum", "Last frame! Toys, lunchboxes, theme park rides. All from characters in a story."],
            ["plum", "Whoever owns a character gets paid every time someone else uses it. That's a license, and the slice is a royalty."],
            ["gus", "So a character keeps earning long after the movie leaves theaters."],
        ],
    },
    ready: [
        ["reel", "Every frame is unjammed! The film is rolling, and the Duke just took his seat."],
        ["gus", "Click Reel when you're ready to pitch the whole strip."],
    ],
    finale: {
        title: "Premiere Night",
        intro: [
            ["narrator", "The projector clatters to life. A spotlight finds Wren on the red carpet. The Duke folds his arms."],
            ["duke", "Four frames. Four pitches. One sentence each. Make me laugh, or make me money."],
        ],
        steps: [
            {
                caseId: "sound_stage",
                ask: [["duke", "The Sound Stage. What should Sprocket Pictures make?"]],
                options: [
                    { text: "Four $50M family films, where one hit pays for the flops.", ok: true },
                    { text: "One $200M monster movie, because big hits earn the most.", reply: [["duke", "And when it flops?"], ["gus", "It's a coin flip that could sink the studio."]] },
                    { text: "Two films and $100M in the bank, to keep it safe.", reply: [["duke", "Fewer tickets in the draw."], ["gus", "The hits pay for everything."]] },
                ],
            },
            {
                caseId: "movie_palace",
                ask: [["duke", "The Movie Palace. How does Starlight earn more?"]],
                options: [
                    { text: "$8 weeknight tickets fill twice the seats, and the popcorn is all theirs.", ok: true },
                    { text: "$15 weeknight tickets win back what the studio takes.", reply: [["duke", "From the empty seats?"], ["gus", "Fewer guests, less popcorn."]] },
                    { text: "Free weeknight tickets, and make it all back on snacks.", reply: [["duke", "The studio might have a word."], ["gus", "Studios don't show movies for free."]] },
                ],
            },
            {
                caseId: "tv_tower",
                ask: [["duke", "The TV Tower. Why fund a channel nobody pays for?"]],
                options: [
                    { text: "Advertisers pay for viewers: about $18M a year against $15M of cartoons.", ok: true },
                    { text: "Twenty ads an hour would bring in about $36M a year.", reply: [["duke", "And the viewers?"], ["gus", "Gone to the singing ducks on another channel."]] },
                    { text: "Don't. A free channel can't pay for itself.", reply: [["duke", "Then who pays for all of TV?"], ["gus", "Advertisers, for attention."]] },
                ],
            },
            {
                caseId: "toy_castle",
                ask: [["duke", "The Toy Castle. Should Gumdrop own Captain Waffle?"]],
                options: [
                    { text: "Yes: $60M a year pays back $300M in 5 years, if new cartoons keep coming.", ok: true },
                    { text: "No: saving the royalty takes 7.5 years to pay back.", reply: [["duke", "Forgot the theme park?"], ["gus", "Other licenses pay the owner too."]] },
                    { text: "Yes, then stop the cartoons to save money.", reply: [["duke", "And sell toys of whom?"], ["gus", "No new stories, no toy sales."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole strip together?",
            options: [
                { text: "Make a story once and sell it again and again: hits pay for flops, and each frame pays again.", ok: true },
                { text: "Opening weekend is all that matters; everything after the theater is spare change.", reply: [["duke", "Tell that to Captain Waffle."], ["reel", "The toys earn for years!"]] },
                { text: "Only make safe movies, so nothing ever flops and every frame stays cheap.", reply: [["duke", "Safe movies make safe little money."], ["gus", "You need the big hits to pay for the misses."]] },
            ],
        },
        outro: [
            ["duke", "Made, shown, aired and sold as toys. One story, four paydays. I'm writing checks."],
            ["narrator", "The giant film strip rolls across the valley, and every frame lights up, one after another."],
            ["reel", "Filmstrip Valley is a hit! Come back any time. There's always a sequel."],
        ],
    },
};
