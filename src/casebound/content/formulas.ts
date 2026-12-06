/**
 * Quick Math: the formula drills in Industry Practice. Each industry room's host asks three questions drawn from
 * that industry's list, with real numbers, using the formulas from the casebooks (Anderson 2026-27 pages 15, 16, 22
 * and 27; Darden 2024-25 pages 14 to 22). A wrong answer shows the formula and the worked math.
 *
 * Every industry on the menu has questions written already. An industry becomes playable once places.ts has a
 * place with its id and `formulas: true` (which needs its background art); until then the menu says "coming soon".
 */
import { PLACES } from "./places";

export interface QuickMath {
    /** The formula's name, shown as the question's title. */
    formula: string;
    q: string;
    options: string[];
    /** Index of the right option. Options are shuffled on screen, so writing the right one first is fine. */
    answer: number;
    /** The formula and the worked math, shown after the answer. */
    explain: string;
}

export interface IndustryRoom {
    /** Place id in places.ts. */
    id: string;
    /** Name on the menu and in the host's lines. */
    name: string;
    questions: QuickMath[];
}

/** Questions per round. */
export const ROUND = 3;
/** Answering inside this many seconds earns the speed bonus. */
export const FAST_SECONDS = 20;

/** The casebook's 15 industries, in the casebook's order, with what each room drills. */
export const INDUSTRY_MENU: { id: string; name: string; drills: string }[] = [
    { id: "airline", name: "Airline", drills: "Load factor, break-even load factor, fuel share" },
    { id: "automotive", name: "Automotive", drills: "Contribution margin, break-even units, utilization" },
    { id: "retail", name: "Consumer & Retail", drills: "Inventory turnover, gross margin, same-store growth" },
    { id: "energy", name: "Energy", drills: "Payback period, present value, margin per barrel" },
    { id: "finserv", name: "Financial Services", drills: "Perpetuity, growing perpetuity, interest spread" },
    { id: "healthcare", name: "Healthcare", drills: "Market sizing, expected value, break-even" },
    { id: "manufacturing", name: "Manufacturing", drills: "Capacity, utilization, waste, bottlenecks" },
    { id: "media", name: "Media & Entertainment", drills: "CAC, churn, lifetime value" },
    { id: "nonprofit", name: "Non-Profit", drills: "Weighted average, expected value, ROI" },
    { id: "pharma", name: "Pharmaceutical", drills: "Drug market sizing, expected value, patent cliff" },
    { id: "pe", name: "Private Equity & M&A", drills: "MOIC, EBITDA multiple, synergies" },
    { id: "restaurant", name: "Restaurant", drills: "Break-even covers, table turnover, food cost" },
    { id: "tech", name: "Technology", drills: "CAC, lifetime value, CAGR, Rule of 72" },
    { id: "telecom", name: "Telecommunications", drills: "Churn, lifetime value, market share" },
    { id: "utilities", name: "Utilities", drills: "Capacity factor, weighted cost, perpetuity" },
];

