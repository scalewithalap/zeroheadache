"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { industries } from "@/lib/industries";

export default function IndustryCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);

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
      className="py-18 bg-surface relative overflow-hidden w-full"
      id="industries"
    >
      <div className="mx-auto max-w-7xl px-2 w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Purposefully-built for your industry
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl md:text-6xl text-main mb-2 md:mb-4 leading-none"
          >
            Your Revenue Engine.{" "}
            <span className="text-gradient-underline">Supercharged by AI.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-5xl"
          >
            Your business isn't generic, and your AI employee shouldn't be
            either. We train your AI agent on your industry's exact buying
            triggers or vocabulary. If your average service is{" "}
            <span className="font-semibold text-main">$100 or more</span>, we
            will transform how you capture revenue.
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
            className="absolute right-0 top-[5px] z-10 p-1.5 rounded-full border border-border bg-surface hover:bg-surface-2/50 text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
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
              <div className="relative min-h-[350px] md:min-h-full w-full bg-surface-3 md:col-span-6">
                <Image
                  src={industries[activeIdx].image}
                  alt={industries[activeIdx].name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent md:bg-linear-to-r md:from-transparent md:to-black/30" />
                <div className="absolute bottom-6 left-6 md:hidden">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 mb-2">
                    <span className="relative flex size-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
                      <span className="relative inline-flex rounded-full size-1.5 bg-brand"></span>
                    </span>
                    <span className="text-sm font-bold uppercase tracking-widest text-white/90">
                      AI Employee Optimized for Your Industry
                    </span>
                  </div>
                  <h3 className="text-2xl font-serif text-white font-semibold mt-1">
                    {industries[activeIdx].name}
                  </h3>
                </div>
              </div>

              {/* Details side (md:col-span-6) */}
              <div className="px-6 md:px-10 py-4 md:py-8 flex flex-col justify-between h-full md:col-span-6">
                <div>
                  <span className="hidden md:inline-block text-xs font-sans font-bold uppercase tracking-wider text-brand bg-brand/5 px-2.5 py-1 rounded-md border border-brand/20 mb-4 animate-fade-in-up">
                    AI Employee Optimized for Your Industry
                  </span>
                  <h3 className="hidden md:block text-4xl md:text-5xl font-bold text-accent mb-3 animate-fade-in-up">
                    {industries[activeIdx].name}
                  </h3>
                  <p className="text-lg text-main leading-tight font-semibold mb-4 animate-fade-in-up">
                    {industries[activeIdx].tagline}
                  </p>

                  {/* How We Solve Your Lead Capture Problem */}
                  <div className="space-y-1 mb-4 animate-fade-in-up">
                    <div className="text-md font-sans font-bold uppercase tracking-wider text-brand">
                      How We Solve Your Lead Capture?
                    </div>
                    <p className="text-sm text-muted font-medium">
                      {industries[activeIdx].solutionStatement}
                    </p>
                  </div>

                  {/* Checklists */}
                  <div className="space-y-2 animate-fade-in-up">
                    <div className="text-md font-sans font-bold uppercase tracking-wider text-brand">
                      Some Examples of Approved Qualification Questions
                    </div>
                    <div className="space-y-2">
                      {industries[activeIdx].questions.map((q, qidx) => (
                        <div
                          key={qidx}
                          className="flex items-start gap-2 text-sm text-muted font-medium"
                        >
                          <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                          <span>{q}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-4 mt-5 animate-fade-in-up">
                  <p className="text-md text-muted font-medium leading-snug mb-4">
                    <span className="font-semibold text-main">Outcome:</span>{" "}
                    {industries[activeIdx].outcome}
                  </p>
                  <Link
                    href={`/industries/${industries[activeIdx].id}`}
                    className="inline-flex items-center gap-1.5 text-md hover:-translate-y-0.5 font-semibold text-brand hover:text-brand-light transition-colors"
                  >
                    Learn more
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
