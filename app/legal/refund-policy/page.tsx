import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Refund & Billing Policy — Zero Headache",
  description:
    "Official terms and conditions for subscriptions, setup fees, overages, and refund requests.",
};

export default function RefundPolicyPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Refund & Billing Policy
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main">1. Billing structure</h2>
          <p>Zero Headache operates on a structured pricing model:</p>
          <ul className="list-disc pl-5 space-y-2.5 leading-snug text-sm md:text-base">
            <li>
              <strong>Setup fees:</strong> Billed at sign-up. Setup fees cover
              custom AI configuration, onboarding, integrations, and channel
              training.
            </li>
            <li>
              <strong>Monthly subscription:</strong> Billed in advance each
              month.
            </li>
            <li>
              <strong>Overages:</strong> Billed monthly in arrears at our
              standard published rates ($15 per booked appointment, $5 per
              conversation exceeding your plan cap).
            </li>
            <li>
              <strong>Add-ons:</strong> Location expansion ($995 setup),
              additional CRM integration ($495), extra lead source ($195), and
              extra concurrent call lines ($15/line/month) are billed upon
              ordering.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">2. Payments & taxes</h2>
          <p>
            All financial transactions are processed securely through{" "}
            <strong>Dodo Payments</strong>, our authorized merchant of record.
            Dodo Payments collects applicable sales tax and local VAT at
            checkout and is subject to its own checkout terms.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            3. Cancellation policy
          </h2>
          <p>
            You may cancel your monthly subscription. Cancellations require a
            written notice sent at least 7 days prior to your next renewal date
            to{" "}
            <Link
              href="mailto:contact@zeroheadache.co"
              className="text-brand font-semibold"
            >
              contact@zeroheadache.co
            </Link>
            . Your service will remain active until the end of your final
            pre-paid billing cycle. We do not provide prorated refunds.
          </p>
        </div>

        <div className="space-y-4 border-t border-border pt-6">
          <h2 className="text-2xl font-bold text-main">
            4. Refund eligibility
          </h2>
          <ul className="list-disc pl-5 space-y-2.5 leading-snug text-sm md:text-base">
            <li>
              <strong>Setup fees:</strong> Non-refundable once onboarding
              workflows or system configurations have commenced.
            </li>
            <li>
              <strong>Subscription fees:</strong> Non-refundable except as
              explicitly required by law or as provided under our Service Level
              Agreement (SLA) credits.
            </li>
            <li>
              <strong>Overage fees:</strong> Non-refundable. You can track your
              conversation volume in your usage dashboard.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4">
          <h2 className="text-2xl font-bold text-main">5. Billing disputes</h2>
          <p>
            If you have a billing concern or want to dispute a charge, contact
            our support team at{" "}
            <Link href="mailto:contact@zeroheadache.co">
              <code className="text-brand font-semibold">
                contact@zeroheadache.co
              </code>
            </Link>{" "}
            before initiating a chargeback with your bank. We will review your
            billing concern promptly.
          </p>
        </div>
      </div>
    </div>
  );
}
