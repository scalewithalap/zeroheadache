import React from "react";

export const metadata = {
  title: "Cookie Policy — Zero Headache",
  description:
    "Understand the cookies and tracking technologies used on Zero Headache.",
};

export default function CookiesPage() {
  const cookies = [
    {
      name: "zh_session",
      purpose: "Keep you signed into the client dashboard",
      type: "Necessary",
      duration: "Session",
    },
    {
      name: "zh_csrf",
      purpose: "Security protection against Cross-Site Request Forgery",
      type: "Necessary",
      duration: "Session",
    },
  ];

  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Cookie Policy
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          We use only strictly necessary cookies to operate our website. We do
          not use tracking, marketing, or analytics cookies that require
          consent, which is why you will not see a cookie banner on our site.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm">
          <li>
            <strong>Strictly necessary:</strong> Used for account security, load
            balancing, and session management — always active.
          </li>
          <li>
            <strong>No advertising:</strong> No third-party marketing or
            tracking cookies are ever deployed through our service.
          </li>
        </ul>

        <p>
          You can manage cookies via your web browser settings. Blocking
          strictly necessary cookies may degrade some site features. For further
          details on how we protect your personal information, see our Privacy
          Policy.
        </p>

        <div className="overflow-x-auto border border-border rounded-2xl mt-6">
          <table className="min-w-full divide-y divide-border text-sm text-left">
            <thead className="bg-surface-2/50 text-main font-sans uppercase tracking-wider text-xs">
              <tr>
                <th className="px-6 py-4 font-bold">Cookie Name</th>
                <th className="px-6 py-4 font-bold">Purpose</th>
                <th className="px-6 py-4 font-bold">Type</th>
                <th className="px-6 py-4 font-bold">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-surface">
              {cookies.map((cookie, i) => (
                <tr key={i} className="hover:bg-surface-2/20 transition-colors">
                  <td className="px-6 py-4 text-xs text-brand font-semibold">
                    {cookie.name}
                  </td>
                  <td className="px-6 py-4 text-muted">{cookie.purpose}</td>
                  <td className="px-6 py-4 text-muted font-semibold">
                    {cookie.type}
                  </td>
                  <td className="px-6 py-4 text-muted">{cookie.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
