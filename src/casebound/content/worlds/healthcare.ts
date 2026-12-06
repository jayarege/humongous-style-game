import type { CaseData } from "../../types";
import type { WorldDef } from "../worldTypes";

/**
 * Bandage Bay, the Healthcare world. Its quirk: the patient who gets the care, the doctor who chooses it and the
 * insurer who pays for it are three different people. So the map is the Patient Path, a winding road through a
 * seaside town that a patient walks stop by stop, while the money comes from somewhere else entirely: the Premium
 * Palace at the top of the hill, piping it down to everyone. One case per stop: Corner Clinic (pricing), Plumtree
 * General (operations and cost), the Border Docks (market entry; moved in from the Undercase, its place and case stay
 * in places.ts and cases.ts), the Premium Palace (investment). Cases are original, written for the game.
 */

const cornerClinic: CaseData = {
    id: "corner_clinic",
    brief: {
        company: "Quillside Clinics",
        text: "Your client is Quillside Clinics, a group of family doctors' clinics. Its biggest insurer, Bluepeak, pays $100 per visit today. Bluepeak has offered instead to pay a flat $380 per patient per year, whether the patient visits or not. Quillside must answer within 3 months. The head doctor has asked whether to take the deal.",
    },
    host: "quill",
    title: "The Corner Clinic",
    caseType: "Pricing",
    prompt: [
        ["quill", "Bluepeak wants to pay us $380 a year per patient, even if they never come in! Free money? Or a trap?"],
        ["wren", "How often do patients come in now?"],
        ["quill", "Lots. Mostly sniffles. I've drawn a chart of my feelings about it."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether to take Bluepeak's flat fee instead of pay per visit", ok: true },
                { text: "find how to get Bluepeak to pay more for every single visit we see", reply: [["gus", "Bluepeak made its offer. The question is yes or no to the flat fee."]] },
                { text: "decide whether to stop taking Bluepeak's patients altogether", reply: [["quill", "But I like them! They bring me drawings!"], ["gus", "Nobody asked about leaving. Stay on the deal."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit from Bluepeak's patients, with care as good or better", ok: true },
                { text: "revenue from Bluepeak's patients, as high as it can go each year", reply: [["gus", "Revenue is half of it. Fewer visits also cost less."]] },
                { text: "the number of patient visits each doctor can fit into a day", reply: [["gus", "Under a flat fee, more visits isn't the goal. Profit is."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "an answer within 3 months", ok: true },
                { text: "an answer by next week", reply: [["gus", "She has 3 months. Use them."]] },
                { text: "an answer within the next year or two", reply: [["quill", "Bluepeak won't wait that long!"], ["gus", "Listen for the deadline."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to know whether to take Bluepeak's flat fee instead of pay per visit, judged on profit with care as good or better, and you need an answer within 3 months."],
        ["quill", "Yes. Updating my feelings chart."],
    ],
    lanterns: [
        { q: "How often do Bluepeak patients visit?", useful: true, reply: [["quill", "Four times a year on average. One of those is usually a sniffle a phone call could fix."]] },
        { q: "What does a visit cost us to run?", useful: true, reply: [["quill", "About $70. Doctor time, a nurse, the room, the paper gowns."]] },
        { q: "What about our sickest patients?", useful: true, reply: [["quill", "A few come in every month. If they get sicker, a flat fee doesn't grow with them."]] },
        { q: "How many doctors work here?", useful: false, reply: [["gus", "Headcount won't tell you whether the deal pays."]] },
        { q: "Do other clinics like Bluepeak?", useful: false, reply: [["quill", "Dr. Moss says they send nice cards."], ["gus", "Gossip. The numbers decide this."]] },
        { q: "Should we just take it?", useful: false, reply: [["quill", "You tell me!"], ["gus", "Ask what you need to find out, not for a yes."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What do we earn today? (visits per patient, the visit price, cost per visit)", critical: true },
            { text: "What would we earn on the flat fee? (the yearly fee, visits we'd still need)", critical: true },
            { text: "Can we keep patients well with fewer visits? (nurse calls, check-ups, prevention)", critical: true },
            { text: "What could go wrong? (very sick patients, flu season, care getting worse)", critical: true },
            { text: "Should we open more clinics? (new towns, more doctors)", critical: false, coach: [["gus", "Growth is another day. Today it's one deal with Bluepeak."]] },
            { text: "How do we get Bluepeak to raise the visit price? (negotiate)", critical: false, coach: [["gus", "They offered a flat fee or the old way. Compare those two."]] },
            { text: "Which new medical machines should we buy? (equipment)", critical: false, coach: [["quill", "A shiny X-ray?"], ["gus", "Not what Bluepeak's deal is about."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What do we earn today?", ok: true },
            { text: "What would we earn on the flat fee?", partial: true, reply: [["gus", "You'll need today's number to compare it with. Start there."]] },
            { text: "What could go wrong?", reply: [["gus", "Risks come once you know whether the deal pays."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "The flat fee pays more if easy visits become cheaper care", ok: true },
            { text: "The flat fee is less than four visits, so it can only pay less", reply: [["gus", "Only if visits stay the same. Fewer visits mean lower costs too."]] },
            { text: "Take it: money for patients who never visit is free money", reply: [["gus", "Not for the very sick ones. The fee doesn't grow when they need more."]] },
        ],
    },
    data: {
        card: "Today a patient visits 4 times a year at $100 a visit, and each visit costs $70 to run. A nurse phone call costs $10, and could replace one visit in four.",
        options: [
            { text: "Today a patient makes $120 profit a year. With calls on the flat fee, about $160. It pays if we change how we work.", ok: true },
            { text: "Four visits bring in $400 and the flat fee is $380, so the deal loses $20 on every single patient. Say no.", reply: [["gus", "That's revenue. Fewer visits also cost less. Compare profit."]] },
            { text: "With a flat fee, every visit is a cost. Replace all the visits with phone calls and keep almost the whole $380.", reply: [["gus", "Skip needed care and people get sicker, then land in the hospital. Cut the easy visits only."]] },
        ],
    },
    math: {
        q: "On the flat fee of $380, a patient makes 3 visits at $70 each, plus one $10 nurse call. What's the profit per patient?",
        options: [{ text: "$120" }, { text: "$160", ok: true }, { text: "$170" }],
    },
    close: {
        options: [
            {
                text: "Take the flat fee. A patient makes $120 profit today; with nurse calls replacing one visit in four, about $160. Patients get care sooner, too. The risk is very sick patients costing more, so ask Bluepeak to cover costs above a limit, and start at one clinic.",
                ok: true,
            },
            {
                text: "Turn it down. Four visits bring in $400 a year and the flat fee is only $380, so Quillside would lose $20 on every patient. The risk is upsetting Bluepeak, our biggest insurer, so offer to talk about a flat fee again next year, once we know more.",
                reply: [["gus", "That compares revenue, not profit. Fewer visits also cost less."]],
            },
            {
                text: "Take the flat fee and cut visits to one a year, so a patient costs $70 and earns about $310 profit. Phone calls cover the rest. The risk is unhappy patients, so add a phone line for anything urgent and a yearly check-up reminder.",
                reply: [["gus", "Cutting needed care makes people sicker, and a sick patient costs far more. Cut the easy visits only."]],
            },
        ],
        after: [["quill", "Fewer sniffle visits, more phone calls, and more money."], ["wren", "And patients who stay well."], ["quill", "My feelings chart is all smiley faces now."]],
    },
    partner: [["quill", "What if flu season hits and everybody comes in at once?"], ["wren", "That's why we ask Bluepeak to cover costs above a limit."]],
    hints: ["Quill is comparing $380 with four visits.", "Compare profit, not revenue. What does a visit cost to run?", "On a flat fee, a visit nobody needed is money saved."],
};

const hospitalWard: CaseData = {
    id: "hospital_ward",
    brief: {
        company: "Plumtree General",
        text: "Your client is Plumtree General, a 200-bed hospital. Every bed is full and there is a waiting list, yet its profit has halved this year. Insurers pay it a flat amount for each patient's stay, however many days it lasts. The CEO wants profit back to last year's level by next year, and has asked why it fell.",
    },
    host: "plum",
    title: "Plumtree General",
    caseType: "Operations and cost",
    prompt: [
        ["plum", "Every bed is full! There's a queue in the car park! And somehow the money's gone! Is it hiding under the beds?"],
        ["wren", "Full beds, and less money. Interesting."],
        ["plum", "Interesting is not the word. The word is 'help'."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "find why profit fell with every bed full, and how to fix it", ok: true },
                { text: "find how to get more patients to come to the hospital", reply: [["gus", "There's already a waiting list. Patients aren't the problem."]] },
                { text: "decide whether to build more beds for the waiting list", reply: [["plum", "Ooh, a new wing!"], ["gus", "A fix before a diagnosis. And beds cost a fortune."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "profit, back to last year's level", ok: true },
                { text: "how full the beds are each night", reply: [["gus", "They're full already and profit still fell. Fullness isn't the goal."]] },
                { text: "patient happiness scores", reply: [["gus", "Important, but the CEO asked about profit."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "by next year", ok: true },
                { text: "by the end of this month", reply: [["gus", "The CEO said next year. Don't rush the diagnosis."]] },
                { text: "within the next ten years", reply: [["plum", "Ten years? I'll be a patient by then!"], ["gus", "Next year."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So every bed is full but profit halved, and you want to know why, and how to get it back to last year's level by next year."],
        ["plum", "Yes. And whether the money is under the beds."],
        ["wren", "It isn't."],
    ],
    lanterns: [
        { q: "Did revenue or costs change?", useful: true, reply: [["plum", "Revenue's down. We treated fewer patients than last year. Costs barely moved."]] },
        { q: "How long do patients stay?", useful: true, reply: [["plum", "Longer than before. Lots are well enough to go, but they wait days for a care-home place."]] },
        { q: "How do insurers pay us?", useful: true, reply: [["plum", "A flat amount per stay. Day two or day six, same money."]] },
        { q: "How many nurses do we have?", useful: false, reply: [["gus", "Staffing matters, but it isn't what changed."]] },
        { q: "What's the hospital food like?", useful: false, reply: [["plum", "Beige."], ["gus", "Not why profit fell."]] },
        { q: "Should we build a new wing?", useful: false, reply: [["gus", "That's a fix. We haven't found the problem yet."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "Is it revenue or costs? (patients treated, payment per stay vs staff, buildings)", critical: true },
            { text: "Why are fewer patients getting through? (length of stay, discharge delays)", critical: true },
            { text: "What does each extra day cost us? (cost per bed-day vs the flat payment)", critical: true },
            { text: "Is it the market or just us? (are other hospitals' stays longer too?)", critical: true },
            { text: "Should we build more beds? (a new wing)", critical: false, coach: [["gus", "Beds cost the same whether they're used or not. Fix the flow first."]] },
            { text: "How do we cut nurse pay? (wages, hours)", critical: false, coach: [["gus", "Costs barely moved. And tired nurses don't make anyone leave faster."]] },
            { text: "Should we advertise the hospital? (billboards)", critical: false, coach: [["plum", "With my face on it?"], ["gus", "There's a waiting list. Ads won't help."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "Is it revenue or costs?", ok: true },
            { text: "Why are fewer patients getting through?", partial: true, reply: [["gus", "Good hunch. But first check which side of the equation moved."]] },
            { text: "What does each extra day cost us?", reply: [["gus", "You don't know extra days are the problem yet."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "Stays got longer, so fewer patients get through each bed", ok: true },
            { text: "Insurers cut what they pay the hospital for each stay this year", reply: [["gus", "Nothing says the payment changed. Plum said fewer patients."]] },
            { text: "Staff costs rose, so the hospital should cut staff", reply: [["gus", "Plum said costs barely moved. Revenue fell."]] },
        ],
    },
    data: {
        card: "The average stay rose from 4 days to 5. One patient in five is well enough to leave but waits for a care-home place. Insurers pay $10,000 a stay; a bed-day costs $1,500.",
        options: [
            { text: "Each extra day costs $1,500 and earns nothing, and it blocks a bed a new patient needs. Fix the waiting.", ok: true },
            { text: "Stays got longer, so the fix is to ask the insurers to pay per day instead of per stay from now on.", reply: [["gus", "Insurers set the payment. Plum can fix the stays faster than the contract."]] },
            { text: "One patient in five is waiting, so add more beds to clear the waiting list and stop turning people away.", reply: [["gus", "New beds cost the same full or empty. Free up the ones you have."]] },
        ],
    },
    math: {
        q: "An insurer pays $10,000 for a stay, and a bed-day costs $1,500. What's the profit on a 5-day stay?",
        options: [{ text: "$2,500", ok: true }, { text: "$4,000" }, { text: "$8,500" }],
    },
    close: {
        options: [
            {
                text: "Profit halved because stays grew from 4 days to 5, and insurers pay the same per stay. Get well patients out faster with a care-home team and weekend discharges, which frees beds for the waiting list. The risk is sending people home too soon, so track who comes back.",
                ok: true,
            },
            {
                text: "Profit halved because the hospital is too small for its waiting list. Build a new wing so more patients can be treated and the queue clears. The risk is the cost of building, so borrow over 20 years to spread the payments out, and open it ward by ward as it fills.",
                reply: [["gus", "The beds are full of patients who could leave. A new wing would fill up the same way, at a huge fixed cost."]],
            },
            {
                text: "Profit halved because staff costs are too high for a hospital this full. Cut nurse hours by 10% across every ward to bring costs back down. The risk is tired nurses, so hire cheaper temporary staff for busy weekends and holidays.",
                reply: [["gus", "Costs barely moved. Revenue fell because fewer patients got through."]],
            },
        ],
        after: [["plum", "A care-home team! Weekend discharges! The car park queue is moving!"], ["gus", "Same beds, more patients."], ["plum", "I'm going to hug a bed."]],
    },
    partner: [["plum", "What if the care homes are full too?"], ["wren", "Then we partner with one, or send nurses to patients' homes. Any bed is cheaper than ours."]],
    hints: ["The beds are full, but the money isn't.", "Insurers pay per stay. What happens when a stay gets longer?", "Who is in the beds, and do they still need to be?"],
};

const premiumPalace: CaseData = {
    id: "premium_palace",
    brief: {
        company: "Bluepeak Health",
        text: "Your client is Bluepeak Health, an insurer. A startup offers a coaching program that helps members at risk of diabetes eat better and walk more, for $500 per member. The CEO, Duke Mergeworth, wants to know within 6 months whether Bluepeak should pay for it: does it save more than it costs?",
    },
    host: "duke",
    title: "The Premium Palace",
    caseType: "Investment (break-even)",
    prompt: [
        ["duke", "A startup wants $500 a member to teach people to eat salad and walk around the block. Salad! For money!"],
        ["wren", "And if they don't eat the salad?"],
        ["duke", "Some get diabetes. Then I pay their doctors' bills. Forever. Or until they switch insurers."],
    ],
    objective: [
        {
            label: "Goal",
            options: [
                { text: "decide whether Bluepeak should pay for the coaching program", ok: true },
                { text: "find how Bluepeak can sign up more new members this year", reply: [["gus", "Growth is another question. Duke asked about one program."]] },
                { text: "decide whether Bluepeak should build its own coaching app", reply: [["duke", "I can't even work my phone."], ["gus", "Build or buy comes after we know it pays at all."]] },
            ],
        },
        {
            label: "Metric",
            options: [
                { text: "whether the savings beat the $500 per member", ok: true },
                { text: "how many at-risk members sign up for the program", reply: [["gus", "Every sign-up costs money. Does it save more than it costs?"]] },
                { text: "how happy members feel about Bluepeak's service", reply: [["duke", "Happy is lovely. Cheap is lovelier."], ["gus", "He asked whether it pays for itself."]] },
            ],
        },
        {
            label: "Timeframe",
            options: [
                { text: "a decision within 6 months", ok: true },
                { text: "a decision by Friday", reply: [["gus", "He said 6 months. Take the time to get it right."]] },
                { text: "savings over the next 20 years", reply: [["gus", "That's a guess at how long savings last. He needs a decision within 6 months."]] },
            ],
        },
    ],
    restate: [
        ["wren", "So you want to decide within 6 months whether to pay $500 a member for the coaching, and the test is whether the savings beat the cost."],
        ["duke", "Precisely. And whether salad is a scam."],
    ],
    lanterns: [
        { q: "What does a member with diabetes cost us?", useful: true, reply: [["duke", "About $5,000 more a year. Doctor visits, medicine, supplies. Every year."]] },
        { q: "Does the program actually work?", useful: true, reply: [["duke", "Out of 100 at-risk members, about 10 would get diabetes in the next few years. It stops about half of those."]] },
        { q: "How long do members stay with Bluepeak?", useful: true, reply: [["duke", "Job-plan members switch when they switch jobs, every couple of years. Senior-plan members stay for ages."]] },
        { q: "How does diabetes work?", useful: false, reply: [["gus", "Important, but the question is whether the program pays."]] },
        { q: "Who pays for the salad?", useful: false, reply: [["duke", "The members. I'm not made of lettuce."], ["gus", "Not our cost, then."]] },
        { q: "Is the startup's office nice?", useful: false, reply: [["duke", "Beanbags. Everywhere."], ["gus", "That won't tell you what it saves."]] },
    ],
    board: {
        title: "Build the Board",
        instruction: "Pick 3 or 4 buckets. Each one should be a question.",
        min: 3,
        max: 4,
        buckets: [
            { text: "What does the program cost? (price per member, who joins, who finishes)", critical: true },
            { text: "What does it save? (cases prevented, cost of each case per year)", critical: true },
            { text: "Who's still a member when the savings arrive? (job plans vs the senior plan)", critical: true },
            { text: "How should we buy it? (which members first, paying only for results)", critical: true },
            { text: "Should we charge at-risk members more? (premiums)", critical: false, coach: [["gus", "That's pricing, and often not allowed. The question is the program."]] },
            { text: "How big is the coaching app market? (startups, growth)", critical: false, coach: [["gus", "We're buying the program, not selling it."]] },
            { text: "How do we pay hospitals less? (contracts)", critical: false, coach: [["duke", "Always a good idea."], ["gus", "Another day. Stay on this program."]] },
        ],
    },
    start: {
        question: "Which bucket do you start with?",
        options: [
            { text: "What does it save?", ok: true },
            { text: "Who's still a member when the savings arrive?", partial: true, reply: [["gus", "Crucial, but first find out how big the savings are."]] },
            { text: "How should we buy it?", reply: [["gus", "Whether comes before how."]] },
        ],
    },
    hypothesis: {
        question: "What's your hypothesis?",
        options: [
            { text: "It pays back, but only for members who stay long enough", ok: true },
            { text: "Prevention always saves money, so pay for every member", reply: [["gus", "Only if the savings arrive before the member leaves."]] },
            { text: "$500 is a lot for salad advice, so it can't pay back", reply: [["gus", "One case of diabetes costs $5,000 a year. Do the math first."]] },
        ],
    },
    data: {
        card: "Coaching 100 members costs $50,000 and prevents 5 cases of diabetes, each costing Bluepeak $5,000 a year. Job-plan members stay about 2 years. Senior-plan members stay about 8.",
        options: [
            { text: "It pays back in about 2 years. Job-plan members leave around then, so start with senior members, who stay 8.", ok: true },
            { text: "It saves $25,000 a year per 100 members, so offer it to every at-risk member right away, whatever their plan.", reply: [["gus", "Job-plan members leave at about 2 years, just as it breaks even. The next insurer gets the savings."]] },
            { text: "Only 5 in 100 members avoid diabetes, so 95 of every 100 coached are wasted money. Don't pay for it at all.", reply: [["gus", "Those 5 save enough to pay for all 100. Count the savings, not the people."]] },
        ],
    },
    math: {
        q: "Coaching 100 members costs $50,000. It prevents 5 cases of diabetes, each costing $5,000 a year. How many years until it pays back?",
        options: [{ text: "1 year" }, { text: "2 years", ok: true }, { text: "10 years" }],
    },
    close: {
        options: [
            {
                text: "Pay for it, starting with the senior plan. Coaching 100 members costs $50,000 and saves $25,000 a year, so it pays back in 2 years, and senior members stay about 8. The risk is weaker results than promised, so pay the startup partly on results.",
                ok: true,
            },
            {
                text: "Pay for it for every at-risk member. It saves $25,000 a year per 100 members and pays back in 2 years, and healthier members are happier. The risk is the cost up front, so spread the sign-ups over the whole year and start with the members who ask first.",
                reply: [["gus", "Job-plan members leave at about 2 years. Bluepeak would pay and a rival would save."]],
            },
            {
                text: "Don't pay for it. Only 5 in 100 members avoid diabetes, so 95 are coached for nothing at $500 each. The risk is looking stingy, so send every at-risk member a free leaflet about healthy eating and walking instead.",
                reply: [["gus", "Those 5 save more than the whole group costs, for members who stay."]],
            },
        ],
        after: [["duke", "Salad, for money. For the members who stay."], ["wren", "And paid on results."], ["duke", "My favorite kind of salad."]],
    },
    partner: [["duke", "And if a rival insurer copies us?"], ["wren", "Good. Then members who switch to Bluepeak arrive healthier."]],
    hints: ["Duke thinks it's money for salad.", "The cost is easy. What does one case of diabetes cost each year?", "Who is still a Bluepeak member when the savings arrive?"],
};

export const world: WorldDef = {
    id: "healthcare",
    placeDefs: {
        healthcare: {
            id: "healthcare",
            bg: "room_industry_healthcare",
            title: "The Front Desk",
            formulas: true,
            wrenX: 240,
            gusX: 400,
            host: { speaker: "barnaby", key: "char_barnaby_closed", x: 1000 },
            props: [],
        },
        corner_clinic: {
            id: "corner_clinic",
            bg: "room_healthcare_corner_clinic",
            title: "The Corner Clinic",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "quill", key: "char_quill_closed", x: 1040 },
            caseId: "corner_clinic",
            props: [],
            doneLines: [["quill", "Nurse calls for sniffles, visits for the rest. My feelings chart is framed."]],
        },
        hospital_ward: {
            id: "hospital_ward",
            bg: "room_healthcare_hospital_ward",
            title: "Plumtree General",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "plum", key: "char_plum_closed", x: 1050 },
            caseId: "hospital_ward",
            props: [],
            doneLines: [["plum", "Same beds, more patients. The car park is just a car park again."]],
        },
        premium_palace: {
            id: "premium_palace",
            bg: "room_healthcare_premium_palace",
            title: "The Premium Palace",
            wrenX: 190,
            gusX: 350,
            host: { speaker: "duke", key: "char_duke_closed", x: 1040 },
            caseId: "premium_palace",
            props: [],
            doneLines: [["duke", "The senior members are walking around the block. I'm walking around the vault."]],
        },
    },
    cases: { corner_clinic: cornerClinic, hospital_ward: hospitalWard, premium_palace: premiumPalace },
    rooms: ["world_healthcare_map", "healthcare_corner_clinic", "healthcare_hospital_ward", "healthcare_premium_palace"],
    industry: "healthcare",
    name: "Bandage Bay",
    tagline: "The Patient Path: the patient walks, the doctor chooses, the insurer pays",
    map: "room_world_healthcare_map",
    hq: "healthcare",
    places: ["corner_clinic", "hospital_ward", "border_docks", "premium_palace"],
    areas: {
        healthcare: {
            what: "Barnaby's front desk, where the Patient Path begins",
            label: [175, 520],
            outline: [[0, 565], [265, 565], [335, 665], [380, 770], [355, 905], [0, 905]],
        },
        corner_clinic: {
            what: "the first stop: the family doctor, who chooses the care",
            label: [535, 545],
            outline: [[405, 665], [440, 640], [500, 598], [600, 598], [665, 690], [665, 780], [405, 770]],
        },
        hospital_ward: {
            what: "the second stop: two hundred expensive beds",
            label: [1170, 500],
            outline: [[990, 575], [1120, 550], [1240, 550], [1345, 578], [1355, 760], [995, 760]],
        },
        border_docks: {
            what: "the third stop: robots shipped in for the hospital's surgeons",
            label: [1490, 990],
            outline: [[1175, 800], [1640, 795], [1800, 850], [1790, 875], [1560, 945], [1270, 890], [1180, 830]],
        },
        premium_palace: {
            what: "the top of the hill: the insurer, where the money comes from",
            label: [950, 110],
            outline: [[590, 100], [680, 65], [780, 90], [800, 165], [720, 200], [600, 200], [585, 150]],
        },
    },
    intro: [
        ["barnaby", "Wren! Gus! Welcome to Bandage Bay. I run the front desk. I point people to the right door, and I hand out lollipops."],
        ["barnaby", "Tomorrow is Grand Rounds. Okafor, the big investor, tours the whole bay and decides who gets money."],
        ["barnaby", "Except every stop on the path is stuck."],
        ["gus", "Then teach us the bay. Who pays whom?"],
        ["barnaby", "That's the funny part. In my grocery, whoever buys the banana pays for the banana. Not here."],
        ["barnaby", "The patient gets the care. The doctor chooses the care. And the insurer, up in that palace on the hill, pays for it."],
        ["gus", "Three different people for one checkup?"],
        ["barnaby", "Every time. Patients pay the palace a little each month, and the palace pipes the money down to everyone else."],
        ["gus", "So we follow the patient down the path, then follow the money up the hill. Click the map, stop by stop."],
    ],
    lessons: {
        corner_clinic: [
            ["quill", "First stop on the Patient Path! The family doctor. Sniffles in, prescriptions out."],
            ["quill", "Here's the odd bit. The patient sits in my chair, but the insurer pays the bill. Usually a fee for every visit."],
            ["gus", "So more visits means more money for the clinic?"],
            ["quill", "Exactly. Which is why some insurers want to pay us to keep people well instead."],
        ],
        hospital_ward: [
            ["plum", "Welcome to the hospital! Two hundred beds, and every one of them is expensive."],
            ["plum", "The building, the machines and the nurses cost the same whether a bed is empty or full. Those are fixed costs."],
            ["plum", "And insurers often pay one flat amount per stay. So we need beds full, and patients moving through them."],
            ["gus", "Full beds, moving fast. Got it."],
        ],
        border_docks: [
            ["helga", "The docks! Sprocket Surgical makes surgical robots. We sell them to hospitals, never to patients."],
            ["helga", "The surgeon chooses the robot. The hospital's money committee pays for it. The insurer pays the hospital for each operation."],
            ["gus", "Three people to convince for one robot."],
            ["helga", "And then the hospital buys fresh instruments from us for every operation. That is where the steady money is."],
        ],
        premium_palace: [
            ["duke", "The top of the hill! The Premium Palace. Everyone pays me a little every month. That's a premium."],
            ["duke", "When someone gets sick, I pay the doctor and the hospital. Those are claims."],
            ["gus", "So you make money when premiums are bigger than claims."],
            ["duke", "Precisely. Healthy members are my favorite members."],
        ],
    },
    ready: [
        ["barnaby", "Every stop on the path is unstuck! Okafor's here for Grand Rounds."],
        ["gus", "Click Barnaby when you're ready to pitch the whole bay."],
    ],
    finale: {
        title: "Grand Rounds",
        intro: [
            ["narrator", "Okafor arrives at the front desk with a clipboard and a very serious stethoscope."],
            ["okafor", "Four stops. Four pitches. One sentence each. Then tell me how this bay works."],
        ],
        steps: [
            {
                caseId: "corner_clinic",
                ask: [["okafor", "The clinic. What's Quillside's move?"]],
                options: [
                    { text: "Take the flat fee and swap easy visits for nurse calls: more profit, healthier patients.", ok: true },
                    { text: "Turn down the flat fee, since it's $20 less than four visits bring in.", reply: [["okafor", "Less revenue, perhaps."], ["gus", "Less cost too. Profit goes up."]] },
                    { text: "Take the flat fee and cut every patient down to one visit a year.", reply: [["okafor", "And when they get sicker?"], ["gus", "Cut the easy visits, not the needed ones."]] },
                ],
            },
            {
                caseId: "hospital_ward",
                ask: [["okafor", "The hospital. Full beds and half the profit. Why fund Plumtree?"]],
                options: [
                    { text: "Stays grew a day. Get well patients home faster and the same beds earn again.", ok: true },
                    { text: "Build a new wing so the waiting list finally clears.", reply: [["okafor", "Same jam, bigger building."]] },
                    { text: "Cut nurse hours to bring costs back down.", reply: [["okafor", "Costs didn't move."], ["gus", "Stays did."]] },
                ],
            },
            {
                caseId: "border_docks",
                ask: [["okafor", "The docks. Should Sprocket Surgical sail to America?"]],
                options: [
                    { text: "Yes, but not head-on: hospitals with no robot yet, with FDA clearance filed first.", ok: true },
                    { text: "Yes, head-on, with big discounts to win the incumbent's hospitals.", reply: [["okafor", "Hospitals keep a robot 7 to 10 years."], ["gus", "A discount won't beat a contract."]] },
                    { text: "No. The incumbent holds 80%, so Sprocket should stay in Europe.", reply: [["okafor", "And the hospitals with no robot?"], ["gus", "New hospitals and surgery centers are still open."]] },
                ],
            },
            {
                caseId: "premium_palace",
                ask: [["okafor", "The palace. Should Bluepeak pay for salad coaching?"]],
                options: [
                    { text: "Yes, for senior members first: it pays back in 2 years, and they stay 8.", ok: true },
                    { text: "Yes, for every at-risk member, starting right away.", reply: [["okafor", "Job-plan members leave at 2 years."], ["gus", "A rival insurer would get the savings."]] },
                    { text: "No. Only 5 in 100 members avoid diabetes.", reply: [["okafor", "Those 5 pay for all 100."]] },
                ],
            },
        ],
        wrap: {
            question: "Last question. What ties the whole bay together?",
            options: [
                { text: "The patient, the doctor and the insurer are different people, so a plan only works if it works for all three.", ok: true },
                { text: "The patient is the customer, so win over patients and the money will follow along the path.", reply: [["okafor", "Patients rarely see the bill."], ["barnaby", "The doctor chooses! The palace pays!"]] },
                { text: "More care means more money, so fill every bed and run every test on every patient.", reply: [["okafor", "Until the payer stops paying."], ["gus", "That's exactly what insurers are trying to change."]] },
            ],
        },
        outro: [
            ["okafor", "Clinic, hospital, robots, insurer. Each one priced, fixed and paid for. I'm investing."],
            ["narrator", "Lanterns light up along the path, from the front desk all the way up to the palace."],
            ["barnaby", "Bandage Bay is open! Lollipops for everyone. Sugar-free. The palace insists."],
        ],
    },
};
