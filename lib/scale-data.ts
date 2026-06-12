export type ServiceTier = "Single System" | "Complete AI Business System" | "Enterprise Custom";

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  tier: ServiceTier;
  tierLabel: string;
  category: "Sales & Revenue" | "Customer Support" | "Operations";
  promise: string;
  summary: string;
  bestFit: string[];
  buyers: string[];
  companyTypes: string[];
  problem: string;
  solution: string;
  deliverables: string[];
  scope: string[];
  notIncluded: string[];
  setup: string;
  retainer: string;
  timeToValue: string;
  retainerCoverage: string[];
  usageCosts?: string[];
  addOns: string[];
  kpis: string[];
  upsells: string[];
  caseStudies: string[];
};

export type CaseStudy = {
  slug: string;
  service: string;
  industry: string;
  title: string;
  problem: string;
  system: string;
  impact: string;
  metric: string;
};

export type Industry = {
  slug: string;
  name: string;
  decisionMakers: string;
  pain: string;
  recommendedServices: string[];
  proof: string;
};

export const services: Service[] = [
  {
    slug: "revenue-capture-system",
    name: "The Revenue Capture System",
    shortName: "Revenue Capture",
    tier: "Single System",
    tierLabel: "Individual Systems",
    category: "Sales & Revenue",
    promise: "Every Lead Responded To. Every Opportunity Followed Up. Zero Leads Forgotten.",
    summary:
      "The Revenue Capture System helps businesses respond to new leads instantly, qualify them, follow up automatically, and reactivate old opportunities sitting in the CRM.",
    bestFit: [
      "Inbound leads are lost to slow follow-up",
      "No consistent follow-up sequence after the first touch",
      "CRM is full of old leads that are never contacted",
    ],
    buyers: ["Founder / Owner", "Sales Manager", "Marketing Lead", "Operations Manager"],
    companyTypes: [
      "Dental practices",
      "Medical spas",
      "HVAC companies",
      "Law firms",
      "Real estate agencies",
      "Insurance agencies",
      "Coaching businesses",
      "Marketing agencies",
      "Home services companies",
    ],
    problem:
      "Most local businesses lose revenue because they fail to respond fast enough or follow up long enough. Conversion rates drop sharply after just five minutes.",
    solution:
      "The system responds to new leads in seconds via SMS and email, qualifies them with business-specific questions, runs multi-day follow-up sequences, and reactivates dormant CRM contacts.",
    deliverables: [
      "Lead source integration",
      "CRM integration",
      "Lead qualification logic",
      "SMS/email response templates",
      "Follow-up sequence (Day 0 to Day 7)",
      "Dormant lead reactivation campaign",
      "Reply classification",
      "Human handoff rules",
      "Reporting dashboard",
    ],
    scope: [
      "1 business brand",
      "1 CRM integration",
      "1 primary lead source",
      "Up to 10 follow-up touchpoints",
      "Up to 3 lead segments",
    ],
    notIncluded: [
      "Paid ads management",
      "Full CRM rebuild",
      "Lead list building",
      "Complex multi-location routing",
    ],
    setup: "$5,000",
    retainer: "$1,000/month",
    timeToValue: "3-5 business days",
    retainerCoverage: [
      "Message refinement",
      "Qualification tuning",
      "Sequence monitoring",
      "Monthly optimization",
      "Issue resolution",
    ],
    addOns: [
      "Additional lead sources",
      "Custom multi-step qualification",
      "Advanced ROI tracking",
    ],
    kpis: [
      "Lead response time",
      "Lead-to-appointment conversion",
      "Reactivated lead volume",
      "Pipeline velocity",
    ],
    upsells: [
      "24/7 Reception & Booking System",
      "Retention & Growth System",
    ],
    caseStudies: ["revenue-capture-dental", "revenue-capture-legal"],
  },
  {
    slug: "reception-booking-system",
    name: "The 24/7 Reception & Booking System",
    shortName: "Reception & Booking",
    tier: "Single System",
    tierLabel: "Individual Systems",
    category: "Customer Support",
    promise: "Every Call Answered. Every Question Handled. Every Appointment Booked.",
    summary:
      "An AI-powered front desk that answers inbound calls, handles common questions, books appointments, and recovers missed calls automatically.",
    bestFit: [
      "Calls go unanswered after hours or during busy times",
      "Front desk staff is overwhelmed by repetitive questions",
      "Missed calls translate directly to lost revenue",
    ],
    buyers: ["Founder / Owner", "Practice Owner", "Office Manager", "Front Desk Lead"],
    companyTypes: [
      "Dental practices",
      "Medical spas",
      "Law firms",
      "HVAC companies",
      "Plumbing & Home services",
      "Chiropractic & Wellness clinics",
      "Property management companies",
    ],
    problem:
      "Local businesses lose high-intent customers when calls go unanswered. Every missed call is a lead who will likely call a competitor next.",
    solution:
      "The system answers 24/7, handles FAQs (hours, insurance, pricing), syncs with your calendar to book appointments, sends SMS reminders, and texts back missed callers immediately.",
    deliverables: [
      "AI Voice Receptionist setup",
      "Call flow and script design",
      "FAQ and objection handling",
      "Calendar integration",
      "CRM logging",
      "Missed-call text-back workflow",
      "Appointment reminders",
      "Call summaries",
    ],
    scope: [
      "1 business location",
      "Up to 3 major call flows",
      "1 calendar integration",
      "Up to 15 FAQ intents",
      "Missed-call recovery flow",
    ],
    notIncluded: [
      "Multi-location call trees",
      "Emergency dispatch compliance",
      "Full phone system migration",
      "Outbound cold calling",
    ],
    setup: "$7,500",
    retainer: "$1,500/month",
    timeToValue: "7-10 business days",
    retainerCoverage: [
      "Call-flow tuning",
      "Script refinement",
      "FAQ updates",
      "Monthly performance review",
      "Integration maintenance",
    ],
    usageCosts: [
      "Voice minutes",
      "Phone number provisioning",
      "SMS messages",
    ],
    addOns: [
      "Multilingual voice support",
      "Advanced outbound follow-up",
      "Custom IVR logic",
    ],
    kpis: [
      "Call answer rate",
      "Missed-call recovery rate",
      "Appointments booked",
      "Front-desk hours saved",
    ],
    upsells: [
      "Revenue Capture System",
      "Retention & Growth System",
    ],
    caseStudies: ["reception-medspa", "reception-hvac"],
  },
  {
    slug: "retention-growth-system",
    name: "The Retention & Growth System",
    shortName: "Retention & Growth",
    tier: "Single System",
    tierLabel: "Individual Systems",
    category: "Sales & Revenue",
    promise: "Past Customers Coming Back. Reviews Rolling In. Referrals on Autopilot.",
    summary:
      "A database monetization engine that turns past customers into repeat bookings, reviews, and referrals automatically.",
    bestFit: [
      "No consistent review or referral process",
      "Happy customers are not leveraged for growth",
      "Past customers are forgotten once a project ends",
    ],
    buyers: ["Founder / Owner", "Marketing Lead", "Operations Manager"],
    companyTypes: [
      "Dental practices",
      "Medical spas",
      "HVAC & Home services",
      "Accounting firms",
      "Law firms",
      "Insurance agencies",
      "Real estate agencies",
    ],
    problem:
      "Acquiring new customers is 5-25x more expensive than retaining existing ones. Most businesses focus on ads while ignoring the goldmine in their existing database.",
    solution:
      "The system automates Google review requests, sentiment-based feedback routing, referral prompts, rebooking reminders, and lapsed customer reactivation campaigns.",
    deliverables: [
      "CRM segmentation",
      "Review request workflow",
      "Referral request workflow",
      "Rebooking reminder workflow",
      "Lapsed customer reactivation campaign",
      "Sentiment-based routing",
      "Staff escalation rules",
      "Campaign reporting",
    ],
    scope: [
      "1 CRM / Customer database",
      "Up to 3 customer segments",
      "1 review platform integration",
      "1 referral mechanism",
      "1 reactivation campaign",
    ],
    notIncluded: [
      "Full CRM cleanup",
      "Paid ad retargeting",
      "Loyalty app development",
      "Advanced churn prediction",
    ],
    setup: "$5,000",
    retainer: "$1,000/month",
    timeToValue: "5-7 business days",
    retainerCoverage: [
      "Campaign monitoring",
      "Segment tuning",
      "Review response templates",
      "Monthly performance review",
      "Reactivation cycle updates",
    ],
    addOns: [
      "Additional review platforms",
      "Custom loyalty logic",
      "Advanced seasonal campaigns",
    ],
    kpis: [
      "Reviews generated",
      "Referrals generated",
      "Repeat booking rate",
      "Customer lifetime value lift",
    ],
    upsells: [
      "Revenue Capture System",
      "Admin & Document Automation System",
    ],
    caseStudies: ["retention-dental", "retention-accounting"],
  },
  {
    slug: "admin-document-automation",
    name: "The Admin & Document Automation System",
    shortName: "Admin & Document",
    tier: "Single System",
    tierLabel: "Individual Systems",
    category: "Operations",
    promise: "Documents In. Clean Data Out. Manual Admin Work Eliminated.",
    summary:
      "An automated pipeline that turns paperwork, invoices, and intake forms into structured data and moves it directly into your existing tools.",
    bestFit: [
      "Staff spends hours on repetitive data entry",
      "Onboarding or processing is slowed down by documents",
      "Manual filing and sorting causes errors and delay",
    ],
    buyers: ["COO / Ops Lead", "Founder", "Practice Manager", "Accounting Lead"],
    companyTypes: [
      "Law firms",
      "Accounting & CPA firms",
      "Insurance agencies",
      "Property management companies",
      "Recruiting agencies",
      "Medical & Dental practices",
    ],
    problem:
      "Administrative drag quietly eats profit. Teams waste 60-70% of their time on manual tasks like reading forms, copying data, and filing documents.",
    solution:
      "The system extracts data from documents, validates it for accuracy, flags missing information, files documents automatically, and pushes the data into your CRM or spreadsheets.",
    deliverables: [
      "Workflow mapping",
      "Document type analysis",
      "AI extraction schema",
      "Validation rules",
      "Exception handling workflow",
      "CRM/Spreadsheet integration",
      "Human review queue",
      "Optional internal SOP assistant",
    ],
    scope: [
      "1 workflow family",
      "1 document type",
      "Up to 10 extraction fields",
      "Standard validation rules",
      "Standard exception routing",
    ],
    notIncluded: [
      "Historical data backfill",
      "Handwritten document processing",
      "Custom OCR model training",
      "ERP rebuilds",
    ],
    setup: "$10,000",
    retainer: "$2,000/month",
    timeToValue: "10-14 days",
    retainerCoverage: [
      "Workflow monitoring",
      "Extraction tuning",
      "Validation rule updates",
      "Monthly accuracy review",
      "Integration maintenance",
    ],
    addOns: [
      "Additional document types",
      "Custom validation logic",
      "Advanced approval workflows",
    ],
    kpis: [
      "Admin hours saved",
      "Processing time reduction",
      "Error rate reduction",
      "Exception rate",
    ],
    upsells: [
      "Complete AI Business System",
      "Retention & Growth System",
    ],
    caseStudies: ["admin-law", "admin-property"],
  },
  {
    slug: "complete-ai-business-system",
    name: "The Complete AI Business System",
    shortName: "Complete System",
    tier: "Complete AI Business System",
    tierLabel: "Full Stack Implementation",
    category: "Operations",
    promise: "The full front-to-back AI rollout.",
    summary:
      "The premium full-stack implementation covering both revenue capture and operational automation. It installs all 4 Core AI Systems in a unified architecture.",
    bestFit: [
      "You want a total business transformation, not just one bottleneck solved",
      "You have multiple departments struggling with manual workflows",
      "You want a unified data layer across sales, support, and operations",
    ],
    buyers: ["Founder / Owner", "CEO", "COO"],
    companyTypes: [
      "Growth-stage local businesses",
      "Established medical practices",
      "Mid-size law firms",
      "Scaling home services brands",
    ],
    problem:
      "Implementing point solutions creates fragmented data silos. Businesses need a unified architecture where front-office lead capture directly informs back-office operations and retention strategies.",
    solution:
      "A complete installation of the Revenue Capture, 24/7 Reception, Retention & Growth, and Admin & Document Automation systems, integrated into a single dashboard.",
    deliverables: [
      "Full installation of all 4 Core AI Systems",
      "Unified reporting dashboard",
      "Cross-system data sharing logic",
      "Priority API routing",
      "Comprehensive staff training",
    ],
    scope: [
      "All features of the 4 individual systems",
      "Unified CRM and ERP integration",
      "Executive reporting suite",
    ],
    notIncluded: [
      "Proprietary foundation model training",
      "Full bespoke software application development",
    ],
    setup: "$25,000",
    retainer: "$5,000/month",
    timeToValue: "4-6 weeks",
    retainerCoverage: [
      "Cross-system optimization",
      "Priority issue resolution",
      "Monthly executive ROI reviews",
      "Continuous prompt tuning",
    ],
    addOns: [
      "Custom analytics dashboards",
      "Advanced multi-location rollout",
    ],
    kpis: [
      "Total business revenue lift",
      "Overall admin hours saved",
      "System-wide automation rate",
    ],
    upsells: [
      "Enterprise Custom Logic",
    ],
    caseStudies: ["revenue-capture-dental", "admin-law"],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "revenue-capture-dental",
    service: "The Revenue Capture System",
    industry: "Dental Practices",
    title: "Projected $6,000/mo in recovered revenue from leads you already have.",
    problem: "Website forms were answered hours late, losing patients to faster competitors.",
    system: "Instant SMS response, qualification by treatment type, and automated follow-up.",
    impact: "Recovers leads that previously ghosted due to slow response times.",
    metric: "30-40% booking lift",
  },
  {
    slug: "reception-medspa",
    service: "The 24/7 Reception & Booking System",
    industry: "Med Spas",
    title: "Every call answered and booked, even after hours.",
    problem: "Missed calls during lunch and after hours were costing high-value treatments.",
    system: "AI Voice Receptionist answering FAQs and booking consultations 24/7.",
    impact: "Reduces front-desk load and eliminates missed-call leakage.",
    metric: "24/7 Coverage",
  },
  {
    slug: "retention-dental",
    service: "The Retention & Growth System",
    industry: "Dental Practices",
    title: "Projected $50,000 recovered from 1,200 dormant patients.",
    problem: "Practice had no system to bring back past patients for cleanings.",
    system: "CRM reactivation campaign and automated rebooking reminders.",
    impact: "Turns the existing database into a reliable recurring revenue source.",
    metric: "$50K Revenue Angle",
  },
  {
    slug: "admin-law",
    service: "The Admin & Document Automation System",
    industry: "Law Firms",
    title: "Eliminate 30+ manual admin hours every month.",
    problem: "Staff spent hours copying data from intake forms into the CRM.",
    system: "AI extraction from intake documents with automated CRM logging.",
    impact: "Speeds up onboarding and allows staff to focus on case work.",
    metric: "30+ hrs saved/mo",
  },
];

