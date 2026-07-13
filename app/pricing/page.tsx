import type { Metadata } from "next";
import PricingContent from "./pricing-content";

export const metadata: Metadata = {
  title: "Pricing — Zero Headache",
  description:
    "Three flat-rate plans from $997 to $2,997/month. No per-minute charges, no per-text fees, no token costs. Includes AI voice, SMS, email, chat, social DMs, CRM sync, and calendar booking.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Pricing — Zero Headache",
    description:
      "Three flat-rate plans from $997 to $2,997/month. No per-minute charges, no per-text fees, no token costs. Includes AI voice, SMS, email, chat, social DMs, CRM sync, and calendar booking.",
    url: "https://zeroheadache.co/pricing",
    siteName: "Zero Headache",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing — Zero Headache",
    description:
      "Flat-rate AI lead answering from $997/month. No per-minute charges, no hidden fees.",
  },
};

export default function PricingPage() {
  return <PricingContent />;
}
