import React from "react";
import Link from "next/link";

export const metadata = {
  title: "WhatsApp Messaging Compliance — Zero Headache",
  description:
    "How Zero Headache handles WhatsApp Business messaging in line with Meta's policies and applicable law.",
};

export default function WhatsappPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        WhatsApp Messaging Compliance
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          Zero Headache handles WhatsApp Business messages on behalf of clients.
          WhatsApp messaging follows Meta's WhatsApp Business policies, the
          WhatsApp Business Solution Terms, and applicable law. This page sets
          out the rules that apply to clients using WhatsApp through the
          Service.
        </p>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main">1. Opt-in required</h2>
          <p>
            A business may only message a person on WhatsApp if that person has
            opted in to receive messages from the business. The opt-in must be
            obtained through a clear action by the person, and the business must
            keep a record of it. The AI agent does not initiate WhatsApp contact
            with a person who has not opted in.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            2. The 24-hour customer service window
          </h2>
          <p>
            A business has 24 hours from the last message a person sent to reply
            with a non-templated message. After the 24-hour window closes,
            business-initiated messages must use a pre-approved message
            template. The Service tracks the window and routes outbound
            messaging accordingly.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            3. Approved templates
          </h2>
          <p>
            Business-initiated messages outside the 24-hour window use WhatsApp
            message templates that have been submitted to and approved by Meta.
            We track template approval status and resubmit automatically if a
            template is rejected. The Service does not send unapproved template
            messages.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            4. Categories of messages
          </h2>
          <p>
            WhatsApp message templates are categorized (utility, authentication,
            marketing). The category affects delivery and cost. The Service uses
            the correct category for each message based on the client's
            configuration and Meta's rules.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">5. Opt-out</h2>
          <p>
            A person can opt out of WhatsApp messages from a business at any
            time. The Service honors opt-out requests across channels, including
            WhatsApp, and suppresses the contact from further outbound
            messaging.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            6. Client responsibility
          </h2>
          <p>
            Clients are responsible for obtaining the required opt-in before the
            Service initiates WhatsApp contact, for ensuring their message
            content complies with Meta's commerce and business policies, and for
            any industry-specific rules that apply to their vertical (for
            example, healthcare messaging may be subject to HIPAA). WhatsApp is
            not a HIPAA-default channel. If you handle protected health
            information over WhatsApp, you must have a signed BAA with us and a
            HIPAA-aligned configuration enabled, and you should confirm that
            your use of WhatsApp Business is permitted under your HIPAA
            compliance program. See our{" "}
            <Link href="/legal/hipaa" className="text-brand">
              HIPAA & PHI Position
            </Link>{" "}
            if you handle protected health information over WhatsApp.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">7. Contact</h2>
          <p>
            Questions about WhatsApp compliance can be sent to{" "}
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