export const QUESTIONS: Record<string, QuickMath[]> = {
    airline: [
        {
            formula: "Load factor",
            q: "A 180-seat plane flies with 153 passengers. What's its load factor?",
            options: ["85%", "75%", "118%"],
            answer: 0,
            explain: "Load factor = passengers ÷ seats (capacity utilization for planes).\n153 ÷ 180 = 0.85, so 85%.",
        },
        {
            formula: "Break-even load factor",
            q: "A flight costs $18,000 to operate. The average fare is $150 and the plane has 180 seats. What load factor breaks even?",
            options: ["67%", "83%", "50%"],
            answer: 0,
            explain: "Break-even passengers = cost ÷ fare. Then divide by seats.\n$18,000 ÷ $150 = 120 passengers. 120 ÷ 180 = 67%.",
        },
        {
            formula: "Price and volume",
            q: "The airline raises fares 10% and loses 5% of passengers. What happens to revenue?",
            options: ["Up about 4.5%", "Up 5%", "Up 15%"],
            answer: 0,
            explain: "Revenue = price × quantity, so multiply the changes.\n1.10 × 0.95 = 1.045, so revenue rises about 4.5%.",
        },
        {
            formula: "Cost share",
            q: "A flight burns 5,000 gallons of fuel at $3 a gallon. Its total cost is $40,000. What share of cost is fuel?",
            options: ["37.5%", "30%", "45%"],
            answer: 0,
            explain: "Share = part ÷ total.\nFuel = 5,000 × $3 = $15,000. $15,000 ÷ $40,000 = 37.5%.",
        },
    ],
    automotive: [
        {
            formula: "Contribution margin",
            q: "A car sells for $30,000 and costs $24,000 in parts and line labor. What's its contribution margin as a percent?",
            options: ["20%", "25%", "80%"],
            answer: 0,
            explain: "Contribution margin % = (price − variable cost) ÷ price.\n($30,000 − $24,000) ÷ $30,000 = $6,000 ÷ $30,000 = 20%.",
        },
        {
            formula: "Break-even units",
            q: "The plant's fixed costs are $600M a year and each car contributes $6,000. How many cars to break even?",
            options: ["100,000", "25,000", "20,000"],
            answer: 0,
            explain: "Break-even units = fixed costs ÷ contribution margin per unit.\n$600M ÷ $6,000 = 100,000 cars.",
        },
        {
            formula: "Capacity utilization",
            q: "The plant can build 250,000 cars a year and built 200,000. What's its utilization?",
            options: ["80%", "75%", "125%"],
            answer: 0,
            explain: "Utilization = actual output ÷ maximum output.\n200,000 ÷ 250,000 = 80%.",
        },
        {
            formula: "CAGR",
            q: "EV sales grew from 100,000 to 400,000 cars in 2 years. What's the compound annual growth rate?",
            options: ["100%", "150%", "200%"],
            answer: 0,
            explain: "CAGR = (end ÷ start)^(1/years) − 1.\n400K ÷ 100K = 4. Square root of 4 is 2, so 2 − 1 = 100% a year.",
        },
    ],
    retail: [
        {
            formula: "Inventory turnover",
            q: "A retailer has $120M in sales and holds $20M of inventory on average. What's its inventory turnover?",
            options: ["6 times a year", "4 times a year", "0.17 times a year"],
            answer: 0,
            explain: "Inventory turnover = sales ÷ inventory.\n$120M ÷ $20M = 6 times a year.",
        },
        {
            formula: "Gross margin",
            q: "A brand has $50M of revenue and $35M of cost of goods sold. What's its gross margin?",
            options: ["30%", "43%", "70%"],
            answer: 0,
            explain: "Gross margin = (revenue − COGS) ÷ revenue.\n($50M − $35M) ÷ $50M = 30%.",
        },
        {
            formula: "Same-store growth",
            q: "A store sold $10M last year and $10.8M this year. What's its same-store sales growth?",
            options: ["8%", "7.4%", "0.8%"],
            answer: 0,
            explain: "Growth = (new − old) ÷ old.\n($10.8M − $10M) ÷ $10M = 8%. Dividing by the new number (7.4%) is the classic slip.",
        },
        {
            formula: "Weighted average",
            q: "Store brands are 60% of sales at a 20% margin. Name brands are 40% of sales at a 45% margin. What's the blended margin?",
            options: ["30%", "32.5%", "25%"],
            answer: 0,
            explain: "Weighted average = Σ (share × value).\n(0.6 × 20%) + (0.4 × 45%) = 12% + 18% = 30%.",
        },
    ],
    energy: [
        {
            formula: "Payback period",
            q: "A $40M solar farm adds $5M of profit a year. What's the payback period?",
            options: ["8 years", "5 years", "12.5 years"],
            answer: 0,
            explain: "Payback = investment ÷ added annual profit. No interest rate needed.\n$40M ÷ $5M = 8 years.",
        },
        {
            formula: "Present value",
            q: "A contract pays $110M one year from now. At a 10% discount rate, what's it worth today?",
            options: ["$100M", "$99M", "$121M"],
            answer: 0,
            explain: "PV = future value ÷ (1 + r).\n$110M ÷ 1.10 = $100M.",
        },
        {
            formula: "Revenue",
            q: "A well pumps 2,000 barrels a day at $70 a barrel, 360 days a year. What's its yearly revenue?",
            options: ["$50.4M", "$5.04M", "$504M"],
            answer: 0,
            explain: "Revenue = volume × price.\n2,000 × $70 = $140K a day. × 360 = $50.4M.",
        },
        {
            formula: "Profit margin",
            q: "Oil sells for $70 a barrel and costs $45 a barrel to produce. What's the margin?",
            options: ["About 36%", "About 56%", "About 64%"],
            answer: 0,
            explain: "Margin = (price − cost) ÷ price.\n($70 − $45) ÷ $70 = $25 ÷ $70 ≈ 36%. Dividing by cost (56%) is the slip.",
        },
    ],
    finserv: [
        {
            formula: "Perpetuity",
            q: "An investment pays $5M a year forever. At a 10% discount rate, what's it worth today?",
            options: ["$50M", "$500M", "$5.5M"],
            answer: 0,
            explain: "Perpetuity = cash flow ÷ r.\n$5M ÷ 0.10 = $50M.",
        },
        {
            formula: "Growing perpetuity",
            q: "A business pays $4M next year, growing 2% a year forever. At a 10% discount rate, what's it worth?",
            options: ["$50M", "$40M", "$33M"],
            answer: 0,
            explain: "Growing perpetuity = cash flow ÷ (r − g).\n$4M ÷ (10% − 2%) = $4M ÷ 0.08 = $50M.",
        },
        {
            formula: "Interest spread",
            q: "A bank lends $1B at 6% and pays depositors 2% on the same $1B. What's its yearly net interest income?",
            options: ["$40M", "$60M", "$80M"],
            answer: 0,
            explain: "Net interest income = loans × (lending rate − deposit rate).\n$1B × (6% − 2%) = $40M.",
        },
        {
            formula: "Expected value",
            q: "A bank holds $200M of loans. 3% are expected to default with nothing recovered. What's the expected loss?",
            options: ["$6M", "$3M", "$60M"],
            answer: 0,
            explain: "Expected value = probability × payoff.\n3% × $200M = $6M.",
        },
    ],
    healthcare: [
        {
            formula: "Market sizing",
            q: "A city has 2,000,000 people. 5% have the condition, 60% of them are diagnosed, our drug gets 25% of diagnosed patients, and each one pays $1,200 a year. How big is our drug's yearly market?",
            options: ["$18M", "$36M", "$72M"],
            answer: 0,
            explain: "Population × % with condition × % diagnosed × our share × price.\n2M × 5% = 100K. × 60% = 60K. × 25% = 15K patients. × $1,200 = $18M.",
        },
        {
            formula: "Expected value",
            q: "A new clinic has a 70% chance of earning $10M and a 30% chance of losing $5M. What's its expected value?",
            options: ["$5.5M", "$8.5M", "$5M"],
            answer: 0,
            explain: "Expected value = Σ probability × payoff.\n(0.7 × $10M) + (0.3 × −$5M) = $7M − $1.5M = $5.5M.",
        },
        {
            formula: "Break-even",
            q: "A new MRI machine costs $2M a year to run. Each scan brings in $800 and uses $300 of supplies and staff time. How many scans a year to break even?",
            options: ["4,000", "2,500", "6,667"],
            answer: 0,
            explain: "Break-even units = fixed costs ÷ contribution margin per unit.\nMargin per scan = $800 − $300 = $500. $2M ÷ $500 = 4,000 scans.",
        },
        {
            formula: "Payback period",
            q: "A $3M electronic records system saves the hospital $750K a year. What's the payback period?",
            options: ["4 years", "2.5 years", "6 years"],
            answer: 0,
            explain: "Payback = investment ÷ added annual profit. No interest rate needed.\n$3M ÷ $750K = 4 years.",
        },
        {
            formula: "Capacity utilization",
            q: "The ER has 40 beds and an average of 34 are filled. What's its utilization?",
            options: ["85%", "75%", "118%"],
            answer: 0,
            explain: "Utilization = actual output ÷ maximum output.\n34 ÷ 40 = 0.85, so 85%.",
        },
        {
            formula: "Growth rate",
            q: "Patient visits grew from 50,000 last year to 60,000 this year. What's the growth rate?",
            options: ["20%", "17%", "10%"],
            answer: 0,
            explain: "Growth = (new − old) ÷ old.\n(60K − 50K) ÷ 50K = 10K ÷ 50K = 20%. Dividing by the new number (17%) is the classic slip.",
        },
    ],
    manufacturing: [
        {
            formula: "Capacity",
            q: "A plant runs 10 machines making 40 units an hour each, 16 hours a day. What's its daily capacity?",
            options: ["6,400 units", "640 units", "400 units"],
            answer: 0,
            explain: "Capacity = machines × output per hour × hours.\n10 × 40 × 16 = 6,400 units a day.",
        },
        {
            formula: "Capacity utilization",
            q: "That 6,400-unit plant makes 4,800 units a day. What's its utilization?",
            options: ["75%", "80%", "133%"],
            answer: 0,
            explain: "Utilization = actual output ÷ maximum output.\n4,800 ÷ 6,400 = 75%.",
        },
        {
            formula: "Units needed with waste",
            q: "A customer needs 9,500 good parts and 5% of parts come out scrap. How many do you have to make?",
            options: ["10,000", "9,975", "9,025"],
            answer: 0,
            explain: "Units needed = good units ÷ (1 − waste %).\n9,500 ÷ 0.95 = 10,000. Adding 5% on top (9,975) comes up short.",
        },
        {
            formula: "Bottleneck",
            q: "A line has three steps that handle 120, 90 and 150 units an hour. What's the line's output?",
            options: ["90 units an hour", "120 units an hour", "360 units an hour"],
            answer: 0,
            explain: "A line runs at the speed of its slowest step, the bottleneck.\nThe slowest step does 90 an hour, so the line does 90.",
        },
    ],
    media: [
        {
            formula: "Customer acquisition cost",
            q: "A streamer spent $5M on marketing and gained 250,000 new subscribers. What's its CAC?",
            options: ["$20", "$50", "$200"],
            answer: 0,
            explain: "CAC = marketing spend ÷ new customers.\n$5M ÷ 250,000 = $20 per subscriber.",
        },
        {
            formula: "Years retained",
            q: "25% of subscribers cancel each year. How long does the average subscriber stay?",
            options: ["4 years", "25 years", "3 years"],
            answer: 0,
            explain: "Years retained = 1 ÷ annual churn.\n1 ÷ 0.25 = 4 years.",
        },
        {
            formula: "Customer lifetime value",
            q: "Each subscriber brings $60 of margin a year and stays 4 years. What's their lifetime value?",
            options: ["$240", "$60", "$15"],
            answer: 0,
            explain: "CLV = annual margin per customer × years retained.\n$60 × 4 = $240.",
        },
        {
            formula: "LTV to CAC",
            q: "Lifetime value is $240 and CAC is $20. What's the LTV to CAC ratio?",
            options: ["12x", "4.8x", "220x"],
            answer: 0,
            explain: "LTV ÷ CAC.\n$240 ÷ $20 = 12x. Above about 3x usually means the marketing pays for itself.",
        },
    ],
    nonprofit: [
        {
            formula: "Weighted average",
            q: "A food bank gets 70% of its meals donated at $0.50 each to handle, and buys 30% at $2.00 each. What's the average cost per meal?",
            options: ["$0.95", "$1.25", "$1.10"],
            answer: 0,
            explain: "Weighted average = Σ (share × value).\n(0.7 × $0.50) + (0.3 × $2.00) = $0.35 + $0.60 = $0.95.",
        },
        {
            formula: "Expected value",
            q: "Applying for a $500K grant costs $20K, and there's a 40% chance of winning it. What's the expected value of applying?",
            options: ["$180K", "$200K", "$480K"],
            answer: 0,
            explain: "Expected value = probability × payoff, minus the sure cost.\n(0.4 × $500K) − $20K = $200K − $20K = $180K.",
        },
        {
            formula: "Return on investment",
            q: "A fundraising gala costs $50K to run and raises $200K. What's its ROI?",
            options: ["300%", "400%", "25%"],
            answer: 0,
            explain: "ROI = return ÷ investment, where return = money back − investment.\n($200K − $50K) ÷ $50K = 300%. Skipping the subtraction gives 400%.",
        },
        {
            formula: "Cost per beneficiary",
            q: "A program has a $3M budget and serves 12,000 families. What's the cost per family?",
            options: ["$250", "$4,000", "$25"],
            answer: 0,
            explain: "Cost per beneficiary = budget ÷ people served.\n$3M ÷ 12,000 = $250.",
        },
    ],
    pharma: [
        {
            formula: "Drug market sizing",
            q: "330M people. 2% have the disease, 50% are diagnosed, our drug wins 20% of them, and therapy costs $500 a year. What's our yearly market?",
            options: ["$330M", "$660M", "$3.3B"],
            answer: 0,
            explain: "Population × % with disease × % diagnosed × share × price.\n330M × 2% = 6.6M. × 50% = 3.3M. × 20% = 660K. × $500 = $330M.",
        },
        {
            formula: "Expected value",
            q: "A Phase III trial costs $200M. The drug has a 30% chance of approval, and an approved drug is worth $1B. What's the expected value of running the trial?",
            options: ["$100M", "$300M", "$80M"],
            answer: 0,
            explain: "Expected value = probability × payoff, minus the sure cost.\n(0.3 × $1B) − $200M = $300M − $200M = $100M.",
        },
        {
            formula: "Patent cliff",
            q: "A drug sells $2B a year. When its patent expires, generics cut its sales by 80%. What's left?",
            options: ["$400M", "$1.6B", "$800M"],
            answer: 0,
            explain: "Remaining = sales × (1 − drop).\n$2B × 0.2 = $400M. $1.6B is what's lost, not what's left.",
        },
        {
            formula: "Break-even",
            q: "A launch costs $150M in fixed spending, and each patient-year earns $300 of margin. How many patient-years to break even?",
            options: ["500,000", "50,000", "2,000,000"],
            answer: 0,
            explain: "Break-even units = fixed costs ÷ contribution margin per unit.\n$150M ÷ $300 = 500,000 patient-years.",
        },
    ],
    pe: [
        {
            formula: "MOIC",
            q: "A fund invests $100M of equity and exits for $250M with no cash paid out along the way. What's the MOIC?",
            options: ["2.5x", "1.5x", "3.5x"],
            answer: 0,
            explain: "MOIC = (exit value + interim cash) ÷ equity invested.\n$250M ÷ $100M = 2.5x. Over 5 years that's roughly a 20% IRR.",
        },
        {
            formula: "Valuation by multiple",
            q: "A company has $40M of EBITDA, and similar companies trade at 8x EBITDA. What's it worth?",
            options: ["$320M", "$48M", "$5M"],
            answer: 0,
            explain: "Value = EBITDA × multiple.\n$40M × 8 = $320M.",
        },
        {
            formula: "Max price to pay",
            q: "A target is worth $500M on its own. Combining it with the buyer creates $80M of net synergies. What's the most the buyer should pay?",
            options: ["$580M", "$500M", "$420M"],
            answer: 0,
            explain: "Max price = standalone value + synergies.\n$500M + $80M = $580M. Pay more and the deal destroys value.",
        },
        {
            formula: "Net synergies",
            q: "A merger brings $30M of revenue synergies and $50M of cost synergies, but integration costs $20M. What are the net synergies?",
            options: ["$60M", "$80M", "$100M"],
            answer: 0,
            explain: "Net synergies = revenue synergies + cost synergies − integration costs.\n$30M + $50M − $20M = $60M.",
        },
    ],
    restaurant: [
        {
            formula: "Break-even covers",
            q: "A restaurant's fixed costs are $36,000 a month. The average check is $40 and food plus hourly labor is $16 per guest. How many guests a month to break even?",
            options: ["1,500", "900", "2,250"],
            answer: 0,
            explain: "Break-even = fixed costs ÷ contribution margin per guest.\nMargin = $40 − $16 = $24. $36,000 ÷ $24 = 1,500 guests.",
        },
        {
            formula: "Table turnover",
            q: "25 tables turn 3 times a night, with 2.5 guests per table and a $40 check per guest. What's a night's revenue?",
            options: ["$7,500", "$3,000", "$750"],
            answer: 0,
            explain: "Revenue = tables × turns × guests per table × check.\n25 × 3 × 2.5 × $40 = $7,500.",
        },
        {
            formula: "Food cost percent",
            q: "A $40 plate uses $12 of ingredients. What's its food cost percent?",
            options: ["30%", "43%", "70%"],
            answer: 0,
            explain: "Food cost % = ingredient cost ÷ menu price.\n$12 ÷ $40 = 30%. Most restaurants aim for about 28% to 35%.",
        },
        {
            formula: "Growth rate",
            q: "Same-store sales grew from $2.0M to $2.3M. What's the growth rate?",
            options: ["15%", "13%", "30%"],
            answer: 0,
            explain: "Growth = (new − old) ÷ old.\n($2.3M − $2.0M) ÷ $2.0M = 15%.",
        },
    ],
    tech: [
        {
            formula: "Customer acquisition cost",
            q: "A software company spent $2M on sales and marketing and signed 400 new customers. What's its CAC?",
            options: ["$5,000", "$500", "$50,000"],
            answer: 0,
            explain: "CAC = sales and marketing spend ÷ new customers.\n$2M ÷ 400 = $5,000.",
        },
        {
            formula: "Customer lifetime value",
            q: "Each customer brings $12,000 of margin a year, and 20% of customers leave each year. What's the lifetime value?",
            options: ["$60,000", "$12,000", "$240,000"],
            answer: 0,
            explain: "CLV = annual margin × years retained, where years retained = 1 ÷ churn.\n1 ÷ 0.2 = 5 years. $12,000 × 5 = $60,000.",
        },
        {
            formula: "CAGR",
            q: "Revenue grew from $20M to $45M in 2 years. What's the compound annual growth rate?",
            options: ["50%", "62.5%", "125%"],
            answer: 0,
            explain: "CAGR = (end ÷ start)^(1/years) − 1.\n$45M ÷ $20M = 2.25. Square root of 2.25 is 1.5, so 50% a year. 62.5% is the simple average, which overstates it.",
        },
        {
            formula: "Rule of 72",
            q: "Users are growing 24% a year. About how long until they double?",
            options: ["About 3 years", "About 4 years", "About 2 years"],
            answer: 0,
            explain: "Years to double ≈ 72 ÷ growth rate (%).\n72 ÷ 24 = 3 years.",
        },
    ],
    telecom: [
        {
            formula: "Years retained",
            q: "A carrier loses 20% of its subscribers every year. How long does the average subscriber stay?",
            options: ["5 years", "20 years", "4 years"],
            answer: 0,
            explain: "Years retained = 1 ÷ annual churn.\n1 ÷ 0.2 = 5 years.",
        },
        {
            formula: "Customer lifetime value",
            q: "Each subscriber brings $25 of margin a month and stays 5 years. What's their lifetime value?",
            options: ["$1,500", "$300", "$125"],
            answer: 0,
            explain: "CLV = annual margin × years retained.\n$25 × 12 = $300 a year. × 5 = $1,500.",
        },
        {
            formula: "Churn",
            q: "A carrier has 10M subscribers and 1.5% cancel each month. How many leave a month?",
            options: ["150,000", "1.5M", "15,000"],
            answer: 0,
            explain: "Customers lost = customers × churn rate.\n10M × 1.5% = 150,000 a month.",
        },
        {
            formula: "Market share",
            q: "A carrier has 30M subscribers in a market of 150M. What's its market share?",
            options: ["20%", "30%", "25%"],
            answer: 0,
            explain: "Market share = company's customers ÷ market total.\n30M ÷ 150M = 20%.",
        },
    ],
    utilities: [
        {
            formula: "Capacity factor",
            q: "A 1,000 MW power plant produces 600 MW on average. What's its capacity factor?",
            options: ["60%", "40%", "167%"],
            answer: 0,
            explain: "Capacity factor = average output ÷ maximum output (utilization for power plants).\n600 ÷ 1,000 = 60%.",
        },
        {
            formula: "Weighted average cost",
            q: "A utility's power is 50% gas at $40 per MWh, 30% wind at $30, and 20% nuclear at $60. What's the average cost per MWh?",
            options: ["$41", "$43", "$45"],
            answer: 0,
            explain: "Weighted average = Σ (share × value).\n(0.5 × $40) + (0.3 × $30) + (0.2 × $60) = $20 + $9 + $12 = $41. A plain average of the three gives $43.",
        },
        {
            formula: "Perpetuity",
            q: "A regulated utility earns a steady $30M a year forever. At a 6% discount rate, what's it worth?",
            options: ["$500M", "$180M", "$50M"],
            answer: 0,
            explain: "Perpetuity = cash flow ÷ r.\n$30M ÷ 0.06 = $500M.",
        },
        {
            formula: "Market sizing",
            q: "2M homes each use 900 kWh a month at $0.15 per kWh. What's the yearly residential revenue?",
            options: ["$3.24B", "$270M", "$324M"],
            answer: 0,
            explain: "Revenue = homes × usage × price × months.\n2M × 900 = 1.8B kWh. × $0.15 = $270M a month. × 12 = $3.24B.",
        },
    ],
};

/** The playable rooms: every menu industry that has a formula place in places.ts. */
export const INDUSTRY_ROOMS: IndustryRoom[] = INDUSTRY_MENU.filter((m) => PLACES[m.id]?.formulas).map((m) => ({
    id: m.id,
    name: m.name,
    questions: QUESTIONS[m.id] ?? [],
}));

export const INDUSTRY_IDS = INDUSTRY_ROOMS.map((r) => r.id);
