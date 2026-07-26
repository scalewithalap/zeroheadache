"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  CircleCheckBig,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { industries } from "@/lib/industries";
import { caseStudies } from "@/lib/case-studies";

export default function IndustryCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentIndustry = industries[activeIdx];
  const caseStudy = caseStudies.find(
    (c) => c.vertical.toLowerCase().replace(" ", "-") === currentIndustry.id,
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
      className="py-18 bg-surface relative overflow-hidden w-full px-2 md:px-0"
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
              Built for your trade, not a template
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h3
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
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-5xl md:px-6"
          >
            Your business is not generic, and your AI should not be either. We
            train it on your industry's exact questions, emergencies, and
            booking logic, not a one-size script. If your average job is{" "}
            <span className="font-semibold text-main">$100 or more</span> , this
            pays for itself fast.
          </motion.p>
        </div>

        {/* Horizontal Tabs Selector Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative max-w-7xl mx-auto mb-4 px-10"
        >
          {/* Left Arrow Button */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-[5.5px] z-10 p-1.5 rounded-full border border-border bg-surface hover:bg-surface-2/50 text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>

          {/* Tab Container */}
          <div
            ref={scrollRef}
            className="flex items-center gap-2 overflow-x-auto cursor-pointer py-1 scrollbar-none snap-x snap-mandatory scroll-smooth w-full"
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
                className={`shrink-0 px-4 py-1.75 rounded-full text-sm font-semibold transition-all duration-200 border cursor-pointer snap-start ${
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
            className="absolute right-0 top-1.25 z-10 p-1.5 rounded-full border border-border bg-surface hover:bg-surface-2/50 text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4.5 h-4.5" />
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
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-surface-2/50 border border-border rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 h-full animate-fade-in-up"
            >
              {/* Image side (md:col-span-6) */}
              <div className="relative min-h-87.5 md:min-h-full w-full bg-surface-3 md:col-span-6">
                <Image
                  src={industries[activeIdx].image}
                  alt={industries[activeIdx].name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand/80 via-brand/20 to-transparent md:bg-linear-to-r md:to-accent/5 md:from-brand/5 md:via-brand/2" />
              </div>

              {/* Details side (md:col-span-6) */}
              <div className="px-4 md:px-8 py-3 md:py-6 flex flex-col justify-between h-full md:col-span-6">
                <div>
                  <span className="hidden md:inline-block text-xs font-sans font-bold uppercase tracking-wider text-brand bg-brand/5 px-2.5 py-1 rounded-md border border-brand/20 mb-4 animate-fade-in-up">
                    AI Front Desk for Service Businesses
                  </span>
                  <h3 className="hidden md:block text-4xl md:text-5xl font-bold text-accent mb-2 animate-fade-in-up italic">
                    {industries[activeIdx].name}
                  </h3>
                  <p className="text-base md:text-lg text-main leading-tight font-semibold animate-fade-in-up">
                    {industries[activeIdx].tagline}
                  </p>

                  {/* How We Solve Your Lead Capture Problem */}
                  {caseStudy && (
                    <div className="mb-4 animate-fade-in-up text-md text-muted font-medium leading-snug border-t border-border pt-4 mt-5">
                      <p className="font-semibold text-brand text-md leading-snug mb-2">
                        Common problems in lead capture
                      </p>
                      <p className="text-sm md:text-base text-muted font-medium leading-snug">
                        {caseStudy.leak}
                      </p>
                    </div>
                  )}

                  {/* Checklists */}
                  <div className="space-y-2 animate-fade-in-up text-md text-muted font-medium leading-snug border-t border-border pt-4 mt-5">
                    <p className="font-semibold text-brand text-md leading-snug mb-3">
                      Examples of questions AI asks (You approve every one.)
                    </p>
                    <div className="space-y-2.5">
                      {industries[activeIdx].questions.map((q, qidx) => (
                        <div
                          key={qidx}
                          className="flex items-start gap-2 text-sm md:text-base text-muted font-medium leading-snug"
                        >
                          <CircleCheckBig className="w-4 h-4 text-success-dark shrink-0 mt-0.75" />
                          <span>{q}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="border-t border-border pt-4 mt-5 animate-fade-in-up text-md text-muted font-medium">
                  <span className="font-semibold text-brand">Outcome:</span>{" "}
                  {industries[activeIdx].outcome}{" "}
                  <Link
                    href={`/industries/${industries[activeIdx].id}`}
                    className="inline-flex items-center gap-1.25 text-md hover:underline font-semibold text-accent hover:text-brand"
                  >
                    Learn more
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </Link>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
