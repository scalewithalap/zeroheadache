"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  CircleCheckBig,
  ExternalLink,
  ArrowRight,
  Headphones,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import DemoCallsModal from "@/components/demo-calls/demo-calls-modal";

import { industries } from "@/lib/industries";
import { caseStudies } from "@/lib/case-studies";

export default function IndustryCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const currentIndustry = industries[activeIdx];
  const caseStudy = caseStudies.find(
    (c) => c.vertical.toLowerCase().replaceAll(" ", "-") === currentIndustry.id,
  );

  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.6;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      className="py-12 md:py-18 bg-surface relative overflow-hidden w-full px-2 md:px-0"
      id="industries"
    >
      <div className="mx-auto max-w-7xl w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-4 md:mb-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Built for your industry
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl sm:text-5xl md:text-6xl text-main mb-2.5 md:mb-3.5 leading-9.5 md:leading-none ml-2 tracking-[-0.5]"
          >
            Trained on{" "}
            <span className="text-gradient-underline">
              How Your Customers Actually Buy.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-6xl md:px-10"
          >
            Your business is not generic, and your AI should not be either. We
            train it on your industry's exact questions, emergencies, and
            booking logic, not a one-size script. If your average job is more
            than <span className="font-semibold text-main">$500</span>, this
            pays for itself with less than 5 bookings.
          </motion.p>
        </div>

        {/* Horizontal Tabs Selector Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative max-w-7xl mx-auto mb-4 px-7.75 md:px-10 lg:px-0"
        >
          {/* Left Arrow Button */}
          <button
            onClick={() => scroll("left")}
            className="flex lg:hidden absolute left-0 top-[3.25px] md:top-[5.5px] z-10 p-1 md:p-1.5 rounded-full border border-border bg-surface hover:bg-surface-2/50 text-main shadow-xs transition-all cursor-pointer items-center justify-center size-7 md:size-8"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4 md:w-4.5 md:h-4.5" />
          </button>

          {/* Tab Container */}
          <div
            ref={scrollRef}
            className="flex items-center justify-start lg:justify-center gap-1.25 md:gap-2 overflow-x-auto cursor-pointer py-1 scrollbar-none snap-x snap-mandatory scroll-smooth w-full"
          >
            {industries.map((ind, idx) => (
              <button
                key={ind.id}
                onClick={() => {
                  setActiveIdx(idx);
                  scrollRef.current?.children[idx]?.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "center",
                  });
                }}
                className={`shrink-0 px-2.5 py-1 md:px-4 lg:px-3.5 xl:px-5 md:py-1.5 lg:py-1.75 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 border cursor-pointer snap-start ${
                  activeIdx === idx
                    ? "bg-brand text-white border-brand shadow-sm"
                    : "bg-surface border-border text-muted hover:text-main hover:bg-surface-2/50"
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={() => scroll("right")}
            className="flex lg:hidden absolute right-0 top-[3.25px] md:top-[5.5px] z-10 p-1 md:p-1.5 rounded-full border border-border bg-surface hover:bg-surface-2/50 text-main shadow-xs transition-all cursor-pointer items-center justify-center size-7 md:size-8"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4 md:w-4.5 md:h-4.5" />
          </button>
        </motion.div>

        {/* Detailed Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-7xl mx-auto w-full"
        >
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              style={{ willChange: "transform" }}
              className="bg-surface-2/50 border border-border rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 h-full"
            >
              {/* Image side (md:col-span-6) */}
              <div className="relative h-48 sm:h-64 md:h-full md:min-h-full w-full bg-surface-3 md:col-span-6">
                <Image
                  src={industries[activeIdx].image}
                  alt={industries[activeIdx].name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-r to-accent/10 from-brand/10 via-brand/10" />
              </div>

              {/* Details side (md:col-span-6) */}
              <div className="p-4 sm:p-6  flex flex-col justify-between h-full md:col-span-6">
                <div>
                  <span className="inline-block text-[10px] sm:text-xs font-sans font-bold uppercase tracking-wider text-brand bg-brand/5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg border border-brand/20 mb-2 sm:mb-3 md:mb-4 animate-fade-in-up">
                    AI Front Desk for Local Service Businesses
                  </span>
                  <h3 className="text-3xl md:text-6xl font-bold text-accent mb-1.5 sm:mb-2 animate-fade-in-up italic">
                    {industries[activeIdx].name}
                  </h3>
                  <p className="text-sm md:text-lg text-main leading-tight md:leading-snug font-semibold animate-fade-in-up">
                    {industries[activeIdx].tagline}
                  </p>

                  {/* How We Solve Your Lead Capture Problem */}
                  {caseStudy && (
                    <div className="animate-fade-in-up border-t border-border pt-2.5 sm:pt-3.5 md:pt-4 mt-3 sm:mt-4 md:mt-5">
                      <p className="font-bold text-brand text-sm md:text-md leading-tight md:leading-snug mb-1 sm:mb-1.5">
                        Common problems in lead capture
                      </p>
                      <p className="text-sm md:text-base text-muted font-medium leading-tight md:leading-snug">
                        {caseStudy.leak}
                      </p>
                    </div>
                  )}

                  {/* Checklists */}
                  <div className="animate-fade-in-up border-t border-border pt-2.5 sm:pt-3.5 md:pt-4 mt-3 sm:mt-4 md:mt-5">
                    <p className="font-bold text-brand text-sm md:text-md leading-tight md:leading-snug mb-2 sm:mb-3">
                      Examples of questions AI asks (You approve every one.)
                    </p>
                    <div className="space-y-2 md:space-y-3">
                      {industries[activeIdx].questions.map((q, qidx) => (
                        <div
                          key={qidx}
                          className="flex items-center gap-3 md:gap-4 text-sm md:text-base text-muted font-medium leading-tight md:leading-snug"
                        >
                          <CircleCheckBig className="w-3.25 h-3.25 sm:w-4 sm:h-4 text-success-dark shrink-0" />
                          <span>{q}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="border-t border-border pt-2.5 sm:pt-3.5 md:pt-4 mt-3 sm:mt-4 md:mt-5 animate-fade-in-up text-sm md:text-base text-muted font-medium leading-tight md:leading-snug">
                  <span className="font-bold text-brand pr-1">Outcome:</span>
                  <span className="pr-1">{industries[activeIdx].outcome}</span>
                  <Link
                    href={`/industries/${industries[activeIdx].id}`}
                    aria-label={`View full AI playbook for ${industries[activeIdx].name}`}
                    className="inline-flex items-center gap-1 text-sm md:text-base hover:underline font-bold text-accent hover:text-brand"
                  >
                    Industry Playbook
                    <ExternalLink
                      className="w-3 sm:w-3.5 h-3 sm:h-3.5"
                      strokeWidth={2.5}
                    />
                  </Link>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Listen to Demo Calls CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="mt-4 md:mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5 md:gap-3.5"
        >
          <button
            onClick={() => setIsDemoModalOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-base sm:text-lg md:text-xl px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:border-accent hover:bg-accent hover:-translate-y-0.5 group cursor-pointer text-center"
          >
            <Headphones className="w-4 h-4 md:w-5 md:h-5" />
            <span>Hear the AI in Action</span>
          </button>
          <Link
            href="/industries"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-surface border-2 border-brand hover:border-accent hover:text-accent text-brand font-semibold text-base sm:text-lg md:text-xl px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer text-center"
          >
            Explore Industries that We Serve
            <ArrowRight
              className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1"
              strokeWidth={2.25}
            />
          </Link>
        </motion.div>
      </div>

      {/* Demo Calls Modal */}
      <DemoCallsModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        initialIndustryId={currentIndustry.id}
      />
    </section>
  );
}
