import React from "react";
import Link from "next/link";

export const metadata = {
  title: "GDPR Data Subject Rights — Zero Headache",
  description:
    "How individuals in the European Economic Area and United Kingdom can exercise their data protection rights under the GDPR.",
};

export default function GdprPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        GDPR Data Subject Rights
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          If you are in the European Economic Area (EEA) or the United Kingdom,
          the General Data Protection Regulation (GDPR) gives you rights over
          your personal data. This page explains those rights and how to
          exercise them when Zero Headache processes your data.
        </p>

        <div className="p-5 bg-surface-2/40 border border-border rounded-2xl">
          <h3 className="font-bold text-brand text-xl mb-2">
            Two roles, two paths
          </h3>
          <p className="text-sm">
            If you are a Zero Headache client, we are the controller of your
            data and you can exercise your rights directly with us. If you are
            an end customer (someone who called, texted, or messaged one of our
            clients), the client is the controller of your data and we are their
            processor. In that case, contact the business you were trying to
            reach first; we will assist them in responding to your request.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main">1. Your rights</h2>
          <p>Under the GDPR, you have the right to:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>
              Access: request a copy of the personal data we hold about you.
            </li>
            <li>
              Rectification: ask us to correct inaccurate or incomplete data.
            </li>
            <li>
              Erasure: ask us to delete your personal data in certain
              circumstances.
            </li>
            <li>
              Restriction: ask us to limit our processing of your data in
              certain circumstances.
            </li>
            <li>
              Data portability: receive your personal data in a structured,
              machine-readable format, and transmit it to another controller.
            </li>
            <li>
              Object: object to our processing of your personal data, including
              processing based on legitimate interests.
            </li>
            <li>
              Withdraw consent: where we rely on your consent, withdraw it at
              any time without affecting the lawfulness of processing before
              withdrawal.
            </li>
            <li>
              Complain to a supervisory authority: contact your local data
              protection authority. A list is at{" "}
              <a
                href="https://edpb.europa.eu/about-edpb/about-edpb/members_en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-bold underline"
              >
                the European Data Protection Board
              </a>
              .
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            2. Legal basis for processing
          </h2>
          <p>
            We process client data on the basis of the contract with the client
            (GDPR Article 6(1)(b)) and our legitimate interests in operating and
            improving the Service (Article 6(1)(f)). We process end-customer
            data on the documented instructions of the client (the controller)
            and, where applicable, on the basis of the end-customer's consent.
            Where we process special-category data, we rely on explicit consent
            (Article 9(2)(a)) or another applicable exception.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            3. Automated decision-making
          </h2>
          <p>
            The Service uses automated processing to qualify leads and book
            appointments. This processing does not produce legal or similarly
            significant effects on you. If you believe an automated decision
            about you was wrong, contact the business you reached (if you are an
            end customer) or us directly (if you are a client) to request human
            review.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            4. International transfers
          </h2>
          <p>
            Where your personal data is transferred outside the EEA or the UK,
            we rely on the Standard Contractual Clauses adopted by the European
            Commission under Implementing Decision 2021/914, together with a
            Transfer Impact Assessment where required. We do not transfer data
            to jurisdictions on the basis of adequacy decisions alone unless the
            jurisdiction is covered by one.
          </p>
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
            with your request. We respond within one month. If a request is
            complex or you submit several, we may extend the period by two
            months, in which case we will tell you within one month and explain
            why. We do not charge for requests unless they are manifestly
            unfounded or excessive, in which case we may charge a reasonable fee
            or decline to act.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">6. EU AI Act</h2>
          <p>
            Under Article 50 of the EU Artificial Intelligence Act, we inform
            people at the start of any call, chat, or message handled by our AI
            that they are interacting with an AI system, not a human. The
            disclosure is delivered in the same channel and language as the
            interaction. The transparency obligations in Article 50 apply from
            August 2, 2026. See our{" "}
            <Link href="/legal/ai-disclosure" className="text-brand">
              AI Disclosure Statement
            </Link>{" "}
            for more.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">7. Contact</h2>
          <p>
            Questions about this page or your GDPR rights can be sent to{" "}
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
