import {
  HardHat,
  Droplets,
  Truck,
  TreePine,
  Warehouse,
  Waves,
} from "lucide-react";

export const caseStudies = [
  {
    client: "SolidBase Foundations",
    vertical: "Foundation Repair",
    icon: HardHat,
    size: "6 Inspection Crews",
    leak: "Homeowners noticing new cracks called multiple contractors in the same afternoon. Calls went to voicemail while crews were on job sites.",
    action:
      "Deployed an AI front desk to answer every call, collect crack locations and symptom severity, and book structural inspections directly into the crew calendar.",
    results: {
      duration: "First 60 Days",
      appointments: "82 Booked",
      responseTime: "<8s avg",
      answerRate: "100%",
      recoveredRevenue: "$195,000",
    },
    quote:
      "Homeowners who see a new crack call three or four companies in a row. We used to miss half of those because we were on-site. Now every call is answered and the inspection is on our calendar before they try the next contractor.",
    author: "Jake, Operations Manager",
  },
  {
    client: "DryShield Waterproofing",
    vertical: "Basement Waterproofing",
    icon: Droplets,
    size: "10 Waterproofing Crews",
    leak: "Storm events flooded the dispatch line with panicked homeowners. More than 30% of calls dropped because the line was busy.",
    action:
      "Configured concurrent call handling to triage active flooding versus preventive assessments and book inspection windows into the crew calendar.",
    results: {
      duration: "First 45 Days",
      appointments: "96 Booked",
      responseTime: "<7s avg",
      answerRate: "99.8%",
      recoveredRevenue: "$168,000",
    },
    quote:
      "During heavy rain our phones ring nonstop. We used to lose a third of those callers to busy signals. The AI takes the surge, figures out who has standing water right now, and gets them on the schedule.",
    author: "Karen, Dispatch Lead",
  },
  {
    client: "SwiftRelo Movers",
    vertical: "Packers & Movers",
    icon: Truck,
    size: "8 Moving Crews",
    leak: "Families planning a move called during lunch hours or weekends. Calls went to voicemail while dispatchers and crews were loading trucks on-site.",
    action:
      "Deployed the AI front desk to answer every call, collect move origin and destination, bedroom count, and preferred dates, and schedule on-site or video estimates directly on the dispatch calendar.",
    results: {
      duration: "First 60 Days",
      appointments: "118 Booked",
      responseTime: "<6s avg",
      answerRate: "100%",
      recoveredRevenue: "$162,000",
    },
    quote:
      "When someone is moving, they call three companies in a row. Whoever confirms dates first gets the deposit. The AI handles intake, grabs inventory details, and schedules the estimate before they call the next mover.",
    author: "Marcus, Dispatch Operations",
  },
  {
    client: "Canopy Tree Experts",
    vertical: "Tree Services",
    icon: TreePine,
    size: "8 Removal Crews",
    leak: "After storms, homeowners with downed trees called four or five companies until someone answered. Calls went to voicemail while crews were on active removals.",
    action:
      "Set up concurrent storm-call handling to confirm hazard type, log proximity to structures and power lines, and book emergency dispatch or routine estimates.",
    results: {
      duration: "First 30 Days",
      appointments: "110 Booked",
      responseTime: "<5s avg",
      answerRate: "100%",
      recoveredRevenue: "$142,000",
    },
    quote:
      "After a big storm we get 50 calls in two hours. My guys are all out on jobs. The AI answers every single one, figures out if a tree is on the roof or just needs trimming, and fills the schedule for the next three days.",
    author: "Mike, Owner",
  },
  {
    client: "ClearBlue Pool Care",
    vertical: "Pool Services",
    icon: Waves,
    size: "14 Route Techs",
    leak: "Homeowners dealing with cloudy water or broken pump motors called several services in one afternoon. Techs were in the field and missed inbound calls.",
    action:
      "Implemented the AI front desk to triage urgent pump repairs versus weekly service requests, collect pool equipment details, and schedule diagnostic visits into route calendars.",
    results: {
      duration: "First 60 Days",
      appointments: "94 Booked",
      responseTime: "<6s avg",
      answerRate: "100%",
      recoveredRevenue: "$118,000",
    },
    quote:
      "In the summer, our phones ring all day while techs are out cleaning filters and testing chemicals. The AI captures the pool issue, grabs the address, and books the diagnostic visit right into our route schedule.",
    author: "Chris, General Manager",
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
