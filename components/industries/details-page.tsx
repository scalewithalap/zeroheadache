"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import DemoCallsModal from "@/components/demo-calls/demo-calls-modal";
import {
  XCircle,
  CalendarClock,
  Headphones,
  ChevronRight,
  CircleCheckBig,
  Waves,
  Droplets,
  ArrowUpLeft,
  Headset,
  Warehouse,
  HardHat,
  Truck,
  TreePine,
} from "lucide-react";
import { IndustryItem, industries } from "@/lib/industries";
import { caseStudies } from "@/lib/case-studies";
import { bookACallFaqs } from "@/lib/faqs";
import { LogoMarquee } from "@/components/shared/logo-marquee";
import { SHOW_CASE_STUDIES } from "@/lib/feature-flags";
import TestimonialsSection from "../testimonials";
import Faq from "../faq";

// Pull the first matching case study for an industry by vertical name.
function caseStudyFor(industry: IndustryItem) {
  return caseStudies.find(
    (c) =>
      c.vertical
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") === industry.id,
  );
}

const industryIcons: Record<string, React.ReactNode> = {
  "foundation-repair": <HardHat className="w-4 h-4 shrink-0" />,
  "basement-waterproofing": <Droplets className="w-4 h-4 shrink-0" />,
  "packers-movers": <Truck className="w-4 h-4 shrink-0" />,
  "tree-services": <TreePine className="w-4 h-4 shrink-0" />,
  "garage-door-repair": <Warehouse className="w-4 h-4 shrink-0" />,
  "pool-services": <Waves className="w-4 h-4 shrink-0" />,
};

