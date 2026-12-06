/**
 * Who Does What: the industry-players round in each Industry Practice room (from docs/Casebound-Industry-Players).
 * Something landed on Wren's desk by mistake. The player works out which kind of company made it, sold it, paid for
 * it and can fix the problem; the real company names are revealed only after each right answer. Then Gus runs a
 * brainstorm (what the company controls vs. what needs a partner), and the island stamp tests a company the player
 * hasn't seen: name its role and a real peer.
 *
 * Speaker "host" is replaced by the room's host when the round plays.
 */
import type { L } from "../types";

export interface RoleMatch {
    q: string;
    options: string[];
    /** Index of the right option. Options are shuffled on screen. */
    answer: number;
    /** Real companies that do this job, shown after the right answer. */
    reveal: string;
}

export interface Idea {
    text: string;
    /** A sensible move for this problem. */
    good: boolean;
    /** For good ideas: can the company do it alone, or does it need another party? */
    who?: "controls" | "partner";
}

export interface PlayersRound {
    /** What landed on Wren's desk. */
    item: string;
    setup: L[];
    roles: RoleMatch[];
    brainstorm: { prompt: string; ideas: Idea[] };
    /** The island stamp: an unfamiliar company in one sentence. */
    stamp: { company: string; about: string; role: { options: string[]; answer: number }; peer: { options: string[]; answer: number }; explain: string };
    /** One line to say out loud in an interview. */
    line: string;
}

/** Ideas to pick in the brainstorm: every good idea, out of six. */
export const PICK = 3;

