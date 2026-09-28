import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOW_CASE_STUDIES } from "@/lib/feature-flags";
import CaseStudiesContent from "./case-studies-content";

export const metadata: Metadata = {
  title: "Case Studies — Zero Headache",
  description:
    "Real deployment results from foundation repair, basement waterproofing, packers and movers, tree services, garage door repair, and pool service companies. See how businesses recovered $45K–$320K in revenue with 98–100% answer rates.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Case Studies — Zero Headache",
    description:
      "Real deployment results from foundation repair, basement waterproofing, packers and movers, tree services, garage door repair, and pool service companies. See how businesses recovered $45K–$320K in revenue with 98–100% answer rates.",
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
  if (!SHOW_CASE_STUDIES) {
    notFound();
  }

  return <CaseStudiesContent />;
}
