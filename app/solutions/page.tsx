import type { Metadata } from "next";
import SolutionsContent from "./solutions-content";

export const metadata: Metadata = {
  title: "Solutions — Zero Headache",
  description:
    "Three AI systems that answer inbound calls, reply to omnichannel text messages, and run automated outbound follow-ups. Built to capture every local service lead.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Solutions — Zero Headache",
    description:
      "Three AI systems that answer inbound calls, reply to omnichannel text messages, and run automated outbound follow-ups. Built to capture every local service lead.",
    url: "https://zeroheadache.co/solutions",
    siteName: "Zero Headache",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solutions — Zero Headache",
    description:
      "Three AI systems that answer inbound calls, reply to text messages, and run automated outbound follow-ups.",
  },
};

export default function SolutionsPage() {
  return <SolutionsContent />;
}
