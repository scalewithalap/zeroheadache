"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  BriefcaseBusiness,
  CircleCheckBig,
  Clock,
  TrendingUp,
  PercentIcon,
} from "lucide-react";
import CircularText from "@/components/shared/circular-text";
import { caseStudies } from "@/lib/case-studies";

export default function CaseStudiesCard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? caseStudies.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === caseStudies.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 60 : -60,
      opacity: 0,
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative w-full max-w-7xl mx-auto flex items-center"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="absolute -top-21 -right-21 scale-95 hidden md:block pointer-events-none"
      >
        <CircularText
          text="REAL RESULTS & NUMBERS • BACKED BY PROOFS • "
          onHover="speedUp"
          spinDuration={20}
          className="text-accent"
        />
      </motion.div>

      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_e, { offset }) => {
            if (offset.x < -50) {
              handleNext();
            } else if (offset.x > 50) {
              handlePrev();
            }
          }}
          transition={{
            x: { type: "spring", stiffness: 400, damping: 35 },
            opacity: { duration: 0.15 },
          }}
          style={{ willChange: "transform" }}
          className="w-full relative group px-2 md:px-0 touch-pan-y"
        >
          {/* Left Arrow Button (Desktop) */}
          <button
            onClick={handlePrev}
            className="hidden md:flex absolute -left-6 z-30 p-2.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-md transition-all cursor-pointer items-center justify-center size-12 top-1/2 -translate-y-1/2"
            aria-label="Previous Case Study"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow Button (Desktop) */}
          <button
            onClick={handleNext}
            className="hidden md:flex absolute -right-6 z-30 p-2.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-md transition-all cursor-pointer items-center justify-center size-12 top-1/2 -translate-y-1/2"
            aria-label="Next Case Study"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* The Dark Base Card */}
          <div className="bg-zinc-950 shadow-xl shadow-brand/20 border border-border rounded-3xl md:rounded-4xl grid grid-cols-1 md:grid-cols-12 items-stretch text-left hover:border-brand/40 transition-all duration-500 relative overflow-hidden">
            {/* Inner wrapper for hidden overflows (keeps mesh glows contained) */}
            <div className="absolute inset-0 rounded-3xl md:rounded-4xl overflow-hidden z-0 pointer-events-none">
              {/* Mesh glowing accents */}
              <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-brand/30 rounded-full blur-[120px] pointer-events-none glow-orb" />
              <div className="absolute -top-20 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none glow-orb" />
            </div>

            {/* Info and narrative column */}
            <div className="md:col-span-8 p-5 sm:p-8 md:px-12 md:py-8 flex flex-col justify-start space-y-6 relative z-10">
              <div>
                <span className="text-sm md:text-base font-sans font-medium text-white/90 uppercase tracking-wider mb-3.5 flex items-center justify-center md:justify-start">
                  <span className="flex items-center gap-1 sm:gap-1.25">
                    <BriefcaseBusiness className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent-3" />{" "}
                    {caseStudies[currentIndex].vertical}
                  </span>
                  <span className="mx-1.5">—</span>{" "}
                  <span className="flex items-center gap-1">
                    <CircleCheckBig
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent-3"
                      strokeWidth={2.5}
                    />{" "}
                    {caseStudies[currentIndex].size}
                  </span>
                </span>
                <h3 className="text-3xl sm:text-4xl md:text-[54px] font-serif font-bold text-success md:text-accent tracking-tight leading-6 md:leading-tight justify-center md:justify-start flex items-center gap-1.25 md:gap-2">
                  {(() => {
                    const Icon = caseStudies[currentIndex].icon;
                    return Icon ? (
                      <Icon className="w-7.25 h-7.25 sm:w-10 sm:h-10 md:w-12 md:h-12 shrink-0" />
                    ) : null;
                  })()}
                  <span>{caseStudies[currentIndex].client}</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-6 -mt-2">
                <div className="space-y-1.5 sm:space-y-2 p-4 sm:p-5 rounded-xl md:rounded-2xl bg-accent-3/5 border border-accent-2/15 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent-2/50" />
                  <div className="text-sm md:text-base font-bold uppercase tracking-wide text-accent-2 mb-1 sm:mb-2">
                    The Reality
                  </div>
                  <p className="text-sm md:text-base text-white/90 font-medium leading-snug md:leading-relaxed">
                    {caseStudies[currentIndex].leak}
                  </p>
                </div>
                <div className="space-y-1.5 sm:space-y-2 p-4 sm:p-5 rounded-xl md:rounded-2xl bg-accent/5 md:bg-success/5 border border-accent/15 md:border-success/15 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent/50 md:bg-success/50" />
                  <div className="text-sm md:text-base font-bold uppercase tracking-wide md:text-success text-accent mb-1 sm:mb-2">
                    The Solution
                  </div>
                  <p className="text-sm md:text-base text-white/90 font-medium leading-snug md:leading-relaxed">
                    {caseStudies[currentIndex].action}
                  </p>
                </div>
              </div>

              <blockquote className="relative">
                <div className="flex items-start gap-1">
                  <span className="text-6xl md:text-[8rem] font-serif text-success md:text-accent select-none pointer-events-none leading-none shrink-0 -mt-0.5 md:mt-0">
                    “
                  </span>
                  <p className="relative text-xl md:text-3xl font-serif tracking-[0.5px] italic text-white leading-tight md:leading-snug wrap-break-word">
                    {caseStudies[currentIndex].quote} <br />
                    <span className="text-accent-3 text-sm md:text-lg not-italic font-sans block mt-2 md:mt-3">
                      — {caseStudies[currentIndex].author}
                    </span>
                  </p>
                </div>
              </blockquote>
            </div>

            {/* Metrics Highlights - Floating Widgets */}
            <div className="md:col-span-4 p-5 sm:p-8 md:px-12 md:py-8 relative md:pl-6 flex flex-col justify-center gap-3 md:gap-6 z-10 -mt-3.5 md:mt-0">
              {/* Widget 1: Duration & Appointments */}
              <div className="bg-bg backdrop-blur-md border rounded-2xl md:rounded-3xl p-4 sm:p-6 shadow-lg relative overflow-hidden group/widget hover:border-brand/80 transition-all duration-500 md:-translate-x-6 hover:-translate-y-1">
                <div className="flex flex-col gap-1 relative">
                  <div className="flex items-center gap-1.25 mb-1 sm:mb-2">
                    <CalendarClock
                      className="w-3.5 h-3.5 md:h-4 md:w-4 text-brand -mt-px md:mt-0 shrink-0"
                      strokeWidth={2.5}
                    />
                    <span className="text-sm md:text-base uppercase tracking-wider font-semibold text-muted">
                      Appointments Booked
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-4xl md:text-5xl font-serif font-bold text-brand">
                      {
                        caseStudies[currentIndex].results.appointments.split(
                          " ",
                        )[0]
                      }
                      <sup>+</sup>{" "}
                      <span className="text-2xl md:text-4xl font-serif font-bold text-main">
                        {(() => {
                          const duration =
                            caseStudies[currentIndex].results.duration;
                          const formatted =
                            duration.charAt(0).toLowerCase() +
                            duration.slice(1);
                          const words = formatted.split(" ");
                          if (words.length >= 2) {
                            const lastTwo = words.slice(-2).join(" ");
                            const remaining = words.slice(0, -2).join(" ");
                            return (
                              <>
                                in {remaining}{" "}
                                <span className="underline decoration-brand/70 underline-offset-4 decoration-2">
                                  {lastTwo}
                                </span>
                                .
                              </>
                            );
                          }
                          return (
                            <>
                              in{" "}
                              <span className="underline decoration-brand/70 underline-offset-4 decoration-2">
                                {formatted}
                              </span>
                              .
                            </>
                          );
                        })()}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Widget 2: SLA & Answer Rate */}
              <div className="bg-bg backdrop-blur-md border rounded-xl md:rounded-2xl p-4 sm:p-6 shadow-lg flex justify-between relative overflow-hidden group/widget hover:border-accent/80 transition-all duration-500 md:translate-x-4 z-20 hover:-translate-y-1">
                <div className="flex flex-col gap-1 relative">
                  <div className="flex items-center gap-1.25 mb-1 sm:mb-2">
                    <Clock
                      className="w-3.5 h-3.5 text-brand -mt-0.5 shrink-0"
                      strokeWidth={2.5}
                    />
                    <span className="text-xs uppercase tracking-wider font-semibold text-muted">
                      Response SLA
                    </span>
                  </div>
                  <span className="text-2xl md:text-3xl font-serif font-bold text-main">
                    {caseStudies[currentIndex].results.responseTime}
                  </span>
                </div>
                <div className="w-px bg-border my-0.5" />
                <div className="flex flex-col gap-1 relative">
                  <div className="flex items-center gap-1.25 mb-1 sm:mb-2">
                    <PercentIcon
                      className="w-3.5 h-3.5 text-brand -mt-0.5 shrink-0"
                      strokeWidth={2.5}
                    />
                    <span className="text-xs uppercase tracking-wider font-semibold text-muted">
                      Answer Rate
                    </span>
                  </div>
                  <span className="text-2xl md:text-3xl font-serif font-bold text-success-dark">
                    {caseStudies[currentIndex].results.answerRate}
                  </span>
                </div>
              </div>

              {/* Widget 3: Recovered Revenue */}
              <div className="bg-bg backdrop-blur-md border rounded-2xl md:rounded-3xl p-4 sm:p-6 shadow-lg relative overflow-hidden group/widget hover:shadow-[0_16px_50px_rgba(4,0,224,0.15)] hover:border-brand/80 transition-all duration-500 md:-translate-x-12 z-30 transform hover:-translate-y-2">
                <div className="flex items-center gap-1.25 mb-2 sm:mb-4">
                  <TrendingUp
                    className="w-3.5 h-3.5 md:h-4 md:w-4 text-brand -mt-px md:mt-0 shrink-0"
                    strokeWidth={2.5}
                  />
                  <span className="text-sm md:text-base uppercase tracking-wider font-semibold text-muted">
                    Revenue Recovered
                  </span>
                </div>
                <span className="text-5xl md:text-6xl font-serif font-bold text-accent block relative leading-none">
                  ~ US{caseStudies[currentIndex].results.recoveredRevenue}
                </span>
                <div className="text-xs md:text-[13px] font-sans text-muted mt-2 sm:mt-3.5 leading-tight relative">
                  *Calculated via average ticket price x bookings.
                </div>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Header Controls (Steps Counter & Arrows) */}
          <div className="flex md:hidden items-center justify-center mt-4 px-4 w-full gap-4">
            <button
              onClick={handlePrev}
              className="p-1.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
              aria-label="Previous Case Study"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>

            {/* Mobile & Tablet Pagination Dots */}
            <div className="flex justify-center items-center gap-1.5">
              {caseStudies.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx
                      ? "w-5 bg-brand"
                      : "w-2 bg-brand/30 hover:bg-brand/50"
                  }`}
                  aria-label={`Go to case study ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-1.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
              aria-label="Next Case Study"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
