import type { Metadata } from "next";
import ContactContent from "./contact-content";

export const metadata: Metadata = {
  title: "Contact — Zero Headache",
  description:
    "Get in touch with Zero Headache. Reach us at contact@zeroheadache.co or book a discovery call to see how we can answer, qualify, and book every inbound lead for your business.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact — Zero Headache",
    description:
      "Get in touch with Zero Headache. Reach us at contact@zeroheadache.co or book a discovery call.",
    url: "https://zeroheadache.co/contact",
    siteName: "Zero Headache",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — Zero Headache",
    description:
      "Get in touch with Zero Headache. Reach us at contact@zeroheadache.co or book a discovery call.",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
