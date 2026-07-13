import React from "react";

export const metadata = {
  title: "Guarantee & SLA Terms — Zero Headache",
  description:
    "Official Service Level Agreement (SLA) and response time guarantees for Zero Headache.",
};

export default function SlaPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif text-main mb-2">
        Guarantee / SLA Terms
      </h1>
      <p className="text-sm text-muted font-semibold mb-8">
        Effective date: July 15, 2026 · Part of the Terms of Service.
      </p>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <div className="p-5 bg-success-dark/5 border border-success-dark/20 rounded-2xl">
          <h3 className="font-bold text-success-dark mb-2">The Promise:</h3>
          <p className="text-sm">
            Across your <strong>connected channels</strong>, and while a
            contracted call line is available, Zero Headache will (a){" "}
            <strong>
              acknowledge/answer at least 99% of inbound leads within 60
              seconds, 24/7
            </strong>
            , and (b){" "}
            <strong>
              book or route to a human every lead that meets your approved
              qualification rules
            </strong>
            , measured per calendar month.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-serif text-main">1. Call concurrency</h2>
          <p>
            Your plan includes a fixed number of simultaneous call lines
            (Launch: 5 lines, Scale: 10 lines, Growth: 20 lines; extra lines
            available at $15/line/month). Concurrency is fixed per your contract
            and <strong>does not auto-burst</strong>. The SLA does{" "}
            <strong>not</strong> apply to calls that arrive while all of your
            contracted lines are simultaneously in use — those callers are
            queued or captured by voicemail/callback.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-serif text-main">
            2. Remedy for SLA miss
          </h2>
          <p>
            If we miss the 99% response threshold in any calendar month, your{" "}
            <strong>next month's subscription fee is credited</strong> to your
            account. This account credit is your{" "}
            <strong>sole and exclusive remedy</strong> for an SLA miss.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-serif text-main">
            3. How SLA is measured
          </h2>
          <p>
            Response metrics are compiled directly from platform logs.
            &quot;Response time&quot; is defined as the elapsed duration between
            the inbound message/call arriving on a connected channel and our
            system sending the first automated acknowledgement/response. Monthly
            logs are available on request.
          </p>
        </div>

        <div className="space-y-4 border-t border-border pt-6">
          <h2 className="text-2xl font-serif text-main">
            4. Exclusions (An SLA miss does not include):
          </h2>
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

        <div className="space-y-4 pt-4">
          <h2 className="text-2xl font-serif text-main">5. Claiming credits</h2>
          <p>
            SLA credits are automatically calculated and applied upon confirming
            an SLA breach. If you believe your account qualifies for a credit,
            please notify <code>contact@zeroheadache.co</code> within{" "}
            <strong>15 days</strong> of the month-end.
          </p>
        </div>
      </div>
    </div>
  );
}
