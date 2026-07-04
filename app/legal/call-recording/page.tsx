import React from "react";

export const metadata = {
  title: "Call Recording & Consent Policy — Scale with Alap",
  description:
    "Guidelines and regulations on call recording and user consent at Scale with Alap.",
};

export default function CallRecordingPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif text-main mb-2">
        Call Recording & Consent Policy
      </h1>
      <p className="text-sm text-muted font-semibold mb-8">
        Effective date: June 25, 2026
      </p>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          To provide our service and ensure accuracy in lead booking, calls and
          messages handled by Scale with Alap may be{" "}
          <strong>recorded and transcribed</strong>.
        </p>

        <ul className="list-disc pl-5 space-y-3.5 text-sm">
          <li>
            <strong>Notice & consent:</strong> Where applicable law requires
            (including &quot;all-party&quot; or &quot;two-party&quot; consent
            jurisdictions), callers are explicitly informed at the beginning of
            the interaction that their call is handled by an AI assistant and
            may be recorded. Callers may decline recording or request to speak
            with a human.
          </li>
          <li>
            <strong>Why we record:</strong> Recordings help us verify lead
            details, qualify prospects accurately, keep records for our clients,
            maintain service quality, and debug NLP/speech conversion models.
          </li>
          <li>
            <strong>Storage & access:</strong> All voice recordings and text
            transcripts are stored securely, access-controlled, and retained in
            compliance with our Privacy Policy and our clients' specific data
            instructions.
          </li>
          <li>
            <strong>Your choices:</strong> You may request access to, correction
            of, or deletion of a call recording by contacting the business you
            reached out to, or us directly at{" "}
            <code>legal@scalewithalap.com</code>.
          </li>
        </ul>

        <div className="p-5 bg-surface-2/40 border border-border rounded-2xl">
          <h4 className="font-bold text-main mb-2">Client responsibility:</h4>
          <p className="text-sm">
            Clients of Scale with Alap are responsible for ensuring that all
            call-recording disclosures and caller contact scripts comply with
            the regulations in the jurisdictions where they operate.
          </p>
        </div>
      </div>
    </div>
  );
}
