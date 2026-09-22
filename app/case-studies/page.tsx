import type { Metadata } from "next";
import CaseStudiesContent from "./case-studies-content";

export const metadata: Metadata = {
  title: "Case Studies — Zero Headache",
  description:
    "Real deployment results from roofers, HVAC, solar, electrical, plumbing, auto repair, and more. See how businesses recovered $45K–$320K in revenue with 98–100% answer rates.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Case Studies — Zero Headache",
    description:
      "Real deployment results from roofers, HVAC, solar, electrical, plumbing, auto repair, and more. See how businesses recovered $45K–$320K in revenue with 98–100% answer rates.",
    url: "https://zeroheadache.co/case-studies",
    siteName: "Zero Headache",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies — Zero Headache",
    description:
      "Real results: $45K–$320K recovered, 98–100% answer rates, 30-90 day windows.",
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesContent />;
}
