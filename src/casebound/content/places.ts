import type { PlaceDef } from "../types";
import { INDUSTRY_ART } from "./industryArt.generated";
import { WORLDS } from "./worlds";

/**
 * The Undercase's districts, before the industry worlds. A world claims a district by listing it in its `places`
 * (the Greenhouse is in Circuit Cove); claimed districts leave DISTRICTS below but keep their place and case here.
 */
export const ALL_DISTRICTS = [
    "margin_market",
    "border_docks",
    "runway_row",
    "greenhouse",
    "auction_hall",
    "vault",
    "abacus_heights",
    "foundry",
];

/** Districts still in the Undercase (not yet moved into an industry world). */
export const DISTRICTS: readonly string[] = ALL_DISTRICTS.filter((d) => !Object.values(WORLDS).some((w) => w.places.includes(d)));

/**
 * Every location: background, where Wren / Gus / the host stand, clickable props, and the two hiding spots for the
 * Framework Card. Coordinates are in the 1280x720 game screen. Characters stand with their feet at y = 705.
 */

export const PLACES: Record<string, PlaceDef> = {
    office: {
        id: "office",
        bg: "room_office_desk",
        title: "The office, 3 a.m.",
        wrenX: 300,
        props: [
            {
                id: "desk_lamp",
                key: "prop_desk_lamp_on",
                x: 560,
                y: 330,
                scale: 0.55,
                name: "Desk lamp",
                lines: ["*The lamp hums.", "*The lamp hums louder.", "*The lamp flickers. Ominously."],
            },
            {
                id: "mug",
                key: "talk_mug_still",
                x: 760,
                y: 330,
                scale: 0.2,
                name: "Mug",
                lines: ["Round it.", "Round it more.", "Everything is about 1 if you believe in yourself."],
            },
        ],
    },
    landing: {
        id: "landing",
        bg: "room_sticky_note_landing",
        title: "The Undercase",
        wrenX: 260,
        gusX: 1010,
        props: [],
    },
    lobby: {
        id: "lobby",
        bg: "room_hotel_lobby",
        title: "The Lobby",
        wrenX: 170,
        gusX: 340,
        host: { speaker: "oracle", key: "talk_vending_oracle_still", x: 1070, scale: 0.6 },
        caseId: "lobby",
        props: [
            {
                id: "cabinet",
                key: "talk_cabinet_still",
                x: 780,
                y: 470,
                scale: 0.3,
                name: "The Unspeakable Cabinet",
                lines: [
                    "*The cabinet strains against its padlock.",
                    "Mmmf. I know a four-letter word for buckets. I can't say it.",
                    "It starts with M and ends with E. That's all you get.",
                ],
            },
        ],
        card: {
            a: { x: 1070, y: 640, label: "in the vending machine's tray" },
            b: { x: 1236, y: 440, label: "behind the potted palm" },
            text: "Restate the goal with a metric and a timeframe.",
        },
        doneLines: [["oracle", "It does not depend anymore. Go on, the city is waiting."]],
    },
    margin_market: {
        id: "margin_market",
        bg: "room_margin_market",
        title: "Margin Market",
        wrenX: 170,
        gusX: 340,
        host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1060 },
        caseId: "margin_market",
        exhibit: { x: 640, y: 210 },
        props: [
            {
                id: "lettuce",
                key: "prop_lettuce_wilted",
                x: 590,
                y: 600,
                scale: 0.45,
                name: "Lettuce",
                lines: ["I'm not wilting, I'm resting.", "Okay, I'm a little wilted.", "Tell Barnaby the shrink numbers. I dare you."],
            },
            {
                id: "umbrella_stand",
                key: "prop_umbrella_stand",
                x: 820,
                y: 560,
                scale: 0.55,
                name: "Umbrella stand",
                lines: ["Eleven umbrellas.", "Still eleven.", "Twelve! No wait, that's a mop."],
            },
        ],
        card: {
            a: { x: 600, y: 640, label: "under the lettuce" },
            b: { x: 830, y: 520, label: "in the umbrella stand" },
            text: "Find where the change is concentrated before you name a cause.",
        },
        doneLines: [["barnaby", "Sunny, actually. Thanks to you."]],
    },
    border_docks: {
        id: "border_docks",
        bg: "room_border_docks",
        title: "The Border Docks",
        wrenX: 160,
        gusX: 320,
        host: { speaker: "helga", key: "char_helga_closed", x: 640 },
        caseId: "border_docks",
        exhibit: { x: 960, y: 210 },
        props: [
            {
                id: "suitcase",
                key: "prop_suitcase_closed",
                x: 880,
                y: 610,
                scale: 0.55,
                name: "Overstuffed suitcase",
                lines: ["Mmph.", "MMPH.", "*It pops open. A tiny robot arm waves."],
            },
            {
                id: "customs_sign",
                key: "prop_customs_sign",
                x: 1120,
                y: 440,
                scale: 0.6,
                name: "Customs sign",
                lines: ["Declare all frameworks.", "Especially the memorized ones."],
            },
        ],
        card: {
            a: { x: 890, y: 650, label: "inside the suitcase" },
            b: { x: 1130, y: 520, label: "behind the customs sign" },
            text: "A big market isn't a winnable one. Ask who's already there.",
        },
        doneLines: [["helga", "Three suitcases unpacked. Only nine to go."]],
    },
    runway_row: {
        id: "runway_row",
        bg: "room_runway_row",
        title: "Runway Row",
        wrenX: 170,
        gusX: 340,
        host: { speaker: "plum", key: "char_plum_closed", x: 1070 },
        caseId: "runway_row",
        exhibit: { x: 640, y: 160 },
        exhibitProp: "departure_board",
        props: [
            {
                id: "windsock",
                key: "prop_windsock",
                x: 880,
                y: 330,
                scale: 0.5,
                name: "Windsock",
                lines: ["Business is blowing steady.", "Leisure is gusty.", "I'm just a sock. Why are you asking me?"],
            },
            {
                id: "departure_board",
                key: "prop_departure_board",
                x: 560,
                y: 360,
                scale: 0.55,
                name: "Departure board",
                lines: ["DELAYED.", "STILL DELAYED.", "DELAYED, BUT WITH CONFIDENCE."],
            },
        ],
        card: {
            a: { x: 890, y: 370, label: "tucked in the windsock" },
            b: { x: 560, y: 420, label: "stuck to the departure board" },
            text: "Segment before you set a price.",
        },
        doneLines: [["plum", "Still got the coin. Haven't needed it once."]],
    },
    greenhouse: {
        id: "greenhouse",
        bg: "room_greenhouse",
        title: "The Greenhouse",
        wrenX: 170,
        gusX: 340,
        host: { speaker: "quill", key: "char_quill_closed", x: 1060 },
        caseId: "greenhouse",
        exhibit: { x: 960, y: 170 },
        props: [
            {
                id: "watering_can",
                key: "prop_watering_can",
                x: 600,
                y: 620,
                scale: 0.45,
                name: "Watering can",
                lines: ["I water everything.", "Even the cactus.", "Especially the cactus. Nobody asked the cactus."],
            },
            {
                id: "ai_seed_packet",
                key: "prop_ai_seed_packet",
                x: 790,
                y: 600,
                scale: 0.35,
                name: "Seed packet labeled AI",
                lines: ["Plant me!", "Plant me somewhere specific!", "Okay, plant me next to a real customer problem."],
            },
        ],
        card: {
            a: { x: 610, y: 650, label: "in the watering can" },
            b: { x: 800, y: 640, label: "inside the AI seed packet" },
            text: "Sort ideas into core, adjacent and new, then rank them.",
        },
        doneLines: [["quill", "Year five. Dog food. I've written it down."]],
    },
    auction_hall: {
        id: "auction_hall",
        bg: "room_auction_hall",
        title: "The Auction Hall",
        wrenX: 170,
        gusX: 340,
        host: { speaker: "duke", key: "char_duke_closed", x: 1060 },
        caseId: "auction_hall",
        exhibit: { x: 900, y: 190 },
        props: [
            {
                id: "gavel",
                key: "prop_gavel",
                x: 640,
                y: 300,
                scale: 0.32,
                name: "Auctioneer's gavel",
                lines: ["Going once.", "Going twice.", "Going to ask about synergies first, actually."],
            },
            {
                id: "chandelier",
                key: "prop_chandelier",
                x: 420,
                y: 120,
                scale: 0.5,
                name: "Chandelier",
                lines: ["Sparkle.", "Sparkle, but with negative cash flow."],
            },
        ],
        card: {
            a: { x: 650, y: 330, label: "under the gavel" },
            b: { x: 420, y: 190, label: "hanging from the chandelier" },
            text: "A deal works only if net synergies beat the premium.",
        },
        doneLines: [["duke", "I kept the lamp. It's lovely."]],
    },
    vault: {
        id: "vault",
        bg: "room_vault",
        title: "The Vault",
        wrenX: 170,
        gusX: 340,
        host: { speaker: "okafor", key: "char_okafor_closed", x: 1010 },
        caseId: "vault",
        exhibit: { x: 690, y: 330 },
        exhibitProp: "spreadsheet",
        props: [
            {
                id: "vault_door",
                key: "prop_vault_door_closed",
                x: 520,
                y: 230,
                scale: 0.5,
                name: "Vault door",
                lines: ["Clunk.", "Clunk, but leveraged.", "Five years, then I open."],
            },
            {
                id: "spreadsheet",
                key: "prop_spreadsheet",
                x: 560,
                y: 400,
                scale: 0.4,
                name: "Spreadsheet",
                lines: ["Tab 1: Assumptions.", "Tab 47: Assumptions_FINAL_v2.", "Tab 48: Please don't scroll down."],
            },
        ],
        card: {
            a: { x: 580, y: 430, label: "between the spreadsheet pages" },
            b: { x: 560, y: 300, label: "behind the vault door" },
            text: "A fund has no synergies: growth, margin, multiple, debt.",
        },
        doneLines: [["okafor", "A larger platform, at about 10x. Now you're talking."]],
    },
    abacus_heights: {
        id: "abacus_heights",
        bg: "room_abacus_heights",
        title: "Abacus Heights",
        wrenX: 170,
        gusX: 340,
        host: { speaker: "moss", key: "char_moss_closed", x: 1040 },
        caseId: "abacus_heights",
        exhibit: { x: 600, y: 180 },
        exhibitProp: "abacus",
        props: [
            {
                id: "abacus",
                key: "prop_abacus",
                x: 660,
                y: 560,
                scale: 0.5,
                name: "Abacus",
                lines: ["Clack.", "Clack clack.", "Please, I'm begging you, use estimates."],
            },
            {
                id: "single_bead",
                key: "prop_single_bead",
                x: 820,
                y: 620,
                scale: 0.22,
                name: "Single bead",
                lines: ["I'm one point five billion. Roughly."],
            },
        ],
        card: {
            a: { x: 680, y: 600, label: "on the abacus" },
            b: { x: 850, y: 640, label: "next to the single bead" },
            text: "Round early and say your assumptions out loud.",
        },
        doneLines: [["moss", "About one point five. I've stopped counting. It's freeing."]],
    },
    foundry: {
        id: "foundry",
        bg: "room_foundry",
        title: "The Foundry",
        wrenX: 170,
        gusX: 340,
        host: { speaker: "fizz", key: "char_fizz_closed", x: 1060 },
        caseId: "foundry",
        exhibit: { x: 640, y: 170 },
        exhibitProp: "oee_gauge",
        props: [
            {
                id: "scrap_bin",
                key: "prop_scrap_bin",
                x: 600,
                y: 610,
                scale: 0.5,
                name: "Scrap bin",
                lines: ["Clang.", "Clang, clang.", "Every clang is a dollar, by the way."],
            },
            {
                id: "oee_gauge",
                key: "prop_oee_gauge_60",
                x: 830,
                y: 420,
                scale: 0.45,
                name: "OEE gauge",
                lines: ["60%.", "Still 60%.", "I could be 70% if someone fixed changeovers. Just saying."],
            },
        ],
        card: {
            a: { x: 610, y: 650, label: "in the scrap bin" },
            b: { x: 840, y: 480, label: "behind the OEE gauge" },
            text: "Biggest isn't the same as addressable. Find what can move.",
        },
        doneLines: [["fizz", "Scrap's already down. Lunch was great."]],
    },
    doors: {
        id: "doors",
        bg: "room_skyline_base",
        title: "The Base of the Skyline",
        wrenX: 1080,
        gusX: 1215,
        props: [],
    },
    rooftop: {
        id: "rooftop",
        bg: "room_skyline_top",
        title: "The Top of the Skyline",
        wrenX: 190,
        gusX: 360,
        props: [],
    },
    ending: {
        id: "ending",
        bg: "room_office_desk",
        title: "The office, 6 a.m.",
        wrenX: 300,
        props: [],
    },
};

