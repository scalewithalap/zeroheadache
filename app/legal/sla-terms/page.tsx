import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Guarantee & SLA Terms — Zero Headache",
  description:
    "Official Service Level Agreement (SLA) and response time guarantees for Zero Headache.",
};

export default function SlaPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        SLA Terms / Guarantee
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0 — Part of the Terms of
          Service.
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <div className="p-4 bg-brand/5 border border-brand/20 rounded-2xl">
          <h3 className="font-bold text-brand mb-1 text-xl">The Promise:</h3>
          <p className="text-sm">
            Every call is answered in under 10 seconds while a contracted call
            line is available. Every lead that meets your approved qualification
            rules is booked on your calendar or routed to your team. If we can't
            match the agreed booked appointments in your first 30 days after
            going live, your next month is free.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main">1. Call concurrency</h2>
          <p>
            Your plan includes a fixed number of simultaneous call lines
            (Launch: 10 lines, Scale: 20 lines, Growth: 30 lines; extra lines
            available at $15 per line per month). Concurrency is fixed per your
            contract and <strong>does not auto-burst</strong>. The
            under-10-second call commitment does <strong>not</strong> apply to
            calls that arrive while all of your contracted lines are
            simultaneously in use — those callers are queued or captured by
            voicemail/callback.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            2. First 30-day performance guarantee
          </h2>
          <p>
            Your first deployment comes with a 30-day performance guarantee.
            During onboarding we agree a target number of booked appointments in
            writing, based on your historical inbound lead volume and a
            conservative booking rate. The target is recorded in your deployment
            agreement. If we can't match the agreed booked appointments in the
            first 30 days after going live, then next month is free. This is a
            one-time commitment on your first deployment only. A booked
            appointment is one confirmed on your connected calendar by a
            qualified lead; no-shows and cancellations count as booked. The
            first 5 days after a new channel goes live are excluded from the
            count.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">3. Exclusions</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>
              Channels or lead sources you have disconnected, disabled, or where
              API keys/credentials have lapsed.
            </li>
            <li>
              Downtime, outages, or rate-limits of <strong>your</strong> own
              systems (CRM, calendar, phone number, website) or upstream
              carriers/vendors.
            </li>
            <li>
              Modifications you make to AI qualification rules, scripting logic,
              or routing protocols.
            </li>
            <li>
              Inbound messages classified as spam, abuse, or outside your
              defined business scope.
            </li>
            <li>
              Inbound calls arriving when your contracted concurrent call lines
              are fully saturated.
            </li>
            <li>
              Onboarding ramp: The first <strong>7 days</strong> after a new
              channel goes live.
            </li>
            <li>
              Suspension periods due to billing defaults or AUP violations, or
              standard force-majeure events.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">4. Claiming</h2>
          <p>
            If you believe your account qualifies for the 30-day performance
            guarantee, please notify{" "}
            <Link href="mailto:contact@zeroheadache.co">
              <code className="text-brand font-semibold">
                contact@zeroheadache.co
              </code>
            </Link>{" "}
            within <strong>15 days</strong> of the end of your first 30-day
            window.
          </p>
        </div>
      </div>
    </div>
  );
}
