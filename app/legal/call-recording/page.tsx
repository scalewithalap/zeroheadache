import React from "react";

export const metadata = {
  title: "Call Recording & Consent Policy — Zero Headache",
  description:
    "Guidelines and regulations on call recording and user consent at Zero Headache.",
};

export default function CallRecordingPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Call Recording & Consent Policy
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-4 leading-relaxed font-medium text-muted text-base">
        <p>
          Calls and messages handled by Zero Headache may be{" "}
          <strong>recorded and transcribed</strong>.
        </p>

        <ul className="list-disc pl-5 space-y-3.5 text-md">
          <li>
            <strong>Notice & consent:</strong> In all-party-consent
            jurisdictions, recording and transcription begin only after all
            parties have consented. The states generally recognized as requiring
            all-party consent for phone calls include California, Connecticut,
            Delaware, Florida, Illinois, Maryland, Massachusetts, Montana,
            Nevada, New Hampshire, Pennsylvania, and Washington. If a party
            declines, the call continues without recording. For calls crossing
            state or national borders, the stricter jurisdiction's consent
            standard applies. State recording laws change; we monitor them and
            update this list. Do not rely on this list alone for a specific
            deployment, confirm the current rules for the states you operate in.
          </li>
          <li>
            <strong>Why we record:</strong> Recordings are used to verify lead
            details, maintain service quality, and debug speech models.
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
            reached out to, or us directly at <code>legal@zeroheadache.co</code>
            .
          </li>
        </ul>

        <div className="p-4 bg-brand/5 border border-brand/20 rounded-2xl">
          <h4 className="font-bold text-brand mb-2 text-xl">
            Client responsibility
          </h4>
          <p className="text-sm">
            Clients of Zero Headache are responsible for ensuring that all
            call-recording disclosures and caller contact scripts comply with
            the regulations in the jurisdictions where they operate. We provide
            the recording infrastructure and the consent prompt configuration.
            You are responsible for confirming the prompt satisfies the rules in
            each state and country where your callers are located.
          </p>
        </div>
      </div>
    </div>
  );
}
