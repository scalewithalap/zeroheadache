"use client";

import React from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { CalendarClock } from "lucide-react";
import TestimonialsSection from "@/components/testimonials";
import FounderNote from "@/components/founder";
import Faq from "@/components/faq";
import { solutionsFaqs } from "@/lib/faqs";
import {
  SpeedToLeadSystem,
  ReceptionistSystem,
  OutboundSystem,
} from "@/components/solutions/visuals";
import { TrustLine } from "@/components/shared/trust-line";
import { LogoMarquee } from "@/components/shared/logo-marquee";

export default function SolutionsContent() {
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

        <div className="text-center mx-auto max-w-7xl relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4 md:mb-6"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Our Solutions & AI Systems
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)", scale: 0.95 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.2,
              type: "spring",
              bounce: 0.3,
            }}
            className="text-5xl sm:text-6xl md:text-8xl font-serif text-main leading-12.5 sm:leading-tight md:leading-25 tracking-tight md:tracking-[-3.5px] mb-3 md:mb-6 italic mx-auto"
          >
            One Agent, Three Jobs.
            <br />
            <span className="text-gradient-underline">
              Done Better than Humans.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 1,
              delay: 0.2,
              type: "spring",
              bounce: 0.3,
            }}
            className="text-base sm:text-lg md:text-xl text-main font-medium mx-auto max-w-4xl leading-tight md:leading-snug"
          >
            <span className="block sm:hidden">
              One AI agent that captures leads across every channel, answers
              every call, and books straight into your calendar & CRM 24/7.
            </span>
            <span className="hidden sm:inline">
              Zero Headache is one AI agent that captures leads across every
              channel, answers every call, and follows up with the ones who went
              quiet. <br className="hidden md:inline" />
              It runs 24/7, books straight into your CRM, and never sends a
              customer to voicemail.
            </span>
          </motion.p>

          <TrustLine className="py-6 md:py-8" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mx-auto pt-1.5 md:pt-3"
          >
            <Link
              href="/book-a-call"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-5 py-2.5 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-md hover:shadow-lg group text-base md:text-lg text-center cursor-pointer"
            >
              Book a Call
              <CalendarClock className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.35 }}
          >
            <LogoMarquee className="pt-6 md:pt-12 pb-4 md:pb-8 relative z-10" />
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
    </main>
  );
}
