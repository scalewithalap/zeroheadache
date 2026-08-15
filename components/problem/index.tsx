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
    label: "attorney",
    image:
      "https://images.pexels.com/photos/8112231/pexels-photo-8112231.jpeg?auto=compress&cs=tinysrgb&w=1000",
    activity: "With a client",
    leadType: "Personal Injury Case.",
    value: "$4,500",
  },
  {
    label: "plumber",
    image:
      "https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1000",
    activity: "Under the hood",
    leadType: "Main Line Clog (Emergency).",
    value: "$950",
  },
];

function ProblemInteractive() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [animStep, setAnimStep] = useState<"ringing" | "missed" | "booked">(
    "ringing",
  );

  // Multi-step animation loop synchronized with active index
  useEffect(() => {
    setAnimStep("ringing");

    const missedTimeout = setTimeout(() => {
      setAnimStep("missed");
    }, 2000);

    const bookedTimeout = setTimeout(() => {
      setAnimStep("booked");
    }, 5000);

    return () => {
      clearTimeout(missedTimeout);
      clearTimeout(bookedTimeout);
    };
  }, [activeIdx]);

  // Main cycle loop
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TRADES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-6 items-stretch w-full relative">
      {/* Left Column: DYNAMIC VISUAL DASHBOARD CARD (Framed Visuals + Notification) */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-full md:w-105 md:shrink-0 bg-surface border border-border rounded-3xl p-4 shadow-lg flex flex-col gap-4 relative justify-between ring-1 ring-black/5"
      >
        {/* Framed Image Container */}
        <div className="relative h-60 w-full rounded-2xl overflow-hidden bg-surface-2 flex-1 min-h-55 shadow-inner">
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
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-main md:text-xs text-[10px] font-sans font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-2 z-10 border border-black/5">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(235,90,40,0.8)]" />
            <span className="mt-px">You're {TRADES[activeIdx].activity}</span>
          </div>
        </div>

        {/* Notification area directly below the frame */}
        <div className="relative min-h-25 w-full flex items-center">
          <AnimatePresence mode="wait">
            {animStep === "ringing" && (
              <motion.div
                key="ringing"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="bg-bg border border-border rounded-2xl p-3 md:p-4 shadow-[0_8px_30px_rgb(0,0,0,0.08)] w-full flex items-center gap-2.5 md:gap-4 relative overflow-hidden ring-1 ring-black/5"
              >
                <span className="absolute inset-0 bg-brand/5 animate-pulse pointer-events-none" />

                <div className="relative shrink-0">
                  <span className="absolute inset-0 rounded-full bg-brand/20 animate-ping" />
                  <div className="w-9 h-9 md:w-12 md:h-12 rounded-full bg-brand flex items-center justify-center text-white relative z-10 shadow-md">
                    <Phone className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-brand mb-0.5">
                    Incoming High-Value Lead
                  </div>
                  <div className="text-xs md:text-sm font-bold text-main truncate">
                    {TRADES[activeIdx].leadType}
                  </div>
                  <div className="text-[11px] md:text-xs text-main/90 font-medium mt-0.5 truncate">
                    Estimated Value of the Job: {TRADES[activeIdx].value}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 shrink-0 text-right">
                  <span className="text-[10px] md:text-[11px] text-accent font-black uppercase tracking-wider bg-accent/5 px-2 py-0.5 md:px-2.5 md:py-1 rounded-md border border-accent/10 whitespace-nowrap">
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
                className="bg-bg border overflow-hidden border-accent/10 rounded-2xl p-3 md:p-4 shadow-[0_8px_30px_rgb(220,38,38,0.08)] w-full flex items-center gap-2.5 md:gap-4 relative ring-1 ring-accent/10"
              >
                <div className="shrink-0 w-9 h-9 md:w-12 md:h-12 rounded-full bg-accent/5 flex items-center justify-center text-accent border border-accent/20">
                  <PhoneOff className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-accent mb-0.5">
                    Customer Abandoned
                  </div>
                  <div className="text-xs md:text-sm font-bold text-main truncate">
                    Caller hung up after 3 rings.
                  </div>
                  <div className="text-[11px] md:text-xs text-muted font-medium mt-0.5 truncate">
                    80% of callers go to competitors
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span className="text-[10px] md:text-[11px] text-accent font-black uppercase tracking-wider bg-accent/5 px-2 py-0.5 md:px-2.5 md:py-1 rounded-md border border-accent/10 whitespace-nowrap">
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
                className="bg-bg border overflow-hidden border-brand/10 rounded-2xl p-3 md:p-4 shadow-[0_8px_30px_rgba(152,131,255,0.08)] w-full flex items-center gap-2.5 md:gap-4 relative ring-1 ring-brand/5"
              >
                <div className="w-9 h-9 md:w-12 md:h-12 rounded-full bg-brand flex items-center justify-center text-white relative z-10 shadow-md shrink-0">
                  <LogOut className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-brand mb-0.5 flex items-center gap-1.5">
                    Customer calls competitor
                  </div>
                  <div className="text-xs md:text-sm font-bold text-main truncate">
                    Competitor answered in 25s.
                  </div>
                  <div className="text-[11px] md:text-xs text-muted font-medium mt-0.5 truncate">
                    Appointment confirmed & booked
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span className="text-[10px] md:text-xs text-accent font-black uppercase tracking-wider bg-accent/5 px-2 py-0.5 md:px-2.5 md:py-1 rounded-md border border-accent/20 whitespace-nowrap">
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
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="absolute -top-21.5 -right-21.5 z-10 scale-75 hidden xl:block"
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
        className="z-10 flex-1 w-full relative p-5 md:p-7 rounded-3xl bg-zinc-900 border border-zinc-800 shadow-xl overflow-hidden flex flex-col justify-between h-full"
      >
        {/* Mesh glowing accents */}
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand/35 rounded-full blur-[90px] pointer-events-none glow-orb" />
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[90px] pointer-events-none glow-orb" />

        <div className="relative z-10 flex flex-col h-full justify-between gap-6">
          <div>
            {" "}
            <h3 className="font-semibold text-[28px] md:text-[38px] relative z-10 mb-4.5 leading-tight md:leading-snug text-white tracking-[-0.5]">
              Every time a customer dials the{" "}
              <span className="inline-block relative text-accent-2">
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
              on Google, you lose{" "}
              <span className="underline underline-offset-3 decoration-2 decoration-accent">
                booked jobs
              </span>{" "}
              you already paid to generate. This isn't a{" "}
              <span className="line-through decoration-accent decoration-4 text-white/85">
                lead generation
              </span>{" "}
              problem. It's a{" "}
              <span className="underline underline-offset-3 decoration-2 decoration-accent">
                lead capture
              </span>{" "}
              problem. And that is fixable this week.
            </h3>
            <div className="flex flex-col gap-5 mt-6">
              {/* Reality vs Solution Side-by-Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* The Reality */}
                <div className="p-5 rounded-2xl bg-accent-2/5 border border-accent-2/10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent-2/40" />
                  <div className="text-sm md:text-base font-bold uppercase tracking-wide text-accent-2 mb-2">
                    The Reality
                  </div>
                  <p className="text-sm md:text-base font-medium leading-snug md:leading-relaxed text-white/85">
                    You already pay to generate leads. But if your team is on a
                    roof, under a sink, or off the clock, those leads leak to
                    your competitors.
                  </p>
                </div>
                {/* The Solution */}
                <div className="p-5 rounded-2xl bg-success/5 border border-success/10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-success/40" />
                  <div className="text-sm md:text-base font-bold uppercase tracking-wide text-success mb-2">
                    The Solution
                  </div>
                  <p className="text-sm md:text-base font-medium leading-snug md:leading-relaxed text-white/85">
                    We deploy a fully managed AI agent that answers every lead
                    in seconds, qualifies them against your rules, and books
                    them directly into your calendar & CRM - 24/7.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProblemTimeline() {
  return (
    <section
      className="pt-9 md:pt-18 md:pb-10 bg-bg text-main relative overflow-hidden w-full px-2 md:px-0"
      id="problem"
    >
      <div className="mx-auto max-w-7xl w-full relative z-10 flex flex-col">
        {/* ─── CENTERED HEADER SECTION (matching standard site headers) ─── */}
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
              <span className="md:hidden">FOR HANDS-ON BUSINESS OWNERS</span>
              <span className="hidden md:inline">
                FOR OWNERS WHO ARE ALSO THE BUSINESS
              </span>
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
            Your Best Leads Call when{" "}
            <span className="text-gradient-underline">
              Your Hands are Full.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-6xl md:px-8"
          >
            Under the hood. Mid-treatment. On a roof. With a client. That is
            when the phone rings, and it goes to voicemail. When a caller hits
            voicemail, they hang up and dial the next name on Google. Eight out
            of ten of them book with whoever picks up first.
          </motion.p>
        </div>

        {/* ─── SINGLE ROW FOR VISUAL CARD & REFRAME CARD ─── */}
        <ProblemInteractive />

        {/* Horizontal Bullets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 md:pb-2 pb-9">
          {/* Bullet 1 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="flex flex-col gap-2.5 md:gap-3 p-4 md:p-6 rounded-3xl bg-surface border border-border shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-2.5 md:gap-3">
              <div className="shrink-0 p-1.5 md:p-2.5 rounded-lg md:rounded-xl bg-brand/5 border border-brand/10 text-brand">
                <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <h4 className="text-xl md:text-3xl font-bold text-brand">
                Stop Wasting Ad Spend.
              </h4>
            </div>
            <p className="text-sm md:text-base font-medium text-muted leading-tight md:leading-snug max-w-[99%]">
              Keep your ads, website, and SEO exactly as they are. We plug into
              Google LSA, Facebook and Instagram lead ads, your website forms,
              and your web chat. The leads you are already paying for get
              captured instead of bouncing to competitors.
            </p>
          </motion.div>

          {/* Bullet 2 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="flex flex-col gap-2.5 md:gap-3 p-4 md:p-6 rounded-3xl bg-surface border border-border shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-2.5 md:gap-3">
              <div className="shrink-0 p-1.5 md:p-2.5 rounded-lg md:rounded-xl bg-brand/5 border border-brand/10 text-brand">
                <Zap className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <h4 className="text-xl md:text-3xl font-bold text-brand">
                Pay for Booked Jobs, not Minutes.
              </h4>
            </div>
            <p className="text-sm md:text-base font-medium text-muted leading-tight md:leading-snug max-w-[99%]">
              Your monthly price is based on the number of qualified
              appointments that land on your calendar. No per-minute charges, no
              per-text fees, no overage surprises. Every plan includes the AI
              agent, CRM syncing, call routing, and ongoing optimization. If the
              appointment didn't book, you don't pay for it.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
