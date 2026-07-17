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
      "Responds to every text, DM, web chat, and form fill-ups within seconds. It qualifies the leads against your rules, answers the callers' questions, and books the appointments across 12 channels, day and night.",
    bullets: [
      {
        icon: <Zap className="w-4 h-4" />,
        text: "Replies to every text, DM & chat — 24/7",
      },
      {
        icon: <Target className="w-4 h-4" />,
        text: "Auto-qualifies & books into your calendar",
      },
      {
        icon: <RefreshCw className="w-4 h-4" />,
        text: "Feeds qualified leads directly into your CRM",
      },
    ],
  },
  {
    id: "ai-receptionist",
    name: "AI Receptionist System",
    pitch:
      "Answers every inbound call in a natural voice trained on your services. It books, reschedules, and confirms appointments, handles common questions, and live-transfers emergencies to your on-call person.",
    bullets: [
      {
        icon: <Phone className="w-4 h-4" />,
        text: "Picks up every call under 10s — 24/7",
      },
      {
        icon: <Link2 className="w-4 h-4" />,
        text: "Live-transfers hot leads to your on-call team",
      },
      {
        icon: <CalendarCheck className="w-4 h-4" />,
        text: "Books, reschedules, and confirms appointments",
      },
    ],
  },
  {
    id: "ai-outbound",
    name: "AI Outbound System",
    pitch:
      "The leads you have already paid for do not disappear when they go quiet. This system calls, texts & emails leads who stopped responding, and requests reviews after a job is done. It runs on a schedule you approve.",
    bullets: [
      {
        icon: <Send className="w-4 h-4" />,
        text: "Reaches out to unresponsive leads automatically",
      },
      {
        icon: <RotateCcw className="w-4 h-4" />,
        text: "Reschedules no-shows and cancellations",
      },
      {
        icon: <Star className="w-4 h-4" />,
        text: "Requests reviews after a job is finished",
      },
    ],
  },
];

const MOCK_UIS = [SpeedToLeadMock, ReceptionistMock, OutboundMock];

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
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              ONE AI AGENT, THREE SYSTEMS THAT PAY FOR THEMSELVES
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl md:text-6xl text-main mb-2 md:mb-4 leading-none ml-2 tracking-[-0.5]"
          >
            Never Lose Another Lead to{" "}
            <span className="text-gradient-underline">Slow Responses.</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-5xl md:px-6"
          >
            Whether they call, text, DM, or fill out a form, your AI agent
            answers instantly, pre-qualifies, and books directly into your CRM.
            You stay on the job. It keeps the calendar full.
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
                {activeIdx === 2 && (
                  <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-accent/8 rounded-full blur-[50px] pointer-events-none" />
                )}
                {/* ─── Left: Text Content ─── */}
                <div className="px-6 md:px-12 py-8 md:py-10 flex flex-col justify-between h-full md:col-span-6">
                  <div>
                    <span className="inline-block text-xs font-sans font-bold uppercase tracking-wider text-brand bg-brand/5 px-2.5 py-1 rounded-md border border-brand/20 mb-4">
                      {activeIdx === 0
                        ? "Text & Chat Channels"
                        : activeIdx === 1
                          ? "Voice & Phone Calls"
                          : "Outbound Follow-Up"}
                    </span>

                    <h3 className="text-3xl md:text-5xl font-bold text-accent mb-3">
                      {USE_CASES[activeIdx].name}
                    </h3>

                    <p className="text-lg text-muted font-medium mb-5">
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
                          <span>{bullet.text}</span>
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
                      href="/solutions"
                      className="inline-flex items-center justify-center gap-1.5 hover:bg-brand hover:text-white font-semibold text-lg px-6 py-1.75 rounded-full bg-transparent text-brand border-2 border-brand transition-color duration-200 shadow-md cursor-pointer"
                    >
                      Learn more
                      <ExternalLink className="w-4 h-4" strokeWidth={2.25} />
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

        {/* Guarantee Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 md:mt-8 mx-auto max-w-7xl px-4 md:px-8 w-full"
        >
          <div className="shadow-sm bg-surface border border-accent/20 rounded-3xl p-5 md:p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="shrink-0 w-12 h-12 rounded-full bg-accent/5 border border-accent/15 flex items-center justify-center text-accent">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <p className="text-base md:text-lg text-main font-medium leading-snug">
              <span className="font-bold text-accent">
                30-Day Performance Guarantee
              </span>{" "}
              — We mutually agree on an appointments target during onboarding.
              If we don't meet that target in the first 30 days after going
              live, your next month is free.{" "}
              <Link
                href="/legal/sla-terms"
                className="inline-flex items-center text-brand font-medium underline gap-1.25 cursor-pointer"
              >
                Learn more
                <ExternalLink
                  className="w-3.5 h-3.5 mt-0.25"
                  strokeWidth={2.25}
                />
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
