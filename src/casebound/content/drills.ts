/**
 * Case Drills: five-minute versions of real casebook cases, played in the industry rooms.
 *
 * Each visit, a room rolls a random case type, then picks a drill of that type, preferring ones from the room's
 * industry. A drill is: the prompt, pick the framework buckets, the key facts, one math question, then the
 * recommendation. Every drill names the casebook and PDF page, so the full case is one click away for live practice.
 *
 * Written in our own words from the Darden and Michigan Ross casebooks (see docs/case-library.md). The numbers and
 * answers follow each case's interviewer guide.
 */

export const DRILL_TYPES = [
    "Profitability",
    "M&A and Private Equity",
    "Market Entry",
    "Growth and Revenue",
    "Operations and Cost",
    "Pricing",
    "Investment and Opportunity",
    "New Product and Launch",
    "Unconventional and Wildcard",
] as const;
export type DrillType = (typeof DRILL_TYPES)[number];

export interface DrillChoice {
    options: string[];
    /** Index of the best option. */
    answer: number;
    /** Shown after answering, right or wrong. */
    explain: string;
}

/** A chart or table from the case's exhibits, redrawn from its numbers, with a question about what it shows. */
export interface Exhibit {
    title: string;
    kind: "bar" | "line" | "table";
    /** Bar/line: x-axis labels. Table: column headers. */
    categories: string[];
    /** Bar/line: one series per color. Table: one row each (name is the row label). */
    /** null leaves a gap (e.g. a cost line with no revenue). */
    series: { name: string; values: (number | string | null)[] }[];
    unit?: { prefix?: string; suffix?: string; decimals?: number };
    note?: string;
    q: string;
    options: string[];
    answer: number;
    explain: string;
}

export interface Drill {
    id: string;
    title: string;
    /** Casebook and PDF page of the full case. */
    book: string;
    page: number;
    type: DrillType;
    /** Industry rooms (INDUSTRY_MENU ids) this case fits best. */
    industries: string[];
    /** The case prompt, as the interviewer would read it. */
    prompt: string;
    /** Framework: pick exactly three. Good ones get credit; decoys explain why not. */
    buckets: { text: string; good: boolean; why?: string }[];
    /** Key facts revealed after the framework. */
    facts: string[];
    /** A chart or table from the case, with a question about what it shows. */
    exhibit?: Exhibit;
    math: DrillChoice & { q: string };
    close: DrillChoice;
}

export const BUCKET_PICKS = 3;

/**
 * A room's roll: a random case type (from the types that have drills), then a drill of that type. Prefers the room's
 * industry, then drills not played yet, so repeat visits move through the library.
 */
export function pickDrill(room: string, played: readonly string[], rnd: () => number = Math.random): Drill {
    const types = DRILL_TYPES.filter((t) => DRILLS.some((d) => d.type === t));
    const type = types[Math.floor(rnd() * types.length)];
    const ofType = DRILLS.filter((d) => d.type === type);
    const fresh = ofType.filter((d) => !played.includes(d.id));
    const tiers = [fresh.filter((d) => d.industries.includes(room)), fresh, ofType.filter((d) => d.industries.includes(room)), ofType];
    const pool = tiers.find((t) => t.length > 0) ?? ofType;
    return pool[Math.floor(rnd() * pool.length)];
}

