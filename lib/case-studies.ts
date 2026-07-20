import {
  Sparkles,
  Home,
  Wind,
  Zap,
  Bug,
  Sun,
  ShieldCheck,
  Droplets,
  Scale,
  HeartPlus,
  Stethoscope,
  Building2,
} from "lucide-react";

export const caseStudies = [
  {
    client: "Gulf Coast Roofing Company",
    vertical: "Roofing",
    icon: ShieldCheck,
    size: "15 Crew Members",
    leak: "After storms, homeowners call five roofers in the same hour. Calls were missed while crews were on active roofs, and the first roofer to inspect a storm-damage claim usually won it.",
    action:
      "Enabled 24/7 inbound voice response to confirm active leaking, check insurance claim status, and schedule inspections directly into the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "112 Booked",
      responseTime: "<6s in avg.",
      answerRate: "100%",
      recoveredRevenue: "$320,000",
    },
    quote:
      "First roofer on the roof wins the claim. Now every storm call gets answered right away, and the inspection is on my calendar before the homeowner dials the next company on the list.",
    author: "Tom, Owner",
  },
  {
    client: "Pacific Northwest Realty Brokerage",
    vertical: "Realtors",
    icon: Building2,
    size: "14 Agents",
    leak: "Buyers texting after open houses and sellers submitting web inquiries at night were going unanswered until morning, by which point they had booked a showing with the next agent who replied.",
    action:
      "Deployed an inbound SMS and web chat flow that qualifies buyer or seller intent, timeline, and pre-approval status, then books the showing or listing consultation directly into the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "93 Booked",
      responseTime: "<9s in avg.",
      answerRate: "99.6%",
      recoveredRevenue: "$210,000",
    },
    quote:
      "The buyer who texts at 9 PM is not waiting till morning, they are texting the next agent. Now the inquiry gets a reply in seconds, the showing goes on my calendar, and I walk in to a full day instead of an empty inbox.",
    author: "Priya, Managing Broker",
  },
  {
    client: "North of England Personal Injury Firm",
    vertical: "Law firms",
    icon: Scale,
    size: "6 Attorneys",
    leak: "Accident victims calling at 9 PM stopped dialing the moment someone picked up, and the firm was losing high-value cases to larger 24/7 firms.",
    action:
      "Set up an automated inbound line to perform initial conflict checks, qualify the matter type, and book the intake consultation in the CRM.",
    results: {
      duration: "First 90 Days",
      appointments: "42 Booked",
      responseTime: "<8s in avg.",
      answerRate: "100%",
      recoveredRevenue: "$250,000",
    },
    quote:
      "In personal injury, the first firm to answer gets the case. Now we never miss a lead, and a clean, conflict-checked intake form is on my desk by the time I walk in.",
    author: "Jessica, Managing Partner",
  },
  {
    client: "Australian Capital Solar Installer",
    vertical: "Solar",
    icon: Sun,
    size: "5 Sales Teams",
    leak: "Sales reps were wasting 15 hours a week driving to homes that were rented, heavily shaded, or had electric bills too low to qualify.",
    action:
      "Deployed an automated qualification flow via web chat and SMS to verify homeownership and roof shade before scheduling site visits in the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "95 Booked",
      responseTime: "<4s in avg.",
      answerRate: "100%",
      recoveredRevenue: "$180,000",
    },
    quote:
      "Solar leads are expensive, and driving to a shaded roof is a complete waste of a day. The agent filters out the homes that do not qualify, so my reps only drive to ones worth the trip.",
    author: "Amanda, Sales VP",
  },
  {
    client: "Canadian Prairies Electrical Contractor",
    vertical: "Electrical",
    icon: Zap,
    size: "22 Electricians",
    leak: "Technicians were dispatched to low-value residential quotes while urgent, high-value commercial jobs were lost to missed calls.",
    action:
      "Configured inbound routing to distinguish between emergency tripped panels and scheduled rewiring quotes, logging property details into the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "74 Booked",
      responseTime: "<15s in avg.",
      answerRate: "99.5%",
      recoveredRevenue: "$120,000",
    },
    quote:
      "We used to waste drive time on unqualified leads. Now the agent confirms the panel specs and property ownership before it dispatches anyone, and the commercial emergencies get priority.",
    author: "Robert, Master Electrician",
  },
  {
    client: "Scottish Highlands Home Care Agency",
    vertical: "Home care",
    icon: Home,
    size: "45 Caregivers",
    leak: "Families needing urgent post-hospital care after hours hit voicemail and immediately called the next agency on Google.",
    action:
      "Set up an empathetic 24/7 inbound voice assistant that qualifies the required care level and schedules in-home assessments directly in the CRM.",
    results: {
      duration: "First 90 Days",
      appointments: "38 Booked",
      responseTime: "<5s in avg.",
      answerRate: "100%",
      recoveredRevenue: "$114,000",
    },
    quote:
      "Families calling at 2 AM need someone to pick up. The agent answers right away, works out what level of care they need, and books the assessment. They can get back to sleep knowing it is handled.",
    author: "Michael, Agency Owner",
  },
  {
    client: "Texas HVAC Contractor",
    vertical: "HVAC",
    icon: Wind,
    size: "18 Dispatch Vehicles",
    leak: "Extreme weather events caused more than 20% of emergency repair calls to drop because the dispatch line flooded.",
    action:
      "Integrated concurrent inbound voice handling to verify homeownership, assess system age, and drop emergency jobs directly into the dispatch board.",
    results: {
      duration: "First 30 Days",
      appointments: "145 Booked",
      responseTime: "<6s in avg.",
      answerRate: "100%",
      recoveredRevenue: "$87,000",
    },
    quote:
      "During a heatwave our lines flood and real emergencies slip through. The agent takes the surge, confirms which calls are actual emergencies, and routes the confirmed jobs to our on-call techs.",
    author: "Sarah, Operations Director",
  },
  {
    client: "Catalan Med Spa Group",
    vertical: "Med spas",
    icon: Sparkles,
    size: "3 Locations",
    leak: "Prospective patients asking for aesthetic treatment pricing late at night abandoned the chat when forced to wait for morning staff replies.",
    action:
      "Deployed an AI-driven chat flow to handle pricing inquiries, confirm new patient status, and schedule appointments straight into the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "155 Booked",
      responseTime: "<8s in avg.",
      answerRate: "99.8%",
      recoveredRevenue: "$65,500",
    },
    quote:
      "Our highest-intent leads come in at 10 PM. Now something answers their questions and secures the booking there and then, instead of losing them to whoever they message next.",
    author: "Elena, Managing Partner",
  },
  {
    client: "Benelux Pest Control Company",
    vertical: "Pest control",
    icon: Bug,
    size: "8 Route Techs",
    leak: "Customers spotting active termite activity called competitors if forced to wait on hold for more than 90 seconds.",
    action:
      "Implemented an instant SMS follow-up for web inquiries to qualify infestation type and book same-day inspections in the CRM.",
    results: {
      duration: "First 90 Days",
      appointments: "210 Booked",
      responseTime: "<11s in avg.",
      answerRate: "98.9%",
      recoveredRevenue: "$58,000",
    },
    quote:
      "People do not wait when they see termites. The agent locks in the inspection right away, and it even mentions our recurring protection plan before my tech gets there.",
    author: "James, General Manager",
  },
  {
    client: "Lombardy Wellness Clinic",
    vertical: "Weight loss",
    icon: HeartPlus,
    size: "4 Practitioners",
    leak: "High-intent GLP-1 inquiries arriving via Instagram DMs after 5 PM were going unanswered until the next day, with roughly 40% of those leads dropping off.",
    action:
      "Implemented an automated SMS and web chat response protocol that qualifies treatment history and books intake consultations directly into the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "85 Booked",
      responseTime: "<12s in avg.",
      answerRate: "100%",
      recoveredRevenue: "$42,500",
    },
    quote:
      "We were losing patients to clinics that answered DMs faster. Now my calendar is full of qualified GLP-1 consults before I open the door in the morning.",
    author: "David, Clinic Director",
  },
  {
    client: "Greater Toronto Plumbing Company",
    vertical: "Plumbing",
    icon: Droplets,
    size: "10 Plumbers",
    leak: "Frantic callers dealing with burst pipes were hanging up and calling competitors when sent to an after-hours answering service.",
    action:
      "Configured a voice AI to guide callers through shutting off the main water valve while simultaneously dispatching the on-call plumber in the CRM.",
    results: {
      duration: "First 30 Days",
      appointments: "54 Booked",
      responseTime: "<6s in avg.",
      answerRate: "100%",
      recoveredRevenue: "$45,000",
    },
    quote:
      "The agent walks the homeowner through shutting off the main valve while it dispatches my truck. The customer saves thousands in water damage, and I get the job.",
    author: "Daniel, Head Dispatcher",
  },
  {
    client: "Swiss Lakeside Dental Group",
    vertical: "Dental",
    icon: Stethoscope,
    size: "4 Dentists, 2 Locations",
    leak: "After-hours implant and Invisalign inquiries from working professionals were going to voicemail, and patients were booking with chain clinics that had online scheduling.",
    action:
      "Deployed a HIPAA-aware inbound voice and chat flow that books consultations, answers common treatment questions within approved limits, and routes anything clinical to the on-call dentist.",
    results: {
      duration: "First 75 Days",
      appointments: "67 Booked",
      responseTime: "<7s in avg.",
      answerRate: "100%",
      recoveredRevenue: "$96,000",
    },
    quote:
      "My patients work during the day and call in the evening. Before, they hit voicemail and booked with the chain down the road. Now the phone gets answered, the consult goes on my calendar, and I never have to give clinical advice through a bot, which was the part I was worried about.",
    author: "Dr. Lena, Practice Owner",
  },
  {
    client: "Singapore Commercial Facilities Firm",
    vertical: "Electrical",
    icon: Building2,
    size: "9 Site Engineers",
    leak: "Facility managers at office towers reported tripped panels and riser faults outside business hours, and the on-call engineer was missing calls while already on a job.",
    action:
      "Configured inbound triage that separates life-safety faults from routine maintenance, logs the building and panel details, and books the next available engineer slot in the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "58 Booked",
      responseTime: "<9s in avg.",
      answerRate: "100%",
      recoveredRevenue: "$138,000",
    },
    quote:
      "A tripped riser at a tower at midnight is not the same job as a routine lighting check. The agent works out which one it is, grabs the building and panel details, and books the right engineer. My team stops playing phone tag at 1 AM.",
    author: "Wei, Operations Lead",
  },
  {
    client: "Rhine-Ruhr HVAC Contractor",
    vertical: "HVAC",
    icon: Wind,
    size: "24 Technicians",
    leak: "During a summer heatwave, the office could not answer fast enough and callers were booking with the next installer on Google within minutes.",
    action:
      "Deployed concurrent inbound voice handling with German-language qualification, verifying building type and system age, and booking diagnostic visits directly into the dispatch CRM.",
    results: {
      duration: "First 45 Days",
      appointments: "168 Booked",
      responseTime: "<4s in avg.",
      answerRate: "99.7%",
      recoveredRevenue: "$152,000",
    },
    quote:
      "In a heatwave every installer in the city is busy. The difference between getting the job and losing it is who picks up. We pick up now, every time, in German, and the job is on the board before the caller hangs up.",
    author: "Klaus, Managing Director",
  },
  {
    client: "Nordic Family Law Practice",
    vertical: "Law firms",
    icon: Scale,
    size: "5 Attorneys",
    leak: "Potential clients calling about divorce and custody matters outside office hours were leaving voicemails that went unanswered until the next day, by which point they had spoken to another firm.",
    action:
      "Set up a sensitive after-hours inbound line that performs conflict checks, qualifies the matter type, and books a confidential consultation in the CRM without recording sensitive detail.",
    results: {
      duration: "First 90 Days",
      appointments: "47 Booked",
      responseTime: "<6s in avg.",
      answerRate: "100%",
      recoveredRevenue: "$210,000",
    },
    quote:
      "Family law callers at night are anxious, and they do not leave voicemails, they call the next firm. The agent picks up, does the conflict check, and books the consult. They do not get legal advice, and they do not get a machine that does not understand the situation either.",
    author: "Ingrid, Senior Partner",
  },
];
