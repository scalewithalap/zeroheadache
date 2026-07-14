"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  Star,
  Sparkles,
  PhoneIncoming,
  MessageCircle,
  Mail,
  BotMessageSquare,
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
import { LogoMarquee } from "@/components/shared/logo-marquee";

export default function SolutionsContent() {
  return (
    <main className="min-h-screen bg-bg relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative z-10 pt-22 md:pt-32">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="text-center mx-auto max-w-7xl relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4 md:mb-6"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Our Solutions & AI Systems
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight ml-2.5"
          >
            One Platform. One AI Agent.{" "}
            <span className="text-gradient-underline">One Mission.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-lg md:text-xl text-main font-medium mx-auto max-w-6xl md:px-4"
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
              Book a Call
              <CalendarClock className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.35 }}
          >
            <LogoMarquee className="pt-8 md:pt-16 pb-5 md:pb-10 relative z-10" />
          </motion.div>
        </div>

        {/* System 1: Speed to Lead Heading */}
        <div className="mx-auto py-9 md:py-18 relative bg-bg border-t border-border">
          <div className="relative mx-auto max-w-7xl bg-bg">
            <div className="mx-auto text-center mb-3 md:mb-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.25, delay: 0.1 }}
                className="flex items-center justify-center gap-3 mb-4"
              >
                <div className="h-px w-8 bg-brand/30" />
                <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
                  System 01: Speed-to-Lead
                </p>
                <div className="h-px w-8 bg-brand/30" />
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.25, delay: 0.15 }}
                className="italic text-4xl md:text-6xl text-main mb-2 md:mb-4 leading-none ml-2.25 tracking-[-1]"
              >
                Stop Losing Customers when{" "}
                <span className="text-gradient-underline">
                  You're Off the Clock.
                </span>
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.25, delay: 0.2 }}
                className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-6xl md:px-6"
              >
                An AI agent that responds to your chats, SMS, emails, DMs, etc.
                in seconds. It asks the right questions, books jobs straight
                onto your calendar & push the details to your CRM, 24/7.
              </motion.p>
            </div>
            <div className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 1. Intro Card (Spans 2 cols) */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                  className="h-full md:col-span-2 bg-bg border p-6 md:p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between group border-brand/30 hover:border-brand/50 shadow-md transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-linear-to-b to-brand/5 from-transparent pointer-events-none" />

                  <div className="relative z-10 flex flex-col justify-between h-full">
                    {/* Top: Narrative Copy */}
                    <div className="space-y-3.5 text-left">
                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-1] italic leading-[1.15] text-brand">
                        Every text, chat, email & DM answered right away, even
                        while you sleep.
                      </h3>
                      <p className="text-main text-base md:text-lg font-medium leading-relaxed">
                        When a customer messages you after hours, they expect a
                        reply. If they don't get one, they quickly move to the
                        next business on their list. This system handles the
                        entire conversation automatically, so your team wakes up
                        to new meetings on their calendar instead of chasing
                        cold leads.
                      </p>
                    </div>

                    {/* Bottom: Simple list */}
                    <div className="flex flex-col gap-3.5 md:gap-4 text-left mt-8 lg:mt-auto leading-0">
                      {[
                        "Answers SMS, web chat, and DMs immediately.",
                        "Texts new form-fills while they hold their phone.",
                        "Asks your exact qualification questions.",
                        "Pushes the full transcript into your CRM.",
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3.5">
                          <span className="leading-0 w-6 h-6 rounded-full bg-brand/10 text-brand flex items-center justify-center text-xs font-sans font-bold shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="text-muted font-medium text-md md:text-lg leading-0 mt-0.5">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* 2. Interactive Simulator Card (Spans 1 col) */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="md:min-h-[485px] flex flex-col justify-center md:col-span-1 bg-bg border border-brand/30 hover:border-brand/50 rounded-3xl relative overflow-hidden group shadow-md transition-all duration-300 h-full"
                >
                  <div className="absolute inset-0 bg-linear-to-b from-brand/5 to-transparent pointer-events-none" />
                  <SpeedToLeadMock />
                </motion.div>

                {/* 3. Metric & Success Card (Spans 1 col) */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="h-full md:col-span-1 bg-accent/5 border border-accent/20 p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden group hover:border-accent/40 shadow-md transition-all duration-300 min-h-[300px]"
                >
                  <div className="absolute -right-10 -bottom-10 w-36 h-36 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-base font-sans font-bold uppercase tracking-wider text-main leading-none">
                        155+ Jobs Booked
                      </span>
                      <div className="flex gap-0.5 text-accent">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-accent" />
                        ))}
                      </div>
                    </div>
                    <div className="mt-8">
                      <h3 className="text-5xl md:text-7xl font-serif text-accent font-extrabold tracking-tight">
                        US$65,500+
                      </h3>
                      <p className="text-main/90 font-semibold text-md mt-2.5 leading-snug">
                        One of our customers, Elena, managing partner of a chain
                        of med spas (3 locations), recovered more than $65,500
                        in the first 60 days of going live.
                      </p>
                    </div>
                    <div className="mt-4">
                      <Link
                        href="/book-a-call"
                        className="inline-flex items-center gap-2 bg-accent hover:bg-brand text-white font-bold text-lg px-6 py-3.5 rounded-xl transition-all duration-200 shadow-md cursor-pointer"
                      >
                        Book a Discovery Call
                        <CalendarClock className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>

                {/* 4. Key Features & Integrations Card (Spans 2 cols) */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="h-full md:col-span-2 bg-bg border p-8 md:p-12 rounded-3xl flex flex-col items-center justify-center text-center relative overflow-hidden group border-brand/30 hover:border-brand/50 shadow-md transition-all duration-300 min-h-[350px]"
                >
                  <div className="absolute inset-0 bg-linear-to-b from-brand/5 to-transparent pointer-events-none" />

                  {/* FLOATING LOGOS */}
                  {/* Instagram - Top Left */}
                  <motion.div
                    animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                    }}
                    className="absolute top-[22%] -translate-y-1/2 left-8 md:left-14 p-3.5 bg-white border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
                  >
                    <Image
                      src="/logos/instagram.svg"
                      alt="Instagram"
                      width={22}
                      height={22}
                      className="w-5.5 h-5.5"
                    />
                  </motion.div>

                  {/* Messenger - Middle Left */}
                  <motion.div
                    animate={{ y: [0, -6, 0], x: [0, -6, 0] }}
                    transition={{
                      duration: 5.5,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: 0.3,
                    }}
                    className="absolute top-[41%] -translate-y-1/2 left-4 md:left-10 p-3.5 bg-white border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
                  >
                    <Image
                      src="/logos/messenger.svg"
                      alt="Messenger"
                      width={22}
                      height={22}
                      className="w-5.5 h-5.5"
                    />
                  </motion.div>

                  {/* WhatsApp - Lower Middle Left */}
                  <motion.div
                    animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: 0.5,
                    }}
                    className="absolute top-[59%] -translate-y-1/2 left-4 md:left-10 p-3.5 bg-white border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
                  >
                    <Image
                      src="/logos/whatsapp.svg"
                      alt="WhatsApp"
                      width={22}
                      height={22}
                      className="w-5.5 h-5.5"
                    />
                  </motion.div>

                  {/* Telegram - Bottom Left */}
                  <motion.div
                    animate={{ y: [0, 6, 0], x: [0, 6, 0] }}
                    transition={{
                      duration: 5.4,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: 0.8,
                    }}
                    className="absolute top-[78%] -translate-y-1/2 left-8 md:left-14 p-3.5 bg-white border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
                  >
                    <Image
                      src="/logos/telegram.svg"
                      alt="Telegram"
                      width={22}
                      height={22}
                      className="w-5.5 h-5.5"
                    />
                  </motion.div>

                  {/* SMS/Text - Top Right */}
                  <motion.div
                    animate={{ y: [0, -8, 0], x: [0, -4, 0] }}
                    transition={{
                      duration: 5.2,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: 0.2,
                    }}
                    className="absolute top-[22%] -translate-y-1/2 right-8 md:right-14 p-3.5 bg-white border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer text-blue-500"
                  >
                    <MessageCircle className="w-5.5 h-5.5" />
                  </motion.div>

                  {/* Email - Middle Right */}
                  <motion.div
                    animate={{ y: [0, -6, 0], x: [0, 6, 0] }}
                    transition={{
                      duration: 5.7,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: 0.4,
                    }}
                    className="absolute top-[41%] -translate-y-1/2 right-4 md:right-10 p-3.5 bg-white border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer text-red-500"
                  >
                    <Mail className="w-5.5 h-5.5" />
                  </motion.div>

                  {/* Google LSA - Lower Middle Right */}
                  <motion.div
                    animate={{ y: [0, 6, 0], x: [0, 3, 0] }}
                    transition={{
                      duration: 5.1,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: 1.2,
                    }}
                    className="absolute top-[59%] -translate-y-1/2 right-4 md:right-10 p-3.5 bg-white border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
                  >
                    <Image
                      src="/logos/google.svg"
                      alt="Google"
                      width={22}
                      height={22}
                      className="w-5.5 h-5.5"
                    />
                  </motion.div>

                  {/* AI Chatbot - Bottom Right */}
                  <motion.div
                    animate={{ y: [0, 8, 0], x: [0, 4, 0] }}
                    transition={{
                      duration: 5.9,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: 0.6,
                    }}
                    className="absolute top-[78%] -translate-y-1/2 right-8 md:right-14 p-3.5 bg-white border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer text-amber-500"
                  >
                    <BotMessageSquare className="w-5.5 h-5.5" />
                  </motion.div>

                  {/* CENTER COPY */}
                  <div className="relative z-10 max-w-lg mx-auto">
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-1] italic leading-[1.15] text-brand mb-2">
                      No new softwares to learn.
                    </h3>
                    <p className="text-base md:text-lg text-muted font-medium leading-relaxed">
                      The AI agent connects to multiple channels to answer your
                      SMS, web chats, emails & DMs. It reads your live calendar
                      for availability & pushes full conversation transcripts
                      straight into your CRM. Everything runs 24/7/365.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* System 2: AI Receptionist */}
        <div className="py-9 md:py-18 relative bg-surface border-t border-border mx-auto">
          <div className="max-w-7xl mx-auto relative grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-18 items-center z-10 bg-surface w-full">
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
                The AI voice receptionist picks up every call on the first ring,
                day or night. It sounds natural, checks your live calendar,
                books the slot, and routes an emergency or a complex question to
                a human the moment one shows up.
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
                  <span className="text-accent font-bold">145 jobs</span> in the
                  first 30 days.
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
        </div>

        {/* System 3: Outbound */}
        <div className="mx-auto py-9 md:py-18 relative bg-bg border-t border-border">
          <div className="max-w-7xl mx-auto relative grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-18 items-center z-10">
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
                unresponsive quotes, rebooks no-shows, asks for reviews after a
                job, and reactivates dormant customers, all on your approved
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
                  <span className="text-brand font-bold">210 jobs</span> in the
                  first 90 days.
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
                    <Sparkles className="w-3.5 h-3.5" /> AI Outbound Automation
                  </div>
                </div>
                <div className="flex-1 min-h-[380px] bg-bg flex items-center justify-center">
                  <OutboundMock />
                </div>
              </div>
            </motion.div>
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