export const industries: Industry[] = [
  {
    slug: "dental",
    name: "Dental Practices",
    decisionMakers: "Practice owner, office manager",
    pain: "Missed calls and forgotten follow-ups for new patients.",
    recommendedServices: ["Revenue Capture System", "24/7 Reception & Booking System", "Retention & Growth System"],
    proof: "Dental proof focuses on patient reactivation and appointment booking speed.",
  },
  {
    slug: "law",
    name: "Law Firms",
    decisionMakers: "Managing partner, intake lead",
    pain: "Manual intake paperwork and slow response to urgent inquiries.",
    recommendedServices: ["Revenue Capture System", "24/7 Reception & Booking System", "Admin & Document Automation System"],
    proof: "Legal proof centers on case-type qualification and admin hours saved.",
  },
  {
    slug: "medspa",
    name: "Medical Spas",
    decisionMakers: "Clinic owner, practice manager",
    pain: "Losing high-value treatment leads to competitors who call first.",
    recommendedServices: ["Revenue Capture System", "24/7 Reception & Booking System", "Retention & Growth System"],
    proof: "Aesthetics proof focuses on consultation booking conversion.",
  },
  {
    slug: "hvac",
    name: "HVAC & Home Services",
    decisionMakers: "Owner, dispatch manager",
    pain: "Emergency calls missed after hours or while on-site.",
    recommendedServices: ["24/7 Reception & Booking System", "Revenue Capture System", "Retention & Growth System"],
    proof: "Home services proof centers on missed-call recovery and repeat service reminders.",
  },
];

export const tiers = [
  {
    name: "Single System",
    label: "Individual Systems",
    description:
      "Install one high-impact AI system to solve your most urgent revenue or operational bottleneck.",
    range: "$5,000 - $10,000 setup",
    time: "3-10 business days",
  },
  {
    name: "Complete AI Business System",
    label: "Full Stack Implementation",
    description:
      "The premium full-stack offer for businesses that want AI across both front-office revenue and back-office operations.",
    range: "$25,000 setup",
    time: "4-6 weeks",
  },
  {
    name: "Enterprise Custom",
    label: "Bespoke Solutions",
    description:
      "Governed, custom-built AI systems for mature operators with complex multi-location or high-volume workflows.",
    range: "Custom pricing",
    time: "6+ weeks",
  },
];

export const decisionGuide = [
  ["We lose leads to slow follow-up", "Revenue Capture System"],
  ["We miss calls and lose bookings", "24/7 Reception & Booking System"],
  ["We need more repeat customers and reviews", "Retention & Growth System"],
  ["We waste too much time on paperwork", "Admin & Document Automation System"],
] as const;

export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);

export const servicesByTier = (tier: ServiceTier) =>
  services.filter((service) => service.tier === tier);
