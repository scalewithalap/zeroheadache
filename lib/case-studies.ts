import {
  Wind,
  Zap,
  Bug,
  Sun,
  ShieldCheck,
  Droplets,
  Building2,
  Warehouse,
  Trash2,
  Sparkles,
  Wrench,
  Hammer,
} from "lucide-react";

export const caseStudies = [
  {
    client: "Australian Realty Brokerage",
    vertical: "Realtors",
    icon: Building2,
    size: "14 Agents",
    leak: "Buyers texting after open houses and sellers submitting inquiries at night went unanswered until the next morning.",
    action:
      "Deployed an inbound SMS and chat flow that qualifies buyer intent, timeline, and financing status, then books listing consultations.",
    results: {
      duration: "First 60 Days",
      appointments: "93 Booked",
      responseTime: "<9s avg",
      answerRate: "99.6%",
      recoveredRevenue: "$210,000",
    },
    quote:
      "A buyer who texts at 9 PM does not wait until morning. The AI replies in seconds, schedules the showing, and logs financing details in our CRM.",
    author: "Priya, Managing Broker",
  },
  {
    client: "Manchester Auto Centre",
    vertical: "Auto Repair",
    icon: Wrench,
    size: "8 Service Bays",
    leak: "Service advisors were on phone calls answering basic estimate questions instead of attending to vehicles on the shop floor.",
    action:
      "Configured automated call answering to gather vehicle make, model, and symptoms, reserving drop-off slots on the bay schedule.",
    results: {
      duration: "First 60 Days",
      appointments: "175 Booked",
      responseTime: "<6s avg",
      answerRate: "100%",
      recoveredRevenue: "$89,000",
    },
    quote:
      "My advisors can focus on the vehicles in front of them now. Inbound calls get answered, details are logged, and drop-off slots are reserved.",
    author: "Hamish, General Manager",
  },
  {
    client: "Apex Commercial Cleaning",
    vertical: "Commercial Cleaning",
    icon: Sparkles,
    size: "35 Cleaners",
    leak: "Property managers requesting facility cleaning walkthroughs after business hours booked with whichever janitorial company responded first.",
    action:
      "Implemented an automated intake assistant that captures square footage, cleaning frequency, and facility type to book on-site walkthroughs.",
    results: {
      duration: "First 90 Days",
      appointments: "62 Booked",
      responseTime: "<7s avg",
      answerRate: "100%",
      recoveredRevenue: "$142,000",
    },
    quote:
      "Facility managers send RFPs and walkthrough requests after hours. Answering in seconds allows us to get on-site before other bids arrive.",
    author: "Elena, Business Development Director",
  },
  {
    client: "Canadian Electrician",
    vertical: "Electrical",
    icon: Zap,
    size: "22 Electricians",
    leak: "Technicians were dispatched to low-value residential calls while urgent commercial electrical contracts were missed.",
    action:
      "Configured inbound routing to distinguish between emergency panel outages and scheduled rewiring estimates, logging specs into the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "74 Booked",
      responseTime: "<15s avg",
      answerRate: "99.5%",
      recoveredRevenue: "$120,000",
    },
    quote:
      "We used to waste drive time on unqualified inquiries. Now the agent confirms panel specs and property ownership before dispatching anyone.",
    author: "Robert, Master Electrician",
  },
  {
    client: "Greater Toronto Plumbing",
    vertical: "Plumbing",
    icon: Droplets,
    size: "10 Plumbers",
    leak: "Callers dealing with burst pipes after hours hung up and dialed competitors when routed to a generic answering service.",
    action:
      "Configured AI voice triage to guide callers through shutting off the main water valve while dispatching the on-call plumber in the CRM.",
    results: {
      duration: "First 30 Days",
      appointments: "54 Booked",
      responseTime: "<6s avg",
      answerRate: "100%",
      recoveredRevenue: "$45,000",
    },
    quote:
      "The agent walks the homeowner through shutting off the main valve while it dispatches my truck. The customer prevents water damage, and we secure the job.",
    author: "Daniel, Head Dispatcher",
  },
  {
    client: "Texas HVAC Contractor",
    vertical: "HVAC",
    icon: Wind,
    size: "18 Dispatch Vehicles",
    leak: "Extreme weather events caused more than 20% of emergency repair calls to drop when the dispatch line became overloaded.",
    action:
      "Integrated concurrent voice handling to verify property ownership, assess system age, and log emergency jobs on the dispatch board.",
    results: {
      duration: "First 30 Days",
      appointments: "145 Booked",
      responseTime: "<6s avg",
      answerRate: "100%",
      recoveredRevenue: "$87,000",
    },
    quote:
      "During summer heatwaves our lines flood and real emergencies slip through. The agent takes the surge, confirms emergencies, and routes jobs directly to our on-call techs.",
    author: "Sarah, Operations Director",
  },
  {
    client: "Heritage Home Renovation",
    vertical: "Home Renovation",
    icon: Hammer,
    size: "4 Project Teams",
    leak: "High-budget kitchen and bathroom renovation inquiries stalled because project managers were tied up on job sites during the day.",
    action:
      "Deployed automated qualification to confirm homeownership, scope of renovation, and budget range before scheduling design consultations.",
    results: {
      duration: "First 60 Days",
      appointments: "48 Booked",
      responseTime: "<10s avg",
      answerRate: "100%",
      recoveredRevenue: "$265,000",
    },
    quote:
      "Renovation projects are high-ticket and require qualification. The agent screens budget expectations and books consultations with serious homeowners.",
    author: "Mark, Principal Contractor",
  },
  {
    client: "Gulf Coast Roofing",
    vertical: "Roofers",
    icon: ShieldCheck,
    size: "15 Crew Members",
    leak: "Homeowners called several roofers within the same hour after storms. Calls went to voicemail while crews worked on roofs.",
    action:
      "Enabled 24/7 voice response to verify active leaks, record insurance claim status, and schedule inspections in the CRM.",
    results: {
      duration: "First 60 Days",
      appointments: "112 Booked",
      responseTime: "<6s avg",
      answerRate: "100%",
      recoveredRevenue: "$320,000",
    },
    quote:
      "The first roofer on-site usually wins the insurance claim. Now storm calls get answered immediately and inspections are locked on my calendar.",
    author: "Tom, Owner",
  },
  {
    client: "Benelux Pest Control",
    vertical: "Pest Control",
    icon: Bug,
    size: "8 Route Techs",
    leak: "Customers seeing active termite swarms abandoned calls when placed on hold for more than 90 seconds.",
    action:
      "Implemented instant SMS and voice follow-up to identify infestation type and schedule same-day inspection visits in the CRM.",
    results: {
      duration: "First 90 Days",
      appointments: "210 Booked",
      responseTime: "<11s avg",
      answerRate: "98.9%",
      recoveredRevenue: "$58,000",
    },
    quote:
      "Callers do not wait when they find termites. The agent books the inspection window right away and introduces our recurring protection plan.",
    author: "James, General Manager",
  },
  {
    client: "Metro Hauling & Junk",
    vertical: "Junk Removal",
    icon: Trash2,
    size: "6 Hauling Crews",
    leak: "Photo quote requests submitted on Instagram and web forms went unaddressed for hours while trucks were on routes.",
    action:
      "Set up automated SMS and DM intake that receives job photos, estimates truck space requirements, and books pickup windows.",
    results: {
      duration: "First 60 Days",
      appointments: "130 Booked",
      responseTime: "<8s avg",
      answerRate: "99.2%",
      recoveredRevenue: "$68,000",
    },
    quote:
      "People want a fast ballpark and a pickup date. The AI responds within seconds, gets the details, and puts the job directly on the route schedule.",
    author: "Marcus, Co-Founder",
  },
  {
    client: "Australian Solar Installer",
    vertical: "Solar",
    icon: Sun,
    size: "5 Sales Teams",
    leak: "Sales reps spent hours driving to properties that were rented or had heavily shaded roofs that did not qualify.",
    action:
      "Deployed automated qualification via web chat and SMS to verify homeownership and roof shade before booking site consultations.",
    results: {
      duration: "First 60 Days",
      appointments: "95 Booked",
      responseTime: "<4s avg",
      answerRate: "100%",
      recoveredRevenue: "$180,000",
    },
    quote:
      "Driving to a shaded roof is a waste of a sales rep's day. The agent filters out properties that do not qualify so reps only visit viable homes.",
    author: "Amanda, Sales VP",
  },
  {
    client: "Midwest Garage Door Solutions",
    vertical: "Garage Door Repair",
    icon: Warehouse,
    size: "12 Service Vans",
    leak: "Homeowners with cars trapped behind broken torsion springs called multiple repair services until someone answered immediately.",
    action:
      "Deployed 24/7 inbound voice response to identify spring breaks, confirm door dimensions, and dispatch emergency repair techs.",
    results: {
      duration: "First 45 Days",
      appointments: "88 Booked",
      responseTime: "<5s avg",
      answerRate: "100%",
      recoveredRevenue: "$76,000",
    },
    quote:
      "When a spring snaps on a Monday morning, people need a technician immediately. The AI books the service slot before they dial the next shop.",
    author: "Dave, Service Manager",
  },
];
