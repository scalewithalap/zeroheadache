import React from "react";
import Hero from "../components/hero";
import UseCases from "../components/use-cases";
import ChannelsGrid from "../components/channels";
import ProblemTimeline from "../components/problem";
import HowItWorks from "../components/how-it-works";
import RoiCalculator from "../components/roi-calculator";
import IndustryCarousel from "../components/industries";
import ComparisonTable from "../components/comparison";
import Faq from "../components/faq";
import CrmPartnersSection from "@/components/crms";
import FoundingOffer from "@/components/founding-offer";

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://zeroheadache.co/pricing",
      name: "Zero Headache",
      serviceType: "Managed Lead Capture, Qualification, and Booking Service",
      provider: {
        "@type": "Organization",
        name: "Zero Headache",
        url: "https://zeroheadache.co",
        logo: "https://zeroheadache.co/logo.webp",
      },
      description:
        "AI-native managed service that answers, qualifies, and books every inbound lead across 10 channels 24/7, then syncs each booking to your CRM.",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "497",
        highPrice: "997",
      },
      areaServed: ["US", "CA", "GB", "FR", "DE", "NL", "AT", "BE", "IE", "AU"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Service Plans",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Launch Plan",
            },
            price: "497.00",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Scale Plan",
            },
            price: "797.00",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Growth Plan",
            },
            price: "997.00",
            priceCurrency: "USD",
          },
        ],
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="flex-1 flex flex-col w-full relative">
      {/* Inject Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {/* Hero Area & Live Lead Simulator */}
      <Hero />

      {/* Use Cases (AI Systems) */}
      <UseCases />

      {/* Chronological Day-Timeline of the Problem */}
      <ProblemTimeline />

      {/* 4 Step Integration Process */}
      <HowItWorks />

      {/* Industry verticals carousel */}
      <IndustryCarousel />

      {/* Interactive ROI Calculator */}
      <RoiCalculator />

      {/* Founding Customer Offer */}
      <FoundingOffer />

      <div className="w-full border-t border-border" />

      {/* 10 Channels Coverage and Integrations Grid */}
      <ChannelsGrid />

      {/* CRM Partners Section */}
      <CrmPartnersSection />

      {/* Competitor comparison matrix */}
      <ComparisonTable />

      {/* Interactive FAQs Accordion */}
      <Faq className="bg-surface -mt-12 md:-mt-56" />
    </main>
  );
}
