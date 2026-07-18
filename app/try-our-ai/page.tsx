import type { Metadata } from "next";
import TryOurAiContent from "./try-our-ai-content";

export const metadata: Metadata = {
  title: "Try Our AI Agent — Zero Headache",
  description:
    "Test our AI agent live. Hear the natural voice synthesis, check the latency, and see how it qualifies leads and books appointments.",
  alternates: {
    canonical: "/try-our-ai",
  },
  openGraph: {
    title: "Try Our AI Agent — Zero Headache",
    description:
      "Test our AI agent live. Hear the natural voice synthesis, check the latency, and see how it qualifies leads and books appointments.",
    url: "https://zeroheadache.co/try-our-ai",
    siteName: "Zero Headache",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Try Our AI Agent — Zero Headache",
    description:
      "Test our AI agent live. Hear the natural voice synthesis, check the latency, and see how it qualifies leads and books appointments.",
  },
};

export default function TryOurAiPage() {
  return <TryOurAiContent />;
}
