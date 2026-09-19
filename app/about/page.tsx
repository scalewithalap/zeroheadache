import type { Metadata } from "next";
import AboutContent from "./about-content";

export const metadata: Metadata = {
  title: "About Zero Headache — Who We Are?",
  description:
    "Zero Headache is a fully-managed AI front desk that answers, qualifies, and books every inbound lead for local service businesses. Founded by Alap Putatunda.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Zero Headache — Who We Are?",
    description:
      "Zero Headache is a fully-managed AI front desk that answers, qualifies, and books every inbound lead for local service businesses. Founded by Alap Putatunda.",
    url: "https://zeroheadache.co/about",
    siteName: "Zero Headache",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Zero Headache — Who We Are?",
    description:
      "Zero Headache is a fully-managed AI front desk that answers, qualifies, and books every inbound lead for local service businesses.",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
