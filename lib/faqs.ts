export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSection {
  name: string;
  slug: string;
  icon: string; // lucide icon name — resolved at render time
  faqs: FaqItem[];
}

export const faqSections: FaqSection[] = [
  // ── General ───────────────────────────────────────────────────────────
  {
    name: "General",
    slug: "general",
    icon: "HelpCircle",
    faqs: [
      {
        question: "What exactly does Zero Headache do?",
        answer:
          "Zero Headache is a fully-managed, AI Front Desk that answers every inbound lead (phone calls, texts, WhatsApp & forms), qualifies them against your custom business rules, and books confirmed appointments directly onto your calendar. Every booking and customer detail then syncs straight into your CRM. Our AI front desk also follows up with leads who went quiet, recovers customers who no-showed, sends appointment reminders, runs nurture sequences for qualified-but-unbooked leads, and requests reviews after a job is completed. Every outbound touch is consent-based and respects quiet hours. We operate 24/7/365 so you never miss a lead, even at 9 PM on a Sunday.",
      },
      {
        question: "Is Zero Headache a marketing or lead-generation agency?",
        answer:
          "No. We do not run ads, manage SEO campaigns, build websites, or promise new clicks. We are strictly a managed lead capture, qualification, calendar booking, and follow-up service. Our job is to make sure the leads you already pay to generate actually get answered, qualified, and converted into bookings, instead of bouncing to voicemail.",
      },
      {
        question: "Who is this service designed for?",
        answer:
          "Zero Headache is built for local service businesses with 10 or fewer service areas and 25 or fewer employees or technicians. Think foundation repair contractors, basement waterproofers, packers and movers, tree service companies, garage door repair shops, and pool service companies. If your revenue depends on answering calls and booking appointments, this service is built for you.",
      },
      {
        question: "Will this replace my receptionist or existing office staff?",
        answer:
          "Our system is designed to back up your team. We catch the overflow calls when your receptionist is already on the line, handle after-hours inquiries at 9 PM, and cover weekends and holidays so your staff can rest. When your team is in the office, they can focus on high-priority tasks instead of triaging every inbound call.",
      },
      {
        question: "What is specifically not included in the service?",
        answer:
          "We do not run marketing campaigns, manage Google Ads or Facebook Ads, build websites, perform SEO optimizations, or generate new leads. We also do not provide legal or financial advice to callers. If a caller asks for subject-matter guidance outside your playbook, the system immediately routes them to a human on your team.",
      },
      {
        question: "Is this a traditional call center?",
        answer:
          "Not at all. Traditional call centers are often expensive, slow, and get your business rules wrong. We deploy & manage personalised AI front desks that answer every lead instantly, qualify the lead, book the job directly on your calendar, and sync the lead to your CRM.",
      },
      {
        question: "Will my customers know they are talking to an AI?",
        answer:
          "Our AI sounds natural, but more importantly, it's fast. It answers almost instantly and gets the job scheduled without putting anyone on hold. Most customers are just happy they can book a service in under a minute.",
      },
      {
        question: "Which countries do you serve?",
        answer:
          "Zero Headache exclusively serves businesses in 6 countries: the United States, Canada, the United Kingdom, Australia, Ireland, and South Africa. We assign dedicated local phone numbers and configure telephony, SMS, and messaging compliance specifically for businesses operating in these jurisdictions.",
      },
    ],
  },

  // ── Pricing and billing ─────────────────────────────────────────────────
  {
    name: "Pricing and billing",
    slug: "pricing-billing",
    icon: "CircleDollarSign",
    faqs: [
      {
        question: "How does the pricing model work?",
        answer:
          "Zero Headache charges a flat monthly rate based on bookings on your calendar, not call minutes or AI tokens. You pick a plan based on the number of bookings your business needs (50, 100, or 200 per month). All calls and messages are answered 24/7.",
      },
      {
        question:
          "What are the different pricing plans and what do they include?",
        answer:
          "Launch is $597/mo with 50 bookings and 250 conversations. Scale is $897/mo with 100 bookings and 500 conversations. Growth is $1,197/mo with 200 bookings and 1,000 conversations. Every plan includes 24/7 lead answering on all channels and 1 CRM connection with Google Sheets fallback.",
      },
      {
        question: "Who are founding customers?",
        answer:
          "Founding customers are the first 10 customers to sign up for Zero Headache. They get a 50% discount on the setup fee and their monthly rate (locks in for 12 months). In exchange, we ask for honest feedback, a quick video testimonial, and 3 referrals once your AI front desk is producing real numbers.",
      },
      {
        question: "What happens if I exceed my monthly plan limits?",
        answer:
          "Zero Headache uses an outcome-based model rather than charging for AI tokens, call minutes, or SMS segments. You pay a flat monthly subscription that includes a set number of conversations and bookings. A conversation is simply one complete interaction between the AI and an actual human customer, whether inbound (they reach out to you) or outbound (the AI reaches out to them). For example, a phone call where the AI answers questions and schedules an estimate counts as 1 conversation; a text or WhatsApp back-and-forth session to get an address and book counts as 1 conversation; and an instant callback when someone submits a web form counts as 1 conversation. Your service continues without interruption if you go over. Overage rates depend on your plan: on Launch, extra bookings are $15 each and extra conversations are $3 each; on Scale, extra bookings are $12.50 each and extra conversations are $2.50 each; on Growth, extra bookings are $10 each and extra conversations are $2 each.",
      },
      {
        question: "What counts as a booking?",
        answer:
          "A booking is a confirmed appointment on your calendar with a name, a phone number, and a time slot. Any unqualified caller who asks a question and hangs up without booking does not count against your plan.",
      },
      {
        question: "What does the setup fee cover?",
        answer:
          "Assigning a dedicated local number, building your workflows, connecting all your lead sources, setting up your CRM integration, and testing everything against your real call scenarios before it goes live.",
      },
      {
        question: "What happens to my rate after the founding period?",
        answer:
          "Your founding rate holds for 12 months. After that, you move to the standard rate for your plan, and we give you 30 days notice via email before anything changes.",
      },
      {
        question: "Do I have to sign a long-term contract?",
        answer:
          "There's no long-term contract. It is a month-to-month subscription that you can cancel anytime from your customer portal. Setup fees are non-refundable after going live.",
      },
      {
        question: "Can I change my plan later?",
        answer:
          "Yes. You can upgrade or downgrade anytime from your customer portal, and the new rate applies on your next billing cycle.",
      },
      {
        question: "Are there hidden fees, per-minute charges, or token costs?",
        answer:
          "No. Your subscription covers your dedicated phone number, incoming call answering, voice synthesis, text messages, and integration with your lead sources & CRM. You are never billed for call minutes or raw AI tokens.",
      },
    ],
  },

  // ── Setup and onboarding ────────────────────────────────────────────────
  {
    name: "Setup and onboarding",
    slug: "setup-onboarding",
    icon: "Rocket",
    faqs: [
      {
        question: "How do I sign up for Zero Headache?",
        answer:
          "Schedule a demo to discuss how your business handles leads and how we can integrate our AI into your operations. As a managed service, we handle the technical setup for you. We typically have clients live within 7 business days.",
      },
      {
        question: "How fast can we go live after signing up?",
        answer:
          "Most businesses go live within 7 business days of the initial onboarding call. Our team handles the design, construction, and deployment of your personalised AI front desk (including CRM sync, qualification rules, and telephony routing) within that timeframe.",
      },
      {
        question: "Do I need to change my phone number or existing software?",
        answer:
          "No. We assign your AI front desk a dedicated local phone number that works alongside your existing business line. If you want to keep your current phone number as the primary point of contact, you simply set up conditional call forwarding through your carrier so unanswered or busy calls forward straight to your AI front desk. You can also use your dedicated AI number directly on your website, Google Business Profile, and ads.",
      },
      {
        question: "What do you build during the onboarding process?",
        answer:
          "We build a custom qualification playbook based on your business operations, including service areas, job types, qualification criteria, scheduling rules, and CRM mappings. We also provision your dedicated local phone number, configure call routing and webhooks, and perform live end-to-end testing before launch.",
      },
      {
        question:
          "Can I use Zero Headache across multiple locations or service areas?",
        answer:
          "Yes. Our plans do not place artificial limits on your service locations. As long as your business operates under a single brand name, any plan can route leads across your service zones. If you run a larger enterprise or franchise network with more than 10 areas, talk to our team about a custom setup.",
      },
      {
        question: "Do I need any technical knowledge to get started?",
        answer:
          "No. This is a managed service. Our team handles CRM integration, telephony setup, and AI configuration. Your only requirement is a discovery call so we can understand your business rules and scheduling preferences.",
      },
    ],
  },

  // ── CRM and integrations ────────────────────────────────────────────────
  {
    name: "CRM and integrations",
    slug: "crm-integrations",
    icon: "Database",
    faqs: [
      {
        question: "Which CRMs do you integrate with?",
        answer:
          "We natively support 35+ CRMs including Salesforce, HubSpot, Zoho, Pipedrive, GoHighLevel, ServiceTitan, Jobber, JobNimbus, AccuLynx, Service Fusion, Close, and Dynamics 365. Once a lead books an appointment, all details and transcripts are pushed to your CRM.",
      },
      {
        question: "What if I use a CRM that is not on your supported list?",
        answer:
          "All plans include Google Sheets as a fallback integration. For custom or legacy CRM databases, our team can construct custom webhook integrations for a $297 one-time setup fee.",
      },
      {
        question: "How does the calendar booking integration work?",
        answer:
          "Once the AI qualifies a lead, it offers open time slots pulled from your live calendar (e.g. Google Calendar or Cal.com). The confirmed appointment syncs automatically.",
      },
      {
        question: "How many lead sources and CRM integrations are included?",
        answer:
          "Every plan answers all leads across all available channels 24/7 (phone calls, texts, WhatsApp, web forms, and Facebook leads) and includes 1 native CRM integration plus a free Google Sheets fallback. Additional CRM connections can be added for $297 each.",
      },
      {
        question: "Does the data sync happen in real time?",
        answer:
          "Yes. The moment a lead books an appointment, the details and full conversation transcript are pushed to your CRM via API or webhooks.",
      },
    ],
  },

  // ── AI and voice quality ────────────────────────────────────────────────
  {
    name: "AI and voice quality",
    slug: "ai-voice-quality",
    icon: "AudioLines",
    faqs: [
      {
        question:
          "Does the AI assistant sound robotic or artificial on phone calls?",
        answer:
          "No. We use voice synthesis to provide the natural cadence of a trained receptionist. Most callers do not distinguish the AI from a human. You can hear the demo call recordings by clicking the 'Hear the AI in Action' button.",
      },
      {
        question: "How many languages does the AI support?",
        answer:
          "The AI supports over 25 languages. It automatically detects the language used by the caller (phone, text, or WhatsApp) and responds in that same language.",
      },
      {
        question:
          "What happens if the AI encounters a question it cannot answer?",
        answer:
          "The system is restricted to your trained scope. If a caller asks something outside that scope (such as custom technical diagnostics or complex pricing), the system escalates the conversation to your team.",
      },
      {
        question: "How is the AI trained for my specific business?",
        answer:
          "During onboarding, our engineers build a custom qualification playbook based on your specific business operations, including service areas, job types, and scheduling rules. We continuously analyze conversation logs to optimize performance.",
      },
      {
        question: "Can callers tell they are speaking with an AI?",
        answer:
          "Typically, no. The voice synthesis is designed to sound like a human receptionist. If a caller explicitly asks, the system will answer honestly per your preferences.",
      },
      {
        question: "What if customers want to speak to a person?",
        answer:
          "The AI identifies cues, such as tone or repeated questions, indicating a preference for human interaction and will transfer the call to your team.",
      },
      {
        question: "How fast does the AI pick up?",
        answer:
          "The AI front desk answers in under 10 seconds. The speed you experience on this call is the exact speed your customers will experience when they call your business line.",
      },
      {
        question: "What information does the AI collect?",
        answer:
          "On the call, the AI asks for your name, company, industry, location count, and current CRM, along with a few other relevant details. We use these to prepare for our meeting. When we build your personalised AI front desk, we map the questions to exactly what your team currently asks callers.",
      },
      {
        question: "Is this the same AI that would answer my business calls?",
        answer:
          "Yes. The quality of the voice, latency, and underlying technology are identical to what we deploy for clients. We can change the tone, gender, accent, and other voice characteristics based on your preferences. We build an entire playbook with scripts, questions, and workflows personalized for your business during the onboarding process.",
      },
      {
        question: "What happens after your call with the AI?",
        answer:
          "The AI front desk schedules a 30-minute meeting on our calendar and sends you a confirmation by email or SMS. Our team will call you at that scheduled time. We do not use the information you provide to spam you in any way.",
      },
    ],
  },

  // ── Compliance and security ─────────────────────────────────────────────
  {
    name: "Compliance and security",
    slug: "compliance-security",
    icon: "ShieldCheck",
    faqs: [
      {
        question: "How does Zero Headache keep customer data secure?",
        answer:
          "All customer data is encrypted in transit and at rest. We support zero-data-retention configurations where call audio and transcripts are automatically purged immediately after syncing to your CRM.",
      },
      {
        question:
          "Is the service compliant with call recording and telecommunications regulations?",
        answer:
          "Yes. The system complies with TCPA, FCC guidelines, state two-party consent recording regulations, and CTIA messaging standards. Call recording announcements and opt-out workflows are configured during onboarding.",
      },
      {
        question: "What is your SLA commitment?",
        answer:
          "Every call is answered within seconds when a contracted line is available. We back our service with a Zero Risk guarantee: no contracts, cancel anytime, 99% uptime backed by weekly proof, and month-to-month billing.",
      },
      {
        question: "Who owns the data captured during conversations?",
        answer:
          "You do. All lead data, transcripts, and booking records are your property. They sync to your CRM and remain under your control. We do not sell or share your data.",
      },
      {
        question:
          "What security options are available for multi-location businesses?",
        answer:
          "We offer encryption, zero-data-retention configurations, and dedicated database tenancy for enterprise and franchise accounts.",
      },
      {
        question: "How does Zero Headache ensure I never miss a lead?",
        answer:
          "We operate with redundant infrastructure across multiple regions to ensure continuous service, even if one server experiences an issue.",
      },
    ],
  },

  // ── Channels and coverage ───────────────────────────────────────────────
  {
    name: "Channels and coverage",
    slug: "channels-coverage",
    icon: "Globe",
    faqs: [
      {
        question: "Which communication channels does Zero Headache cover?",
        answer:
          "We cover 6 inbound channels: phone calls, SMS/text messages, WhatsApp, website contact forms, Facebook lead forms, and Google Local Services Ads. Every channel is handled instantly by the same AI front desk using the same qualification logic and booking flow.",
      },
      {
        question: "Does the service operate after business hours?",
        answer:
          "Yes, 24 hours a day, 7 days a week, 365 days a year. The AI front desk handles inquiries outside of standard business hours with the same speed and quality as it does at noon on a Tuesday.",
      },
      {
        question: "How do concurrent call lines work?",
        answer:
          "Concurrency is the number of active phone calls Zero Headache can handle at the exact same second. Every plan includes 10 concurrent lines (fixed). If all 10 lines are in use at the same moment, additional callers are queued or routed to voicemail/callback so no lead is missed. If your business needs more than 10 lines, we can discuss custom capacity during your discovery call.",
      },
      {
        question: "Can the AI handle leads from web forms and messaging apps?",
        answer:
          "Yes. When someone submits a website contact form or Facebook lead form, our AI calls them back within seconds to qualify the lead and book an appointment while they are still thinking about your service. WhatsApp messages and texts are answered immediately in the same thread. The lead is qualified using your custom rules and scheduled directly onto your calendar.",
      },
      {
        question:
          "What if a lead contacts us on multiple channels simultaneously?",
        answer:
          "The AI front desk tracks conversations contextually. If the same lead reaches out via text and then calls, the system recognizes the continuity and avoids redundant qualification steps. All interactions are logged under a single lead record that syncs to your CRM, giving your team a complete picture of every touchpoint.",
      },
      {
        question: "Does Zero Headache also reach out to leads proactively?",
        answer:
          "Yes. On top of answering every inbound lead, the AI front desk follows up with leads who went quiet, recovers customers who no-showed, sends appointment reminders, runs nurture sequences for qualified-but-unbooked leads, and requests reviews after a job is completed. Every outbound touch is consent-based and respects quiet hours.",
      },
      {
        question: "How many phone calls can Zero Headache handle at once?",
        answer:
          "Every plan includes 10 concurrent call lines fixed. That means the AI front desk can answer up to 10 incoming calls at the exact same second without busy signals. If your business experiences higher call spikes, we can arrange extra lines—just mention it during your discovery call.",
      },
    ],
  },
];

