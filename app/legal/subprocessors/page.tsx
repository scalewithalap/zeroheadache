import React from "react";

export const metadata = {
  title: "Sub-processor List — Scale with Alap",
  description:
    "Official list of sub-processors engaged by Scale with Alap to process data.",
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
      name: "Deepgram",
      purpose: "Speech-to-text transcription",
      data: "Call audio, transcripts",
      region: "US",
    },
    {
      name: "ElevenLabs",
      purpose: "Text-to-speech voice",
      data: "Generated audio, text",
      region: "US",
    },
    {
      name: "Anthropic",
      purpose: "AI language model (qualification/book-a-calling logic)",
      data: "Conversation text",
      region: "US",
    },
    {
      name: "Composio",
      purpose: "Lead-source & CRM integration layer",
      data: "Lead & appointment records",
      region: "US (Cloud & Self-Hosted)",
    },
    {
      name: "Cal.com",
      purpose: "Scheduling & calendar",
      data: "Appointment & contact details",
      region: "EU (Self-Hosted)",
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
      name: "Dodo Payments",
      purpose: "Payment processing (merchant of record)",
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
      name: "Vercel",
      purpose: "Website hosting & CDN",
      data: "Network request data",
      region: "Global",
    },
  ];

  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif text-main mb-2">Sub-processor List</h1>
      <p className="text-sm text-muted font-semibold mb-8">
        Last updated: June 25, 2026
      </p>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          Scale with Alap engages the following sub-processors to deliver our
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
                  <td className="px-6 py-4 text-muted text-xs font-mono">
                    {sub.data}
                  </td>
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
