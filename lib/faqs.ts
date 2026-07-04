// ponytail: single source of truth for all FAQ content across the site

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
        question: "What exactly does Scale with Alap do?",
        answer:
          "Scale with Alap is a fully managed, AI-native service that answers every inbound lead — phone calls, texts, emails, web chat, lead forms, social DMs — qualifies them against your custom business rules, and books confirmed appointments directly onto your calendar. Every booking, transcript, and customer detail then syncs straight into your CRM. We operate 24/7/365 so you never miss a lead, even at 9 PM on a Sunday.",
      },
      {
        question: "Is Scale with Alap a marketing or lead-generation agency?",
        answer:
          "No. We do not run ads, manage SEO campaigns, build websites, or promise new clicks. We are strictly a managed lead capture, qualification, and calendar booking service. Our job is to make sure the leads you already pay to generate actually get answered, qualified, and converted into booked jobs — instead of bouncing to voicemail.",
      },
      {
        question: "Who is this service designed for?",
        answer:
          "Scale with Alap is built for service-based businesses that depend on inbound leads — HVAC contractors, plumbers, roofers, dental practices, law firms, med spas, real estate agents, insurance agencies, and similar verticals. If your revenue depends on answering the phone and booking appointments, and you are losing leads to missed calls or slow follow-ups, this service is built for you.",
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
          "Instead of charging for raw AI tokens, per-minute call durations, SMS segments, or software seats, Scale with Alap uses a pure outcome-based model. You pay a flat monthly subscription that includes a generous allocation of conversations and booked appointments. You are only billed for qualified engagements — never for empty minutes or failed connections.",
      },
      {
        question:
          "What happens if I exceed my monthly conversation or appointment limits?",
        answer:
          "Your service continues seamlessly with no interruptions. Overage volume beyond your plan's monthly allocation is billed at a flat rate of $10 per additional booked appointment and $2.50 per additional conversation. These charges are added to your next billing cycle. There are no hidden multipliers or surprise fees.",
      },
      {
        question:
          "Are there any hidden fees, per-minute charges, or token costs?",
        answer:
          "None. Everything is bundled into your monthly subscription — phone number hosting, AI processing, voice synthesis, SMS delivery, and platform access. You never pay for raw AI tokens, per-minute call durations, SMS segments, or platform licensing fees separately.",
      },
      {
        question: "What does the one-time setup fee cover?",
        answer:
          "The setup fee covers the end-to-end design, training, and deployment of your custom AI agent. Our engineers build qualification playbooks tailored to your business, map your CRM integrations, set up telephony trunk lines, construct webhook routing, and perform real-world testing before launch. This is not a template — it is a custom-built system for your specific operations.",
      },
      {
        question: "Can I upgrade, downgrade, or cancel my plan?",
        answer:
          "Yes. You can scale your subscription up or down at the end of any billing cycle. Cancellations require a 30-day written notice prior to your next renewal date. One-time setup fees are non-refundable since they cover custom developer configurations that are completed before your agent goes live.",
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
        question: "How fast can we go live after signing up?",
        answer:
          "Most businesses go live within 3 to 7 days from the initial onboarding call. Our engineering team designs, builds, and deploys your custom agent flow — including CRM sync, qualification rules, and telephony routing — within that window. Complex multi-location or custom-CRM setups may take slightly longer.",
      },
      {
        question: "Do I need to change my phone number or existing software?",
        answer:
          "No. Scale with Alap plugs directly into your existing phone numbers, lead channels, and CRM platforms. There is nothing to rip out, migrate, or replace. You keep the number your customers already know and the tools your team already uses.",
      },
      {
        question: "What do you actually build during the onboarding process?",
        answer:
          "We build a custom qualification playbook mapped to your real business operations — not a generic template. This includes defining your service areas, job types, qualification criteria, scheduling rules, emergency triage logic, and CRM field mappings. We also configure telephony trunk lines, webhook routing, and perform live testing before go-live.",
      },
      {
        question: "What if I have multiple locations?",
        answer:
          "Our Launch plan includes 1 location, Scale includes 3, and Growth includes 6. If you need more, additional locations can be configured for a flat $995 one-time setup fee per location. All conversation and appointment allotments are shared dynamically across every location on your account.",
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
          "Once the AI agent qualifies a lead, it offers open time slots pulled directly from your live calendar — whether that is Google Calendar, Cal.com, or a CRM-native scheduler. The confirmed appointment syncs instantly, eliminating back-and-forth scheduling friction and preventing double-bookings.",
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
          "No. Scale with Alap uses warm, natural, human-like voice synthesis. The AI speaks with the cadence, warmth, and friendly tone of a trained in-house receptionist. Most callers have no idea they are speaking to an AI — it sounds like a real person who knows your business.",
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
          "During onboarding, our engineers build a custom qualification playbook based on your actual business operations — your service areas, job types, pricing tiers, emergency triage criteria, and scheduling rules. The AI is not running on a generic template. We also continuously tune prompts and analyze conversation logs to improve performance over time.",
      },
      {
        question: "Can callers tell they are speaking with an AI?",
        answer:
          "In the vast majority of cases, no. The voice synthesis is designed to sound indistinguishable from a well-trained human receptionist. The AI uses natural pauses, conversational filler, and context-aware responses. That said, if a caller directly asks whether they are speaking to an AI, the system will answer honestly per your configuration preferences.",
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
        question:
          "Can Scale with Alap operate in HIPAA-regulated environments?",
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
          "We guarantee that every lead is answered in under 60 seconds, 24 hours a day, 7 days a week, 365 days a year. If we fail to meet this standard, your next month of service is completely free (credited to your account). The SLA applies as long as a concurrent call line is available — during moments when all your contracted lines are busy simultaneously, callers are queued and the SLA clock pauses during queue time.",
      },
      {
        question: "Who owns the data captured during conversations?",
        answer:
          "You do. All lead data, conversation transcripts, booking records, and customer details captured through Scale with Alap are your business data. They sync to your CRM and remain fully under your control. We do not sell, share, or repurpose your customer data.",
      },
      {
        question:
          "What security options are available for sensitive industries?",
        answer:
          "Beyond standard encryption and access controls, we offer zero-data-retention configurations where conversation data is purged after CRM sync, HIPAA BAA signing for healthcare, and franchise configurations with unified billing dashboards and per-location access controls. Enterprise and franchise organizations with custom compliance needs can contact us for tailored security arrangements.",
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
        question: "Which communication channels does Scale with Alap cover?",
        answer:
          "We cover 10+ inbound channels: phone calls, SMS/text messages, email, web chat, website lead forms, WhatsApp, Facebook Messenger, Instagram DMs, Google Business Messages, and more. Every channel is answered instantly by the same AI agent with the same qualification logic and booking flow — so no lead falls through the cracks regardless of how they reach out.",
      },
      {
        question: "Does the service operate after business hours?",
        answer:
          "Yes — 24 hours a day, 7 days a week, 365 days a year, including holidays. The AI agent handles after-hours calls, weekend inquiries, and holiday messages with the same speed and quality as during business hours. This is one of the core advantages over a human receptionist who clocks out at 5 PM.",
      },
      {
        question: "How do concurrent call lines work?",
        answer:
          "Concurrency is the number of active phone calls Scale with Alap can process at the exact same second. The Launch plan includes 5 concurrent lines, Scale includes 10, and Growth includes 20. If all your contracted lines are busy simultaneously, additional callers are queued or captured via voicemail/callback. You can add more lines anytime for $15 per line per month.",
      },
      {
        question:
          "Can the AI handle leads from web forms and social media DMs?",
        answer:
          "Yes. Web form submissions, Facebook Messenger messages, Instagram DMs, WhatsApp messages, and Google Business Messages are all captured and processed by the same AI agent. The lead is qualified using your custom rules and booked onto your calendar — the same way a phone call would be handled, just across a different channel.",
      },
      {
        question:
          "What if a lead contacts us on multiple channels simultaneously?",
        answer:
          "The AI agent tracks conversations contextually. If the same lead reaches out via text and then calls, the system recognizes the continuity and avoids redundant qualification steps. All interactions are logged under a single lead record that syncs to your CRM, giving your team a complete picture of every touchpoint.",
      },
    ],
  },
];

// ── Curated subsets ──────────────────────────────────────────────────────

/** Top 6 most important FAQs for the home page — hand-picked across sections. */
export const homeFaqs: FaqItem[] = [
  faqSections[0].faqs[0], // What exactly does SWA do?
  faqSections[4].faqs[0], // Does the AI sound robotic?
  faqSections[0].faqs[3], // Will this replace my staff?
  faqSections[3].faqs[0], // Which CRMs do you integrate with?
  faqSections[1].faqs[0], // How does outcome-based pricing work?
  faqSections[2].faqs[0], // How fast can we go live?
];

/** Top 5 pricing-specific FAQs for the /pricing page. */
export const pricingFaqs: FaqItem[] = [
  faqSections[1].faqs[0], // Outcome-based pricing
  faqSections[1].faqs[3], // What the setup fee covers
  faqSections[1].faqs[1], // Overage billing
  faqSections[1].faqs[2], // Hidden fees
  faqSections[1].faqs[4], // Upgrade/cancel
];
