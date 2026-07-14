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
} from "lucide-react";

export const caseStudies = [
  {
    client: "Southeast Roofing Company",
    vertical: "Roofing & Exterior Services",
    icon: ShieldCheck,
    size: "15 Crew Members",
    leak: "After storms, homeowners were calling five roofers in the same hour. Calls were missed while crews were on active roofs, and the first roofer to inspect a storm-damage claim usually won it.",
    action:
      "Enabled 24/7 inbound voice response to confirm active leaking, check insurance claim status, and schedule inspections directly into the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "112 Booked",
      responseTime: "First Ring",
      answerRate: "100%",
      recoveredRevenue: "$320,000",
    },
    quote:
      "The first roofer to inspect a storm damage lead wins the insurance claim. By answering every call instantly, we secure the inspection before the homeowner dials the next company.",
    author: "Thomas, Owner",
  },
  {
    client: "Northeast Personal Injury Firm",
    vertical: "Law Firms & Legal Practices",
    icon: Scale,
    size: "6 Attorneys",
    leak: "Accident victims calling at 9 PM stopped dialing the moment someone picked up, and the firm was losing high-value cases to larger 24/7 firms.",
    action:
      "Set up an automated inbound line to perform initial conflict checks, qualify the matter type, and book the intake consultation in the CRM.",
    results: {
      duration: "First 90 Days",
      appointments: "42 Booked",
      responseTime: "First Ring",
      answerRate: "100%",
      recoveredRevenue: "$250,000",
    },
    quote:
      "In personal injury, the first firm to answer gets the case. Our system ensures we never miss a lead, delivering clean, conflict-checked intake forms to my desk by morning.",
    author: "Jessica, Managing Partner",
  },
  {
    client: "Southwest Solar Installer",
    vertical: "Solar Panel Installation Services",
    icon: Sun,
    size: "5 Sales Teams",
    leak: "Sales reps were wasting 15 hours a week driving to homes that were rented, heavily shaded, or had insufficient electric bills.",
    action:
      "Deployed an automated qualification flow via web chat and SMS to verify homeownership and roof shade before scheduling site visits in the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "95 Booked",
      responseTime: "Instant",
      answerRate: "100%",
      recoveredRevenue: "$180,000",
    },
    quote:
      "Solar leads are expensive, and driving to a shaded roof is a total waste of time. Our system filters out the unqualified leads so our reps only visit viable homes.",
    author: "Amanda, Sales VP",
  },
  {
    client: "Midwest Electrical Contractor",
    vertical: "Electricians & Electrical Services",
    icon: Zap,
    size: "22 Electricians",
    leak: "Technicians were dispatched to low-value residential quotes while urgent, high-value commercial jobs were lost to missed calls.",
    action:
      "Configured inbound routing to distinguish between emergency tripped panels and scheduled rewiring quotes, logging property details into the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "74 Booked",
      responseTime: "Under 15s avg.",
      answerRate: "99.5%",
      recoveredRevenue: "$120,000",
    },
    quote:
      "We used to waste drive time on unqualified leads. Now, our system confirms panel specs and property ownership before dispatching anyone, prioritizing our commercial emergencies.",
    author: "Robert, Master Electrician",
  },
  {
    client: "Mid-Atlantic Home Care Agency",
    vertical: "Elderly Care & In-Home Services",
    icon: Home,
    size: "45 Caregivers",
    leak: "Families calling for urgent post-hospital discharge care at 2 AM were reaching voicemail and calling the next agency on Google.",
    action:
      "Set up an empathetic 24/7 inbound voice assistant that qualifies the required care level and schedules in-home assessments directly in the CRM.",
    results: {
      duration: "First 90 Days",
      appointments: "38 Booked",
      responseTime: "First Ring",
      answerRate: "100%",
      recoveredRevenue: "$114,000",
    },
    quote:
      "Families calling at 2 AM need immediate reassurance. Our system now picks up immediately, determines what care they need, and schedules an assessment so they can sleep knowing it is handled.",
    author: "Michael, Agency Owner",
  },
  {
    client: "Southeast HVAC Contractor",
    vertical: "HVAC & Repairing Services",
    icon: Wind,
    size: "18 Dispatch Vehicles",
    leak: "Extreme weather events caused 20%+ of emergency repair calls to drop due to dispatch bottlenecks.",
    action:
      "Integrated concurrent inbound voice handling to verify homeownership, assess system age, and drop emergency jobs directly into the dispatch board.",
    results: {
      duration: "First 30 Days",
      appointments: "145 Booked",
      responseTime: "Instant",
      answerRate: "100%",
      recoveredRevenue: "$87,000",
    },
    quote:
      "During a heatwave, our lines get flooded and real emergencies slip through. Our AI now handles the surge seamlessly and routes the confirmed jobs to our on-call technicians.",
    author: "Sarah, Operations Director",
  },
  {
    client: "Southeast Med Spa",
    vertical: "Med Spas & Aesthetics Centers",
    icon: Sparkles,
    size: "3 Locations",
    leak: "Prospective patients asking for Botox pricing late at night abandoned the chat when forced to wait for morning staff replies.",
    action:
      "Deployed an AI-driven chat flow to handle pricing inquiries, confirm new patient status, and schedule appointments straight into the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "155 Booked",
      responseTime: "Instant",
      answerRate: "99.8%",
      recoveredRevenue: "$65,500",
    },
    quote:
      "Our highest-intent leads come in at 10 PM. Having an automated system answer their questions and secure their booking has completely changed our baseline revenue.",
    author: "Elena, Managing Partner",
  },
  {
    client: "Gulf Coast Pest Control Company",
    vertical: "Pest & Termite Control Services",
    icon: Bug,
    size: "8 Route Techs",
    leak: "Customers spotting active termite activity called competitors if forced to wait on hold for more than 90 seconds.",
    action:
      "Implemented an instant SMS follow-up for web inquiries to qualify infestation type and book same-day inspections in the CRM.",
    results: {
      duration: "First 90 Days",
      appointments: "210 Booked",
      responseTime: "Under 1m avg.",
      answerRate: "98.9%",
      recoveredRevenue: "$58,000",
    },
    quote:
      "People do not wait when they see termites. Our automated follow-up locks in the inspection immediately and even pitches our recurring protection plan before we arrive.",
    author: "James, General Manager",
  },
  {
    client: "Northeast Wellness Clinic",
    vertical: "Weight-Loss & Wellness Clinics",
    icon: HeartPlus,
    size: "4 Practitioners",
    leak: "High-intent Semaglutide inquiries arriving via Instagram DMs after 5 PM were going unanswered until the next day, resulting in a 40% lead drop-off.",
    action:
      "Implemented an automated SMS and web chat response protocol that qualifies treatment history and books intake consultations directly into the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "85 Booked",
      responseTime: "Under 30s avg.",
      answerRate: "100%",
      recoveredRevenue: "$42,500",
    },
    quote:
      "We were losing patients to competitors who answered DMs faster. Now, our calendar is filled with qualified GLP-1 consultations before we open the doors in the morning.",
    author: "David, Clinic Director",
  },
  {
    client: "Midwest Plumbing Company",
    vertical: "Plumbing & Cleaning Services",
    icon: Droplets,
    size: "10 Plumbers",
    leak: "Frantic callers dealing with burst pipes were hanging up and calling competitors when sent to an after-hours answering service.",
    action:
      "Configured a voice AI to guide callers through shutting off the main water valve while simultaneously dispatching the on-call plumber in the CRM.",
    results: {
      duration: "First 30 Days",
      appointments: "54 Booked",
      responseTime: "Instant",
      answerRate: "100%",
      recoveredRevenue: "$45,000",
    },
    quote:
      "Our AI talks the homeowner through stopping the flooding while dispatching the truck. We save the customer thousands in water damage and guarantee the job.",
    author: "Daniel, Head Dispatcher",
  },
];
