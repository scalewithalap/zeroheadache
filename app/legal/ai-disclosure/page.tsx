import React from "react";

export const metadata = {
  title: "AI Disclosure Statement — Scale with Alap",
  description:
    "Transparency disclosure regarding the use of AI agents for business communications.",
};

export default function AiDisclosurePage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif text-main mb-2">
        AI Disclosure Statement
      </h1>
      <p className="text-sm text-muted font-semibold mb-8">
        Published: June 25, 2026
      </p>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          Scale with Alap uses <strong>artificial intelligence</strong> to
          answer, qualify, and book communications on behalf of the businesses
          we serve. We believe in transparency and public trust in AI
          operations.
        </p>

        <ul className="list-disc pl-5 space-y-3.5 text-sm">
          <li>
            When you contact a business that integrates Scale with Alap, you may
            be interacting with an <strong>automated AI assistant</strong>{" "}
            rather than a human representative.
          </li>
          <li>
            The AI assistant is designed specifically to help you with{" "}
            <strong>
              scheduling appointments, answering questions, and qualifying your
              request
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
            improve the reliability of the Service (see the{" "}
            <a
              href="/legal/call-recording"
              className="text-brand font-bold underline"
            >
              Call Recording Policy
            </a>
            ).
          </li>
        </ul>

        <p className="border-t border-border pt-6 mt-6">
          If you have questions about how our AI agents process your requests,
          contact us at: <code>legal@scalewithalap.com</code>.
        </p>
      </div>
    </div>
  );
}
