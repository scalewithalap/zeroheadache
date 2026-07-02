import React from "react";

export const metadata = {
  title: "Acceptable Use Policy (AUP) — Scale with Alap",
  description:
    "Guidelines and restrictions on how the Scale with Alap platform may be used.",
};

export default function AcceptableUsePage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif text-main mb-2">
        Acceptable Use Policy (AUP)
      </h1>
      <p className="text-sm text-muted font-semibold mb-8">
        Effective date: June 25, 2026
      </p>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          To protect our platform, our clients, and their consumers, you agree{" "}
          <strong>not</strong> to use the Scale with Alap Service to:
        </p>

        <ul className="list-disc pl-5 space-y-3.5 text-sm">
          <li>
            Contact individuals without a lawful basis or the required legal
            consent (including violating TCPA/telemarketing regulations and A2P
            messaging-consent frameworks).
          </li>
          <li>
            Send spam, unsolicited messages, or communications that are
            deceptive, harassing, threatening, or fraudulent.
          </li>
          <li>
            Impersonate other individuals, or configure the AI agents to
            dispense regulated advice (legal, medical, financial) or make
            guarantees you are not authorized to fulfill.
          </li>
          <li>
            Process special-category or health data (PHI) through the Service
            unless a HIPAA-compliant configuration with a signed Business
            Associate Agreement (BAA) is explicitly enabled on your account (see
            our{" "}
            <a href="/legal/hipaa" className="text-brand font-bold underline">
              PHI / HIPAA Position
            </a>
            ).
          </li>
          <li>
            Violate any applicable laws, carrier rules (including A2P 10DLC
            restrictions), or policies of connected third-party platforms (such
            as Facebook, Instagram, WhatsApp, GoHighLevel, HubSpot, etc.).
          </li>
          <li>
            Attempt to disrupt, reverse-engineer, overload, or gain unauthorized
            access to our systems, servers, or APIs.
          </li>
        </ul>

        <p className="border-t border-border pt-6 mt-6">
          We reserve the right to suspend or terminate accounts that violate
          this Acceptable Use Policy, with or without notice, and we will report
          illegal activities to law enforcement where necessary. You remain
          fully responsible for the consents and scripts provided to your AI
          agents.
        </p>
      </div>
    </div>
  );
}
