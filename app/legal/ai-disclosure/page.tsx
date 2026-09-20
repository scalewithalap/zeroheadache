import Link from "next/link";
import React from "react";

export const metadata = {
  title: "AI Disclosure Statement — Zero Headache",
  description:
    "Transparency disclosure regarding the use of AI agents for business communications.",
};

export default function AiDisclosurePage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        AI Disclosure Statement
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: September 20, 2026
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          Zero Headache uses <strong>artificial intelligence</strong> to answer,
          qualify, and book communications on behalf of the businesses we serve.
        </p>

        <p>
          At the start of any call, chat, or message handled by our AI, the
          person is informed that they are interacting with an AI front desk,
          not a human. This disclosure is delivered in the same channel and
          language as the interaction. In jurisdictions that require it
          (including under the EU AI Act, and state laws in Utah, California,
          Colorado, and others), the disclosure is given before any
          qualification or booking conversation begins. This satisfies the
          transparency obligation in Article 50 of the EU AI Act, which requires
          that individuals be informed at the latest at the time of their first
          interaction with an AI system.
        </p>

        <ul className="list-disc pl-5 space-y-3.5 text-md">
          <li>
            When you contact a business that integrates Zero Headache, you may
            be interacting with an <strong>automated AI agent</strong> rather
            than a human representative.
          </li>
          <li>
            The AI front desk handles{" "}
            <strong>
              scheduling, answers questions, and qualifies requests
            </strong>
            . It is <strong>not</strong> programmed or authorized to provide
            professional advice (such as legal, medical, or financial advice).
          </li>
          <li>
            You may request to <strong>speak with a human operator</strong> at
            any point, and the AI agent will route your inquiry or call to the
            business's staff accordingly.
          </li>
          <li>
            All interactions may be <strong>recorded and transcribed</strong> to
            facilitate accurate booking, keep records for our clients, and
            improve the reliability of the Service. For more information, see{" "}
            <Link
              href="/legal/terms-of-service#recordings"
              className="text-brand font-bold underline decoration-1 underline-offset-2"
            >
              Terms of Service (Section 9: Recordings & consent)
            </Link>
            .
          </li>
        </ul>

        <p className="border-t border-border pt-6 mt-6">
          If you have questions about how our AI front desks process your
          requests, contact us at{" "}
          <Link href="mailto:legal@zeroheadache.co">
            <code className="text-brand font-semibold">
              legal@zeroheadache.co
            </code>
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
