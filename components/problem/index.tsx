"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, LogOut, Phone, PhoneOff, Zap } from "lucide-react";
import Image from "next/image";
import CircularText from "../shared/circular-text";

/* ─── Trades & Background Config ───────────────────────────────────────── */
interface TradeOption {
  label: string;
  image: string;
  activity: string;
  leadType: string;
  value: string;
}

const TRADES: TradeOption[] = [
  {
    label: "plumber",
    image:
      "https://images.pexels.com/photos/32497161/pexels-photo-32497161.jpeg?auto=compress&cs=tinysrgb&w=1000",
    activity: "Under the hood",
    leadType: "Main Line Clog (Emergency).",
    value: "$950",
  },
  {
    label: "dentist",
    image:
      "https://images.pexels.com/photos/5622241/pexels-photo-5622241.jpeg?auto=compress&cs=tinysrgb&w=1000",
    activity: "Mid-treatment",
    leadType: "Invisalign Consultation.",
    value: "$3,500",
  },
  {
    label: "roofer",
    image:
      "https://images.pexels.com/photos/15964928/pexels-photo-15964928.jpeg?auto=compress&cs=tinysrgb&w=1000",
    activity: "On a roof",
    leadType: "Storm Damage Roof Repair.",
    value: "$6,200",
  },
  {
    label: "lawyer",
    image:
      "https://images.pexels.com/photos/8112231/pexels-photo-8112231.jpeg?auto=compress&cs=tinysrgb&w=1000",
    activity: "With a client",
    leadType: "Personal Injury Case.",
    value: "$4,500",
  },
];

