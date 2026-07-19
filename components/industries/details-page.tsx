"use client";

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  XCircle,
  CalendarClock,
  ChevronRight,
  BookOpen,
  CircleCheckBig,
} from "lucide-react";
import { IndustryItem, industries } from "@/lib/industries";
import { caseStudies } from "@/lib/case-studies";
import { bookACallFaqs } from "@/lib/faqs";
import TestimonialsSection from "../testimonials";
import Faq from "../faq";

// Pull the first matching case study for an industry by vertical name.
function caseStudyFor(industry: IndustryItem) {
  return caseStudies.find((c) => c.vertical === industry.name);
}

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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
                For {industry.name}
              </p>
            </div>

            <h1 className="italic text-4xl sm:text-5xl md:text-6xl font-serif text-main mb-5 leading-[1.15] tracking-tight">
              {industry.headlinePrefix}{" "}
              <span className="text-gradient-underline">
                {industry.headlineHighlight}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted font-medium mb-4 leading-relaxed max-w-xl">
              {industry.tagline}
            </p>

            <p className="text-base text-main font-semibold mb-8">
              {industry.subtitle}.
            </p>

            <Link
              href="/book-a-call"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-6 py-3 rounded-full hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-md hover:shadow-lg text-base cursor-pointer"
            >
              Book a call
              <CalendarClock className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Right: image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative w-full aspect-4/3 lg:aspect-square rounded-3xl overflow-hidden border border-border shadow-md"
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
            <div className="absolute bottom-5 left-5 z-10 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-2xl text-white">
              <span className="text-sm font-semibold tracking-wide">
                {industry.name}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Body */}
      <section className="relative z-10 w-full bg-surface py-9 md:py-18">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main column */}
            <div className="lg:col-span-8 space-y-14">
              {/* Before / After, pulled from the matching case study */}
              {caseStudy && (
                <AnimatedSection>
                  <h2 className="text-2xl md:text-3xl font-serif text-main mb-6">
                    The difference
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-accent/20 bg-accent/5 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <XCircle className="w-4 h-4 text-accent" />
                        <span className="text-base font-bold uppercase tracking-wider text-accent">
                          Today (Without Zero Headache)
                        </span>
                      </div>
                      <p className="text-base md:text-lg text-main font-medium leading-snug">
                        {caseStudy.leak}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-success-dark/20 bg-success-dark/5 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <CircleCheckBig className="w-4 h-4 text-success-dark" />
                        <span className="text-base font-bold uppercase tracking-wider text-success-dark">
                          With Zero Headache
                        </span>
                      </div>
                      <p className="text-base md:text-lg text-main font-medium leading-snug">
                        {caseStudy.action}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              )}

              {/* Real-world impact with numbers */}
              {caseStudy && (
                <AnimatedSection>
                  <div className="relative overflow-hidden bg-linear-to-br from-surface to-surface-2 border border-border p-7 md:p-9 rounded-3xl shadow-md space-y-5">
                    <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-brand opacity-5 blur-[80px] pointer-events-none" />
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-brand/10 text-brand">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <span className="text-sm uppercase font-bold tracking-widest text-brand">
                        Real-world impact
                      </span>
                    </div>

                    <p className="text-base md:text-lg text-main leading-relaxed font-medium italic">
                      &ldquo;{caseStudy.quote}&rdquo;
                    </p>
                    <p className="text-sm text-muted font-medium">
                      {caseStudy.author}, {caseStudy.client}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border">
                      <div>
                        <div className="text-lg md:text-xl font-serif font-bold text-brand">
                          {caseStudy.results.appointments}
                        </div>
                        <div className="text-[11px] text-muted font-medium uppercase tracking-wider">
                          Booked
                        </div>
                      </div>
                      <div>
                        <div className="text-lg md:text-xl font-serif font-bold text-brand">
                          {caseStudy.results.responseTime}
                        </div>
                        <div className="text-[11px] text-muted font-medium uppercase tracking-wider">
                          Response
                        </div>
                      </div>
                      <div>
                        <div className="text-lg md:text-xl font-serif font-bold text-brand">
                          {caseStudy.results.answerRate}
                        </div>
                        <div className="text-[11px] text-muted font-medium uppercase tracking-wider">
                          Answered
                        </div>
                      </div>
                      <div>
                        <div className="text-lg md:text-xl font-serif font-bold text-brand">
                          {caseStudy.results.recoveredRevenue}
                        </div>
                        <div className="text-[11px] text-muted font-medium uppercase tracking-wider">
                          Recovered
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              )}

              {/* Three examples of qualifying questions */}
              <AnimatedSection>
                <h2 className="text-2xl md:text-3xl font-serif text-main mb-2">
                  Questions it asks
                </h2>
                <p className="text-sm md:text-base text-muted font-medium mb-6">
                  You approve every one. The agent qualifies the lead against
                  your rules, nothing more.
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
                <p className="text-sm text-muted font-medium mt-4">
                  {industry.outcome}
                </p>
              </AnimatedSection>
            </div>

            {/* Sticky sidebar */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-surface border border-border rounded-3xl p-6 shadow-xs space-y-3">
                <h4 className="text-xl md:text-2xl font-bold tracking-tight text-main">
                  Other Industries
                </h4>
                <div className="space-y-1.5 max-h-fit overflow-y-auto pr-1">
                  {otherIndustries.map((ind) => (
                    <Link
                      key={ind.id}
                      href={`/industries/${ind.id}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-bg border border-border hover:border-brand/35 hover:bg-surface-2/40 transition-all duration-200 group"
                    >
                      <div>
                        <span className="text-sm font-semibold text-main group-hover:text-brand transition-colors block">
                          {ind.name}
                        </span>
                        <span className="text-xs text-muted font-medium">
                          {ind.subtitle}
                        </span>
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
