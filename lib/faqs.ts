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
          "Zero Headache is a fully managed, AI-native service that answers every inbound lead — phone calls, texts, emails, web chat, lead forms, social DMs — qualifies them against your custom business rules, and books confirmed appointments directly onto your calendar. Every booking, transcript, and customer detail then syncs straight into your CRM. We also reach back out to leads who went quiet, recover customers who no-showed, and reactivate clients who haven't been seen in a while. We operate 24/7/365 so you never miss a lead, even at 9 PM on a Sunday.",
      },
      {
        question: "Is Zero Headache a marketing or lead-generation agency?",
        answer:
          "No. We do not run ads, manage SEO campaigns, build websites, or promise new clicks. We are strictly a managed lead capture, qualification, calendar booking, and follow-up service. Our job is to make sure the leads you already pay to generate actually get answered, qualified, and converted into booked jobs — instead of bouncing to voicemail.",
      },
      {
        question: "Who is this service designed for?",
        answer:
          "Zero Headache is built for service-based businesses that depend on inbound leads — HVAC contractors, plumbers, roofers, dental practices, law firms, med spas, real estate agents, insurance agencies, and similar verticals. If your revenue depends on answering the phone and booking appointments, and you are losing leads to missed calls or slow follow-ups, this service is built for you.",
      },
      {
        question: "Will this replace my receptionist or existing office staff?",
        answer:
          "Absolutely not. Our system is designed to back up your team, not replace them. We catch the overflow calls when your receptionist is already on the line, handle after-hours inquiries at 9 PM, and cover weekends and holidays so your staff can rest. When your team is in the office, they can focus on high-priority tasks instead of triaging every inbound call.",
      },
      {
        question: "What is specifically not included in the service?",
        answer:
          "We do not run marketing campaigns, manage Google Ads or Facebook Ads, build websites, perform SEO optimizations, or generate new leads. We also do not provide medical, legal, or financial advice to callers — if a caller asks for subject-matter guidance, the system immediately routes them to a human on your team.",
      },
      {
        question: "Is this a traditional call center?",
        answer:
          "Not at all. Traditional call centers are often expensive, slow, and get your business rules wrong. We use custom AI agents that answer every lead instantly, qualify the lead, book the job directly on your calendar, and sync the lead to your CRM.",
      },
      {
        question: "Will my customers know they are talking to an AI?",
        answer:
          "Our AI sounds incredibly natural, but more importantly, it's fast. It answers almost instantly and gets the job scheduled without putting anyone on hold. Most customers are just happy they can book a service in under a minute.",
      },
    ],
  },

  // ── Pricing & Billing ─────────────────────────────────────────────────
  {
    name: "Pricing & Billing",
    slug: "pricing-billing",
    icon: "CircleDollarSign",
    faqs: [
      {
        question: "How does the outcome-based pricing model work?",
        answer:
          "Instead of charging for raw AI tokens, per-minute call durations, SMS segments, or software seats, Zero Headache uses a pure outcome-based model. You pay a flat monthly subscription that includes a set number of conversations and booked appointments. You are only billed for qualified engagements — never for empty minutes or failed connections. Outbound touches, like follow-ups and no-show recovery, count toward your conversation allotment, so there is no separate outbound module to buy.",
      },
      {
        question: "What are the pricing tiers and what do they include?",
        answer:
          "Three plans. Launch is $997 a month plus a one-time $1,997 setup, and includes 100 booked appointments and 300 conversations a month, three locations, three lead sources, one native CRM integration plus Google Sheets, and 10 concurrent call lines. Scale is $1,997 a month plus a one-time $3,997 setup, and includes 225 booked appointments and 675 conversations a month, six locations, six lead sources, two native CRM integrations, and 20 concurrent call lines. Growth is $2,997 a month plus a one-time $5,997 setup, and includes 350 booked appointments and 1,050 conversations a month, 10 locations, 10 lead sources, three native CRM integrations, and 30 concurrent call lines.",
      },
      {
        question:
          "What happens if I exceed my monthly conversation or appointment limits?",
        answer:
          "Your service continues. Overage volume beyond your plan's monthly allocation is billed at a flat rate of $15 per additional booked appointment, $5 per additional conversation, and $15 per month for each additional concurrent call line. These charges are added to your next billing cycle. There are no hidden multipliers or surprise fees.",
      },
      {
        question:
          "Are there any hidden fees, per-minute charges, or token costs?",
        answer:
          "None. Everything is bundled into your monthly subscription — phone number hosting, AI processing, voice synthesis, SMS delivery, email delivery, and platform access. You never pay for raw AI tokens, per-minute call durations, SMS segments, or platform licensing fees separately.",
      },
      {
        question: "What does the one-time setup fee cover?",
        answer:
          "The setup fee covers the end-to-end design, training, and deployment of your custom AI agent. Our AI experts build qualification playbooks tailored to your business, map your CRM integrations, set up telephony trunk lines, construct webhook routing, and perform real-world testing before launch. This is not a template — it is a custom-built system for your specific operations.",
      },
      {
        question:
          "Can I add more locations, lead sources, or CRM integrations?",
        answer:
          "Yes. Extra locations can be configured for a flat $995 one-time setup fee per location. Extra lead sources can be added for $195 each (one-time). Extra native CRM integrations can be added for $495 each (one-time). All conversation and appointment allotments are shared dynamically across every location on your account. Google Sheets is free on every plan.",
      },
      {
        question: "Can I upgrade, downgrade, or cancel my plan?",
        answer:
          "Yes. You can scale your subscription up or down at the end of any billing cycle. Cancellations require a 7-day written notice (sent to legal@zeroheadache.co) prior to your next renewal date. One-time setup fees are non-refundable since they cover custom developer configurations that are completed before your agent goes live.",
      },
    ],
  },

  // ── Setup & Onboarding ────────────────────────────────────────────────
  {
    name: "Setup & Onboarding",
    slug: "setup-onboarding",
    icon: "Rocket",
    faqs: [
      {
        question: "How do I sign up for Zero Headache?",
        answer:
          "Start by scheduling a demo. On the call, we'll walk you through the platform, learn how your business handles leads, and map out exactly how the AI system will fit into your daily operations. Since this is a fully managed service, we handle all the technical setup for you. If it's a good fit, we can usually have you live and taking calls within up to 7 business days.",
      },
      {
        question: "How fast can we go live after signing up?",
        answer:
          "Most businesses go live within up to 7 business days from the initial onboarding call. Our AI experts design, build, and deploy your custom agent flow — including CRM sync, qualification rules, and telephony routing — within that window. Complex multi-location or custom-CRM setups may take slightly longer.",
      },
      {
        question: "Do I need to change my phone number or existing software?",
        answer:
          "No. Zero Headache plugs directly into your existing phone numbers, lead channels, and CRM platforms. There is nothing to rip out, migrate, or replace. You keep the number your customers already know and the tools your team already uses.",
      },
      {
        question: "What do you actually build during the onboarding process?",
        answer:
          "We build a custom qualification playbook mapped to your real business operations — not a generic template. This includes defining your service areas, job types, qualification criteria, scheduling rules, emergency triage logic, and CRM field mappings. We also configure telephony trunk lines, webhook routing, and perform live testing before go-live.",
      },
      {
        question: "What if I have multiple locations?",
        answer:
          "Our Launch plan includes 3 locations, Scale includes 6, and Growth includes 10. If you need more, additional locations can be configured for a flat $995 one-time setup fee per location. All conversation and appointment allotments are shared dynamically across every location on your account.",
      },
      {
        question: "Do I need any technical knowledge to get started?",
        answer:
          "None. This is a 100% done-for-you managed service. Our team handles all the technical work — CRM integration, telephony setup, AI agent configuration, and testing. Your only job during onboarding is a brief discovery call so we can understand your business rules, service areas, and scheduling preferences.",
      },
    ],
  },

  // ── CRM & Integrations ────────────────────────────────────────────────
  {
    name: "CRM & Integrations",
    slug: "crm-integrations",
    icon: "Database",
    faqs: [
      {
        question: "Which CRMs do you integrate with?",
        answer:
          "We natively support major CRMs including Salesforce, HubSpot, Zoho CRM, Pipedrive, GoHighLevel, ServiceTitan, Jobber, JobNimbus, AccuLynx, Dentrix, Clio, Follow Up Boss, Close, Dynamics 365, and many more. Once a lead qualifies and books an appointment, all customer details and call transcripts are pushed straight to your database with zero manual entry.",
      },
      {
        question: "What if I use a CRM that is not on your supported list?",
        answer:
          "Every plan includes Google Sheets as a free fallback CRM integration. For custom or legacy CRM databases not in our native list, our team can construct custom webhook integrations starting at a one-time $495 setup fee.",
      },
      {
        question: "How does the calendar booking integration work?",
        answer:
          "Once the AI agent qualifies a lead, it offers open time slots pulled directly from your live calendar — whether that is Google Calendar, your CRM's native scheduler, or another scheduling tool your team already uses. The confirmed appointment syncs instantly.",
      },
      {
        question: "How many lead sources and CRM integrations are included?",
        answer:
          "The Launch plan includes up to 3 lead sources and 1 native CRM integration (plus Google Sheets). Scale includes 6 lead sources and 2 CRM integrations. Growth includes 10 lead sources and 3 CRM integrations. Extra lead sources can be added for $195 each (one-time), and extra CRM integrations for $495 each (one-time).",
      },
      {
        question: "Does the data sync happen in real time or in batches?",
        answer:
          "Real time. The moment a lead books an appointment, the confirmed booking, full conversation transcript, and all captured customer details are pushed to your CRM instantly via direct API integration or webhooks. There is no batch delay or manual export step.",
      },
    ],
  },

  // ── AI & Voice Quality ────────────────────────────────────────────────
  {
    name: "AI & Voice Quality",
    slug: "ai-voice-quality",
    icon: "AudioLines",
    faqs: [
      {
        question: "Does the AI sound robotic or artificial on phone calls?",
        answer:
          "No. Zero Headache uses advanced voice synthesis. The AI speaks with the natural cadence of a trained receptionist. Most callers have no idea they are speaking to an AI — it sounds like a real person who knows your business.",
      },
      {
        question: "How many languages does the AI support?",
        answer:
          "Over 75 languages are supported automatically. The AI detects the language the customer is using — whether on a phone call, text, or DM — and responds in that same language instantly without any delay or manual switching.",
      },
      {
        question:
          "What happens if the AI encounters a question it cannot answer?",
        answer:
          "The system is designed to never freelance on answers. If a caller asks something outside the AI's trained scope — such as medical advice, legal guidance, or a highly specific technical question — the system immediately escalates the call to a human on your team. The AI qualifies and books based strictly on rules you approve, nothing more.",
      },
      {
        question: "How is the AI trained for my specific business?",
        answer:
          "During onboarding, our AI engineers build a custom qualification playbook based on your actual business operations — your service areas, job types, pricing tiers, emergency triage criteria, and scheduling rules. The AI is not running on a generic template. We also continuously tune prompts and analyze conversation logs to improve performance over time.",
      },
      {
        question: "Can callers tell they are speaking with an AI?",
        answer:
          "In the vast majority of cases, no. The voice synthesis is designed to sound indistinguishable from a human receptionist. If a caller directly asks whether they are speaking to an AI, the system will answer honestly per your configuration preferences.",
      },
      {
        question: "What if customers want to speak to a person?",
        answer:
          "Zero Headache detects when callers prefer to speak with a human by analyzing tone, hesitation, and repeated questions. The AI agent transfers them to your pre-configured human executive when needed.",
      },
    ],
  },

  // ── Compliance & Security ─────────────────────────────────────────────
  {
    name: "Compliance & Security",
    slug: "compliance-security",
    icon: "ShieldCheck",
    faqs: [
      {
        question: "Can Zero Headache operate in HIPAA-regulated environments?",
        answer:
          "Yes. We offer HIPAA business associate agreements (BAAs) and zero-data-retention options for healthcare practices. The AI agent qualifies and books appointments based strictly on rules you approve — it never advises, prescribes, or freelances on medical subject matter. If a caller asks for medical advice, the system routes them to a human immediately.",
      },
      {
        question:
          "Is the service safe for law firms and other regulated fields?",
        answer:
          "Yes. The AI agent operates strictly within the qualification and booking rules you define. It never provides legal advice or opinions. For calls that require professional judgment, the system escalates to your human team instantly. Zero-data-retention configurations are available for high-security environments.",
      },
      {
        question: "What is your SLA guarantee and how does it work?",
        answer:
          "Every call is answered in under 10 seconds, 24/7, while a call line is available. We also commit to 99.5% monthly uptime on your connected channels. On top of that, your first deployment comes with a 30-day performance guarantee: we agree an appointment target in onboarding based on your lead volume, and if we don't hit it in your first 30 days, your second month is on us. If all your contracted lines are busy at once, new callers are queued or captured by callback.",
      },
      {
        question: "Who owns the data captured during conversations?",
        answer:
          "You do. All lead data, conversation transcripts, booking records, and customer details captured through Zero Headache are your business data. They sync to your CRM and remain fully under your control. We do not sell, share, or repurpose your customer data.",
      },
      {
        question:
          "What security options are available for sensitive industries?",
        answer:
          "Beyond standard encryption and access controls, we offer zero-data-retention configurations where conversation data is purged after CRM sync, HIPAA BAA signing for healthcare, and franchise configurations with unified billing dashboards and per-location access controls. Enterprise and franchise organizations with custom compliance needs can contact us for tailored security arrangements.",
      },
      {
        question: "How does Zero Headache ensure I never miss a new lead?",
        answer:
          "We run multiple backups for our system across the globe. If a server ever goes down, another takes over instantly so all of the incoming leads are always answered.",
      },
    ],
  },

  // ── Channels & Coverage ───────────────────────────────────────────────
  {
    name: "Channels & Coverage",
    slug: "channels-coverage",
    icon: "Globe",
    faqs: [
      {
        question: "Which communication channels does Zero Headache cover?",
        answer:
          "We cover 12 inbound channels: phone calls, SMS/text messages, email, web chat, website contact forms, Facebook lead forms, Instagram lead forms, WhatsApp DMs, Messenger DMs, Instagram DMs, Google Local Services Ads, and Telegram DMs. Every channel is answered instantly by the same AI agent using the same qualification logic and booking flow.",
      },
      {
        question: "Does the service operate after business hours?",
        answer:
          "Yes — 24 hours a day, 7 days a week, 365 days a year. The AI agent handles inquiries outside of standard business hours with the same speed and quality as it does at noon on a Tuesday.",
      },
      {
        question: "How do concurrent call lines work?",
        answer:
          "Concurrency is the number of active phone calls Zero Headache can process at the exact same second. The Launch plan includes 10 concurrent lines, Scale includes 20, and Growth includes 30. If all your contracted lines are busy simultaneously, additional callers are queued or captured via voicemail/callback. You can add more lines anytime for $15 per line per month.",
      },
      {
        question:
          "Can the AI handle leads from web forms and social media DMs?",
        answer:
          "Yes. Contact form submissions, lead form submissions, Messenger messages, Instagram DMs, and WhatsApp messages are all captured and processed by the same AI agent. The lead is qualified using your custom rules and booked onto your calendar — the same way a phone call would be handled, just across a different channel.",
      },
      {
        question:
          "What if a lead contacts us on multiple channels simultaneously?",
        answer:
          "The AI agent tracks conversations contextually. If the same lead reaches out via text and then calls, the system recognizes the continuity and avoids redundant qualification steps. All interactions are logged under a single lead record that syncs to your CRM, giving your team a complete picture of every touchpoint.",
      },
      {
        question: "Does Zero Headache also reach out to leads proactively?",
        answer:
          "Yes. On top of answering every inbound lead, the agent follows up with leads who went quiet, recovers customers who no-showed, sends appointment reminders, runs nurture sequences for qualified-but-unbooked leads, requests reviews after a job is completed, and reactivates customers who haven't been seen in a while. Every outbound touch is consent-based and respects quiet hours.",
      },
      {
        question: "How many phone calls can Zero Headache handle at once?",
        answer:
          "It depends on your plan. Our Launch plan handles up to 10 calls at the exact same second, Scale handles up to 20, and Growth handles up to 30. If you receive more calls than your plan allows at the exact same time, we queue the extra callers or take a message so you still capture the lead. You can also purchase extra lines for $15 per line per month.",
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
];

/** Top 5 pricing-specific FAQs for the /pricing page. */
export const pricingFaqs: FaqItem[] = [
  faqSections[1].faqs[0], // Outcome-based pricing
  faqSections[1].faqs[4], // What the setup fee covers
  faqSections[1].faqs[2], // Overage billing
  faqSections[1].faqs[3], // Hidden fees
  faqSections[1].faqs[6], // Upgrade/cancel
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
  faqSections[5].faqs[2], // What is your SLA guarantee?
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
