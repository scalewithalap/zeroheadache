// ─────────────────────────────────────────────────────────────────────────────
// lib/channels-data.ts
//
// Centralized data for the 10 channel detail pages.
//
// CONTENT SOURCING — every claim in this file is derived from verified content
// already present in the codebase:
//   • Hero.tsx          — taglines, 60s SLA, 10-channel coverage, CRM sync
//   • HowItWorks.tsx    — Connect → Capture & Qualify → Book & Sync workflow
//   • Pricing.tsx       — outcome-based pricing, plan tiers, overage rates
//   • Faq.tsx           — voice quality, team augmentation, CRM list, language
//                         support, HIPAA, SLA guarantee, not a lead-gen agency
//   • ComparisonGrid.tsx— 24/7 coverage, all 10 channels, calendar booking,
//                         custom qualification rules, CRM auto-sync
//   • ProblemTimeline   — missed calls, unanswered DMs, after-hours inquiries
//   • IndustryCarousel  — HVAC, roofing, med-spa, home healthcare verticals
//   • CrmPartners       — 27+ CRM integrations, Google Sheets fallback
//   • FounderNote       — $42k+ recovered annually, under-60s SLA
//   • About page        — operator-founded, not a lead-gen/SEO/ads agency
// ─────────────────────────────────────────────────────────────────────────────

export interface ChannelHowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface ChannelFeature {
  title: string;
  description: string;
}

export interface ChannelUseCase {
  title: string;
  story: string;
}

export interface ChannelFaq {
  question: string;
  answer: string;
}

