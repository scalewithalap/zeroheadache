import type { Metadata } from "next";
import BookACallContent from "./book-a-call-content";

export const metadata: Metadata = {
  title: "Book a Free Audit — Zero Headache",
  description:
    "Schedule a free audite with Zero Headache. We'll walk through the platform, learn how your business handles leads, and show how our AI front desk fits into your daily operation.",
  alternates: {
    canonical: "/book-a-call",
  },
  openGraph: {
    title: "Book a Free Audit — Zero Headache",
    description:
      "Schedule a free audit with Zero Headache. We'll walk through the platform and show how our AI front desk fits into your daily operation.",
    url: "https://zeroheadache.co/book-a-call",
    siteName: "Zero Headache",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Free Audit — Zero Headache",
    description:
      "Schedule a free audit. See how our AI front desk can answer, qualify, and book every inbound lead for your business.",
  },
};

export default function BookACallPage() {
  return <BookACallContent />;
}
