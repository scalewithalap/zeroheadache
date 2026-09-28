import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Privacy Policy — Zero Headache",
  description:
    "How Zero Headache collects, uses, and protects personal data for businesses in the US, Australia, UK, Canada, and Europe.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Privacy Policy
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: September 20, 2026
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          Zero Headache ("<strong>Zero Headache</strong>," "<strong>we</strong>
          ," "<strong>us</strong>") operates <code>zeroheadache.co</code> and
          provides an AI front desk, inbound lead qualification, and appointment
          booking service (the "<strong>Service</strong>"). We serve businesses
          located in the United States, Canada, the United Kingdom, Australia,
          Ireland, and South Africa. This
          Privacy Policy explains how we collect, use, disclose, and safeguard
          personal information.
        </p>

        <div className="p-5 bg-brand/5 border border-brand/20 rounded-2xl">
          <h3 className="font-bold text-brand mb-1 text-xl underline decoration-1 underline-offset-2">
            Two roles: controller and processor
          </h3>
          <p className="text-sm">
            We handle personal information in two distinct legal capacities:
          </p>
          <ol className="list-decimal pl-5 mt-2 space-y-1.5 text-sm">
            <li>
              <strong>As a controller:</strong> For information about our{" "}
              <em>clients</em> and <em>website visitors</em> (the businesses and
              individuals who purchase subscriptions, create accounts, or
              contact us directly).
            </li>
            <li>
              <strong>As a processor (service provider):</strong> For
              information about our clients' <em>end customers</em> (callers and
              leads who contact our clients via phone, SMS, web chat, WhatsApp,
              or social channels). For this data, our client is the data
              controller and we act solely on their documented instructions
              under our{" "}
              <Link
                href="/legal/dpa"
                className="text-brand hover:underline font-semibold"
              >
                Data Processing Agreement
              </Link>
              . If you contacted a business using Zero Headache and wish to
              access, correct, or delete your data, please contact that business
              directly. We assist clients in fulfilling verified consumer
              requests.
            </li>
          </ol>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            1. Information we collect
          </h2>
          <p>
            We collect personal information in three ways: information you
            provide directly, communications processed on behalf of clients, and
            information gathered automatically.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base">
            <li>
              <strong>Client account and billing data:</strong> Name, business
              name, email address, phone number, physical address, CRM
              credentials, calendar links, and billing details processed by our
              merchant of record (see Section 4).
            </li>
            <li>
              <strong>End-customer communications (on client behalf):</strong>{" "}
              Caller name, phone number, email, address, booking preferences,
              call audio, voicemail recordings, automated speech transcripts,
              and text messages exchanged over SMS, WhatsApp, web chat, or
              social media channels.
            </li>
            <li>
              <strong>Technical and usage data:</strong> IP address, device
              type, browser type, operating system, approximate geographic
              location, referring URLs, and interaction logs collected through
              essential session cookies (see our{" "}
              <Link
                href="/legal/cookie-policy"
                className="text-brand hover:underline font-semibold"
              >
                Cookie Policy
              </Link>
              ).
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            2. How we use information
          </h2>
          <p>
            We process personal information only for legitimate business
            purposes:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base">
            <li>
              Operating, maintaining, and delivering our AI front desk and
              appointment booking infrastructure.
            </li>
            <li>
              Qualifying inbound inquiries and synchronizing appointment details
              directly with client calendars and CRM platforms.
            </li>
            <li>
              Processing payments, invoicing, and tax collection via our payment
              partners.
            </li>
            <li>
              Preventing fraudulent use, security incidents, and unauthorized
              system access.
            </li>
            <li>
              Complying with statutory, regulatory, and tax obligations across
              our operating jurisdictions.
            </li>
          </ul>
          <p className="mt-2 text-sm">
            <strong>No model training on customer data:</strong> We do not use
            client communications, call audio, transcripts, or end-customer
            records to train, retrain, or improve generalized public AI models,
            ours or any third party's, without explicit written consent.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            3. Calls, messaging, and consent disclosures
          </h2>
          <p>
            The Service places, receives, and processes live phone calls, SMS,
            and messaging conversations. Where applicable by law, callers are
            informed at the start of the interaction that the conversation is
            handled by an automated AI front desk and may be recorded and
            transcribed.
          </p>
          <p className="text-sm">
            Detailed rules governing recording consent, call concurrency,
            all-party consent states, TCPA compliance, and carrier messaging
            standards are set out in{" "}
            <Link
              href="/legal/terms-of-service"
              className="text-brand hover:underline font-semibold"
            >
              Section 9 and Section 10 of our Terms of Service
            </Link>{" "}
            and our{" "}
            <Link
              href="/legal/ai-disclosure"
              className="text-brand hover:underline font-semibold"
            >
              AI Disclosure Statement
            </Link>
            .
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            4. Information sharing and sub-processors
          </h2>
          <p>
            We share personal data only with vetted third-party vendors who
            perform services on our behalf, including telephony carriers, speech
            synthesis providers, cloud hosting, calendar integrations, and
            payment processors.
          </p>
          <p className="text-sm">
            Every vendor is contractually bound to confidentiality and data
            protection obligations under our Data Processing Agreement. The
            complete list of approved sub-processors is maintained in{" "}
            <Link
              href="/legal/dpa#subprocessors"
              className="text-brand hover:underline font-semibold"
            >
              Annex 1 of our Data Processing Agreement
            </Link>
            .
          </p>
          <p className="text-sm font-semibold">
            We do not sell personal information, and we do not share personal
            information for cross-context behavioral advertising.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            5. Data retention
          </h2>
          <p>
            We retain personal information only as long as necessary to fulfill
            the purposes outlined in this policy or as instructed by the client:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-base">
            <li>
              <strong>Call audio and transcripts:</strong> Retained for a
              default period of 6 months, unless the client specifies a shorter
              or longer period, or selects our zero-data-retention configuration
              which purges call content immediately after CRM synchronization.
            </li>
            <li>
              <strong>Client account data:</strong> Retained for the active
              duration of the subscription plus 90 days following account
              closure.
            </li>
            <li>
              <strong>Financial and billing records:</strong> Retained for 7
              years to satisfy standard statutory tax and accounting
              regulations.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            6. Security measures and breach response
          </h2>
          <p>
            We employ industry-standard administrative, physical, and technical
            safeguards to protect personal data against unauthorized access,
            loss, or alteration. All data is encrypted in transit using TLS 1.2
            or higher and at rest using AES-256. Details on our technical and
            organizational measures are available in{" "}
            <Link
              href="/legal/dpa#security"
              className="text-brand hover:underline font-semibold"
            >
              Annex 2 of our DPA
            </Link>
            .
          </p>
          <p className="text-sm">
            In the event of a confirmed personal data breach affecting client
            records, we notify affected clients without undue delay and within
            72 hours of becoming aware, in alignment with GDPR Article 33.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            7. International data transfers
          </h2>
          <p>
            Our infrastructure is hosted in secure data centers located in the
            United States. For clients located in the United Kingdom, Canada,
            Australia, Ireland, or South Africa, transfers of personal data
            outside their jurisdiction are governed by approved transfer
            mechanisms, including the UK International Data Transfer Addendum
            and applicable adequacy arrangements.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            8. California privacy rights (CCPA / CPRA)
          </h2>
          <p>
            This section applies solely to California residents under the
            California Consumer Privacy Act, as amended by the California
            Privacy Rights Act.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-base">
            <li>
              <strong>Categories collected:</strong> Identifiers (name, email,
              phone number, IP address), commercial transaction records,
              communications audio and transcripts, and internet activity
              records.
            </li>
            <li>
              <strong>No sale or sharing:</strong> Zero Headache does not sell
              personal information and does not share personal information for
              cross-context behavioral advertising. We have not sold or shared
              personal information in the preceding 12 months.
            </li>
            <li>
              <strong>Right to know and access:</strong> You have the right to
              request disclosure of the categories and specific pieces of
              personal information we have collected about you.
            </li>
            <li>
              <strong>Right to delete:</strong> You have the right to request
              the deletion of personal information we have collected from you,
              subject to legal exceptions.
            </li>
            <li>
              <strong>Right to correct:</strong> You have the right to request
              the correction of inaccurate personal information.
            </li>
            <li>
              <strong>Right to non-discrimination:</strong> We will not
              discriminate against you in price, service level, or quality for
              exercising your statutory privacy rights.
            </li>
          </ul>
          <p className="text-sm mt-2">
            To submit a California privacy request, contact us at{" "}
            <code>legal@zeroheadache.co</code>. We respond to verifiable
            consumer requests within 45 days.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            9. United Kingdom and Ireland privacy rights (UK GDPR)
          </h2>
          <p>
            If you reside in the United Kingdom or Ireland, you hold specific
            data protection rights under the UK Data Protection Act 2018 and
            the Data Protection Act 2018 (Ireland):
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-base">
            <li>
              <strong>Right of access:</strong> Obtain confirmation whether your
              data is being processed and receive a copy of your personal data.
            </li>
            <li>
              <strong>Right to rectification:</strong> Request correction of
              inaccurate or incomplete records.
            </li>
            <li>
              <strong>Right to erasure ("right to be forgotten"):</strong>{" "}
              Request erasure of your personal data where retention is no longer
              legally justified.
            </li>
            <li>
              <strong>Right to restriction:</strong> Request restriction of
              processing under certain statutory conditions.
            </li>
            <li>
              <strong>Right to data portability:</strong> Receive your data in a
              structured, commonly used, and machine-readable format.
            </li>
            <li>
              <strong>Right to object:</strong> Object to processing based on
              legitimate interests or for direct marketing.
            </li>
            <li>
              <strong>Right to lodge a complaint:</strong> Lodge a complaint
              with the UK Information Commissioner&apos;s Office (ICO) or the Irish
              Data Protection Commission (DPC).
            </li>
          </ul>
          <p className="text-sm mt-2">
            UK and Irish residents may submit inquiries or exercise rights by
            emailing <code>legal@zeroheadache.co</code>.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            10. Canada, Australia, and South Africa privacy notices
          </h2>
          <p className="text-sm md:text-base">
            <strong>Canada:</strong> We process personal data in compliance with
            the Personal Information Protection and Electronic Documents Act
            (PIPEDA) and applicable provincial legislation. You have the right
            to access and challenge the accuracy of your personal data held by
            us.
          </p>
          <p className="text-sm md:text-base mt-2">
            <strong>Australia:</strong> We manage personal information in
            accordance with the Australian Privacy Principles (APPs) established
            under the Privacy Act 1988 (Cth). Australian individuals may request
            access to their personal information or lodge a complaint by
            contacting our privacy contact.
          </p>
          <p className="text-sm md:text-base mt-2">
            <strong>South Africa:</strong> We process personal information in
            accordance with the Protection of Personal Information Act 4 of 2013
            (POPIA). South African data subjects have the right to request
            access to, correction of, or deletion of their personal information.
            Complaints may be lodged with the Information Regulator of South
            Africa. Contact <code>legal@zeroheadache.co</code> to exercise your
            rights.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            11. Children's privacy
          </h2>
          <p>
            The Service is strictly intended for commercial business use and is
            not directed toward children. We do not knowingly collect personal
            data from individuals under 16 years of age (or under 13 in the
            United States under COPPA). If we learn that we have inadvertently
            received personal information from a minor, we will promptly delete
            such records.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            12. Policy updates and contact
          </h2>
          <p>
            We may revise this Privacy Policy periodically to reflect
            operational, legal, or regulatory updates. When changes are made,
            the revised date at the top of this page will be updated.
          </p>
          <p>
            For privacy inquiries, rights requests, or data protection
            questions, contact us at:
          </p>
          <p>
            <Link href="mailto:legal@zeroheadache.co">
              <code className="text-brand font-semibold">
                legal@zeroheadache.co
              </code>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