/**
 * Industry Practice rooms (Quick Math, content/formulas.ts). Airline reuses Runway Row. Every other industry becomes
 * a room as soon as `npm run art:pick` adds its background to industryArt.generated.ts. Hosts reuse the cast.
 */
const INDUSTRY_PLACES: Record<string, { title: string; host: string; bg?: string }> = {
    airline: { title: "Airline", host: "okafor", bg: "room_runway_row" },
    automotive: { title: "Automotive", host: "moss" },
    retail: { title: "Consumer & Retail", host: "barnaby" },
    energy: { title: "Energy", host: "okafor" },
    finserv: { title: "Financial Services", host: "quill" },
    healthcare: { title: "Healthcare", host: "helga" },
    manufacturing: { title: "Manufacturing", host: "fizz" },
    media: { title: "Media & Entertainment", host: "reel" },
    nonprofit: { title: "Non-Profit", host: "barnaby" },
    pharma: { title: "Pharmaceutical", host: "helga" },
    pe: { title: "Private Equity & M&A", host: "duke" },
    restaurant: { title: "Restaurant", host: "barnaby" },
    tech: { title: "Cove HQ", host: "fizz" }, // Circuit Cove's home base (content/worlds.ts)
    telecom: { title: "Telecommunications", host: "quill" },
    utilities: { title: "Utilities", host: "moss" },
};

for (const [id, d] of Object.entries(INDUSTRY_PLACES)) {
    if (!d.bg && !INDUSTRY_ART.includes(id)) continue;
    PLACES[id] = {
        id,
        bg: d.bg ?? `room_industry_${id}`,
        title: d.title,
        wrenX: 240,
        gusX: 400,
        host: { speaker: d.host, key: `char_${d.host}_closed`, x: 1000 },
        formulas: true,
        props: [],
    };
}

// Each industry world's own places. An entry for a world's HQ replaces the practice room made above.
for (const w of Object.values(WORLDS)) Object.assign(PLACES, w.placeDefs);