// ── Curated subsets ──────────────────────────────────────────────────────

/** Top 6 most important FAQs for the home page — hand-picked across sections. */
export const homeFaqs: FaqItem[] = [
  faqSections[0].faqs[0], // What exactly does ZH do?
  faqSections[4].faqs[0], // Does the AI sound robotic?
  faqSections[0].faqs[3], // Will this replace my staff?
  faqSections[3].faqs[0], // Which CRMs do you integrate with?
  faqSections[1].faqs[0], // How does outcome-based pricing work?
  faqSections[2].faqs[0], // How do I sign up?
  faqSections[0].faqs[7], // Which countries do you serve?
];

/** Top pricing-specific FAQs for the /pricing page. */
export const pricingFaqs: FaqItem[] = [
  faqSections[1].faqs[2], // Who are founding customers?
  faqSections[1].faqs[1], // Plan tiers and what they include
  faqSections[1].faqs[4], // What counts as a booked appointment
  faqSections[1].faqs[3], // Overage billing and limits
  faqSections[1].faqs[5], // What the setup fee covers
  faqSections[1].faqs[6], // Rate after the founding period
  faqSections[1].faqs[7], // Contract and cancellation
  faqSections[1].faqs[8], // Change plans later
  faqSections[0].faqs[7], // Which countries do you serve?
];

