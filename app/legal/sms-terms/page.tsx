import React from "react";

export const metadata = {
  title: "SMS / Messaging Terms — Scale with Alap",
  description:
    "Terms and options for SMS messaging campaigns and opt-out requests.",
};

export default function SmsTermsPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif text-main mb-2">
        SMS / Messaging Terms &amp; Opt-Out
      </h1>
      <p className="text-sm text-muted font-semibold mb-8">
        Effective date: June 25, 2026
      </p>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          These terms apply to all SMS/text messages and messaging interactions
          conducted by Scale with Alap on behalf of a business you have
          contacted or engaged.
        </p>

        <ul className="list-disc pl-5 space-y-3.5 text-sm">
          <li>
            <strong>Consent:</strong> Messages are sent on behalf of the
            business you interacted with, based on your explicit request, form
            submission, or existing business relationship.
          </li>
          <li>
            <strong>Frequency &amp; cost:</strong> Message frequency varies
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

        <div className="p-5 bg-surface-2/40 border border-border rounded-2xl">
          <h4 className="font-bold text-main mb-2">
            Internal Note (For Businesses):
          </h4>
          <p className="text-sm">
            SMS messaging campaigns require A2P 10DLC brand and campaign
            registration. Save this page's URL and our Privacy Policy URL for
            your carrier compliance submissions.
          </p>
        </div>
      </div>
    </div>
  );
}