export const PLAYERS: Record<string, PlayersRound> = {
    airline: {
        item: "a boarding pass for a flight that was cancelled because the new plane never showed up",
        setup: [
            ["host", "A new plane arrives late and our summer flights are sold out. Somebody's ticket ended up on your desk."],
            ["gus", "Before we fix anything, let's work out who does what in this business."],
        ],
        roles: [
            { q: "Who designs and builds the plane?", options: ["An aircraft maker", "The airline", "An aircraft leasing company"], answer: 0, reveal: "Boeing and Airbus build aircraft." },
            { q: "Who flies the route and sells the seats?", options: ["The airline", "The aircraft maker", "The airport"], answer: 0, reveal: "United Airlines and Delta Air Lines operate flights and sell seats." },
            { q: "Who buys planes and rents them out to airlines?", options: ["An aircraft lessor", "A travel agency", "The aircraft maker"], answer: 0, reveal: "Lessors such as AerCap buy planes and rent them to airlines." },
        ],
        brainstorm: {
            prompt: "The new plane is months late and summer is sold out. Pick 3 smart moves.",
            ideas: [
                { text: "Swap bigger planes onto the busiest routes this week", good: true, who: "controls" },
                { text: "Lease a spare plane short-term to cover the gap", good: true, who: "partner" },
                { text: "Negotiate delay penalties or credits from the plane maker for next year", good: true, who: "partner" },
                { text: "Cut fares to fill the flights faster", good: false },
                { text: "Cancel the order and wait for the next model", good: false },
                { text: "Advertise more summer routes", good: false },
            ],
        },
        stamp: {
            company: "Air Lease Corporation",
            about: "buys brand-new jets from the makers and rents them to airlines around the world.",
            role: { options: ["Aircraft lessor", "Airline", "Aircraft maker"], answer: 0 },
            peer: { options: ["AerCap", "Delta Air Lines", "Airbus"], answer: 0 },
            explain: "It owns planes and rents them out, so it's a lessor like AerCap.",
        },
        line: "I'd split the fix between what the airline controls this week, like moving bigger planes to the busiest routes, and what needs a partner, like leasing a spare plane or getting credits from the maker.",
    },
    automotive: {
        item: "a dealer's note: a popular car has 40 people on its waitlist, but sales are flat",
        setup: [
            ["host", "Customers love this car, but sales aren't growing. Somebody's dealer memo landed on your desk."],
            ["gus", "First: who makes it, who supplies it and who sells it?"],
        ],
        roles: [
            { q: "Who designs and builds the car?", options: ["The carmaker", "The dealership", "The parts supplier"], answer: 0, reveal: "Toyota and Ford design and build cars." },
            { q: "Who makes components like brakes and sensors for the carmaker?", options: ["A parts supplier", "The dealership", "The carmaker's bank"], answer: 0, reveal: "Bosch supplies components to carmakers." },
            { q: "Who sells and services the car for the buyer?", options: ["The dealership", "The carmaker", "The parts supplier"], answer: 0, reveal: "AutoNation runs dealerships that sell and service cars." },
        ],
        brainstorm: {
            prompt: "Is it a parts shortage, too few dealers, or a financing problem? Pick 3 things you'd check.",
            ideas: [
                { text: "Compare cars built to cars ordered, to spot a parts shortage", good: true, who: "controls" },
                { text: "Check how long cars sit on dealer lots in each region", good: true, who: "partner" },
                { text: "Check how many buyers get turned down for loans", good: true, who: "partner" },
                { text: "Launch a new paint color", good: false },
                { text: "Raise the price, since demand is strong", good: false },
                { text: "Run more TV ads", good: false },
            ],
        },
        stamp: {
            company: "Denso",
            about: "makes engine parts, electronics and air-conditioning systems that carmakers put in their cars.",
            role: { options: ["Parts supplier", "Carmaker", "Dealership"], answer: 0 },
            peer: { options: ["Bosch", "Ford", "AutoNation"], answer: 0 },
            explain: "It sells components to carmakers, so it's a supplier like Bosch.",
        },
        line: "Before I'd recommend a fix, I'd find where the car gets stuck: not built because of parts, not on lots because of dealers, or not bought because buyers can't get a loan.",
    },
    retail: {
        item: "a lipstick that sells out online but sits on store shelves",
        setup: [
            ["host", "This lipstick flies off the website but nobody buys it in stores. A tube rolled onto your desk."],
            ["gus", "Two companies touch this lipstick before a shopper does. Who are they?"],
        ],
        roles: [
            { q: "Who owns the lipstick brand and makes the product?", options: ["The beauty brand owner", "The store", "The shipping company"], answer: 0, reveal: "L'Oréal (which owns Maybelline) and The Estée Lauder Companies (which owns Clinique) own beauty brands." },
            { q: "Who sells many brands side by side to shoppers?", options: ["The beauty retailer", "The brand owner", "The ad agency"], answer: 0, reveal: "Ulta Beauty and Sephora sell many brands to shoppers." },
            { q: "Who decides where the lipstick sits on the shelf?", options: ["The retailer, usually with the brand", "The shopper", "The factory"], answer: 0, reveal: "Shelf space is the retailer's call, often negotiated with the brand." },
        ],
        brainstorm: {
            prompt: "Sells online, stalls in stores. Pick 3 smart moves.",
            ideas: [
                { text: "Check whether the popular shades are in stock in stores", good: true, who: "partner" },
                { text: "Move it to a better spot, like eye level or near checkout", good: true, who: "partner" },
                { text: "Add in-store testers and a display matching the online look", good: true, who: "controls" },
                { text: "Cut the price everywhere", good: false },
                { text: "Pull it from stores", good: false },
                { text: "Launch ten new shades", good: false },
            ],
        },
        stamp: {
            company: "Target",
            about: "sells thousands of brands, including makeup, to shoppers in its stores and online.",
            role: { options: ["Retailer", "Beauty brand owner", "Distributor"], answer: 0 },
            peer: { options: ["Ulta Beauty", "L'Oréal", "Maybelline"], answer: 0 },
            explain: "It sells other companies' brands to shoppers, so it's a retailer like Ulta.",
        },
        line: "I'd split the beauty problem between the brand and the retailer: on the brand side, whether shoppers want the shade at that price; on the retail side, shelf placement and whether the popular shades are in stock.",
    },
    energy: {
        item: "a repair invoice from an oilfield whose costs keep climbing",
        setup: [
            ["host", "This oilfield costs more to run every month. Its repair bill blew onto your desk."],
            ["gus", "Who pumps the oil, and who fixes the equipment?"],
        ],
        roles: [
            { q: "Who produces the oil and gas and refines fuel?", options: ["The energy producer", "The service company", "The gas station"], answer: 0, reveal: "ExxonMobil and Chevron produce oil and gas and refine fuels." },
            { q: "Who sells drilling technology and repair services to producers?", options: ["An oilfield services company", "The energy producer", "The utility"], answer: 0, reveal: "SLB sells technology and services to energy producers." },
            { q: "Who sets the price of crude oil?", options: ["The global market", "The producer alone", "The service company"], answer: 0, reveal: "Crude is priced on global markets, so producers manage cost, not price." },
        ],
        brainstorm: {
            prompt: "Operating cost is rising. Pick 3 things you'd look into.",
            ideas: [
                { text: "Ask the producer how output and downtime have changed", good: true, who: "controls" },
                { text: "Ask the service company about repair times", good: true, who: "partner" },
                { text: "Review the service contract's terms and rates", good: true, who: "partner" },
                { text: "Raise the oil price", good: false },
                { text: "Drill more wells right away", good: false },
                { text: "Change the company's logo", good: false },
            ],
        },
        stamp: {
            company: "Halliburton",
            about: "sells drilling, well-completion and repair services to oil and gas producers.",
            role: { options: ["Oilfield services company", "Energy producer", "Utility"], answer: 0 },
            peer: { options: ["SLB", "ExxonMobil", "Chevron"], answer: 0 },
            explain: "It sells services to producers, so it's an oilfield services company like SLB.",
        },
        line: "Producers can't set the oil price, so I'd focus on cost per barrel: downtime the producer controls, and repair time and rates set in its service contracts.",
    },
    finserv: {
        item: "a receipt that says DECLINED from a store checkout",
        setup: [
            ["host", "A customer's card got declined at checkout, and she has money in her account. The receipt landed on your desk."],
            ["gus", "A card payment passes through several companies. Let's name them."],
        ],
        roles: [
            { q: "Who gives the customer her account and card?", options: ["The issuing bank", "The card network", "The store"], answer: 0, reveal: "Chase and Bank of America offer checking accounts, cards and loans." },
            { q: "Who carries the payment between banks?", options: ["The card network", "The issuing bank", "The store's cashier"], answer: 0, reveal: "Visa and Mastercard run networks that carry transactions between financial institutions." },
            { q: "Who owns the card terminal at checkout?", options: ["The merchant", "The card network", "The issuing bank"], answer: 0, reveal: "The merchant runs the terminal, usually through a payment processor." },
        ],
        brainstorm: {
            prompt: "Which clues would point to the bank, the network or the store? Pick 3.",
            ideas: [
                { text: "Did the bank's fraud check flag the purchase?", good: true, who: "partner" },
                { text: "Are other cards failing at the same store?", good: true, who: "controls" },
                { text: "Was the network down at that moment?", good: true, who: "partner" },
                { text: "Is the customer's credit score low?", good: false },
                { text: "Is the store's price too high?", good: false },
                { text: "Did the customer forget her PIN last year?", good: false },
            ],
        },
        stamp: {
            company: "Wells Fargo",
            about: "offers checking accounts, credit cards, mortgages and loans to people and businesses.",
            role: { options: ["Bank", "Card network", "Payment terminal maker"], answer: 0 },
            peer: { options: ["Chase", "Visa", "Mastercard"], answer: 0 },
            explain: "It holds accounts and makes loans, so it's a bank like Chase.",
        },
        line: "A decline can come from the issuing bank, the network or the merchant, so I'd check whether other cards failed at that store before blaming the customer's bank.",
    },
    healthcare: {
        item: "a waiting-list printout from a hospital with an empty room",
        setup: [
            ["host", "We have an empty room and a long waiting list. The list ended up on your desk."],
            ["gus", "Three different companies could be holding this up. Who are they?"],
        ],
        roles: [
            { q: "Who runs the hospital and staffs the rooms?", options: ["The hospital operator", "The insurer", "The device maker"], answer: 0, reveal: "HCA Healthcare operates hospitals." },
            { q: "Who approves and pays for the patient's care?", options: ["The insurer", "The hospital", "The device maker"], answer: 0, reveal: "UnitedHealthcare and Aetna are insurers." },
            { q: "Who makes and fixes the medical machines?", options: ["The device maker", "The insurer", "The pharmacy"], answer: 0, reveal: "Medtronic supplies medical devices." },
        ],
        brainstorm: {
            prompt: "Empty room, full waiting list. Pick 3 things you'd check.",
            ideas: [
                { text: "Is there enough nursing staff to open the room?", good: true, who: "controls" },
                { text: "Are patients waiting on insurance approval?", good: true, who: "partner" },
                { text: "Is a broken machine waiting on the device maker's repair?", good: true, who: "partner" },
                { text: "Build a new wing", good: false },
                { text: "Advertise for more patients", good: false },
                { text: "Lower the price of the room", good: false },
            ],
        },
        stamp: {
            company: "Cigna",
            about: "sells health insurance to employers and families and pays for members' care.",
            role: { options: ["Insurer", "Hospital operator", "Device maker"], answer: 0 },
            peer: { options: ["Aetna", "HCA Healthcare", "Medtronic"], answer: 0 },
            explain: "It approves and pays for care, so it's an insurer like Aetna.",
        },
        line: "An empty room with a waiting list is a bottleneck, so I'd check staffing, which the hospital controls, then insurance approvals and equipment repairs, which need a partner.",
    },
    manufacturing: {
        item: "a shipping notice for a tractor that never left the factory",
        setup: [
            ["host", "We missed a customer's shipment. The late notice landed on your desk."],
            ["gus", "A machine passes through three hands before the customer gets it. Whose?"],
        ],
        roles: [
            { q: "Who builds the finished machine?", options: ["The equipment maker", "The parts supplier", "The dealer"], answer: 0, reveal: "Caterpillar and Deere manufacture equipment." },
            { q: "Who supplies parts like bearings to the factory?", options: ["A component supplier", "The dealer", "The customer"], answer: 0, reveal: "Timken supplies bearings." },
            { q: "Who gets machines and spare parts to customers?", options: ["Distributors and dealers", "The bearing supplier", "The bank"], answer: 0, reveal: "Distributors and dealers get equipment and replacement parts to customers." },
        ],
        brainstorm: {
            prompt: "Did parts arrive late, did the line stop, or did the machine get stuck after assembly? Pick 3 things you'd check.",
            ideas: [
                { text: "Compare part arrival dates to the build schedule", good: true, who: "partner" },
                { text: "Check line downtime logs for the week", good: true, who: "controls" },
                { text: "Check whether finished machines are waiting on trucks or inspection", good: true, who: "controls" },
                { text: "Hire more salespeople", good: false },
                { text: "Raise prices to slow down orders", good: false },
                { text: "Redesign the machine", good: false },
            ],
        },
        stamp: {
            company: "SKF",
            about: "makes bearings and seals that go inside machines, cars and wind turbines.",
            role: { options: ["Component supplier", "Equipment maker", "Dealer"], answer: 0 },
            peer: { options: ["Timken", "Caterpillar", "Deere"], answer: 0 },
            explain: "It sells parts to machine makers, so it's a component supplier like Timken.",
        },
        line: "I'd trace the shipment through three stages, parts in, the line, and out the door, and find the stage where it actually stopped before fixing anything.",
    },
    media: {
        item: "a box-office report for a hit film that barely made the studio money",
        setup: [
            ["host", "Our film is packing theaters, but the studio barely earned anything. The report's on your desk."],
            ["gus", "A movie ticket gets split between several companies. Who are they?"],
        ],
        roles: [
            { q: "Who makes and distributes the film?", options: ["The studio", "The theater chain", "The streaming service"], answer: 0, reveal: "Disney and Warner Bros. make and distribute entertainment." },
            { q: "Who shows the film and sells the tickets and popcorn?", options: ["The theater chain", "The studio", "The ad agency"], answer: 0, reveal: "AMC Theatres exhibits films in cinemas." },
            { q: "Who pays to stream the film later?", options: ["The streaming service", "The theater chain", "The film's director"], answer: 0, reveal: "Netflix distributes and commissions programming, and licenses films to stream." },
        ],
        brainstorm: {
            prompt: "Full theaters, small profit. Pick 3 places the money might have gone.",
            ideas: [
                { text: "The theaters' share of each ticket", good: true, who: "partner" },
                { text: "A huge marketing budget", good: true, who: "controls" },
                { text: "Streaming rights already sold cheaply", good: true, who: "partner" },
                { text: "Too many people saw the film", good: false },
                { text: "Popcorn prices were too low", good: false },
                { text: "The film was too long", good: false },
            ],
        },
        stamp: {
            company: "Cinemark",
            about: "runs movie theaters across the Americas and sells tickets and concessions.",
            role: { options: ["Theater chain (exhibitor)", "Studio", "Streaming service"], answer: 0 },
            peer: { options: ["AMC Theatres", "Disney", "Netflix"], answer: 0 },
            explain: "It shows films and sells tickets, so it's an exhibitor like AMC.",
        },
        line: "I'd follow the dollar from the ticket: what the theater keeps, what marketing cost, and what the streaming deal paid, before calling the film a disappointment.",
    },
    nonprofit: {
        item: "a thank-you note for donations, from a town where families still miss meals",
        setup: [
            ["host", "Donations keep coming, but families still miss meals. The thank-you note ended up on your desk."],
            ["gus", "Food passes through a chain of groups before it reaches a family. Name them."],
        ],
        roles: [
            { q: "Who runs a national network that sources food for food banks?", options: ["A national food-bank network", "A local grocery store", "The city government"], answer: 0, reveal: "Feeding America is a national food-bank network." },
            { q: "Who stores the food and supplies local pantries and partners?", options: ["The local food bank", "The national network", "The donor"], answer: 0, reveal: "Local food banks supply community partners." },
            { q: "Who provides relief when a disaster strikes?", options: ["A disaster-relief organization", "The food pantry", "The grocery store"], answer: 0, reveal: "The American Red Cross provides disaster relief and blood services." },
        ],
        brainstorm: {
            prompt: "Plenty of donations, families still miss meals. Pick 3 things you'd check.",
            ideas: [
                { text: "Are pantry hours open when families can come?", good: true, who: "partner" },
                { text: "Is there enough truck capacity to move the food?", good: true, who: "controls" },
                { text: "Is there cold storage for fresh food?", good: true, who: "controls" },
                { text: "Ask donors for even more money", good: false },
                { text: "Open a second headquarters", good: false },
                { text: "Run a gala", good: false },
            ],
        },
        stamp: {
            company: "World Central Kitchen",
            about: "cooks and serves fresh meals in places hit by disasters.",
            role: { options: ["Disaster-relief organization", "Food-bank network", "Grocery store"], answer: 0 },
            peer: { options: ["American Red Cross", "Feeding America", "Local food pantry"], answer: 0 },
            explain: "It responds to disasters, so it's a relief organization like the Red Cross.",
        },
        line: "Donations aren't the constraint, so I'd check each link in the chain: supply, transport, storage and pickup hours, and find which one families are falling through.",
    },
    pharma: {
        item: "an unfilled prescription for a medicine that's in stock",
        setup: [
            ["host", "The medicine is available, but few prescriptions get filled. One of them is on your desk."],
            ["gus", "Four players stand between a pill and a patient. Who are they?"],
        ],
        roles: [
            { q: "Who develops and markets the medicine?", options: ["The drug maker", "The pharmacy", "The distributor"], answer: 0, reveal: "Pfizer and Merck develop and market medicines." },
            { q: "Who moves medicines from makers to pharmacies?", options: ["The distributor", "The insurer", "The doctor"], answer: 0, reveal: "McKesson distributes medicines." },
            { q: "Who hands the prescription to the patient?", options: ["The pharmacy", "The drug maker", "The distributor"], answer: 0, reveal: "CVS Pharmacy dispenses prescriptions." },
        ],
        brainstorm: {
            prompt: "In stock, rarely filled. Pick 3 things you'd look into.",
            ideas: [
                { text: "Does the insurer require prior approval?", good: true, who: "partner" },
                { text: "Is the patient's copay too high?", good: true, who: "partner" },
                { text: "Do pharmacies actually have it on their shelves?", good: true, who: "partner" },
                { text: "Build a new factory", good: false },
                { text: "Redesign the pill's color", good: false },
                { text: "Advertise to people without the condition", good: false },
            ],
        },
        stamp: {
            company: "Cardinal Health",
            about: "buys medicines from drug makers and delivers them to pharmacies and hospitals.",
            role: { options: ["Distributor", "Drug maker", "Pharmacy"], answer: 0 },
            peer: { options: ["McKesson", "Pfizer", "CVS Pharmacy"], answer: 0 },
            explain: "It moves medicine from makers to pharmacies, so it's a distributor like McKesson.",
        },
        line: "If the drug is in stock but not filled, the blockage is usually after the factory, so I'd check insurer approval, copays and pharmacy stock before changing the product.",
    },
    pe: {
        item: "a closing memo: a private equity fund just bought a chain of clinics",
        setup: [
            ["host", "My fund just bought a clinic chain. The closing memo landed on your desk. Splendid, isn't it?"],
            ["gus", "A buyout has several players with different jobs. Who are they?"],
        ],
        roles: [
            { q: "Who raises the fund and decides which company to buy?", options: ["The private equity firm", "The investment bank", "The clinic managers"], answer: 0, reveal: "Blackstone and KKR manage private equity funds." },
            { q: "Who supplies most of the money in the fund?", options: ["Investors like pension funds", "The clinics' patients", "The investment bank"], answer: 0, reveal: "Pension funds can invest in those funds." },
            { q: "Who advises on the deal and helps arrange it?", options: ["An investment bank", "The pension fund", "The clinic staff"], answer: 0, reveal: "Investment banks such as Goldman Sachs advise on deals." },
        ],
        brainstorm: {
            prompt: "The deal closed. Pick 3 things that have to happen for the fund to make money.",
            ideas: [
                { text: "Clinic managers improve operations after closing", good: true, who: "partner" },
                { text: "The fund sets a value-creation plan with clear targets", good: true, who: "controls" },
                { text: "The fund plans an exit in a few years", good: true, who: "controls" },
                { text: "The investment bank runs the clinics", good: false },
                { text: "The pension fund hires the doctors", good: false },
                { text: "Merge the clinics with the fund's other companies", good: false },
            ],
        },
        stamp: {
            company: "Carlyle",
            about: "raises money from investors into funds and buys companies to improve and sell.",
            role: { options: ["Private equity firm", "Investment bank", "Pension fund"], answer: 0 },
            peer: { options: ["KKR", "Goldman Sachs", "a state pension fund"], answer: 0 },
            explain: "It runs funds that buy companies, so it's a PE firm like KKR.",
        },
        line: "In a buyout the fund decides and the investors supply capital, but the value comes from the managers who improve the company after closing, so I'd test the plan for that.",
    },
    restaurant: {
        item: "a delivery receipt from a store whose orders are up but profit is down",
        setup: [
            ["host", "Delivery orders are way up, but this store's profit is down. A greasy receipt landed on your desk."],
            ["gus", "Who's in the middle of every delivery order?"],
        ],
        roles: [
            { q: "Who uses franchise owners to run many of its restaurants?", options: ["A franchisor", "A delivery app", "A food supplier"], answer: 0, reveal: "McDonald's uses franchised and company-operated restaurants." },
            { q: "Who runs nearly all its restaurants itself?", options: ["A company-operated chain", "A franchisor", "A delivery app"], answer: 0, reveal: "Chipotle operates its restaurants itself." },
            { q: "Who connects restaurants, delivery workers and customers?", options: ["A delivery platform", "The franchisor", "The restaurant's landlord"], answer: 0, reveal: "DoorDash connects restaurants, delivery workers and customers." },
        ],
        brainstorm: {
            prompt: "More orders, less profit. Pick 3 smart moves.",
            ideas: [
                { text: "Set higher prices on the delivery menu", good: true, who: "controls" },
                { text: "Switch to cheaper packaging that travels well", good: true, who: "controls" },
                { text: "Renegotiate the delivery app's commission", good: true, who: "partner" },
                { text: "Stop all in-store dining", good: false },
                { text: "Double the menu", good: false },
                { text: "Give free delivery on every order", good: false },
            ],
        },
        stamp: {
            company: "Grubhub",
            about: "runs an app that connects diners, restaurants and delivery couriers.",
            role: { options: ["Delivery platform", "Restaurant chain", "Franchisor"], answer: 0 },
            peer: { options: ["DoorDash", "McDonald's", "Chipotle"], answer: 0 },
            explain: "It connects restaurants with couriers and diners, so it's a platform like DoorDash.",
        },
        line: "Delivery growth can hide margin loss, so I'd split the fixes into what the operator controls, like delivery pricing and packaging, and what needs the app, like its commission.",
    },
    tech: {
        item: "a cloud bill for an AI app that costs too much to run",
        setup: [
            ["host", "Our AI app is popular, but it costs a fortune to run. The cloud bill landed on your desk."],
            ["gus", "Three kinds of tech companies stand behind every AI app. Who are they?"],
        ],
        roles: [
            { q: "Who designs the AI chips?", options: ["A chip designer", "A chip factory", "A cloud provider"], answer: 0, reveal: "NVIDIA designs chips." },
            { q: "Who manufactures chips for other companies?", options: ["A chip foundry", "The chip designer", "The app team"], answer: 0, reveal: "TSMC manufactures chips for customers." },
            { q: "Who rents out computing power to businesses?", options: ["A cloud provider", "A chip foundry", "A phone carrier"], answer: 0, reveal: "Microsoft operates Azure, which rents computing capacity and services to businesses." },
        ],
        brainstorm: {
            prompt: "The AI app costs too much to run. Pick 3 smart moves.",
            ideas: [
                { text: "Use a smaller model for simple requests", good: true, who: "controls" },
                { text: "Cache common answers instead of recomputing them", good: true, who: "controls" },
                { text: "Negotiate a committed-use discount with the cloud provider", good: true, who: "partner" },
                { text: "Build our own chip factory", good: false },
                { text: "Give the app away free to grow faster", good: false },
                { text: "Add more features to every request", good: false },
            ],
        },
        stamp: {
            company: "AMD",
            about: "designs computer and AI chips and has other companies manufacture them.",
            role: { options: ["Chip designer", "Chip foundry", "Cloud provider"], answer: 0 },
            peer: { options: ["NVIDIA", "TSMC", "Microsoft Azure"], answer: 0 },
            explain: "It designs chips but doesn't make them, so it's a designer like NVIDIA.",
        },
        line: "I'd cut the cost in three layers: what the app team changes today, like model size and caching; what it negotiates with its cloud provider; and what depends on chip supply.",
    },
    telecom: {
        item: "a pile of cancellation forms from one neighborhood with repeated outages",
        setup: [
            ["host", "Customers keep leaving one neighborhood after outage after outage. Their cancellation forms are on your desk."],
            ["gus", "A phone signal depends on three different companies. Who?"],
        ],
        roles: [
            { q: "Who sells wireless service to customers?", options: ["The wireless carrier", "The tower owner", "The equipment maker"], answer: 0, reveal: "Verizon, AT&T and T-Mobile sell wireless service." },
            { q: "Who owns the towers and leases space on them?", options: ["A tower company", "The wireless carrier", "The city"], answer: 0, reveal: "American Tower leases tower space." },
            { q: "Who makes the radio and network equipment?", options: ["A network equipment maker", "The tower company", "The phone store"], answer: 0, reveal: "Ericsson supplies network equipment." },
        ],
        brainstorm: {
            prompt: "Repeated outages in one area. Pick 3 smart moves.",
            ideas: [
                { text: "Send credits and an apology to affected customers now", good: true, who: "controls" },
                { text: "Get the tower owner to fix power backup at the site", good: true, who: "partner" },
                { text: "Have the equipment maker replace the failing radios", good: true, who: "partner" },
                { text: "Cut prices for every customer nationwide", good: false },
                { text: "Run a national ad campaign", good: false },
                { text: "Launch a new phone", good: false },
            ],
        },
        stamp: {
            company: "Crown Castle",
            about: "owns cell towers and leases space on them to wireless carriers.",
            role: { options: ["Tower company", "Wireless carrier", "Equipment maker"], answer: 0 },
            peer: { options: ["American Tower", "Verizon", "Ericsson"], answer: 0 },
            explain: "It leases tower space to carriers, so it's a tower company like American Tower.",
        },
        line: "For a local churn problem I'd fix what the carrier controls right away, like credits and outreach, while working with the tower owner and equipment maker on the root cause.",
    },
    utilities: {
        item: "a complaint letter: the lights keep going out on one street",
        setup: [
            ["host", "The lights keep going out on one street. A complaint letter blew onto your desk."],
            ["gus", "Electricity passes through a few hands before it reaches a lamp. Whose?"],
        ],
        roles: [
            { q: "Who delivers electricity to homes and fixes the local wires?", options: ["The local utility", "The grid operator", "The power plant"], answer: 0, reveal: "Southern California Edison and PG&E deliver electricity to customers. In Los Angeles, LADWP is a city-owned utility." },
            { q: "Who runs the high-voltage grid and the wholesale power market?", options: ["The grid operator", "The local utility", "The homeowner"], answer: 0, reveal: "CAISO operates much of California's high-voltage grid and wholesale power market." },
            { q: "Who sets what a regulated utility can charge?", options: ["State regulators", "The grid operator", "The power plant"], answer: 0, reveal: "In California, the CPUC approves rates for investor-owned utilities like PG&E." },
        ],
        brainstorm: {
            prompt: "Is it a local wire problem or a wider power shortage? Pick 3 things you'd check.",
            ideas: [
                { text: "Do the outages hit only this street, or the whole area?", good: true, who: "controls" },
                { text: "Check the utility's repair log for that street's transformer", good: true, who: "controls" },
                { text: "Check whether the grid operator called a shortage at those times", good: true, who: "partner" },
                { text: "Build a new power plant", good: false },
                { text: "Raise everyone's rates", good: false },
                { text: "Tell customers to buy candles", good: false },
            ],
        },
        stamp: {
            company: "San Diego Gas & Electric",
            about: "delivers electricity and natural gas to homes and businesses in the San Diego area.",
            role: { options: ["Local utility", "Grid operator", "Power plant owner"], answer: 0 },
            peer: { options: ["Southern California Edison", "CAISO", "a solar farm"], answer: 0 },
            explain: "It delivers power to customers, so it's a local utility like SCE.",
        },
        line: "One street going dark usually points to a local wire or transformer, which the utility controls, so I'd rule that out before looking at the grid operator for a wider shortage.",
    },
};
