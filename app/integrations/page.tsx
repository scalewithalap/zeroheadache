import type { Metadata } from "next";
import IntegrationsContent from "./integrations-content";

export const metadata: Metadata = {
  title: "Integrations — Zero Headache",
  description:
    "Zero Headache connects to 12 inbound channels and syncs with Salesforce, HubSpot, Zoho, ServiceTitan, Jobber, and 10+ other CRMs. Real-time data sync, no manual entry.",
  alternates: {
    canonical: "/integrations",
  },
  openGraph: {
    title: "Integrations — Zero Headache",
    description:
      "Connects to 12 inbound channels and syncs with Salesforce, HubSpot, Zoho, ServiceTitan, Jobber, and 10+ other CRMs.",
    url: "https://zeroheadache.co/integrations",
    siteName: "Zero Headache",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Integrations — Zero Headache",
    description:
      "12 channels, 15+ CRMs. Real-time sync, no manual entry.",
  },
};

export default function IntegrationsPage() {
  return <IntegrationsContent />;
}
