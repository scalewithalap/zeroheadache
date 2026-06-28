"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { Check, Phone, PhoneOff, Zap } from "lucide-react";
import Image from "next/image";

/* ─── Animated counter hook ────────────────────────────────────────────── */
function useCountUp(
  target: number,
  duration: number,
  shouldStart: boolean,
): number {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!shouldStart || startedRef.current) return;
    startedRef.current = true;

    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration, shouldStart]);

  return value;
}

/* ─── Trades & Background Config ───────────────────────────────────────── */
interface TradeOption {
  label: string;
  image: string;
  activity: string;
}

const TRADES: TradeOption[] = [
  {
    label: "plumber",
    image:
      "https://images.pexels.com/photos/32497161/pexels-photo-32497161.jpeg?auto=compress&cs=tinysrgb&w=1600",
    activity: "Under the hood",
  },
  {
    label: "dentist",
    image:
      "https://images.pexels.com/photos/5622241/pexels-photo-5622241.jpeg?auto=compress&cs=tinysrgb&w=1600",
    activity: "Mid-treatment",
  },
  {
    label: "roofer",
    image:
      "https://images.pexels.com/photos/15964928/pexels-photo-15964928.jpeg?auto=compress&cs=tinysrgb&w=1600",
    activity: "On a roof",
  },
  {
    label: "lawyer",
    image:
      "https://images.pexels.com/photos/8112231/pexels-photo-8112231.jpeg?auto=compress&cs=tinysrgb&w=1600",
    activity: "With a client",
  },
];

