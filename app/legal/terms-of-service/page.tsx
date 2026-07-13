import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Terms of Service — Zero Headache",
  description:
    "Terms and conditions governing the use of Zero Headache services.",
};

export default function TermsOfServicePage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Terms of Service
      </h1>
      <p className="text-sm text-muted font-semibold mb-5">
        Effective date: July 15, 2026
      </p>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          These Terms of Service (&quot;<strong>Terms</strong>&quot;) are a
          binding agreement between Zero Headache (&quot;
          <strong>Zero Headache</strong>&quot;, &quot;<strong>we</strong>
          &quot;, &quot;<strong>us</strong>&quot;) and the individual or entity
          that signs up, purchases, or uses the Service (&quot;
          <strong>Client</strong>,&quot; &quot;<strong>you</strong>&quot;). By
          creating an account, completing checkout, or using the Service, you
          accept these Terms. If signing on behalf of a company, you represent
          you are authorized to bind it.
        </p>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">1. The Service</h2>
          <p>
            Zero Headache provides a managed AI service that processes inbound
            leads on your behalf, configured to rules you approve. The Service
            is provided as described on <code>zeroheadache.co</code> and your
            selected plan.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            2. What the Service is NOT
          </h2>
          <p>
            The Service <strong>does not</strong> include marketing,
            advertising, SEO, landing pages, or lead generation. We work the
            leads you already generate; we do not create demand. We do not
            provide legal, medical, financial, or other professional advice, and
            the AI is configured to <strong>qualify and book only</strong>, not
            to advise.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            3. Accounts & client responsibilities
          </h2>
          <p>
            You must provide accurate information, maintain account security,
            connect and maintain your lead sources/CRM/calendar, supply lawful
            and accurate qualification rules and scripts, and ensure you have
            the right and any necessary consents to contact your end customers.
            You are responsible for compliance with laws that apply to your
            business and your end-customer relationships (including consent to
            be called/texted).
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            4. Plans, fees & billing
          </h2>
          <p>
            Each plan (Launch, Scale, Growth) includes a monthly bundle of{" "}
            <strong>booked appointments</strong> and{" "}
            <strong>conversations</strong>, plus a set number of{" "}
            <strong>
              locations, connected lead sources, CRM integrations, concurrent
              call lines, and 75+ languages
            </strong>
            , as published at checkout/pricing. Allotments are{" "}
            <strong>account-wide</strong>, shared across all of an account's
            locations.
          </p>
          <ul className="list-disc pl-5 space-y-1 mt-2 text-sm">
            <li>
              <strong>&quot;Conversation&quot;</strong> means one complete
              inbound interaction with a potential lead on any channel (not each
              message). <strong>&quot;Booked appointment&quot;</strong> means a
              lead booking an appointment or meeting.
            </li>
            <li>
              <strong>Setup</strong> is a one-time fee;{" "}
              <strong>subscription</strong> fees are billed in advance each
              month.
            </li>
            <li>
              <strong>Overages</strong> (billed in arrears, only if you exceed
              your plan): <strong>$10 per extra booked appointment</strong> and{" "}
              <strong>$2.50 per extra conversation.</strong>
            </li>
            <li>
              <strong>Add-ons:</strong> extra location{" "}
              <strong>$995 one-time</strong>; extra lead source{" "}
              <strong>$195 one-time</strong>; extra supported CRM integration{" "}
              <strong>$495 one-time</strong>; extra concurrent call line{" "}
              <strong>$15 per line per month.</strong> Add-on quantities are
              fixed in your order/contract.
            </li>
            <li>
              Payments are processed by our payment provider (see Refund &
              Billing Policy); fees are exclusive of taxes unless stated, and
              where the provider acts as merchant of record, applicable taxes
              are handled at checkout.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            5. Service-Level commitment & call concurrency
          </h2>
          <p>
            Our response and booking commitment, and the sole remedy for missing
            it, are set out in the SLA / Guarantee Terms, which form part of
            these Terms. Your plan includes a <strong>fixed</strong> number of
            concurrent call lines (set in your order and not auto-scaled); the
            SLA does <strong>not</strong> apply while all of your contracted
            lines are simultaneously in use. Additional lines may be added at
            $15/line/month.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">6. Acceptable use</h2>
          <p>
            Your use is subject to the Acceptable Use Policy. Violations may
            result in suspension or termination.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            7. Intellectual property
          </h2>
          <p>
            We retain all rights in the Service, software, and configurations.
            You retain ownership of your data and your end-customer data. You
            grant us a limited license to process that data to provide the
            Service.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">8. Confidentiality</h2>
          <p>
            Each party will protect the other's non-public information and use
            it only to perform under these Terms.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            9. Term & termination
          </h2>
          <p>
            Subscriptions renew monthly until cancelled. Either party may
            terminate for material breach uncured after 10 days' notice. You may
            cancel anytime effective at the end of the current billing period;
            setup fees are non-refundable except as stated in the Refund Policy
            or SLA. On termination we will, on request, return or delete your
            data per the DPA.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            10. Disclaimers & limitation of liability
          </h2>
          <p>
            The Service is provided &quot;as is.&quot; To the maximum extent
            permitted by law, we disclaim implied warranties, and our total
            liability is limited to the fees you paid in the 3 months before the
            claim. We are not liable for indirect or consequential damages, or
            for outcomes dependent on your lead volume, your systems, or
            third-party providers.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">11. Indemnity</h2>
          <p>
            You will indemnify us against claims arising from your data, your
            scripts/rules, your end-customer relationships, or your breach of
            these Terms or law (including telephone/messaging consent laws).
          </p>
        </div>

        <div className="space-y-4 border-t border-border pt-6">
          <h2 className="text-2xl font-bold text-main">
            12. Governing law & disputes
          </h2>
          <p>
            These Terms are governed by the laws of West Bengal, India. Disputes
            will be resolved in the courts of Kolkata, West Bengal, India / by
            local arbitration courts in Kolkata, India, as applicable.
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
