"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import {
  CalendarClock,
  PhoneOff,
  PhoneIncoming,
  PhoneOutgoing,
} from "lucide-react";
import { ReceptionistMock } from "@/components/use-cases/use-case-visuals";

export function ReceptionistSystem() {
  return (
    <div
      id="receptionist"
      className="mx-auto py-12 md:py-18 relative bg-bg border-t border-border px-2 md:px-0"
    >
      <div className="relative mx-auto max-w-7xl bg-bg">
        <div className="mx-auto text-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-3.5"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              System 02: AI Receptionist
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-[36px] md:text-6xl text-main mb-2.5 md:mb-3.5 leading-10.5 md:leading-none ml-2 tracking-[-0.5]"
          >
            Answers Every Call{" "}
            <span className="text-gradient-underline">Under 10 Seconds.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-md md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-4xl md:px-4"
          >
            Your team should be on the job, not triaging calls. A traditional
            answering service means hold times, wrong messages, and high fees
            for every minute someone waits.
          </motion.p>
        </div>
        <div className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* 1. Interactive Simulator Card (Spans 1 col) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="order-2 md:order-1 md:min-h-121.25 flex flex-col justify-center md:col-span-1 bg-bg border border-accent/30 hover:border-accent/50 rounded-2xl sm:rounded-3xl relative overflow-hidden group shadow-md transition-all duration-300 h-full"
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
              className="order-1 md:order-2 h-full md:col-span-2 bg-bg border p-5 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl relative overflow-hidden flex flex-col justify-between group border-accent/30 hover:border-accent/50 shadow-md transition-all duration-300"
            >
              <div className="absolute inset-0 bg-linear-to-b to-accent/5 from-transparent pointer-events-none" />

              <div className="relative z-10 flex flex-col justify-between h-full">
                {/* Top: Narrative Copy */}
                <div className="space-y-2.5 md:space-y-4 text-left">
                  <h3 className="text-3xl md:text-5xl font-bold tracking-[-0.5] italic leading-tight sm:leading-[1.1] text-accent">
                    Never lose another job because you were busy with operations
                    or away from your phone.
                  </h3>
                  <p className="text-main text-base md:text-lg font-medium leading-tight md:leading-relaxed">
                    When a customer calls with an emergency, they hang up if
                    they hit a voicemail or an answering service hold queue. The
                    AI voice agent picks up instantly, sounds completely
                    natural, and handles the call exactly how you would—booking
                    the job and routing emergencies directly to your on-call
                    techs.
                  </p>
                </div>

                {/* Bottom: Simple list */}
                <div className="flex flex-col gap-2.5 sm:gap-3.5 md:gap-4 text-left mt-4 md:mt-auto">
                  {[
                    "Picks up every call in <10 seconds, completely eliminating hold times.",
                    "Securely reads your live service calendar to automatically book new jobs.",
                    "Instantly live-transfers critical emergencies directly to your on-call team.",
                    "Provides 24/7 coverage for after-hours, weekends, and high-volume overflow.",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start md:items-center gap-2.5 sm:gap-3.5"
                    >
                      <span className="leading-0 w-5 h-5 md:w-6 md:h-6 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xs font-sans font-bold shrink-0 mt-0.5 sm:mt-0">
                        {idx + 1}
                      </span>
                      <span className="text-muted font-medium text-sm md:text-lg leading-tight md:leading-snug mt-0.75 md:mt-0.5">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* 3. Metric & Success Card (Spans 1 col) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="order-3 md:order-4 h-full md:col-span-1 bg-brand/5 border border-brand/20 p-5 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl flex flex-col justify-between relative overflow-hidden group hover:border-brand/40 shadow-md transition-all duration-300 min-h-60 sm:min-h-75"
            >
              <div className="absolute -right-10 -bottom-10 w-36 h-36 bg-brand/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <div className="flex items-center gap-2.5">
                  <PhoneOff className="w-4 h-4 sm:w-5 sm:h-5 text-brand" />
                  <span className="text-sm md:text-base font-sans font-bold uppercase tracking-wider text-main leading-none">
                    Why It Matters
                  </span>
                </div>
                <div className="mt-4 sm:mt-6">
                  <div className="flex flex-row items-center gap-3.5">
                    <h3 className="text-5xl md:text-7xl font-serif text-brand font-extrabold tracking-tight">
                      62%
                    </h3>
                    <p className="text-main/90 font-semibold text-md md:text-lg leading-tight">
                      of business calls go completely unanswered.
                      <span className="text-xs text-muted/80 italic">
                        <br /> — Industry Research
                      </span>
                    </p>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-main leading-tight">
                    <li className="flex items-start gap-1">
                      <span className="font-bold text-brand shrink-0">
                        85%
                      </span>
                      <span>
                        of callers who reach voicemail never call back.
                      </span>
                    </li>
                    <li className="flex items-start gap-1">
                      <span className="font-bold text-brand shrink-0">
                        $126K
                      </span>
                      <span>
                        average annual revenue lost per business to missed calls.
                      </span>
                    </li>
                    <li className="flex items-start gap-1">
                      <span className="font-bold text-brand shrink-0">
                        80%
                      </span>
                      <span>
                        of callers hang up without leaving a voicemail.
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="mt-4">
                  <Link
                    href="/try-our-ai"
                    className="inline-flex items-center gap-2 bg-brand hover:bg-accent text-white font-bold text-md md:text-lg px-5 py-2.5 md:px-6 md:py-3 rounded-xl transition-all duration-200 shadow-md cursor-pointer"
                  >
                    Try Our AI Receptionist
                    <PhoneOutgoing className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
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
              className="order-4 md:order-3 hidden md:flex h-full md:col-span-2 bg-bg border p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl flex-col items-center justify-center text-center relative overflow-hidden group border-accent/30 hover:border-accent/50 shadow-md transition-all duration-300 min-h-60 sm:min-h-87.5"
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
                className="flex absolute top-[22%] -translate-y-1/2 left-2 md:left-14 p-2 md:p-3.5 bg-bg border border-border/60 shadow-xs rounded-full items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer text-accent"
              >
                <PhoneIncoming className="w-3.5 h-3.5 md:w-5.5 md:h-5.5" />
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
                className="flex absolute top-[41%] -translate-y-1/2 left-1 md:left-10 p-2 md:p-3.5 bg-bg border border-border/60 shadow-xs rounded-full items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/google.svg"
                  alt="Google Calendar"
                  width={22}
                  height={22}
                  className="w-3.5 h-3.5 md:w-5.5 md:h-5.5"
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
                className="flex absolute top-[59%] -translate-y-1/2 left-1 md:left-10 p-2 md:p-3.5 bg-bg border border-border/60 shadow-xs rounded-full items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/outlook.svg"
                  alt="Outlook Calendar"
                  width={22}
                  height={22}
                  className="w-3.5 h-3.5 md:w-5.5 md:h-5.5"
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
                className="flex absolute top-[78%] -translate-y-1/2 left-2 md:left-14 p-2 md:p-3.5 bg-bg border border-border/60 shadow-xs rounded-full items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/googlesheets.svg"
                  alt="Google Sheets"
                  width={22}
                  height={22}
                  className="w-3.5 h-3.5 md:w-5.5 md:h-5.5"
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
                className="flex absolute top-[22%] -translate-y-1/2 right-2 md:right-14 p-2 md:p-3.5 bg-bg border border-border/60 shadow-xs rounded-full items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/hubspot.svg"
                  alt="HubSpot"
                  width={22}
                  height={22}
                  className="w-3.5 h-3.5 md:w-5.5 md:h-5.5"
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
                className="flex absolute top-[41%] -translate-y-1/2 right-1 md:right-10 p-2 md:p-3.5 bg-bg border border-border/60 shadow-xs rounded-full items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/servicetitan.webp"
                  alt="ServiceTitan"
                  width={22}
                  height={22}
                  className="w-3.5 h-3.5 md:w-5.5 md:h-5.5"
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
                className="flex absolute top-[59%] -translate-y-1/2 right-1 md:right-10 p-2 md:p-3.5 bg-bg border border-border/60 shadow-xs rounded-full items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer"
              >
                <Image
                  src="/logos/jobnimbus.svg"
                  alt="JobNimbus"
                  width={22}
                  height={22}
                  className="w-3.5 h-3.5 md:w-5.5 md:h-5.5"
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
                className="flex absolute top-[78%] -translate-y-1/2 right-2 md:right-14 p-2 md:p-3.5 bg-bg border border-border/60 shadow-xs rounded-full items-center justify-center group-hover:opacity-100 hover:scale-110 hover:border-accent/40 transition-all duration-300 pointer-events-auto cursor-pointer text-accent"
              >
                <CalendarClock className="w-3.5 h-3.5 md:w-5.5 md:h-5.5" />
              </motion.div>

              {/* CENTER COPY */}
              <div className="relative z-10 max-w-xl mx-auto">
                <h3 className="text-3xl md:text-5xl font-bold tracking-[-0.5] italic leading-tight sm:leading-[1.15] text-accent mb-2">
                  Works with your existing number.
                </h3>
                <p className="text-xs sm:text-base md:text-lg text-muted font-medium leading-tight md:leading-relaxed">
                  We assign your AI front desk a dedicated local phone number
                  that works alongside your business line. Keep your current
                  number as the primary contact with simple conditional call
                  forwarding when lines are busy or after hours, or use your
                  dedicated AI line directly on your website, Google profile,
                  and ads.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
