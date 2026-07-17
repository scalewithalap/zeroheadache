import React from "react";

export const metadata = {
  title: "Data Processing Agreement (DPA) — Zero Headache",
  description:
    "DPA governing the processing of end-customer data by Zero Headache on behalf of clients.",
};

export default function DpaPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Data Processing Agreement (DPA)
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0 · Forms part of the Terms of
          Service.
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          This Data Processing Agreement ("<strong>DPA</strong>") governs our
          processing of <strong>end-customer personal data</strong> that we
          process <strong>on your behalf</strong> when providing the Service. In
          this DPA, you are the "<strong>Controller</strong>" and Zero Headache
          is the "<strong>Processor</strong>
          ." This DPA is intended to satisfy the requirements of GDPR Article 28
          and Section 8(2) of India's Digital Personal Data Protection Act 2023
          and the DPDP Rules 2025. Alap Putatunda is designated as our Grievance
          Officer.
        </p>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main">1. Scope & roles</h2>
          <p>
            We process end-customer personal data only to provide the Service
            and only on your documented instructions (your account
            configuration, qualification rules, and these terms).
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            2. Subject matter & details
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>
              <strong>Subject matter:</strong> capture, qualification, booking,
              and CRM-sync of inbound leads.
            </li>
            <li>
              <strong>Duration:</strong> the term of the Service.
            </li>
            <li>
              <strong>Nature/purpose:</strong> answering, qualifying,
              scheduling, recording/transcribing communications, and syncing
              records to your systems.
            </li>
            <li>
              <strong>Data types:</strong> identifiers (name, phone, email),
              communication content (calls, messages, transcripts), appointment
              and lead-source data.
            </li>
            <li>
              <strong>Data subjects:</strong> your prospective and existing
              customers.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">3. Our obligations</h2>
          <p>We will:</p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>(a) process only on your instructions;</li>
            <li>
              (b) <strong>not use</strong> your end-customer personal data, call
              audio, or transcripts to train, improve, or fine-tune any AI
              model, ours or our sub-processors', without your explicit written
              authorization;
            </li>
            <li>(c) ensure personnel are bound by confidentiality;</li>
            <li>
              (d) implement appropriate technical and organizational security
              measures;
            </li>
            <li>
              (e) assist you with data-subject requests and with security,
              breach, and impact-assessment obligations (a Data Protection
              Impact Assessment has been conducted and is available to clients
              on reasonable request);
            </li>
            <li>
              (f) notify you of a personal-data breach without undue delay (and
              in any event within 72 hours of becoming aware, consistent with
              GDPR Article 33, and "as soon as possible" under the DPDP Rules);
              and
            </li>
            <li>
              (g) on termination, you may request return of your end-customer
              data in a standard format (CSV or JSON) within 30 days, after
              which we delete all copies except where retention is legally
              required (e.g., tax records or DPDP log-retention of 1 year).
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">4. Sub-processors</h2>
          <p>
            You authorize us to engage the sub-processors listed in our
            Sub-processor List. We bind each to data-protection obligations no
            less protective than this DPA and remain responsible for their
            performance. We will notify you of new sub-processors at least 30
            days before they begin processing. You may object on reasonable
            grounds related to data-protection. If we cannot resolve your
            objection, you may terminate the affected service without penalty.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            5. International transfers
          </h2>
          <p>
            Where data is transferred across borders, we rely on lawful transfer
            mechanisms, including the EU Standard Contractual Clauses, Module 2
            (controller-to-processor) or Module 3 (processor-to-processor) as
            applicable, as implemented by Commission Implementing Decision
            2021/914. We will conduct and provide a Transfer Impact Assessment
            for transfers to India upon reasonable request.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">6. Audits</h2>
          <p>
            We will make available information reasonably necessary to
            demonstrate compliance and allow audits (including via third-party
            reports) subject to confidentiality and reasonable notice.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">7. Liability</h2>
          <p>
            Each party's liability under this DPA is subject to the limitations
            in the Terms of Service.
          </p>
        </div>

        <div className="border-t border-border pt-6 mt-8 flex flex-col md:flex-row md:justify-between gap-6 text-sm">
          <div className="flex flex-col justify-between">
            <p className="font-bold text-main">Controller Signature:</p>
            <p className="text-muted mt-2 border-b border-border pb-1 w-md italic leading-snug text-sm md:text-base">
              This DPA is accepted electronically when you sign up for the
              Service and forms part of the Terms of Service. A countersigned
              copy is available on request.
            </p>
          </div>
          <div className="flex flex-col justify-between">
            <p className="font-bold text-main">Processor:</p>
            <p className="text-main mt-2 border-b border-border pb-1 w-48 font-serif font-bold text-xl md:text-2xl italic">
              Alap Putatunda, from Zero Headache
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
