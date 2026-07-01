export interface IndustryItem {
  id: string;
  name: string;
  image: string;
  tagline: string;
  questions: string[];
  outcome: string;
  solutionStatement: string;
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
  },
];
