"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import DemoCallsModal from "@/components/demo-calls/demo-calls-modal";
import { CalendarClock, Headphones } from "lucide-react";
import TestimonialsSection from "@/components/testimonials";
import FounderNote from "@/components/founder";
import Faq from "@/components/faq";
import { solutionsFaqs } from "@/lib/faqs";

import { TrustLine } from "@/components/shared/trust-line";
import { LogoMarquee } from "@/components/shared/logo-marquee";
import { SpeedToLeadSystem } from "@/components/solutions/speed-to-lead-section";
import { ReceptionistSystem } from "@/components/solutions/receptionist-system-section";
import { OutboundSystem } from "@/components/solutions/outbound-system-section";

export default function SolutionsContent() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, []);

  return (
    <main className="min-h-screen bg-bg relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative z-10 pt-22 md:pt-32">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="text-center mx-auto max-w-7xl relative px-2 md:px-0 pb-7 md:pb-9">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Our Solutions & AI Systems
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
            className="ml-2 text-[45px] sm:text-[67.5px] md:text-[90px] font-serif text-main leading-12.5 sm:leading-tight md:leading-25 tracking-tight md:tracking-[-3.5px] mb-3 md:mb-4 italic mx-auto"
          >
            One Agent, Three Jobs.
            <br />
            <span className="text-gradient-underline">Better than Humans.</span>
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
            className="text-base sm:text-lg md:text-xl text-main font-medium mx-auto max-w-3xl leading-tight md:leading-snug md:px-4"
          >
            <span className="block sm:hidden">
              An AI front desk that answers calls, texts, and messages 24/7,
              books jobs into your calendar & CRM, and follows up with leads who
              went quiet.
            </span>
            <span className="hidden sm:inline">
              Zero Headache is an AI front desk that answers calls, texts, and
              messages 24/7. It qualifies leads, books jobs into your calendar &
              CRM, follows up with leads who went quiet, recovers no-shows,
              sends reminders, and requests reviews.
            </span>
          </motion.p>

          <TrustLine className="py-6 md:py-8" />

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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.35 }}
          >
            <LogoMarquee className="pt-8.5 md:pt-10.5 relative z-10" />
          </motion.div>
        </div>
      </section>

      <SpeedToLeadSystem />
      <ReceptionistSystem />
      <OutboundSystem />

      {/* Testimonials */}
      <TestimonialsSection className="bg-surface" />

      {/* ─── Founder Note Section ─── */}
      <FounderNote />

      {/* Interactive FAQs Accordion */}
      <Faq faqs={solutionsFaqs} className="bg-surface mt-0" />

      {/* Demo Calls Modal */}
      <DemoCallsModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </main>
  );
}
