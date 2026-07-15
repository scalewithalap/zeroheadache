"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  CalendarClock,
  Star,
  PhoneIncoming,
  MessageCircle,
  Mail,
  BotMessageSquare,
  PhoneOutgoing,
} from "lucide-react";
import {
  SpeedToLeadMock,
  ReceptionistMock,
  OutboundMock,
} from "@/components/use-cases/use-case-visuals";

export function SpeedToLeadSystem() {
  return (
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
            className="italic text-4xl md:text-6xl text-main mb-2 md:mb-4 leading-none ml-2.25 tracking-[-0.5]"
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
            className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-6xl"
          >
            An AI agent that responds to your chats, SMS, emails, DMs, etc. in
            seconds. It asks the right questions, books jobs straight onto your
            calendar & push the details to your CRM, 24/7.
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
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.5] italic leading-[1.15] text-brand">
                    Every text, chat, email & DM answered right away, even while
                    you sleep.
                  </h3>
                  <p className="text-main text-base md:text-lg font-medium leading-relaxed">
                    When a customer messages you after hours, they expect a
                    reply. If they don't get one, they quickly move to the next
                    business on their list. This system handles the entire
                    conversation automatically, so your team wakes up to new
                    meetings on their calendar instead of chasing cold leads.
                  </p>
                </div>

                {/* Bottom: Simple list */}
                <div className="flex flex-col gap-3.5 md:gap-4 text-left mt-8 lg:mt-auto leading-0">
                  {[
                    "Responds to every text SMS, web chats, emails, DMs, etc. in seconds.",
                    "Instantly texts new website form-fills while they still have their phone in hand.",
                    "Asks your exact qualifying questions before allowing them to book a meeting.",
                    "Pushes the full conversation transcript and lead details straight into your CRM.",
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
                    One of our customers, Elena, managing partner of a chain of
                    med spas (3 locations), recovered more than $65,500 in the
                    first 60 days of going live.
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
                className="absolute top-[22%] -translate-y-1/2 left-8 md:left-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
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
                className="absolute top-[41%] -translate-y-1/2 left-4 md:left-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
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
                className="absolute top-[59%] -translate-y-1/2 left-4 md:left-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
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
                className="absolute top-[78%] -translate-y-1/2 left-8 md:left-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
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
                className="absolute top-[22%] -translate-y-1/2 right-8 md:right-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer text-blue-500"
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
                className="absolute top-[41%] -translate-y-1/2 right-4 md:right-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer text-red-500"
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
                className="absolute top-[59%] -translate-y-1/2 right-4 md:right-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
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
                className="absolute top-[78%] -translate-y-1/2 right-8 md:right-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer text-amber-500"
              >
                <BotMessageSquare className="w-5.5 h-5.5" />
              </motion.div>

              {/* CENTER COPY */}
              <div className="relative z-10 max-w-xl mx-auto">
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.5] italic leading-[1.15] text-brand mb-2">
                  No new softwares to learn.
                </h3>
                <p className="text-base md:text-lg text-muted font-medium leading-relaxed">
                  The AI agent connects to multiple channels to answer your SMS,
                  web chats, emails & DMs. It reads your live calendar for
                  availability & pushes full conversation transcripts straight
                  into your CRM. Everything runs 24/7/365.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReceptionistSystem() {
  return (
    <div className="mx-auto py-9 md:py-18 relative bg-surface border-t border-border">
      <div className="relative mx-auto max-w-7xl bg-surface">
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
              System 02: AI Voice Receptionist
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl md:text-6xl text-main mb-2 md:mb-4 leading-none ml-2.25 tracking-[-0.5]"
          >
            Answer Every Call on{" "}
            <span className="text-gradient-underline">the First Ring.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-4xl md:px-4"
          >
            Your team should be on the job, not triaging calls. A traditional
            answering service means hold times, wrong messages, and high fees
            for every minute someone waits.
          </motion.p>
        </div>
        <div className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. Interactive Simulator Card (Spans 1 col) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="md:min-h-[485px] flex flex-col justify-center md:col-span-1 bg-surface border border-accent/30 hover:border-accent/50 rounded-3xl relative overflow-hidden group shadow-md transition-all duration-300 h-full"
            >
              <div className="absolute inset-0 bg-linear-to-b from-accent/5 to-transparent pointer-events-none" />
              <ReceptionistMock />
            </motion.div>

            {/* 2. Intro Card (Spans 2 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="h-full md:col-span-2 bg-surface border p-6 md:p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between group border-accent/30 hover:border-accent/50 shadow-md transition-all duration-300"
            >
              <div className="absolute inset-0 bg-linear-to-b to-accent/5 from-transparent pointer-events-none" />

              <div className="relative z-10 flex flex-col justify-between h-full">
                {/* Top: Narrative Copy */}
                <div className="space-y-3.5 text-left">
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.5] italic leading-[1.15] text-accent">
                    Never lose another job because you were busy with operations
                    or away from your phone.
                  </h3>
                  <p className="text-main text-base md:text-lg font-medium leading-relaxed">
                    When a customer calls with an emergency, they hang up if
                    they hit a voicemail or an answering service hold queue. The
                    AI voice agent picks up instantly, sounds completely
                    natural, and handles the call exactly how you would—booking
                    the job and routing emergencies directly to your on-call
                    techs.
                  </p>
                </div>

                {/* Bottom: Simple list */}
                <div className="flex flex-col gap-3.5 md:gap-4 text-left mt-8 lg:mt-auto leading-0">
                  {[
                    "Picks up instantly on the very first ring, completely eliminating hold times.",
                    "Securely reads your live service calendar to automatically book new jobs.",
                    "Provides 24/7 coverage for after-hours, weekends & high-volume overflow.",
                    "Instantly live-transfers critical emergencies directly to your human executive.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3.5">
                      <span className="leading-0 w-6 h-6 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xs font-sans font-bold shrink-0 mt-0.5">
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

            {/* 3. Key Features & Integrations Card (Spans 2 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="h-full md:col-span-2 bg-surface border p-8 md:p-12 rounded-3xl flex flex-col items-center justify-center text-center relative overflow-hidden group border-accent/30 hover:border-accent/50 shadow-md transition-all duration-300 min-h-[350px]"
            >
              <div className="absolute inset-0 bg-linear-to-b from-accent/5 to-transparent pointer-events-none" />

              {/* Floating Icons */}
              {/* PhoneIncoming - Top Left */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
                className="absolute top-[22%] -translate-y-1/2 left-8 md:left-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer text-accent"
              >
                <PhoneIncoming className="w-5.5 h-5.5" />
              </motion.div>

              {/* Google Calendar - Middle Left */}
              <motion.div
                animate={{ y: [0, -6, 0], x: [0, -6, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.3,
                }}
                className="absolute top-[41%] -translate-y-1/2 left-4 md:left-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/google.svg"
                  alt="Google Calendar"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* Outlook Calendar - Lower Middle Left */}
              <motion.div
                animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute top-[59%] -translate-y-1/2 left-4 md:left-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/outlook.svg"
                  alt="Outlook Calendar"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* Google Sheets - Bottom Left */}
              <motion.div
                animate={{ y: [0, 6, 0], x: [0, 6, 0] }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.8,
                }}
                className="absolute top-[78%] -translate-y-1/2 left-8 md:left-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/googlesheets.svg"
                  alt="Google Sheets"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* HubSpot - Top Right */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, -4, 0] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.2,
                }}
                className="absolute top-[22%] -translate-y-1/2 right-8 md:right-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/hubspot.svg"
                  alt="HubSpot"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* ServiceTitan - Middle Right */}
              <motion.div
                animate={{ y: [0, -6, 0], x: [0, 6, 0] }}
                transition={{
                  duration: 5.7,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="absolute top-[41%] -translate-y-1/2 right-4 md:right-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/servicetitan.webp"
                  alt="ServiceTitan"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* JobNimbus - Lower Middle Right */}
              <motion.div
                animate={{ y: [0, 6, 0], x: [0, 3, 0] }}
                transition={{
                  duration: 5.1,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 1.2,
                }}
                className="absolute top-[59%] -translate-y-1/2 right-4 md:right-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/jobnimbus.svg"
                  alt="JobNimbus"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* CalendarClock - Bottom Right */}
              <motion.div
                animate={{ y: [0, 8, 0], x: [0, 4, 0] }}
                transition={{
                  duration: 5.9,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="absolute top-[78%] -translate-y-1/2 right-8 md:right-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer text-accent"
              >
                <CalendarClock className="w-5.5 h-5.5" />
              </motion.div>

              {/* CENTER COPY */}
              <div className="relative z-10 max-w-xl mx-auto">
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.5] italic leading-[1.15] text-accent mb-2">
                  Plugs with your existing number.
                </h3>
                <p className="text-base md:text-lg text-muted font-medium leading-relaxed">
                  Keep your current phone number while AI handles every call.
                  The AI agent connects to your existing VOIP or business line.
                  It reads your live service calendar to book appointments and
                  pushes the complete call transcript straight into your CRM.
                </p>
              </div>
            </motion.div>

            {/* 4. Metric & Success Card (Spans 1 col) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-full md:col-span-1 bg-brand/5 border border-brand/20 p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden group hover:border-brand/40 shadow-md transition-all duration-300 min-h-[300px]"
            >
              <div className="absolute -right-10 -bottom-10 w-36 h-36 bg-brand/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-base font-sans font-bold uppercase tracking-wider text-main leading-none">
                    145+ Emergencies Booked
                  </span>
                  <div className="flex gap-0.5 text-brand">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand" />
                    ))}
                  </div>
                </div>
                <div className="mt-8">
                  <h3 className="text-5xl md:text-7xl font-serif text-brand font-extrabold tracking-tight">
                    US$40,000+
                  </h3>
                  <p className="text-main/90 font-semibold text-md mt-2.5 leading-snug">
                    Mark, the owner of a Texas plumbing & HVAC company (12
                    trucks), booked 145 after-hours emergency calls in his first
                    month, adding $40k+ in recovered revenue simply by replacing
                    his traditional answering service.
                  </p>
                </div>
                <div className="mt-4">
                  <Link
                    href="/book-a-call"
                    className="inline-flex items-center gap-2 bg-brand hover:bg-accent text-white font-bold text-lg px-6 py-3.5 rounded-xl transition-all duration-200 shadow-md cursor-pointer"
                  >
                    Talk to Us
                    <PhoneOutgoing className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OutboundSystem() {
  return (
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
              System 03: Outbound Automation
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl md:text-6xl text-main mb-2 md:mb-4 leading-none ml-2.25 tracking-[-0.5]"
          >
            Recover Dead Leads 24/7{" "}
            <span className="text-gradient-underline">on Autopilot.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-4xl"
          >
            Answering leads is half of it. The other half is the revenue sitting
            in leads that went quiet, customers who no-showed, and past clients
            due for routine work that no one is calling.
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
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.5] italic leading-[1.15] text-brand">
                    Stop wasting your team's time manually chasing down cold
                    leads and no-shows.
                  </h3>
                  <p className="text-main text-base md:text-lg font-medium leading-relaxed">
                    Answering leads is only half the battle. The real money is
                    sitting in quotes that went quiet and customers who
                    no-showed. This system runs personalized multi-touch text,
                    email, and call sequences to recover them. The moment a
                    customer replies, it hands the conversation back to you.
                  </p>
                </div>

                {/* Bottom: Simple list */}
                <div className="flex flex-col gap-3.5 md:gap-4 text-left mt-8 lg:mt-auto leading-0">
                  {[
                    "Follows up with cold leads and unbooked quotes on a smart, automated cadence.",
                    "Relentlessly chases down no-shows across text, email, and ringless voicemail.",
                    "Automatically collects 5-star reviews immediately after a job is completed.",
                    "Reactivates dormant past clients by pitching seasonal or routine maintenance.",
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
              <OutboundMock />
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
                    210+ Jobs Recovered
                  </span>
                  <div className="flex gap-0.5 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent" />
                    ))}
                  </div>
                </div>
                <div className="mt-8">
                  <h3 className="text-5xl md:text-7xl font-serif text-accent font-extrabold tracking-tight">
                    US$85,000+
                  </h3>
                  <p className="text-main/90 font-semibold text-md mt-2.5 leading-snug">
                    A specialized aesthetics clinic recovered 210 no-shows and
                    cold consultations, adding over $85,000 to their bottom line
                    in a single quarter just by turning on the automated
                    recovery sequences.
                  </p>
                </div>
                <div className="mt-4">
                  <Link
                    href="/book-a-call"
                    className="inline-flex items-center gap-2 bg-accent hover:bg-brand text-white font-bold text-lg px-6 py-3.5 rounded-xl transition-all duration-200 shadow-md cursor-pointer"
                  >
                    Book a Demo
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

              {/* Floating Icons */}
              {/* Service Titan - Top Left */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
                className="absolute top-[22%] -translate-y-1/2 left-8 md:left-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer text-blue-500"
              >
                <Image
                  src="/logos/servicetitan.webp"
                  alt="ServiceTitan"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* Mail - Middle Left */}
              <motion.div
                animate={{ y: [0, -6, 0], x: [0, -6, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.3,
                }}
                className="absolute top-[41%] -translate-y-1/2 left-4 md:left-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer text-red-500"
              >
                <Mail className="w-5.5 h-5.5" />
              </motion.div>

              {/* Google Sheets - Lower Middle Left */}
              <motion.div
                animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute top-[59%] -translate-y-1/2 left-4 md:left-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/googlesheets.svg"
                  alt="Google Sheets"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* Google - Bottom Left */}
              <motion.div
                animate={{ y: [0, 6, 0], x: [0, 6, 0] }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.8,
                }}
                className="absolute top-[78%] -translate-y-1/2 left-8 md:left-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/google.svg"
                  alt="Google"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* HubSpot - Top Right */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, -4, 0] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.2,
                }}
                className="absolute top-[22%] -translate-y-1/2 right-8 md:right-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/hubspot.svg"
                  alt="HubSpot"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* Pipedrive - Middle Right */}
              <motion.div
                animate={{ y: [0, -6, 0], x: [0, 6, 0] }}
                transition={{
                  duration: 5.7,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="absolute top-[41%] -translate-y-1/2 right-4 md:right-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/pipedrive.svg"
                  alt="Pipedrive"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* Salesforce - Lower Middle Right */}
              <motion.div
                animate={{ y: [0, 6, 0], x: [0, 3, 0] }}
                transition={{
                  duration: 5.1,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 1.2,
                }}
                className="absolute top-[59%] -translate-y-1/2 right-4 md:right-10 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/salesforce.svg"
                  alt="Salesforce"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* WhatsApp - Bottom Right */}
              <motion.div
                animate={{ y: [0, 8, 0], x: [0, 4, 0] }}
                transition={{
                  duration: 5.9,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="absolute top-[78%] -translate-y-1/2 right-8 md:right-14 p-3.5 bg-surface border border-border/60 shadow-xs rounded-full flex items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-brand/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/whatsapp.svg"
                  alt="WhatsApp"
                  width={22}
                  height={22}
                  className="w-5.5 h-5.5"
                />
              </motion.div>

              {/* CENTER COPY */}
              <div className="relative z-10 max-w-xl mx-auto">
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.5] italic leading-[1.15] text-brand mb-2">
                  Zero manual follow-ups.
                </h3>
                <p className="text-base md:text-lg text-muted font-medium leading-relaxed">
                  The AI manages the entire follow-up cadence based on your CRM
                  statuses. It tracks who didn't reply, waits the optimal number
                  of days, and follows up seamlessly across SMS and email. It
                  does the heavy lifting so your sales team only talks to warm
                  leads.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
