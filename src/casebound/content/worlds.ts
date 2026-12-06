import type { Choice, L } from "../types";

/**
 * Industry worlds: each industry island on the Industry menu opens its own world, with its own map, places, a short
 * story that teaches how the industry works, four cases and a finale. The Undercase's districts move into their
 * industry's world as each world is built (the Greenhouse is now in Circuit Cove).
 *
 * A world's map is one 1920x1080 painting (public/art/rooms/world_<id>_map.webp, made with `npm run art:world`).
 * Each place has a traced outline and a sign position, in the painting's pixels.
 */

export interface WorldArea {
    /** The sign's centre. */
    label: [number, number];
    outline: [number, number][];
    /** What it is on the map, for the hover line. */
    what: string;
}

export interface WorldFinaleStep {
    /** Which case this pitch is about (its result shows on the sign). */
    caseId: string;
    ask: L[];
    options: Choice[];
}

export interface WorldDef {
    id: string;
    /** The Industry menu island (INDUSTRY_MENU id) that opens this world. Also its practice room's place id. */
    industry: string;
    name: string;
    tagline: string;
    map: string;
    /** The world's home base: its practice room (Quick Math, Who Does What, Case Drill) and where the finale runs. */
    hq: string;
    /** Case places in the order the story suggests (bottom of The Stack to the top). */
    places: string[];
    areas: Record<string, WorldArea>;
    /** First time in the HQ: the story setup. */
    intro: L[];
    /** First time in each case place: how this part of the industry makes money, before the case. */
    lessons: Record<string, L[]>;
    /** In the HQ once every case is solved, before the finale. */
    ready: L[];
    finale: { title: string; intro: L[]; steps: WorldFinaleStep[]; wrap: { question: string; options: Choice[] }; outro: L[] };
}

