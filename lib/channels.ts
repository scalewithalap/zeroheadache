// ─────────────────────────────────────────────────────────────────────────────
// lib/channels.ts
//
// Centralized data for the 12 channel detail pages.
// ─────────────────────────────────────────────────────────────────────────────

export interface ChannelWorkflowStep {
  label: string; // e.g., "Lead arrives"
  heading: string; // e.g., "A customer calls your number at 9 PM"
  description: string; // 2-3 sentences, specific to this channel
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
  headline: string;
  subheadline: string;
  workflowSteps: ChannelWorkflowStep[];
  faqs: ChannelFaq[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Channel definitions
// ─────────────────────────────────────────────────────────────────────────────

export const channelPages: Record<string, ChannelPageData> = {
  "phone-voice": {
    slug: "phone-voice",
    name: "Phone/Voice",
    eyebrow: "VOICE",
    iconName: "Phone",
    headline: "Your phone rings. Nobody answers. That customer is gone.",
    subheadline:
      "Missed calls cost you revenue. Our AI voice agent answers every call in under 10 seconds, qualifies the caller based on your rules, and books the appointment directly into your calendar.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "A customer calls your number at 9 PM",
        description:
          "The call rings to your existing business line. If your team is busy or off the clock, the AI answers before it goes to voicemail. Nothing changes for the caller.",
      },
      {
        label: "AI qualifies",
        heading: "The AI checks service area and urgency",
        description:
          "Using your approved rules, the system asks the caller about their location and the specific issue. It does not offer advice or diagnose problems. Out-of-scope calls route to a human.",
      },
      {
        label: "Booking confirmed",
        heading: "The caller picks an open slot",
        description:
          "The AI reads your live schedule and offers available times. The caller confirms an appointment time that works for them.",
      },
      {
        label: "CRM synced",
        heading: "The job appears in your dispatch board",
        description:
          "The appointment, contact details, and the full call transcript sync to your CRM immediately. Your team sees a dispatch-ready job in the morning.",
      },
    ],
    faqs: [
      {
        question: "Is this a robotic or artificial-sounding voice?",
        answer:
          "No. The system uses natural voice synthesis. It has the cadence and tone of an in-house receptionist.",
      },
      {
        question: "Will this replace my front desk staff?",
        answer:
          "No. The system catches overflow calls when your staff is busy, handles after-hours inquiries, and covers weekends.",
      },
      {
        question: "What happens if a caller asks for medical or legal advice?",
        answer:
          "The AI routes them to a human. It does not advise, prescribe, or deviate from the qualification script.",
      },
      {
        question: "Do I keep my existing phone number?",
        answer: "Yes. We connect to your existing phone lines.",
      },
    ],
  },

