import React from "react";

export const metadata = {
  title: "Sub-processor List — Zero Headache",
  description:
    "Official list of sub-processors engaged by Zero Headache to process data.",
};

export default function SubprocessorsPage() {
  const subprocessors = [
    {
      name: "Twilio",
      purpose: "Telephony & SMS transport",
      data: "Phone numbers, call/message metadata & content",
      region: "US/EU",
    },
    {
      name: "Vapi",
      purpose: "Voice-agent orchestration",
      data: "Call audio, metadata",
      region: "US",
    },
    {
      name: "Retell AI",
      purpose: "Conversational voice API",
      data: "Call audio, transcripts",
      region: "US",
    },
    {
      name: "Hermes Agent",
      purpose: "Custom AI reasoning & orchestration",
      data: "Conversation text & intents",
      region: "US",
    },
    {
      name: "ElevenAgents",
      purpose: "Conversational AI voice generation",
      data: "Call audio generation",
      region: "US",
    },
    {
      name: "OpenRouter",
      purpose: "LLM routing & inference",
      data: "Conversation text",
      region: "US",
    },
    {
      name: "Zernio",
      purpose: "Knowledge retrieval & agent memory",
      data: "Business context & transcripts",
      region: "US",
    },
    {
      name: "Zapier",
      purpose: "Automation & CRM integration",
      data: "Lead & appointment records",
      region: "Global",
    },
    {
      name: "Composio",
      purpose: "Lead-source & CRM integration layer",
      data: "Lead & appointment records",
      region: "US",
    },
    {
      name: "Cal.com",
      purpose: "Scheduling & calendar",
      data: "Appointment & contact details",
      region: "EU",
    },
    {
      name: "Supabase",
      purpose: "Database & application hosting",
      data: "All Service data",
      region: "US/EU (Region-pinned)",
    },
    {
      name: "Trigger.dev",
      purpose: "Background jobs & sync orchestration",
      data: "Lead/appointment records",
      region: "US",
    },
    {
      name: "Resend",
      purpose: "Transactional email",
      data: "Email addresses, message content",
      region: "US",
    },
    {
      name: "Sent",
      purpose: "SMS delivery",
      data: "Phone numbers, message content",
      region: "US",
    },
    {
      name: "Dodo Payments",
      purpose: "Payment processing (merchant of record)",
      data: "Billing & contact details",
      region: "Global",
    },
    {
      name: "Paddle",
      purpose: "Backup payment processing (merchant of record)",
      data: "Billing & contact details",
      region: "Global",
    },
    {
      name: "PostHog",
      purpose: "Website analytics",
      data: "Usage data",
      region: "US/EU",
    },
    {
      name: "AWS Lightsail",
      purpose: "Application hosting & deployment",
      data: "Service data",
      region: "US/EU",
    },
    {
      name: "Langfuse",
      purpose: "LLM observability & tracing",
      data: "Conversation logs",
      region: "US",
    },
  ];

  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Sub-processor List
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          Zero Headache engages the following sub-processors to deliver our
          services and capture, qualify, and book leads. Each sub-processor is
          contractually bound under a Data Processing Agreement to protect
          personal data and comply with strict confidentiality obligations.
        </p>

        <div className="overflow-x-auto border border-border rounded-2xl">
          <table className="min-w-full divide-y divide-border text-sm text-left">
            <thead className="bg-surface-2/50 text-main font-sans uppercase tracking-wider text-xs">
              <tr>
                <th className="px-6 py-4 font-bold">Sub-processor</th>
                <th className="px-6 py-4 font-bold">Purpose</th>
                <th className="px-6 py-4 font-bold">Data Processed</th>
                <th className="px-6 py-4 font-bold">Region</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface">
              {subprocessors.map((sub, i) => (
                <tr key={i} className="hover:bg-surface-2/20 transition-colors">
                  <td className="px-6 py-4 font-semibold text-main">
                    {sub.name}
                  </td>
                  <td className="px-6 py-4 text-muted">{sub.purpose}</td>
                  <td className="px-6 py-4 text-muted text-xs">{sub.data}</td>
                  <td className="px-6 py-4 text-muted font-semibold">
                    {sub.region}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm mt-4">
          *Note: This list is kept updated as our technology stack evolves.
          Clients will be notified of any changes to our subprocessors list in
          accordance with the DPA.
        </p>
      </div>
    </div>
  );
}
