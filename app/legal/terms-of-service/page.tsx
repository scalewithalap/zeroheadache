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
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: September 20, 2026
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          These Terms of Service ("<strong>Terms</strong>") are a binding
          agreement between Zero Headache ("
          <strong>Zero Headache</strong>", "<strong>we</strong>
          ", "<strong>us</strong>") and the individual or entity that signs up,
          purchases, or uses the Service ("
          <strong>Client</strong>," "<strong>you</strong>"). By creating an
          account, completing checkout, or using the Service, you accept these
          Terms. If signing on behalf of a company, you represent you are
          authorized to bind it.
        </p>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            1. The Service
          </h2>
          <p>
            Zero Headache provides a managed AI service that processes inbound
            leads on your behalf, configured to rules you approve. The Service
            is provided as described on <code>zeroheadache.co</code> and your
            selected plan. The Service is available to local service businesses
            with <strong>10 or fewer service areas</strong> and{" "}
            <strong>25 or fewer employees or technicians</strong>.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            2. What the Service is NOT?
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
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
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
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            4. Plans, fees & billing
          </h2>
          <p>
            Each plan (Launch, Scale, Growth) includes a monthly bundle of{" "}
            <strong>booked appointments</strong> and{" "}
            <strong>conversations</strong>, plus a set number of{" "}
            <strong>
              locations, connected lead sources, CRM integrations, 10 concurrent
              call lines, and 25+ languages
            </strong>
            , as published at checkout/pricing. Allotments are{" "}
            <strong>account-wide</strong>, shared across all of an account's
            locations.
          </p>
          <ul className="list-disc pl-5 space-y-1 mt-2 text-sm">
            <li>
              <strong>Conversation</strong> means one complete interaction
              between the AI and an actual customer, whether inbound or
              outbound. Outbound follow-ups (such as no-show recovery or cold
              lead follow-up) also count. <strong>Booking</strong> means a lead
              booking a confirmed appointment or meeting on your calendar.
            </li>
            <li>
              <strong>Setup</strong> is a one-time fee;{" "}
              <strong>subscription</strong> fees are billed in advance each
              month.
            </li>
            <li>
              <strong>Overages</strong> (billed in arrears, only if you exceed
              your plan): Launch ($15 per extra booking, $3 per extra
              conversation); Scale ($12.50 per extra booking, $2.50 per extra
              conversation); Growth ($10 per extra booking, $2 per extra
              conversation).
            </li>
            <li>
              <strong>Add-ons:</strong> extra supported CRM integration{" "}
              <strong>$297 one-time.</strong> Custom configurations for accounts
              over 10 locations are arranged via an enterprise agreement.
            </li>
            <li>
              Payments are processed by our payment provider (see{" "}
              <Link
                href="/legal/refund-policy"
                className="text-brand hover:underline font-semibold"
              >
                Refund & Billing Policy
              </Link>
              ); fees are exclusive of taxes unless stated, and where the
              provider acts as merchant of record, applicable taxes are handled
              at checkout.
            </li>
          </ul>
        </div>

        {/* ── Section 5: SLA (absorbed from sla-terms) ── */}
        <div
          id="service-levels"
          className="space-y-3 border-t border-border pt-5 scroll-mt-16"
        >
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            5. Service levels & call concurrency
          </h2>

          <div className="p-4 bg-brand/5 border border-brand/20 rounded-2xl">
            <h3 className="font-bold text-brand mb-1 text-xl underline decoration-1 underline-offset-2">
              Our commitment
            </h3>
            <p className="text-sm">
              Every call is answered within seconds while a contracted call line
              is available. We back our service with a Zero Risk Commitment: 99%
              uptime, dedicated support, weekly performance reports, and
              month-to-month billing with no long-term contracts. If you are
              ever unsatisfied, you can cancel at any time with no penalties or
              exit fees.
            </p>
          </div>

          <h3 className="text-lg font-bold text-main mt-4 underline decoration-1 underline-offset-2">
            5.1 Call concurrency
          </h3>
          <p>
            Every plan includes 10 concurrent call lines (fixed), enabling your
            AI front desk to answer up to 10 incoming calls simultaneously.
            Concurrency is fixed across all plans and does not auto-burst. The
            prompt call-answering commitment does not apply to calls that arrive
            while all 10 lines are simultaneously in use — those callers are
            queued or routed to voicemail and callback so no lead is lost. If
            your business requires higher call concurrency beyond the included
            10 lines, custom capacity can be discussed during your discovery
            call.
          </p>

          <h3 className="text-lg font-bold text-main mt-4 underline decoration-1 underline-offset-2">
            5.2 Operational standards
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base leading-snug">
            <li>
              <strong>99% uptime:</strong> We maintain at least 99% platform
              availability across voice and text channels during each billing
              cycle, excluding scheduled maintenance.
            </li>
            <li>
              <strong>Dedicated support:</strong> Direct access to our team.
              Urgent issues receive a response within 4 business hours.
            </li>
            <li>
              <strong>Weekly reports:</strong> You receive a weekly summary
              tracking total calls handled, leads qualified, and appointments
              booked.
            </li>
            <li>
              <strong>Month-to-month flexibility:</strong> Billing is
              month-to-month with no annual lock-in. You can cancel anytime
              before your next renewal date.
            </li>
          </ul>

          <h3 className="text-lg font-bold text-main mt-4 underline decoration-1 underline-offset-2">
            5.3 Exclusions
          </h3>
          <p>
            The uptime commitment does not apply to interruptions caused by:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-sm md:text-base leading-snug">
            <li>
              Downtime, outages, or rate limits in your own systems (CRM,
              calendar, phone carrier, or internet provider).
            </li>
            <li>
              Channels or lead sources you have disconnected, disabled, or where
              API credentials have lapsed.
            </li>
            <li>
              Inbound calls arriving when all 10 included concurrent call lines
              are simultaneously in use.
            </li>
            <li>
              Scheduled maintenance announced at least 48 hours in advance.
            </li>
            <li>
              Initial onboarding setup during your first 7 days after account
              creation.
            </li>
            <li>
              Suspension periods due to billing defaults or standard force
              majeure events.
            </li>
          </ul>

          <h3 className="text-lg font-bold text-main mt-4 underline decoration-1 underline-offset-2">
            5.4 Raising a concern
          </h3>
          <p>
            If you experience service interruptions or feel we are not meeting
            these standards, let us know at{" "}
            <Link href="mailto:hello@zeroheadache.co">
              <code className="text-brand font-semibold">
                hello@zeroheadache.co
              </code>
            </Link>
            . We will investigate and reply within one business day. Because our
            service operates month-to-month with no contracts, you may also
            cancel your account at any time without penalty.
          </p>
        </div>

        {/* ── Section 6: Acceptable Use (absorbed from acceptable-use) ── */}
        <div
          id="acceptable-use"
          className="space-y-3 border-t border-border pt-5 scroll-mt-16"
        >
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            6. Permitted use & restrictions
          </h2>
          <p>
            You may not configure your AI front desk or use our infrastructure
            to do any of the following:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 leading-snug text-sm md:text-base">
            <li>
              Contact people who have not opted in. You must follow TCPA and A2P
              messaging rules.
            </li>
            <li>Send deceptive or harassing messages.</li>
            <li>
              Give regulated professional advice. The AI front desk is built for
              lead qualification and appointment scheduling only.
            </li>
            <li>
              Capture raw credit card numbers or sensitive biometric records
              directly over call audio without proper encryption authorization.
            </li>
            <li>
              Break the terms of service of the third-party platforms you
              connect.
            </li>
            <li>Reverse-engineer or overload our APIs.</li>
          </ul>
          <p>
            You are responsible for the prompts, scripts, and consent records in
            your account. We suspend accounts that break these rules, and we
            report illegal activity to law enforcement.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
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
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            8. Confidentiality
          </h2>
          <p>
            Each party will protect the other's non-public information and use
            it only to perform under these Terms.
          </p>
        </div>

        {/* ── Section 9: Recordings & Consent (absorbed from call-recording) ── */}
        <div
          id="recordings"
          className="space-y-3 border-t border-border pt-5 scroll-mt-16"
        >
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            9. Recordings & consent
          </h2>
          <p>
            Calls and messages handled by Zero Headache may be{" "}
            <strong>recorded and transcribed</strong>.
          </p>
          <ul className="list-disc pl-5 space-y-3.5 text-md">
            <li>
              <strong>Notice & consent:</strong> In all-party-consent
              jurisdictions, recording and transcription begin only after all
              parties have consented. The states generally recognized as
              requiring all-party consent for phone calls include California,
              Connecticut, Delaware, Florida, Illinois, Maryland, Massachusetts,
              Montana, Nevada, New Hampshire, Pennsylvania, and Washington. If a
              party declines, the call continues without recording. For calls
              crossing state or national borders, the stricter jurisdiction's
              consent standard applies. State recording laws change; we monitor
              them and update this list. Do not rely on this list alone for a
              specific deployment — confirm the current rules for the states you
              operate in.
            </li>
            <li>
              <strong>Why we record:</strong> Recordings are used to verify lead
              details, maintain service quality, and debug speech models.
            </li>
            <li>
              <strong>Storage & access:</strong> All voice recordings and text
              transcripts are stored securely, access-controlled, and retained
              in compliance with our{" "}
              <Link
                href="/legal/privacy-policy"
                className="text-brand hover:underline font-semibold"
              >
                Privacy Policy
              </Link>{" "}
              and our clients' specific data instructions.
            </li>
            <li>
              <strong>Your choices:</strong> You may request access to,
              correction of, or deletion of a call recording by contacting the
              business you reached out to, or us directly at{" "}
              <code>legal@zeroheadache.co</code>.
            </li>
          </ul>

          <div className="p-4 bg-brand/5 border border-brand/20 rounded-2xl mt-4">
            <h4 className="font-bold text-brand mb-2 text-xl">
              Client responsibility
            </h4>
            <p className="text-sm">
              Clients of Zero Headache are responsible for ensuring that all
              call-recording disclosures and caller contact scripts comply with
              the regulations in the jurisdictions where they operate. We
              provide the recording infrastructure and the consent prompt
              configuration. You are responsible for confirming the prompt
              satisfies the rules in each state and country where your callers
              are located.
            </p>
          </div>
        </div>

        {/* ── Section 10: Messaging Channels (absorbed from sms-terms + whatsapp) ── */}
        <div
          id="messaging"
          className="space-y-3 border-t border-border pt-5 scroll-mt-16"
        >
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            10. Messaging channels (SMS, WhatsApp & other platforms)
          </h2>

          <h3 className="text-lg font-bold text-main mt-4 underline decoration-1 underline-offset-2">
            10.1 SMS / text messaging
          </h3>
          <p>
            These terms apply to all SMS/text messages and messaging
            interactions conducted by Zero Headache on behalf of a business you
            have contacted or engaged.
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-sm md:text-base leading-snug">
            <li>
              <strong>Consent:</strong> Messages are sent on behalf of the
              business you interacted with, based on your explicit request, form
              submission, or existing business relationship.
            </li>
            <li>
              <strong>Frequency & cost:</strong> Message frequency varies
              depending on the status of your booking or inquiry.{" "}
              <strong>Message and data rates may apply</strong> in accordance
              with your mobile carrier plan.
            </li>
            <li>
              <strong>Opt-out:</strong> You may reply <strong>STOP</strong> at
              any time to opt out of further text messages from that specific
              business. Reply <strong>HELP</strong> for assistance.
            </li>
            <li>
              <strong>No guarantee of delivery:</strong> Carrier networks are
              third-party systems. Delivery is subject to carrier transmission
              and may be delayed or fail.
            </li>
            <li>
              <strong>Privacy:</strong> All messages are processed in compliance
              with our{" "}
              <Link
                href="/legal/privacy-policy"
                className="text-brand hover:underline font-semibold"
              >
                Privacy Policy
              </Link>
              .
            </li>
          </ul>

          <h3 className="text-lg font-bold text-main mt-4 underline decoration-1 underline-offset-2">
            10.2 WhatsApp messaging
          </h3>
          <p>
            Zero Headache handles WhatsApp Business messages on behalf of
            clients. WhatsApp messaging follows Meta's WhatsApp Business
            policies, the WhatsApp Business Solution Terms, and applicable law.
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-sm md:text-base leading-snug">
            <li>
              <strong>Opt-in required:</strong> A business may only message a
              person on WhatsApp if that person has opted in. The AI front desk
              does not initiate WhatsApp contact with a person who has not opted
              in.
            </li>
            <li>
              <strong>24-hour service window:</strong> A business has 24 hours
              from the last message a person sent to reply with a non-templated
              message. After the window closes, business-initiated messages must
              use a pre-approved message template.
            </li>
            <li>
              <strong>Approved templates:</strong> Business-initiated messages
              outside the 24-hour window use WhatsApp message templates approved
              by Meta. We do not send unapproved template messages.
            </li>
            <li>
              <strong>Categories:</strong> WhatsApp message templates are
              categorized (utility, authentication, marketing). The category
              affects delivery and cost. The Service uses the correct category
              based on the client's configuration and Meta's rules.
            </li>
            <li>
              <strong>Opt-out:</strong> A person can opt out of WhatsApp
              messages from a business at any time. The Service honors opt-out
              requests across channels.
            </li>
          </ul>

          <h3 className="text-lg font-bold text-main mt-4 underline decoration-1 underline-offset-2">
            10.3 Client compliance requirements
          </h3>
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
              <strong>WhatsApp compliance:</strong> If integrating WhatsApp, you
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

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            11. Term & termination
          </h2>
          <p>
            Subscriptions renew monthly until cancelled. Either party may
            terminate for material breach uncured after 10 days' notice. You may
            cancel anytime effective at the end of the current billing period;
            setup fees are non-refundable except as stated in the{" "}
            <Link
              href="/legal/refund-policy"
              className="text-brand hover:underline font-semibold"
            >
              Refund & Billing Policy
            </Link>
            . On termination we will, on request, return or delete your data per
            the{" "}
            <Link
              href="/legal/dpa"
              className="text-brand hover:underline font-semibold"
            >
              DPA
            </Link>
            .
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            12. Disclaimers & limitation of liability
          </h2>
          <p>
            The Service is provided "as is." To the maximum extent permitted by
            law, we disclaim implied warranties, and our total liability is
            limited to the fees you paid in the 3 months before the claim
            (subject to SLA credits). We are not liable for indirect or
            consequential damages, or for outcomes dependent on your lead
            volume, your systems, or third-party providers. Nothing in these
            Terms limits liability for death or personal injury caused by
            negligence, fraud, or any liability that cannot be excluded under
            applicable law (including liability under GDPR Article 82).
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            13. Indemnity
          </h2>
          <p>
            You will indemnify us against claims arising from your data, your
            scripts/rules, your end-customer relationships, or your breach of
            these Terms or law (including telephone/messaging consent laws). We
            will indemnify you against third-party claims that the Service
            infringes intellectual property rights, and for data breaches caused
            directly by our negligence, to the extent permitted by the
            limitation of liability section.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main underline decoration-1 underline-offset-2">
            14. Governing law & disputes
          </h2>
          <p>
            These Terms are governed by the laws of the State of Delaware,
            United States (or, for clients established in the United Kingdom,
            Ireland, or South Africa, the laws of England and Wales), without
            regard to conflict of laws principles. Any dispute arising out of or
            in connection with these Terms shall be resolved by mutual
            confidential commercial arbitration or within the competent courts of
            the applicable jurisdiction.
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
