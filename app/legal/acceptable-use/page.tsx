import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Acceptable Use Policy (AUP) — Zero Headache",
  description:
    "Guidelines and restrictions on how the Zero Headache platform may be used.",
};

export default function AcceptableUsePage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Acceptable Use Policy (AUP)
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <div className="space-y-3">
          <p>
            This policy defines the limits of what you can do on our platform.
            You cannot use Zero Headache to send unsolicited messages, break
            consent laws, or attack our infrastructure.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            Restricted activities
          </h2>
          <p>
            Do not configure your AI agents or use our infrastructure to do any
            of the following:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 leading-snug text-sm md:text-base">
            <li>
              Contact people who have not opted in. You must follow TCPA and A2P
              messaging rules.
            </li>
            <li>Send deceptive or harassing messages.</li>
            <li>
              Give regulated advice. The agents are built for lead qualification
              and booking.
            </li>
            <li>
              Process protected health information (PHI) unless you have signed
              a Business Associate Agreement with us and we have enabled a
              HIPAA-aligned workspace on your account. See our{" "}
              <Link href="/legal/hipaa" className="text-brand">
                HIPAA and PHI Position
              </Link>
              .
            </li>
            <li>
              Break the terms of service of the third-party platforms you
              connect.
            </li>
            <li>Reverse-engineer or overload our APIs.</li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">Enforcement</h2>
          <p>
            You are responsible for the prompts, scripts, and consent records in
            your account. We suspend accounts that break these rules, and we
            report illegal activity to law enforcement.
          </p>
        </div>
      </div>
    </div>
  );
}
