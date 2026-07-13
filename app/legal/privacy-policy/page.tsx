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
      <p className="text-sm text-muted font-semibold mb-5">
        Effective date: July 15, 2026
      </p>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          Zero Headache (&quot;<strong>Zero Headache</strong>,&quot; &quot;
          <strong>we</strong>,&quot; &quot;<strong>us</strong>&quot;) operates
          the website <code>zeroheadache.co</code> and provides an AI-native,
          managed lead-capture, qualification, and booking service (the &quot;
          <strong>Service</strong>&quot;). This Privacy Policy explains how we
          handle personal information.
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
              WhatsApp, Messenger DMs, Instagram DMs, email, third-party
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
            We keep personal information only as long as needed for the purposes
            above or as instructed by our clients, then delete or anonymize it.
            Clients control retention of their end-customer data.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">6. Security</h2>
          <p>
            We use encryption in transit and at rest, access controls, and
            region-appropriate hosting. See Security & Data Protection. No
            method is 100% secure.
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
            Depending on your location (GDPR/UK GDPR, CCPA/CPRA, others), you
            may have rights to access, correct, delete, port, or restrict your
            data, and to opt out of certain processing. Exercise them at{" "}
            <code>legal@zeroheadache.co</code>. You may also complain to your
            local authority. We honor browser opt-out signals where required.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">9. Children</h2>
          <p>
            The Service is for businesses and is not directed to children under
            16. We do not knowingly collect their data.
          </p>
        </div>

        <div className="space-y-4 border-t border-border pt-6">
          <h2 className="text-2xl font-bold text-main">
            10. Changes & contact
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