  "sms-text": {
    slug: "sms-text",
    name: "SMS/Text",
    eyebrow: "TEXT",
    iconName: "MessageCircle",
    headline:
      "A text sits unread for 45 minutes. The job goes to someone else.",
    subheadline:
      "Text leads expect an immediate reply. Our AI responds to inbound SMS in seconds, asks your qualifying questions, and schedules the job while you drive to your next site.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "A lead texts your business number",
        description:
          "A potential customer sends a text message to your business phone number requesting a quote or service. The AI detects the message instantly.",
      },
      {
        label: "AI qualifies",
        heading: "The system asks qualifying questions via text",
        description:
          "The AI replies and asks about the service needed, location, and homeowner status. It interprets answers conversationally rather than forcing the user through a rigid menu.",
      },
      {
        label: "Booking confirmed",
        heading: "The lead selects a time",
        description:
          "After verifying the lead meets your criteria, the AI offers available calendar slots. The customer replies to secure their appointment.",
      },
      {
        label: "CRM synced",
        heading: "The text thread logs in your database",
        description:
          "The booking and the entire SMS conversation sync directly to your CRM. You have the full context before arriving at the job.",
      },
    ],
    faqs: [
      {
        question: "Does the AI text from my business number?",
        answer:
          "Yes. We connect to your existing business phone line so texts come from the number your customers know.",
      },
      {
        question: "Can it handle back-and-forth conversations?",
        answer:
          "Yes. The AI manages multi-message conversations and asks context-aware follow-up questions.",
      },
      {
        question: "What if a text requires human judgment?",
        answer:
          "If a message falls outside your approved rules, the system flags it and routes it to your team.",
      },
      {
        question: "What CRMs are supported?",
        answer:
          "We support 35+ CRMs including ServiceTitan, Jobber, Salesforce, and HubSpot. Google Sheets works as a free fallback.",
      },
    ],
  },

  email: {
    slug: "email",
    name: "Email",
    eyebrow: "EMAIL",
    iconName: "Mail",
    headline: "Three roofers got the same email. One replied in 12 seconds.",
    subheadline:
      "Inbound emails pile up in your inbox while competitors respond faster. Our AI scans incoming service requests, identifies the need, and replies with a booking link instantly.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "An inquiry lands in your inbox",
        description:
          "A customer emails your business address requesting a service quote. The AI scans the inbox and identifies it as an actionable request.",
      },
      {
        label: "AI qualifies",
        heading: "The AI extracts intent and follows up",
        description:
          "The system reads the email to determine the service type and urgency. If details are missing, it sends a concise reply asking for the required information.",
      },
      {
        label: "Booking confirmed",
        heading: "A booking link is sent",
        description:
          "Once the requirements are clear, the AI replies with direct booking options from your live calendar. The customer clicks to confirm their slot.",
      },
      {
        label: "CRM synced",
        heading: "The thread pushes to your CRM",
        description:
          "The scheduled appointment and the full email chain sync to your CRM automatically.",
      },
    ],
    faqs: [
      {
        question: "Does the AI respond from my business email address?",
        answer:
          "Yes. Replies are sent directly from your business email address.",
      },
      {
        question: "Can it distinguish service requests from spam?",
        answer:
          "Yes. The system filters out newsletters, marketing emails, and spam, only responding to genuine inquiries.",
      },
      {
        question:
          "What if the email is about something outside our service scope?",
        answer:
          "The AI routes out-of-scope emails to your team for manual handling.",
      },
    ],
  },

  "ai-chatbot": {
    slug: "ai-chatbot",
    name: "AI Chatbot on Website",
    eyebrow: "CHATBOT",
    iconName: "BotMessageSquare",
    headline:
      "Your website gets 200 visitors a day. How many leave without saying a word?",
    subheadline:
      "Most visitors bounce if they don't find answers quickly. The AI chatbot engages them immediately, answers questions, and books appointments directly inside the chat window.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "A visitor lands on your site",
        description:
          "A potential customer arrives on your website. The chat widget opens proactively and greets them with a relevant prompt.",
      },
      {
        label: "AI qualifies",
        heading: "The bot asks about the project",
        description:
          "The visitor asks a question, and the AI answers it while seamlessly moving into your qualification questions, verifying location and service type.",
      },
      {
        label: "Booking confirmed",
        heading: "The visitor books in-chat",
        description:
          "The AI presents available times inside the chat interface. The visitor selects a time without being redirected to another page.",
      },
      {
        label: "CRM synced",
        heading: "The chat transcript is saved",
        description:
          "The appointment and the complete chat history sync to your CRM.",
      },
    ],
    faqs: [
      {
        question: "Is this a basic flowchart chatbot?",
        answer:
          "No. It handles freeform conversations and understands context rather than forcing users through pre-set menus.",
      },
      {
        question: "Can it book appointments directly in the chat?",
        answer:
          "Yes. Qualified visitors select calendar slots within the chat widget.",
      },
      {
        question: "How does it integrate with my website?",
        answer:
          "We embed a lightweight chat script on your site. Setup typically takes up to 7 business days.",
      },
      {
        question: "What if a visitor asks a question outside my service scope?",
        answer: "Questions outside the defined scope are routed to your team.",
      },
    ],
  },

  "contact-form": {
    slug: "contact-form",
    name: "Contact Form on Website",
    eyebrow: "FORM",
    iconName: "Form",
    headline: "A form submission is a race against your competitors.",
    subheadline:
      "Forms submitted on your website go to an inbox that gets checked hours later. Our system texts or emails the lead within seconds to qualify them and secure the booking.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "A form is submitted online",
        description:
          "A visitor fills out your website's contact form with their phone number and a brief message. The system detects the submission instantly.",
      },
      {
        label: "AI qualifies",
        heading: "The AI sends an immediate text",
        description:
          "Within seconds, the AI sends an SMS to the lead acknowledging their request and asking the first qualifying question about their issue.",
      },
      {
        label: "Booking confirmed",
        heading: "The lead secures a time via SMS",
        description:
          "The lead answers the questions via text, and the AI offers calendar slots. They reply to confirm their appointment.",
      },
      {
        label: "CRM synced",
        heading: "The lead data moves to your CRM",
        description:
          "The data from the form, the SMS conversation, and the booked appointment all sync directly to your field service software.",
      },
    ],
    faqs: [
      {
        question: "Does it work with any contact form?",
        answer:
          "Yes. We integrate with major form builders and custom web forms.",
      },
      {
        question: "Does the follow-up come from my business number?",
        answer: "Yes. Text follow-ups come from your business phone number.",
      },
      {
        question: "Can it follow up through both text and email?",
        answer:
          "Yes. The AI can reach out via SMS, email, or both, depending on the contact information provided.",
      },
    ],
  },

  "facebook-leads": {
    slug: "facebook-leads",
    name: "Facebook Leads Form",
    eyebrow: "SOCIAL",
    iconName: "/logos/facebook.svg",
    headline:
      "You spend thousands on Facebook ads to generate leads that go cold.",
    subheadline:
      "Facebook lead forms capture interest, but delays in follow-up kill the conversion. The AI captures the Meta lead instantly and texts them while they are still holding their phone.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "A user submits a Facebook Lead Ad",
        description:
          "A prospect taps your Facebook ad and submits their information through Meta's built-in lead form.",
      },
      {
        label: "AI qualifies",
        heading: "The AI texts the lead instantly",
        description:
          "The AI pulls the phone number from the Meta API and sends a text within seconds, verifying their location and asking about the service they need.",
      },
      {
        label: "Booking confirmed",
        heading: "An appointment is locked in",
        description:
          "The lead selects a time slot via the text conversation. The appointment is confirmed.",
      },
      {
        label: "CRM synced",
        heading: "Ad attribution and booking are logged",
        description:
          "The lead details, the ad source, and the confirmed appointment sync to your CRM.",
      },
    ],
    faqs: [
      {
        question: "Does it connect directly to Facebook Lead Ads?",
        answer:
          "Yes. We integrate directly with Meta's Lead Ads API to capture submissions instantly.",
      },
      {
        question: "Can it handle leads from multiple ad campaigns?",
        answer: "Yes. The system processes leads from all active campaigns.",
      },
      {
        question: "What CRMs are supported?",
        answer:
          "We support 35+ CRMs including HubSpot, Salesforce, and ServiceTitan.",
      },
    ],
  },

  "messenger-dms": {
    slug: "messenger-dms",
    name: "Messenger DMs",
    eyebrow: "CHAT",
    iconName: "/logos/messenger.svg",
    headline:
      "A customer messages your Facebook page. Your team checks it tomorrow.",
    subheadline:
      "Direct messages on Facebook require fast answers. Our AI responds to every Messenger inquiry in seconds, qualifying the lead and booking the job before they message the next business.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "A DM lands in your page inbox",
        description:
          "A user sends a direct message to your Facebook Business page asking for a quote or service availability.",
      },
      {
        label: "AI qualifies",
        heading: "The AI replies in Messenger",
        description:
          "The AI answers their question immediately and asks follow-up questions to determine their exact needs and service area.",
      },
      {
        label: "Booking confirmed",
        heading: "The user picks a time",
        description:
          "After qualification, the AI offers open calendar times. The user confirms their appointment inside the Messenger chat.",
      },
      {
        label: "CRM synced",
        heading: "The thread pushes to the CRM",
        description:
          "The appointment and the full Messenger conversation history sync to your CRM.",
      },
    ],
    faqs: [
      {
        question: "Does it respond directly inside Facebook Messenger?",
        answer: "Yes. The entire conversation happens within Messenger.",
      },
      {
        question: "Can it handle Click-to-Messenger ads?",
        answer:
          "Yes. Messages initiated from ads are handled with the same instant response and qualification.",
      },
      {
        question: "What if the customer asks about pricing?",
        answer:
          "If you define standard pricing rules, the AI shares them. Otherwise, it routes the pricing question to your team.",
      },
    ],
  },

  "instagram-leads": {
    slug: "instagram-leads",
    name: "Instagram Lead Form",
    eyebrow: "SOCIAL",
    iconName: "/logos/instagram.svg",
    headline: "Instagram ad clicks don't pay the bills. Completed jobs do.",
    subheadline:
      "When users fill out your Instagram lead form, they are ready to buy. The AI captures the submission from Meta and texts the lead immediately to secure the booking.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "An Instagram lead form is completed",
        description:
          "A user clicks your Instagram ad and submits their details through the native lead form.",
      },
      {
        label: "AI qualifies",
        heading: "The AI texts the prospect",
        description:
          "The system reads the submission and sends an SMS to the user within seconds, verifying their needs based on the ad they clicked.",
      },
      {
        label: "Booking confirmed",
        heading: "The prospect selects a time",
        description:
          "The AI provides availability. The prospect texts back a preferred time to confirm the booking.",
      },
      {
        label: "CRM synced",
        heading: "Data flows to your software",
        description:
          "The lead, conversation, and scheduled job sync directly to your CRM.",
      },
    ],
    faqs: [
      {
        question: "Does it work with Instagram-specific lead ad formats?",
        answer:
          "Yes. We integrate with Meta's Lead Ads API, which handles both Facebook and Instagram forms.",
      },
      {
        question: "What if a lead doesn't respond to the text?",
        answer:
          "The AI can run a configured follow-up cadence, reaching back out by text and email based on your rules.",
      },
      {
        question: "Is this different from the Facebook Leads channel?",
        answer:
          "Both use the Meta API, but you can configure separate rules and messaging for Instagram leads.",
      },
    ],
  },

  "instagram-dms": {
    slug: "instagram-dms",
    name: "Instagram DMs",
    eyebrow: "SOCIAL",
    iconName: "/logos/instagram.svg",
    headline: "Someone DMs you about a service. They get silence.",
    subheadline:
      "Instagram direct messages often sit unread during busy workdays. Our AI answers every DM in seconds, runs through your qualification questions, and schedules the appointment.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "A message hits your Instagram inbox",
        description:
          "A user sends a direct message to your Instagram business profile asking about services or pricing.",
      },
      {
        label: "AI qualifies",
        heading: "The AI replies in the DM thread",
        description:
          "The system answers instantly, handling the conversation within Instagram to determine what service they need and where they are located.",
      },
      {
        label: "Booking confirmed",
        heading: "A calendar slot is secured",
        description:
          "Once qualified, the AI offers open times. The user confirms their slot within the Instagram app.",
      },
      {
        label: "CRM synced",
        heading: "The DM history logs in your CRM",
        description:
          "The new appointment and the full Instagram conversation sync to your CRM database.",
      },
    ],
    faqs: [
      {
        question: "Can it handle DMs from Instagram Stories or Reels?",
        answer:
          "Yes. DMs triggered from Stories, Reels, or posts receive the same instant response.",
      },
      {
        question: "What about comment replies?",
        answer:
          "The AI detects service-related comments on your posts and can initiate a DM to qualify them.",
      },
      {
        question: "Can I control what the AI says about availability?",
        answer:
          "Yes. The AI strictly follows the rules and availability parameters you set.",
      },
    ],
  },

  "whatsapp-dms": {
    slug: "whatsapp-dms",
    name: "WhatsApp DMs",
    eyebrow: "CHAT",
    iconName: "/logos/whatsapp.svg",
    headline: "Your WhatsApp is full of inquiries. You are too busy to reply.",
    subheadline:
      "For mobile-first customer bases, WhatsApp is the primary channel. Our AI manages every inbound WhatsApp message, qualifies the lead conversationally, and books the job.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "A WhatsApp message comes in",
        description:
          "A customer messages your WhatsApp Business number directly or by clicking a WhatsApp ad.",
      },
      {
        label: "AI qualifies",
        heading: "The AI replies in their language",
        description:
          "The system detects the language used, replies instantly, and asks the required qualification questions.",
      },
      {
        label: "Booking confirmed",
        heading: "A time is confirmed via chat",
        description:
          "The AI presents schedule options. The customer chooses a time and the booking is confirmed.",
      },
      {
        label: "CRM synced",
        heading: "The chat syncs to the database",
        description:
          "The appointment details and the translated WhatsApp thread sync to your CRM.",
      },
    ],
    faqs: [
      {
        question: "Does it work with WhatsApp Business?",
        answer: "Yes. We integrate directly with the WhatsApp Business API.",
      },
      {
        question: "How does multilingual support work?",
        answer:
          "The AI detects the customer's language and replies in that language automatically.",
      },
      {
        question: "Can it handle Click-to-WhatsApp ads?",
        answer:
          "Yes. Leads from Meta's Click-to-WhatsApp ads flow into the same qualification process.",
      },
    ],
  },

  "google-lsa": {
    slug: "google-lsa",
    name: "Google LSA",
    eyebrow: "ADS",
    iconName: "/logos/google.svg",
    headline: "You pay $30 per Google lead. Most of them never hear back.",
    subheadline:
      "Google Local Services Ads generate high-intent leads, but speed is the only advantage. Our AI calls Google leads back within seconds of submission, qualifying them and booking the job while competitors are still checking their email.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "A homeowner submits a Google LSA request",
        description:
          "A customer searches for a local service, clicks your Google ad, and submits their contact information through Google's lead form.",
      },
      {
        label: "AI qualifies",
        heading: "The AI initiates an instant callback",
        description:
          "Within seconds, the AI calls the customer's number. It asks about the specific service needed and confirms they are the homeowner.",
      },
      {
        label: "Booking confirmed",
        heading: "A time slot is secured",
        description:
          "After qualification, the AI reads your calendar and offers open times. The customer agrees to a slot.",
      },
      {
        label: "CRM synced",
        heading: "The record updates in your CRM",
        description:
          "The new appointment and the call transcript are logged in your field service software.",
      },
    ],
    faqs: [
      {
        question: "Does it connect directly to Google LSA?",
        answer:
          "Yes. The system detects incoming leads from your Google Local Services Ads immediately.",
      },
      {
        question: "Does the AI call or text the lead?",
        answer:
          "You configure the preference. It can initiate an immediate phone call or send an SMS text message based on your strategy.",
      },
      {
        question: "Will this improve my Google LSA ranking?",
        answer:
          "Google LSA rankings heavily factor in responsiveness. Instant follow-ups ensure your response metrics remain at the top tier.",
      },
    ],
  },

  "telegram-dms": {
    slug: "telegram-dms",
    name: "Telegram DMs",
    eyebrow: "CHAT",
    iconName: "/logos/telegram.svg",
    headline:
      "A customer messages you on Telegram. Your team checks it tomorrow.",
    subheadline:
      "For crypto, tech, and international audiences, Telegram is the standard. Our AI handles inbound Telegram messages instantly, qualifies users, and schedules calls or meetings.",
    workflowSteps: [
      {
        label: "Lead arrives",
        heading: "A message hits your Telegram bot",
        description:
          "A user starts a chat with your business's Telegram account or bot to ask about your services.",
      },
      {
        label: "AI qualifies",
        heading: "The AI replies in the chat",
        description:
          "The system answers immediately, handling the conversation inside Telegram to determine the user's needs and timeline.",
      },
      {
        label: "Booking confirmed",
        heading: "A meeting is scheduled",
        description:
          "Once qualified, the AI offers calendar slots. The user selects a time to book the call.",
      },
      {
        label: "CRM synced",
        heading: "The history logs in your system",
        description:
          "The scheduled meeting and the full Telegram conversation sync to your CRM or calendar tool.",
      },
    ],
    faqs: [
      {
        question: "Does this require a Telegram Bot account?",
        answer:
          "We connect the AI through your official Telegram Bot API token or through a managed Telegram connection. Either works.",
      },
      {
        question: "Can it handle multiple languages?",
        answer:
          "Yes. The AI detects the user's language and replies accordingly.",
      },
      {
        question: "Can it share links or documents?",
        answer:
          "Yes. The AI can be configured to share intake forms, pricing PDFs, or specific links during the conversation.",
      },
    ],
  },
};

export const allChannelSlugs = Object.keys(channelPages);
