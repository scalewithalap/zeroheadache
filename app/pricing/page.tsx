import type { Metadata } from "next";
import PricingContent from "./pricing-content";

export const metadata: Metadata = {
  title: "Pricing — Zero Headache",
  description:
    "Three flat-rate plans from $597 to $1,197/month (or $297 to $597/month for founding customers). No per-minute charges, no per-text fees, no token costs. Includes 24/7 lead answering on all channels, calendar booking, and CRM sync.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Pricing — Zero Headache",
    description:
      "Three flat-rate plans from $597 to $1,197/month (or $297 to $597/month for founding customers). No per-minute charges, no per-text fees, no token costs. Includes 24/7 lead answering on all channels, calendar booking, and CRM sync.",
    url: "https://zeroheadache.co/pricing",
    siteName: "Zero Headache",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing — Zero Headache",
    description:
      "Flat-rate AI lead answering from $597/month ($297/month for founding customers). No per-minute charges, no hidden fees.",
  },
};

export default function PricingPage() {
  return <PricingContent />;
}
