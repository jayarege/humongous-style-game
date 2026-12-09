/** Case Drill types, shared by the case-file parser and the drill list. */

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
    /** Answers the interviewer gives only if asked (the case file's "Clarifying answers"), shown after you restate the case. */
    clarify?: string[];
    /** Framework: pick exactly three. Good ones get credit; decoys explain why not. */
    buckets: { text: string; good: boolean; why?: string }[];
    /** Key facts revealed after the framework. */
    facts: string[];
    /** A chart or table from the case, with a question about what it shows. */
    exhibit?: Exhibit;
    math: DrillChoice & { q: string };
    close: DrillChoice;
    /** The whole case file: Claude's interviewer guide when answers are typed. */
    guide?: string;
}

export const BUCKET_PICKS = 3;
