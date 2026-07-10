"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CircleDollarSign,
  Clock,
  Calendar,
  CheckCircle,
  CalendarClock,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import TestimonialsSection from "@/components/testimonials";

export default function ResultsPage() {
  const caseStudies = [
    {
      client: "Apex Roofing & Restoration",
      vertical: "Roofing Contractor",
      size: "12 Crew Members",
      leak: "Missing 20+ after-hours calls/week due to crew being on jobs or asleep.",
      action:
        "Connected Vapi inbound voice lines, Twilio SMS campaigns, and integrated with Jobber CRM.",
      results: {
        duration: "First 90 Days",
        appointments: "62 Booked",
        responseTime: "Under 15s avg.",
        answerRate: "99.4%",
        recoveredRevenue: "$31,000 est.",
      },
      quote:
        "Before Zero Headache, we were burning marketing money on Google Ads only for calls to go to voicemail. Now every caller is instantly qualified and booked on the spot.",
      author: "John D., Owner",
    },
    {
      client: "Vanguard Home Services",
      vertical: "HVAC Services",
      size: "8 Dispatch Vehicles",
      leak: "High call volume in peak summer causing 15%+ dropped calls during dispatch bottlenecks.",
      action:
        "Connected live phone integration for concurrency, WhatsApp business chat flow, synced to Housecall Pro CRM.",
      results: {
        duration: "First 90 Days",
        appointments: "104 Booked",
        responseTime: "Instant",
        answerRate: "100% concurrent",
        recoveredRevenue: "$52,000 est.",
      },
      quote:
        "Our dispatchers were overwhelmed. Putting Zero Headache on our lines was like having an infinite front-desk team that never sleeps and logs everything straight into Housecall.",
      author: "Sarah M., Operations Director",
    },
  ];

  return (
    <main className="flex-1 flex flex-col w-full relative bg-bg overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex items-center pt-22 pb-10 md:pb-20 md:pt-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto max-w-7xl relative z-10 flex flex-col items-center justify-center">
          <div className="w-full flex flex-col items-center text-center pb-8 md:pb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-brand">
                Verified Case Studies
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
                Real Booked Revenue.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-muted font-medium mx-auto max-w-5xl"
            >
              See how we capture, qualify, and book leads that used to slip
              away, directly increasing top-line revenue.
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
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mx-auto md:mt-1"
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

          {/* Case Studies cards list */}
          <div className="space-y-16">
            {caseStudies.map((study, i) => (
              <div
                key={i}
                className="bg-surface/50 backdrop-blur-md border border-border/80 rounded-4xl p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left hover:border-brand/35 hover:shadow-md transition-all duration-300"
              >
                {/* Info and narrative column */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-xs font-sans font-bold text-brand uppercase tracking-wider block mb-1">
                      {study.vertical} · {study.size}
                    </span>
                    <h3 className="text-3xl font-serif font-bold text-main">
                      {study.client}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-accent font-bold font-sans">
                        The Leak:
                      </h4>
                      <p className="text-base text-muted font-medium mt-1 leading-normal">
                        {study.leak}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-brand font-bold font-sans">
                        What We Configured:
                      </h4>
                      <p className="text-base text-muted font-medium mt-1 leading-normal">
                        {study.action}
                      </p>
                    </div>
                  </div>

                  {/* Blockquote - Key quote highlight styled as elegant layout */}
                  <blockquote className="border-l-4 border-brand/50 pl-4 py-1.5 italic text-muted text-base font-serif leading-relaxed bg-brand/2 pr-4 rounded-r-xl">
                    &quot;{study.quote}&quot;
                    <span className="block text-xs font-sans font-bold text-main uppercase tracking-wider not-italic mt-3">
                      — {study.author}
                    </span>
                  </blockquote>
                </div>

                {/* Metrics Highlights Card - styled as Glassmorphic card */}
                <div className="lg:col-span-5 bg-surface/40 backdrop-blur-md border border-border/70 p-6 rounded-3xl space-y-6 w-full hover:border-brand/35 transition-all duration-300">
                  <span className="text-xs uppercase tracking-widest text-muted font-bold font-sans block">
                    Metrics ({study.results.duration})
                  </span>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface border border-border/60 p-4 rounded-2xl hover:border-brand/30 hover:shadow-xs transition-all duration-200">
                      <Calendar className="w-5 h-5 text-brand mb-1" />
                      <span className="block text-xl font-serif font-bold text-main">
                        {study.results.appointments}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-muted">
                        Appointments
                      </span>
                    </div>

                    <div className="bg-surface border border-border/60 p-4 rounded-2xl hover:border-brand/30 hover:shadow-xs transition-all duration-200">
                      <Clock className="w-5 h-5 text-brand mb-1" />
                      <span className="block text-xl font-serif font-bold text-main">
                        {study.results.responseTime}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-muted">
                        Response
                      </span>
                    </div>

                    <div className="bg-surface border border-border/60 p-4 rounded-2xl hover:border-brand/30 hover:shadow-xs transition-all duration-200">
                      <CheckCircle className="w-5 h-5 text-brand mb-1" />
                      <span className="block text-xl font-serif font-bold text-main">
                        {study.results.answerRate}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-muted">
                        Answer SLA
                      </span>
                    </div>

                    <div className="bg-brand/5 border border-brand/20 p-4 rounded-2xl hover:border-brand/45 hover:shadow-xs transition-all duration-200">
                      <CircleDollarSign className="w-5 h-5 text-brand mb-1" />
                      <span className="block text-xl font-serif font-bold text-brand">
                        {study.results.recoveredRevenue}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-muted">
                        Recovered
                      </span>
                    </div>
                  </div>
                  <div className="text-[11px] font-sans font-semibold text-muted/80 text-center leading-relaxed">
                    *Revenue estimates calculated using the client's average job
                    ticket price multiplied by completed bookings.
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-surface" />
    </main>
  );
}
