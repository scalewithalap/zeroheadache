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
          "Zero Headache is a fully managed, AI-native service that answers every inbound lead (phone calls, texts, emails, web chat, lead forms, social DMs), qualifies them against your custom business rules, and books confirmed appointments directly onto your calendar. Every booking, transcript, and customer detail then syncs straight into your CRM. We also reach back out to leads who went quiet, recover customers who no-showed, and reactivate clients who haven't been seen in a while. We operate 24/7/365 so you never miss a lead, even at 9 PM on a Sunday.",
      },
      {
        question: "Is Zero Headache a marketing or lead-generation agency?",
        answer:
          "No. We do not run ads, manage SEO campaigns, build websites, or promise new clicks. We are strictly a managed lead capture, qualification, calendar booking, and follow-up service. Our job is to make sure the leads you already pay to generate actually get answered, qualified, and converted into booked jobs, instead of bouncing to voicemail.",
      },
      {
        question: "Who is this service designed for?",
        answer:
          "Zero Headache is built for service-based businesses that depend on inbound leads: HVAC contractors, plumbers, roofers, dental practices, law firms, med spas, real estate agents, insurance agencies, and similar verticals. If your revenue depends on answering the phone and booking appointments, and you are losing leads to missed calls or slow follow-ups, this service is built for you.",
      },
      {
        question: "Will this replace my receptionist or existing office staff?",
        answer:
          "Our system is designed to back up your team. We catch the overflow calls when your receptionist is already on the line, handle after-hours inquiries at 9 PM, and cover weekends and holidays so your staff can rest. When your team is in the office, they can focus on high-priority tasks instead of triaging every inbound call.",
      },
      {
        question: "What is specifically not included in the service?",
        answer:
          "We do not run marketing campaigns, manage Google Ads or Facebook Ads, build websites, perform SEO optimizations, or generate new leads. We also do not provide medical, legal, or financial advice to callers. If a caller asks for subject-matter guidance, the system immediately routes them to a human on your team.",
      },
      {
        question: "Is this a traditional call center?",
        answer:
          "Not at all. Traditional call centers are often expensive, slow, and get your business rules wrong. We use custom AI agents that answer every lead instantly, qualify the lead, book the job directly on your calendar, and sync the lead to your CRM.",
      },
      {
        question: "Will my customers know they are talking to an AI?",
        answer:
          "Our AI sounds natural, but more importantly, it's fast. It answers almost instantly and gets the job scheduled without putting anyone on hold. Most customers are just happy they can book a service in under a minute.",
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
        question: "How does the outcome-based pricing model work?",
        answer:
          "Zero Headache uses an outcome-based model rather than charging for AI tokens, call minutes, or SMS segments. You pay a flat monthly subscription that includes a set number of conversations and booked appointments. You are billed for qualified engagements; outbound follow-ups count toward your conversation allotment.",
      },
      {
        question: "What are the pricing tiers and what do they include?",
        answer:
          "Our tiers start with Launch at $997/mo (plus $1,997 setup), which includes 100 appointments, 300 conversations, 3 locations, and 3 lead sources. Scale is $1,997/mo (plus $3,997 setup) with 225 appointments and 675 conversations. Growth is $2,997/mo (plus $5,997 setup) with 350 appointments and 1,050 conversations. Each plan includes concurrent call lines and native CRM integrations.",
      },
      {
        question:
          "What happens if I exceed my monthly conversation or appointment limits?",
        answer:
          "Your service continues without interruption. Overage volume is billed at a flat rate of $15 per additional booked appointment, $5 per additional conversation, and $15 per month for each additional concurrent call line. These charges are applied to your next billing cycle.",
      },
      {
        question:
          "Are there hidden fees, per-minute charges, or token costs?",
        answer:
          "No. Your subscription covers phone number hosting, AI processing, voice synthesis, SMS delivery, email delivery, and platform access. You are never billed for raw AI tokens, per-minute call durations, or SMS segments separately.",
      },
      {
        question: "What does the one-time setup fee cover?",
        answer:
          "The setup fee covers the design, training, and deployment of your custom AI agent. Our team builds qualification playbooks, maps CRM integrations, configures telephony lines, constructs webhook routing, and performs testing before launch.",
      },
      {
        question:
          "Can I add more locations, lead sources, or CRM integrations?",
        answer:
          "Yes. Additional locations can be configured for a $995 one-time setup fee each. Extra lead sources are $195 each, and extra native CRM integrations are $495 each. Conversation and appointment allotments are shared across all locations.",
      },
      {
        question: "Can I upgrade, downgrade, or cancel my plan?",
        answer:
          "Yes. You can adjust your subscription at the end of any billing cycle. Cancellations require a 7-day written notice sent to legal@zeroheadache.co prior to your next renewal date. Setup fees are non-refundable as they cover custom configurations completed during onboarding.",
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
          "Most businesses go live within 7 business days of the initial onboarding call. Our team handles the design, construction, and deployment of your custom agent—including CRM sync, qualification rules, and telephony routing—within that timeframe.",
      },
      {
        question: "Do I need to change my phone number or existing software?",
        answer:
          "No. Zero Headache integrates with your existing phone numbers, lead channels, and CRM software. There is no need to migrate data or replace the tools your team currently uses.",
      },
      {
        question: "What do you build during the onboarding process?",
        answer:
          "We build a custom qualification playbook based on your business operations, including service areas, job types, qualification criteria, scheduling rules, and CRM mappings. We also configure telephony trunk lines and webhook routing and perform testing before go-live.",
      },
      {
        question: "What if I have multiple locations?",
        answer:
          "Our plans scale based on location count. If you need more locations than your current plan allows, they can be added for a $995 one-time setup fee per location. All conversation and appointment allotments are shared across your account.",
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
          "We natively support major CRMs including Salesforce, HubSpot, Zoho, Pipedrive, GoHighLevel, ServiceTitan, Jobber, JobNimbus, AccuLynx, Dentrix, Clio, Follow Up Boss, Close, and Dynamics 365. Once a lead books an appointment, all details and transcripts are pushed to your database.",
      },
      {
        question: "What if I use a CRM that is not on your supported list?",
        answer:
          "All plans include Google Sheets as a fallback integration. For custom or legacy CRM databases, our team can construct custom webhook integrations starting at a $495 one-time setup fee.",
      },
      {
        question: "How does the calendar booking integration work?",
        answer:
          "Once the AI qualifies a lead, it offers open time slots pulled from your live calendar (e.g., Google Calendar or your CRM scheduler). The confirmed appointment syncs automatically.",
      },
      {
        question: "How many lead sources and CRM integrations are included?",
        answer:
          "The Launch plan includes 3 lead sources and 1 native CRM integration (plus Google Sheets). Scale includes 6 lead sources and 2 integrations, while Growth includes 12 lead sources and 3 integrations. Additional sources and integrations can be added for one-time fees.",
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
        question: "Does the AI sound robotic or artificial on phone calls?",
        answer:
          "No. We use voice synthesis to provide the natural cadence of a trained receptionist, ensuring most callers do not distinguish the AI from a human.",
      },
      {
        question: "How many languages does the AI support?",
        answer:
          "The AI supports over 75 languages. It automatically detects the language used by the caller—whether via phone, text, or DM—and responds in that same language.",
      },
      {
        question:
          "What happens if the AI encounters a question it cannot answer?",
        answer:
          "The system is restricted to your trained scope. If a caller asks something outside that scope—such as specific medical or legal advice—the system escalates the conversation to your team.",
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
    ],
  },

  // ── Compliance and security ─────────────────────────────────────────────
  {
    name: "Compliance and security",
    slug: "compliance-security",
    icon: "ShieldCheck",
    faqs: [
      {
        question: "Can Zero Headache operate in HIPAA-regulated environments?",
        answer:
          "Yes. We offer HIPAA business associate agreements (BAAs) and zero-data-retention as paid add-ons for healthcare practices, scoped and priced during the onboarding call. The AI qualifies and books appointments based on your approved rules and does not provide medical advice. If medical questions arise, the system escalates to a human.",
      },
      {
        question:
          "Is the service safe for law firms and other regulated fields?",
        answer:
          "Yes. The AI operates within your defined rules and does not provide legal advice. For matters requiring professional judgment, the system escalates to your team. Zero-data-retention configurations are available for high-security requirements.",
      },
      {
        question: "What is your SLA guarantee?",
        answer:
          "Every call is answered in under 10 seconds, provided a call line is available. We offer a 30-day performance guarantee: if we do not meet the agreed number of booked appointments in your first 30 days, your second month is free.",
      },
      {
        question: "Who owns the data captured during conversations?",
        answer:
          "You do. All lead data, transcripts, and booking records are your property. They sync to your CRM and remain under your control. We do not sell or share your data.",
      },
      {
        question:
          "What security options are available for sensitive industries?",
        answer:
          "We offer encryption, zero-data-retention configurations, and HIPAA BAA signing as a paid add-on for healthcare. Franchise and enterprise organizations can request custom compliance arrangements.",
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
          "We cover 12 inbound channels: phone calls, SMS/text messages, email, web chat, website contact forms, Facebook lead forms, Instagram lead forms, WhatsApp DMs, Messenger DMs, Instagram DMs, Google Local Services Ads, and Telegram DMs. Every channel is answered instantly by the same AI agent using the same qualification logic and booking flow.",
      },
      {
        question: "Does the service operate after business hours?",
        answer:
          "Yes, 24 hours a day, 7 days a week, 365 days a year. The AI agent handles inquiries outside of standard business hours with the same speed and quality as it does at noon on a Tuesday.",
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

/** FAQs for the /try-our-ai page */
export const tryOurAiFaqs: FaqItem[] = [
  {
    question: "What does the AI sound like?",
    answer:
      "Our AI sounds natural and conversational. It uses advanced voice synthesis to match the tone and cadence of a professional receptionist, avoiding the robotic feel of older automated systems.",
  },
  {
    question: "How fast does it pick up?",
    answer:
      "The AI answers calls in under 10 seconds. You can test this latency yourself by calling the agent—it responds as quickly as it would for your real customers.",
  },
  {
    question: "What information does it collect?",
    answer:
      "During this demo, the AI is programmed to collect standard lead qualification details like the service needed, location, and the caller's name and phone number. In a real deployment, we customize these questions to match your exact business requirements.",
  },
  {
    question: "Is this the same AI that would answer my business calls?",
    answer:
      "Yes. The underlying technology, speed, and voice quality are exactly what we deploy for our clients. The only difference is the specific script, which we tailor for each business during onboarding.",
  },
  {
    question: "What happens after the demo call?",
    answer:
      "Your test appointment will be logged into a demo calendar. We do not use this information to spam you. If you like what you hear, you can book a free intake audit to see how we'd build an agent for your specific workflows.",
  },
  {
    question: "Does it work with my CRM?",
    answer:
      "Yes. While this demo just books a test appointment, the actual service natively integrates with Salesforce, HubSpot, ServiceTitan, GoHighLevel, Jobber, and many other CRMs to push the lead data and transcript immediately after the call.",
  },
  {
    question: "Is this a sales call in disguise?",
    answer:
      "No. You are talking to an AI agent, not a salesperson. The agent's only goal is to demonstrate its voice, speed, and ability to book a calendar slot.",
  },
  {
    question: "What if I want to test it in Spanish (or another language)?",
    answer:
      "Our AI supports over 75 languages. Simply start speaking to it in Spanish, French, or another supported language, and the agent will automatically switch to match your language.",
  },
];
