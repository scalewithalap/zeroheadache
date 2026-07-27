"use client";

import { motion } from "motion/react";
import { CalendarClock } from "lucide-react";
import { TrustLine } from "@/components/shared/trust-line";
import Link from "next/link";
import TestimonialsSection from "@/components/testimonials";
import Faq from "@/components/faq";
import { caseStudiesFaqs } from "@/lib/faqs";
import UseCases from "@/components/use-cases";
import { LogoMarquee } from "@/components/shared/logo-marquee";
import CaseStudiesCard from "@/components/case-studies/card";

export default function CaseStudiesContent() {
  return (
    <main className="min-h-screen flex flex-col w-full relative bg-bg overflow-hidden items-center z-10">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
      </div>
      {/* Hero Section */}
      <section className="relative flex flex-col items-center pt-22 pb-8 md:pb-16 md:pt-32 mx-auto max-w-7xl w-full">
        <div className="relative flex flex-col items-center justify-center">
          <div className="w-full flex flex-col items-center text-center pb-6 md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-brand">
                Real deployments, real numbers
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
              Real Businesses.{" "}
              <span className="text-gradient-underline">
                Backed by Numbers.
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
              className="text-base sm:text-lg md:text-xl text-main font-medium mx-auto max-w-4xl leading-tight md:leading-snug mb-7"
            >
              <span className="block sm:hidden">
                See how our AI answers after-hours inquiries and books qualified appointments directly into our clients' calendars & CRMs.
              </span>
              <span className="hidden sm:inline">
                See how our AI answers after-hours inquiries and books qualified
                appointments directly into our clients' calendars and CRMs.{" "}
                <br className="hidden md:inline" />
                Every figure below is the revenue recovered by responding
                before the competitor did, tracked from the day each agent went
                live.
              </span>
            </motion.p>

            <TrustLine className="py-6 md:py-8" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mx-auto pt-1 md:pt-2"
            >
              <Link
                href="/book-a-call"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-5 py-2.5 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-md hover:shadow-lg group text-base md:text-lg text-center cursor-pointer"
              >
                Book a Discovery Call
                <CalendarClock className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Case Studies cards list */}
          <CaseStudiesCard />
        </div>
      </section>

      {/* Use Cases (AI Systems) */}
      <UseCases />

      <LogoMarquee className="pb-7.5 md:pb-15 bg-surface" />

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-bg" />

      {/* ─── FAQ Section ─── */}
      <Faq className="bg-surface" faqs={caseStudiesFaqs} />
    </main>
  );
}
