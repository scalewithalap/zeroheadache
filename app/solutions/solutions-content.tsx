"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  Star,
  Sparkles,
  BotMessageSquare,
  PhoneIncoming,
} from "lucide-react";
import TestimonialsSection from "@/components/testimonials";
import FounderNote from "@/components/founder";
import Faq from "@/components/faq";
import { solutionsFaqs } from "@/lib/faqs";
import {
  SpeedToLeadMock,
  ReceptionistMock,
  OutboundMock,
} from "@/components/use-cases/use-case-visuals";
import Image from "next/image";

export default function SolutionsContent() {
  return (
    <main className="min-h-screen bg-bg relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative z-10 pt-22 pb-10 md:pb-20 md:pt-32">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto max-w-7xl relative z-10">
          <div className="text-center mx-auto mb-8 md:mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
                Our AI Agent & Solutions
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight"
            >
              One Platform.{" "}
              <span className="text-gradient-underline">
                Three AI Systems. One Mission.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-main font-medium mx-auto max-w-6xl"
            >
              Zero Headache isn't just an answering service. It is three
              interconnected AI systems designed to capture leads, answer calls,
              and follow up automatically.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left py-6 md:py-8"
            >
              {/* Avatar Stack */}
              <div className="flex -space-x-3 overflow-hidden">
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
                    Rated 5.0 by the top founders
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
                Book a Call
                <CalendarClock className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <div className="relative mt-12 md:mt-18">
            {/* System 1: Speed to Lead */}
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-18 items-center mb-12 md:mb-18 z-10">
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="order-2 lg:order-1"
              >
                <h2 className="text-3xl md:text-5xl font-bold text-brand mb-6 tracking-tight font-serif italic leading-14">
                  Every text, chat, email & DM answered right away.
                </h2>
                <p className="text-lg text-muted font-medium mb-6 leading-relaxed">
                  When a customer sends an Instagram DM at 10 PM or opens your
                  web chat, they expect an answer now. If they don't get one,
                  they message the next business on the list before morning.
                </p>
                <p className="text-lg text-muted font-medium mb-8 leading-relaxed">
                  This system answers inbound messages across 12 text-based
                  channels right away. It asks your exact qualification
                  questions, reads your live calendar, and books the appointment
                  straight into your CRM, with the full conversation logged for
                  your team.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    "Replies to SMS, web chat, and DMs in seconds",
                    "Texts form-fills while they still hold their phone",
                    "Runs your exact qualification questions, not a script",
                    "Syncs the full transcript to your CRM in real time",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 bg-surface border border-border/80 rounded-2xl hover:border-brand/40 hover:shadow-xs transition-all duration-200"
                    >
                      <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                      <span className="text-main font-medium text-sm leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-1 gap-y-3 mb-2">
                  <p className="text-sm font-sans font-semibold text-muted">
                    One clinic recovered{" "}
                    <span className="text-brand font-bold">$42,500</span> in the
                    first 60 days.
                  </p>
                  <Link
                    href="/book-a-call"
                    className="inline-flex items-center gap-1.5 text-sm font-sans font-bold text-brand hover:text-brand/80 transition-colors"
                  >
                    Book a discovery call
                    <CalendarClock className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="order-1 lg:order-2 relative"
              >
                {/* Glow Backdrop */}
                <div className="absolute -inset-4 rounded-[40px] bg-brand/5 blur-3xl pointer-events-none" />

                {/* macOS Windows Frame Shell */}
                <div className="w-full flex flex-col bg-white rounded-3xl border border-border/80 shadow-2xl overflow-hidden relative">
                  <div className="relative flex items-center justify-center px-5 py-3.5 bg-surface-2/45 border-b border-border/60 select-none">
                    <div className="absolute left-5 flex gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-500 border border-red-500" />
                      <span className="w-3 h-3 rounded-full bg-yellow-500 border border-yellow-500" />
                      <span className="w-3 h-3 rounded-full bg-green-500 border border-green-500" />
                    </div>
                    <div className="text-xs font-sans font-bold uppercase tracking-widest text-muted/50 flex items-center gap-1.5">
                      <BotMessageSquare className="w-4 h-4" /> AI Speed-to-Lead
                      System
                    </div>
                  </div>
                  <div className="flex-1 min-h-[380px] bg-bg flex items-center justify-center">
                    <SpeedToLeadMock />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* System 2: AI Receptionist */}
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-18 items-center mb-12 md:mb-18 z-10">
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="order-1 lg:order-1 relative"
              >
                {/* Glow Backdrop */}
                <div className="absolute -inset-4 rounded-[40px] bg-accent/5 blur-3xl pointer-events-none" />

                {/* macOS Windows Frame Shell */}
                <div className="w-full flex flex-col bg-white rounded-3xl border border-border/80 shadow-2xl overflow-hidden relative">
                  <div className="relative flex items-center justify-center px-5 py-3.5 bg-surface-2/45 border-b border-border/60 select-none">
                    <div className="absolute left-5 flex gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-500 border border-red-500" />
                      <span className="w-3 h-3 rounded-full bg-yellow-500 border border-yellow-500" />
                      <span className="w-3 h-3 rounded-full bg-green-500 border border-green-500" />
                    </div>
                    <div className="text-xs font-sans font-bold uppercase tracking-widest text-muted/50 flex items-center gap-1.5">
                      <PhoneIncoming className="w-3.5 h-3.5" /> AI Receptionist
                    </div>
                  </div>
                  <div className="flex-1 min-h-[380px] bg-bg flex items-center justify-center">
                    <ReceptionistMock />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="order-2 lg:order-2"
              >
                <h2 className="text-3xl md:text-5xl font-bold text-accent mb-6 tracking-tight font-serif italic leading-14">
                  Every call picked up on the first ring, 24/7.
                </h2>
                <p className="text-lg text-muted font-medium mb-6 leading-relaxed">
                  Your dispatchers and technicians should be on the job, not
                  triaging calls. A traditional answering service means hold
                  times, wrong messages, and high fees for every minute someone
                  waits on the line.
                </p>
                <p className="text-lg text-muted font-medium mb-8 leading-relaxed">
                  The AI voice receptionist picks up every call on the first
                  ring, day or night. It sounds natural, checks your live
                  calendar, books the slot, and routes an emergency or a complex
                  question to a human the moment one shows up.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    "No hold times, no voicemail, no missed calls",
                    "Covers after-hours, overflow, and weekends",
                    "Reads your live calendar before offering a slot",
                    "Live-transfers emergencies straight to your on-call team",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 bg-surface border border-border/80 rounded-2xl hover:border-accent/40 hover:shadow-xs transition-all duration-200"
                    >
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-main font-medium text-sm leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-1 gap-y-3 mb-2">
                  <p className="text-sm font-sans font-semibold text-muted">
                    One HVAC contractor booked{" "}
                    <span className="text-accent font-bold">145 jobs</span> in
                    the first 30 days.
                  </p>
                  <Link
                    href="/book-a-call"
                    className="inline-flex items-center gap-1.5 text-sm font-sans font-bold text-accent hover:text-accent/80 transition-colors"
                  >
                    Explore the Demo
                    <CalendarClock className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* System 3: Outbound */}
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-18 items-center z-10">
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="order-2 lg:order-1"
              >
                <h2 className="text-3xl md:text-5xl font-bold text-brand mb-6 tracking-tight font-serif italic leading-14">
                  The leads you already paid for, recovered automatically.
                </h2>
                <p className="text-lg text-muted font-medium mb-6 leading-relaxed">
                  Answering leads is half of it. The other half is the revenue
                  sitting in leads that went quiet, customers who no-showed, and
                  past clients due for routine work that no one is calling.
                </p>
                <p className="text-lg text-muted font-medium mb-8 leading-relaxed">
                  The outbound system runs multi-touch text, email, and call
                  sequences to recover that revenue. It follows up with
                  unresponsive quotes, rebooks no-shows, asks for reviews after
                  a job, and reactivates dormant customers, all on your approved
                  schedule. The moment a customer replies, it stops.
                </p>

                <div className="flex flex-col gap-3.5 mb-8 border-l border-border/70 pl-6 ml-3">
                  {[
                    "Follows up with unresponsive quotes on a cadence",
                    "Rebooks no-shows by text, email, and call",
                    "Requests reviews after a completed job",
                    "Reactivates dormant customers for seasonal work",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="relative flex items-center gap-3.5 p-4 bg-surface border border-border/80 rounded-2xl hover:border-brand/40 hover:shadow-xs transition-all duration-300 group"
                    >
                      {/* Connector Dot */}
                      <span className="absolute left-[-30px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-border/80 group-hover:bg-brand border-2 border-bg group-hover:border-brand/20 transition-all duration-300 z-10" />

                      <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand/5 text-brand font-bold text-sm shrink-0 group-hover:bg-brand group-hover:text-bg transition-colors duration-300">
                        0{i + 1}
                      </div>
                      <span className="text-main font-semibold text-sm leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-1 gap-y-3 mb-2">
                  <p className="text-sm font-sans font-semibold text-muted">
                    One pest control company booked{" "}
                    <span className="text-brand font-bold">210 jobs</span> in
                    the first 90 days.
                  </p>
                  <Link
                    href="/book-a-call"
                    className="inline-flex items-center gap-1.5 text-sm font-sans font-bold text-brand hover:text-brand/80 transition-colors"
                  >
                    Talk to us.
                    <CalendarClock className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="order-1 lg:order-2 relative"
              >
                {/* Glow Backdrop */}
                <div className="absolute -inset-4 rounded-[40px] bg-brand/5 blur-3xl pointer-events-none" />

                {/* macOS Windows Frame Shell */}
                <div className="w-full flex flex-col bg-white rounded-3xl border border-border/80 shadow-2xl overflow-hidden relative">
                  <div className="relative flex items-center justify-center px-5 py-3.5 bg-surface-2/45 border-b border-border/60 select-none">
                    <div className="absolute left-5 flex gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-500 border border-red-500" />
                      <span className="w-3 h-3 rounded-full bg-yellow-500 border border-yellow-500" />
                      <span className="w-3 h-3 rounded-full bg-green-500 border border-green-500" />
                    </div>
                    <div className="text-xs font-sans font-bold uppercase tracking-widest text-muted/50 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> AI Outbound
                      Automation
                    </div>
                  </div>
                  <div className="flex-1 min-h-[380px] bg-bg flex items-center justify-center">
                    <OutboundMock />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection className="bg-surface" />

      {/* ─── Founder Note Section ─── */}
      <FounderNote />

      {/* Interactive FAQs Accordion */}
      <Faq faqs={solutionsFaqs} className="bg-surface mt-0" />
    </main>
  );
}
