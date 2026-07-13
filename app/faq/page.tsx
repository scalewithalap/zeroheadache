import type { Metadata } from "next";
import FaqContent from "./faq-content";

export const metadata: Metadata = {
  title: "FAQ — Zero Headache",
  description:
    "Answers to common questions about Zero Headache's AI lead answering service — pricing, setup, channels, CRM integrations, compliance, and more.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "FAQ — Zero Headache",
    description:
      "Answers to common questions about Zero Headache's AI lead answering service — pricing, setup, channels, CRM integrations, compliance, and more.",
    url: "https://zeroheadache.co/faq",
    siteName: "Zero Headache",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ — Zero Headache",
    description:
      "Answers to common questions about Zero Headache's AI lead answering service — pricing, setup, channels, and CRM integrations.",
  },
};

export default function FaqPage() {
  return <FaqContent />;
}
