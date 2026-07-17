import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Security & Data Protection — Zero Headache",
  description:
    "Overview of the technical and organizational security measures Zero Headache uses to protect personal data.",
};

export default function SecurityPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Security & Data Protection
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          This page describes the technical and organizational measures Zero
          Headache uses to protect personal data processed through the Service.
          It forms part of our Data Processing Agreement and our HIPAA-aligned
          configuration.
        </p>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main">1. Encryption</h2>
          <p>
            Personal data is encrypted in transit using TLS 1.2 or higher and at
            rest using AES-256. Call audio and transcripts are encrypted in
            storage and during transmission to and from sub-processors.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">2. Access control</h2>
          <p>
            Access to systems that process personal data is restricted to
            personnel who require it to operate the Service. Access is granted
            on a least-privilege basis, reviewed periodically, and revoked on
            role change or departure. All access to production systems is logged
            and auditable.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">3. Hosting & region</h2>
          <p>
            The Service is hosted on cloud infrastructure with region-pinned
            storage for clients who require data residency. EU clients can have
            data processed and stored in the European Union. US healthcare
            clients can have PHI processed and stored in the United States. See
            the Sub-processor List for the hosting providers and their regions.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">4. Sub-processors</h2>
          <p>
            Each sub-processor is bound by data-protection terms no less
            protective than our DPA. We do not engage a sub-processor that
            touches personal data without a signed agreement covering security,
            confidentiality, and breach notification. See the Sub-processor List
            for the current set and the DPA for the change-notification process.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">5. Incident response</h2>
          <p>
            We maintain an incident-response process for security incidents
            involving personal data. On becoming aware of a confirmed breach, we
            notify affected clients without undue delay and in any event within
            72 hours, consistent with GDPR Article 33. Where required, we notify
            the relevant supervisory authority or the Indian Data Protection
            Board, and we support clients in notifying affected individuals.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            6. Retention & deletion
          </h2>
          <p>
            Call recordings and transcripts are retained for the period
            instructed by the client, or until the end of the service
            relationship. The default retention period for call recordings and
            transcripts is 6 months unless you instruct us otherwise, and the
            zero-data-retention option, available as a paid add-on, for
            healthcare clients purges them after CRM sync. On termination,
            client data is returned or deleted at the client's direction. Data
            and traffic logs are retained for at least one year, as required by
            India's DPDP Rules 2025.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            7. No use of personal data for model training
          </h2>
          <p>
            We do not use client or end-customer personal data, call audio, or
            transcripts to train, improve, or fine-tune any AI model, ours or
            our sub-processors', without the client's explicit written
            authorization.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            8. Certifications & roadmap
          </h2>
          <p>
            We are working toward SOC 2 Type II. Until that is achieved, we make
            our security documentation available to clients under NDA on
            reasonable request. Composio, one of our integration providers,
            holds SOC 2 and ISO 27001:2022.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">9. Contact</h2>
          <p>
            Security questions and incident reports can be sent to{" "}
            <Link href="mailto:legal@zeroheadache.co">
              <code className="text-brand font-semibold">
                legal@zeroheadache.co
              </code>
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
