"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Zap,
  Target,
  RefreshCw,
  Phone,
  CalendarPlus,
  Link2,
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
  Send,
  RotateCcw,
  Star,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import {
  SpeedToLeadMock,
  ReceptionistMock,
  OutboundMock,
} from "./use-case-visuals";

/* ─── Use Case Data ─────────────────────────────────────────────────────── */

interface UseCase {
  id: string;
  name: string;
  pitch: string;
  bullets: { icon: React.ReactNode; text: string }[];
}

const USE_CASES: UseCase[] = [
  {
    id: "speed-to-lead",
    name: "AI Speed-to-Lead System",
    pitch:
      "Responds to SMS and WhatsApp messages in seconds, and calls new web form and Facebook Leads Form submissions instantly. It qualifies leads against your rules and books appointments directly into your calendar & CRM.",
    bullets: [
      {
        icon: <Zap className="w-4 h-4" />,
        text: "Replies to SMS & WhatsApp messages in seconds, 24/7",
      },
      {
        icon: <Target className="w-4 h-4" />,
        text: "Calls web form & Facebook Leads Form submissions instantly",
      },
      {
        icon: <RefreshCw className="w-4 h-4" />,
        text: "Qualifies leads & syncs bookings to your calendar and CRM",
      },
    ],
  },
  {
    id: "ai-receptionist",
    name: "AI Receptionist System",
    pitch:
      "Answers every call in under 10 seconds with a natural, conversational voice. It qualifies callers against your business rules, books jobs directly on your live calendar, syncs details to your CRM, and routes emergencies to your on-call team.",
    bullets: [
      {
        icon: <Phone className="w-4 h-4" />,
        text: "Picks up every call in under 10 seconds, 24/7",
      },
      {
        icon: <CalendarCheck className="w-4 h-4" />,
        text: "Qualifies callers & books jobs on your live calendar",
      },
      {
        icon: <Link2 className="w-4 h-4" />,
        text: "Escalates emergencies & complex issues to your team",
      },
    ],
  },
  {
    id: "ai-outbound",
    name: "AI Outbound System",
    pitch:
      "Our AI front desk follows up with leads who went quiet, recovers customers who no-showed, sends appointment reminders, runs nurture sequences for qualified-but-unbooked leads, and requests reviews after a job is completed. Every outbound touch is consent-based and respects quiet hours.",
    bullets: [
      {
        icon: <Send className="w-4 h-4" />,
        text: "Follows up with quiet leads and recovers no-show customers",
      },
      {
        icon: <RotateCcw className="w-4 h-4" />,
        text: "Sends appointment reminders and unbooked lead nurture sequences",
      },
      {
        icon: <Star className="w-4 h-4" />,
        text: "Requests Google reviews automatically after each completed job",
      },
    ],
  },
];

const MOCK_UIS = [SpeedToLeadMock, ReceptionistMock, OutboundMock];

interface UseCasesProps {
  className?: string;
}

