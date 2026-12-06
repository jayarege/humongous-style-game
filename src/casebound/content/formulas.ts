/**
 * Quick Math: the formula drills in the Industry Wing. Each industry room's host asks three questions drawn from
 * that room's list, with real numbers, using the formulas from the casebooks (Anderson 2026-27 pages 15, 16, 22
 * and 27; Darden 2024-25 pages 14 to 22). A wrong answer shows the formula and the worked math.
 */

export interface QuickMath {
    /** The formula's name, shown as the question's title. */
    formula: string;
    q: string;
    options: string[];
    /** Index of the right option. */
    answer: number;
    /** The formula and the worked math, shown after the answer. */
    explain: string;
}

export interface IndustryRoom {
    /** Place id in places.ts. */
    id: string;
    /** Name on the Industry Wing list. */
    name: string;
    questions: QuickMath[];
}

/** Questions per round. */
export const ROUND = 3;
/** Answering inside this many seconds earns the speed bonus. */
export const FAST_SECONDS = 20;

export const INDUSTRY_ROOMS: IndustryRoom[] = [
    {
        id: "healthcare",
        name: "Healthcare",
        questions: [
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
    },
];

export const INDUSTRY_IDS = INDUSTRY_ROOMS.map((r) => r.id);

/**
 * The Industry Practice menu: the casebook's 15 industries, in the casebook's order. An entry is playable once
 * INDUSTRY_ROOMS has a room with its id; until then it shows as "room coming soon" with the formulas it will drill.
 */
export const INDUSTRY_MENU: { id: string; name: string; drills: string }[] = [
    { id: "airline", name: "Airline", drills: "Load factor, cost per seat mile, break-even" },
    { id: "automotive", name: "Automotive", drills: "Contribution margin, break-even units, utilization" },
    { id: "retail", name: "Consumer & Retail", drills: "Inventory turnover, gross margin, same-store growth" },
    { id: "energy", name: "Energy", drills: "Payback period, NPV" },
    { id: "finserv", name: "Financial Services", drills: "NPV, perpetuity, growing perpetuity" },
    { id: "healthcare", name: "Healthcare", drills: "Market sizing, expected value, break-even" },
    { id: "manufacturing", name: "Manufacturing", drills: "Capacity, utilization, units with waste" },
    { id: "media", name: "Media & Entertainment", drills: "CAC, lifetime value, churn" },
    { id: "nonprofit", name: "Non-Profit", drills: "Weighted average, expected value, ROI" },
    { id: "pharma", name: "Pharmaceutical", drills: "Drug market sizing, expected value" },
    { id: "pe", name: "Private Equity & M&A", drills: "MOIC, EBITDA multiple, synergies" },
    { id: "restaurant", name: "Restaurant", drills: "Contribution margin, break-even covers" },
    { id: "tech", name: "Technology", drills: "CAC, lifetime value, CAGR" },
    { id: "telecom", name: "Telecommunications", drills: "Churn, years retained, lifetime value" },
    { id: "utilities", name: "Utilities", drills: "Capacity, weighted average, perpetuity" },
];
