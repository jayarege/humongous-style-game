import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Pillwater Valley, the Pharmaceutical world. Its quirk: pharma is a pipeline where most drugs fail, so the map is a
 * river, The Pipeline, that every drug sails down from the lab to the sea. Hundreds of capsule boats launch at the
 * spring, fewer get through each gate, and the river ends in the Patent Cliff, where copycat generics wait. One case
 * per stop, upstream to downstream: Discovery Spring (investment), Trial Locks (operations), Toll Bridge (pricing to
 * payers), Patent Cliff (M&A). The HQ is Pillwater HQ, Helga's riverside lab. Cases are original, written
 * for the game.
 */

const discoverySpring: CaseData = {
    id: "discovery_spring",
    brief: {
        company: "Sniffle & Co",
        text: "Your client is Sniffle & Co, a small drug company with two drug ideas ready for clinical trials: a hay fever pill and a drug for a rare bone disease. It has $150M, not enough to test both. The board meets next month, and the CEO wants your take.",
    },
    host: "moss",
    title: "Discovery Spring",
    caseType: "Investment",
    prompt: [
        ["moss", "Hay fever! Millions of people sneeze! The pill would be worth two billion dollars! Fund it, obviously."],
        ["wren", "If it works."],
        ["moss", "Well. Yes. If. I hadn't calculated the 'if'. I calculate everything, so that's awkward."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "choose one of the two drugs to fund with the $150M", ok: true },
                { text: "find a way to raise enough money to fund both drugs", reply: [["gus", "Nice dream. The $150M is all there is, and it covers one."]] },
                { text: "decide how to split the $150M between the two drugs", reply: [["moss", "Half a trial each!"], ["gus", "Half a trial proves nothing. The money funds one, so pick one."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "what each drug is worth, allowing for its chance of failing", ok: true },
                { text: "what each drug would earn over its whole patent if it succeeds", reply: [["gus", "Most drugs fail. A prize you probably won't win isn't worth its full size."]] },
                { text: "how many patients each drug could help", reply: [["gus", "It matters, but the CEO needs which bet is worth the money."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "in time for next month's board meeting", ok: true },
                { text: "once the trials show which drug works", reply: [["moss", "That's years! And we can only afford one trial."], ["gus", "We decide before we know. That's the job."]] },
                { text: "over the whole life of the drug's patent", reply: [["gus", "That's how long it earns. The board meets next month. That's the deadline."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you can fund only one drug's trials with your $150M, and you want to know which is the better bet, counting the chance it fails, before the board meets next month."],
        ["moss", "Counting the chance. Yes. My favorite kind of counting."],
    ],
    lanterns: [
        { q: "How often does a drug like each one succeed?", useful: true, reply: [["moss", "Hay fever pills have lots of rivals and fail a lot. About 1 in 10 make it. Our bone drug fixes a known gene. More like 4 in 10."]] },
        { q: "What does each trial cost?", useful: true, reply: [["moss", "The hay fever trials need thousands of sneezers: $150M. The bone drug needs a few hundred patients: $100M."]] },
        { q: "What's each one worth if it works?", useful: true, reply: [["moss", "Hay fever: $2B of profit over its patent. The bone drug: $800M. Fewer patients, but no rivals."]] },
        { q: "What makes people sneeze?", useful: false, reply: [["moss", "Pollen. And pepper. And cats."], ["gus", "Doesn't tell us which bet to make."]] },
        { q: "What do our rivals' stock prices look like?", useful: false, reply: [["gus", "That's their business. We're picking between our two drugs."]] },
        { q: "Which drug do you like more?", useful: false, reply: [["moss", "The sneezy one!"], ["gus", "That's a feeling. Ask for what you need to compare them."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What is each drug worth if it works? (patients, price, years of patent left)", critical: true },
            { text: "How likely is each to make it through trials? (success rates, rivals, the science)", critical: true },
            { text: "What does each cost to get there? (trial size, years, cash)", critical: true },
            { text: "What else could change the bet? (rival drugs, partners who'd share the cost)", critical: true },
            { text: "How do we market the winner? (ads, salespeople)", critical: false, coach: [["gus", "That's years away. First pick which one sails."]] },
            { text: "How do we cut lab costs? (cheaper beakers)", critical: false, coach: [["moss", "These beakers are very reasonably priced!"], ["gus", "Small costs. The big question is which bet."]] },
            { text: "How does the immune system work? (biology)", critical: false, coach: [["gus", "Fascinating, but it fits inside 'how likely is it to work.'"]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "How likely is each to make it through trials?", ok: true },
            { text: "What is each drug worth if it works?", partial: true, reply: [["gus", "Fine, but the big prize is what's fooling Moss. Check the odds first."]] },
            { text: "What else could change the bet, like rivals or partners?", reply: [["gus", "That's the last check, once you know which bet looks better."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The bone drug is the better bet, because it's far more likely to work", ok: true },
            { text: "The hay fever pill wins, because its prize is more than twice as big", reply: [["gus", "A big prize with small odds can be worth less than a smaller sure-ish thing."]] },
            { text: "It's a coin flip, so fund whichever is cheaper", reply: [["gus", "It's not a coin flip. Moss just told you the odds are very different."]] },
        ],
    },
    data: {
        card: "Hay fever pill: worth $2B if it works, 1 in 10 chance, $150M of trials. Bone drug: worth $800M if it works, 4 in 10 chance, $100M of trials.",
        options: [
            { text: "Allowing for the odds, the hay fever pill is worth $200M and the bone drug $320M. The bone drug wins.", ok: true },
            { text: "The hay fever pill is worth $2B and the bone drug $800M, so the hay fever pill wins, and easily.", reply: [["gus", "Only if both are sure to work. Nine in ten hay fever pills don't."]] },
            { text: "The bone drug only has a 4 in 10 chance, so it's more likely to fail than to work. Fund neither drug.", reply: [["gus", "Every drug is a long shot. Compare the bets, don't skip them."]] },
        ],
    },
    math: {
        q: "The bone drug is worth $800M if it works, and has a 4 in 10 chance. What is it worth, allowing for the risk?",
        options: [{ text: "$80M" }, { text: "$320M", ok: true }, { text: "$800M" }],
    },
    close: {
        options: [
            {
                text: "Fund the bone drug. Allowing for the odds, it's worth $320M for $100M of trials, while the hay fever pill is worth $200M for $150M. It also leaves $50M spare. The risk is the trial failing anyway, so offer the hay fever pill to a partner.",
                ok: true,
            },
            {
                text: "Fund the hay fever pill. If it works it's worth $2B, more than twice the bone drug, and millions of people sneeze every spring. The risk is that 9 in 10 fail, so run a small trial first and stop it early if the pill isn't working out.",
                reply: [["gus", "Allowing for the odds, it's worth $200M for $150M of trials. The bone drug is the better bet."]],
            },
            {
                text: "Fund neither. Both drugs are more likely to fail than to work, so the $150M is safer kept in the bank for now. The risk is the company having nothing new to sell, so license in a drug that's already been approved somewhere else.",
                reply: [["gus", "Every drug is a long shot. That's the business. The bone drug's odds are worth paying for."]],
            },
        ],
        after: [["moss", "Three hundred and twenty million. Exactly. I love an 'if' with a number on it."], ["gus", "The sneezers will have to wait."]],
    },
    partner: [["moss", "What if the bone drug fails?"], ["wren", "Then we lost $100M on the best bet we had. That's why we pick by odds, not by prize size."]],
    hints: ["Moss is dazzled by the bigger prize.", "Most drugs fail. Multiply the prize by the chance of winning it.", "Then compare each bet with what its trials cost."],
};

const trialLocks: CaseData = {
    id: "trial_locks",
    brief: {
        company: "Pebble Pharma",
        text: "Your client is Pebble Pharma. Its migraine pill is in its last big trial, which needs 2,000 patients, but they're signing up slowly. The patent clock is already ticking, and each month of patent brings in $25M of sales. Patient safety rules can't be touched. The CEO wants a plan.",
    },
    host: "fizz",
    title: "Trial Locks",
    caseType: "Operations",
    prompt: [
        ["fizz", "The trial is slow AND expensive! Biggest cost is paying the trial clinics. I say we pay them less. Problem solved!"],
        ["wren", "Would paying them less make it faster?"],
        ["fizz", "It would make it... cheaper. Faster is a different lever. I see that now."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "get the trial done in fewer months", ok: true },
                { text: "cut what the trial costs to run", reply: [["fizz", "That was my plan!"], ["gus", "Cheaper and slower loses patent months, at $25M each."]] },
                { text: "decide whether to drop the trial for a new drug", reply: [["gus", "The pill is in its last trial. The question is speed, not quitting."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "months saved, each worth $25M in sales", ok: true },
                { text: "the trial's total cost, as low as possible", reply: [["gus", "Cost matters, but each month of delay costs more than most savings."]] },
                { text: "new patients signed up each month", reply: [["gus", "That's a lever, not the prize. Months saved are what pay."]] },
            ],
        },
        {
            label: "Constraint",
            options: [
                { text: "no changes to the trial's safety rules", ok: true },
                { text: "no extra money can be spent", reply: [["gus", "Nobody said that. A month is worth $25M; spending to save months may pay."]] },
                { text: "the trial stays at the clinics it uses today", reply: [["gus", "Nobody said that. Adding clinics may be the fix. Only the safety rules are fixed."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want the trial finished sooner, since each month is worth $25M of patent sales, without changing its safety rules."],
        ["fizz", "Faster, not cheaper. Writing it on my hand."],
    ],
    lanterns: [
        { q: "Why are patients signing up slowly?", useful: true, reply: [["fizz", "Only 20 clinics run the trial, all in big cities. Most migraine patients live far away and won't drive two hours with a headache."]] },
        { q: "How many sign up each month now?", useful: true, reply: [["fizz", "About 50 a month across all 20 clinics. Each one gets two or three."]] },
        { q: "What would one more clinic cost?", useful: true, reply: [["fizz", "About $2M to set up and run. Each new clinic signs up about as many as the old ones."]] },
        { q: "How does a migraine pill work?", useful: false, reply: [["fizz", "It tells your head to stop shouting."], ["gus", "Nice. Doesn't speed up the trial."]] },
        { q: "Can we skip the trial?", useful: false, reply: [["gus", "No trial, no approval, no sales. The trial is the gate."]] },
        { q: "What color should the pill be?", useful: false, reply: [["fizz", "Purple."], ["gus", "Decide that after it's approved."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Where is the bottleneck? (sign-ups, clinic visits, data checks)", critical: true },
            { text: "How do we get more patients in? (more clinics, closer clinics, home visits)", critical: true },
            { text: "What is a month saved worth vs what the fix costs? (patent months, clinic costs)", critical: true },
            { text: "What could go wrong? (safety rules, data quality, rival drugs)", critical: true },
            { text: "How do we pay clinics less? (renegotiate fees)", critical: false, coach: [["fizz", "My favorite!"], ["gus", "Cheaper isn't sooner. It might even be slower."]] },
            { text: "Should we make a migraine app too? (new products)", critical: false, coach: [["gus", "A new business. First get this pill through the lock."]] },
            { text: "How do migraines start? (the science)", critical: false, coach: [["gus", "The science is done. The trial is the problem."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Where is the bottleneck?", ok: true },
            { text: "How do we get more patients in?", partial: true, reply: [["gus", "Probably right, but prove sign-ups are the bottleneck first."]] },
            { text: "What could go wrong?", reply: [["gus", "Check the risks once you have a fix to check."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Sign-ups are the bottleneck, and more clinics near patients would fix it", ok: true },
            { text: "The clinics are too expensive, and paying less would free up money", reply: [["gus", "That's a cost fix for a speed problem."]] },
            { text: "The trial is too big, and fewer patients would finish it sooner", reply: [["gus", "That changes the trial. The safety rules stay as they are."]] },
        ],
    },
    data: {
        card: "20 clinics sign up 50 patients a month. The trial needs 2,000. Each extra clinic costs $2M and signs up about as many as the others. A month of delay costs $25M of protected sales.",
        options: [
            { text: "At 50 a month it takes 40 months. Twenty more clinics, for $40M, would double sign-ups and halve the wait.", ok: true },
            { text: "Clinics cost $2M each, so the cheapest plan is to keep the 20 we have and simply wait the 40 months.", reply: [["gus", "Cheapest on paper. Each of those months costs $25M of patent."]] },
            { text: "Adding clinics costs money, so pay patients to drive the extra miles to the 20 clinics we already have.", reply: [["gus", "With a headache, two hours each way? Bring the clinics to them."]] },
        ],
    },
    math: {
        q: "The trial needs 2,000 patients. More clinics would raise sign-ups from 50 to 100 a month. How many months would that save?",
        options: [{ text: "10 months" }, { text: "20 months", ok: true }, { text: "40 months" }],
    },
    close: {
        options: [
            {
                text: "Add 20 clinics in the towns where patients live. For $40M, sign-ups double to 100 a month, cutting the trial from 40 to 20 months and saving 20 months of patent worth about $500M. The risk is new clinics making mistakes, so train them first.",
                ok: true,
            },
            {
                text: "Pay the 20 clinics 10% less and use the savings to advertise the trial on the radio. That cuts cost and brings in more patients at the same time. The risk is some clinics leaving the trial, so offer them a bonus for every patient instead.",
                reply: [["gus", "Patients aren't missing because nobody heard of it. They live too far from the clinics."]],
            },
            {
                text: "Keep the trial as it is. It finishes in 40 months, and adding clinics would cost $40M for a drug that might still fail. The risk is losing patent time, so file for a longer patent once the pill is approved.",
                reply: [["gus", "$40M to save 20 months worth $25M each is a bargain. And you can't just ask for a longer patent."]],
            },
        ],
        after: [["fizz", "Spend forty to save five hundred. That's my kind of lever."], ["gus", "Faster, not cheaper. It's still on your hand."]],
    },
    partner: [["fizz", "What if the new clinics are slower than the old ones?"], ["wren", "Then we add home visits by nurses too. We'll watch sign-ups every month."]],
    hints: ["Fizz wants cheaper. The CEO wants sooner.", "Find the bottleneck: is it clinics, patients or paperwork?", "What is a month worth, and what does a clinic cost?"],
};

const tollBridge: CaseData = {
    id: "pharma_toll_bridge",
    brief: {
        company: "Bramblegene",
        text: "Your client is Bramblegene. Its new one-time shot cures Wobble Fever, a rare disease that 2,000 people have. Today insurers pay $50K a year per patient to treat it, for life. The shot launches in six months, and the CEO wants your take.",
    },
    host: "quill",
    title: "The Toll Bridge",
    caseType: "Pricing",
    prompt: [
        ["quill", "Should we charge a million dollars? Yes! Should we charge a thousand, so everyone can have it? Also yes!"],
        ["wren", "Who actually pays?"],
        ["quill", "The insurers. They pay the toll so patients can cross. And they're very grumpy about tolls."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "set the price to ask insurers to pay for the shot", ok: true },
                { text: "set the price patients pay at the pharmacy counter", reply: [["gus", "Insurers pay almost all of it. They're the ones we're pricing for."]] },
                { text: "find how to cut what the shot costs to make", reply: [["quill", "It's already cheap to make!"], ["gus", "Making it costs little next to its value. The question is the price."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "money earned, with insurers still agreeing to pay", ok: true },
                { text: "the highest price we can name", reply: [["gus", "If insurers refuse, nobody gets the shot and we earn nothing."]] },
                { text: "the number of shots given in the first month after launch", reply: [["gus", "Nice to have. A price that earns money and gets paid for is the goal."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "before launch, in six months", ok: true },
                { text: "after a year of sales, once we see demand", reply: [["gus", "Insurers need a price before the first shot. That's in six months."]] },
                { text: "this week, before the shot is finished", reply: [["gus", "Launch is in six months. Use the time to get it right."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want the price to ask insurers for the Wobble Fever shot, one that earns money and that they'll still pay, set before launch in six months."],
        ["quill", "Yes! And also... yes."],
    ],
    lanterns: [
        { q: "How long do patients need today's treatment?", useful: true, reply: [["quill", "About 20 more years each, at $50K a year. Every year, forever. Well, for 20 years."]] },
        { q: "What does one shot cost us to make?", useful: true, reply: [["quill", "About $40K. Making it is tricky. Inventing it cost much more."]] },
        { q: "What do insurers worry about?", useful: true, reply: [["quill", "Paying a huge bill all at once. And paying for a cure that stops working in year three."]] },
        { q: "How does the shot work?", useful: false, reply: [["quill", "It fixes the wobble!"], ["gus", "Great science. Doesn't set the price."]] },
        { q: "What do hay fever pills cost?", useful: false, reply: [["gus", "A different disease with lots of rivals. Compare with what Wobble Fever costs today."]] },
        { q: "Can we charge whatever we want?", useful: false, reply: [["quill", "Yes!"], ["gus", "Only if someone pays. Ask what they'd pay."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What is the cure worth to insurers? (treatment costs it ends: the ceiling)", critical: true },
            { text: "What does it cost us? (making each shot, paying back the research: the floor)", critical: true },
            { text: "What will insurers accept? (budgets, paying all at once, proof it lasts)", critical: true },
            { text: "How else could they pay? (pay over years, money back if it stops working)", critical: true },
            { text: "What do other cures cost? (any famous drug price)", critical: false, coach: [["gus", "Other diseases, other value. Start from what this one costs today."]] },
            { text: "How do we sell more shots? (more patients)", critical: false, coach: [["gus", "There are 2,000 patients. The price is the question."]] },
            { text: "How do we make the shot cheaper? (factories)", critical: false, coach: [["quill", "Cheaper shots! Yes!"], ["gus", "Good later. It fits in 'what does it cost us.'"]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What is the cure worth to insurers?", ok: true },
            { text: "What does each shot cost us to make?", partial: true, reply: [["gus", "That's the floor, and it's far below the value. Start with the ceiling."]] },
            { text: "How else could insurers pay for it?", reply: [["gus", "Payment terms come once you know the price range."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The cure saves insurers a lot, so price below that, paid over time", ok: true },
            { text: "Price at what the shot costs to make, plus a fair margin on top", reply: [["gus", "That ignores years of research, and what the cure is worth."]] },
            { text: "Price at the full lifetime cost of the treatment it replaces", reply: [["gus", "Then insurers save nothing by switching. Leave them part of the value."]] },
        ],
    },
    data: {
        card: "Today's treatment: $50K a year for about 20 years per patient. One shot costs $40K to make. Insurers say they can't pay more than $300K at once for any patient.",
        options: [
            { text: "The cure saves insurers $1M a patient, but they can't pay it at once. Price below $1M and spread it out.", ok: true },
            { text: "Insurers can't pay more than $300K at once, so $300K is the highest price we could ever charge.", reply: [["gus", "That's a limit on one payment, not the price. Spread it out."]] },
            { text: "It costs $40K to make, so $100K is already a big profit. Price it there and keep things nice and simple.", reply: [["gus", "That gives away most of what it's worth, and doesn't pay back the research."]] },
        ],
    },
    math: {
        q: "Insurers pay $50K a year for about 20 years to treat each patient today. What does that add up to?",
        options: [{ text: "$100K" }, { text: "$1M", ok: true }, { text: "$10M" }],
    },
    close: {
        options: [
            {
                text: "Ask $600K per patient, paid as $120K a year for five years, with money back if the cure stops working. It saves insurers $400K against today's $1M, and each payment stays under $300K. The risk is insurers still saying no, so start with the biggest one.",
                ok: true,
            },
            {
                text: "Ask $1M per patient, the full cost of today's treatment, because the cure is worth exactly that to insurers. Paid up front, it brings in $2B from 2,000 patients. The risk is pushback, so offer a small discount to the first insurers who sign.",
                reply: [["gus", "Insurers save nothing at $1M, and they can't pay it all at once."]],
            },
            {
                text: "Ask $100K per patient. It costs $40K to make, so we still earn $60K each, and insurers will say yes right away because it's far below today's costs. The risk is a thin margin, so ask for a higher price in a few years.",
                reply: [["gus", "That leaves most of the value on the table, and prices rarely go up later."]],
            },
        ],
        after: [["quill", "Six hundred thousand, five payments, money back if it wobbles. Yes!"], ["gus", "Finally, a yes I agree with."]],
    },
    partner: [["quill", "What if the cure stops working after ten years?"], ["wren", "Then the insurer already paid less than ten years of the old treatment. They still win."]],
    hints: ["Quill says yes to every price.", "What does the cure save insurers? That's the ceiling.", "Insurers can't pay $300K at once. Can they pay over time?"],
};

const patentCliff: CaseData = {
    id: "patent_cliff",
    brief: {
        company: "Mergeworth Medicines",
        text: "Your client is Mergeworth Medicines. Its sleep pill earns $1B of profit a year, but its patent runs out in 2 years, and then copycat generics will take most of its sales. Fernleaf Bio, a small drug company, is for sale at $4B, and the CEO is keen. The board wants your view first.",
    },
    host: "duke",
    title: "The Patent Cliff",
    caseType: "M&A",
    prompt: [
        ["duke", "Fernleaf Bio! Shiny labs! A drug in its last trial! Four billion dollars! I've already ordered the cake."],
        ["wren", "What happens if the drug fails its trial?"],
        ["duke", "Then the cake would be... less festive."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether buying Fernleaf Bio for $4B is a good deal", ok: true },
                { text: "find how to stop generics copying the sleep pill", reply: [["gus", "Patents end. That's the rule. The question is the deal."]] },
                { text: "find the biggest drug company Mergeworth could afford to buy", reply: [["duke", "Bigger is shinier!"], ["gus", "We were asked about one company at one price."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "whether Fernleaf is worth more to us than the $4B", ok: true },
                { text: "whether Fernleaf replaces the whole $1B of lost profit", reply: [["gus", "Nice if it does, but a deal can be good without filling the whole hole."]] },
                { text: "how many drugs Mergeworth owns after the deal", reply: [["gus", "Counting drugs isn't value. Compare worth with price."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "before the patent ends in 2 years", ok: true },
                { text: "after Fernleaf's trial results come in", reply: [["duke", "Then everyone will want it!"], ["gus", "The price would jump. We decide now."]] },
                { text: "over the next 10 years", reply: [["gus", "The cliff is 2 years away. That's the clock."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether buying Fernleaf Bio for $4B is worth it, before the sleep pill's patent ends in 2 years."],
        ["duke", "And whether I can keep the cake."],
    ],
    lanterns: [
        { q: "How likely is Fernleaf's drug to pass its trial?", useful: true, reply: [["duke", "My scientists say 60%. Last trials are kinder than first ones."]] },
        { q: "What is the drug worth if it's approved?", useful: true, reply: [["duke", "About $5B of profit over its patent. It treats sore joints, and lots of people have those."]] },
        { q: "What would we add that Fernleaf can't do alone?", useful: true, reply: [["duke", "Our salespeople already visit every joint doctor. They'd sell it faster. Worth about $500M more."]] },
        { q: "Why is Fernleaf's lab so shiny?", useful: false, reply: [["duke", "Polish. Lots of polish."], ["gus", "Shiny isn't value."]] },
        { q: "Can we make the sleep pill's patent longer?", useful: false, reply: [["gus", "No. The clock runs out, and generics sail in. That's why we're here."]] },
        { q: "What flavor is the cake?", useful: false, reply: [["duke", "Lemon."], ["gus", "Ask about the deal, not dessert."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What is Fernleaf worth on its own? (the drug's value, its chance of passing)", critical: true },
            { text: "What can we add? (our salespeople, our factories: the synergies)", critical: true },
            { text: "Is the $4B price below that? (worth vs price, how to pay)", critical: true },
            { text: "Does it help the cliff? (timing of launch, other options to fill the gap)", critical: true },
            { text: "How shiny is Fernleaf's lab? (buildings, equipment)", critical: false, coach: [["duke", "Very!"], ["gus", "Buildings aren't why anyone buys a drug company."]] },
            { text: "How do we stop generics? (lawsuits, lobbying)", critical: false, coach: [["gus", "The patent ends. Plan for it instead of fighting it."]] },
            { text: "What should we name the merged company? (branding)", critical: false, coach: [["gus", "Decide whether to buy before you print the logo."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What is Fernleaf worth on its own?", ok: true },
            { text: "Is the $4B price below that?", partial: true, reply: [["gus", "That's the test, but you need the worth before you can compare."]] },
            { text: "Does it help with the patent cliff?", reply: [["gus", "Only matters if the deal is worth doing. Value first."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "With trial risk, $4B is too much, unless part is paid only if it works", ok: true },
            { text: "The drug is worth $5B if approved, so paying $4B for it is a bargain", reply: [["gus", "Only if it passes. There's a 40% chance it doesn't."]] },
            { text: "Any deal is good, because the patent cliff is coming in 2 years", reply: [["gus", "Panic is how people overpay. The cliff doesn't change what Fernleaf is worth."]] },
        ],
    },
    data: {
        card: "Fernleaf's drug: worth $5B if approved, 60% chance. Our salespeople add $500M of value if it's approved. Fernleaf's owners want $4B.",
        options: [
            { text: "Allowing for the odds it's worth about $3.3B to us, below $4B. Pay part only if the drug passes.", ok: true },
            { text: "With our salespeople it's worth $5.5B, so $4B leaves $1.5B of value. Buy it today, before rivals do.", reply: [["gus", "That's if it passes. Multiply by the 60% chance first."]] },
            { text: "It's worth less than $4B, so walk away and let the sleep pill fall off the cliff.", reply: [["gus", "Walking away leaves the cliff. Change how you pay instead."]] },
        ],
    },
    math: {
        q: "Mergeworth pays $2.5B now and $1.5B more only if the drug passes (a 60% chance). Allowing for the odds, what does it expect to pay?",
        options: [{ text: "$3.1B" }, { text: "$3.4B", ok: true }, { text: "$4B" }],
    },
    close: {
        options: [
            {
                text: "Buy Fernleaf, but not for $4B up front. Offer $2.5B now and $1.5B more if the drug passes. That's about $3.4B expected, close to its $3.3B risk-adjusted worth, and Fernleaf still gets $4B if it works. The risk is Fernleaf saying no, so ask early.",
                ok: true,
            },
            {
                text: "Buy Fernleaf for the full $4B today. The drug is worth $5B, plus $500M from our salespeople, so we make $1.5B and fill most of the $1B profit gap. The risk is a rival bidding more, so sign before the trial results are out.",
                reply: [["gus", "Those numbers assume the drug passes. Four times in ten it doesn't."]],
            },
            {
                text: "Don't buy Fernleaf. It's worth about $3.3B allowing for the odds, less than the $4B asked. Instead cut costs by $1B a year to protect profit after the cliff. The risk is fewer new drugs later, so restart research once the cuts are done.",
                reply: [["gus", "Cutting can't replace a pipeline. A better price beats walking away."]],
            },
        ],
        after: [["duke", "Pay if it works. Like a cake I only pay for if it's delicious."], ["gus", "That's... actually exactly right."]],
    },
    partner: [["duke", "What if Fernleaf wants all $4B up front?"], ["wren", "Then we walk. At that price we'd pay for a 100% chance and only get 60%."]],
    hints: ["The Duke loves shiny things. Drugs in trials can fail.", "Multiply what the drug is worth by its chance of passing.", "Could Mergeworth pay part of the price only if it works?"],
};

export const world: WorldDef = {
    id: "pharma",
    placeDefs: {
        pharma: {
            id: "pharma",
            bg: "room_industry_pharma",
            title: "Pillwater HQ",
            wrenX: 240,
            gusX: 400,
            host: { speaker: "helga", key: "char_helga_closed", x: 1000 },
            formulas: true,
            props: [],
        },
        discovery_spring: {
            id: "discovery_spring",
            bg: "room_pharma_discovery_spring",
            title: "Discovery Spring",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "moss", key: "char_moss_closed", x: 1040 },
            caseId: "discovery_spring",
            props: [],
            doneLines: [["moss", "The bone drug has sailed. Four in ten. I've stopped rounding it to five."]],
        },
        trial_locks: {
            id: "trial_locks",
            bg: "room_pharma_trial_locks",
            title: "Trial Locks",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "fizz", key: "char_fizz_closed", x: 1040 },
            caseId: "trial_locks",
            props: [],
            doneLines: [["fizz", "Forty clinics, a hundred patients a month. The gates are opening twice as fast."]],
        },
        pharma_toll_bridge: {
            id: "pharma_toll_bridge",
            bg: "room_pharma_toll_bridge",
            title: "The Toll Bridge",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "quill", key: "char_quill_closed", x: 1040 },
            caseId: "pharma_toll_bridge",
            props: [],
            doneLines: [["quill", "Three insurers signed! I said yes to all of them. That was the right yes."]],
        },
        patent_cliff: {
            id: "patent_cliff",
            bg: "room_pharma_patent_cliff",
            title: "The Patent Cliff",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "duke", key: "char_duke_closed", x: 1040 },
            caseId: "patent_cliff",
            props: [],
            doneLines: [["duke", "Fernleaf said yes. The cake is on hold until the trial. A delicious kind of waiting."]],
        },
    },
    cases: { discovery_spring: discoverySpring, trial_locks: trialLocks, pharma_toll_bridge: tollBridge, patent_cliff: patentCliff },
    rooms: ["world_pharma_map", "pharma_discovery_spring", "pharma_trial_locks", "pharma_toll_bridge", "pharma_patent_cliff"],
    industry: "pharma",
    name: "Pillwater Valley",
    tagline: "The Pipeline: lab, trials, toll bridge, cliff",
    map: "room_world_pharma_map",
    hq: "pharma",
    places: ["discovery_spring", "trial_locks", "pharma_toll_bridge", "patent_cliff"],
    areas: {
        pharma: {
            what: "Helga's red-roofed house on the riverbank",
            label: [1460, 600],
            outline: [[1125, 548], [1310, 548], [1310, 632], [1125, 632]],
        },
        discovery_spring: {
            what: "the glass labs where every drug starts as an idea",
            label: [230, 330],
            outline: [[20, 405], [445, 400], [450, 485], [200, 500], [20, 475]],
        },
        trial_locks: {
            what: "three lock gates: the clinical trials",
            label: [600, 400],
            outline: [[930, 318], [1490, 338], [1350, 420], [1060, 500], [1140, 690], [1120, 750], [760, 760], [700, 620], [280, 530], [740, 455], [1080, 380]],
        },
        pharma_toll_bridge: {
            what: "the toll bridge, where insurers decide what they'll pay",
            label: [1100, 960],
            outline: [[770, 830], [1440, 728], [1530, 755], [1530, 800], [800, 885]],
        },
        patent_cliff: {
            what: "the waterfall where the patent runs out",
            label: [1740, 430],
            outline: [[1560, 530], [1905, 500], [1920, 960], [1640, 905], [1580, 760]],
        },
    },
    intro: [
        ["helga", "Wren! Gus! Welcome to Pillwater Valley. I'm Dr. Helga. I keep count of the boats."],
        ["helga", "Every boat on this river is a new medicine. They launch up at the spring, and they sail down The Pipeline to the sea."],
        ["gus", "That's a lot of boats up there."],
        ["helga", "Thousands of ideas start at the spring. Gates along the river stop the ones that don't work. About one in ten that start trials reaches the pharmacy."],
        ["helga", "So the few winners have to pay for all the losers. And they have to do it fast."],
        ["wren", "Why fast?"],
        ["helga", "The patent. It's a clock. While it runs, nobody can copy your medicine. When it stops, the river ends in a cliff."],
        ["helga", "Okafor sails in at sundown, looking for a river to invest in. Every stop is stuck. Start at the spring and float down."],
    ],
    lessons: {
        discovery_spring: [
            ["moss", "The top of The Pipeline! Every boat starts here as an idea in a beaker."],
            ["moss", "Most of them sink. So a drug isn't worth its prize. It's worth its prize times its chance of getting there."],
            ["gus", "Worth if it wins, times the chance it wins."],
            ["moss", "That's called risk-adjusted value. I could hug it."],
        ],
        trial_locks: [
            ["fizz", "The Trial Locks! Three gates. Each one tests the drug on more people: a few, then hundreds, then thousands."],
            ["fizz", "Each gate takes years and costs more than the last. And the patent clock started back at the spring."],
            ["gus", "So every month in the locks is a month less to sell it with no copycats."],
            ["fizz", "Exactly. Here, slow is expensive."],
        ],
        pharma_toll_bridge: [
            ["quill", "You made it through the locks! The drug is approved. Now it has to cross the Toll Bridge."],
            ["quill", "Patients rarely pay the whole price. Insurers do. They decide which medicines they'll pay for, and how much."],
            ["gus", "So the price has to make sense to the insurer, not just to us."],
            ["quill", "Yes! Price it by what it's worth to them, and they open the gate."],
        ],
        patent_cliff: [
            ["duke", "The end of the river. The Patent Cliff. Lovely view. Terrible fall."],
            ["duke", "When a patent ends, anyone can copy the pill. Those grey boats down there are generics, sold for pennies."],
            ["gus", "So sales fall off the cliff, and you need new boats coming down the river before then."],
            ["duke", "Or you buy someone else's boat. Which is my favorite hobby."],
        ],
    },
    ready: [
        ["helga", "Every stop on the river is moving again! And there's Okafor's boat at the dock."],
        ["gus", "Click Helga when you're ready to pitch the whole Pipeline."],
    ],
    finale: {
        title: "Sundown at the Dock",
        intro: [
            ["narrator", "The sun sets on the river. A sleek boat bumps the dock. Okafor steps off with a spreadsheet."],
            ["okafor", "Four stops on the river. One sentence each. Then tell me the exit."],
        ],
        steps: [
            {
                caseId: "discovery_spring",
                ask: [["okafor", "The spring. Which of Sniffle's drugs gets the money?"]],
                options: [
                    { text: "The bone drug: a 4 in 10 shot worth $320M, for $100M of trials.", ok: true },
                    { text: "The hay fever pill: a $2B prize, the biggest on the river.", reply: [["okafor", "And the odds?"], ["gus", "One in ten. That makes it $200M."]] },
                    { text: "Neither. Both are more likely to fail than to work.", reply: [["okafor", "Then there's no river."], ["gus", "Every drug is a long shot. Pick the best bet."]] },
                ],
            },
            {
                caseId: "trial_locks",
                ask: [["okafor", "The locks. Why fund Pebble's trial clinics?"]],
                options: [
                    { text: "$40M of new clinics saves 20 months of patent, worth $500M.", ok: true },
                    { text: "Paying clinics less makes the trial cheaper.", reply: [["okafor", "Cheaper and slower?"], ["gus", "Each slow month costs $25M."]] },
                    { text: "A smaller trial finishes sooner.", reply: [["okafor", "And breaks the rules."], ["gus", "The safety rules stay."]] },
                ],
            },
            {
                caseId: "pharma_toll_bridge",
                ask: [["okafor", "The bridge. How does Bramblegene get paid?"]],
                options: [
                    { text: "$600K a patient over five years, money back if the cure fails.", ok: true },
                    { text: "$1M a patient up front, the full lifetime cost.", reply: [["okafor", "Insurers can't pay that at once."], ["gus", "And they save nothing."]] },
                    { text: "$100K a patient, so insurers say yes fast.", reply: [["okafor", "Fast and cheap."], ["gus", "It gives away most of the value."]] },
                ],
            },
            {
                caseId: "patent_cliff",
                ask: [["okafor", "The cliff. Should Mergeworth buy Fernleaf?"]],
                options: [
                    { text: "Yes: $2.5B now, $1.5B more only if the drug passes.", ok: true },
                    { text: "Yes: the full $4B today, before anyone else bids.", reply: [["okafor", "For a 60% chance?"], ["gus", "That's paying for a sure thing."]] },
                    { text: "No: cut $1B of costs instead.", reply: [["okafor", "Then what comes down the river next?"]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole Pipeline together?",
            options: [
                { text: "Most drugs fail, so the few winners must pay for all the losers before the patent clock runs out.", ok: true },
                { text: "Drugs cost little to make, so every drug that reaches the pharmacy is pure profit.", reply: [["okafor", "And the thousand boats that sank?"], ["helga", "Someone paid for every one of them."]] },
                { text: "The only gate that matters is approval. After that the money flows forever.", reply: [["okafor", "Until the cliff."], ["duke", "It's a very steep cliff."]] },
            ],
        },
        outro: [
            ["okafor", "Odds, speed, price, and a plan for the cliff. That's an exit I like."],
            ["narrator", "Down the river, the lock gates swing open one by one, and a little capsule boat sails all the way to the sea."],
            ["helga", "Pillwater Valley is flowing! Come back any time. There are always new boats at the spring."],
        ],
    },
};
