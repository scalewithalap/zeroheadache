import React from "react";
import SmoothScroll from "../components/shared/smooth-scroll";
import Hero from "../components/hero";
import ChannelsGrid from "../components/channels";
import ProblemTimeline from "../components/problem";
import HowItWorks from "../components/how-it-works";
import RoiCalculator from "../components/roi-calculator";
import IndustryCarousel from "../components/industries";
import ComparisonTable from "../components/comparison";
import Faq from "../components/faq";
import CrmPartnersSection from "@/components/crms";
import FounderNote from "@/components/founder";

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

        {/* 4 Step Integration Process */}
        <HowItWorks />

        {/* 10 Channels Coverage and Integrations Grid */}
        <ChannelsGrid />

        {/* CRM Partners Section */}
        <CrmPartnersSection />

        {/* Competitor comparison matrix */}
        <ComparisonTable />

        {/* Interactive FAQs Accordion */}
        <Faq />

        <FounderNote />
      </main>
    </SmoothScroll>
  );
}
