export interface IndustryItem {
  id: string;
  name: string;
  image: string;
  tagline: string;
  questions: string[];
  outcome: string;
  headlinePrefix: string;
  headlineHighlight: string;
  subtitle: string;
}

export const industries: IndustryItem[] = [
  {
    id: "realtors",
    name: "Realtors & Contractors",
    image:
      "https://images.pexels.com/photos/7641860/pexels-photo-7641860.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "The buyer who texts at 9 PM is touring with whoever replies first.",
    questions: [
      "Are you looking to buy, sell, or book a new-construction site visit?",
      "What is your timeline, and have you been pre-approved for financing?",
      "Which area or neighborhood are you focused on?",
    ],
    outcome:
      "Books the showing or the site visit while the lead is still on the message, and logs the budget and timeline into your CRM.",
    headlinePrefix:
      "A buyer or seller who reaches out after hours tours with the first agent who replies.",
    headlineHighlight: "Make sure that is you.",
    subtitle: "Buyers, sellers & new builds",
  },

  {
    id: "hvac",
    name: "HVAC",
    image:
      "https://images.pexels.com/photos/5463587/pexels-photo-5463587.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "No heat, no cooling, or no ventilation. Booked in seconds, day or night.",
    questions: [
      "Are you completely without heat or cooling right now?",
      "Do you own the property, or are you renting?",
      "Roughly how old is your current system?",
    ],
    outcome:
      "Routes real emergencies to the next open technician slot, even at 2 AM.",
    headlinePrefix: "No heat in January. No AC in July.",
    headlineHighlight: "Your phone should never go to voicemail.",
    subtitle: "Heating, ventilation & AC",
  },
  {
    id: "electrical",
    name: "Electrical",
    image:
      "https://images.pexels.com/photos/8486936/pexels-photo-8486936.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "From a tripped panel at midnight to a full industrial rewiring, booked either way, before you hang up.",
    questions: [
      "Is this a residential or industrial/commercial property?",
      "Is this an electrical emergency, a panel upgrade, or a scheduled installation or inspection?",
      "Do you own the property, and do you know your panel's current amp capacity?",
    ],
    outcome:
      "Routes true emergencies to the next open technician, and books installations and inspections to a proper site visit after confirming property details.",
    headlinePrefix: "A tripped panel at midnight. A rewiring quote by morning.",
    headlineHighlight: "Both booked before your competitor wakes up.",
    subtitle: "Wiring, panels & repairs",
  },
  {
    id: "plumbing",
    name: "Plumbing",
    image:
      "https://images.pexels.com/photos/34938441/pexels-photo-34938441.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline: "Stop the damage, book the dispatch, all in the same call.",
    questions: [
      "Is there an active leak or flooding happening right now?",
      "Have you been able to shut off the water at the main valve?",
      "Is the issue affecting one fixture or the whole property?",
    ],
    outcome:
      "Talks the caller through the shut-off valve while quietly booking the emergency dispatch behind the scenes.",
    headlinePrefix: "A burst pipe floods $10,000 in damage per hour.",
    headlineHighlight:
      "Our AI picks up and talks them through the shut-off valve.",
    subtitle: "Pipes, drains & water heaters",
  },
  {
    id: "pest-control",
    name: "Pest Control",
    image:
      "https://images.pexels.com/photos/4176305/pexels-photo-4176305.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Same-day dispatch for emergencies. Recurring revenue on autopilot.",
    questions: [
      "What are you seeing: ants, rodents, termites, or something else?",
      "Is this a residential or commercial property?",
      "Would you prefer a one-time treatment or an ongoing protection plan?",
    ],
    outcome:
      "Books same-day inspections for active infestations and quietly upsells the recurring protection plan.",
    headlinePrefix: "Nobody waits on a pest emergency.",
    headlineHighlight: "They call the next name on Google in 90 seconds.",
    subtitle: "Termites, rodents & treatments",
  },
  {
    id: "roofing",
    name: "Roofing",
    image:
      "https://images.pexels.com/photos/37704251/pexels-photo-37704251.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Beat the next five roofers to the inspection, and the insurance claim.",
    questions: [
      "What's the roof material: shingle, metal, or tile?",
      "Do you have active leaking or interior water damage right now?",
      "Have you already started an insurance claim for this damage?",
    ],
    outcome:
      "Flags active leaks as same-day emergencies and locks in the inspection before the adjuster even calls.",
    headlinePrefix: "After a storm, homeowners call five roofers in one hour.",
    headlineHighlight: "The one who inspects first wins the claim.",
    subtitle: "Storms, leaks & replacements",
  },
  {
    id: "solar",
    name: "Solar & Energy",
    image:
      "https://images.pexels.com/photos/4254162/pexels-photo-4254162.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline: "Qualify the homeowner before your rep wastes the drive.",
    questions: [
      "What's your average monthly electric bill?",
      "Do you own your home outright, or is there a mortgage on it?",
      "Is any part of your roof shaded by trees for most of the day?",
    ],
    outcome:
      "Filters out renters and shaded roofs instantly, so your reps only drive to homes that actually qualify.",
    headlinePrefix: "Half your solar leads are renters or shaded roofs.",
    headlineHighlight: "Stop wasting your reps' drive time.",
    subtitle: "Panels, installation & site visits",
  },
  {
    id: "law-firms",
    name: "Attorneys & Law Firms",
    image:
      "https://images.pexels.com/photos/8112175/pexels-photo-8112175.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline: "The firm that answers first is the firm that gets the case.",
    questions: [
      "Have you already retained another attorney for this matter?",
      "What type of matter is this: personal injury, family law, immigration, or something else?",
      "Is there an upcoming court date or filing deadline we should know about?",
    ],
    outcome:
      "Delivers a clean, conflict-checked intake to your desk before the caller dials the next firm on the list.",
    headlinePrefix: "The accident victim calling at 9 PM stops dialing",
    headlineHighlight: "the moment someone picks up.",
    subtitle: "Injury, family & commercial",
  },
  {
    id: "weight-loss",
    name: "Weight Loss Clinics",
    image:
      "https://images.pexels.com/photos/12599543/pexels-photo-12599543.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Semaglutide demand doesn't stop at 5 PM. Be the clinic that picks up first.",
    questions: [
      "Are you interested in a GLP-1 program like semaglutide or tirzepatide, or another weight-management plan?",
      "Is this your first time exploring medical weight-loss treatment?",
      "Would you like to book an intake consultation, or do you have questions about pricing and plans first?",
    ],
    outcome:
      "Books the intake consultation while interest is highest, and flags high-intent GLP-1 inquiries so your team follows up first.",
    headlinePrefix:
      "Every GLP-1 inquiry you miss is a $3,000+ patient your competitor books.",
    headlineHighlight: "We answer them all.",
    subtitle: "Semaglutide, GLP-1 & diet plan",
  },
  {
    id: "med-spas",
    name: "Med Spas & Aesthetics",
    image:
      "https://images.pexels.com/photos/3985356/pexels-photo-3985356.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "Turn a 10pm DM or web chat into tomorrow's highest-ticket booking.",
    questions: [
      "Which treatment caught your interest: injectables, laser, or a skin treatment?",
      "Have you visited us before, or would this be your first time?",
      "Would you like a free consultation first, or book straight into treatment?",
    ],
    outcome:
      "Books the consultation while the interest is still hot, and hands your team full context before they even say hello.",
    headlinePrefix: "That 10 PM DM asking about Botox pricing?",
    headlineHighlight: "It's tomorrow's $1,200 appointment.",
    subtitle: "Botox, injectables & aesthetics",
  },
  {
    id: "dental",
    name: "Dentists & Dental Clinics",
    image:
      "https://images.pexels.com/photos/5355924/pexels-photo-5355924.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline:
      "After-hours implant and Invisalign inquiries book with whoever answers first.",
    questions: [
      "Is this for a routine cleaning, a specific treatment like implants or Invisalign, or a dental emergency?",
      "Are you an existing patient, or would this be your first visit?",
      "Would you like to book a consultation, or do you have questions about pricing and financing first?",
    ],
    outcome:
      "Books the consultation while the patient is still on the call, and routes anything clinical to the on-call dentist.",
    headlinePrefix:
      "The patient who calls at 7 PM books with the clinic that picks up.",
    headlineHighlight: "Be that clinic.",
    subtitle: "Implants, Invisalign & cleanings",
  },
  {
    id: "home-care",
    name: "Home & Elder Care",
    image:
      "https://images.pexels.com/photos/7224926/pexels-photo-7224926.jpeg?auto=compress&cs=tinysrgb&w=1000",
    tagline: "Answer the hardest call families make, the moment they make it.",
    questions: [
      "Is this care being arranged for yourself or for a loved one?",
      "What level of support is needed: companionship, post-surgery, or 24/7 nursing care?",
      "How soon does care need to begin?",
    ],
    outcome:
      "Books a care assessment while the family is still deciding who to trust, before they call the next agency.",
    headlinePrefix:
      "Families choosing home care call every agency on the page.",
    headlineHighlight: "The first one to answer wins.",
    subtitle: "Healthcare, nursing & elder care",
  },
];
