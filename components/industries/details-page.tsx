"use client";

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  XCircle,
  CalendarClock,
  ChevronRight,
  CircleCheckBig,
  HeartPlus,
  Sparkles,
  Home,
  Wind,
  Zap,
  Bug,
  Sun,
  ShieldCheck,
  Droplets,
  Scale,
  ArrowUpLeft,
  Headset,
  Stethoscope,
  Building2,
} from "lucide-react";
import { IndustryItem, industries } from "@/lib/industries";
import { caseStudies } from "@/lib/case-studies";
import { bookACallFaqs } from "@/lib/faqs";
import TestimonialsSection from "../testimonials";
import Faq from "../faq";

// Pull the first matching case study for an industry by vertical name.
function caseStudyFor(industry: IndustryItem) {
  return caseStudies.find(
    (c) => c.vertical.toLowerCase().replace(" ", "-") === industry.id,
  );
}

const industryIcons: Record<string, React.ReactNode> = {
  "weight-loss": <HeartPlus className="w-4 h-4 shrink-0" />,
  "med-spas": <Sparkles className="w-4 h-4 shrink-0" />,
  "home-care": <Home className="w-4 h-4 shrink-0" />,
  hvac: <Wind className="w-4 h-4 shrink-0" />,
  electrical: <Zap className="w-4 h-4 shrink-0" />,
  "pest-control": <Bug className="w-4 h-4 shrink-0" />,
  solar: <Sun className="w-4 h-4 shrink-0" />,
  roofing: <ShieldCheck className="w-4 h-4 shrink-0" />,
  plumbing: <Droplets className="w-4 h-4 shrink-0" />,
  "law-firms": <Scale className="w-4 h-4 shrink-0" />,
  dental: <Stethoscope className="w-4 h-4 shrink-0" />,
  realtors: <Building2 className="w-4 h-4 shrink-0" />,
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
  const caseStudy = caseStudyFor(industry);
  const otherIndustries = industries.filter((ind) => ind.id !== industry.id);

  return (
    <main className="overflow-hidden flex flex-col w-full relative pt-22 md:pt-32 bg-bg">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
      </div>

      {/* Split hero: text left, image right */}
      <section className="relative z-10 w-full max-w-7xl mx-auto mb-9 md:mb-18">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-5 leading-none">
              <Link
                href="/industries"
                className="flex items-center gap-1 text-xs md:text-sm font-sans font-semibold uppercase tracking-wider text-brand hover:text-accent"
              >
                <ArrowUpLeft className="w-4 h-4 shrink-0" /> All industries
              </Link>
              <span className="text-xs md:text-sm font-sans font-semibold uppercase tracking-wider text-muted/70">
                /
              </span>
              <span className="text-xs md:text-sm font-sans font-semibold uppercase tracking-wider text-muted">
                {industry.name}
              </span>
            </div>
            {/* Headline: the trade-specific pain line, not a template */}
            <h1 className="italic text-5xl sm:text-6xl md:text-7xl font-serif text-main mb-5 leading-[1.05] tracking-tight">
              The Best AI Front Desk for{" "}
              <span className="text-gradient-underline">{industry.name}.</span>
            </h1>
            {/* Payoff subhead */}
            <p className="text-lg md:text-xl text-muted font-medium mb-8">
              {industry.tagline} Our AI{" "}
              <span>
                {industry.outcome.charAt(0).toLowerCase() +
                  industry.outcome.slice(1)}
              </span>
            </p>
            <Link
              href="/book-a-call"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-6 py-3 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-md hover:shadow-lg text-base md:text-lg cursor-pointer"
            >
              Book a Free Audit
              <CalendarClock className="w-4 h-4" strokeWidth={2.25} />
            </Link>
          </motion.div>

          {/* Right: image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative w-full aspect-4/3 md:aspect-4/3 rounded-3xl overflow-hidden border border-border shadow-lg"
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
            <div className="absolute bottom-5 left-5 z-10 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-2xl text-white">
              <span className="text-sm md:text-base font-semibold tracking-wide">
                {industry.subtitle}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Body */}
      <section className="relative z-10 w-full bg-surface pt-6 md:pt-12 pb-9 md:pb-18">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            {/* Main column */}
            <div className="md:col-span-8 space-y-8">
              {/* Real-world impact with numbers */}
              {caseStudy && (
                <AnimatedSection>
                  <div className="relative overflow-hidden bg-linear-to-br from-surface to-bg border border-border p-7 md:p-9 rounded-3xl shadow-md space-y-5">
                    <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-brand opacity-5 blur-[80px]" />
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-accent/3 text-accent border border-accent/25">
                        <caseStudy.icon className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col gap-1 justify-center">
                        <span className="text-sm md:text-base uppercase font-bold tracking-wide text-accent leading-none">
                          Proven Results
                        </span>
                        <span className="text-xs md:text-sm text-muted font-medium leading-none">
                          From a {industry.name.toLowerCase()} business.
                        </span>
                      </div>
                    </div>

                    <p className="text-lg md:text-xl text-main leading-snug font-medium italic flex flex-col gap-2.5">
                      "{caseStudy.quote}"
                      <span className="text-sm md:text-lg text-muted font-medium">
                        - {caseStudy.author}, {caseStudy.client}
                      </span>
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-border">
                      <div>
                        <div className="text-xl md:text-3xl font-serif font-bold text-brand">
                          {caseStudy.results.appointments}
                        </div>
                        <div className="text-xs md:text-sm text-muted font-medium uppercase">
                          Within {caseStudy.results.duration}
                        </div>
                      </div>
                      <div className="md:ml-5">
                        <div className="text-xl md:text-3xl font-serif font-bold text-brand">
                          {caseStudy.results.responseTime}
                        </div>
                        <div className="text-xs md:text-sm text-muted font-medium uppercase">
                          Response Time
                        </div>
                      </div>
                      <div className="md:ml-2.5">
                        <div className="text-xl md:text-3xl font-serif font-bold text-brand">
                          {caseStudy.results.answerRate}
                        </div>
                        <div className="text-xs md:text-sm text-muted font-medium uppercase">
                          Calls Answered
                        </div>
                      </div>
                      <div>
                        <div className="text-xl md:text-3xl font-serif font-bold text-brand">
                          {caseStudy.results.recoveredRevenue}
                        </div>
                        <div className="text-xs md:text-sm text-muted font-medium uppercase">
                          Revenue Recovered
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              )}

              {/* Before / After, pulled from the matching case study */}
              {caseStudy && (
                <AnimatedSection>
                  <h2 className="text-2xl md:text-3xl font-serif text-main mb-3">
                    Before & After with Zero Headache
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-2xl border border-accent/20 bg-accent/5 p-6 shadow-md">
                      <div className="flex items-center gap-2 mb-3">
                        <XCircle className="w-4 h-4 text-accent" />
                        <span className="text-sm md:text-base font-bold uppercase tracking-wider text-accent">
                          The Problem
                        </span>
                      </div>
                      <p className="text-base md:text-lg text-main font-medium leading-snug">
                        {caseStudy.leak}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-success-dark/20 bg-success-dark/5 p-6 shadow-md">
                      <div className="flex items-center gap-2 mb-3">
                        <CircleCheckBig className="w-4 h-4 text-success-dark" />
                        <span className="text-base font-bold uppercase tracking-wider text-success-dark">
                          The Solution
                        </span>
                      </div>
                      <p className="text-base md:text-lg text-main font-medium leading-snug">
                        {caseStudy.action}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              )}

              {/* Three examples of qualifying questions */}
              <AnimatedSection>
                <h2 className="text-2xl md:text-3xl font-serif text-main mb-1">
                  Questions AI Asks (You approve every one.)
                </h2>
                <p className="text-sm md:text-base text-muted font-medium mb-6">
                  The agent qualifies the lead against your rules, nothing more.
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {industry.questions.slice(0, 3).map((question, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 p-5 rounded-2xl bg-surface border border-border shadow-xs hover:border-brand/30 transition-all duration-300"
                    >
                      <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm bg-brand/10 text-brand shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-base md:text-lg text-main leading-snug font-medium italic flex items-center">
                        "{question}"
                      </p>
                    </div>
                  ))}
                </div>
                <div className="relative overflow-hidden bg-linear-to-tr from-bg to-surface border border-border py-8 px-12 rounded-3xl mt-8 flex flex-col justify-between gap-4.5 shadow-md">
                  <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-brand opacity-5 blur-[80px]" />
                  <h3 className="text-xl md:text-[40px] font-serif text-main leading-tight md:leading-12 italic font-bold tracking-tight">
                    {industry.headlinePrefix}{" "}
                    <span className="text-gradient">
                      {industry.headlineHighlight}
                    </span>
                  </h3>
                  <p className="text-md md:text-xl text-muted font-medium leading-snug">
                    Don't see your exact industry? Tell us how your business
                    works, and we'll let you know if a custom build makes sense.
                  </p>

                  <Link
                    href="/contact"
                    className="inline-flex w-fit items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-5 py-2.5 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-sm hover:shadow-md text-base shrink-0 relative z-10 cursor-pointer"
                  >
                    Contact Us
                    <Headset className="w-4 h-4" strokeWidth={2.25} />
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            {/* Sticky sidebar */}
            <aside className="md:col-span-4 space-y-5">
              <div className="bg-surface border border-border rounded-3xl p-6 shadow-xs space-y-3">
                <h4 className="text-2xl md:text-3xl font-serif text-main mb-2">
                  Other Industries
                </h4>
                <div className="space-y-1.5 max-h-fit overflow-y-auto pr-1">
                  {otherIndustries.map((ind) => (
                    <Link
                      key={ind.id}
                      href={`/industries/${ind.id}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-bg/70 border border-border hover:border-brand/35 hover:bg-bg transition-all duration-200 group gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-brand/5 flex items-center justify-center text-brand shrink-0 group-hover:bg-brand/10 transition-all duration-200">
                          {industryIcons[ind.id]}
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm md:text-base font-semibold text-main group-hover:text-brand transition-colors block">
                            {ind.name}
                          </span>
                          <span className="text-xs text-muted font-medium">
                            {ind.subtitle}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted/60 group-hover:text-brand transition-all duration-200 group-hover:translate-x-0.5 shrink-0" />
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
    </main>
  );
}