/** Company & operations FAQs for the /about page. */
export const aboutFaqs: FaqItem[] = [
  faqSections[0].faqs[0], // What exactly does ZH do?
  faqSections[0].faqs[5], // Is this a traditional call center?
  faqSections[0].faqs[6], // Will my customers know they are talking to an AI?
  faqSections[0].faqs[3], // Will this replace my staff?
  faqSections[2].faqs[0], // How do I sign up?
];

/** Contact/Onboarding FAQs for the /contact page. */
export const contactFaqs: FaqItem[] = [
  faqSections[2].faqs[0], // How do I sign up for Zero Headache?
  faqSections[2].faqs[1], // How fast can we go live?
  faqSections[2].faqs[5], // Do I need any technical knowledge?
  faqSections[2].faqs[3], // What do you actually build during onboarding?
];

/** FAQs for the /book-a-call page */
export const bookACallFaqs: FaqItem[] = [
  faqSections[2].faqs[0], // How do I sign up for Zero Headache?
  faqSections[2].faqs[1], // How fast can we go live?
  faqSections[2].faqs[2], // Do I need to change my phone number or software?
  faqSections[2].faqs[3], // What do you build during onboarding?
  faqSections[2].faqs[5], // Do I need any technical knowledge?
];

/** FAQs for the /case-studies page */
export const caseStudiesFaqs: FaqItem[] = [
  faqSections[0].faqs[0], // What exactly does ZH do?
  faqSections[4].faqs[3], // How is the AI trained for my specific business?
  faqSections[3].faqs[2], // How does the calendar booking integration work?
  faqSections[5].faqs[2], // What is your SLA commitment?
  faqSections[0].faqs[6], // Will my customers know they are talking to an AI?
];

