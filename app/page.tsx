import React from "react";
import SmoothScroll from "../components/SmoothScroll";
import Hero from "../components/Hero";
import ChannelsGrid from "../components/ChannelsGrid";
import ProblemTimeline from "../components/ProblemTimeline";
import HowItWorks from "../components/HowItWorks";
import RoiCalculator from "../components/RoiCalculator";
import IndustryCarousel from "../components/IndustryCarousel";
import ComparisonTable from "../components/ComparisonTable";
import Pricing from "../components/Pricing";
import FounderNote from "../components/FounderNote";
import Faq from "../components/Faq";
import CrmPartnersSection from "@/components/CrmPartnersSection";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="flex-1 flex flex-col w-full relative">
        {/* Hero Area & Live Lead Simulator */}
        <Hero />

        {/* Chronological Day-Timeline of the Problem */}
        <ProblemTimeline />

        {/* Interactive ROI Calculator */}
        <RoiCalculator />

        {/* Industry verticals carousel */}
        <IndustryCarousel />

        {/* 10 Channels Coverage and Integrations Grid */}
        <ChannelsGrid />

        {/* CRM Partners Section */}
        <CrmPartnersSection />

        {/* 3 Step Integration Process */}
        <HowItWorks />

        {/* Transparent outcome-based pricing */}
        <Pricing />

        {/* Competitor comparison matrix */}
        <ComparisonTable />

        {/* Interactive FAQs Accordion */}
        <Faq />

        {/* Founders letter */}
        <FounderNote />
      </main>
    </SmoothScroll>
  );
}