export const DRILLS: Drill[] = [
    {
        id: "rubicon",
        title: "Rubicon Co.",
        book: "Michigan Ross 2022",
        page: 59,
        type: "Profitability",
        industries: ["airline"],
        prompt:
            "Rubicon Co., a US low-cost airline, bought Scarlet Air, a West Coast airline, two years ago. Profit since the deal is below what leadership expected. The CEO wants to know why, and how to add $100M of profit.",
        buckets: [
            { text: "Did the merger capture its cost synergies? (IT, marketing, HR, property)", good: true },
            { text: "Is revenue holding up? (tickets, fees, ancillary, by route)", good: true },
            { text: "Which routes lose money, and how do our costs per seat compare with rivals?", good: true },
            { text: "Should Rubicon add a business class cabin?", good: false, why: "It's all economy and isn't changing its model." },
            { text: "Should Rubicon expand internationally?", good: false, why: "Not on the table, and it doesn't explain the shortfall." },
            { text: "How big is the US airline market?", good: false, why: "Market size doesn't tell you why this merger underdelivers." },
        ],
        facts: [
            "Before the deal, each airline earned a 9% margin. Together they now bring in $1.9B.",
            "HR and property costs came in about 25% below the two airlines added together. Marketing ($90M) and IT ($145M) did not: they still equal the two old budgets combined.",
            "In the Pacific Northwest, Rubicon flies three routes with about 500,000 passengers each. Two of them lose money per seat, while rivals fly them at lower cost.",
        ],
        exhibit: {
            title: "Northwest routes: profit per seat",
            kind: "bar",
            categories: ["Seattle–Denver", "Portland–Seattle", "Denver–Portland"],
            series: [
                { name: "Rubicon today", values: [91, -4, -21] },
                { name: "At rivals' cost per seat", values: [131, 30, 29] },
            ],
            unit: { prefix: "$" },
            note: "About 500,000 passengers fly each route a year.",
            q: "What stands out?",
            options: [
                "Two routes lose money today, but at rivals' costs all three would make money. It's a cost problem, not a demand problem.",
                "Seattle–Denver is the problem route, since it's the one that differs most.",
                "All three routes lose money, so the region should be shut down.",
            ],
            answer: 0,
            explain: "Read the gap between the bars: rivals fly the same routes profitably, so match their cost per seat before cutting anything. That's worth about $62M a year.",
        },
        math: {
            q: "If Rubicon cuts marketing ($90M) and IT ($145M) by the same 25% it already found in HR and property, how much profit does it add?",
            options: ["About $36M", "About $59M", "About $90M", "About $235M"],
            answer: 1,
            explain: "($90M + $145M) × 25% = $235M × 0.25 ≈ $59M. That's about half the $100M goal, so keep looking: the losing routes are the other half.",
        },
        close: {
            options: [
                "Cut marketing and IT about 25% to match the synergies already found (about $59M), and bring the two losing Northwest routes down to rivals' cost per seat (about $60M more). That clears the $100M goal. Watch morale from layoffs and shifts in route demand.",
                "Drop the two money-losing Northwest routes. They lose money on every seat, and cutting them is the fastest fix.",
                "Raise fares across the network. Fewer rivals after the merger means customers will accept higher prices.",
            ],
            answer: 0,
            explain: "Cutting routes loses connecting passengers and breaks airport contracts, and a low-cost airline can't lean on price. Fix the costs the merger missed, then match rivals on the weak routes.",
        },
    },
    {
        id: "maries_cafe",
        title: "Marie's Café",
        book: "Michigan Ross 2022",
        page: 111,
        type: "Profitability",
        industries: ["restaurant"],
        prompt:
            "Marie's Café is a decades-old local coffee shop known for great drinks and a cozy feel. Profit has fallen for several quarters. The owner wants you to raise it.",
        buckets: [
            { text: "Which drinks make the most profit per cup? (product mix, sizes)", good: true },
            { text: "Can we serve everyone who walks in? (staffing and wait times by hour)", good: true },
            { text: "What could add revenue? (food, add-ons, faster equipment)", good: true },
            { text: "How fast is the US coffee market growing?", good: false, why: "Too broad for one café's profit problem." },
            { text: "Should Marie open a second location?", good: false, why: "Fix this shop's profit before growing." },
            { text: "What's the competitors' market share?", good: false, why: "There's no data on them, and it won't fix Marie's numbers." },
        ],
        facts: [
            "Marie sells coffee and lattes in three sizes. Lattes earn $1.70 to $2.50 a cup; coffee earns $0.50 to $1.10. The average customer brings $1.50 of profit.",
            "Two baristas ($15/hour each) take 2 minutes per order, so they serve 60 customers an hour. From 7 to 10 a.m., 100 people an hour show up, and the rest leave. After 7 p.m., only 15 come in.",
            "Today the café makes $607.50 a day. Three baristas in the morning and one at night would make $787.50.",
            "A $2,000 espresso machine would cut order time to 90 seconds, raising daily profit to $922.50.",
        ],
        exhibit: {
            title: "Customers per hour vs what two baristas can serve",
            kind: "bar",
            categories: ["7–10 a.m.", "10 a.m.–1 p.m.", "1–4 p.m.", "4–7 p.m.", "7–10 p.m."],
            series: [
                { name: "Customers who show up", values: [100, 80, 60, 40, 15] },
                { name: "Two baristas can serve", values: [60, 60, 60, 60, 60] },
            ],
            q: "Where is Marie losing the most money?",
            options: [
                "The morning rush: 40 customers an hour walk out because two baristas can't keep up.",
                "The evening: only 15 customers an hour come in.",
                "Midday: demand exactly matches capacity, which wastes nothing.",
            ],
            answer: 0,
            explain: "Lost sales hurt more than idle time. 40 walkouts an hour × 3 hours × $1.50 profit is $180 a day. The evening's cost is only the extra barista.",
        },
        math: {
            q: "How many days does the $2,000 espresso machine take to pay for itself? (Daily profit goes from $787.50 to $922.50.)",
            options: ["About 2 days", "About 7 days", "About 15 days", "About 25 days"],
            answer: 2,
            explain: "$922.50 − $787.50 = $135 more a day. $2,000 / $135 ≈ 14.8, so about 15 days. An easy yes.",
        },
        close: {
            options: [
                "Add a third barista in the morning rush and cut to one at night (+$180 a day), buy the espresso machine (pays back in about 15 days), and push larger sizes and lattes. Test pastries carefully, since they could dilute the brand.",
                "Raise all prices 20%. Customers love Marie's, so they won't leave.",
                "Close in the evening. Those hours lose money, and that's the whole problem.",
            ],
            answer: 0,
            explain: "The big loss is the morning crowd walking out, not the evening. Match staff to demand, speed up orders, and sell more of the high-margin drinks.",
        },
    },
    {
        id: "midwest_hospital",
        title: "Midwest Hospital",
        book: "Michigan Ross 2022",
        page: 121,
        type: "Profitability",
        industries: ["healthcare"],
        prompt:
            "Midwest Hospital, a research hospital, is proud of its joint replacement department. A new P&L shows the department is losing money. The CEO wants help turning it around.",
        buckets: [
            { text: "What does each patient pay? (payer mix: commercial, insurance, Medicare)", good: true },
            { text: "What are the fixed and variable costs per surgery?", good: true },
            { text: "How do profitable competitors compare? (volume, mix, costs)", good: true },
            { text: "Should the hospital close the department?", good: false, why: "That's a conclusion, not a bucket. Find out why first." },
            { text: "How satisfied are surgeons with their schedules?", good: false, why: "Worth knowing, but it won't explain a loss." },
            { text: "What's the national demand for joint replacements?", good: false, why: "Too broad. The loss is about this department's prices and costs." },
        ],
        facts: [
            "1,000 surgeries a year. The list price is $40,000, but only commercial patients (100) pay it. Insurers (300) pay $20,000, and Medicare (600) pays $15,000.",
            "Revenue is $19M. Variable costs are $14M ($14,000 a surgery) and fixed costs are $7M, so the department loses $2M.",
            "Competitor D has an even heavier Medicare mix and is still profitable.",
        ],
        exhibit: {
            title: "Joint replacement: Midwest vs competitors",
            kind: "table",
            categories: ["Surgeries", "Commercial", "Insurance", "Medicare", "Profitable?"],
            series: [
                { name: "Midwest Hospital", values: ["1,000", "10%", "30%", "60%", "No"] },
                { name: "Competitor A", values: ["1,200", "20%", "20%", "40%", "Yes"] },
                { name: "Competitor B", values: ["800", "30%", "20%", "50%", "Yes"] },
                { name: "Competitor C", values: ["900", "10%", "20%", "70%", "Yes"] },
                { name: "Competitor D", values: ["1,000", "5%", "25%", "75%", "Yes"] },
            ],
            q: "What does Competitor D tell you?",
            options: [
                "Same volume and a worse payer mix, yet still profitable, so the issue is our costs or payer rates, not just our mix.",
                "Medicare-heavy hospitals are the most profitable, so we should add more Medicare patients.",
                "Bigger hospitals are profitable, so we just need more surgeries.",
            ],
            answer: 0,
            explain: "When a rival with a worse setup still wins, look at how it runs: lower costs or better negotiated rates.",
        },
        math: {
            q: "How many surgeries a year does the department need to break even, with the same patient mix?",
            options: ["1,000", "1,200", "1,400", "2,000"],
            answer: 2,
            explain: "Each surgery brings $19,000 and costs $14,000 in variable cost, so $5,000 goes to fixed costs. $7M / $5,000 = 1,400 surgeries.",
        },
        close: {
            options: [
                "Keep Medicare patients, since each pays $1,000 above variable cost. Grow volume toward 1,400 surgeries, shift the mix toward commercial and insured patients, renegotiate payer rates, and study how Competitor D keeps costs down.",
                "Stop taking Medicare patients. On a full-cost basis each one loses $6,000.",
                "Raise the list price to $50,000. That lifts revenue on every surgery.",
            ],
            answer: 0,
            explain: "Medicare patients still help pay the fixed costs, and almost nobody pays list price. The fix is volume, mix, payer rates and costs.",
        },
    },
    {
        id: "spice_up",
        title: "Spice Up Your Life",
        book: "Michigan Ross 2022",
        page: 72,
        type: "M&A and Private Equity",
        industries: ["pe", "retail"],
        prompt:
            "Seasoned Investors, a private equity firm, just raised a food-industry fund. Its first deal could be Favored Flavors, a premium organic spice company asking a firm $75M. The fund wants to double its money (2x) and sell after four years. Should it buy?",
        buckets: [
            { text: "How profitable is the company, and where can margins improve? (COGS, SG&A vs industry)", good: true },
            { text: "How much cash will it throw off over the four years, and how fast will revenue grow?", good: true },
            { text: "What will it sell for at exit, and does total value beat 2x the price?", good: true },
            { text: "Should the firm build its own spice brand instead?", good: false, why: "The question is this deal at this price." },
            { text: "What discount rate should we use for a DCF?", good: false, why: "The target is a 2x multiple, which ignores the time value of money. No DCF needed." },
            { text: "Which grocery wholesalers buy the spices?", good: false, why: "A detail. It won't decide the deal." },
        ],
        facts: [
            "Revenue is $50M and EBITDA is $5M (10%), below the industry's 14%. Cost of goods is 66% of revenue, 8 points above average.",
            "Packaging is 16% of costs vs 10% for peers, and saffron loses money. Fixing both adds about $3M, lifting EBITDA to $8M (16%).",
            "Revenue should grow to $80M by year four. At the new margins, the business throws off $26.5M of free cash over the four years.",
            "The firm expects to sell at 10× EBITDA.",
        ],
        exhibit: {
            title: "Favored Flavors: share of revenue vs share of cost, by product",
            kind: "bar",
            categories: ["Black pepper", "Cloves", "Coriander", "Cumin", "Oregano", "Paprika", "Saffron", "Sage", "Thyme", "Other", "Packaging"],
            series: [
                { name: "% of revenue ($50M)", values: [26, 6, 11, 8, 15, 4, 5, 6, 11, 8, null] },
                { name: "% of cost ($33M)", values: [20, 5, 7, 8, 12, 5, 9, 4, 8, 6, 16] },
            ],
            unit: { suffix: "%" },
            note: "The industry spends about 10% of cost on packaging.",
            q: "Where are the easy profit fixes?",
            options: [
                "Packaging (16% of cost vs 10% for the industry) and saffron, which costs more than it brings in.",
                "Black pepper, since it's the biggest cost.",
                "Oregano, since it's the second biggest seller.",
            ],
            answer: 0,
            explain: "Saffron: 5% of $50M = $2.5M of revenue vs 9% of $33M ≈ $3M of cost. Packaging at the industry's 10% saves about $2M. Big products aren't the problem: compare each one's revenue to its cost.",
        },
        math: {
            q: "In year four, revenue is $80M at a 16% EBITDA margin and the exit is 10× EBITDA. Add the $26.5M of cash earned along the way. What's the total value, and does it beat 2x ($150M)?",
            options: ["$106.5M, no", "$128M, no", "$154.5M, yes", "$180M, yes"],
            answer: 2,
            explain: "EBITDA = $80M × 16% = $12.8M. Exit = 10 × $12.8M = $128M. Plus $26.5M of cash = $154.5M, just above the $150M that 2x on $75M requires.",
        },
        close: {
            options: [
                "Buy it. With the packaging and saffron fixes, cash flow plus a 10× exit comes to about $154.5M, above the $150M needed for 2x on $75M. The cushion is thin, so lock in the cost fixes early and stress-test the exit multiple.",
                "Walk away. EBITDA is below the industry average, so it's a weak business.",
                "Buy it. Revenue grows 60% in four years, so the deal is obviously a winner.",
            ],
            answer: 0,
            explain: "Below-average margins are the opportunity, not the problem. The deal only works because of the cost fixes, so say that, and say how thin the margin is.",
        },
    },
    {
        id: "alternative_milk",
        title: "Alternative Milk",
        book: "Michigan Ross 2022",
        page: 169,
        type: "M&A and Private Equity",
        industries: ["retail", "restaurant"],
        prompt:
            "FoodCo, a multibillion-dollar food company, wants into alternative milk by buying the US business of Smilk, a fast-growing oat, almond and soy milk brand. FoodCo's goals for five years: get Smilk to 8% of the US alternative milk market and grow its profit 6×. How would you think about the deal?",
        buckets: [
            { text: "How big is Smilk's US business today? (units, price, margin, profit)", good: true },
            { text: "How big and fast-growing is the US alternative milk market, and who competes?", good: true },
            { text: "What synergies does FoodCo bring? (manufacturing, buying power, shared sales and SG&A)", good: true },
            { text: "Should FoodCo also buy Smilk Europe?", good: false, why: "FoodCo only wants the US business." },
            { text: "What's the nutrition difference between oat and almond milk?", good: false, why: "Interesting, but it won't decide a deal." },
            { text: "Should FoodCo build its own brand from scratch?", good: false, why: "Fair to mention, but FoodCo asked about buying Smilk." },
        ],
        facts: [
            "Smilk sells 2.5M units worldwide, 40% of them in the US, at about $5 a unit with a 15% profit margin.",
            "Smilk has 4% of the US alternative milk market today. The market is expected to grow 40% over five years, to about $175M.",
            "Hitting 8% share would mean about $14M of US revenue in year five.",
        ],
        math: {
            q: "What is Smilk's US profit today?",
            options: ["$375K", "$750K", "$1.5M", "$5M"],
            answer: 1,
            explain: "US units = 2.5M × 40% = 1M. Revenue = 1M × $5 = $5M. Profit = $5M × 15% = $750K. A 6× goal means $4.5M of profit in five years.",
        },
        close: {
            options: [
                "Buy it if the price works. Smilk is small today ($750K US profit), so the 6× target depends on reaching 8% of a growing market ($14M revenue) plus FoodCo's cost synergies. Risks: culture clash and cannibalizing FoodCo's dairy. Next: diligence on synergies and a term sheet.",
                "Don't buy it. $750K of profit is too small to matter to a multibillion-dollar company.",
                "Buy it at any price. Profits doubled in three years, so it will keep doubling.",
            ],
            answer: 0,
            explain: "Small today is fine if the market and synergies get you to the goals. Tie the answer to the 8% share and 6× profit targets.",
        },
    },
    {
        id: "gasco",
        title: "GasCo Goes the Distance",
        book: "Michigan Ross 2022",
        page: 50,
        type: "Market Entry",
        industries: ["energy", "utilities"],
        prompt:
            "GasCo, a US natural gas company, invented a way to liquefy gas that makes shipping it much cheaper. US gas prices are falling while prices in Asia and Europe rise. Should GasCo enter Asia-Pacific, Europe (EMEA), or both?",
        buckets: [
            { text: "How attractive is each market? (size, prices, competitors, regulation)", good: true },
            { text: "What revenue can we earn in each? (customers, volume, price)", good: true },
            { text: "What does it cost to serve each? (shipping distance and days, tariffs)", good: true },
            { text: "How do we cut US drilling costs?", good: false, why: "The question is where to sell abroad." },
            { text: "Should GasCo license the technology instead?", good: false, why: "A fair alternative later, but first answer which market." },
            { text: "What will US gas prices do next year?", good: false, why: "It's the reason to look abroad, not how to choose between markets." },
        ],
        facts: [
            "Spain is 5,000 miles and 7 days away. China is 10,000 miles and 20 days away.",
            "Gas in Europe is cheap because of Russian supply ($1.25 vs $1.50 in the US). China pays $2.00.",
            "One trip: Spain costs about $55K to ship and earns $600K. China costs about $66K and earns $750K.",
            "Two of GasCo's biggest customers are in China and Japan.",
        ],
        exhibit: {
            title: "Natural gas prices",
            kind: "bar",
            categories: ["United States", "Europe (Russian gas)", "China"],
            series: [{ name: "Price per unit", values: [1.5, 1.25, 2] }],
            unit: { prefix: "$", decimals: 2 },
            q: "What do the prices tell you?",
            options: [
                "Europe already buys gas cheaper than ours, so we'd face a price fight there. China pays a premium.",
                "Europe is closest, so it's the best market regardless of price.",
                "Prices are about the same everywhere, so pick the cheapest shipping route.",
            ],
            answer: 0,
            explain: "A market where the local price is below yours means a price war. China's higher price leaves room to win share.",
        },
        math: {
            q: "Per trip, how much more profit does China earn than Spain? (Spain: $600K revenue, $55K cost. China: $750K revenue, $66K cost.)",
            options: ["About $40K", "About $95K", "About $140K", "About $150K"],
            answer: 2,
            explain: "Spain: $600K − $55K = $545K. China: $750K − $66K = $684K. China earns about $139K more per trip, even though shipping costs more.",
        },
        close: {
            options: [
                "Enter China first. It earns about $140K more per trip, prices are higher, and two big customers are already in Asia. Europe risks a price war with cheap Russian gas. Watch for Chinese tariffs on US gas.",
                "Enter Europe. It's half the distance, so shipping is cheaper.",
                "Enter both at once to grab share before anyone copies the technology.",
            ],
            answer: 0,
            explain: "Distance matters less than price and customers. Europe's cheap Russian gas makes it the tougher market.",
        },
    },
    {
        id: "attack_helicopter",
        title: "Attack Helicopter",
        book: "Michigan Ross 2022",
        page: 95,
        type: "Market Entry",
        industries: ["manufacturing"],
        prompt:
            "A US defense contractor's helicopter division needs a new plant, because its three US plants are full. It's choosing between the US, Brazil and France. Where should it build, and how would you decide?",
        buckets: [
            { text: "What's the five-year profit at each site? (setup cost, fixed and variable cost, revenue)", good: true },
            { text: "Who can we sell to from each site? (defense budgets, export controls, certification)", good: true },
            { text: "What are the operating risks? (supply chain, skilled labor, politics, security)", good: true },
            { text: "What's the global helicopter market share by company?", good: false, why: "It doesn't tell you where to build." },
            { text: "Can we make the helicopters cheaper with new materials?", good: false, why: "A design question, not a site decision." },
            { text: "Which country has the nicest headquarters location?", good: false, why: "Not a decision driver." },
        ],
        facts: [
            "Setup: $500M (US), $2B (Brazil), $3B (France). Fixed cost is $100M a year anywhere. Building one costs $15M (US), $20M (Brazil), $25M (France).",
            "Helicopters sell for $100M. Imports into the US need $15M of certification each.",
            "US and French export rules ban selling these abroad, so a US plant can only sell to the US. A Brazil plant can sell to both.",
            "Five-year spending on this helicopter: $20B in the US (200 units) and $7.5B in Brazil (75 units).",
        ],
        exhibit: {
            title: "Plant options",
            kind: "table",
            categories: ["Setup cost", "Cost per helicopter", "5-year defense budget", "Share spent on our helicopter", "Can export?"],
            series: [
                { name: "United States", values: ["$500M", "$15M", "$100B", "20%", "No"] },
                { name: "Brazil", values: ["$2B", "$20M", "$15B", "50%", "Yes"] },
                { name: "France", values: ["$3B", "$25M", "$10B", "15%", "No"] },
            ],
            note: "Fixed cost is $100M a year everywhere. Helicopters sell for $100M. Imports into the US need $15M of certification each.",
            q: "Which site can you rule out first, and why?",
            options: [
                "France: the highest costs, the smallest market and no exports.",
                "The US: it can't export, so it's the worst.",
                "Brazil: its setup cost is four times the US's.",
            ],
            answer: 0,
            explain: "Eliminate the clearly worst option first so you only have to calculate two. Then the US vs Brazil comes down to five-year profit.",
        },
        math: {
            q: "A US plant sells 200 helicopters at $100M over five years. Costs: $15M each, $100M a year fixed, and $500M to set up. What's the five-year profit?",
            options: ["$14.5B", "$16B", "$16.5B", "$17B"],
            answer: 1,
            explain: "Revenue $20B − building $3B (200 × $15M) − fixed $0.5B − setup $0.5B = $16B. The casebook's Brazil math comes to $16.5B, about $500M more.",
        },
        close: {
            options: [
                "Build in Brazil. It earns about $500M more over five years because it can sell to both the US and Brazil, and it reduces dependence on one buyer. Check political stability, supply chain and US security concerns first.",
                "Build in the US. Setup is four times cheaper, so it's obviously the best choice.",
                "Build in France. Europe is a stable place to do business.",
            ],
            answer: 0,
            explain: "The cheapest setup isn't the most profitable plant. Export rules lock a US plant into one customer. France has Brazil's costs with less revenue.",
        },
    },
    {
        id: "apogee_bank",
        title: "Apogee Bank",
        book: "Michigan Ross 2022",
        page: 83,
        type: "Growth and Revenue",
        industries: ["finserv"],
        prompt:
            "Apogee Bank, a Midwest regional bank with 700 branches, has seen revenue fall for two years. It earns fees on checking and savings and interest on personal, mortgage and auto loans. The CEO wants to know why revenue is falling and how to grow it.",
        buckets: [
            { text: "Is it fewer customers or less revenue per customer? (accounts, revenue per account, churn)", good: true },
            { text: "Why are customers leaving, and where are they going? (digital banks, rates, products)", good: true },
            { text: "How do we grow: build, partner or buy new products?", good: true },
            { text: "How do we cut branch costs?", good: false, why: "This is a revenue problem. Costs won't explain falling revenue." },
            { text: "Should Apogee change its logo and brand?", good: false, why: "Too small and too early." },
            { text: "What will the Fed do with interest rates?", good: false, why: "Out of the client's control, and revenue per account hasn't changed." },
        ],
        facts: [
            "Revenue per account is flat across every product, and customers hold the same number of accounts. So the drop is customers leaving.",
            "Most who left went to digital banks. Top reasons: better digital tools, wealth management products and financial advice.",
            "Option 1, partner with WizardTech: $2.8M setup, $750K a year, $14 per user. Expect 125,000 users at $23 each.",
            "Option 2, buy Finvest, a wealth management startup, for $5M. With synergies it adds about $804K of profit a year, a 6.2-year payback.",
        ],
        math: {
            q: "What is the payback on partnering with WizardTech? (125,000 users × $23 revenue; costs $750K a year plus $14 per user; $2.8M setup)",
            options: ["About 3 years", "About 5 years", "About 7.5 years", "About 12 years"],
            answer: 2,
            explain: "Revenue = 125,000 × $23 = $2.875M. Cost = $750K + 125,000 × $14 = $2.5M. Profit = $375K a year. Payback = $2.8M / $375K ≈ 7.5 years, slower than buying Finvest (6.2).",
        },
        close: {
            options: [
                "Buy Finvest for $5M. It pays back in about 6.2 years vs 7.5 for the partnership, and brings customers, people and wealth products to stop the churn to digital banks. Risks: a messy integration and slow adoption. Plan the integration and roll products out in phases.",
                "Partner with WizardTech. The setup cost is lower, so it's the safer, better deal.",
                "Open more branches to win customers back.",
            ],
            answer: 0,
            explain: "Customers are leaving for digital wealth products, so add them. Compare options on payback, not just upfront cost.",
        },
    },
    {
        id: "household_cleaners",
        title: "Household Cleaners Growth",
        book: "Michigan Ross 2022",
        page: 37,
        type: "Growth and Revenue",
        industries: ["retail", "manufacturing"],
        prompt:
            "Grime Co., a global maker of paper towels, cleaning and laundry products, has $1B in sales. The board wants $2B in four years. How can it get there?",
        buckets: [
            { text: "How much comes from market growth alone if we hold share?", good: true },
            { text: "What organic moves can add sales? (new products, pricing, promotion)", good: true },
            { text: "Which acquisition closes the rest, after synergies? (targets, fit, values)", good: true },
            { text: "How do we cut manufacturing costs?", good: false, why: "The target is sales, not profit." },
            { text: "Should Grime Co. go public in another market?", good: false, why: "Not a sales growth lever." },
            { text: "What's our share of the paper towel market?", good: false, why: "Too narrow. Look at growth across all three categories." },
        ],
        facts: [
            "Market growth alone gets sales to $1.5B, leaving a $500M gap.",
            "A new toilet cleaner is ready: $5 a unit, 20% trade spend, about 40M units a year.",
            "Target A, Organoclean (organic cleaners), would reach about $220M, plus about $120M from selling through Grime Co.'s Europe network.",
            "Target B, Home Defense, would reach about $410M, but 25% of it is bug killers. Grime Co. won't sell harsh chemicals, so those would be dropped.",
        ],
        math: {
            q: "How much yearly net sales does the new toilet cleaner add? (40M units, $5 each, 20% trade spend)",
            options: ["$40M", "$160M", "$200M", "$240M"],
            answer: 1,
            explain: "Net price = $5 × (1 − 20%) = $4. 40M × $4 = $160M, which shrinks the gap from $500M to $340M.",
        },
        close: {
            options: [
                "Market growth gets to $1.5B and the new cleaner adds $160M. Buy Organoclean: its $220M plus about $120M from European distribution closes the last $340M. Home Defense looks bigger, but dropping its bug killers leaves us about $33M short and clashes with our values.",
                "Buy Home Defense. At $410M it's almost twice as big, so it closes the gap easily.",
                "Skip acquisitions and launch three more new products.",
            ],
            answer: 0,
            explain: "Count synergies both ways. Positive ones (distribution) and negative ones (products you'd have to drop) flip which target wins.",
        },
    },
    {
        id: "jab_we_profit",
        title: "Jab We Profit",
        book: "Michigan Ross 2022",
        page: 177,
        type: "New Product and Launch",
        industries: ["telecom"],
        prompt:
            "Telecom Co., India's fourth-largest mobile carrier, has a new CEO who wants to launch Geet, an unlimited long-distance calling plan, to win customers. Investors are watching, and he needs the launch to break even within two years. Should he launch it?",
        buckets: [
            { text: "What revenue will it bring? (market size × our share × price, minus cannibalization)", good: true },
            { text: "What will it cost? (bandwidth leases, operating, maintenance)", good: true },
            { text: "Does it break even in two years, and what are the risks? (copycats, video calling apps)", good: true },
            { text: "Should Telecom Co. expand outside India?", good: false, why: "A different question. First decide on this product." },
            { text: "What phone brands do customers use?", good: false, why: "Doesn't affect whether the plan pays off." },
            { text: "How do we raise prices on existing plans?", good: false, why: "An alternative to bring up at the end, not the core question." },
        ],
        facts: [
            "Year 1: India has 1,000M people, 60% have a mobile plan, and 30% of plans are long-distance. Each grows a little every year.",
            "Telecom Co. expects 7% of long-distance plans in year 1 and 12% in year 2, but 3 and 2 points of that just move its own customers over.",
            "The plan costs $4 a year per customer.",
            "Costs: $500M of bandwidth leases and $125M of operating costs over five years, plus $7.5M a year of maintenance. That's about $132.5M a year.",
        ],
        exhibit: {
            title: "India telecom outlook",
            kind: "line",
            categories: ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5"],
            series: [
                { name: "People with a mobile plan", values: [60, 65, 70, 75, 75] },
                { name: "Our share of long-distance plans", values: [7, 12, 20, 28, 32] },
            ],
            unit: { suffix: "%" },
            note: "30% of mobile plans are long-distance every year. Population grows from 1,000M to 1,200M. In years 1 to 3, 3, 2 and 1 points of our share just move our own customers over.",
            q: "What does this mean for the CEO's two-year deadline?",
            options: [
                "Our share is still small in years 1 and 2. Most of the payoff comes in years 3 to 5, after his deadline.",
                "Share grows every year, so it will break even quickly.",
                "Mobile use stops growing in year 4, so the plan fails.",
            ],
            answer: 0,
            explain: "Match the shape of the curve to the client's timeline. A product that ramps slowly can be good and still miss a two-year target.",
        },
        math: {
            q: "What is year-1 revenue? (1,000M people × 60% mobile × 30% long-distance × (7% − 3% cannibalized) × $4)",
            options: ["$28.8M", "$50.4M", "$72M", "$216M"],
            answer: 0,
            explain: "1,000M × 60% × 30% = 180M long-distance plans. Net new share 4% = 7.2M customers × $4 = $28.8M. Year 2 is about $82M, so two years bring about $111M against about $265M of cost.",
        },
        close: {
            options: [
                "Don't launch it to fix the next two years. It brings about $111M in two years against about $265M of cost, so it can't break even in time, and rivals or video calling apps could copy it. Put the money into the core business or adjacent products instead.",
                "Launch it. Market share grows from 7% to 32%, so it's clearly a winner.",
                "Launch it at $2 a year to win share faster.",
            ],
            answer: 0,
            explain: "The CEO's test is break-even in two years. The fixed costs are so big that a small tweak to the revenue guesses won't change the answer. (Arguing it pays off by year 4 is also fair if you're clear it misses his deadline.)",
        },
    },
    {
        id: "new_england_trucks",
        title: "New England Trucks",
        book: "Michigan Ross 2022",
        page: 187,
        type: "Operations and Cost",
        industries: ["utilities", "energy"],
        prompt:
            "Power Grid, a national utility, runs maintenance trucks from three identical hubs in New England (Boston, Hartford and New York) six days a week. Investors want lower costs, and a driver shortage forced pay up from $18 to $25 an hour. The VP of Operations needs your help cutting costs further.",
        buckets: [
            { text: "Can smarter routes cover all the stations with fewer trucks and drivers?", good: true },
            { text: "What do people and trucks cost? (driver hours and rates, fleet, fuel, maintenance)", good: true },
            { text: "What new tools or policies could help? (remote sensors, fewer visits, engineers who drive)", good: true },
            { text: "Can we cut costs in power generation?", good: false, why: "The VP says generation and transmission are already optimized." },
            { text: "Should Power Grid raise electricity prices?", good: false, why: "The ask is cutting costs, not raising revenue." },
            { text: "How do we recruit more drivers?", good: false, why: "Cheaper if we need fewer drivers in the first place." },
        ],
        facts: [
            "Today: 3 drivers a day in Boston, 2 in Hartford, 4 in New York, plus one on call on Sundays at each hub. That's $11,400 a week at $25 an hour.",
            "Daily stops take 30 minutes, twice-a-week stops 45, weekly stops an hour. Drivers can drive 8 hours, including the trip back.",
            "Smarter routes cover every station with $6,000 a week of drivers, saving $5,400 a week. That frees 4 drivers, and each layoff costs $30K in severance.",
            "The 4 trucks no longer needed would sell for about $30K each.",
        ],
        math: {
            q: "Laying off 4 drivers costs $30K each in severance. At $5,400 a week of savings, how long until it pays back (before selling the spare trucks)?",
            options: ["About 6 weeks", "About 11 weeks", "About 22 weeks", "About 44 weeks"],
            answer: 2,
            explain: "4 × $30K = $120K. $120K / $5,400 ≈ 22 weeks. Selling the 4 spare trucks for $120K pays it back right away.",
        },
        close: {
            options: [
                "Re-route the trucks to cover every station with fewer drivers, saving $5,400 a week. Severance pays back in about 22 weeks, or immediately if we sell the 4 spare trucks. Then look at remote monitoring and training engineers to drive. Watch driver safety and outage risk.",
                "Cut every driver's pay back to $18 an hour.",
                "Close one of the three hubs.",
            ],
            answer: 0,
            explain: "With a driver shortage, a pay cut means drivers quit. Routes are the lever: same stations, fewer driver-days.",
        },
    },
    {
        id: "one_tree_hill",
        title: "One Tree Hill",
        book: "Michigan Ross 2022",
        page: 159,
        type: "Unconventional and Wildcard",
        industries: ["nonprofit"],
        prompt:
            "One Tree Hill, a nonprofit that funds reforestation, is short on grant money. It wants to pay for some projects by selling carbon credits: one credit for each ton of CO2 the trees remove, sold to companies offsetting emissions. Should it, and for which projects?",
        buckets: [
            { text: "Does each project pay for itself? (credits per tree × price vs certification, issuing and planting costs)", good: true },
            { text: "Can we execute it? (people on the ground, monitoring, timeline until credits sell)", good: true },
            { text: "What legal and policy limits apply? (national carbon rules, double counting)", good: true },
            { text: "How do we raise more grant money instead?", good: false, why: "The question is whether carbon financing works." },
            { text: "Which tree is the most beautiful?", good: false, why: "Tree type matters only for how much carbon it captures." },
            { text: "How many trees has One Tree Hill planted so far?", good: false, why: "This is forward-looking: only new projects count." },
        ],
        facts: [
            "Each project pays $500K of fixed costs (audit plus certification).",
            "Variable costs are $2 to issue each credit and $5 to plant and maintain each tree. Credits sell for $10.",
            "Trees capture different amounts over 30 years: oaks 1 credit per tree, mangroves 0.75, rubber 0.8, alder 0.6, maple 0.55, acacia 0.5, acai 0.4, apple 0.3.",
            "Project A plants 3M oaks in France, and Project B plants 7M mangroves in India.",
        ],
        exhibit: {
            title: "Carbon credits per tree, over its 30-year life",
            kind: "bar",
            categories: ["Oak", "Rubber", "Mangrove", "Alder", "Maple", "Acacia", "Acai palm", "Apple"],
            series: [{ name: "Credits per tree", values: [1, 0.8, 0.75, 0.6, 0.55, 0.5, 0.4, 0.3] }],
            q: "What's the first thing this tells you?",
            options: [
                "Credits per tree vary more than 3× by species, so whether a project pays will depend mostly on the tree.",
                "Oak projects are the only ones worth doing.",
                "Every tree earns at least some credits, so every project is worth funding.",
            ],
            answer: 0,
            explain: "Big variation in a key driver tells you where to look. Next step: find the break-even credits per tree and compare.",
        },
        math: {
            q: "Ignoring fixed costs, how many credits must a tree earn to break even? (Each credit sells for $10 and costs $2 to issue; each tree costs $5.)",
            options: ["0.5", "0.625", "0.8", "1.0"],
            answer: 1,
            explain: "Per tree: 10x = 2x + 5, so 8x = 5 and x = 0.625. Only oaks, mangroves and rubber clear it. After the $500K fixed cost, oaks (A, +$8.5M) and mangroves (B, +$6.5M) profit. The small rubber project just misses.",
        },
        close: {
            options: [
                "Yes, for projects A (oaks, France, about +$8.5M) and B (mangroves, India, about +$6.5M), which capture enough carbon per tree. Skip the rest. Check national carbon rules, upfront cash to plant, and whether India's weaker forest protection makes B hard to run.",
                "Yes, for all eight projects. Every tree removes carbon, so every project helps.",
                "No. Carbon credits are too new to bet on.",
            ],
            answer: 0,
            explain: "Use unit economics: find the break-even credits per tree, then only check the projects above it. It saves you eight full calculations.",
        },
    },
    {
        id: "dowork",
        title: "DoWork",
        book: "Michigan Ross 2022",
        page: 140,
        type: "Growth and Revenue",
        industries: ["tech"],
        prompt:
            "DoWork rents coworking space, physical and virtual, using tech to run lean. It recovered after Covid as hybrid work grew. Revenue is about $1B at a 15% margin. The CEO wants to double revenue in three years in the US while keeping or raising margins.",
        buckets: [
            { text: "How much share can we win from rivals, by customer segment? (SMEs, big companies, startups)", good: true },
            { text: "Which growth keeps margins at 15% or better? (margin by segment, capacity)", good: true },
            { text: "What new tech services could add revenue fast? (time to revenue, risk, cost)", good: true },
            { text: "Should DoWork buy its buildings instead of leasing?", good: false, why: "A balance sheet question, not growth." },
            { text: "When will Covid end?", good: false, why: "Out of the client's control." },
            { text: "Should DoWork expand to Europe?", good: false, why: "The target is US growth." },
        ],
        facts: [
            "Rival AllWork earns $2.5B (40% startups, 40% big companies, 20% SMEs). Rival BeeWork earns $0.5B (80% startups).",
            "DoWork could win 30% of AllWork's startups, 25% of its big companies and 10% of its SMEs, plus 20% of BeeWork's startups and SMEs and 10% of its big companies.",
            "That adds about $700M at 15% to 30% margins, which raises the overall margin to about 18%, but leaves the goal $300M short.",
            "Of four tech ideas, only voice-enabled tech ($350M, 3 years to revenue) is big and fast enough to close the gap.",
        ],
        exhibit: {
            title: "Profit margin by customer segment (after growing)",
            kind: "bar",
            categories: ["SMEs", "Big companies", "Startups"],
            series: [{ name: "Profit margin", values: [15, 30, 20] }],
            unit: { suffix: "%" },
            note: "Today DoWork's revenue is 20% SMEs, 8% big companies and 72% startups.",
            q: "What stands out?",
            options: [
                "Big companies earn the best margin (30%) but are only 8% of our revenue. That's the profit opportunity.",
                "Startups are 72% of revenue, so focus there.",
                "SMEs match our 15% margin, so they're the safest bet.",
            ],
            answer: 0,
            explain: "Compare where the money is made with where we sell. A high-margin segment we barely serve is the growth story.",
        },
        math: {
            q: "How much revenue can DoWork win from startups? (30% of AllWork's $1B of startups + 20% of BeeWork's $0.4B)",
            options: ["$80M", "$300M", "$380M", "$500M"],
            answer: 2,
            explain: "AllWork startups = 40% × $2.5B = $1B; 30% of that = $300M. BeeWork startups = 80% × $0.5B = $0.4B; 20% = $80M. Total $380M, the biggest of the three segments.",
        },
        close: {
            options: [
                "Win share from rivals (about $700M, with margins rising to about 18%), led by startups and big companies, then launch voice-enabled tech, the only idea big and fast enough to close the last $300M in three years. Watch real estate costs and another office slowdown.",
                "Cut prices 20% to steal customers faster.",
                "Launch all four tech ideas at once to be safe.",
            ],
            answer: 0,
            explain: "Organic share gets you most of the way. The company can only run one high-risk project at a time, so pick the one that fits the deadline.",
        },
    },
    {
        id: "sticky_surfactants",
        title: "Sticky Surfactants",
        book: "Darden 2022-23",
        page: 61,
        type: "Profitability",
        industries: ["manufacturing"],
        prompt:
            "CavalierChem, a global chemicals maker, picked up a surfactant plant (surfactants go into things like laundry detergent) as part of a bigger acquisition. It knows little about the product, and the plant isn't profitable. The client wants the highest return from it over the next five years. What should it do?",
        buckets: [
            { text: "Can we raise profit? (price, contracts, volume, costs vs the competitor)", good: true },
            { text: "Could we repurpose the plant for other products? (capex, timing, returns)", good: true },
            { text: "What would a buyer pay if we sold it? (price, effect on customers and competition)", good: true },
            { text: "Was the acquisition price too high?", good: false, why: "That money is spent (a sunk cost). Decide from here forward." },
            { text: "How do we grow the commodity plastics business?", good: false, why: "That's the core business. The question is this plant." },
            { text: "What are surfactants made of?", good: false, why: "Nice to know, won't decide anything." },
        ],
        facts: [
            "CavalierChem and its one big rival have identical costs per pound, but the rival makes four times the profit.",
            "CavalierChem sells 1.4M tons a year (2,000 lb a ton), 75% on contract. Its contracts average 5.67¢/lb vs the rival's 7.67¢. Spot price is 5¢ for both.",
            "Repurposing: $50M of capex, then $75M a year of profit starting in year three.",
            "Selling: the best bid is $200M.",
        ],
        exhibit: {
            title: "Cost and profit per pound (cents)",
            kind: "bar",
            categories: ["CavalierChem", "Competitor"],
            series: [
                { name: "Variable cost", values: [2.7, 2.7] },
                { name: "Fixed cost", values: [2.3, 2.3] },
                { name: "Profit", values: [0.5, 2] },
            ],
            unit: { suffix: "¢" },
            q: "What explains the profit gap?",
            options: [
                "Costs are identical, so the rival must be charging more per pound. It's a price problem.",
                "Our fixed costs are too high.",
                "The rival must be much bigger.",
            ],
            answer: 0,
            explain: "Same costs, four times the profit per pound: the difference has to be price. Go look at contract prices.",
        },
        math: {
            q: "How much more profit a year if CavalierChem raises its contract price to match the rival's 7.67¢/lb?",
            options: ["$14M", "$28M", "$42M", "$56M"],
            answer: 2,
            explain: "1.4M tons × 2,000 lb × 75% = 2.1B lb on contract. 2.1B × 2¢ = $42M a year, or $210M over five years. That beats repurposing ($175M) and selling ($200M).",
        },
        close: {
            options: [
                "Renegotiate contracts up to the rival's price: costs match, so pricing is the gap. That's +$42M a year, about $210M over five years, ahead of selling ($200M) or repurposing ($175M). Risk: some customers can't pay more, so get bids for a sale as a backup.",
                "Sell the plant for $200M. We don't know this business.",
                "Cut costs to reach the rival's profit.",
            ],
            answer: 0,
            explain: "Costs are already identical to the rival's, so cost cutting won't close a 4× profit gap. Price is the lever. The three options are close, so a backup plan matters.",
        },
    },
    {
        id: "distero",
        title: "Distero Dilemma",
        book: "Darden 2022-23",
        page: 70,
        type: "Market Entry",
        industries: ["retail"],
        prompt:
            "Distero, a large US grocery distributor, saw its customers (grocery stores) take off with home delivery during Covid. Should Distero sell groceries straight to consumers through its own e-commerce delivery?",
        buckets: [
            { text: "How big is the direct-to-consumer grocery market, and how much could we win?", good: true },
            { text: "What would it earn and cost? (basket size, delivery, warehouses, setup)", good: true },
            { text: "How will grocers and suppliers react, and do we have the capabilities? (last-mile delivery)", good: true },
            { text: "Should Distero expand internationally?", good: false, why: "Not the question. It's about consumers in the US." },
            { text: "How do we lower our trucking costs?", good: false, why: "A cost question for the current business." },
            { text: "Which grocery brands sell best?", good: false, why: "Too detailed for a go/no-go decision." },
        ],
        facts: [
            "Assume about 75M US households, each spending about $500 a month on groceries.",
            "About a third might buy groceries online, and Distero could win about 10% of those.",
            "Distero already runs an e-commerce site for grocers. Suppliers don't mind the idea, but grocers (its current customers) hate it.",
            "Last-mile delivery to homes is a capability Distero doesn't have at all.",
        ],
        exhibit: {
            title: "How each group feels about selling direct to consumers (1 to 5)",
            kind: "table",
            categories: ["Importance to us now", "Importance after", "Happy with the idea"],
            series: [
                { name: "Suppliers", values: [5, 5, 4] },
                { name: "Grocers (our customers)", values: [5, 4, 1] },
                { name: "Consumers", values: [2, 4, 4] },
                { name: "Our warehouses", values: [4, 4, 2] },
                { name: "Our trucking", values: [5, 5, 5] },
                { name: "Last-mile delivery", values: [1, 4, 4] },
            ],
            q: "What's the biggest red flag?",
            options: [
                "Grocers, our biggest customers today, hate the idea, and last-mile delivery goes from unimportant to critical with no capability behind it.",
                "Suppliers are unhappy.",
                "Consumers don't care about the idea.",
            ],
            answer: 0,
            explain: "Look for what changes most: who loses (grocers) and what we suddenly need (last-mile delivery).",
        },
        math: {
            q: "Estimate Distero's yearly revenue opportunity. (75M households × $500 a month, one-third online, 10% share)",
            options: ["$1.5B", "$15B", "$45B", "$150B"],
            answer: 1,
            explain: "75M × $6,000 a year = $450B. One-third online = $150B. 10% = $15B, a big prize even if grocers push back.",
        },
        close: {
            options: [
                "Enter, carefully. It's a large opportunity (about $15B) and consumers want it, but grocers will be upset and Distero can't deliver to homes yet. Next: decide whether to build, buy or partner for last-mile delivery, and plan how to keep key grocers.",
                "Don't enter. Upsetting our grocery customers is never worth it.",
                "Enter nationwide next month while demand is hot.",
            ],
            answer: 0,
            explain: "Give the answer, then the risks that come with it. Last-mile delivery is the gap, and build, buy or partner is how you close it.",
        },
    },
    {
        id: "nfl_in_mexico",
        title: "NFL in Mexico",
        book: "Darden 2022-23",
        page: 79,
        type: "Investment and Opportunity",
        industries: ["media"],
        prompt:
            "A wealthy former telecom founder is weighing an investment. America's pro football league plans its first international team, in Mexico City, and is looking for owners. The client wants a positive NPV from owning and running the team. Should he bid?",
        buckets: [
            { text: "What does it cost up front? (team price, expansion fee, stadium)", good: true },
            { text: "What will the team earn and spend each year? (TV deal, tickets, ads, merchandise vs salaries)", good: true },
            { text: "What's special about Mexico and the owner? (fan demand, soccer as a rival, permits, telecom synergies)", good: true },
            { text: "Which players should the team draft first?", good: false, why: "Way too early. Decide whether to own the team at all." },
            { text: "How popular is the league in the US?", good: false, why: "The question is a Mexico City team." },
            { text: "Should he buy a soccer team instead?", good: false, why: "A fair alternative to mention at the end, not the analysis." },
        ],
        facts: [
            "Upfront: $2.25B for the team, a $250M expansion fee and $500M to set up the stadium and offices, $3.0B in all.",
            "Each year the team plays 8 home games. Per home game: $10M of tickets, $7M of ads, $8M of merchandise and $5M of concessions. Plus $290M a year from the league TV deal.",
            "Costs are $250M a year (mostly player salaries).",
            "Assume he keeps the team forever. Use a 14% hurdle rate and 4% growth.",
        ],
        exhibit: {
            title: "Ticket sales per home game",
            kind: "table",
            categories: ["Seats", "Price", "Expected sold"],
            series: [
                { name: "Lower bowl", values: ["20,000", "$200", "90%"] },
                { name: "Mezzanine", values: ["35,000", "$100", "80%"] },
                { name: "Upper deck", values: ["80,000", "$50", "75%"] },
                { name: "Luxury boxes", values: ["1,200", "$500", "100%"] },
            ],
            q: "Which section brings in the most ticket money per game?",
            options: ["Lower bowl ($3.6M)", "Upper deck ($3.0M)", "Mezzanine ($2.8M)", "Luxury boxes ($0.6M)"],
            answer: 0,
            explain: "Seats × price × share sold. Lower bowl: 20,000 × $200 × 90% = $3.6M. All four together make $10M a game.",
        },
        math: {
            q: "Yearly revenue is $530M and costs are $250M. Valued forever at 14% with 4% growth, minus the $3.0B upfront, what's the NPV?",
            options: ["−$1.0B", "−$0.2B", "+$0.2B", "+$2.8B"],
            answer: 1,
            explain: "Profit = $530M − $250M = $280M. Value = $280M / (14% − 4%) = $2.8B. NPV = $2.8B − $3.0B = −$0.2B.",
        },
        close: {
            options: [
                "Don't bid at these numbers: the NPV is about −$0.2B. It's close, though, so if he loves the idea, the gap could close by using the stadium on non-game days or earning more per game. Many estimates are uncertain for a first-ever market.",
                "Bid. Pro football teams always go up in value.",
                "Bid, but only if he can also buy a soccer team.",
            ],
            answer: 0,
            explain: "Lead with the number, then say how close it is. The stadium sits empty 357 days a year, which is the best lever if he still wants in.",
        },
    },
    {
        id: "wahoo_wind",
        title: "Wahoo Wind",
        book: "Darden 2022-23",
        page: 100,
        type: "Market Entry",
        industries: ["energy", "utilities"],
        prompt:
            "Wahoo Wind builds onshore wind farms in Texas, Iowa and Oklahoma, bidding on construction jobs like raising towers and laying cables. It's thinking about entering the growing East Coast offshore wind market. Its goal is the most profit over five years. Should it, and how?",
        buckets: [
            { text: "How many offshore projects are coming, and how many could we win?", good: true },
            { text: "What would each job earn vs what it costs? (contract values, ships, operating cost)", good: true },
            { text: "Do we have the capabilities? (specialized ships, crews, competition, regulation)", good: true },
            { text: "Should Wahoo Wind start making turbines?", good: false, why: "A different business. The question is offshore construction." },
            { text: "How windy is the East Coast?", good: false, why: "The projects are already planned. Wind speed is someone else's problem." },
            { text: "How do we cut costs on our onshore jobs?", good: false, why: "Not the question being asked." },
        ],
        facts: [
            "Offshore work needs special ships, and the client will buy only one. Each type finishes at a different time and does different jobs.",
            "Over five years: a survey ship could do 20 jobs at $125K each, an installation ship 11 at $1.0M, a cable-laying ship 10 at $1.2M, a foundation ship 8 at $1.5M, a transport ship 8 at $500K.",
            "Build costs: survey $2M, installation $8M, cable-laying $8M, foundation $10M, transport $3M. Operating costs run $100K to $500K a year.",
            "The cable-laying ship runs for 3 of the 5 years, at $500K a year.",
        ],
        exhibit: {
            title: "Offshore wind projects planned",
            kind: "bar",
            categories: ["2023", "2024", "2025", "2026", "2027"],
            series: [{ name: "Projects", values: [2, 6, 4, 6, 2] }],
            note: "Ships come ready in different years: survey 2023, installation and transport 2024, cable-laying and foundation 2025. Jobs take 1 to 6 months.",
            q: "What limits how many jobs a ship can do?",
            options: [
                "When the ship is ready, how long each job takes, and how many projects exist that year.",
                "Only how many projects there are.",
                "Only how fast the ship can sail.",
            ],
            answer: 0,
            explain: "Capacity is the tightest of several limits. A ship finished in 2025 misses the busy 2024 year.",
        },
        math: {
            q: "What's the five-year profit from a cable-laying ship? (10 jobs × $1.2M; $8M to build; $500K a year for 3 years)",
            options: ["$0.5M", "$1.0M", "$2.5M", "$4.0M"],
            answer: 2,
            explain: "Revenue = 10 × $1.2M = $12M. Costs = $8M + 3 × $0.5M = $9.5M. Profit = $2.5M, the best of the five ships (installation is next at $1.0M).",
        },
        close: {
            options: [
                "Enter with one cable-laying ship: about $2.5M of profit over five years, the best of the five. An installation ship ($1.0M) is the next buy. Risks: competitors winning bids or delays cutting the job count. Compare against investing in onshore before committing.",
                "Buy the foundation ship. It has the biggest contracts ($1.5M).",
                "Buy the survey ship. It does the most jobs (20).",
            ],
            answer: 0,
            explain: "The biggest contract or most jobs doesn't mean the most profit. Net each ship's revenue against its build and running costs.",
        },
    },
    {
        id: "electric_walk",
        title: "Electric Walk",
        book: "Darden 2022-23",
        page: 110,
        type: "Investment and Opportunity",
        industries: ["utilities", "nonprofit", "energy"],
        prompt:
            "The New York Power Authority wants to be the world's top smart city and is short on money after Covid. It's considering kinetic pavement from Electric Walk, tiles that make electricity from footsteps, in one busy zone. Tiles cost $3,000 per square foot. Is the contract worth it?",
        buckets: [
            { text: "What does the zone's power cost us today, and what would the tiles cost?", good: true },
            { text: "Can footsteps really make enough power? (people a day, steps each, power per step)", good: true },
            { text: "What are the risks and other benefits? (weather, safety, tourism, smart-city ranking)", good: true },
            { text: "How do other cities rank on smart-city lists?", good: false, why: "Context, but it doesn't decide whether this contract pays." },
            { text: "Should NYPA build its own power plant?", good: false, why: "A different decision." },
            { text: "What's Electric Walk's company valuation?", good: false, why: "We're buying tiles, not the company." },
        ],
        facts: [
            "The zone uses 800 MWh a day, and power costs $0.20 per kWh. Assume 350 days a year.",
            "Covering the zone takes 24,000 square feet of tiles at $3,000 each. Tiles last three years.",
            "Each footstep makes about 5 Wh, and about 400,000 people walk through the zone daily.",
        ],
        exhibit: {
            title: "Where the city's power goes",
            kind: "bar",
            categories: ["Zone A", "Zone B", "Zone C", "Zone D"],
            series: [{ name: "Share of daily power", values: [21, 54, 10, 15] }],
            unit: { suffix: "%" },
            note: "The pilot covers Zone C: 800 MWh a day, 24,000 sq ft, about 400,000 walkers.",
            q: "Why is Zone C a sensible place for a pilot?",
            options: [
                "It's the smallest load (10%), so the test is cheap and low risk before scaling to bigger zones.",
                "It uses the most power, so it saves the most.",
                "It doesn't matter which zone you pilot in.",
            ],
            answer: 0,
            explain: "Pilot where a failure is cheap. If it works in Zone C, Zone B (54%) is the big prize.",
        },
        math: {
            q: "The zone's power costs $56M a year ($160K a day × 350 days). Tiles cost $72M and last three years. If the tiles cover all of it, how much is saved over the three years?",
            options: ["$16M", "$56M", "$96M", "$168M"],
            answer: 2,
            explain: "3 × $56M = $168M of power avoided, minus $72M of tiles = $96M saved. It's feasible too: 800M Wh / 5 Wh = 160M steps, about 400 per person a day.",
        },
        close: {
            options: [
                "Sign it, starting with a pilot on one busy street. Over three years it saves about $96M, and about 400 steps a person a day is realistic. It won't save money in year one, though, so be upfront about that. Risks: rain, snow or lockdowns cutting foot traffic, and safety.",
                "Reject it. $72M upfront is too much for a budget-squeezed agency.",
                "Sign it for every zone in the city right away.",
            ],
            answer: 0,
            explain: "Check both money and physics: does it save, and can footsteps actually make that much power? Then pilot before scaling.",
        },
    },
    {
        id: "sourcing_the_sauce",
        title: "Sourcing the Sauce",
        book: "Darden 2022-23",
        page: 119,
        type: "Operations and Cost",
        industries: ["restaurant"],
        prompt:
            "Hot Indian, a $3B fast-food chain, makes all its chutney in one company plant in Minneapolis. Each restaurant brings in $1.5M at a 20% operating margin. With 500 more restaurants planned over three years, the plant runs out of room within two years. Where should Hot Indian source its sauce?",
        buckets: [
            { text: "What does each option cost per year? (build or expand, cost per unit, volume)", good: true },
            { text: "Can each option be ready in time, with enough capacity? (timeline vs the two-year limit)", good: true },
            { text: "What fits the CEO's vision? (food quality, Minneapolis jobs, room to grow)", good: true },
            { text: "Should Hot Indian add new sauces to the menu?", good: false, why: "A menu question. This is about supply." },
            { text: "How do we raise prices to pay for the sauce?", good: false, why: "Find the cheapest good source first." },
            { text: "How many restaurants does each competitor have?", good: false, why: "Doesn't affect where our sauce comes from." },
        ],
        facts: [
            "Hot Indian has 2,000 restaurants ($3B / $1.5M) and will have 2,500. Each uses about 1,000 units of sauce a year.",
            "Make it in each restaurant: $2K setup each, $10 a unit, ready in 6 months, low quality control.",
            "Expand the current plant: $1.5M, $4 a unit, 1 year, high quality, room for 500 more restaurants.",
            "Build a new Minneapolis plant: $5M, $2 a unit, 3 years, high quality, room for 1,000 more. Or use a third-party supplier: $5 a unit, 3 months, medium quality, room for 750.",
        ],
        math: {
            q: "For 2,500 restaurants, what's the yearly sauce cost from a new Minneapolis plant at $2 a unit?",
            options: ["$2.5M", "$5M", "$10M", "$25M"],
            answer: 1,
            explain: "2,500 × 1,000 units × $2 = $5M a year. Add the $5M build: $10M total, vs about $11.5M to expand, $12.5M for a supplier and $30M to make it in-store.",
        },
        close: {
            options: [
                "Build the new Minneapolis plant: cheapest over time ($2 a unit), high quality, keeps jobs at home, and has room to grow. It takes three years, so use a third-party supplier to cover the gap. Risk: if growth continues, another plant may be needed later.",
                "Make the sauce in each restaurant. It's ready fastest and grows with every opening.",
                "Expand the current plant. It's the cheapest to build.",
            ],
            answer: 0,
            explain: "Compare total cost, timing and quality together. Cheapest to build isn't cheapest to run, and the fastest option hurts quality.",
        },
    },
    {
        id: "seven_flags",
        title: "Seven Flags",
        book: "Darden 2022-23",
        page: 127,
        type: "Pricing",
        industries: ["media"],
        prompt:
            "A mid-size amusement park chain runs a park in Richmond, Virginia, with thrill rides and an animal area under one $20 ticket. Management is considering a separate, cheaper ticket for just the animal area. It wants any project to pay back in under 10 years. Good idea?",
        buckets: [
            { text: "What price brings in the most extra revenue, after cannibalization of full tickets?", good: true },
            { text: "What does it cost? (new entrance, a wall, parking, staff)", good: true },
            { text: "Does it pay back within 10 years, and what other revenue comes with it? (food, merchandise, parking)", good: true },
            { text: "Should the park add a new roller coaster?", good: false, why: "A different investment." },
            { text: "How much do the animals cost to feed?", good: false, why: "That cost exists either way. Only count what changes." },
            { text: "What do Six Flags parks charge nationally?", good: false, why: "A hint for pricing, but the demand data here decides it." },
        ],
        facts: [
            "Daily animal-only demand: 1,300 visitors at $10, 1,100 at $12, 700 at $14, 500 at $16.",
            "Half of those buyers would otherwise have bought a full $20 ticket (50% cannibalization). The park is open 350 days.",
            "At $16, the new ticket adds about $3,000 a day: $1.05M a year.",
            "The entrance, wall and parking cost $2M. The profit margin is 20%.",
        ],
        exhibit: {
            title: "Daily demand for an animal-only ticket",
            kind: "bar",
            categories: ["$10", "$12", "$14", "$16"],
            series: [{ name: "Visitors a day", values: [1300, 1100, 700, 500] }],
            note: "Half of these buyers would otherwise have bought the full $20 ticket.",
            q: "Why isn't $10 the best price?",
            options: [
                "Half the buyers would have paid $20. At $10, what we lose on them cancels out the new sales.",
                "$10 is too cheap to be believable.",
                "The park can't handle 1,300 extra visitors a day.",
            ],
            answer: 0,
            explain: "At $10: 650 new × $10 = $6,500, but 650 switchers each pay $10 less: −$6,500. Net zero. At $16 the net is +$3,000 a day.",
        },
        math: {
            q: "At $16, extra ticket revenue is $1.05M a year at a 20% margin. How long does the $2M build take to pay back?",
            options: ["About 2 years", "About 5 years", "About 9.5 years", "About 19 years"],
            answer: 2,
            explain: "Profit = $1.05M × 20% = $210K a year. $2M / $210K ≈ 9.5 years, just under the 10-year bar.",
        },
        close: {
            options: [
                "Launch the animal-only ticket at $16. It adds about $1.05M of revenue a year and pays back in about 9.5 years, just under the 10-year goal. It's very sensitive to cannibalization, so test it, and count food and merchandise from new visitors, which shorten the payback.",
                "Price it at $10. It brings in the most visitors.",
                "Don't launch. It cannibalizes full-price tickets.",
            ],
            answer: 0,
            explain: "The most visitors isn't the most money: at $10, cannibalization wipes out every dollar. Some cannibalization is fine if the net is positive.",
        },
    },
    {
        id: "maxicure",
        title: "Maxicure",
        book: "Darden 2022-23",
        page: 147,
        type: "Investment and Opportunity",
        industries: ["pharma", "manufacturing"],
        prompt:
            "Maxicure makes an over-the-counter cough and cold medicine, sold across the US. Its only plant, in Kentucky, is aging, and rising maintenance costs are squeezing margins. It wants lower production costs without hurting quality. What should it do?",
        buckets: [
            { text: "What are the options? (refurbish, rebuild here, rebuild elsewhere, outsource)", good: true },
            { text: "What does each cost? (upfront investment and cost per bottle, at our volume)", good: true },
            { text: "What else matters? (quality and brand, control, closeness to distribution, tax breaks)", good: true },
            { text: "Should Maxicure launch an allergy medicine?", good: false, why: "A growth idea. The problem is production cost." },
            { text: "How do we raise the price per bottle?", good: false, why: "There are 2-3 big rivals. Fix costs first." },
            { text: "What's the cold and flu season forecast?", good: false, why: "Doesn't decide how to make the medicine." },
        ],
        facts: [
            "It's down to two options: build a new plant next to the old one, or outsource to a competitor.",
            "Bottles sell for $4.50.",
            "Build: $50M upfront, then $2.00 per bottle.",
            "Outsource: $2.25 per bottle for the first 20M bottles, then $2.50 per bottle after that.",
        ],
        math: {
            q: "How many bottles must Maxicure sell for building its own plant to beat outsourcing?",
            options: ["20M", "50M", "110M", "200M"],
            answer: 2,
            explain: "Build: $2.50 margin × x − $50M. Outsource: $2.25 × 20M + $2.00 × (x − 20M). Set them equal: 2.5x − 50M = 2x + 5M, so 0.5x = 55M and x = 110M bottles.",
        },
        close: {
            options: [
                "Build its own plant if it expects to sell well over 110M bottles over the plant's life: past that point owning wins, and it keeps control of quality. Building in Indiana, near a major distribution center, and asking for tax breaks makes it even better. If volume is unsure, outsourcing is the safer bet.",
                "Outsource. There's no $50M upfront cost.",
                "Refurbish the old plant. It's the cheapest option today.",
            ],
            answer: 0,
            explain: "Break-even volume turns this into one clear question: will we sell more than 110M bottles? Then layer on quality and control.",
        },
    },
    {
        id: "canyon_capital",
        title: "Canyon Capital Partners",
        book: "Darden 2022-23",
        page: 168,
        type: "Profitability",
        industries: ["pe", "finserv"],
        prompt:
            "Canyon Capital Partners, a long-established hedge fund in Hartford, invests $2.1B in US stocks. It earns management fees on assets plus a share of gains (carried interest). Profit has fallen two years in a row. The founder wants to know why and how to fix it.",
        buckets: [
            { text: "Management fees: how much money we manage and the fee rate", good: true },
            { text: "Carried interest: how well investments performed vs the hurdle rate", good: true },
            { text: "Costs: headcount and pay by role", good: true },
            { text: "Should the fund start investing in crypto?", good: false, why: "A strategy idea. First find out why profit fell." },
            { text: "What will the stock market do next year?", good: false, why: "Out of our control, and it doesn't explain the past." },
            { text: "Should the fund move to New York?", good: false, why: "Rent is a long-term lease with tiny changes. Not the issue." },
        ],
        facts: [
            "Money managed grew from $1.6B to $1.9B, but competition cut the fee from 2.0% to 1.5%.",
            "The fund keeps 20% of gains above a 15% hurdle. Returns were 20%, then 5%, then 0%.",
            "Revenue fell from $47M to $27M and then $28.5M.",
            "Associates ($250K each) went from 7 to 16 while analysts ($100K) fell from 13 to 9. Salaries rose from $10.2M to $12.7M.",
        ],
        exhibit: {
            title: "Canyon Capital: three years",
            kind: "table",
            categories: ["Year 1", "Year 2", "Year 3"],
            series: [
                { name: "Average money managed", values: ["$1.6B", "$1.8B", "$1.9B"] },
                { name: "Management fee", values: ["2.0%", "1.5%", "1.5%"] },
                { name: "Investment return", values: ["20%", "5%", "0%"] },
                { name: "Total revenue", values: ["$47M", "$27M", "$28.5M"] },
            ],
            note: "The fund keeps 20% of gains above a 15% return.",
            q: "Why did revenue fall even though the fund grew?",
            options: [
                "The fee was cut to 1.5%, and returns fell below 15%, so the share of gains (carried interest) disappeared.",
                "Investors pulled money out.",
                "Costs went up.",
            ],
            answer: 0,
            explain: "Money managed rose, so look at the rate and the performance. Costs matter too, but they don't explain falling revenue.",
        },
        math: {
            q: "In the good year the fund started with $1.5B and returned 20%. It keeps 20% of gains above a 15% hurdle. What carried interest did it earn?",
            options: ["$15M", "$45M", "$60M", "$75M"],
            answer: 0,
            explain: "Gain = $1.5B × 20% = $300M. Hurdle = $1.5B × 15% = $225M. Excess = $75M. 20% of $75M = $15M. With returns at 5% and 0%, carried interest dropped to zero.",
        },
        close: {
            options: [
                "Profit fell because fees were cut to 1.5% and returns missed the hurdle, so carried interest vanished, while costs rose as expensive associates replaced analysts. Fix it by raising money under management, sharpening investment performance, and rebalancing the team toward analysts. Watch morale and investor reaction.",
                "Raise the management fee back to 2%. That fixes everything.",
                "Fire half the staff to cut costs.",
            ],
            answer: 0,
            explain: "Both sides moved: revenue fell (fee cut, no carried interest) and costs rose (team mix). Name both before fixing either.",
        },
    },
    {
        id: "hudisney",
        title: "Catch Me Or I Go; HuDisney",
        book: "Darden 2024-25",
        page: 25,
        type: "M&A and Private Equity",
        industries: ["media"],
        prompt:
            "A global entertainment giant owns two streaming services: a family service and a broader TV-and-movie service. Viewers increasingly want everything in one app, and competition is fierce. It's considering merging the two services into one platform to grow streaming revenue. Is it a good idea, and how should it be done?",
        buckets: [
            { text: "How would it change our position in the streaming market? (share vs rivals, what viewers want)", good: true },
            { text: "Does it make more money? (bundle price, who switches, revenue per user, cost savings)", good: true },
            { text: "Can we pull it off? (tech integration, teams, brand fit between family and adult content)", good: true },
            { text: "Should we buy a gaming company?", good: false, why: "A different deal." },
            { text: "How much do movie theaters earn?", good: false, why: "This is about streaming." },
            { text: "Which shows should we cancel?", good: false, why: "Too detailed before deciding on the merge." },
        ],
        facts: [
            "The two services together hold about 40% of streaming revenue, level with the market leader.",
            "Family service: 100M subscribers at $7 a month. Broader service: 35M at $11. 15M subscribe to both.",
            "A bundle with both would cost $15 a month. In year one, 20% of family-only and 25% of broader-only subscribers would switch to it, as would everyone who has both.",
            "Today the two bring in about $13.0B a year. With the bundle, about $14.35B.",
        ],
        exhibit: {
            title: "Streaming market share",
            kind: "bar",
            categories: ["Market leader", "Our family service", "Online retailer's service", "Our broader service", "Others"],
            series: [{ name: "Share", values: [40, 30, 15, 10, 5] }],
            unit: { suffix: "%" },
            q: "What would merging our two services do?",
            options: [
                "Together they'd hold 40%, level with the leader, and the few small rivals left make a counter-move by acquisition unlikely.",
                "Nothing: share is about content, not how many apps you have.",
                "It would make us the clear number one with 70%.",
            ],
            answer: 0,
            explain: "Add our two slices: 30% + 10% = 40%. Notice the long tail is tiny, so rivals have few acquisitions left to catch up.",
        },
        math: {
            q: "How many bundle subscribers in year one? (15M already have both; 20% of the 85M family-only; 25% of the 20M broader-only)",
            options: ["22M", "32M", "37M", "52M"],
            answer: 2,
            explain: "Family-only: 85M × 20% = 17M. Broader-only: 20M × 25% = 5M. Plus the 15M who have both = 37M. At $15 × 12, that's about $6.7B from the bundle, and about $1.3B more in total.",
        },
        close: {
            options: [
                "Merge them and launch the $15 bundle: it adds about $1.3B a year and puts us level with the market leader. Risks: subscribers who dislike the change, and the family brand clashing with adult content. Test the bundle in a few markets and roll it out in phases.",
                "Don't merge. Bundles always lower prices and lose money.",
                "Merge and raise the bundle to $18, since customers want one app.",
            ],
            answer: 0,
            explain: "Show the revenue math, then the brand risk. Testing in a few markets before going global is the safe next step.",
        },
    },
    {
        id: "pharmaco",
        title: "PharmaCo",
        book: "Darden 2024-25",
        page: 127,
        type: "M&A and Private Equity",
        industries: ["pharma"],
        prompt:
            "PharmaCo, a $10B Swiss drug company built on traditional pills, wants into biologicals, a fast-growing class of drugs that needs very different R&D. Rivals are years ahead, so it's looking at buying BioLead, an Austin biologicals startup valued at about $1B. Should it buy?",
        buckets: [
            { text: "What is BioLead's drug pipeline worth? (sales, chance of approval, costs by phase)", good: true },
            { text: "What capabilities do we gain? (scientists, patents, labs, partnerships)", good: true },
            { text: "Is the price right, and can we integrate it? (culture, distance, keeping talent)", good: true },
            { text: "How do we cut costs in our pill business?", good: false, why: "Not the question. This is about entering biologicals." },
            { text: "What will aspirin sales be next year?", good: false, why: "The core business isn't the issue." },
            { text: "Should PharmaCo move its headquarters to Austin?", good: false, why: "Way premature." },
        ],
        facts: [
            "BioLead's one promising drug, SM1, could bring $10B of lifetime sales if it reaches market.",
            "Chance of passing each stage: Phase I 70%, Phase II 40%, Phase III 50%, approval 90%.",
            "R&D costs: $160M, $125M, $75M and $5M by stage, paid only if the drug gets that far. Making and selling it costs 20% of sales.",
            "Weighing each cost by its odds, SM1 is worth about $739M.",
        ],
        exhibit: {
            title: "Chance a drug passes each stage",
            kind: "bar",
            categories: ["Phase I", "Phase II", "Phase III", "Approval"],
            series: [{ name: "Pass rate", values: [70, 40, 50, 90] }],
            unit: { suffix: "%" },
            q: "Which stage is the biggest hurdle?",
            options: ["Phase II (40%)", "Phase III (50%)", "Phase I (70%)", "Approval (90%)"],
            answer: 0,
            explain: "Phase II drops 60% of drugs. Multiply all four and only about 12.6% of candidates reach market.",
        },
        math: {
            q: "What are SM1's expected sales, adjusting for its chance of making it? ($10B × 70% × 40% × 50% × 90%)",
            options: ["$630M", "$1.26B", "$2.8B", "$6.3B"],
            answer: 1,
            explain: "70% × 40% × 50% × 90% = 12.6%. $10B × 12.6% = $1.26B. Less production ($252M) and odds-weighted R&D (about $269M) ≈ $739M, well short of the $1B price.",
        },
        close: {
            options: [
                "Buy only if BioLead's people and platform are worth about $260M on top of SM1's value of about $739M. The drug alone doesn't justify $1B. Push the price down, or lock in key scientists before signing. Integration risks: culture clash, distance and talent leaving after the sale.",
                "Buy at $1B. Biologicals are the future, and the drug could make $10B.",
                "Walk away. Most drugs fail, so it's too risky.",
            ],
            answer: 0,
            explain: "$10B of potential sales is not $10B of value: weigh it by the odds of approval. The gap to the price must be explained by capabilities, or negotiated away.",
        },
    },
    {
        id: "pineapple_express",
        title: "Pineapple Express",
        book: "Darden 2024-25",
        page: 134,
        type: "Pricing",
        industries: ["tech"],
        prompt:
            "Moore Semiconductors, a US startup, built the ID-5, a phone chip much faster and more efficient than rivals'. A giant phone maker, Pine-apple, wants it for a flagship phone launching in a year. Negotiations start next week, and there's no existing relationship. What price should Moore ask?",
        buckets: [
            { text: "What does a chip cost us to make? (cost-based floor)", good: true },
            { text: "What is it worth to the buyer? (phone price, demand, their margin: value-based ceiling)", good: true },
            { text: "What else is in the deal? (volume, exclusivity, length, co-branding, rivals' chips)", good: true },
            { text: "Should Moore build its own phone?", good: false, why: "A different strategy. The question is pricing this deal." },
            { text: "How do silicon wafers get made?", good: false, why: "Only the cost matters, not the chemistry." },
            { text: "What's Pine-apple's stock price?", good: false, why: "Doesn't set what they'd pay for a chip." },
        ],
        facts: [
            "A $1,500 silicon wafer plus $900 of fabrication makes 60 chips, but only 80% work.",
            "Demand for the phone: 3.2M at $800, 2M at $900, 1.6M at $1,000, 1M at $1,100. Everything except the chip costs $600 per phone.",
            "Pine-apple will likely price at $1,000 and wants about a 20% margin, which leaves up to about $200 for the chip.",
        ],
        exhibit: {
            title: "Phone demand by price",
            kind: "bar",
            categories: ["$800", "$900", "$1,000", "$1,100"],
            series: [{ name: "Phones sold", values: [3.2, 2, 1.6, 1] }],
            unit: { suffix: "M" },
            note: "Everything in the phone except our chip costs $600.",
            q: "Before paying for our chip, at which prices does the phone maker earn the most?",
            options: [
                "$800 and $1,000 tie at about $640M.",
                "$1,100, since each phone earns the most.",
                "$800 only, since it sells the most phones.",
            ],
            answer: 0,
            explain: "(Price − $600) × units: $800 → $640M, $900 → $600M, $1,000 → $640M, $1,100 → $500M. At $1,000 there's more room per phone for our chip.",
        },
        math: {
            q: "What does one working chip cost to make? ($1,500 wafer + $900 fabrication; 60 chips per wafer at 80% yield)",
            options: ["$25", "$40", "$50", "$62.50"],
            answer: 2,
            explain: "$1,500 + $900 = $2,400 per wafer. 60 × 80% = 48 good chips. $2,400 / 48 = $50. So the price sits between a $50 floor and a roughly $200 ceiling.",
        },
        close: {
            options: [
                "Ask well above cost, around $150 to $200, since the chip is worth up to about $200 to Pine-apple and costs us $50. Trade some price for a multi-year deal, volume commitments and 'powered by ID-5' co-branding. Risk: a rival chip catches up, so lock in the deal while we lead.",
                "Price it at $60, cost plus 20%, to make sure we win the deal.",
                "Ask $500. It's the fastest chip on the market.",
            ],
            answer: 0,
            explain: "Cost sets the floor, value sets the ceiling, and the deal terms decide where you land. A startup also cares about the relationship and the credibility.",
        },
    },
    {
        id: "pedal_pals",
        title: "Pedal Pals",
        book: "Darden 2024-25",
        page: 118,
        type: "Operations and Cost",
        industries: ["tech", "manufacturing"],
        prompt:
            "Pedal Pals sells connected exercise bikes and live classes to millions of members. Its stock has crashed, and an activist investor blames poor cost control and is threatening a buyout. The CEO must reach a 5% profit within two quarters. Where should the cuts come from?",
        buckets: [
            { text: "How big is the gap? (costs needed for a 5% margin vs today)", good: true },
            { text: "Which costs grew fastest? (manufacturing, real estate, G&A, product costs)", good: true },
            { text: "What are the cost levers and their risks? (new manufacturer, offices, layoffs, morale)", good: true },
            { text: "How do we sell more bikes?", good: false, why: "The investor and CEO are focused on costs, and fast." },
            { text: "Should Pedal Pals launch a treadmill?", good: false, why: "New spending, not cost cutting." },
            { text: "What do rival gyms charge?", good: false, why: "Pricing isn't the lever here." },
        ],
        facts: [
            "Revenue is $5.0B and the company lost $125M. Revenue and costs are expected to stay about the same next year.",
            "Manufacturing grew from $477M to $1.19B in two years. Real estate and G&A more than doubled.",
            "A new manufacturer would save $210M a year. Closing 30 of 90 offices saves $500K each.",
            "Each office job cut saves $170K a year in pay and benefits, minus $20K of severance.",
        ],
        exhibit: {
            title: "Pedal Pals revenue vs costs ($M)",
            kind: "bar",
            categories: ["2021", "2022", "2023"],
            series: [
                { name: "Revenue", values: [1826, 4022, 5000] },
                { name: "Total costs", values: [1897, 4212, 5125] },
            ],
            unit: { prefix: "$" },
            q: "What does the trend tell you?",
            options: [
                "Costs grew right alongside revenue, so the company never turned a profit despite almost tripling sales.",
                "Revenue is collapsing.",
                "Costs are under control; it's a revenue problem.",
            ],
            answer: 0,
            explain: "Two lines moving together means growth isn't creating profit. That's why the fix is costs.",
        },
        math: {
            q: "Revenue is $5B and the company loses $125M. How much must costs fall to reach a 5% profit?",
            options: ["$125M", "$250M", "$375M", "$500M"],
            answer: 2,
            explain: "5% of $5B = $250M of profit. Getting from −$125M to +$250M takes $375M of cuts. That's $210M from manufacturing, $15M from offices and $150M from about 1,000 jobs (5% of staff).",
        },
        close: {
            options: [
                "Cut $375M: move to the cheaper manufacturer ($210M), close 30 offices ($15M), and reduce about 1,000 office jobs ($150M), reaching a 5% margin within two quarters. Risks: morale and brand damage from layoffs, and quality control with the new manufacturer. Plan the layoffs fairly and communicate early.",
                "Raise subscription prices to make up the gap.",
                "Lay off 3,000 people to be safe.",
            ],
            answer: 0,
            explain: "Size the gap first, then fill it from the biggest, fastest levers, and say which risks come with cuts this deep.",
        },
    },
    {
        id: "chipco",
        title: "Crunch Time at ChipCo.",
        book: "Darden 2024-25",
        page: 43,
        type: "Operations and Cost",
        industries: ["manufacturing", "restaurant"],
        prompt:
            "Bryant runs ChipCo.'s tortilla chip plant in North Carolina. Sales are strong, but for months the plant has missed its delivery commitments. He wants to know why, and how to fix it without big new costs.",
        buckets: [
            { text: "Where is production getting stuck? (each machine's uptime, the bottleneck)", good: true },
            { text: "Are inputs arriving on time and in good shape? (corn, oil, seasonings, suppliers)", good: true },
            { text: "Is it after production? (inventory, shipping, sales promising too much)", good: true },
            { text: "Should ChipCo launch a new chip flavor?", good: false, why: "Sales aren't the problem. Delivering is." },
            { text: "How do we raise chip prices?", good: false, why: "Doesn't fix late deliveries." },
            { text: "Should ChipCo build a second plant?", good: false, why: "Expensive. Find the cause first." },
        ],
        facts: [
            "Since May, the plant has met at most 70% of its commitments, and the drop lines up with the seasoning machine's uptime falling.",
            "In summer humidity, seasoning turns to paste and clogs the machine.",
            "A scheduled cleaning: 4 workers at $25 an hour for 8 hours of downtime. An emergency cleaning: 4 workers plus a $32-an-hour mechanic for 20 hours. Downtime costs $50 an hour in lost profit.",
            "More scheduled cleanings mean fewer emergencies: 1.5 emergencies a month at 1 cleaning, 1 at 2, 0.75 at 3, 0.5 at 4.",
        ],
        math: {
            q: "What does one emergency cleaning cost? (4 workers × $25 × 20 hours, a mechanic at $32 × 20 hours, plus $50 × 20 hours of downtime)",
            options: ["$2,000", "$2,640", "$3,640", "$4,640"],
            answer: 2,
            explain: "Workers: 4 × $25 × 20 = $2,000. Mechanic: $32 × 20 = $640. Downtime: $50 × 20 = $1,000. Total $3,640, vs $1,200 for a scheduled one. Two scheduled cleanings a month is cheapest ($6,040).",
        },
        close: {
            options: [
                "The seasoning machine is the bottleneck, and summer humidity clogs it. Schedule cleanings twice a month, the lowest cost ($6,040) and least downtime. If predictable delivery matters most, four a month costs only slightly more. Then align the sales team on what the plant can really commit to.",
                "Run all machines overtime to catch up.",
                "Buy a second seasoning machine right away.",
            ],
            answer: 0,
            explain: "Find the bottleneck, find its root cause, then pick the cheapest fix. Remember the real goal is meeting commitments, not just cutting cost.",
        },
    },
    {
        id: "hydrogenous",
        title: "Hydrogenous",
        book: "Darden 2024-25",
        page: 72,
        type: "Unconventional and Wildcard",
        industries: ["nonprofit"],
        prompt:
            "Hydrogenous, an international NGO fighting desertification, must pick its next project. Its president wants the shortest payback and the biggest impact, ideally a flagship that attracts more donors. Which project should it choose?",
        buckets: [
            { text: "What impact does each project have? (people helped, jobs, nature, climate)", good: true },
            { text: "What does each cost and save, and how fast does it pay back?", good: true },
            { text: "Can we deliver it? (local team, funding, corruption, community acceptance)", good: true },
            { text: "How do we raise more donations first?", good: false, why: "Pick the project first. A strong flagship helps fundraising." },
            { text: "What causes desertification worldwide?", good: false, why: "Background, not a way to choose between three projects." },
            { text: "Should Hydrogenous become a for-profit company?", good: false, why: "Not the question." },
        ],
        facts: [
            "A, water supply: 30,000 residents, mostly young people and women. $7.5M over five years, saving up to $5M a year. Pays back in 4 years.",
            "B, nature preserve: 300 local jobs. $2M upfront plus $1.5M a year of upkeep. Tourism rises.",
            "B's tourism: 5,000 visitors today stay 4 days and spend $200 a day. Visitors would rise 20% (1,000 more), and everyone would stay one more day.",
            "C, reforestation against sandstorms: helps several nations. $40K upfront plus $5K a year, saving $25K a year. Pays back in 2 years.",
        ],
        math: {
            q: "How long does Project B take to pay back? (Extra tourism: 5,000 visitors × 1 more day × $200, plus 1,000 new visitors × 5 days × $200. Costs: $2M upfront, $1.5M a year.)",
            options: ["2 years", "4 years", "6 years", "Never"],
            answer: 1,
            explain: "Existing visitors: 5,000 × 1 × $200 = $1M. New visitors: 1,000 × 5 × $200 = $1M. That's $2M a year, minus $1.5M of upkeep = $0.5M. $2M / $0.5M = 4 years.",
        },
        close: {
            options: [
                "Pick Project A, water supply. It pays back in 4 years like B, but helps 30,000 people, mostly young people and women, and builds food security, which makes it the strongest flagship for donors. C pays back fastest but is tiny. Main risk: 20% of A's units fail in the heat, so choose a strong builder.",
                "Pick C. It has the fastest payback, so it's the clear winner.",
                "Pick B. Tourism is the most exciting story.",
            ],
            answer: 0,
            explain: "An NGO weighs impact first. When paybacks tie, size and impact decide. The fastest payback isn't always the best project. (Other picks are fine with sound reasoning.)",
        },
    },
    {
        id: "cruising_into_bollywood",
        title: "Cruising Into Bollywood",
        book: "Darden 2024-25",
        page: 34,
        type: "Market Entry",
        industries: ["media"],
        prompt:
            "A famous Hollywood action star wants to break into Bollywood. His goals for his first film: over $250M in opening-weekend revenue and a rating of at least 4.5 stars. How should he enter?",
        buckets: [
            { text: "Which production partner gets us the most opening-weekend screenings? (theaters reached)", good: true },
            { text: "How do we reach a 4.5-star rating? (partner's track record, co-star, director)", good: true },
            { text: "What could get in the way? (culture, language, safety, financing)", good: true },
            { text: "Should he start his own Hollywood studio?", good: false, why: "The goal is Bollywood." },
            { text: "What do US moviegoers think of Bollywood films?", good: false, why: "The audience is in India." },
            { text: "How much should he be paid?", good: false, why: "Doesn't decide whether he hits his goals." },
        ],
        facts: [
            "India has 120,000 single-screen theaters (6 opening-weekend showings each) and 75,000 multiplexes (12 each). Each showing sells 200 tickets at $1.",
            "Production house B reaches 50% of single screens and 100% of multiplexes. Its lowest-rated film got 3.0 stars.",
            "Getting from 3.0 to 4.5 stars needs a 50% boost from the co-star and director together.",
        ],
        exhibit: {
            title: "Production house partners",
            kind: "table",
            categories: ["Single screens reached", "Multiplexes reached", "Lowest film rating"],
            series: [
                { name: "House A", values: ["100%", "33%", "1.5★"] },
                { name: "House B", values: ["50%", "100%", "3.0★"] },
                { name: "House C", values: ["25%", "50%", "3.5★"] },
                { name: "House D", values: ["75%", "50%", "2.5★"] },
            ],
            note: "Multiplexes run twice as many opening-weekend showings (12 vs 6).",
            q: "What trade-off does this show?",
            options: [
                "The houses with the widest reach (A, D) have the weakest rating floors, and the best floor (C) has small reach. B balances both.",
                "House A reaches every single screen, so it's the clear winner.",
                "House C has the best rating, so pick it.",
            ],
            answer: 0,
            explain: "Two goals pull in opposite directions. Weigh multiplexes double, and B comes out ahead on revenue with a decent rating floor.",
        },
        math: {
            q: "What opening weekend can Production House B deliver? (50% of 120,000 single screens × 6 showings, plus 100% of 75,000 multiplexes × 12; 200 tickets × $1 each)",
            options: ["$126M", "$204M", "$252M", "$324M"],
            answer: 2,
            explain: "Single screens: 60,000 × 6 × 200 = $72M. Multiplexes: 75,000 × 12 × 200 = $180M. Total $252M, the only partner over $250M.",
        },
        close: {
            options: [
                "Partner with Production House B, the only one to clear $250M ($252M). Pick a co-star and director whose combined boost takes the rating from 3.0 past 4.5. Risks: it assumes sold-out showings, and culture and language. Do cultural prep and test the star chemistry first.",
                "Partner with House A. It reaches every single-screen theater.",
                "Skip partners and produce it himself to keep control.",
            ],
            answer: 0,
            explain: "Multiplexes have twice the showings, so reaching all of them beats reaching every single screen. Then close the rating gap with casting.",
        },
    },
    {
        id: "opus_two",
        title: "Opus Two",
        book: "Darden 2024-25",
        page: 110,
        type: "Market Entry",
        industries: ["restaurant", "retail"],
        prompt:
            "Opus Two, a prestigious Napa Valley winery, makes a single red blend: 10,000 cases (120,000 bottles) a year at $500 a bottle. Heat, drought and fires have made its land unfit for grapes, so it must move. Its goal is to keep production, quality and reputation. Where should it go?",
        buckets: [
            { text: "Can the new site grow enough grapes? (acres, vines per acre, yield, climate)", good: true },
            { text: "Will the region protect our prestige? (reputation, access to buyers, tourism)", good: true },
            { text: "Is the move doable? (land and labor costs, local wine laws, expertise, customer buy-in)", good: true },
            { text: "Should Opus Two start making white wine?", good: false, why: "Keeping the same wine and quality is the goal." },
            { text: "How do we raise the price per bottle?", good: false, why: "The client isn't chasing financial targets." },
            { text: "Which restaurants carry our wine?", good: false, why: "Doesn't decide where to grow it." },
        ],
        facts: [
            "Each bottle takes 10 grape clusters. A vine grows about 40 clusters a year, and an acre holds about 1,000 vines.",
            "Finger Lakes, NY: 36 acres, but the cool climate means only 32 clusters a vine.",
            "Albemarle County, VA: up to 1.3M clusters a year, but bad weather destroys 10% of the crop.",
            "Walla Walla, WA: 40 acres, but state law allows at most 750 vines an acre.",
        ],
        math: {
            q: "How many acres does Opus Two need to make 120,000 bottles a year?",
            options: ["12 acres", "30 acres", "40 acres", "120 acres"],
            answer: 1,
            explain: "120,000 × 10 = 1.2M clusters. Each acre grows 1,000 × 40 = 40,000. 1.2M / 40,000 = 30 acres. Only Walla Walla reaches 1.2M (40 × 750 × 40). Finger Lakes gets 1.15M and Albemarle 1.17M.",
        },
        close: {
            options: [
                "Move to Walla Walla, Washington. It's the only site that can still make 120,000 bottles (exactly 1.2M clusters). Risks: Walla Walla is less famous than Napa, and customers may push back, so survey key buyers and compare top Walla Walla wineries. Repurpose the Napa land for events or tourism.",
                "Move to the Finger Lakes. It has more land than Napa needs (36 acres vs 30).",
                "Move to Albemarle. It grows 1.3M clusters, more than enough.",
            ],
            answer: 0,
            explain: "Watch the percent traps: 20% more land doesn't offset 20% lower yield, and losing 10% of 1.3M drops you below 1.2M.",
        },
    },
];
