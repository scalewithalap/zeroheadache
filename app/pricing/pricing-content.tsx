"use client";

import React, { useState } from "react";
import { CalendarClock, Headphones } from "lucide-react";
import DemoCallsModal from "@/components/demo-calls/demo-calls-modal";
import Pricing from "@/components/pricing";
import { motion } from "motion/react";
import Link from "next/link";
import { TrustLine } from "@/components/shared/trust-line";
import { pricingFaqs } from "@/lib/faqs";
import TestimonialsSection from "@/components/testimonials";
import { FOUNDING_MODE_DEACTIVE } from "@/lib/feature-flags";
import Faq from "@/components/faq";
import FounderNote from "@/components/founder";
import RoiCalculator from "@/components/roi-calculator";
import { LogoMarquee } from "@/components/shared/logo-marquee";
import CurvedLoop from "@/components/shared/curved-text-marquee";
import FoundingOffer from "@/components/founding-offer";

export default function PricingContent() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  return (
    <main className="min-h-screen bg-bg relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative z-10 pt-25 md:pt-30 pb-5 md:pb-10 px-2 md:px-0">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto max-w-7xl relative z-10 pb-5 md:pb-10">
          <div className="text-center mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm md:text-base font-sans font-medium uppercase tracking-wider md:tracking-widest text-brand">
                One flat rate. Simple pricing.
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 1,
                delay: 0.2,
                type: "spring",
                bounce: 0.3,
              }}
              className="ml-2 text-[42px] sm:text-6xl md:text-8xl font-serif text-main leading-11.5 sm:leading-tight md:leading-25 tracking-tight md:tracking-[-3.5px] mb-2 md:mb-4 italic mx-auto"
            >
              Pay for Booked Jobs.
              <span className="hidden md:inline">
                <br />
              </span>
              <br className="inline md:hidden" />
              <span className="text-gradient-underline">
                Not Unanswered Calls.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.2,
                type: "spring",
                bounce: 0.3,
              }}
              className="text-base sm:text-lg md:text-xl text-main font-medium mx-auto max-w-4xl leading-tight md:leading-snug md:px-12"
            >
              <span className="block sm:hidden">
                No per-minute charges, per-text fees, or software seats. One
                flat monthly price including booked jobs & conversations.
              </span>
              <span className="hidden sm:inline">
                No per-minute charges. No per-text fees. No software seats. One
                flat monthly price that includes a set number of bookings and
                conversations. <br className="hidden md:inline" />
                You pay for results. You do not pay for the phone ringing.
              </span>
            </motion.p>

            <TrustLine className="py-5.5 md:py-7.5" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-2.5 md:gap-3.5 px-4"
            >
              <Link
                href="/book-a-call"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-base sm:text-lg md:text-xl px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:border-accent hover:bg-accent hover:-translate-y-0.5 group cursor-pointer text-center"
              >
                <span className="mt-px">Book a Free Audit</span>
                <CalendarClock
                  size={18}
                  className="sm:w-5 sm:h-5"
                  strokeWidth={2.5}
                />
              </Link>
              <button
                onClick={() => setIsDemoModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-transparent border-2 border-brand hover:border-accent hover:text-accent text-brand font-semibold text-base sm:text-lg md:text-xl px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer text-center"
              >
                <Headphones
                  size={18}
                  className="sm:w-5 sm:h-5"
                  strokeWidth={2.5}
                />
                <span className="mt-px">Hear the AI in Action</span>
              </button>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.35 }}
          >
            <LogoMarquee className="pt-8 md:pt-10 relative z-10" />
          </motion.div>

          {/* Pricing Section */}
          <Pricing />
        </div>
      </section>

      {!FOUNDING_MODE_DEACTIVE ? (
        <>
          {/* Founding Offer */}
          <FoundingOffer className="bg-bg" />

          {/* Interactive ROI Calculator */}
          <RoiCalculator className="py-12 md:py-18 bg-surface" />
        </>
      ) : (
        <>
          {/* Interactive ROI Calculator */}
          <RoiCalculator className="py-12 md:py-18 bg-surface md:-mb-8" />
          <CurvedLoop
            marqueeText="STOP LOSING REVENUE TO COMPETITORS ✦ NEVER MISS ANOTHER LEAD ✦ BOOK APPOINTMENTS 24/7 WITH AI ✦ TURN MISSED CALLS INTO REVENUE ✦ "
            speed={1}
            curveAmount={500}
            interactive={false}
            className="text-brand font-sans tracking-tight"
            containerClassName="bg-surface"
          />

          {/* ─── Testimonials Section ─── */}
          <TestimonialsSection className="bg-surface -mt-13 md:-mt-54" />
        </>
      )}

      {/* ─── Founder Note Section ─── */}
      <FounderNote />

      {/* FAQs Section */}
      <Faq className="bg-surface" faqs={pricingFaqs} />

      {/* Demo Calls Modal */}
      <DemoCallsModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </main>
  );
}