const tech: WorldDef = {
    id: "tech",
    industry: "tech",
    name: "Circuit Cove",
    tagline: "The Stack: chips, cloud, software, apps",
    map: "room_world_tech_map",
    hq: "tech",
    places: ["chip_lab", "server_farm", "greenhouse", "stream_studio"],
    areas: {
        tech: {
            what: "Fizz's help desk in the little harbor house",
            label: [520, 610],
            outline: [[371, 668], [668, 668], [668, 945], [371, 945]],
        },
        chip_lab: {
            what: "the bottom floor: the chips everything runs on",
            label: [1640, 838],
            outline: [[667, 747], [1440, 747], [1462, 930], [648, 930]],
        },
        server_farm: {
            what: "the second floor: the cloud's servers",
            label: [1640, 643],
            outline: [[700, 567], [1393, 567], [1410, 722], [690, 722]],
        },
        greenhouse: {
            what: "the third floor: software that grows on subscriptions",
            label: [1640, 450],
            outline: [[727, 367], [1360, 367], [1360, 533], [727, 533]],
        },
        stream_studio: {
            what: "the top floor: the app people actually see",
            label: [1640, 246],
            outline: [[707, 160], [1393, 160], [1380, 333], [715, 333]],
        },
    },
    intro: [
        ["fizz", "Wren! Gus! Welcome to Circuit Cove. Tonight is Launch Night, when everybody in the tower shows off for investors."],
        ["fizz", "Except every floor is stuck. The Duke arrives at midnight with his checkbook."],
        ["gus", "Then we'd better learn the tower fast. What's on each floor?"],
        ["fizz", "It's called The Stack. Tech is built in layers, like a sandwich nobody should eat."],
        ["fizz", "Chips at the bottom. The cloud runs on chips. Software runs on the cloud. Apps run on software, and you hold the apps."],
        ["fizz", "And money flows down: you pay the app, the app pays the cloud, the cloud buys the chips."],
        ["gus", "So we start at the bottom and climb. Click the tower on the map, floor by floor."],
    ],
    lessons: {
        chip_lab: [
            ["moss", "Welcome to the bottom of The Stack. Everything above us runs on chips."],
            ["moss", "Secret: we don't own a factory. Most chip companies only design. A foundry prints the chips onto wafers of silicon."],
            ["gus", "So the cost is the wafer?"],
            ["moss", "The wafer costs the same whether the chips on it work or not. How many work is called yield, and it's everything."],
        ],
        server_farm: [
            ["plum", "Second floor! The cloud. It's not fluffy. It's this: buildings full of computers you can rent."],
            ["plum", "We buy servers up front, which costs a fortune, then rent them out by the hour. A server only makes money when it's busy."],
            ["gus", "Big costs first, small rent forever. Got it."],
        ],
        greenhouse: [
            ["quill", "Third floor, where software grows! Customers rent our app every month instead of buying it once."],
            ["quill", "That's called recurring revenue. Keep customers happy and they pay more each year. Lose them and it leaks."],
            ["gus", "So growing the customers you already have can beat finding new ones."],
        ],
        stream_studio: [
            ["reel", "Top floor! This is what people actually see. Apps! Shows! Me!"],
            ["reel", "People pay a little each month. We spend a lot up front making shows, and hope people stay."],
            ["gus", "Lots of fixed costs, small payments, and everything depends on people not leaving."],
        ],
    },
    ready: [
        ["fizz", "Every floor's unstuck! The Duke's here. Launch Night is on."],
        ["gus", "Click Fizz when you're ready to pitch the whole Stack."],
    ],
    finale: {
        title: "Launch Night",
        intro: [
            ["narrator", "The lobby fills up. A spotlight finds Wren. The Duke taps his checkbook."],
            ["duke", "Four floors. Four pitches. One sentence each. Impress me."],
        ],
        steps: [
            {
                caseId: "chip_lab",
                ask: [["duke", "The chip floor. What's Tinyvolt's pitch?"]],
                options: [
                    { text: "A $20 chip worth $70 to its buyer, sold at $50 on a 3-year deal.", ok: true },
                    { text: "The cheapest smartwatch chip on the market, at $29 a chip.", reply: [["duke", "Cheap is not a moat."], ["gus", "The battery life is worth more than that."]] },
                    { text: "A chip so good it can charge whatever it likes, $70 and up.", reply: [["duke", "Then nobody switches."], ["gus", "Leave the buyer part of the value."]] },
                ],
            },
            {
                caseId: "server_farm",
                ask: [["duke", "The cloud floor. Should I fund Plumcloud's AI servers?"]],
                options: [
                    { text: "Yes, in steps: $50M first, with customers signed before servers are bought.", ok: true },
                    { text: "Yes, all $200M now, before the big clouds catch up.", reply: [["duke", "With no customers signed?"], ["gus", "Empty servers earn nothing."]] },
                    { text: "No. The big clouds keep servers busier, so Plumcloud can't compete.", reply: [["duke", "But they're sold out."], ["gus", "Spare power is exactly what's scarce."]] },
                ],
            },
            {
                caseId: "greenhouse",
                ask: [["duke", "Software. How does Quillwork double?"]],
                options: [
                    { text: "Sell more modules to the customers it has, then add one new vertical.", ok: true },
                    { text: "Launch in Europe and two new verticals in year one.", reply: [["duke", "With a small sales team?"], ["gus", "New customers are the slow road here."]] },
                    { text: "Raise prices 20% and keep raising them.", reply: [["duke", "Customers leave first."], ["gus", "Price alone can't double it."]] },
                ],
            },
            {
                caseId: "stream_studio",
                ask: [["duke", "The top floor. Why should ReelBox get a cent?"]],
                options: [
                    { text: "Fewer, bigger shows and yearly plans bring profit back to $200M.", ok: true },
                    { text: "A price rise to $13 a month adds $360M a year.", reply: [["duke", "And cancellations?"], ["gus", "They'd rise again. Costs were the problem."]] },
                    { text: "Outspend every rival on shows for two years.", reply: [["duke", "That's how they got here."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole Stack together?",
            options: [
                { text: "Money flows down the Stack, and every layer wins by keeping what it built busy and its customers staying.", ok: true },
                { text: "The top floor matters most, because the app is the only layer customers ever see.", reply: [["duke", "And it runs on what, air?"], ["fizz", "It runs on all of us!"]] },
                { text: "Every layer should cut prices, so the whole Stack grows together faster.", reply: [["duke", "Then nobody can pay for the layer below."]] },
            ],
        },
        outro: [
            ["duke", "Chips, cloud, software, apps. Each one priced, sized and fixed. I'm writing checks."],
            ["narrator", "The tower's lights blink on, floor by floor, all the way up to the dish."],
            ["fizz", "Circuit Cove is launched! Come back any time. The Stack always has a new problem."],
        ],
    },
};

export const WORLDS: Record<string, WorldDef> = { tech };

/** The world a place belongs to (its HQ or one of its case places), if any. */
export function worldOf(placeId: string): WorldDef | undefined {
    return Object.values(WORLDS).find((w) => w.hq === placeId || w.places.includes(placeId));
}

/** The world an Industry menu island opens, if it has one yet. */
export function worldForIndustry(industry: string): WorldDef | undefined {
    return Object.values(WORLDS).find((w) => w.industry === industry);
}