export interface ChannelPageData {
  slug: string;
  name: string;
  eyebrow: string;
  iconName: string; // lucide icon name or path to custom logo in /logos/
  tagline: string;
  description: string;
  bgImage: string;
  gradient: string;
  howItWorks: ChannelHowItWorksStep[];
  features: ChannelFeature[];
  useCase: ChannelUseCase;
  faqs: ChannelFaq[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Channel definitions
// ─────────────────────────────────────────────────────────────────────────────

export const channelPages: Record<string, ChannelPageData> = {
  // ───────────────────────── 1. Phone / Voice ─────────────────────────────
  "phone-voice": {
    slug: "phone-voice",
    name: "Phone/Voice",
    eyebrow: "VOICE",
    iconName: "Phone",
    tagline:
      "Every call answered in under 60 seconds — with a warm, natural AI voice.",
    description:
      "Over 62% of calls to small businesses go unanswered. Out of those missed calls, 85% of callers will not call back or leave a message — they choose a competitor immediately. Our AI voice agent answers every inbound call in under 60 seconds, qualifies the caller on rules you approve, and books a confirmed appointment on your calendar — then syncs the full conversation transcript to your CRM.",
    bgImage:
      "https://images.pexels.com/photos/23496956/pexels-photo-23496956.jpeg",
    gradient: "from-teal-900/95 via-teal-900/60 to-teal-500/20",
    howItWorks: [
      {
        step: "01",
        title: "Call Comes In",
        description:
          "A lead calls your existing business phone number. If your team is unavailable, busy, or off-hours, our AI picks up in under 60 seconds. Nothing changes for the caller — it's your number, your brand.",
      },
      {
        step: "02",
        title: "AI Qualifies the Lead",
        description:
          "Using qualification rules you approve — address, service type, urgency, home ownership — the AI conversationally qualifies the caller. It never freelances or advises; out-of-scope queries are routed to a human.",
      },
      {
        step: "03",
        title: "Appointment Booked & Synced",
        description:
          "Qualified callers choose an open slot from your live schedule. The booking, contact details, and full call transcript are pushed directly into your CRM — ServiceTitan, Jobber, HubSpot, or 27+ others.",
      },
    ],
    features: [
      {
        title: "Natural, Human-Like Voice",
        description:
          "Warm, natural voice synthesis — most callers have no idea they are speaking to an AI. Speaks with the cadence and friendly tone of an in-house receptionist.",
      },
      {
        title: "Under 60-Second Response SLA",
        description:
          "Every lead is answered in under 60 seconds, 24/7/365. If we miss a lead qualification timeline, your next month is free.",
      },
      {
        title: "75+ Languages Supported",
        description:
          "The AI detects the language the caller is using and responds in that same language instantly — no manual configuration required.",
      },
      {
        title: "Backs Up Your Team, Not Replaces",
        description:
          "Catches overflow calls when your receptionist is busy, handles after-hours inquiries, and covers weekends — so your staff can focus on high-priority tasks.",
      },
      {
        title: "Direct CRM Auto-Sync",
        description:
          "Full transcripts, contact details, and booked appointments are pushed to your CRM automatically. No manual double entry. Supports 27+ CRMs including ServiceTitan, Jobber, and ClearCare.",
      },
      {
        title: "Custom Qualification Rules",
        description:
          "You define the qualification checklist — the AI follows it strictly. Homeowner status, service area, urgency, insurance, and more. Never prescribes or freelances on subject matter.",
      },
    ],
    useCase: {
      title: "9:00 AM — HVAC contractor on a job site",
      story:
        "You're in a crawl space replacing ductwork. The phone rings — a homeowner with a broken AC, ready to book a $1,500 emergency repair. You can't answer. It goes to voicemail. They don't leave a message — they just dial the next contractor on Google. With Scale with Alap, our AI answers in under 60 seconds, confirms the homeowner owns the property, checks your service area, and books a 2:00 PM slot with your lead technician. The appointment appears in your CRM before you've left the crawl space.",
    },
    faqs: [
      {
        question: "Is this a robotic or artificial-sounding voice?",
        answer:
          "No. Scale with Alap uses warm, natural, human-like voice synthesis. It speaks with the cadence, warmth, and friendly tone of an in-house receptionist. Most callers have no idea they are speaking to an AI.",
      },
      {
        question: "Will this replace my front desk staff?",
        answer:
          "Absolutely not. Our system is designed to back up your team, not replace them. We catch the overflow calls when your receptionist is busy, answer after-hours inquiries at 9:00 PM, and handle weekends so your staff can rest.",
      },
      {
        question: "What happens if a caller asks for medical or legal advice?",
        answer:
          "The AI never advises, prescribes, or freelances on subject matter. If a caller asks for medical, legal, or other professional advice, the system immediately routes them to a human.",
      },
      {
        question: "What is the under-60-second SLA?",
        answer:
          "Every lead must be answered in under 60 seconds, 24/7/365, or your next month is free. The SLA applies while a concurrent call line is available. When all contracted lines are busy, callers are queued and the SLA does not apply during queue time.",
      },
      {
        question: "Do I keep my existing phone number?",
        answer:
          "Yes. We connect to your existing phone lines. Nothing changes for your customers except that they now get a response in under 60 seconds instead of voicemail.",
      },
    ],
  },

  // ───────────────────────── 2. SMS / Text ────────────────────────────────
  "sms-text": {
    slug: "sms-text",
    name: "SMS/Text",
    eyebrow: "TEXT",
    iconName: "MessageCircle",
    tagline:
      "Instant text responses that qualify and schedule leads in seconds.",
    description:
      "Text leads that go unanswered for more than 5 minutes are almost always lost — the customer has already messaged the next business on Google. Our AI responds to every inbound SMS in seconds, qualifies the lead conversationally, and books a confirmed appointment on your calendar.",
    bgImage:
      "https://images.pexels.com/photos/7968334/pexels-photo-7968334.jpeg",
    gradient: "from-indigo-900/95 via-indigo-900/60 to-indigo-500/20",
    howItWorks: [
      {
        step: "01",
        title: "Text Received",
        description:
          "A lead texts your business number — whether from a Google ad, website, or saved contact. Our AI reads the message and begins a natural, conversational exchange instantly.",
      },
      {
        step: "02",
        title: "Conversational Qualification",
        description:
          "The AI asks pre-approved qualifying questions via text — service needed, location, urgency, homeowner status. Responses are interpreted conversationally, not through rigid flowcharts.",
      },
      {
        step: "03",
        title: "Calendar Slot Booked",
        description:
          "Once qualified, the lead selects an available time from your live calendar. The booking, conversation thread, and lead details sync directly to your CRM.",
      },
    ],
    features: [
      {
        title: "Instant Response, 24/7",
        description:
          "Responds to every inbound text in seconds — including nights, weekends, and holidays. No lead waits for you to finish driving between jobs.",
      },
      {
        title: "Natural Conversational Tone",
        description:
          "AI text responses read like a friendly, competent team member — not a bot with canned replies. Context-aware follow-ups keep the conversation flowing.",
      },
      {
        title: "75+ Language Auto-Detection",
        description:
          "Detects the language the customer is texting in and responds in that same language instantly without any configuration.",
      },
      {
        title: "Strict Qualification Parameters",
        description:
          "Qualifies on parameters you approve — address, service type, urgency, home ownership. Never advises or freelances on subject matter beyond your rules.",
      },
      {
        title: "Full CRM Sync",
        description:
          "Every SMS thread is logged and synced to your CRM. Booked appointments appear in your calendar and dispatch system automatically.",
      },
    ],
    useCase: {
      title: "1:30 PM — Driving between service calls",
      story:
        "A text lead comes through from a Google Ad asking for a quote on a water heater replacement. You're driving between calls and can't respond. By the time you reply 45 minutes later, they've already booked with a competitor who answered in 2 minutes. With Scale with Alap, our AI responds in seconds, confirms the homeowner is in your service area, asks about the current unit's age and brand, and books a 4:30 PM evaluation — all before you arrive at your next job. The appointment syncs to your CRM and dispatches a notification to your team.",
    },
    faqs: [
      {
        question: "Does the AI text from my business number?",
        answer:
          "Yes. We connect to your existing business phone line so texts come from the same number your customers already know.",
      },
      {
        question: "Can it handle back-and-forth conversations?",
        answer:
          "Absolutely. The AI carries on multi-message, context-aware conversations — not one-shot auto-replies. It asks follow-up questions and responds to answers naturally.",
      },
      {
        question: "What if a text requires human judgment?",
        answer:
          "If a message falls outside the qualification rules you approved — such as asking for pricing advice, technical troubleshooting, or legal questions — the system routes it to your team immediately.",
      },
      {
        question: "What CRMs are supported?",
        answer:
          "We support 27+ CRMs including ServiceTitan, Jobber, ClearCare, HubSpot, Salesforce, GoHighLevel, Pipedrive, AccuLynx, and more. Google Sheets is included as a free fallback with every plan.",
      },
    ],
  },

  // ───────────────────────── 3. Email ─────────────────────────────────────
  email: {
    slug: "email",
    name: "Email",
    eyebrow: "EMAIL",
    iconName: "Mail",
    tagline:
      "Scan incoming emails and respond with appointment links immediately.",
    description:
      "Inbound emails from website forms, directory listings, and referrals pile up in inboxes for hours — sometimes days. Our AI scans incoming emails, identifies service inquiries, qualifies the lead, and responds with a booking link within seconds — all synced back to your CRM.",
    bgImage:
      "https://images.pexels.com/photos/8284724/pexels-photo-8284724.jpeg",
    gradient: "from-purple-900/95 via-purple-900/60 to-purple-500/20",
    howItWorks: [
      {
        step: "01",
        title: "Email Received",
        description:
          "A lead emails your business — whether from a Yelp inquiry, Google listing, or a referral. The AI detects it's a service request and begins processing instantly.",
      },
      {
        step: "02",
        title: "Intent & Qualification",
        description:
          "The AI reads the email to identify the service type, urgency, and customer details. If additional information is needed, it sends a concise follow-up reply with qualifying questions.",
      },
      {
        step: "03",
        title: "Booking Link Sent & Synced",
        description:
          "Once qualified, the AI replies with available appointment times or a direct booking link from your live calendar. The booked appointment and email thread sync to your CRM automatically.",
      },
    ],
    features: [
      {
        title: "Instant Email Scanning",
        description:
          "Incoming service inquiry emails are identified and processed within seconds — not hours. Leads no longer sit unread in an inbox while competitors respond faster.",
      },
      {
        title: "Intelligent Reply Composition",
        description:
          "Replies are professional, contextual, and branded. The AI composes responses that read like a competent team member, not a template or auto-responder.",
      },
      {
        title: "Multi-Turn Email Threads",
        description:
          "Handles back-and-forth email conversations to gather missing information — service area, homeowner status, preferred timing — before presenting booking options.",
      },
      {
        title: "24/7/365 Coverage",
        description:
          "Emails sent at 11 PM on a Sunday are responded to within seconds. No lead waits until Monday morning for a reply.",
      },
      {
        title: "CRM & Calendar Sync",
        description:
          "Booked appointments and full email threads are pushed into your CRM and calendar. Supports 27+ integrations including HubSpot, Salesforce, Zoho, and Google Sheets as a free fallback.",
      },
    ],
    useCase: {
      title: "10:30 PM — A homeowner sends an email about a roof leak",
      story:
        "A homeowner discovers water stains on their ceiling and emails three local roofing companies from Google. You're asleep. By morning, the other two companies have already responded and one has booked an inspection. With Scale with Alap, our AI responds in seconds — asks about the roof material and whether they've filed an insurance claim — then sends a booking link for a free inspection the next morning. The appointment is in your CRM before you wake up.",
    },
    faqs: [
      {
        question: "Does the AI respond from my business email address?",
        answer:
          "Yes. Replies are sent from your business email address so the experience is seamless for the customer.",
      },
      {
        question: "Can it distinguish service requests from spam or newsletters?",
        answer:
          "Yes. The AI identifies genuine service inquiries and ignores newsletters, marketing emails, and spam. Only actionable leads trigger a response.",
      },
      {
        question:
          "What if the email is about something outside our service scope?",
        answer:
          "If the email falls outside your pre-approved qualification rules, the AI routes it to your team for manual handling. It never attempts to advise on subjects outside its defined scope.",
      },
      {
        question: "How fast does it respond?",
        answer:
          "Service inquiry emails are detected and responded to within seconds — 24/7/365. This is covered by our under-60-second response SLA.",
      },
    ],
  },

  // ───────────────────────── 4. AI Chatbot on Website ─────────────────────
  "ai-chatbot": {
    slug: "ai-chatbot",
    name: "AI Chatbot on Website",
    eyebrow: "CHATBOT",
    iconName: "Sparkles",
    tagline:
      "Engage website visitors immediately before they bounce to competitors.",
    description:
      "Most website visitors leave within 10 seconds if they don't get an immediate response. Our AI chatbot engages visitors the moment they land on your site — answering questions, qualifying them conversationally, and booking appointments directly from the chat widget.",
    bgImage:
      "https://cdn.dribbble.com/userupload/47520800/file/efab2740fcce00496bcc843c685fdb4a.png?resize=1504x1128&vertical=center",
    gradient: "from-sky-900/95 via-sky-900/60 to-sky-500/20",
    howItWorks: [
      {
        step: "01",
        title: "Visitor Lands on Site",
        description:
          "A potential customer visits your website from a Google search, ad click, or referral. The AI chatbot proactively initiates a friendly conversation within seconds.",
      },
      {
        step: "02",
        title: "Conversational Qualification",
        description:
          "The chatbot qualifies the visitor using your approved rules — service needed, location, urgency, insurance status. It responds naturally, not through rigid flowchart menus.",
      },
      {
        step: "03",
        title: "Appointment Booked In-Chat",
        description:
          "Qualified visitors are presented available calendar slots directly within the chat interface. The booking and full conversation transcript sync to your CRM instantly.",
      },
    ],
    features: [
      {
        title: "Proactive Visitor Engagement",
        description:
          "The chatbot initiates conversations with visitors before they bounce. Captures leads that would otherwise leave your site without taking action.",
      },
      {
        title: "Natural AI Conversations",
        description:
          "Not a rigid flowchart bot with pre-set menus. The AI handles freeform questions and responds conversationally, like a real team member would.",
      },
      {
        title: "In-Chat Calendar Booking",
        description:
          "Visitors book appointments directly inside the chat widget — no redirects to external scheduling pages. Reduces drop-off and increases booking rates.",
      },
      {
        title: "24/7/365 Availability",
        description:
          "Engages visitors at 3 AM or during lunch on Sunday. Never goes offline, never misses a visitor who's ready to book.",
      },
      {
        title: "75+ Languages",
        description:
          "Automatically detects the visitor's language and responds in the same language. No manual configuration or separate chatbot versions needed.",
      },
      {
        title: "Full Transcript Sync",
        description:
          "Every chat conversation, qualified lead, and booked appointment is pushed into your CRM. Supports 27+ integrations.",
      },
    ],
    useCase: {
      title: "11:45 PM — A family searches for overnight home care on Google",
      story:
        "A family realizes their elderly mother needs immediate overnight assistance after a fall, and they search 'emergency home caregivers near me' on Google. They click through to your website. No phone number is obvious, and your office is closed. With Scale with Alap's chatbot, the AI greets them instantly: 'So sorry to hear that. What type of in-home care is required, and is this for a senior or post-surgery?' After qualifying them, it offers an 8:30 AM assessment slot the next morning. The booking syncs to your ClearCare system. By the time you arrive at the office, the family is already confirmed on your schedule.",
    },
    faqs: [
      {
        question: "Is this a basic flowchart chatbot?",
        answer:
          "No. Unlike DIY chatbots with pre-set menu options, our AI handles freeform, natural conversations. It understands context, asks follow-up questions, and qualifies leads conversationally.",
      },
      {
        question: "Can it book appointments directly in the chat?",
        answer:
          "Yes. Qualified visitors select available calendar slots directly within the chat widget. No redirects to external pages — this significantly reduces drop-off.",
      },
      {
        question: "How does it integrate with my website?",
        answer:
          "We embed a lightweight chat widget on your site. Our engineering team handles setup — typically completed within 3 to 7 days from the initial onboarding call.",
      },
      {
        question: "What if a visitor asks a question outside my service scope?",
        answer:
          "The AI follows strict qualification rules you approve. Questions outside scope — such as pricing advice, medical/legal questions, or technical troubleshooting — are routed to your team.",
      },
    ],
  },

  // ───────────────────────── 5. Contact Form on Website ───────────────────
  "contact-form": {
    slug: "contact-form",
    name: "Contact Form on Website",
    eyebrow: "FORM",
    iconName: "Form",
    tagline:
      "Auto-follow up via text or email within seconds of form submission.",
    description:
      "Most contact form submissions sit in an inbox for hours — sometimes days — before anyone follows up. By then, the lead has already moved on. Our AI triggers an instant follow-up via text or email within seconds of a form submission, qualifies the lead, and books an appointment before your competitors even see the notification.",
    bgImage:
      "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gradient: "from-rose-900/95 via-rose-900/60 to-rose-500/20",
    howItWorks: [
      {
        step: "01",
        title: "Form Submitted",
        description:
          "A visitor fills out your website's contact form with their name, phone, email, and service request. Our system detects the submission instantly.",
      },
      {
        step: "02",
        title: "Instant Follow-Up",
        description:
          "Within seconds, the AI sends a personalized text or email to the lead — acknowledging their request, asking qualifying questions, and beginning the booking conversation.",
      },
      {
        step: "03",
        title: "Qualified & Booked",
        description:
          "The AI qualifies the lead on your parameters (service area, homeowner status, urgency) and books an appointment from your live calendar. Everything syncs to your CRM.",
      },
    ],
    features: [
      {
        title: "Seconds-Fast Follow-Up",
        description:
          "Form submissions trigger an AI follow-up via text or email within seconds — not hours or days. Speed-to-lead is the single biggest factor in conversion.",
      },
      {
        title: "Multi-Channel Response",
        description:
          "The AI follows up via the channel most likely to get a response — text message, email, or both — based on the contact information the lead provided.",
      },
      {
        title: "Custom Qualification Flow",
        description:
          "Qualification questions are tailored to your business rules. The AI asks about service type, location, urgency, and ownership status before presenting booking options.",
      },
      {
        title: "24/7 Form Monitoring",
        description:
          "Forms submitted at midnight or on holidays trigger the same instant response. No lead waits for business hours to get a follow-up.",
      },
      {
        title: "CRM & Calendar Integration",
        description:
          "Booked appointments, lead details, and conversation transcripts push directly to your CRM. Supports 27+ integrations with Google Sheets as a free fallback.",
      },
    ],
    useCase: {
      title: "7:15 PM — A homeowner fills out a contact form for a roof quote",
      story:
        "A homeowner discovers a leak during a rainstorm and fills out your website's 'Request a Quote' form. Your office is closed for the evening. Without follow-up, this lead will fill out two more competitor forms and book with whoever responds first. With Scale with Alap, our AI sends a text within seconds: 'Hi, thanks for reaching out. Is there active water damage inside your home right now?' After qualifying the lead, it books a free inspection for 8:30 AM the next morning. The appointment lands in your CRM and dispatches a notification to your inspection crew.",
    },
    faqs: [
      {
        question: "Does it work with any contact form?",
        answer:
          "Yes. We integrate with all major form builders and custom web forms. Our engineering team handles the connection during onboarding — typically within 3 to 7 days.",
      },
      {
        question: "Does the follow-up come from my business number and email?",
        answer:
          "Yes. Text follow-ups come from your business phone number and email responses come from your business email. The experience is seamless for the customer.",
      },
      {
        question: "What if the form submission is spam?",
        answer:
          "The AI identifies spam and junk submissions and filters them out. Only genuine service inquiries trigger a follow-up conversation.",
      },
      {
        question: "Can it follow up through both text and email?",
        answer:
          "Yes. The AI can reach out via SMS, email, or both — depending on what contact information the lead provided and the channel most likely to get a response.",
      },
    ],
  },

  // ───────────────────────── 6. Facebook Leads Form ───────────────────────
  "facebook-leads": {
    slug: "facebook-leads",
    name: "Facebook Leads Form",
    eyebrow: "SOCIAL",
    iconName: "/logos/facebook.svg",
    tagline:
      "Capture leads from Facebook ads and instantly trigger qualification workflows.",
    description:
      "You spend hundreds or thousands on Facebook and Meta ads to generate lead form submissions. But if nobody follows up within minutes, those leads go cold — and your ad spend is wasted. Our AI captures every Facebook lead form submission the moment it arrives, qualifies the lead, and books an appointment before competitors even check their notifications.",
    bgImage:
      "https://images.pexels.com/photos/3850254/pexels-photo-3850254.jpeg",
    gradient: "from-blue-900/95 via-blue-900/60 to-blue-500/20",
    howItWorks: [
      {
        step: "01",
        title: "Lead Form Submitted on Facebook",
        description:
          "A potential customer taps your Facebook ad and submits the built-in lead form with their name, phone, and service request. Our system detects the submission instantly.",
      },
      {
        step: "02",
        title: "AI Follow-Up in Seconds",
        description:
          "Within seconds, the AI reaches out via text or email — acknowledging the inquiry, asking qualifying questions based on your rules, and beginning the booking conversation.",
      },
      {
        step: "03",
        title: "Booked & Synced to CRM",
        description:
          "Once qualified, the lead selects an available time from your calendar. The appointment, lead details, and full conversation thread sync directly to your CRM.",
      },
    ],
    features: [
      {
        title: "Instant Lead Capture from Meta Ads",
        description:
          "Facebook lead form submissions are detected and followed up within seconds. No more leads sitting in a Meta dashboard unread for hours.",
      },
      {
        title: "Maximize Your Ad Spend ROI",
        description:
          "You already pay to generate these leads. We make sure every single one gets answered, qualified, and booked — maximizing the return on every ad dollar.",
      },
      {
        title: "Automated Qualification Workflow",
        description:
          "The AI qualifies leads on parameters you approve — service area, homeowner status, service type, urgency — through a natural conversational exchange.",
      },
      {
        title: "24/7 Processing",
        description:
          "Ads run around the clock — and so does our AI. A lead that clicks your ad at 2 AM on a Sunday gets the same instant response as one at 10 AM on a Tuesday.",
      },
      {
        title: "Direct CRM Integration",
        description:
          "Booked appointments and lead data push directly to your CRM. Supports 27+ integrations — HubSpot, Salesforce, GoHighLevel, Pipedrive, and more.",
      },
    ],
    useCase: {
      title:
        "Saturday 9:30 PM — A homeowner clicks a Facebook ad for AC repair",
      story:
        "You're running a Meta ad campaign targeting homeowners with AC issues. A lead clicks the ad and fills out the Facebook lead form at 9:30 PM on Saturday. Your office is closed. Without follow-up, this lead goes cold by Monday. With Scale with Alap, our AI sends a text within seconds: 'Hey, thanks for reaching out. Is the AC completely out, or is it just not blowing cold?' After qualifying the lead, it books a Monday 9 AM emergency diagnostic. The appointment is in your CRM before you check your phone on Sunday morning.",
    },
    faqs: [
      {
        question: "Does it connect directly to Facebook Lead Ads?",
        answer:
          "Yes. We integrate directly with Meta's Lead Ads API. Every lead form submission is captured and processed within seconds.",
      },
      {
        question: "How does this differ from just getting a lead notification?",
        answer:
          "Getting a notification is step one — but if no one follows up within minutes, that lead goes cold. Our AI follows up instantly, qualifies the lead, and books a confirmed appointment. You skip the manual follow-up entirely.",
      },
      {
        question: "Can it handle leads from multiple Facebook ad campaigns?",
        answer:
          "Yes. Our system processes leads from all your active Facebook ad campaigns, regardless of how many you're running simultaneously.",
      },
      {
        question: "What CRMs are supported?",
        answer:
          "We support 27+ CRMs including HubSpot, Salesforce, GoHighLevel, Pipedrive, Zoho, Dynamics 365, and more. Google Sheets is included as a free fallback with every plan.",
      },
    ],
  },

  // ───────────────────────── 7. Messenger DMs ─────────────────────────────
  "messenger-dms": {
    slug: "messenger-dms",
    name: "Messenger DMs",
    eyebrow: "CHAT",
    iconName: "/logos/messenger.svg",
    tagline:
      "Instantly handle chats from Facebook pages and Click-to-Messenger ads.",
    description:
      "When someone DMs your Facebook page or clicks a Click-to-Messenger ad, they expect an instant response. Hours-long reply times mean lost leads. Our AI responds to every Messenger conversation in seconds — qualifying the lead and booking an appointment before they message your competitor.",
    bgImage:
      "https://images.pexels.com/photos/5426409/pexels-photo-5426409.jpeg",
    gradient: "from-cyan-900/95 via-cyan-900/60 to-cyan-500/20",
    howItWorks: [
      {
        step: "01",
        title: "DM Received on Messenger",
        description:
          "A potential customer messages your Facebook Business page directly or via a Click-to-Messenger ad. The AI picks up the conversation instantly.",
      },
      {
        step: "02",
        title: "Natural Conversation & Qualification",
        description:
          "The AI responds conversationally — not with canned auto-replies. It qualifies the lead on your approved parameters: service needed, location, urgency, and more.",
      },
      {
        step: "03",
        title: "Appointment Confirmed",
        description:
          "Once qualified, the lead selects a time from your available calendar slots. The booking and complete Messenger thread sync to your CRM.",
      },
    ],
    features: [
      {
        title: "Instant Messenger Responses",
        description:
          "Every DM is answered in seconds — 24/7/365. No more customers waiting hours for a reply on your Facebook page.",
      },
      {
        title: "Click-to-Messenger Ad Support",
        description:
          "Capture and convert leads from Click-to-Messenger ad campaigns the moment they initiate contact. Maximize your ad spend ROI.",
      },
      {
        title: "Conversational Qualification",
        description:
          "The AI holds natural, multi-turn conversations inside Messenger. It asks qualifying questions, handles follow-ups, and guides the lead to booking.",
      },
      {
        title: "Supports 75+ Languages",
        description:
          "Detects the customer's language and responds in the same language automatically. No manual configuration required.",
      },
      {
        title: "Complete CRM Sync",
        description:
          "Full Messenger conversation threads, qualified lead details, and booked appointments are synced directly to your CRM.",
      },
    ],
    useCase: {
      title: "3:00 PM — A customer DMs your Facebook page about a cleaning",
      story:
        "A potential customer sees your Facebook business page while browsing reviews. They send a DM: 'Hi, how much for a deep carpet cleaning for a 3-bedroom house?' You're on a job site and don't see the message for 3 hours. By then, they've already booked with someone else. With Scale with Alap, the AI responds in seconds, asks about the address and preferred timing, and books a 10 AM slot for the next morning — all within Messenger. You get a notification when the appointment hits your CRM.",
    },
    faqs: [
      {
        question: "Does it respond directly inside Facebook Messenger?",
        answer:
          "Yes. The AI handles the conversation entirely within Messenger. The customer never has to leave the platform or click an external link to get help.",
      },
      {
        question: "Can it handle Messenger conversations from ads?",
        answer:
          "Yes. Click-to-Messenger ads that initiate a DM conversation are handled the same way — instant response, qualification, and booking.",
      },
      {
        question: "What if the customer asks about pricing?",
        answer:
          "The AI follows your rules. If you've defined standard pricing responses, it can share them. If pricing questions fall outside its scope, it routes the conversation to your team.",
      },
      {
        question: "How quickly can this be set up?",
        answer:
          "Our engineering team designs, builds, and deploys your custom AI flow. Typically, we go live within 3 to 7 days from the initial onboarding call.",
      },
    ],
  },

  // ───────────────────────── 8. Instagram Lead Form ───────────────────────
  "instagram-leads": {
    slug: "instagram-leads",
    name: "Instagram Lead Form",
    eyebrow: "SOCIAL",
    iconName: "/logos/instagram.svg",
    tagline:
      "Synchronize Instagram ad leads to qualify and book automatically.",
    description:
      "Instagram ad leads arrive via Meta's Lead Ads system — but without instant follow-up, those leads go cold within minutes. Our AI captures every Instagram lead form submission the moment it arrives, qualifies the lead through a text or email conversation, and books a confirmed appointment on your calendar.",
    bgImage:
      "https://images.pexels.com/photos/27552013/pexels-photo-27552013.jpeg",
    gradient: "from-fuchsia-900/95 via-fuchsia-900/60 to-fuchsia-500/20",
    howItWorks: [
      {
        step: "01",
        title: "Instagram Ad Lead Captured",
        description:
          "A user taps your Instagram ad and submits the built-in lead form. Our system detects the submission through Meta's API and begins processing immediately.",
      },
      {
        step: "02",
        title: "Instant Outreach & Qualification",
        description:
          "The AI reaches out to the lead via text or email within seconds — asking qualifying questions about service type, location, urgency, and availability.",
      },
      {
        step: "03",
        title: "Appointment Booked & Synced",
        description:
          "Once qualified, the lead books a slot from your live calendar. The appointment, lead details, and conversation thread sync directly to your CRM.",
      },
    ],
    features: [
      {
        title: "Meta Lead Ads Integration",
        description:
          "Direct API integration with Meta's Lead Ads system. Every Instagram lead form submission is captured and acted on within seconds.",
      },
      {
        title: "Protect Your Ad Investment",
        description:
          "You already pay for these clicks. We ensure every lead that fills out a form gets an instant, professional follow-up that converts to a booking.",
      },
      {
        title: "Automated Qualification",
        description:
          "Leads are qualified on the parameters you define — service area, homeowner status, insurance, urgency. The AI follows your rules strictly.",
      },
      {
        title: "Multi-Channel Follow-Up",
        description:
          "The AI follows up via SMS, email, or both — depending on the contact information captured in the lead form.",
      },
      {
        title: "27+ CRM Integrations",
        description:
          "Booked appointments and lead data push directly to HubSpot, Salesforce, GoHighLevel, Pipedrive, and 23+ other CRMs. Google Sheets included free as a fallback.",
      },
    ],
    useCase: {
      title:
        "Sunday 8:00 PM — A med-spa prospect taps an Instagram ad for Botox",
      story:
        "You're running Instagram ads promoting a Botox consultation special. A prospect taps the ad and fills out the lead form at 8 PM on Sunday night. Your office opens Monday at 9 AM. Without follow-up, this lead has scrolled past 10 more ads by then. With Scale with Alap, our AI texts the lead within seconds: 'Thanks for your interest in our Botox consultation. Are you a new patient or returning?' After qualifying, it books a Tuesday 2 PM consultation. The appointment is in your CRM Monday morning.",
    },
    faqs: [
      {
        question: "Does it work with Instagram-specific lead ad formats?",
        answer:
          "Yes. We integrate directly with Meta's Lead Ads API, which handles both Facebook and Instagram lead form submissions through the same system.",
      },
      {
        question: "Can it handle high ad-volume lead flow?",
        answer:
          "Yes. Our system processes leads from all your active Instagram ad campaigns simultaneously, regardless of volume. Every submission gets the same instant follow-up.",
      },
      {
        question:
          "What if a lead doesn't respond to the initial follow-up text?",
        answer:
          "The AI can send a follow-up reminder based on rules you approve. The number and timing of follow-ups are configurable during onboarding.",
      },
      {
        question: "Is this the same system as the Facebook Leads channel?",
        answer:
          "Both use Meta's Lead Ads API, so the integration is similar. However, each channel can be configured independently with separate qualification rules and follow-up messaging.",
      },
    ],
  },

  // ───────────────────────── 9. Instagram DMs ─────────────────────────────
  "instagram-dms": {
    slug: "instagram-dms",
    name: "Instagram DMs",
    eyebrow: "SOCIAL",
    iconName: "/logos/instagram.svg",
    tagline:
      "Turn social media DMs and comments into booked calendar entries.",
    description:
      "Instagram DMs from potential customers often sit unread for hours — especially during evenings, weekends, and busy workdays. By the time you reply, the lead has moved on. Our AI responds to every Instagram DM in seconds, qualifies the lead through a natural conversation, and books a confirmed appointment.",
    bgImage:
      "https://images.pexels.com/photos/15189496/pexels-photo-15189496.jpeg",
    gradient: "from-pink-900/95 via-pink-900/60 to-pink-500/20",
    howItWorks: [
      {
        step: "01",
        title: "DM Received on Instagram",
        description:
          "A potential customer sends a direct message to your Instagram business profile — asking about services, pricing, or availability.",
      },
      {
        step: "02",
        title: "AI Responds & Qualifies",
        description:
          "The AI responds instantly with a natural, conversational message. It qualifies the lead on your approved parameters — service type, location, urgency, and preferred scheduling.",
      },
      {
        step: "03",
        title: "Booking Confirmed & Synced",
        description:
          "Once qualified, the lead books a slot from your available calendar. The appointment and full DM conversation sync to your CRM automatically.",
      },
    ],
    features: [
      {
        title: "Instant DM Responses",
        description:
          "Every Instagram DM is answered in seconds — 24/7/365. No more customers waiting overnight for a reply on your business profile.",
      },
      {
        title: "Natural Conversation Handling",
        description:
          "The AI carries on multi-turn, context-aware conversations within Instagram DMs. It understands follow-up questions and responds naturally.",
      },
      {
        title: "Comment-to-DM Workflows",
        description:
          "When users comment on your posts asking about services, the AI can initiate a DM conversation to qualify and book them — capturing leads directly from content engagement.",
      },
      {
        title: "75+ Languages",
        description:
          "Automatically detects the customer's language and responds in the same language. Supports over 75 languages without any configuration.",
      },
      {
        title: "CRM Auto-Sync",
        description:
          "Full DM threads, qualified lead details, and booked appointments sync directly to your CRM. No manual copy-pasting or double entry.",
      },
    ],
    useCase: {
      title: "7:15 PM — A potential client DMs your Instagram about a service",
      story:
        "A potential client sees your Instagram post showing a recent bathroom renovation and sends a DM: 'This looks amazing. Do you do full bathroom remodels? What's the process?' You're having dinner with family and want to disconnect. The message stays unread. By morning, they've already contacted two other contractors. With Scale with Alap, the AI responds in seconds, asks about the scope of work and their location, and books a free consultation for the next afternoon. You see the confirmed appointment in your CRM the next morning.",
    },
    faqs: [
      {
        question: "Does the AI respond directly inside Instagram DMs?",
        answer:
          "Yes. The entire conversation happens within Instagram's direct messaging interface. The customer never has to leave the platform.",
      },
      {
        question: "Can it handle DMs from Instagram Stories or Reels?",
        answer:
          "Yes. DMs triggered from Stories, Reels, posts, or direct profile messages are all handled the same way — instant response, qualification, and booking.",
      },
      {
        question: "What about comment replies?",
        answer:
          "The AI can detect service-related comments on your posts and initiate a DM conversation with the commenter to qualify and book them.",
      },
      {
        question:
          "Can I control what the AI says about pricing and availability?",
        answer:
          "Absolutely. The AI follows qualification rules you approve. You control what it can and cannot discuss, including pricing, availability, and service scope.",
      },
    ],
  },

  // ───────────────────────── 10. WhatsApp DMs ─────────────────────────────
  "whatsapp-dms": {
    slug: "whatsapp-dms",
    name: "WhatsApp DMs",
    eyebrow: "CHAT",
    iconName: "/logos/whatsapp.svg",
    tagline:
      "Direct messaging for international or mobile-first customer demographics.",
    description:
      "WhatsApp is the primary communication channel for billions of people worldwide — especially in international and mobile-first markets. Our AI handles every inbound WhatsApp message in seconds, qualifies leads conversationally, and books confirmed appointments on your calendar. Ideal for businesses serving diverse, multilingual customer bases.",
    bgImage:
      "https://images.pexels.com/photos/267392/pexels-photo-267392.jpeg",
    gradient: "from-emerald-900/95 via-emerald-900/60 to-emerald-500/20",
    howItWorks: [
      {
        step: "01",
        title: "WhatsApp Message Received",
        description:
          "A customer messages your WhatsApp Business number — either directly or via a 'Click-to-WhatsApp' ad. The AI picks up the conversation instantly.",
      },
      {
        step: "02",
        title: "Conversational Qualification",
        description:
          "The AI responds in the customer's language, qualifies them on your approved parameters — service type, location, urgency — and guides the conversation toward booking.",
      },
      {
        step: "03",
        title: "Appointment Booked & Synced",
        description:
          "Once qualified, the customer selects an available time from your calendar. The booking, contact details, and full WhatsApp thread sync to your CRM.",
      },
    ],
    features: [
      {
        title: "WhatsApp Business API Integration",
        description:
          "Direct integration with the WhatsApp Business API. Every message is captured and responded to within seconds — no third-party middleware.",
      },
      {
        title: "75+ Language Auto-Detection",
        description:
          "The AI detects the language the customer is messaging in and responds in that same language instantly. Critical for international and multilingual customer bases.",
      },
      {
        title: "Click-to-WhatsApp Ad Support",
        description:
          "Capture and convert leads from Meta's Click-to-WhatsApp ad campaigns the moment they initiate contact. Maximize your cross-platform ad spend.",
      },
      {
        title: "Rich Media Support",
        description:
          "Handle text, images, and location shares within WhatsApp conversations. Customers can send photos of damage or pin their location for service area verification.",
      },
      {
        title: "24/7/365 Global Coverage",
        description:
          "WhatsApp messages arrive from every time zone. Our AI responds instantly regardless of when or where the message originates.",
      },
      {
        title: "CRM & Calendar Sync",
        description:
          "Full WhatsApp conversation threads, qualified lead details, and booked appointments sync directly to your CRM. Supports 27+ integrations.",
      },
    ],
    useCase: {
      title:
        "2:00 AM — A homeowner WhatsApps about a plumbing emergency",
      story:
        "A homeowner messages your plumbing business on WhatsApp in Spanish: 'Tengo una fuga de agua muy grande. ¿Tienen servicio de emergencia?' Your office is closed and no one speaks Spanish on staff. With Scale with Alap, the AI responds in Spanish within seconds, confirms the address, and books a 3:00 AM emergency dispatch. The appointment and translated conversation appear in your ServiceTitan system before the tech even wakes up.",
    },
    faqs: [
      {
        question: "Does it work with WhatsApp Business?",
        answer:
          "Yes. We integrate directly with the WhatsApp Business API. Your customers message your official WhatsApp Business number and receive instant AI-powered responses.",
      },
      {
        question: "How does multilingual support work?",
        answer:
          "The AI automatically detects the language the customer is messaging in and responds in that same language. Supports over 75 languages with no manual configuration.",
      },
      {
        question: "Can it handle Click-to-WhatsApp ads?",
        answer:
          "Yes. Leads from Meta's Click-to-WhatsApp ad campaigns are handled the same way — instant response, conversational qualification, and calendar booking.",
      },
      {
        question: "Is WhatsApp data synced to my CRM?",
        answer:
          "Yes. Full WhatsApp conversation threads, contact details, and booked appointments are pushed directly to your CRM. Supports 27+ integrations including HubSpot, Salesforce, and Google Sheets as a free fallback.",
      },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Helper: get all slugs (for generateStaticParams, sitemap, etc.)
// ─────────────────────────────────────────────────────────────────────────────
export const allChannelSlugs = Object.keys(channelPages);
