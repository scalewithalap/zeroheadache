import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Accessibility Statement — Zero Headache",
  description:
    "Zero Headache's commitment to digital accessibility and how to report issues.",
};

export default function AccessibilityPage() {
  return (
    <div className="prose prose-slate max-w-none font-sans text-main">
      <h1 className="text-4xl font-serif font-bold italic text-brand mb-1.5">
        Accessibility Statement
      </h1>
      <div className="mb-5">
        <p className="text-sm text-muted font-semibold">
          Last updated: July 20, 2026 — Version 1.0
        </p>
      </div>

      <div className="space-y-6 leading-relaxed font-medium text-muted text-base">
        <p>
          Zero Headache wants the website to be usable by as many people as
          possible. This statement explains our approach to accessibility and
          how to tell us if something is not working for you.
        </p>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-main">1. Our target</h2>
          <p>
            We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2
            Level AA across the website. WCAG is the international standard for
            web accessibility, and Level AA is the target referenced by
            accessibility laws in several jurisdictions, including the Americans
            with Disabilities Act in the United States and the European
            Accessibility Act.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            2. What we are doing
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>
              Structure pages with semantic HTML so screen readers can navigate
              them.
            </li>
            <li>
              Provide text alternatives for images and decorative elements where
              they convey information.
            </li>
            <li>
              Ensure color contrast meets WCAG 2.2 AA ratios for text and
              interactive elements.
            </li>
            <li>
              Make keyboard navigation available for menus, forms, and the
              calendar booking widget.
            </li>
            <li>
              Respect the reduced-motion system preference on devices that
              support it.
            </li>
          </ul>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            3. Known limitations
          </h2>
          <p>
            Some interactive elements, including the lead-response visual
            mockups and the marquee animations, may be difficult to use with
            assistive technology. We are working to improve these. If you find
            something you cannot use, tell us and we will prioritize it.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            4. How to report an issue
          </h2>
          <p>
            Email us at{" "}
            <Link href="mailto:legal@zeroheadache.co">
              <code className="text-brand font-semibold">
                legal@zeroheadache.co
              </code>
            </Link>{" "}
            with the page URL and a
            description of the problem. We aim to respond within 5 business days
            and to fix confirmed issues in the next release cycle where
            feasible.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-5">
          <h2 className="text-2xl font-bold text-main">
            5. The booking calendar
          </h2>
          <p>
            The embedded booking calendar is provided by Cal.com, which has its
            own accessibility commitments. If you cannot use the embedded
            calendar, email us and we will book your call for you directly.
          </p>
        </div>
      </div>
    </div>
  );
}