export default function ProblemTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [animStep, setAnimStep] = useState<"ringing" | "missed" | "booked">(
    "ringing",
  );

  // Multi-step animation loop synchronized with active index
  useEffect(() => {
    setAnimStep("ringing");

    const missedTimeout = setTimeout(() => {
      setAnimStep("missed");
    }, 2500);

    const bookedTimeout = setTimeout(() => {
      setAnimStep("booked");
    }, 5500);

    return () => {
      clearTimeout(missedTimeout);
      clearTimeout(bookedTimeout);
    };
  }, [activeIdx]);

  // Main cycle loop
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TRADES.length);
    }, 9000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="pt-18 pb-10 bg-bg text-main relative overflow-hidden w-full"
      id="problem"
    >
      <div className="mx-auto max-w-7xl px-2 w-full relative z-10 flex flex-col">
        {/* ─── CENTERED HEADER SECTION (matching standard site headers) ─── */}
        <div className="text-center max-w-6xl mx-auto mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              FOR OWNERS WHO ARE ALSO THE BUSINESS
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl md:text-6xl font-serif text-main mb-2 md:mb-4 leading-none"
          >
            Your Best Leads Call while{" "}
            <span className="text-gradient-underline">
              Your Hands are Full.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-snug px-2 font-medium mx-auto"
          >
            Under the hood, mid-treatment, on a roof, with a client — that's
            when the phone rings, and rolls to voicemail. Most of the cases 8
            out of 10 callers never leave any voicemail. They hang up, tap the
            next name on Google, and book with whoever picks up first.
          </motion.p>
        </div>

        {/* ─── SINGLE ROW FOR VISUAL CARD & REFRAME CARD ─── */}
        <div className="flex flex-col lg:flex-row gap-6 items-stretch w-full">
          {/* Left Column: DYNAMIC VISUAL DASHBOARD CARD (Framed Visuals + Notification) */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full lg:w-[420px] lg:shrink-0 bg-surface border border-border rounded-3xl p-4 shadow-lg flex flex-col gap-4 relative justify-between ring-1 ring-black/5"
          >
            {/* Framed Image Container */}
            <div className="relative h-60 w-full rounded-2xl overflow-hidden bg-surface-2 flex-1 min-h-[220px] shadow-inner">
              {TRADES.map((trade, idx) => (
                <motion.div
                  key={trade.image}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeIdx === idx ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={trade.image}
                    alt={trade.label}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover pointer-events-none"
                    priority={idx === 0}
                  />
                </motion.div>
              ))}

              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/80 pointer-events-none" />

              {/* Status pill inside image frame */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-main text-[11px] font-sans font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-2 z-10 border border-black/5">
                <span className="w-2 h-2 rounded-full bg-brand animate-pulse shadow-[0_0_8px_rgba(235,90,40,0.8)]" />
                <span className="mt-0.25">
                  You're {TRADES[activeIdx].activity}
                </span>
              </div>
            </div>

            {/* Notification area directly below the frame */}
            <div className="relative min-h-[100px] w-full flex items-center">
              <AnimatePresence mode="wait">
                {animStep === "ringing" && (
                  <motion.div
                    key="ringing"
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    className="bg-white border border-border rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.08)] w-full flex items-center gap-4 relative overflow-hidden ring-1 ring-black/5"
                  >
                    <span className="absolute inset-0 bg-brand/5 animate-pulse pointer-events-none" />

                    <div className="relative shrink-0">
                      <span className="absolute inset-0 rounded-full bg-brand/20 animate-ping" />
                      <div className="w-12 h-12 rounded-full bg-brand flex items-center justify-center text-white relative z-10 shadow-md">
                        <Phone className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-brand mb-0.5">
                        Incoming High-Value Lead
                      </div>
                      <div className="text-sm font-bold text-main truncate">
                        {TRADES[activeIdx].leadType}
                      </div>
                      <div className="text-xs text-main/90 font-medium mt-0.5">
                        Estimated Value of the Job: {TRADES[activeIdx].value}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 shrink-0 text-right">
                      <span className="text-[11px] text-accent font-black uppercase tracking-wider bg-accent/5 px-2.5 py-1 rounded-md border border-accent/10">
                        Missed
                      </span>
                    </div>
                  </motion.div>
                )}

                {animStep === "missed" && (
                  <motion.div
                    key="missed"
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white border border-accent/10 rounded-2xl p-4 shadow-[0_8px_30px_rgb(220,38,38,0.08)] w-full flex items-center gap-4 relative ring-1 ring-accent/10"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-full bg-accent/5 flex items-center justify-center text-accent border border-accent/20">
                      <PhoneOff className="w-5 h-5 animate-pulse" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-accent mb-0.5">
                        Customer Abandoned
                      </div>
                      <div className="text-sm font-bold text-main truncate">
                        Caller hung up after 3 rings.
                      </div>
                      <div className="text-xs text-muted font-medium mt-0.5">
                        80% of callers go to competitors
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="text-[11px] text-accent font-black uppercase tracking-wider bg-accent/5 px-2.5 py-1 rounded-md border border-accent/10">
                        Lost Lead
                      </span>
                    </div>
                  </motion.div>
                )}

                {animStep === "booked" && (
                  <motion.div
                    key="booked"
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white border border-brand/10 rounded-2xl p-4 shadow-[0_8px_30px_rgba(152,131,255,0.08)] w-full flex items-center gap-4 relative ring-1 ring-brand/5"
                  >
                    <div className="w-12 h-12 rounded-full bg-brand flex items-center justify-center text-white relative z-10 shadow-md">
                      <LogOut className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-brand mb-0.5 flex items-center gap-1.5">
                        Customer calls competitor
                      </div>
                      <div className="text-sm font-bold text-main truncate">
                        Competitor answered in 25s.
                      </div>
                      <div className="text-xs text-muted font-medium mt-0.5">
                        Appointment confirmed & booked
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="text-xs text-accent font-black uppercase tracking-wider bg-accent/5 px-2.5 py-1 rounded-md border border-accent/20">
                        -{TRADES[activeIdx].value}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="absolute top-26.5 -right-19.5 z-5 scale-75 hidden md:block"
          >
            <CircularText
              text="STOP LOSING LEADS • START BOOKING JOBS • "
              onHover="speedUp"
              spinDuration={20}
              className="text-accent"
            />
          </motion.div>

          {/* Right Column: THE REFRAME CALLOUT */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="z-10 flex-1 w-full relative p-6 md:p-8 rounded-3xl bg-zinc-950 text-white border border-zinc-800 shadow-xl overflow-hidden flex flex-col justify-between h-full"
          >
            {/* Mesh glowing accents */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand/35 rounded-full blur-[90px] pointer-events-none" />
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[90px] pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full justify-between gap-6">
              <div>
                {" "}
                <h4 className="font-semibold text-white font-serif text-2xl md:text-4xl relative z-10 mb-4.5 leading-snug">
                  Every time your customers dial the{" "}
                  <span className="inline-block relative text-accent font-bold">
                    next{" "}
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activeIdx}
                        initial={{ opacity: 0, y: -20, rotateX: 90 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        exit={{ opacity: 0, y: 20, rotateX: -90 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="inline-block origin-center"
                      >
                        {TRADES[activeIdx].label}
                      </motion.span>
                    </AnimatePresence>
                  </span>{" "}
                  on Google, about{" "}
                  <span className="text-accent font-bold underline underline-offset-3">
                    $15,000/month
                  </span>{" "}
                  in booked jobs is lost! This isn't a{" "}
                  <span className="line-through decoration-accent decoration-4 text-white/80">
                    lead generation
                  </span>{" "}
                  problem. It's a{" "}
                  <span className="text-accent font-bold underline underline-offset-3">
                    lead capture
                  </span>{" "}
                  problem.
                </h4>
                <div className="flex flex-col gap-5 mt-6">
                  {/* Reality vs Solution Side-by-Side */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* The Reality */}
                    <div className="p-5 rounded-2xl bg-accent-2/5 border border-accent-2/10 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-accent-2/40" />
                      <div className="text-sm font-bold uppercase tracking-wide text-accent-2 mb-2">
                        The Reality
                      </div>
                      <p className="text-md font-medium leading-relaxed text-white/80">
                        You're already spending thousands to generate
                        high-intent leads. But when you miss their calls or
                        reply an hour too late, a competitor down the road steps
                        in and instantly turns your{" "}
                        <span className="text-accent-2 font-semibold">
                          hard-earned ad spend into their booked revenue
                        </span>
                        .
                      </p>
                    </div>
                    {/* The Solution */}
                    <div className="p-5 rounded-2xl bg-success/5 border border-success/10 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-success/40" />
                      <div className="flex items-center gap-2 mb-2">
                        <div className="text-sm font-bold uppercase tracking-wide text-success">
                          The Solution
                        </div>
                        <span className="inline-flex items-center gap-1 text-success font-semibold bg-success/10 border border-success/20 px-2 py-0.5 rounded-md text-xs uppercase tracking-wider">
                          24/7
                        </span>
                      </div>
                      <p className="text-md font-medium leading-relaxed text-white/80">
                        We build & manage your complete AI speed-to-lead & AI
                        receptionist system. It connects seamlessly to your
                        existing channels, calendar & CRM, guaranteeing every
                        inbound lead is{" "}
                        <span className="text-success/90 font-semibold">
                          answered, qualified, booked & logged
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Horizontal Bullets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Bullet 1 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-start gap-4 p-6 rounded-3xl bg-surface border border-border shadow-lg transition-all duration-300"
          >
            <div className="shrink-0 p-2.5 rounded-xl bg-brand/5 border border-brand/10 text-brand">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-3xl font-bold text-brand">
                Supercharge Your Existing Marketing.
              </h4>
              <p className="text-md font-medium text-muted leading-snug mt-1.5">
                Keep your ads, website, and SEO exactly as they are. Our AI
                plugs directly into your current setup, seemlessly converting
                the costly leads you're already generating every day.
              </p>
            </div>
          </motion.div>

          {/* Bullet 2 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-start gap-4 p-6 rounded-3xl bg-surface border border-border shadow-lg transition-all duration-300"
          >
            <div className="shrink-0 p-2.5 rounded-xl bg-brand/5 border border-brand/10 text-brand">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-3xl font-bold text-brand">
                Pay For Results, Not Minutes.
              </h4>
              <p className="text-md font-medium text-muted leading-snug mt-1.5">
                Predictable monthly tiers based purely on booked appointments.
                No sneaky API fees, zero per-minute charges, and no paying for
                missed calls — you only pay for the actual conversations.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
