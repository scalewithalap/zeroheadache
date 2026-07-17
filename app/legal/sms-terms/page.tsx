import React from "react";

export const metadata = {
  title: "SMS / Messaging Terms — Zero Headache",
  description:
    "Terms and options for SMS messaging campaigns and opt-out requests.",
};

export default function SmsTermsPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        SMS / Messaging Terms & Opt-Out
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-4 leading-relaxed font-medium text-muted text-base">
        <p>
          These terms apply to all SMS/text messages and messaging interactions
          conducted by Zero Headache on behalf of a business you have contacted
          or engaged.
        </p>

        <ul className="list-disc pl-5 space-y-3.5 text-md">
          <li>
            <strong>Consent:</strong> Messages are sent on behalf of the
            business you interacted with, based on your explicit request, form
            submission, or existing business relationship.
          </li>
          <li>
            <strong>Frequency & cost:</strong> Message frequency varies
            depending on the status of your booking or inquiry.{" "}
            <strong>Message and data rates may apply</strong> in accordance with
            your mobile carrier plan.
          </li>
          <li>
            <strong>Opt-out:</strong> You may reply <strong>STOP</strong> at any
            time to opt out of further text messages from that specific
            business. Reply <strong>HELP</strong> for assistance.
          </li>
          <li>
            <strong>No guarantee of delivery:</strong> Carrier networks are
            third-party systems. Delivery is subject to carrier transmission and
            may be delayed or fail.
          </li>
          <li>
            <strong>Privacy:</strong> All messages are processed in compliance
            with our standard Privacy Policy.
          </li>
        </ul>

        <div className="space-y-3 border-t border-border pt-5 mt-6">
          <h2 className="text-2xl font-bold text-main">
            Client Compliance Requirements
          </h2>
          <p>
            If you are a Client using Zero Headache to message your customers,
            you must comply with the following:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-sm md:text-base leading-snug mt-3">
            <li>
              <strong>A2P 10DLC Registration:</strong> US-bound SMS requires
              valid A2P 10DLC brand and campaign registration through our
              telephony sub-processors. You must maintain an active, accurate
              registration that reflects your actual messaging use case.
              Messages from unregistered or non-compliant campaigns may be
              filtered or blocked by US carriers.
            </li>
            <li>
              <strong>WhatsApp Compliance:</strong> If integrating WhatsApp, you
              must abide by the WhatsApp Business Messaging Policy. You may only
              message users who have explicitly opted in via an approved channel
              or who initiate a conversation.
            </li>
            <li>
              <strong>Consent verification:</strong> You are responsible for
              proving that you hold legally valid consent (e.g., TCPA prior
              express written consent for marketing) before enabling the AI
              agent to initiate outbound messages.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
