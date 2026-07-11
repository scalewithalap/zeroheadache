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
  Calculator,
  CalendarCheck,
} from "lucide-react";
import { SpeedToLeadMock, ReceptionistMock } from "./use-case-visuals";

/* ─── Use Case Data ─────────────────────────────────────────────────────── */

interface UseCase {
  id: string;
  name: string;
  pitch: string;
  bullets: { icon: React.ReactNode; text: string }[];
  ctaLabel: string;
  ctaHref: string;
}

const USE_CASES: UseCase[] = [
  {
    id: "speed-to-lead",
    name: "AI Speed-to-Lead System",
    pitch:
      "Responds to every SMS, DM, web chat, and form fill in under 60 seconds. Qualifies the lead, answers questions, and books the appointment — across 10 channels, 24/7.",
    bullets: [
      {
        icon: <Zap className="w-4 h-4" />,
        text: "Under-60s response on all channels",
      },
      {
        icon: <Target className="w-4 h-4" />,
        text: "Auto-qualifies & books to your calendar",
      },
      {
        icon: <RefreshCw className="w-4 h-4" />,
        text: "Pushes leads and conversation to your CRM",
      },
    ],
    ctaLabel: "Calculate Your ROI",
    ctaHref: "#roi-calculator",
  },
  {
    id: "ai-receptionist",
    name: "AI Receptionist",
    pitch:
      "Answers every inbound call like your best employee. Handles scheduling, rescheduling, and customer inquiries with natural voice AI — no hold music, no missed calls.",
    bullets: [
      {
        icon: <Phone className="w-4 h-4" />,
        text: "Picks up every call, 24/7/365",
      },
      {
        icon: <Link2 className="w-4 h-4" />,
        text: "Live-transfers hot leads to your team",
      },
      {
        icon: <CalendarCheck className="w-4 h-4" />,
        text: "Books, reschedules & confirms appointments",
      },
    ],
    ctaLabel: "Calculate Your ROI",
    ctaHref: "#roi-calculator",
  },
];

const MOCK_UIS = [SpeedToLeadMock, ReceptionistMock];

export default function UseCases() {
  const [activeIdx, setActiveIdx] = useState(0);

  const goNext = () => setActiveIdx((prev) => (prev + 1) % USE_CASES.length);
  const goPrev = () =>
    setActiveIdx((prev) => (prev - 1 + USE_CASES.length) % USE_CASES.length);

  const ActiveMock = MOCK_UIS[activeIdx];

  return (
    <section
      className="py-18 bg-surface relative overflow-hidden w-full"
      id="use-cases"
    >
      <div className="mx-auto max-w-7xl px-2 w-full relative z-10">
        {/* ─── Section Header ─── */}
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
              Two AI Systems. Every Channel Covered.
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl md:text-6xl text-main mb-2 md:mb-4 leading-none"
          >
            Never Lose Another Lead to{" "}
            <span className="text-gradient-underline">Slow Response.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-5xl md:px-2"
          >
            Whether they call, text, DM, or fill out a form — your AI employee
            answers instantly, qualifies the lead, and books the appointment
            while you stay focused on the job.
          </motion.p>
        </div>

        {/* ─── Main Card Section with Side Navigation ─── */}
        <div className="relative w-full max-w-7xl mx-auto px-4 md:px-8 flex items-center">
          {/* Left Arrow Button */}
          <button
            onClick={goPrev}
            className="absolute left-0 md:left-2 z-20 p-2.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-md transition-all cursor-pointer flex items-center justify-center size-10 md:size-12 top-1/2 -translate-y-1/2"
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
            className="w-full"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                className="relative bg-bg border border-border rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 h-full w-full"
              >
                {activeIdx === 0 && (
                  <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-accent/8 rounded-full blur-[50px] pointer-events-none" />
                )}
                {activeIdx === 1 && (
                  <div className="absolute -top-15 -left-15 w-48 h-48 bg-accent/8 rounded-full blur-[60px] pointer-events-none" />
                )}
                {/* ─── Left: Text Content ─── */}
                <div className="px-6 md:px-12 py-8 md:py-10 flex flex-col justify-between h-full md:col-span-6">
                  <div>
                    <span className="inline-block text-xs font-sans font-bold uppercase tracking-wider text-brand bg-brand/5 px-2.5 py-1 rounded-md border border-brand/20 mb-4">
                      {activeIdx === 0
                        ? "Text & Chat Channels"
                        : "Voice & Phone Calls"}
                    </span>

                    <h3 className="text-3xl md:text-5xl font-bold text-accent mb-3">
                      {USE_CASES[activeIdx].name}
                    </h3>

                    <p className="text-lg text-muted leading-snug font-medium mb-6">
                      {USE_CASES[activeIdx].pitch}
                    </p>

                    {/* Feature bullets */}
                    <div className="space-y-3 mb-5">
                      {USE_CASES[activeIdx].bullets.map((bullet, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 text-lg text-main font-medium"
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
                  <div className="border-t border-border pt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href="/book-a-call"
                      className="inline-flex items-center justify-center gap-1.5 bg-brand text-white font-semibold text-lg px-6 py-1.75 rounded-full hover:bg-transparent hover:text-brand border-2 border-brand transition-color duration-200 shadow-md cursor-pointer"
                    >
                      Book a Call
                      <CalendarPlus className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/#roi-calculator"
                      className="inline-flex items-center justify-center gap-1.5 hover:bg-brand hover:text-white font-semibold text-lg px-6 py-1.75 rounded-full bg-transparent text-brand border-2 border-brand transition-color duration-200 shadow-md cursor-pointer"
                    >
                      Calculate Your ROI
                      <Calculator className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* ─── Right: Mock UI ─── */}
                <div className="md:col-span-6 bg-bg border-t md:border-t-0 md:border-l border-border">
                  <ActiveMock />
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Arrow Button */}
          <button
            onClick={goNext}
            className="absolute right-0 md:right-2 z-20 p-2.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-md transition-all cursor-pointer flex items-center justify-center size-10 md:size-12 top-1/2 -translate-y-1/2"
            aria-label="Go to Next"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
