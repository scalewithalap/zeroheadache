import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Privacy Policy — Zero Headache",
  description:
    "Learn how Zero Headache collects, uses, and safeguards personal data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Privacy Policy
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          Zero Headache is an AI Start-up operated by Alap Putatunda, from
          India. Zero Headache ("<strong>Zero Headache</strong>," "
          <strong>we</strong>
          ," "<strong>us</strong>") operates the website{" "}
          <code>zeroheadache.co</code> and provides an AI-native, managed
          lead-capture, qualification, and booking service (the "
          <strong>Service</strong>"). This Privacy Policy explains how we handle
          personal information.
        </p>

        <div className="p-4 bg-brand/5 border border-brand/20 rounded-2xl">
          <h3 className="font-bold text-brand mb-1 text-xl">
            Two roles — please read.
          </h3>
          <p className="text-sm">
            We handle personal information in two distinct capacities:
          </p>
          <ol className="list-decimal pl-5 mt-2 space-y-1.5 text-sm">
            <li>
              <strong>As a controller</strong> — for information about our{" "}
              <em>clients</em> and <em>website visitors</em> (the businesses and
              people who buy from or contact us).
            </li>
            <li>
              <strong>As a processor (service provider)</strong> — for
              information about our clients' <em>end customers</em> (the leads
              who call, text, or message our clients). For that data, our client
              is the controller and we act on their documented instructions
              under our Data Processing Agreement. If you are an end customer
              and want your data accessed or deleted, contact the business you
              were trying to reach; we will assist them.
            </li>
          </ol>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main">
            1. Information we collect
          </h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>You provide:</strong> name, business name, email, phone,
              billing details, and anything you submit via forms, checkout, or
              calls with us.
            </li>
            <li>
              <strong>End-customer data we process for clients:</strong>{" "}
              caller/messager name and contact details, message and call
              content, call audio and transcripts, appointment details, and lead
              source — collected across connected channels (phone, SMS, web,
              WhatsApp, Messenger DMs, Instagram DMs, and other third-party
              platforms).
            </li>
            <li>
              <strong>Automatically:</strong> device/browser data, IP, and usage
              analytics via cookies (see Cookie Policy).
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            2. How we use information
          </h2>
          <p>
            We use information to operate the Service, process leads on our
            clients' instructions, process payments, and meet legal obligations.
            We <strong>do not sell</strong> personal information.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm mt-3">
            <li>
              <strong>Legal basis (GDPR):</strong> We process client data on the
              basis of contract (Art 6(1)(b)) and legitimate interests (Art
              6(1)(f)); we process end-customer data on the basis of the
              client's instructions and, where applicable, the end-customer's
              consent.
            </li>
            <li>
              <strong>Automated decision-making:</strong> The Service uses
              automated processing to qualify leads and book appointments. This
              does not produce legal or similarly significant effects on you.
              You may contact the business you reached for human review.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            3. Calls and messages
          </h2>
          <p>
            The Service places and receives calls and messages and may{" "}
            <strong>record and transcribe</strong> them. Where required by law,
            callers are notified at the start of the interaction. See the Call
            Recording & Consent Policy and AI Disclosure Statement.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">4. Sharing</h2>
          <p>
            We share information with our sub-processors (telephony, speech, AI,
            scheduling, hosting, payments, integrations), with our clients (for
            their own leads), and where required by law or to protect rights.
            Each sub-processor is bound by data-protection terms.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">5. Retention</h2>
          <p>
            We keep personal information only as long as needed. Default
            retention for call recordings and transcripts is 6 months unless the
            client instructs otherwise (see{" "}
            <Link
              href="/legal/security"
              className="text-brand hover:underline font-semibold"
            >
              Security and Data Protection
            </Link>
            ). Lead and appointment records are retained for the term of the
            service plus 3 months. Usage logs are retained for at least one year
            as required by the DPDP Rules. Billing records are retained for 7
            years. Clients control retention of their end-customer data and may
            request deletion at any time.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            6. Security & Breaches
          </h2>
          <p>
            We use encryption in transit and at rest, access controls, and
            region-appropriate hosting. No method is 100% secure. A Data
            Protection Impact Assessment has been conducted and is available to
            clients on reasonable request.
          </p>
          <p>
            In the event of a personal data breach, we notify affected clients
            without undue delay (and in any event within 72 hours of becoming
            aware, consistent with GDPR Article 33), and we notify the relevant
            supervisory authority or Data Protection Board where required. Where
            the breach is likely to result in a high risk to individuals, we
            also notify affected individuals.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            7. International transfers
          </h2>
          <p>
            We may process data in the United States and European Union. Where
            data crosses borders, we rely on appropriate safeguards (e.g.,
            Standard Contractual Clauses).
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">8. Your rights</h2>
          <p>
            Depending on your location, you have specific rights regarding your
            data:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm mt-2">
            <li>
              <strong>GDPR/UK GDPR:</strong> You have the right to access,
              correct, delete, port, or restrict your data, and to opt out of
              certain processing. You may complain to your local authority.
            </li>
            <li>
              <strong>India DPDP Act 2023:</strong> You have the right to
              access, correct, or erase your personal data, and to seek
              grievance redressal. Our Grievance Officer is Alap Putatunda,
              contactable at <code>legal@zeroheadache.co</code>.
            </li>
            <li>
              <strong>California CCPA/CPRA:</strong> You have the right to know
              the categories of personal information collected, sources,
              business purposes, and third-party disclosures (as detailed in
              Sections 1-4). You have the right to limit the use of sensitive
              personal information and opt out of automated decision-making. We
              do not sell or share personal information for cross-context
              behavioral advertising. We respond to verified requests within 45
              days.
            </li>
          </ul>
          <p className="mt-4">
            Exercise your rights at <code>legal@zeroheadache.co</code>. We honor
            browser opt-out signals where required.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">9. Children</h2>
          <p>
            The Service is not directed to children. We do not knowingly collect
            data from children under 16 (or under 13 in the United States under
            COPPA). Because the Service handles inbound messages on social
            platforms where age is not verified, we may inadvertently process
            information from a minor. If you believe we have processed data
            belonging to a child under this age, contact us and we will delete
            it. Clients are responsible for handling any age-related
            requirements in their end-customer relationships.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            10. Government and law enforcement
          </h2>
          <p>
            We disclose personal data to government or law-enforcement agencies
            only where required by valid legal process. We notify affected
            clients unless we are legally prohibited from doing so. We publish a
            transparency report on request.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            11. Changes & contact
          </h2>
          <p>
            We may update this policy; material changes will be posted with a
            new effective date.
          </p>
        </div>

        <div>
          Questions? Contact us at{" "}
          <Link href="mailto:legal@zeroheadache.co">
            <code className="text-brand font-semibold">
              legal@zeroheadache.co
            </code>
          </Link>
        </div>
      </div>
    </div>
  );
}
