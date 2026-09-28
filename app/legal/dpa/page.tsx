import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Data Processing Agreement (DPA) — Zero Headache",
  description:
    "Data Processing Agreement governing customer data processing, sub-processors, and security measures for Zero Headache clients.",
};

export default function DpaPage() {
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
      purpose: "Scheduling & calendar sync",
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
      purpose: "Transactional email notifications",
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
      purpose: "Payment processing (Merchant of Record)",
      data: "Billing & contact details",
      region: "Global",
    },
    {
      name: "Paddle",
      purpose: "Backup payment processing (Merchant of Record)",
      data: "Billing & contact details",
      region: "Global",
    },
    {
      name: "PostHog",
      purpose: "Website analytics",
      data: "Anonymized usage telemetry",
      region: "US/EU",
    },
    {
      name: "AWS Lightsail",
      purpose: "Application hosting & deployment",
      data: "Service operational data",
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
        Data Processing Agreement (DPA)
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: September 20, 2026 · Forms part of the Terms of Service
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          This Data Processing Agreement ("<strong>DPA</strong>") governs our
          processing of <strong>end-customer personal data</strong> that we
          process <strong>on your behalf</strong> when delivering the Service.
          In this DPA, you (the Client) are the "<strong>Controller</strong>"
          and Zero Headache is the "<strong>Processor</strong>" (or "Service
          Provider" under applicable state privacy laws). This DPA satisfies the
          requirements of Article 28 of Regulation (EU) 2016/679 (GDPR), the UK
          GDPR, and applicable US state data privacy regulations.
        </p>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            1. Scope and roles
          </h2>
          <p>
            We process end-customer personal data strictly to provide the
            Service and solely in accordance with your documented instructions
            (including your account configuration, qualification parameters, and
            the{" "}
            <Link
              href="/legal/terms-of-service"
              className="text-brand hover:underline font-semibold"
            >
              Terms of Service
            </Link>
            ).
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            2. Processing details
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-base">
            <li>
              <strong>Subject matter:</strong> Capture, qualification,
              scheduling, and CRM synchronization of inbound leads.
            </li>
            <li>
              <strong>Duration:</strong> The active term of the client's service
              subscription plus applicable post-termination deletion windows.
            </li>
            <li>
              <strong>Nature and purpose:</strong> Placing and receiving calls,
              exchanging text messages, generating transcripts, qualifying leads
              according to client rules, and syncing booking data.
            </li>
            <li>
              <strong>Data types:</strong> Identifiers (name, phone number,
              email address), conversation content (audio, SMS, web chat,
              transcripts), booking details, and lead-source information.
            </li>
            <li>
              <strong>Data subjects:</strong> Prospective and existing customers
              who contact the Client.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            3. Obligations of the processor
          </h2>
          <p>Zero Headache commits to the following:</p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base">
            <li>
              <strong>Documented instructions:</strong> We process data only on
              documented client instructions, unless required by applicable law.
            </li>
            <li>
              <strong>No model training:</strong> We do not use client or
              end-customer personal data, audio, or transcripts to train or
              refine generalized artificial intelligence models without express
              written permission.
            </li>
            <li>
              <strong>Personnel confidentiality:</strong> All personnel
              authorized to process personal data are subject to binding
              confidentiality obligations.
            </li>
            <li>
              <strong>Security measures:</strong> We implement and maintain the
              technical and organizational security measures detailed in Annex
              2.
            </li>
            <li>
              <strong>Assistance:</strong> We assist the Controller in
              fulfilling data-subject requests (access, rectification, erasure)
              and complying with security and breach notification obligations.
            </li>
            <li>
              <strong>Breach notification:</strong> We notify the Controller
              without undue delay (and in any event within 72 hours) upon
              confirming a personal data breach affecting client data.
            </li>
            <li>
              <strong>Data return and deletion:</strong> Upon termination of the
              Service, the Client may request export of lead data within 30
              days. Following that period, we delete or anonymize all remaining
              records, unless retention is required by statutory tax or legal
              obligations.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            4. Sub-processors
          </h2>
          <p>
            The Controller grants general authorization for the sub-processors
            listed in <strong>Annex 1</strong> below. We contractually require
            each sub-processor to maintain data protection standards equivalent
            to this DPA.
          </p>
          <p>
            We will provide at least 30 days' advance notice of any planned
            addition or replacement of a sub-processor by updating this page. If
            you object to a new sub-processor on reasonable data protection
            grounds, you may terminate the affected service without penalty by
            providing written notice before the change takes effect.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            5. International transfers
          </h2>
          <p>
            Where personal data subject to GDPR or UK GDPR is transferred
            internationally to countries not recognized as providing an adequate
            level of data protection, the parties agree to incorporate the
            European Commission's Standard Contractual Clauses (Module 2:
            Controller-to-Processor) or the UK International Data Transfer
            Addendum. A Transfer Impact Assessment is available upon request.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            6. Audits
          </h2>
          <p>
            We make available information reasonably necessary to demonstrate
            compliance with this DPA. Upon reasonable prior notice, we allow for
            and contribute to audits conducted by the Controller or an
            independent auditor, subject to appropriate confidentiality and
            operational security safeguards.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            7. Limitation of liability
          </h2>
          <p>
            Each party's total liability under or in connection with this DPA is
            subject to the liability limitations and exclusions set forth in the
            Terms of Service.
          </p>
        </div>

        {/* ── ANNEX 1: SUB-PROCESSORS (absorbed from subprocessors) ── */}
        <div
          id="subprocessors"
          className="space-y-4 border-t-2 border-border pt-8 mt-10 scroll-mt-16"
        >
          <div className="flex flex-col gap-1">
            <span className="text-xs font-mono uppercase tracking-wider text-brand font-bold">
              Annex 1
            </span>
            <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
              Authorized sub-processors
            </h2>
          </div>
          <p className="text-sm">
            The following third-party service providers process data on behalf
            of Zero Headache to deliver our conversational front desk,
            telephony, data storage, and CRM integration infrastructure:
          </p>

          <div className="overflow-x-auto border border-border rounded-2xl">
            <table className="min-w-full divide-y divide-border text-sm text-left">
              <thead className="bg-surface-2/50 text-main font-sans uppercase tracking-wider text-xs">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Sub-processor</th>
                  <th className="px-5 py-3.5 font-bold">Purpose</th>
                  <th className="px-5 py-3.5 font-bold">Data Processed</th>
                  <th className="px-5 py-3.5 font-bold">Region</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-surface">
                {subprocessors.map((sub, i) => (
                  <tr
                    key={sub.name}
                    className={i % 2 === 0 ? "bg-surface" : "bg-surface-2/20"}
                  >
                    <td className="px-5 py-3 font-semibold text-main">
                      {sub.name}
                    </td>
                    <td className="px-5 py-3 text-muted">{sub.purpose}</td>
                    <td className="px-5 py-3 text-muted">{sub.data}</td>
                    <td className="px-5 py-3 text-main font-mono text-xs">
                      {sub.region}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── ANNEX 2: TECHNICAL & ORGANIZATIONAL MEASURES (absorbed from security) ── */}
        <div
          id="security"
          className="space-y-4 border-t-2 border-border pt-8 mt-10 scroll-mt-16"
        >
          <div className="flex flex-col gap-1">
            <span className="text-xs font-mono uppercase tracking-wider text-brand font-bold">
              Annex 2
            </span>
            <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
              Technical and organizational security measures
            </h2>
          </div>
          <p className="text-sm">
            Zero Headache implements and maintains the following technical and
            organizational safeguards to protect personal data against
            accidental or unlawful destruction, loss, alteration, and
            unauthorized disclosure:
          </p>

          <div className="space-y-4 text-sm md:text-base">
            <div>
              <h3 className="font-bold text-main text-base underline decoration-1 underline-offset-2">
                1. Encryption in transit and at rest
              </h3>
              <p className="text-muted text-sm mt-1">
                All network communication with our web applications, APIs, and
                management dashboard is encrypted in transit using TLS 1.2 or
                higher. Stored data, database snapshots, and call recordings are
                encrypted at rest using AES-256 standard encryption.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-main text-base underline decoration-1 underline-offset-2">
                2. Access control and least privilege
              </h3>
              <p className="text-muted text-sm mt-1">
                Access to production systems, server environments, and customer
                data is strictly restricted to authorized engineers on a
                least-privilege basis. Multi-factor authentication (MFA) is
                mandatory for administrative access, and privileges are
                immediately revoked upon role modification or departure.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-main text-base underline decoration-1 underline-offset-2">
                3. Hosting and region isolation
              </h3>
              <p className="text-muted text-sm mt-1">
                Our infrastructure is deployed across hardened cloud data
                centers. Regional data storage options are supported for
                European and North American clients requiring localized data
                residency.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-main text-base underline decoration-1 underline-offset-2">
                4. Sub-processor security compliance
              </h3>
              <p className="text-muted text-sm mt-1">
                Every sub-processor undergoes security and compliance
                verification prior to onboarding and is contractually held to
                strict security, confidentiality, and breach notification
                standards.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-main text-base underline decoration-1 underline-offset-2">
                5. Incident management and response
              </h3>
              <p className="text-muted text-sm mt-1">
                We maintain an incident-response protocol. In the event of a
                confirmed security incident involving client personal data, we
                notify affected clients within 72 hours of verification and
                cooperate fully in incident remediation.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-main text-base underline decoration-1 underline-offset-2">
                6. Data retention controls
              </h3>
              <p className="text-muted text-sm mt-1">
                Clients control retention policies for their end-customer data.
                Call audio and transcripts are retained for a 6-month default
                period, with instant purging available through our
                zero-retention configuration.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-main text-base underline decoration-1 underline-offset-2">
                7. No model training on private data
              </h3>
              <p className="text-muted text-sm mt-1">
                Customer communications, transcripts, and personal data are
                never used to train, fine-tune, or improve public foundation
                models without explicit written agreement.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-main text-base underline decoration-1 underline-offset-2">
                8. Security audits and certifications
              </h3>
              <p className="text-muted text-sm mt-1">
                Our hosting and integration infrastructure relies on vendors
                holding SOC 2 Type II and ISO 27001 certifications. Detailed
                security summaries are available to prospective enterprise
                clients under NDA.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 mt-8 flex flex-col md:flex-row md:justify-between gap-6 text-sm">
          <div className="flex flex-col justify-between">
            <p className="font-bold text-main">Controller signature:</p>
            <p className="text-muted mt-2 border-b border-border pb-1 w-md italic leading-snug text-sm md:text-base">
              Accepted electronically upon account creation or checkout, forming
              an integral part of the Terms of Service. Countersigned PDF copies
              are available upon request.
            </p>
          </div>
          <div className="flex flex-col justify-between">
            <p className="font-bold text-main">Processor:</p>
            <p className="text-main mt-2 border-b border-border pb-1 w-56 font-serif font-bold text-xl md:text-2xl italic">
              Zero Headache
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
