import React from "react";
import Link from "next/link";

export const metadata = {
  title: "California Privacy Notice — Zero Headache",
  description:
    "Privacy rights and disclosures for California residents under the CCPA and CPRA.",
};

export default function CcpaPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        California Privacy Notice
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          This notice is for California residents and supplements our Privacy
          Policy. It describes the categories of personal information we
          collect, how we use and share them, and the rights you have under the
          California Consumer Privacy Act (CCPA) as amended by the California
          Privacy Rights Act (CPRA).
        </p>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main">
            1. Categories of personal information we collect
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>
              Identifiers: name, email address, phone number, business name.
            </li>
            <li>
              Commercial information: records of services provided, appointment
              details, lead source.
            </li>
            <li>
              Communications content: call audio and transcripts, text and chat
              messages, email content.
            </li>
            <li>
              Internet activity: IP address, device and browser data, usage
              information collected via cookies (see our Cookie Policy).
            </li>
            <li>
              Payment data: billing details processed by our payment provider.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            2. Sources and purpose
          </h2>
          <p>
            We collect personal information directly from you (if you are a
            client), from your end customers (the people who contact you through
            the Service), and automatically through your use of the website. We
            use it to operate the Service, process leads, process payments,
            comply with legal obligations, and improve the Service. We do not
            collect sensitive personal information in the CPRA sense unless you
            choose to provide it, and we do not collect or process the personal
            information of consumers under 16 with actual knowledge of their
            age.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">3. We do not sell</h2>
          <p>
            We do not sell personal information, as defined by the CCPA, and we
            have not sold personal information in the past 12 months. We do not
            share personal information for cross-context behavioral advertising.
            Because we do not sell or share, there is no "Do Not Sell or Share
            My Personal Information" link to operate. If that ever changes, we
            will add the required opt-out mechanism here.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">4. Your rights</h2>
          <p>As a California resident, you have the right to:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>
              Know: request the categories and specific pieces of personal
              information we collect about you.
            </li>
            <li>
              Delete: request deletion of personal information we collected from
              you.
            </li>
            <li>
              Correct: request correction of inaccurate personal information.
            </li>
            <li>
              Opt out of sale or share: not applicable, because we do not sell
              or share.
            </li>
            <li>
              Limit use of sensitive personal information: we do not use
              sensitive personal information for the purposes the CPRA
              restricts.
            </li>
            <li>
              Non-discrimination: we will not discriminate against you for
              exercising your rights.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            5. How to exercise your rights
          </h2>
          <p>
            Email us at{" "}
            <Link href="mailto:legal@zeroheadache.co">
              <code className="text-brand font-semibold">
                legal@zeroheadache.co
              </code>
            </Link>{" "}
            with your request. We verify your identity before responding. We
            respond to verified requests within 45 days. If we need more time,
            we will tell you within the first 45 days and explain why, up to an
            additional 45 days.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            6. Automated decisionmaking technology
          </h2>
          <p>
            The Service uses automated processing to qualify leads and book
            appointments on behalf of our clients. If you are a California
            resident and want information about how ADMT is used in connection
            with your data, contact us at{" "}
            <Link href="mailto:legal@zeroheadache.co">
              <code className="text-brand font-semibold">
                legal@zeroheadache.co
              </code>
            </Link>
            .
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">7. Authorized agents</h2>
          <p>
            You may authorize an agent to submit a request on your behalf. We
            may require the agent to provide proof of authorization and may
            verify the request directly with you.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">8. Contact</h2>
          <p>
            California privacy requests and questions can be sent to{" "}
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