/** FAQs for the /integrations page */
export const integrationsFaqs: FaqItem[] = [
  faqSections[3].faqs[0], // Which CRMs do you integrate with?
  faqSections[3].faqs[1], // What if I use a CRM not on the list?
  faqSections[3].faqs[2], // How does the calendar booking integration work?
  faqSections[3].faqs[4], // Real time or batches?
  faqSections[2].faqs[2], // Do I need to change my phone number or software?
];

/** FAQs for the /solutions page */
export const solutionsFaqs: FaqItem[] = [
  faqSections[6].faqs[0], // Which communication channels does Zero Headache cover?
  faqSections[4].faqs[0], // Does the AI sound robotic or artificial on phone calls?
  faqSections[6].faqs[5], // Does Zero Headache also reach out to leads proactively?
  faqSections[4].faqs[5], // What if customers want to speak to a person?
  faqSections[4].faqs[2], // What happens if the AI encounters a question it cannot answer?
];

/** FAQs for the /try-our-ai page */
export const tryOurAiFaqs: FaqItem[] = [
  faqSections[4].faqs[0], // Does the AI sound robotic or artificial on phone calls?
  faqSections[4].faqs[6], // How fast does it pick up?
  faqSections[4].faqs[7], // What information does it collect?
  faqSections[4].faqs[8], // Is this the same AI that would answer my business calls?
  faqSections[4].faqs[9], // What happens after the demo call?
  faqSections[3].faqs[0], // Which CRMs do you integrate with?
  faqSections[4].faqs[1], // How many languages does the AI support?
];