export default function ProblemTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });
  const isSectionInView = useInView(sectionRef, {
    once: true,
    margin: "-100px",
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [animStep, setAnimStep] = useState<"ringing" | "missed" | "booked">(
    "ringing",
  );

  const animatedLostVal = useCountUp(15000, 1500, isSectionInView);

  // Multi-step animation loop synchronized with active index
  useEffect(() => {
    setAnimStep("ringing");

    const missedTimeout = setTimeout(() => {
      setAnimStep("missed");
    }, 1800);

    const bookedTimeout = setTimeout(() => {
      setAnimStep("booked");
    }, 3200);

    return () => {
      clearTimeout(missedTimeout);
      clearTimeout(bookedTimeout);
    };
  }, [activeIdx]);

  // Main cycle loop
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TRADES.length);
    }, 4800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-bg text-main relative overflow-hidden"
      id="problem"
    >
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-grid-pattern opacity-[0.05]" />

      <div className="mx-auto max-w-7xl px-2 w-full relative z-10 flex flex-col">
        {/* ─── CENTERED HEADER SECTION (matching standard site headers) ─── */}
        <div ref={headerRef} className="text-center max-w-6xl mx-auto mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={
              isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.1 }}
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
            animate={
              isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.15 }}
            className="italic text-4xl md:text-6xl text-main mb-2 leading-16"
          >
            Your Best Leads Call while{" "}
            <span className="text-gradient-underline">
              Your Hands are Full.
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={
              isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-relaxed px-2 font-medium mx-auto mb-4"
          >
            <p>
              Under the hood, mid-treatment, on a roof, with a client — that's
              when the phone rings, and rolls to voicemail. Most of the cases 8
              out of 10 callers never leave any voicemail. They hang up, tap the
              next name on Google, and book with whoever picks up first.
            </p>
          </motion.div>
        </div>

        {/* ─── SINGLE ROW FOR VISUAL CARD & REFRAME CARD ─── */}
        <div className="flex flex-col lg:flex-row gap-8 items-stretch w-full">
          {/* Left Column: DYNAMIC VISUAL DASHBOARD CARD (Framed Visuals + Notification) */}
          <div className="w-full lg:w-[448px] lg:shrink-0 bg-surface border border-border rounded-3xl p-5 shadow-lg flex flex-col gap-4 relative justify-between">
            {/* Framed Image Container */}
            <div className="relative h-60 w-full rounded-2xl overflow-hidden bg-surface-2 flex-1 min-h-[220px]">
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

              {/* Ink & Ember Duotone Overlay */}
              <div className="absolute inset-0 bg-linear-to-tr from-[#0f0f10]/80 via-[#0f0f10]/55 to-accent/40 mix-blend-color pointer-events-none" />

              {/* Status pill inside image frame */}
              <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-xs text-white text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/10 flex items-center gap-1.5 z-10">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                Status: {TRADES[activeIdx].activity}
              </div>
            </div>

            {/* Notification area directly below the frame */}
            <div className="relative min-h-[96px] w-full flex items-center mt-2">
              <AnimatePresence mode="wait">
                {animStep === "ringing" && (
                  <motion.div
                    key="ringing"
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    className="bg-zinc-950/95 backdrop-blur-xs border border-white/10 rounded-2xl p-4 shadow-md w-full text-white flex items-center gap-4 relative overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-accent/5 animate-pulse pointer-events-none" />

                    <div className="relative">
                      <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping" />
                      <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white relative z-10">
                        <Phone className="w-4 h-4 animate-bounce" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-accent">
                        Incoming Call...
                      </div>
                      <div className="text-sm font-semibold truncate">
                        Google Local Services Lead
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        Status:{" "}
                        <span className="italic">
                          {TRADES[activeIdx].activity}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 text-right text-xs">
                      <span className="bg-white/10 px-2 py-0.5 rounded border border-white/10 text-zinc-300">
                        Declined
                      </span>
                      <span className="text-[9px] text-zinc-400">
                        Voicemail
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
                    className="bg-zinc-950/95 backdrop-blur-xs border border-red-500/20 rounded-2xl p-4 shadow-md w-full text-white flex items-center gap-4 relative"
                  >
                    <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500">
                      <PhoneOff className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-red-500">
                        Missed Call
                      </div>
                      <div className="text-sm font-semibold text-zinc-200">
                        No message left
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        Today, 9:14 PM
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-red-400 font-bold uppercase tracking-wide">
                        Stealing...
                      </span>
                    </div>
                  </motion.div>
                )}

                {animStep === "booked" && (
                  <motion.div
                    key="booked"
                    initial={{ opacity: 0, scale: 0.95, x: 20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95, x: -20 }}
                    transition={{ type: "spring", stiffness: 120, damping: 14 }}
                    className="bg-emerald-600 border border-emerald-500 rounded-2xl p-4 shadow-md w-full text-white flex items-center gap-4 relative"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                      <Check className="w-5 h-5 stroke-3" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-emerald-100">
                        Competitor Steal
                      </div>
                      <div className="text-sm font-semibold">
                        ✓ Job Booked instantly
                      </div>
                      <div className="text-[11px] text-emerald-100">
                        Competitor answered in 45s
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs bg-white/10 px-2 py-0.5 rounded font-bold">
                        -$1,200
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: THE REFRAME CALLOUT */}
          <div className="flex-1 w-full relative p-px rounded-3xl bg-linear-to-b from-zinc-800 via-zinc-900 to-red-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.4)] group/reframe overflow-hidden flex flex-col justify-between h-full">
            <div className="w-full h-full p-8 md:p-10 rounded-[23px] bg-zinc-950 text-white overflow-hidden flex flex-col justify-between relative">
              {/* Mesh glowing accents */}
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-red-500/10 rounded-full blur-[100px] pointer-events-none group-hover/reframe:bg-red-500/20 transition-all duration-1000 animate-pulse" />
              <div className="absolute -top-20 -left-20 w-80 h-80 bg-brand/10 rounded-full blur-[100px] pointer-events-none group-hover/reframe:bg-brand/15 transition-all duration-1000 animate-pulse" />
              <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-red-500/10 px-3 py-1.5 rounded-full text-xs font-sans tracking-wider uppercase mb-6 border border-red-500/25 text-red-400 font-semibold shadow-[0_0_15px_rgba(239,68,68,0.1)]">
                    <Zap className="w-3.5 h-3.5 text-accent animate-pulse" />
                    The Reframe
                  </div>

                  <div className="font-semibold text-white text-2xl md:text-3xl relative z-10 mb-2.5 leading-tighter tracking-tight">
                    Every time your leads dial the next{" "}
                    <span className="inline-block relative pb-1.5">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={activeIdx}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.25 }}
                          className="text-gradient font-serif italic font-bold"
                        >
                          {TRADES[activeIdx].label}
                        </motion.span>
                      </AnimatePresence>
                    </span>{" "}
                    on Google
                  </div>

                  <div className="inline-flex items-center font-sans gap-3 bg-red-950/40 border border-red-500/30 px-5 py-3 rounded-2xl relative z-10 text-red-400 font-bold mb-6 shadow-[0_0_20px_rgba(239,68,68,0.15)] backdrop-blur-md">
                    <span className="text-base md:text-lg tracking-tight">
                      ≈ ${animatedLostVal.toLocaleString()}/month in booked jobs
                      is lost!
                    </span>
                  </div>

                  <p className="text-sm md:text-base font-medium leading-relaxed opacity-90 text-zinc-350 mb-3">
                    You already paid for that lead. A competitor down the road
                    just turned your ad spend into their booked revenue.
                  </p>
                  <p className="text-sm md:text-base font-medium leading-relaxed opacity-90 text-zinc-355">
                    <strong className="text-white font-semibold">
                      This isn't a lead generation problem. It's a lead capture
                      problem.
                    </strong>{" "}
                    You don't need more marketing budget. Alap hooks into your
                    existing lines and makes sure every qualified lead gets
                    answered, booked, and logged in your CRM — 24/7.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/10 pt-6 mt-auto">
                  {/* Bullet 1 */}
                  <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/2 border border-white/5 transition-all duration-300 hover:bg-white/4 hover:border-white/8 hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
                    <div className="p-1.5 rounded-full bg-white/10 text-white mt-0.5 border border-white/15 shadow-inner">
                      <Check className="w-3.5 h-3.5 text-accent-2" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Keep Your Existing Marketing
                      </div>
                      <div className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        We don't touch your ads or website. We just secure the
                        value you've already paid for.
                      </div>
                    </div>
                  </div>

                  {/* Bullet 2 */}
                  <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/2 border border-white/5 transition-all duration-300 hover:bg-white/4 hover:border-white/8 hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
                    <div className="p-1.5 rounded-full bg-white/10 text-white mt-0.5 border border-white/15 shadow-inner">
                      <Check className="w-3.5 h-3.5 text-accent-2" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Outcome-Based Pricing
                      </div>
                      <div className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        You only pay for booked appointments on your calendar.
                        No setup fees, no monthly minimums, no risk.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
