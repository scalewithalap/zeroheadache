export interface IndustryItem {
  id: string;
  name: string;
  image: string;
  tagline: string;
  questions: string[];
  outcome: string;
  solutionStatement: string;
  headlinePrefix: string;
  headlineHighlight: string;
  shortName: string;
  subtitle: string;
  useCaseTitle: string;
  useCaseStory: string;
}

export const industries: IndustryItem[] = [
  {
    id: "weight-loss-wellness-clinics",
    name: "Weight-Loss & Wellness Clinics",
    image:
      "https://images.pexels.com/photos/7772653/pexels-photo-7772653.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline:
      "Semaglutide demand is exploding — be the clinic that picks up first.",
    questions: [
      "Are you interested in a GLP-1 program (like semaglutide or tirzepatide), or another weight-management plan?",
      "Is this your first time exploring medical weight-loss treatment?",
      "Would you like to book an intake consultation, or do you have questions about pricing and plans first?",
    ],
    outcome:
      "Books the intake consultation while interest is highest, and flags high-intent GLP-1 inquiries so your team follows up first.",
    solutionStatement:
      "Medical weight-loss is one of the fastest-growing clinic categories in the country — and most GLP-1 inquiries come in through a DM or web form outside business hours. Our AI answers immediately, qualifies program interest and prior treatment history, and books the intake consultation directly into GoHighLevel or HubSpot, so the patient is on your calendar before they check a competitor's site.",
    headlinePrefix:
      "Every GLP-1 inquiry you miss is a $3,000+ patient your competitor books.",
    headlineHighlight: "We answer them all.",
    shortName: "Weight-Loss & Wellness",
    subtitle:
      "Semaglutide demand doesn't stop at 5 PM. Our AI qualifies patient eligibility, treatment history, and insurance status — then books the intake consultation before they check another clinic.",
    useCaseTitle: "6:30 PM — Instagram lead form submitted for Semaglutide",
    useCaseStory:
      "A prospective patient sees a GLP-1 program ad while scrolling social media. They submit an inquiry expecting a response tomorrow. Our AI contacts them via SMS within 30 seconds, qualifies their treatment history, confirms they live in your medical license area, and schedules their intake consultation for tomorrow morning. Your team starts the day with confirmed appointments on the calendar.",
  },
  {
    id: "medspas-aesthetics-centers",
    name: "Med Spas & Aesthetics Centers",
    image:
      "https://images.pexels.com/photos/7446664/pexels-photo-7446664.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline:
      "Turn a 10pm DM or web chat into tomorrow's highest-ticket booking.",
    questions: [
      "Which treatment caught your interest — injectables, laser, or a skin treatment?",
      "Have you visited us before, or would this be your first time?",
      "Would you like a free consultation first, or book straight into treatment?",
    ],
    outcome:
      "Books the consultation while the interest is still hot — and hands your team full context before they even say hello.",
    solutionStatement:
      "Late-night DMs are your highest-intent leads — and the ones you're most likely to miss. Our AI responds in seconds, qualifies the treatment interest and patient status, and books the consultation directly into GoHighLevel or HubSpot before the prospect scrolls to a competitor's page instead.",
    headlinePrefix: "That 10 PM DM asking about Botox pricing?",
    headlineHighlight: "It's tomorrow's $1,200 appointment.",
    shortName: "Med Spa",
    subtitle:
      "Your highest-intent aesthetic leads come after-hours. Our AI responds in seconds, qualifies the treatment interest, and books the consultation — so your team opens to a packed schedule.",
    useCaseTitle: "10:15 PM — DM inquiry about Botox pricing",
    useCaseStory:
      "A visitor sends a late-night DM asking for Botox pricing. Instead of waiting for your staff to open in the morning, our AI instantly replies, conversationally qualifies the customer as a new patient, answers their initial treatment queries, and secures a booking directly in your scheduling system.",
  },
  {
    id: "elderly-care-in-home-services",
    name: "Elderly Care & In-Home Services",
    image:
      "https://images.pexels.com/photos/7224926/pexels-photo-7224926.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline: "Answer the hardest call families make — the moment they make it.",
    questions: [
      "Is this care being arranged for yourself or for a loved one?",
      "What level of support is needed — companionship, post-surgery, or 24/7 nursing care?",
      "How soon does care need to begin?",
    ],
    outcome:
      "Books a care assessment while the family is still deciding who to trust — before they call the next agency.",
    solutionStatement:
      "Families searching for home care are calling every agency on the page in one sitting, and the first to answer with genuine warmth usually wins the case. Our AI picks up instantly, day or night, qualifies the type and urgency of care needed, and books an in-home assessment straight into HubSpot or Zoho CRM.",
    headlinePrefix:
      "Families choosing home care call every agency on the page.",
    headlineHighlight: "The first one to answer wins.",
    shortName: "Elderly Care",
    subtitle:
      "Hospital discharges don't wait for business hours. Our AI answers with genuine warmth at 2 AM, qualifies the care level, and books the in-home assessment — before the family calls the next agency.",
    useCaseTitle: "2:30 AM — Urgent call after hospital discharge",
    useCaseStory:
      "A family realizes they need immediate home care after an unexpected discharge. They call your agency. Our AI answers on the first ring with genuine warmth, confirms the care level needed, and schedules tomorrow morning's home care assessment. The family rests easy knowing care is arranged.",
  },
  {
    id: "hvac-repairing-services",
    name: "HVAC & Repairing Services",
    image:
      "https://images.pexels.com/photos/7347538/pexels-photo-7347538.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline:
      "No heat, no cooling, no ventilation, no excuse — booked in seconds, day or night.",
    questions: [
      "Are you completely without heat or cooling right now?",
      "Do you own the property, or are you renting?",
      "Roughly how old is your current system?",
    ],
    outcome:
      "Routes real emergencies to the next open technician slot — even at 2am.",
    solutionStatement:
      "No heat in January or no AC in July isn't maintenance — it's an emergency, and the homeowner is calling every HVAC company in town until someone answers. Our AI picks up on the first ring, confirms it's real, checks homeownership and system age, and drops the job into JobNimbus or RepairShopr before your competitor's line even connects.",
    headlinePrefix: "No heat in January. No AC in July.",
    headlineHighlight: "Your phone should never go to voicemail.",
    shortName: "HVAC",
    subtitle:
      "Emergency HVAC calls are worth $450–$2,500. Our AI picks up on the first ring, confirms it's a real emergency, checks homeownership, and dispatches the job — even at 2 AM on a Sunday.",
    useCaseTitle: "8:00 PM — Heating failure emergency call",
    useCaseStory:
      "A homeowner's heat goes out on a freezing Sunday evening. They dial your number. The AI answers immediately, identifies the urgent breakdown, qualifies the property owner, and slots the diagnostic call to your on-call technician's dispatch queue — securing a high-value emergency dispatch.",
  },
  {
    id: "electricians-electrical-services",
    name: "Electricians & Electrical Services",
    image:
      "https://images.pexels.com/photos/4981802/pexels-photo-4981802.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline:
      "From a tripped panel at midnight to a full industrial rewiring — booked either way, before you hang up.",
    questions: [
      "Is this a residential or industrial/commercial property?",
      "Is this an electrical emergency, a panel upgrade, or a scheduled installation or inspection?",
      "Do you own the property, and do you know your panel's current amp capacity?",
    ],
    outcome:
      "Routes true emergencies to the next open technician, and books installations and inspections to a proper site visit after confirming property details.",
    solutionStatement:
      "Electrical work spans two very different calls — a tripped panel at midnight, and a facility manager scheduling a full industrial rewiring for next quarter. Our AI asks the right qualifying questions for each, confirms property type, ownership, and panel capacity, then books emergencies to the next open slot and installations to a proper site visit — all inside JobNimbus or RepairShopr.",
    headlinePrefix: "A tripped panel at midnight. A rewiring quote by morning.",
    headlineHighlight: "Both booked before your competitor wakes up.",
    shortName: "Electrical",
    subtitle:
      "Electrical leads span emergencies and six-figure commercial projects. Our AI qualifies both — confirming property type, panel specs, and urgency — then books the right slot on your calendar.",
    useCaseTitle: "11:00 PM — Tripped panel in commercial building",
    useCaseStory:
      "A commercial facility manager calls with a tripped main breaker panel. Our AI qualifies the call as a commercial property emergency, records key system specifications, and schedules the dispatch. The job is locked in before your competitors have even checked their voicemail.",
  },
  {
    id: "pest-termite-control-services",
    name: "Pest & Termite Control Services",
    image:
      "https://images.pexels.com/photos/4176543/pexels-photo-4176543.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline:
      "Same-day dispatch for emergencies. Recurring revenue on autopilot.",
    questions: [
      "What are you seeing — ants, rodents, termites, or something else?",
      "Is this a residential or commercial property?",
      "Would you prefer a one-time treatment or an ongoing protection plan?",
    ],
    outcome:
      "Books same-day inspections for active infestations and quietly upsells the recurring protection plan.",
    solutionStatement:
      "Nobody waits on a pest emergency — they call the next name on Google within minutes. Our AI answers instantly, qualifies the pest type and urgency, books the inspection into RepairShopr or GoHighLevel, and quietly offers the recurring plan that turns a one-time panic call into years of contract revenue.",
    headlinePrefix: "Nobody waits on a pest emergency.",
    headlineHighlight: "They call the next name on Google in 90 seconds.",
    shortName: "Pest Control",
    subtitle:
      "Our AI agent answers instantly, qualifies the infestation type and urgency, books the same-day inspection, and quietly offers the recurring protection plan that turns one panic call into years of contract revenue.",
    useCaseTitle: "1:00 PM — Landlord spots active termite activity",
    useCaseStory:
      "A landlord submits a web inquiry. The AI text follow-up triggers in seconds, qualifying the scope of the termite issue and scheduling a site inspection. Before scheduling, it mentions your seasonal home defense plans, paving the way for recurring protection contract revenue.",
  },
  {
    id: "solar-panel-installation-services",
    name: "Solar Panel Installation Services",
    image:
      "https://images.pexels.com/photos/8853504/pexels-photo-8853504.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline: "Qualify the homeowner before your rep wastes the drive.",
    questions: [
      "What's your average monthly electric bill?",
      "Do you own your home outright, or is there a mortgage on it?",
      "Is any part of your roof shaded by trees for most of the day?",
    ],
    outcome:
      "Filters out renters and shaded roofs instantly, so your reps only drive to homes that actually qualify.",
    solutionStatement:
      "Solar leads are expensive to generate, and half the calls that come in don't qualify — renters, shaded roofs, bills too low to pencil out. Our AI runs every lead through your exact criteria before a human gets involved, then books the site evaluation into HubSpot or Pipedrive, so your reps only drive to homes worth the trip.",
    headlinePrefix: "Half your solar leads are renters or shaded roofs.",
    headlineHighlight: "Stop wasting your reps' drive time.",
    shortName: "Solar",
    subtitle:
      "Solar leads cost $50–$200 each. Our AI runs every inquiry through your exact criteria — homeownership, electric bill, roof shade — so your sales reps only drive to homes worth the trip.",
    useCaseTitle: "3:30 PM — Homeowner solar eligibility check",
    useCaseStory:
      "A lead fills out a Facebook form. The AI instantly messages them to qualify home ownership, average electric bill size, and shade conditions. Only pre-qualified homeowners are booked onto your sales reps' schedules, ensuring zero wasted drive times.",
  },
  {
    id: "roofing-exteriors-services",
    name: "Roofing & Exterior Services",
    image:
      "https://images.pexels.com/photos/37704251/pexels-photo-37704251.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline:
      "Beat the next five roofers to the inspection — and the insurance claim.",
    questions: [
      "What's the roof material — shingle, metal, or tile?",
      "Do you have active leaking or interior water damage right now?",
      "Have you already started an insurance claim for this damage?",
    ],
    outcome:
      "Flags active leaks as same-day emergencies and locks in the inspection before the adjuster even calls.",
    solutionStatement:
      "After a storm, the roofer who inspects first usually wins the insurance claim — and homeowners are calling five contractors in the same hour. Our AI answers every one of those calls instantly, qualifies the damage and insurance status, and books the inspection straight into AccuLynx or JobNimbus, so your crew is on the roof before the competition calls back.",
    headlinePrefix: "After a storm, homeowners call five roofers in one hour.",
    headlineHighlight: "The one who inspects first wins the claim.",
    shortName: "Roofing",
    subtitle:
      "Our AI agent answers every storm-damage call instantly, confirms active leaking and insurance status, and books the inspection — so your crew is on the roof before competitors return the voicemail.",
    useCaseTitle: "5:00 PM — Storm damage roof leak inquiry",
    useCaseStory:
      "After a massive storm, a homeowner emails about a leak. Our AI replies in seconds, confirms active water damage, checks if they've filed an insurance claim, and schedules an inspector to visit the house. Your crew is on the roof before competitors respond.",
  },
  {
    id: "plumbing-cleaning-services",
    name: "Plumbing & Cleaning Services",
    image:
      "https://images.pexels.com/photos/34927382/pexels-photo-34927382.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline: "Stop the damage, book the dispatch — all in the same call.",
    questions: [
      "Is there an active leak or flooding happening right now?",
      "Have you been able to shut off the water at the main valve?",
      "Is the issue affecting one fixture or the whole property?",
    ],
    outcome:
      "Talks the caller through the shut-off valve while quietly booking the emergency dispatch behind the scenes.",
    solutionStatement:
      "A burst pipe doesn't wait for business hours, and neither does the damage. Our AI answers instantly, calmly walks the caller through the shut-off valve to limit damage while they're still on the line, qualifies the severity, and dispatches the job into JobNimbus or RepairShopr — a booked emergency visit before you've even woken up.",
    headlinePrefix: "A burst pipe floods $10,000 in damage per hour.",
    headlineHighlight:
      "Our AI picks up and talks them through the shut-off valve.",
    shortName: "Plumbing",
    subtitle:
      "While guiding the homeowner through stopping the damage, our AI agent simultaneously qualifies the severity and dispatches the nearest open technician — a booked emergency visit before you've even woken up.",
    useCaseTitle: "6:00 AM — Frantic call about burst pipe flooding",
    useCaseStory:
      "A burst pipe is flooding a basement. The homeowner calls. Our AI picks up, guides them step-by-step to shut off the main water valve to prevent damage, and simultaneously dispatches the next open technician to resolve the emergency.",
  },
  {
    id: "law-firms-legal-practices",
    name: "Law Firms & Legal Practices",
    image:
      "https://images.pexels.com/photos/8112175/pexels-photo-8112175.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline: "The firm that answers first is the firm that gets the case.",
    questions: [
      "Have you already retained another attorney for this matter?",
      "What type of matter is this — personal injury, family law, immigration, or something else?",
      "Is there upcoming court date or filing deadline we should know about?",
    ],
    outcome:
      "Delivers a clean, conflict-checked intake to your desk before the caller dials the next firm on the list.",
    solutionStatement:
      "In personal injury and family law, the firm that answers first usually gets the case — callers dial down a list and stop at the first pickup. Our AI answers 24/7, qualifies the matter type, checks for existing representation and key deadlines, and books the consultation into GoHighLevel or HubSpot, so intake is clean and waiting by morning.",
    headlinePrefix: "The accident victim calling at 9 PM stops dialing",
    headlineHighlight: "the moment someone picks up.",
    shortName: "Legal",
    subtitle:
      "In personal injury and family law, the firm that answers first gets the case. Our AI agent qualifies the matter type, checks for existing representation, and books the intake consultation — 24/7.",
    useCaseTitle: "9:15 PM — Personal injury lead calls down Google listings",
    useCaseStory:
      "An accident victim calls your firm after-hours. Instead of going to voicemail, our AI answers, performs an initial conflict check, qualifies the matter type, and books their intake consultation. The lead stops calling other firms.",
  },
];
