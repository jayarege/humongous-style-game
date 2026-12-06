import type { CaseResult } from "./types";
import { rand } from "./rng";
import { DISTRICTS } from "./content/places";

/**
 * Casebound's progress, saved in this browser. Saving can fail (private windows, blocked storage);
 * the game keeps working from memory when it does.
 */
export interface SaveData {
    version: 1;
    introDone: boolean;
    tutorialDone: boolean;
    /** Best result per case id (districts only). */
    results: Record<string, CaseResult>;
    /** Card hunt: which places' cards were found. */
    cards: string[];
    /** 0 or 1 per place: which of the two hiding spots holds the card. */
    cardSpots: Record<string, 0 | 1>;
    detectives: string[];
    quizCorrect: string[];
    quizBest: number;
    /** Industry Wing: best Quick Math score per room id (out of 3). */
    formulaBest: Record<string, number>;
    /** Industry Practice: islands whose Who Does What stamp was earned. */
    stamps: string[];
    /** Case Drills: best score per drill id (one point each for framework, chart, math and recommendation). */
    drillBest: Record<string, number>;
    finaleDone: boolean;
    unlockAll: boolean;
    /** Industry worlds: story scenes already seen, as "<world>:intro", "<world>:<place>" (its lesson) or "<world>:ready". */
    worldSeen: string[];
    /** Industry worlds whose finale was won. */
    worldsDone: string[];
}

const KEY = "casebound-save";

function fresh(): SaveData {
    return {
        version: 1,
        introDone: false,
        tutorialDone: false,
        results: {},
        cards: [],
        cardSpots: {},
        detectives: [],
        quizCorrect: [],
        quizBest: 0,
        formulaBest: {},
        stamps: [],
        drillBest: {},
        finaleDone: false,
        unlockAll: false,
        worldSeen: [],
        worldsDone: [],
    };
}

let data: SaveData = load();

function load(): SaveData {
    try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
            const parsed = JSON.parse(raw) as SaveData;
            if (parsed && parsed.version === 1) return { ...fresh(), ...parsed };
        }
    } catch {
        // Storage unavailable: start fresh in memory.
    }
    return fresh();
}

export function save(): SaveData {
    return data;
}

export function commit(): void {
    try {
        localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
        // Ignore: progress stays in memory for this session.
    }
}

export function resetSave(): void {
    data = fresh();
    commit();
}

export function cardSpot(placeId: string): 0 | 1 {
    if (data.cardSpots[placeId] === undefined) {
        data.cardSpots[placeId] = rand() < 0.5 ? 0 : 1;
        commit();
    }
    return data.cardSpots[placeId];
}

/** Undercase districts cleared. Cases in the industry worlds count toward their own world, not this. */
export function clearedCount(): number {
    return DISTRICTS.filter((d) => data.results[d]).length;
}

/** Cases solved anywhere (Undercase districts and industry worlds), not counting the Lobby's practice case. */
export function casesSolved(): number {
    return Object.keys(data.results).filter((id) => id !== "lobby").length;
}
