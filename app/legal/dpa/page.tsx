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
      <p className="text-sm text-muted font-semibold mb-5">
        Effective date: July 15, 2026 · Forms part of the Terms of Service.
      </p>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          This Data Processing Agreement (&quot;<strong>DPA</strong>&quot;)
          governs our processing of <strong>end-customer personal data</strong>{" "}
          that we process <strong>on your behalf</strong> when providing the
          Service. In this DPA, you are the &quot;<strong>Controller</strong>
          &quot; and Zero Headache is the &quot;<strong>Processor</strong>
          .&quot;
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
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>(a) process only on your instructions;</li>
            <li>(b) ensure personnel are bound by confidentiality;</li>
            <li>
              (c) implement appropriate technical and organizational security
              measures (see Security & Data Protection);
            </li>
            <li>
              (d) assist you with data-subject requests and with security,
              breach, and impact-assessment obligations;
            </li>
            <li>
              (e) notify you without undue delay after becoming aware of a
              personal-data breach; and
            </li>
            <li>
              (f) on termination, delete or return the data at your choice, save
              where retention is legally required.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">4. Sub-processors</h2>
          <p>
            You authorize us to engage the sub-processors listed in our
            Sub-processor List. We bind each to data-protection obligations no
            less protective than this DPA and remain responsible for their
            performance. We will give notice of new sub-processors and a chance
            to object on reasonable grounds.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            5. International transfers
          </h2>
          <p>
            Where data is transferred across borders, we rely on lawful transfer
            mechanisms (e.g., Standard Contractual Clauses).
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
          <div>
            <p className="font-bold text-main">Controller Signature:</p>
            <p className="text-muted mt-4 border-b border-border pb-1 w-48 font-serif italic">
              Subject to digital sign-up
            </p>
          </div>
          <div>
            <p className="font-bold text-main">Processor:</p>
            <p className="text-main mt-4 border-b border-border pb-1 w-48 font-serif">
              Zero Headache
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