function AnimatedSection({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function IndustryPageContent({
  industry,
}: {
  industry: IndustryItem;
}) {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const caseStudy = caseStudyFor(industry);
  const otherIndustries = industries.filter((ind) => ind.id !== industry.id);

  return (
    <main className="overflow-hidden flex flex-col w-full relative pt-17 md:pt-32 bg-bg">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
      </div>

      {/* Split hero: text left, image right */}
      <section className="relative z-10 w-full max-w-7xl mx-auto mb-8.5 md:mb-18 px-2 md:px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="order-2 md:order-1"
          >
            {/* Breadcrumb */}
            <div className="flex justify-center md:justify-start items-center gap-2 mb-3.5 sm:mb-5 leading-none">
              <Link
                href="/industries"
                className="flex items-center gap-1 text-xs md:text-sm font-sans font-semibold uppercase tracking-wider text-brand hover:text-accent"
              >
                <ArrowUpLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />{" "}
                All industries
              </Link>
              <span className="text-xs md:text-sm font-sans font-semibold uppercase tracking-wider text-muted/70">
                /
              </span>
              <span className="text-xs md:text-sm font-sans font-semibold uppercase tracking-wider text-muted">
                {industry.name}
              </span>
            </div>
            {/* Headline: the trade-specific pain line, not a template */}
            <h1 className="ml-1 md:ml-0 text-center md:text-left italic text-[40px] md:text-7xl text-main mb-3 leading-9.5 md:leading-none tracking-tight">
              The Best AI Front Desk for{" "}
              <span className="text-gradient-underline">{industry.name}.</span>
            </h1>
            {/* Payoff subhead */}
            <p className="text-base text-center md:text-left sm:text-lg md:text-xl text-muted font-medium mb-6 leading-tight md:leading-snug">
              {industry.tagline} Our AI{" "}
              <span>
                {industry.outcome.charAt(0).toLowerCase() +
                  industry.outcome.slice(1)}
              </span>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2.5 md:gap-3.5">
              <Link
                href="/book-a-call"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-sm sm:text-base md:text-lg px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:border-accent hover:bg-accent hover:-translate-y-0.5 group cursor-pointer text-center"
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-transparent border-2 border-brand hover:border-accent hover:text-accent text-brand font-semibold text-sm sm:text-base md:text-lg px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer text-center"
              >
                <Headphones
                  size={18}
                  className="sm:w-5 sm:h-5"
                  strokeWidth={2.5}
                />
                <span className="mt-px">Hear the AI in Action</span>
              </button>
            </div>

            {/* Mobile Only Partner Logo Marquee */}
            <div className="block md:hidden pt-6">
              <LogoMarquee className="pt-3" />
            </div>
          </motion.div>

          {/* Right: image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative w-full aspect-16/10 sm:aspect-4/3 rounded-2xl sm:rounded-3xl overflow-hidden border border-border shadow-lg order-1 md:order-2"
          >
            <Image
              src={industry.image}
              alt={industry.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-10 bg-white/10 backdrop-blur-md border border-white/20 leading-none px-3.5 py-1 md:px-4 md:py-1.5 rounded-xl sm:rounded-2xl text-yellow-300 md:text-yellow-200">
              <span className="text-xs sm:text-sm md:text-base font-semibold tracking-wide">
                {industry.subtitle}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Body */}
      <section className="relative z-10 w-full bg-surface pt-10 md:pt-16 pb-12 md:pb-18">
        <div className="max-w-7xl mx-auto px-2 md:px-0">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
            {/* Main column */}
            <div className="md:col-span-8 space-y-6 sm:space-y-8">
              {/* Real-world impact with numbers (toggleable) */}
              {(() => {
                if (!SHOW_CASE_STUDIES || !caseStudy) return null;
                return (
                  <>
                    <AnimatedSection>
                      <div className="relative overflow-hidden bg-linear-to-br from-surface to-bg border border-border p-5 sm:p-7 md:p-9 rounded-2xl sm:rounded-3xl shadow-md space-y-3 md:space-y-5">
                        <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-brand opacity-5 blur-[80px] glow-orb" />
                        <div className="flex items-center gap-3">
                          <div className="p-2 sm:p-2.5 rounded-lg bg-accent/3 text-accent border border-accent/25 shrink-0">
                            <caseStudy.icon className="w-4.25 h-4.25 sm:w-5 sm:h-5" />
                          </div>
                          <div className="flex flex-col gap-0.5 sm:gap-1 justify-center">
                            <span className="text-sm md:text-base uppercase font-bold tracking-wide text-accent leading-none">
                              Proven Results
                            </span>
                            <span className="text-xs md:text-sm text-muted font-medium leading-none">
                              From a {industry.name.toLowerCase()} business.
                            </span>
                          </div>
                        </div>

                        <p className="text-lg md:text-xl text-main leading-tight md:leading-snug font-medium italic flex flex-col gap-2.5">
                          "{caseStudy.quote}"
                          <span className="text-sm md:text-base text-muted font-medium not-italic">
                            — {caseStudy.author}, {caseStudy.client}
                          </span>
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-4 border-t border-border">
                          <div>
                            <div className="text-2xl md:text-3xl font-bold text-brand font-serif">
                              {caseStudy.results.appointments}
                            </div>
                            <div className="text-xs md:text-sm text-muted font-medium uppercase">
                              Within {caseStudy.results.duration}
                            </div>
                          </div>
                          <div>
                            <div className="text-2xl md:text-3xl font-bold text-brand font-serif">
                              {caseStudy.results.responseTime}
                            </div>
                            <div className="text-xs md:text-sm text-muted font-medium uppercase">
                              Response Time
                            </div>
                          </div>
                          <div>
                            <div className="text-2xl md:text-3xl font-bold text-brand font-serif">
                              {caseStudy.results.answerRate}
                            </div>
                            <div className="text-xs md:text-sm text-muted font-medium uppercase">
                              Calls Answered
                            </div>
                          </div>
                          <div>
                            <div className="text-2xl md:text-3xl font-bold text-brand font-serif">
                              {caseStudy.results.recoveredRevenue}
                            </div>
                            <div className="text-xs md:text-sm text-muted font-medium uppercase">
                              Revenue Recovered
                            </div>
                          </div>
                        </div>
                      </div>
                    </AnimatedSection>

                    <AnimatedSection>
                      <h2 className="text-3xl text-brand mb-1.5 md:mb-3">
                        Before & After with{" "}
                        <span className="hidden md:inline">Zero Headache</span>
                        <span className="inline md:hidden">ZH's AI</span>
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="rounded-xl sm:rounded-2xl border border-accent/20 bg-accent/5 p-4 sm:p-6 shadow-md">
                          <div className="flex items-center gap-2 mb-1.25 md:mb-2">
                            <XCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-accent shrink-0" />
                            <span className="text-sm md:text-base font-bold uppercase tracking-wider text-accent mt-px">
                              The Problem
                            </span>
                          </div>
                          <p className="text-sm sm:text-base md:text-lg text-main font-medium leading-tight sm:leading-snug">
                            {caseStudy.leak}
                          </p>
                        </div>
                        <div className="rounded-xl sm:rounded-2xl border border-success-dark/20 bg-success-dark/5 p-4 sm:p-6 shadow-md">
                          <div className="flex items-center gap-2 mb-1.25 md:mb-2">
                            <CircleCheckBig className="w-3.5 h-3.5 md:w-4 md:h-4 text-success-dark shrink-0" />
                            <span className="text-sm md:text-base font-bold uppercase tracking-wider mt-px text-success-dark">
                              The Solution
                            </span>
                          </div>
                          <p className="text-sm sm:text-base md:text-lg text-main font-medium leading-tight sm:leading-snug">
                            {caseStudy.action}
                          </p>
                        </div>
                      </div>
                    </AnimatedSection>
                  </>
                );
              })()}

              {/* Three examples of qualifying questions */}
              <AnimatedSection>
                <h2 className="text-3xl text-brand mb-0.5 leading-tight md:leading-snug">
                  Qualifying Questions Our AI Asks
                </h2>
                <p className="text-sm md:text-base text-muted font-medium mb-4 sm:mb-6 leading-tight sm:leading-snug">
                  The agent qualifies the leads against your rules, nothing
                  more. Don't worry, you'll approve every one.
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {industry.questions.slice(0, 3).map((question, idx) => (
                    <div
                      key={idx}
                      className="flex gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-surface border border-border shadow-xs hover:border-brand/30 transition-all duration-300"
                    >
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-bold text-sm bg-brand/10 text-brand shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-base md:text-lg text-main leading-tight sm:leading-snug font-medium italic flex items-center">
                        "{question}"
                      </p>
                    </div>
                  ))}
                </div>
                <div className="relative overflow-hidden bg-linear-to-tr from-bg to-surface border border-border py-5 px-6 sm:py-8 sm:px-12 rounded-2xl sm:rounded-3xl mt-4 md:mt-8 flex flex-col justify-between gap-2.5 md:gap-4 shadow-md">
                  <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-brand opacity-5 blur-[80px] glow-orb" />
                  <h3 className="text-3xl md:text-5xl text-main leading-8.5 md:leading-12 italic font-bold tracking-tight">
                    {industry.headlinePrefix}{" "}
                    <span className="text-gradient">
                      {industry.headlineHighlight}
                    </span>
                  </h3>
                  <p className="text-base md:text-xl text-muted font-medium leading-tight sm:leading-snug">
                    Don't see your exact industry? Tell us how your business
                    works, and we'll let you know if a custom build makes sense.
                  </p>

                  <Link
                    href="/contact"
                    className="mt-1 md:mt-1.5 inline-flex w-fit items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-5 py-2.5 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-sm hover:shadow-md text-sm sm:text-base shrink-0 relative z-10 cursor-pointer"
                  >
                    Contact Us
                    <Headset className="w-4 h-4" strokeWidth={2.25} />
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            {/* Sticky sidebar */}
            <aside className="md:col-span-4 space-y-5">
              <div className="bg-surface border border-border rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xs space-y-3">
                <h4 className="text-3xl text-brand mb-1.5 leading-tight md:leading-snug">
                  Other Industries
                </h4>
                <div className="space-y-2 max-h-fit overflow-y-auto">
                  {otherIndustries.map((ind) => (
                    <Link
                      key={ind.id}
                      href={`/industries/${ind.id}`}
                      className="flex items-center justify-between p-2.5 md:p-3 rounded-xl bg-bg/70 border border-border hover:border-brand/35 hover:bg-bg transition-all duration-200 group gap-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-brand/5 flex items-center justify-center text-brand shrink-0 group-hover:bg-brand/10 transition-all duration-200">
                          {industryIcons[ind.id]}
                        </div>
                        <div className="flex flex-col gap-0.75">
                          <span className="text-sm md:text-base font-semibold text-main group-hover:text-brand transition-colors block leading-none">
                            {ind.name}
                          </span>
                          <span className="text-xs text-muted font-medium leading-none">
                            {ind.subtitle}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted/60 group-hover:text-brand transition-all duration-200 group-hover:translate-x-0.5 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection className="bg-bg" />

      {/* ─── FAQ Section ─── */}
      <Faq className="bg-surface" faqs={bookACallFaqs} />

      {/* Demo Calls Modal */}
      <DemoCallsModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        initialIndustryId={industry.id}
      />
    </main>
  );
}