export default function UseCases({ className }: UseCasesProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const goNext = () => setActiveIdx((prev) => (prev + 1) % USE_CASES.length);
  const goPrev = () =>
    setActiveIdx((prev) => (prev - 1 + USE_CASES.length) % USE_CASES.length);

  const ActiveMock = MOCK_UIS[activeIdx];

  return (
    <section
      className={`relative overflow-hidden w-full px-2 md:px-0 bg-surface pt-10 md:pt-16 pb-12 md:pb-18 ${className || ""}`}
      id="use-cases"
    >
      <div className="mx-auto max-w-7xl w-full relative z-10">
        {/* ─── Section Header ─── */}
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
              AI FRONT DESK
              <span className="sm:inline hidden"> THAT PAYS FOR ITSELF</span>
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
            Never Lose Another Lead to{" "}
            <span className="text-gradient-underline">Slow Responses.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-5xl md:px-6"
          >
            Whether they call, text, DM, or fill out a form, your AI front desk
            answers instantly, pre-qualifies, and books directly into your CRM.
            You stay on the job. It keeps the calendar full.
          </motion.p>
        </div>

        {/* ─── Main Card Section with Side Navigation ─── */}
        <div className="relative w-full max-w-7xl mx-auto">
          <div className="relative w-full flex items-center">
            {/* Left Arrow Button (Desktop only) */}
            <button
              onClick={goPrev}
              className="absolute -left-6 z-20 p-2.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-md transition-all cursor-pointer hidden md:flex items-center justify-center size-10 md:size-12 top-1/2 -translate-y-1/2"
              aria-label="Go to Previous"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            {/* Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_e, { offset }) => {
                    if (offset.x < -50) {
                      goNext();
                    } else if (offset.x > 50) {
                      goPrev();
                    }
                  }}
                  transition={{ duration: 0.2 }}
                  style={{ willChange: "transform" }}
                  className="relative bg-bg border border-border rounded-2xl md:rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 h-full w-full touch-pan-y"
                >
                  {activeIdx === 0 && (
                    <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-accent/8 rounded-full blur-[50px] pointer-events-none glow-orb" />
                  )}
                  {activeIdx === 1 && (
                    <div className="absolute -top-15 -left-15 w-48 h-48 bg-accent/8 rounded-full blur-[60px] pointer-events-none glow-orb" />
                  )}
                  {activeIdx === 2 && (
                    <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-accent/8 rounded-full blur-[50px] pointer-events-none glow-orb" />
                  )}
                  {/* ─── Left: Text Content ─── */}
                  <div className="px-4 md:px-12 py-4.5 md:py-10 flex flex-col justify-between h-full md:col-span-8">
                    <div>
                      <span className="inline-block text-xs font-sans font-bold uppercase tracking-wider text-brand bg-brand/5 px-2.5 py-1 rounded-md border border-brand/20 mb-2.5 md:mb-4">
                        {activeIdx === 0
                          ? "SMS, WhatsApp & Forms"
                          : activeIdx === 1
                            ? "Voice & Phone Calls"
                            : "Outbound Follow-Up"}
                      </span>

                      <h3 className="text-4xl md:text-6xl font-bold text-accent mb-1 md:mb-3 italic tracking-tight">
                        {USE_CASES[activeIdx].name}
                      </h3>

                      <p className="text-base md:text-lg text-muted font-medium leading-tight md:leading-snug mb-3 md:mb-5 wrap-break-word">
                        {USE_CASES[activeIdx].pitch}
                      </p>

                      {/* Feature bullets */}
                      <div className="space-y-3">
                        {USE_CASES[activeIdx].bullets.map((bullet, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-3 text-base md:text-xl text-main font-medium leading-tight md:leading-snug"
                          >
                            <div className="shrink-0 w-8 h-8 rounded-lg bg-brand/5 border border-brand/10 flex items-center justify-center text-brand">
                              {bullet.icon}
                            </div>
                            <span>{bullet.text}.</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="pt-6 md:pt-8 hidden md:flex items-center gap-4 w-full mx-auto justify-center md:justify-start">
                      <Link
                        href="/book-a-call"
                        aria-label="Book a call to discuss our AI systems"
                        className="inline-flex items-center justify-center gap-1.5 bg-brand text-white font-semibold text-base md:text-lg px-4 py-1.5 md:px-6 md:py-1.75 rounded-xl hover:bg-transparent hover:text-brand border-2 border-brand transition-color duration-200 shadow-md cursor-pointer"
                      >
                        Book a Discovery Call
                        <CalendarPlus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                      </Link>
                      <Link
                        href="/solutions"
                        aria-label="Explore all AI front-desk and phone solutions"
                        className="inline-flex items-center justify-center gap-1.5 hover:bg-brand hover:text-white font-semibold text-base md:text-lg px-4 py-1.5 md:px-6 md:py-1.75 rounded-xl bg-transparent text-brand border-2 border-brand transition-colors duration-200 shadow-md cursor-pointer"
                      >
                        Explore Solutions
                        <ExternalLink
                          className="w-3.5 h-3.5 md:w-4 md:h-4"
                          strokeWidth={2.25}
                        />
                      </Link>
                    </div>
                    <div className="pt-6 md:pt-8 flex md:hidden items-center gap-4 w-full mx-auto justify-center md:justify-start">
                      <Link
                        href="/solutions"
                        aria-label="Book a call to discuss our AI systems"
                        className="inline-flex items-center justify-center gap-1.5 bg-brand text-white font-semibold text-base md:text-lg px-4 py-1.5 md:px-6 md:py-1.75 rounded-xl hover:bg-transparent hover:text-brand border-2 border-brand transition-color duration-200 shadow-md cursor-pointer"
                      >
                        Explore Solutions
                        <ExternalLink
                          className="w-3.5 h-3.5 md:w-4 md:h-4"
                          strokeWidth={2.25}
                        />
                      </Link>
                    </div>
                  </div>

                  {/* ─── Right: Mock UI ─── */}
                  <div className="md:col-span-4 bg-bg border-t md:border-t-0 border-border mt-2.5 md:mt-0">
                    <ActiveMock />
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Right Arrow Button (Desktop only) */}
            <button
              onClick={goNext}
              className="absolute -right-6 z-20 p-2.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-md transition-all cursor-pointer hidden md:flex items-center justify-center size-10 md:size-12 top-1/2 -translate-y-1/2"
              aria-label="Go to Next"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>

          {/* Mobile & Tablet Header Controls (Steps Counter & Arrows) */}
          <div className="flex md:hidden items-center justify-center mt-3 px-1 w-full gap-5">
            <button
              onClick={goPrev}
              className="p-1.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
              aria-label="Go to Previous System"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>

            {/* Mobile & Tablet Pagination Dots */}
            <div className="flex justify-center items-center gap-0.5">
              {USE_CASES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  className="p-2 min-w-7 min-h-7 flex items-center justify-center cursor-pointer"
                  aria-label={`Go to slide ${idx + 1}`}
                >
                  <span
                    className={`h-2 rounded-full transition-all duration-300 block ${
                      activeIdx === idx
                        ? "w-6 bg-brand"
                        : "w-2 bg-brand/30 hover:bg-brand/50"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={goNext}
              className="p-1.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
              aria-label="Go to Next System"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Zero Risk Commitment Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 md:mt-8 mx-auto max-w-7xl w-full"
        >
          <div className="shadow-sm bg-surface border border-accent/20 rounded-2xl md:rounded-3xl p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4 text-start">
            <div className="shrink-0 w-11 h-11 md:w-12 md:h-12 rounded-full bg-accent/5 border border-accent/15 flex items-center justify-center text-accent">
              <ShieldCheck className="w-5.5 h-5.5 md:w-6 md:h-6" />
            </div>
            <p className="text-base md:text-lg text-main font-medium leading-tight md:leading-snug">
              <span className="font-bold text-accent">
                Zero Risk Commitment
              </span>{" "}
              — 99% uptime, weekly performance reports, dedicated support, and
              month-to-month billing with the freedom to cancel anytime.{" "}
              <Link
                href="/legal/terms-of-service#service-levels"
                aria-label="View Zero Risk Commitment terms"
                className="inline-flex items-center text-brand font-medium underline gap-1.25 cursor-pointer"
              >
                View Terms
                <ExternalLink
                  className="w-3.5 h-3.5 mt-px"
                  strokeWidth={2.25}
                />
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Link to /solutions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="mt-3 md:mt-6 text-center"
        >
          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.25 md:gap-2 text-sm md:text-lg font-sans font-semibold text-brand hover:text-accent transition-colors group cursor-pointer"
          >
            Explore the AI Solutions & Systems We Offer
            <ArrowRight
              className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1"
              strokeWidth={2.25}
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
