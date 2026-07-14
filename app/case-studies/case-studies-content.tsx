"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarClock,
  Star,
  ChevronLeft,
  ChevronRight,
  UserRound,
  BriefcaseBusiness,
  CircleCheckBig,
  Clock,
  TrendingUp,
  PercentIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import TestimonialsSection from "@/components/testimonials";
import Faq from "@/components/faq";
import { caseStudiesFaqs } from "@/lib/faqs";
import { caseStudies } from "@/lib/case-studies";
import UseCases from "@/components/use-cases";
import CircularText from "@/components/shared/circular-text";
import { LogoMarquee } from "@/components/shared/logo-marquee";

export default function CaseStudiesContent() {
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
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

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
                Numbers Don't Lie
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight"
            >
              Real Businesses.{" "}
              <span className="text-gradient-underline">
                Backed by Numbers.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-muted font-medium mx-auto max-w-5xl"
            >
              See how our AI answers off-hours inquiries and schedules qualified
              appointments directly into our clients' calendars & CRMs. We track
              the approximate revenue recovered by responding before competitors
              do.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left py-6 md:py-8"
            >
              {/* Avatar Stack */}
              <div className="flex -space-x-3">
                {[
                  "/testimonials/alex.webp",
                  "/testimonials/chloe.webp",
                  "/testimonials/david.webp",
                  "/testimonials/james.webp",
                  "/testimonials/nina.webp",
                ].map((src, idx) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`Client Avatar ${idx + 1}`}
                    width={48}
                    height={48}
                    className="inline-block h-12 w-12 rounded-full border-brand/50 border-2 object-cover"
                  />
                ))}
              </div>
              {/* Trust Text & Stars */}
              <div className="flex flex-col items-center sm:items-start gap-1">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                  <span className="text-base font-sans font-bold text-muted ml-1.5">
                    Rated 5.0 by the top operators
                  </span>
                </div>
                <p className="text-sm font-sans font-semibold text-main leading-tight">
                  Trusted by the{" "}
                  <span className="text-brand font-bold">fastest growing</span>{" "}
                  service businesses.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mx-auto"
            >
              <Link
                href="/book-a-call"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-5 py-2.5 rounded-full hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
              >
                Book a Discovery Call
                <CalendarClock className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Case Studies cards list */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full relative"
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

            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="w-full relative group"
              >
                {/* The Dark Base Card */}
                <div className="bg-zinc-950 shadow-xl shadow-brand/20 border border-border rounded-4xl grid grid-cols-1 lg:grid-cols-12 items-stretch text-left hover:border-brand/40 transition-all duration-500 relative">
                  {/* Inner wrapper for hidden overflows (keeps mesh glows contained) */}
                  <div className="absolute inset-0 rounded-4xl overflow-hidden z-0 pointer-events-none">
                    {/* Mesh glowing accents */}
                    <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-brand/30 rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute -top-20 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
                  </div>

                  {/* Info and narrative column */}
                  <div className="md:col-span-8 p-8 md:p-12 flex flex-col justify-start space-y-4 md:space-y-8 relative">
                    <div>
                      <span className="text-sm font-sans font-medium text-white/90 uppercase tracking-wider mb-2.5 md:mb-5 flex items-center">
                        <span className="flex items-center gap-1.25">
                          <BriefcaseBusiness className="h-3.5 w-3.5 text-accent-3" />{" "}
                          {caseStudies[currentIndex].vertical}
                        </span>
                        <span className="mx-1.5">—</span>{" "}
                        <span className="flex items-center gap-1">
                          <CircleCheckBig
                            className="h-3.5 w-3.5 text-accent-3"
                            strokeWidth={2.5}
                          />{" "}
                          {caseStudies[currentIndex].size}
                        </span>
                        <span className="mx-1.5">—</span>{" "}
                        <span className="flex items-center gap-1">
                          <UserRound
                            className="h-3.5 w-3.5 text-accent-3"
                            strokeWidth={2.5}
                          />{" "}
                          {caseStudies[currentIndex].author}
                        </span>
                      </span>
                      <h3 className="text-4xl md:text-6xl font-serif font-bold text-accent tracking-tight leading-none flex items-center gap-2">
                        {(() => {
                          const Icon = caseStudies[currentIndex].icon;
                          return Icon ? (
                            <Icon className="w-10 h-10 sm:h-12 sm:w-12 md:h-14 md:w-14" />
                          ) : null;
                        })()}
                        {caseStudies[currentIndex].client}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                      <div className="space-y-2 p-5 rounded-2xl bg-accent-3/5 border border-accent-2/15 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-accent-2/50" />
                        <div className="text-sm font-bold uppercase tracking-wide text-accent-2 mb-2">
                          The Reality
                        </div>
                        <p className="text-base text-white/90 font-medium leading-relaxed">
                          {caseStudies[currentIndex].leak}
                        </p>
                      </div>
                      <div className="space-y-2 p-5 rounded-2xl bg-success/5 border border-success/15 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-success/50" />
                        <div className="text-sm font-bold uppercase tracking-wide text-success mb-2">
                          The Solution
                        </div>
                        <p className="text-base text-white/90 font-medium leading-relaxed">
                          {caseStudies[currentIndex].action}
                        </p>
                      </div>
                    </div>

                    <blockquote className="relative">
                      <div className="flex items-start gap-1">
                        <span className="text-[8rem] mt-0.25 font-serif text-accent select-none pointer-events-none leading-none">
                          “
                        </span>
                        <p className="relative text-xl sm:text-2xl md:text-3xl font-serif tracking-[0.5px] italic text-accent-3 leading-normal">
                          {caseStudies[currentIndex].quote}
                        </p>
                      </div>
                    </blockquote>
                  </div>

                  {/* Metrics Highlights - Floating Widgets */}
                  <div className="md:col-span-4 p-8 md:p-12 relative md:pl-6 flex flex-col justify-center gap-6">
                    {/* Widget 1: Duration & Appointments */}
                    <div className="bg-bg backdrop-blur-md border rounded-3xl p-6 shadow-lg relative overflow-hidden group/widget hover:border-brand/80 transition-all duration-500 lg:-translate-x-6 hover:-translate-y-1">
                      <div className="flex flex-col gap-1 relative">
                        <div className="flex items-center gap-1.25 mb-2">
                          <CalendarClock
                            className="w-3.5 h-3.5 text-brand -mt-0.5 shrink-0"
                            strokeWidth={2.5}
                          />
                          <span className="text-sm uppercase tracking-wider font-semibold text-muted">
                            Appointments Booked
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-5xl font-serif font-bold text-brand">
                            {
                              caseStudies[
                                currentIndex
                              ].results.appointments.split(" ")[0]
                            }
                            <sup>+</sup>{" "}
                            <span className="text-4xl font-serif font-bold text-main">
                              {(() => {
                                const duration =
                                  caseStudies[currentIndex].results.duration;
                                const formatted =
                                  duration.charAt(0).toLowerCase() +
                                  duration.slice(1);
                                const words = formatted.split(" ");
                                if (words.length >= 2) {
                                  const lastTwo = words.slice(-2).join(" ");
                                  const remaining = words
                                    .slice(0, -2)
                                    .join(" ");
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
                    <div className="bg-bg backdrop-blur-md border rounded-2xl p-6 shadow-lg flex justify-between relative overflow-hidden group/widget hover:border-accent/80 transition-all duration-500 lg:translate-x-4 z-20 hover:-translate-y-1">
                      <div className="flex flex-col gap-1 relative">
                        <div className="flex items-center gap-1.25 mb-2">
                          <Clock
                            className="w-3 h-3 text-brand -mt-0.75 shrink-0"
                            strokeWidth={2.5}
                          />
                          <span className="text-xs uppercase tracking-wider font-semibold text-muted">
                            Response SLA
                          </span>
                        </div>
                        <span className="text-3xl font-serif font-bold text-main">
                          {caseStudies[currentIndex].results.responseTime}
                        </span>
                      </div>
                      <div className="w-px bg-border my-0.5" />
                      <div className="flex flex-col gap-1 relative">
                        <div className="flex items-center gap-1.25 mb-2">
                          <PercentIcon
                            className="w-3 h-3 text-brand -mt-0.75 shrink-0"
                            strokeWidth={2.5}
                          />
                          <span className="text-xs uppercase tracking-wider font-semibold text-muted">
                            Answer Rate
                          </span>
                        </div>
                        <span className="text-3xl font-serif font-bold text-success-dark">
                          {caseStudies[currentIndex].results.answerRate}
                        </span>
                      </div>
                    </div>

                    {/* Widget 3: Recovered Revenue */}
                    <div className="bg-bg backdrop-blur-md border rounded-3xl p-6 shadow-lg relative overflow-hidden group/widget hover:shadow-[0_16px_50px_rgba(4,0,224,0.15)] hover:border-brand/80 transition-all duration-500 lg:-translate-x-12 z-30 transform hover:-translate-y-2">
                      <div className="flex items-center gap-1.25 mb-4">
                        <TrendingUp
                          className="w-3.5 h-3.5 text-brand -mt-0.25 shrink-0"
                          strokeWidth={2.5}
                        />
                        <span className="text-sm uppercase tracking-wider font-semibold text-muted">
                          Revenue Recovered
                        </span>
                      </div>
                      <span className="text-5xl md:text-6xl font-serif font-bold text-accent block relative leading-none">
                        ~ US{caseStudies[currentIndex].results.recoveredRevenue}
                      </span>
                      <div className="text-xs font-sans text-muted mt-3.5 leading-relaxed tracking-wide relative">
                        *Calculated via average ticket price x bookings.
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-4 mt-4 md:mt-8">
              <button
                onClick={handlePrev}
                className="p-3 rounded-full bg-surface border border-border/80 text-main hover:text-brand hover:border-brand/50 hover:bg-brand/5 transition-all duration-200 cursor-pointer shadow-sm"
                aria-label="Previous Case Study"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-bold text-muted">
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(caseStudies.length).padStart(2, "0")}
              </span>
              <button
                onClick={handleNext}
                className="p-3 rounded-full bg-surface border border-border/80 text-main hover:text-brand hover:border-brand/50 hover:bg-brand/5 transition-all duration-200 cursor-pointer shadow-sm"
                aria-label="Next Case Study"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Use Cases (AI Systems) */}
      <UseCases />

      {/* Partner Logos Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="w-full relative z-10"
      >
        <LogoMarquee className="pb-8 md:pb-16 bg-surface" />
      </motion.div>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-bg" />

      {/* ─── FAQ Section ─── */}
      <Faq className="bg-surface" faqs={caseStudiesFaqs} />
    </main>
  );
}
