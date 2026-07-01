import React from "react";
import SmoothScroll from "../components/SmoothScroll";
import Navbar from "../components/Header";
import Hero from "../components/Hero";
import ChannelsGrid from "../components/ChannelsGrid";
import ProblemTimeline from "../components/ProblemTimeline";
import HowItWorks from "../components/HowItWorks";
import RoiCalculator from "../components/RoiCalculator";
import IndustryCarousel from "../components/IndustryCarousel";
import ComparisonGrid from "../components/ComparisonGrid";
import Pricing from "../components/Pricing";
import FounderNote from "../components/FounderNote";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import CrmPartnersSection from "@/components/CrmPartnersSection";

export default function Home() {
  return (
    <SmoothScroll>
      {/* Floating navigation bar */}
      <Navbar />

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

        {/* Transparent outcome-based pricing */}
        <Pricing />
        
        {/* 3 Step Integration Process */}
        <HowItWorks />

        {/* Competitor comparison matrix */}
        <ComparisonGrid />

        {/* Interactive FAQs Accordion */}
        <Faq />

        {/* Founders letter */}
        <FounderNote />
      </main>

      {/* Footer and Final CTA */}
      <Footer />
    </SmoothScroll>
  );
}
