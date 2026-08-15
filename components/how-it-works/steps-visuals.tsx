"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import {
  ShieldCheck,
  TrendingUp,
  Calendar,
  Activity,
  Database,
  CircleCheckBig,
  BotMessageSquare,
  PhoneCall,
  UserRound,
  Clock,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Step 1: Connect & Go Live (Hub-and-Spoke Connection)
// ---------------------------------------------------------------------------
export function ConnectAndGoLiveVisual() {
  const nodes = [
    // --- Tier 1 (Inner Ring: 125px) ---
    {
      src: "/logos/hubspot.svg",
      name: "HubSpot",
      angle: 0,
      type: "crm",
      radius: 130,
    },
    {
      src: "/logos/salesforce.svg",
      name: "Salesforce",
      angle: 90,
      type: "crm",
      radius: 130,
    },
    {
      src: "/logos/jobnimbus.svg",
      name: "JobNimbus",
      angle: 180,
      type: "crm",
      radius: 130,
    },
    {
      src: "/logos/zoho.svg",
      name: "Zoho",
      angle: 270,
      type: "crm",
      radius: 130,
    },

    // --- Tier 2 (Mid Ring: 185px) ---
    {
      src: "/logos/messenger.svg",
      name: "Messenger",
      angle: 45,
      type: "channel",
      radius: 180,
    },
    {
      src: "/logos/whatsapp.svg",
      name: "WhatsApp",
      angle: 135,
      type: "channel",
      radius: 180,
    },
    {
      src: "/logos/instagram.svg",
      name: "Instagram",
      angle: 225,
      type: "channel",
      radius: 180,
    },
    {
      src: "/logos/telegram.svg",
      name: "Telegram",
      angle: 315,
      type: "channel",
      radius: 180,
    },

    // --- Tier 3 (Outer Ring: 245px) ---
    {
      src: "/logos/pipedrive.svg",
      name: "Pipedrive",
      angle: 20,
      type: "crm",
      radius: 245,
    },
    {
      src: "/logos/servicetitan.webp",
      name: "ServiceTitan",
      angle: 162,
      type: "crm",
      radius: 250,
    },
    {
      src: "/logos/jobber.webp",
      name: "Jobber",
      angle: 200,
      type: "crm",
      radius: 252,
    },
    {
      src: "/logos/google.svg",
      name: "Google",
      angle: 338,
      type: "channel",
      radius: 245,
    },
  ];

  return (
    <div className="relative w-full min-h-60 sm:min-h-70 md:absolute md:inset-0 flex items-center justify-center overflow-hidden">
      {/* Base container */}
      <motion.div className="relative flex items-center justify-center w-full h-full scale-[0.6] sm:scale-[0.82] md:scale-100 origin-center">
        {/* SVG Network Paths with Bezier Curves */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          viewBox="-300 -300 600 600"
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {nodes.map((node, idx) => {
            const radius = node.radius;
            const radian = (node.angle * Math.PI) / 180;
            // Add a slight offset to create curved paths instead of straight lines
            const cx = Math.cos(radian + 0.3) * (radius * 0.4);
            const cy = Math.sin(radian + 0.3) * (radius * 0.4);
            const x = Math.cos(radian) * radius;
            const y = Math.sin(radian) * radius;

            return (
              <path
                key={`path-${idx}`}
                d={`M 0 0 Q ${cx} ${cy} ${x} ${y}`}
                stroke="rgba(20, 20, 30, 0.08)"
                strokeWidth="2"
                fill="none"
              />
            );
          })}
        </svg>

        {/* Orbiting Nodes, Paths & Flying Particles */}
        {nodes.map((node, idx) => {
          const radius = node.radius;
          const radian = (node.angle * Math.PI) / 180;
          const x = Math.cos(radian) * radius;
          const y = Math.sin(radian) * radius;
          const isCrm = node.type === "crm";

          // Determine particle animation direction based on flow
          const particleKeyframes = isCrm
            ? { x: [0, x], y: [0, y], scale: [0, 1.2, 0], opacity: [0, 1, 0] }
            : { x: [x, 0], y: [y, 0], scale: [0, 1.2, 0], opacity: [0, 1, 0] };

          return (
            <React.Fragment key={node.name}>
              {/* Glowing Data Flow Particle */}
              <motion.div
                className={`absolute z-10 size-2.5 rounded-full ${isCrm ? "bg-accent" : "bg-brand"}`}
                style={{
                  left: "50%",
                  top: "50%",
                  marginLeft: -5,
                  marginTop: -5,
                  boxShadow: isCrm
                    ? "0 0 15px 2px #ff5623"
                    : "0 0 15px 2px #0400e1",
                }}
                animate={particleKeyframes}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.6,
                }}
              />

              {/* Orbiting App Node Container with Counter-Rotation to keep it upright */}
              <motion.div
                className="absolute z-10 flex flex-col items-center"
                style={{
                  left: "50%",
                  top: "50%",
                  marginLeft: x,
                  marginTop: y,
                  x: "-50%",
                  y: "-50%",
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  y: ["-50%", "-45%", "-50%"],
                }}
                transition={{
                  scale: {
                    delay: idx * 0.1 + 0.3,
                    type: "spring",
                    stiffness: 100,
                  },
                  opacity: { delay: idx * 0.1 + 0.3 },
                  y: {
                    repeat: Infinity,
                    duration: 3 + idx * 0.5,
                    ease: "easeInOut",
                  },
                }}
              >
                <div className="flex flex-col items-center">
                  <div className="size-14 rounded-2xl bg-white/80 backdrop-blur-md border border-white/40 shadow-xl flex items-center justify-center relative group hover:border-brand/50 transition-colors">
                    <Image
                      src={node.src}
                      alt={node.name}
                      width={26}
                      height={26}
                      className="object-contain drop-shadow-sm"
                    />
                  </div>
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-slate-700 mt-2 bg-white/50 px-2 py-0.5 rounded-md backdrop-blur-sm shadow-sm">
                    {node.name}
                  </span>
                </div>
              </motion.div>
            </React.Fragment>
          );
        })}

        {/* Central AI Agent Hub */}
        <motion.div className="absolute z-20 flex flex-col items-center">
          <div className="flex flex-col items-center relative">
            <div className="relative size-24 rounded-full bg-linear-to-br from-brand to-brand/80 flex items-center justify-center  z-10">
              <BotMessageSquare className="size-10 text-white drop-shadow-md" />

              {/* Concentric pulsing waves */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-brand"
                animate={{ scale: [1, 1.5, 2], opacity: [0.8, 0.4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border-[1.5px] border-accent"
                animate={{ scale: [1, 1.4, 1.8], opacity: [0.6, 0.3, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: 1.5,
                }}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 2: Answer & Qualify (Voice & Chat Qualification UI)
// ---------------------------------------------------------------------------
export function AnswerAndQualifyVisual() {
  const [stage, setStage] = useState(0);
  const [typedText, setTypedText] = useState("");
  const fullText = "Yes, we have emergency slots open. Are you residential?";

  // Smooth Looping Conversation Sequence
  useEffect(() => {
    let isMounted = true;
    let typeTimeout: NodeJS.Timeout;

    const sequence = async () => {
      if (!isMounted) return;
      setStage(0); // Show customer msg
      await new Promise((r) => setTimeout(r, 1000));

      if (!isMounted) return;
      setStage(1); // Show typing indicator
      await new Promise((r) => setTimeout(r, 1200));

      if (!isMounted) return;
      setStage(2); // Start typing AI response
      setTypedText("");

      // Humanized typing algorithm
      await new Promise<void>((resolve) => {
        const typeTextHelper = (index: number) => {
          if (!isMounted) {
            resolve();
            return;
          }
          if (index <= fullText.length) {
            setTypedText(fullText.slice(0, index));
            const char = fullText.charAt(index - 1);
            let delay = Math.random() * 20 + 10; // standard typing speed (15ms to 45ms)
            if (char === "," || char === ";") {
              delay = 200; // Pause at comma
            } else if (char === "." || char === "?" || char === "!") {
              delay = 400; // Longer pause at punctuation boundaries
            }
            typeTimeout = setTimeout(() => {
              typeTextHelper(index + 1);
            }, delay);
          } else {
            resolve();
          }
        };
        typeTextHelper(1);
      });

      if (!isMounted) return;
      await new Promise((r) => setTimeout(r, 1500));

      if (!isMounted) return;
      setStage(3); // Show customer reply
      await new Promise((r) => setTimeout(r, 1500));

      // Loop
      if (isMounted) {
        sequence();
      }
    };

    sequence();

    return () => {
      isMounted = false;
      if (typeTimeout) clearTimeout(typeTimeout);
    };
  }, []);

  return (
    <div className="relative w-full h-auto md:absolute md:inset-0 flex items-center justify-center p-1.75 md:p-2 overflow-hidden">
      {/* Outer Glassmorphic Browser Mockup */}
      <div className="w-full h-60 sm:h-75 md:h-auto md:min-h-88 bg-white/70 rounded-2xl border border-border shadow-md overflow-hidden flex flex-col md:aspect-video relative z-10">
        {/* Header bar */}
        <div className="bg-slate-50/80 px-3 sm:px-4 py-2 sm:py-2.5 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="flex gap-1.5">
              <div className="size-2 sm:size-2.5 rounded-full bg-red-500" />
              <div className="size-2 sm:size-2.5 rounded-full bg-amber-500" />
              <div className="size-2 sm:size-2.5 rounded-full bg-green-500" />
            </div>
            <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-wider text-muted/80">
              AI Receptionist
            </span>
          </div>
          <div className="flex items-center gap-1 bg-brand/5 border border-brand/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-xs font-bold text-brand shadow-sm">
            <PhoneCall className="size-3 sm:size-3.25" />
            <span>Zero Missed Calls</span>
          </div>
        </div>

        {/* Workspace splitting Voice Wave (Left) & Chat Bubbles (Right) */}
        <div className="flex-1 grid grid-cols-5 p-2 sm:p-3 gap-2 sm:gap-3 overflow-hidden">
          {/* Left panel: Voice Call status & animated waveform */}
          <div className="col-span-2 bg-white h-full min-h-45 md:min-h-70 rounded-xl border border-border shadow-sm p-2.5 sm:p-4 flex flex-col justify-between items-center relative overflow-hidden">
            <div className="text-center z-10 w-full">
              <span className="text-[8px] sm:text-[9px] font-sans font-bold uppercase tracking-widest text-muted/80 block mb-0.5 sm:mb-1">
                Texas • Active Line
              </span>
              <div className="flex items-center justify-center gap-1 md:gap-2 text-[10px] sm:text-sm font-bold text-slate-800 bg-slate-50 py-1 sm:py-1.5 rounded-lg border border-border">
                <PhoneCall className="h-3 w-3 sm:h-4 sm:w-4 text-brand animate-pulse" />{" "}
                +1 202 555 0123
              </div>
            </div>

            {/* Siri-style multi-layered colored fluid audio waveform */}
            <div className="flex items-center justify-center h-12 sm:h-16 w-full z-10 relative">
              <svg
                viewBox="0 0 100 50"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                {/* Wave 1: Primary Brand (Blue) */}
                <motion.path
                  fill="none"
                  stroke="#0400e1"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.95"
                  animate={{
                    d: [
                      "M 10 25 Q 25 10 40 25 T 70 25 T 90 25",
                      "M 10 25 Q 25 40 40 25 T 70 40 T 90 25",
                      "M 10 25 Q 25 15 40 25 T 70 10 T 90 25",
                      "M 10 25 Q 25 10 40 25 T 70 25 T 90 25",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    filter: "drop-shadow(0px 4px 6px rgba(4,0,225,0.25))",
                  }}
                />
                {/* Wave 2: Accent */}
                <motion.path
                  fill="none"
                  stroke="#ff5623"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.85"
                  animate={{
                    d: [
                      "M 10 25 Q 20 35 45 25 T 80 15 T 90 25",
                      "M 10 25 Q 20 15 45 25 T 80 35 T 90 25",
                      "M 10 25 Q 20 20 45 25 T 80 25 T 90 25",
                      "M 10 25 Q 20 35 45 25 T 80 15 T 90 25",
                    ],
                  }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.2,
                  }}
                />
                {/* Wave 3: Success */}
                <motion.path
                  fill="none"
                  stroke="#9883ff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.75"
                  animate={{
                    d: [
                      "M 10 25 Q 30 15 50 25 T 90 35",
                      "M 10 25 Q 30 35 50 25 T 90 15",
                      "M 10 25 Q 30 25 50 25 T 90 25",
                      "M 10 25 Q 30 15 50 25 T 90 35",
                    ],
                  }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.4,
                  }}
                />
              </svg>
            </div>

            {/* Simulated Live Transcript Bubble */}
            <div className="w-full bg-muted/5 border border-border/60 rounded-lg p-1.5 sm:p-2 text-[9px] sm:text-[10px] font-medium text-muted/80 text-center z-10 shadow-inner">
              <span className="opacity-50 text-[8px] sm:text-[9px] block mb-0.5 uppercase tracking-wider font-bold">
                Live Transcript
              </span>
              {stage === 0 && '"electrician free tonight? panel dead..."'}
              {stage === 1 && '"checking available slots & dispatch list..."'}
              {stage === 2 && '"we have emergency slots open are you ..."'}
              {stage === 3 && (
                <>
                  <span className="hidden md:inline">
                    "yes, home panel when will they arrive..."
                  </span>
                  <span className="inline md:hidden">
                    "we have emergency slots open are you ..."
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Right panel: Chat messages rendering sequentially */}
          <div className="col-span-3 bg-slate-50/50 rounded-xl h-full min-h-45 md:min-h-70 border border-border items-center p-2 sm:p-3 flex flex-col gap-2 sm:gap-2.5 justify-start overflow-hidden shadow-inner">
            <AnimatePresence initial={false}>
              {/* User message */}
              {stage >= 0 && (
                <motion.div
                  key="msg-1"
                  layout
                  className="bg-white border border-border/70 rounded-2xl rounded-tl-sm p-2 sm:p-3 max-w-[88%] sm:max-w-[80%] self-start shadow-sm"
                  initial={{ opacity: 0, y: 15, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                >
                  <div className="flex items-center gap-1 mb-0.5 sm:mb-1 opacity-60">
                    <UserRound className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                      Customer
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-muted font-medium leading-snug">
                    Do you have a skilled electrician free tonight? Panel is
                    dead.
                  </p>
                </motion.div>
              )}

              {/* AI Typing Indicator */}
              {stage === 1 && (
                <motion.div
                  key="msg-typing"
                  className="bg-brand/5 border border-brand/10 rounded-2xl rounded-tr-sm px-3 sm:px-4 py-2 sm:py-3 self-end flex items-center gap-1.5"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0 } }}
                >
                  <motion.div
                    className="size-1.5 bg-brand rounded-full"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6 }}
                  />
                  <motion.div
                    className="size-1.5 bg-brand rounded-full"
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.6,
                      delay: 0.15,
                    }}
                  />
                  <motion.div
                    className="size-1.5 bg-brand rounded-full"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.3 }}
                  />
                </motion.div>
              )}

              {/* AI response message (Typing effect) */}
              {stage >= 2 && (
                <motion.div
                  key="msg-2"
                  className="bg-brand text-white rounded-2xl rounded-tr-sm p-2 sm:p-3 max-w-[88%] sm:max-w-[80%] self-end shadow-lg shadow-brand/20"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="flex items-center gap-1 mb-0.5 sm:mb-1 text-white/90">
                    <BotMessageSquare className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                      AI Agent
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs font-medium leading-snug min-h-fit relative wrap-break-word">
                    <span>{stage === 2 ? typedText : fullText}</span>
                    {stage === 2 && (
                      <span className="text-transparent selection:bg-transparent select-none">
                        {fullText.slice(typedText.length)}
                      </span>
                    )}
                  </p>
                </motion.div>
              )}

              {/* User replies check */}
              {stage >= 3 && (
                <motion.div
                  key="msg-3"
                  layout
                  className="hidden md:block bg-white border border-border/70 rounded-2xl rounded-tl-sm p-2 sm:p-3 max-w-[88%] sm:max-w-[80%] self-start shadow-sm"
                  initial={{ opacity: 0, y: 15, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                >
                  <div className="flex items-center gap-1 mb-0.5 sm:mb-1 opacity-60">
                    <UserRound className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                      Customer
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-muted font-semibold leading-snug">
                    Yes, home panel. When will the technician arrive?
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 3: Book & Sync (Calendar & CRM)
// ---------------------------------------------------------------------------
export function BookAndSyncVisual() {
  const [bookingState, setBookingState] = useState(0); // 0: select, 1: packet fly, 2: crm update
  const [currentDate, setCurrentDate] = useState("Jul 01, 2026");
  const [currentDateShort, setCurrentDateShort] = useState("Jul 01");

  useEffect(() => {
    const today = new Date();
    const formattedLong = today.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    const formattedShort = today.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    setCurrentDate(formattedLong);
    setCurrentDateShort(formattedShort);

    const timer = setInterval(() => {
      setBookingState((prev) => (prev + 1) % 3);
    }, 2000); // slightly slower pace for premium feel
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-auto md:absolute md:inset-0 flex items-center justify-center p-1.75 md:p-2 overflow-hidden">
      {/* Outer Glassmorphic Browser Mockup */}
      <div className="w-full h-auto md:h-full bg-white/70 rounded-2xl border border-border shadow-md overflow-hidden flex flex-col md:aspect-video relative z-10">
        {/* Header bar */}
        <div className="bg-slate-50/80 px-3 sm:px-4 py-2 sm:py-2.5 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="flex gap-1.5">
              <div className="size-2 sm:size-2.5 rounded-full bg-red-500" />
              <div className="size-2 sm:size-2.5 rounded-full bg-amber-500" />
              <div className="size-2 sm:size-2.5 rounded-full bg-green-500" />
            </div>
            <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-wider text-muted/80">
              AI Scheduler
            </span>
          </div>
          <div className="flex items-center gap-1 bg-brand/5 border border-brand/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-xs font-bold text-brand shadow-sm">
            <Database className="size-3 sm:size-3.25" />
            <span>Instant CRM Sync</span>
          </div>
        </div>

        {/* Mockup Workspace */}
        <div className="flex-1 grid grid-cols-2 p-2 sm:p-3 gap-2 sm:gap-3 overflow-hidden bg-slate-50/50 relative">
          {/* Left: Live Calendar Card */}
          <div className="bg-white rounded-xl border border-border shadow-sm p-2.5 sm:p-4 flex flex-col justify-between h-full relative z-10">
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 border-b border-border pb-1.5 sm:pb-2.5">
                <div className="p-1 sm:p-1.75 bg-brand/5 rounded-lg text-brand border border-brand/15">
                  <Calendar className="size-3.5 sm:size-4" />
                </div>
                <div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-800">
                    Jobs Calendar
                  </div>
                  <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wide text-muted/80">
                    {currentDate}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                {[
                  "09:00 AM",
                  "10:30 AM",
                  "12:30 PM",
                  "02:00 PM",
                  "03:45 PM",
                ].map((time, idx) => {
                  const isSelected = idx === 1; // 10:30 AM is the target
                  const isActive = isSelected && bookingState >= 1;
                  return (
                    <motion.div
                      key={time}
                      className={`text-[11px] sm:text-sm font-semibold text-center py-1 sm:py-1.5 rounded-lg border relative overflow-hidden transition-all duration-300 ${
                        isActive
                          ? "bg-brand text-white border-brand shadow-[0_0_12px_rgba(4,0,225,0.3)] font-bold"
                          : "bg-slate-50 border-border/70 text-muted/80"
                      }`}
                      animate={
                        isSelected && bookingState === 0
                          ? { scale: [1, 1.03, 1] }
                          : {}
                      }
                      transition={{ duration: 1.2, repeat: Infinity }}
                    >
                      <span className="relative z-10">{time}</span>
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 rounded-lg"
                          initial={{ scale: 0, opacity: 1 }}
                          animate={{ scale: 2.2, opacity: 0 }}
                          transition={{ duration: 1.2, repeat: Infinity }}
                        />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="text-[10px] sm:text-xs text-muted/80 font-semibold bg-slate-50 border border-border rounded-lg p-1.5 sm:p-2 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-success-dark shrink-0 animate-pulse" />
              <span className="truncate">Checking availability</span>
            </div>
          </div>

          {/* Right: CRM Card */}
          <div className="bg-white rounded-xl border border-border shadow-sm p-2.5 sm:p-3 flex flex-col justify-between h-full relative z-10">
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 border-b border-border pb-1.5 sm:pb-2.5">
                <div className="p-1 sm:p-1.75 bg-accent/5 rounded-lg text-accent border border-accent/15">
                  <Database className="size-3.5 sm:size-4" />
                </div>
                <div>
                  <div className="text-[11px] sm:text-xs font-bold text-slate-800">
                    JobNimbus CRM
                  </div>
                  <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wide text-muted/80">
                    Leads Database
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <div className="flex justify-between items-center bg-slate-50 p-2 sm:p-2.5 rounded-lg border border-border">
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://i.pravatar.cc/100?img=33"
                      alt="John Doe"
                      width={28}
                      height={28}
                      className="size-6 sm:size-7 rounded-full object-cover border border-border"
                    />
                    <div>
                      <div className="text-[11px] sm:text-xs font-bold text-muted">
                        John Doe
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-muted/80 font-medium">
                        Lead • Pending
                      </div>
                    </div>
                  </div>
                  <CircleCheckBig className="size-3.5 sm:size-4 text-success-dark shrink-0" />
                </div>

                <motion.div
                  className={`flex justify-between items-center p-2 sm:p-2.5 rounded-lg border relative overflow-hidden transition-all duration-500 ${
                    bookingState === 2
                      ? "bg-brand/5 border-brand/30 shadow-[0_0_10px_rgba(4,0,225,0.05)]"
                      : "bg-slate-50 border-border"
                  }`}
                >
                  {bookingState === 2 && (
                    <motion.div
                      className="absolute inset-0 bg-brand/5"
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                  <div className="flex items-center gap-1.5 sm:gap-2.5 relative z-10">
                    <div
                      className={`p-1 sm:p-1.5 rounded-lg transition-colors duration-300 ${
                        bookingState === 2
                          ? "bg-brand text-white"
                          : "bg-muted/5 text-muted"
                      }`}
                    >
                      <Calendar className="size-3.5 sm:size-4" />
                    </div>
                    <div>
                      <div
                        className={`text-[11px] sm:text-xs font-bold transition-colors duration-300 ${
                          bookingState === 2 ? "text-brand" : "text-muted"
                        }`}
                      >
                        {bookingState === 2 ? "Booked" : "Pending"}
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-muted/80">
                        {bookingState === 2
                          ? `${currentDateShort} • 10:30 AM`
                          : "Awaiting sync..."}
                      </div>
                    </div>
                  </div>
                  {bookingState === 2 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="relative z-10 text-brand shrink-0"
                    >
                      <CircleCheckBig className="size-3.5 sm:size-4" />
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </div>

            <div className="text-[11px] sm:text-sm text-muted/80 font-semibold bg-slate-50 border border-border rounded-lg py-1.5 sm:py-2 px-2.5 sm:px-3 flex items-center justify-between mt-1">
              <span>Status:</span>
              <span
                className={`font-semibold flex items-center gap-0.5 md:gap-1 ${
                  bookingState === 2 ? "text-brand" : "text-accent"
                }`}
              >
                {bookingState === 2 ? (
                  <>
                    <CircleCheckBig className="size-3" />
                    <span>Synced</span>
                  </>
                ) : (
                  <>
                    <Clock className="size-3" />
                    <span>Waiting...</span>
                  </>
                )}
              </span>
            </div>
          </div>

          {/* Curved Flight Packet */}
          <AnimatePresence>
            {bookingState === 1 && (
              <motion.div
                className="absolute z-30 flex items-center justify-center pointer-events-none"
                initial={{ x: -110, y: 10, scale: 0.5, opacity: 0 }}
                animate={{
                  x: [-110, 0, 110],
                  y: [10, -50, 0],
                  scale: [0.7, 1.2, 0.7],
                  opacity: [0, 1, 0],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                style={{ left: "50%", top: "45%" }}
              >
                <div className="bg-brand text-white rounded-lg shadow-lg border border-brand/20 p-1.5 flex items-center gap-1 md:gap-1.5 backdrop-blur-md">
                  <Activity className="size-3 text-white" />
                  <span className="text-xs font-bold uppercase tracking-wide">
                    Syncing
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 4: Prove & Protect (Dashboards)
// ---------------------------------------------------------------------------
export function ProveAndProtectVisual() {
  return (
    <div className="relative w-full h-auto md:absolute md:inset-0 flex items-center justify-center p-1.75 md:p-2 overflow-hidden">
      {/* Outer Glassmorphic Browser Mockup */}
      <div className="w-full h-auto md:h-full bg-white/70 rounded-2xl border border-border shadow-md overflow-hidden flex flex-col md:aspect-video relative z-10">
        {/* Header bar */}
        <div className="bg-slate-50/80 px-2.5 sm:px-4 py-2 sm:py-2.5 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <div className="flex gap-1.5">
              <div className="size-2 sm:size-2.5 rounded-full bg-red-500" />
              <div className="size-2 sm:size-2.5 rounded-full bg-amber-500" />
              <div className="size-2 sm:size-2.5 rounded-full bg-green-500" />
            </div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-muted/80">
              Dashboard
            </span>
          </div>
          <div className="flex items-center gap-1 bg-brand/5 border border-brand/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md text-[9px] sm:text-[11px] md:text-xs font-bold text-brand shadow-sm">
            <ShieldCheck className="size-3 sm:size-3.25" />
            <span className="truncate">30-Day Performance Guarantee</span>
          </div>
        </div>

        {/* Workspace content */}
        <div className="flex-1 grid grid-cols-2 p-2 sm:p-4 gap-2 sm:gap-4 overflow-hidden bg-slate-50/50">
          {/* Left Col: Charts & Gauge */}
          <div className="flex flex-col gap-2 sm:gap-3 justify-between h-full">
            {/* Animated SVG Area Chart */}
            <div className="bg-white p-2 sm:p-3 rounded-xl border border-border shadow-sm flex flex-col justify-between flex-1 relative overflow-hidden">
              <div className="flex justify-between items-center">
                <span className="text-[9px] sm:text-[11px] md:text-xs font-bold uppercase tracking-wide text-muted/80">
                  Lead Conversion
                </span>
                <span className="text-[8px] sm:text-[10px] md:text-xs bg-success-dark/5 text-success-dark px-1 sm:px-1.5 py-0.5 rounded-sm font-bold border border-success-dark/15">
                  Live
                </span>
              </div>

              <div className="flex-1 relative z-10 min-h-14 sm:min-h-17.5 flex items-center justify-center w-full mt-1 sm:mt-2 pb-0.5 sm:pb-1">
                <svg
                  viewBox="0 0 300 120"
                  className="w-full h-full overflow-visible"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <linearGradient
                      id="chartPremiumGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="var(--brand)"
                        stopOpacity="0.4"
                      />
                      <stop
                        offset="60%"
                        stopColor="var(--brand)"
                        stopOpacity="0.1"
                      />
                      <stop
                        offset="100%"
                        stopColor="var(--brand)"
                        stopOpacity="0"
                      />
                    </linearGradient>
                    <filter
                      id="lineGlow"
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="140%"
                    >
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feComposite
                        in="SourceGraphic"
                        in2="blur"
                        operator="over"
                      />
                    </filter>
                  </defs>

                  {/* Subtle Grid Lines */}
                  <line
                    x1="0"
                    y1="20"
                    x2="300"
                    y2="20"
                    stroke="rgba(0,0,0,0.04)"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                  />
                  <line
                    x1="0"
                    y1="50"
                    x2="300"
                    y2="50"
                    stroke="rgba(0,0,0,0.04)"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                  />
                  <line
                    x1="0"
                    y1="80"
                    x2="300"
                    y2="80"
                    stroke="rgba(0,0,0,0.04)"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                  />

                  {/* Vertical Drop Line for the 'Active' point */}
                  <motion.line
                    x1="270"
                    y1="30"
                    x2="270"
                    y2="100"
                    stroke="var(--brand)"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ delay: 2.2, duration: 0.5 }}
                  />

                  {/* Area Fill */}
                  <motion.path
                    d="M 0 90 C 40 85 60 40 100 45 C 140 50 160 70 200 65 C 230 60 250 30 270 30 C 285 30 295 40 300 45 L 300 100 L 0 100 Z"
                    fill="url(#chartPremiumGradient)"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />

                  {/* Background Glow Path */}
                  <motion.path
                    d="M 0 90 C 40 85 60 40 100 45 C 140 50 160 70 200 65 C 230 60 250 30 270 30 C 285 30 295 40 300 45"
                    fill="none"
                    stroke="var(--brand)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#lineGlow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.3 }}
                    transition={{ duration: 2, ease: [0.25, 1, 0.5, 1] }}
                  />

                  {/* Main Line Path */}
                  <motion.path
                    d="M 0 90 C 40 85 60 40 100 45 C 140 50 160 70 200 65 C 230 60 250 30 270 30 C 285 30 295 40 300 45"
                    fill="none"
                    stroke="var(--brand)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: [0.25, 1, 0.5, 1] }}
                  />

                  {/* Floating Data Points */}
                  {[
                    { cx: 100, cy: 45 },
                    { cx: 200, cy: 65 },
                  ].map((pt, i) => (
                    <motion.circle
                      key={i}
                      cx={pt.cx}
                      cy={pt.cy}
                      r="3.5"
                      fill="white"
                      stroke="var(--brand)"
                      strokeWidth="2"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        delay: 1 + i * 0.4,
                        duration: 0.5,
                        type: "spring",
                      }}
                    />
                  ))}

                  {/* Active/Current Pulsing Data Point */}
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 0.5 }}
                  >
                    <motion.circle
                      cx="270"
                      cy="30"
                      r="8"
                      fill="var(--brand)"
                      initial={{ scale: 0.8, opacity: 0.6 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: "easeOut",
                      }}
                    />
                    <circle
                      cx="270"
                      cy="30"
                      r="4"
                      fill="white"
                      stroke="var(--brand)"
                      strokeWidth="2.5"
                    />
                  </motion.g>

                  {/* Faint X-Axis Labels */}
                  <text
                    x="270"
                    y="115"
                    fontSize="8"
                    fill="var(--brand)"
                    fontWeight="black"
                    textAnchor="middle"
                  >
                    NOW
                  </text>
                </svg>
              </div>
              <div className="flex justify-between items-center mt-1 sm:mt-1.5 z-10">
                <div className="text-[9px] sm:text-[11px] md:text-xs text-muted/80 font-semibold flex items-center gap-0.5 sm:gap-1">
                  <CircleCheckBig className="size-3 sm:size-3.25" />
                  <span>Avg. Response</span>
                </div>
                <div className="text-[11px] sm:text-xs md:text-sm font-black text-accent gap-0.5">
                  <span>&lt; 7.5s</span>
                </div>
              </div>
            </div>

            {/* Animated Circular Gauge */}
            <div className="bg-white p-2 sm:p-3 rounded-xl border border-border shadow-sm flex items-center justify-between h-13 sm:h-15 md:h-16.25">
              <div>
                <span className="text-[9px] sm:text-[11px] md:text-xs font-bold uppercase tracking-wide text-muted/80 block">
                  Target SLA Hit
                </span>
                <div className="text-xs sm:text-sm md:text-base font-black text-success-dark leading-tight">
                  100%
                </div>
              </div>

              <div className="relative size-8.5 md:size-10.5">
                <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                  <defs>
                    <linearGradient
                      id="gaugeGradient"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="var(--brand)" />
                      <stop offset="100%" stopColor="#ff5623" />
                    </linearGradient>
                  </defs>
                  <path
                    className="stroke-muted/60"
                    strokeWidth="2"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <motion.path
                    stroke="url(#gaugeGradient)"
                    strokeWidth="2"
                    strokeDasharray="100, 100"
                    strokeLinecap="round"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    initial={{ strokeDashoffset: 100 }}
                    animate={{ strokeDashoffset: 0.1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-brand drop-shadow-[0_2px_4px_rgba(4,0,225,0.2)]">
                  <CircleCheckBig
                    className="size-3.75 md:size-4.75"
                    strokeWidth={2.5}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Col: Revenue Bar Chart */}
          <div className="bg-white p-2 sm:p-4 rounded-xl border border-border shadow-sm flex flex-col h-full relative overflow-hidden">
            <span className="text-[9px] sm:text-[11px] md:text-xs font-bold uppercase tracking-wide text-muted/80 mb-0.5 sm:mb-2">
              Revenue Secured
            </span>

            <div className="text-base sm:text-xl md:text-2xl font-black text-brand mb-0.5 sm:mb-1 flex items-center gap-1 md:gap-2">
              $42,500
              <div className="text-[8px] sm:text-[10px] md:text-xs font-bold text-success-dark bg-success-dark/5 px-1 sm:px-2 py-0.5 rounded-md flex items-center gap-0.5 sm:gap-1 border border-success-dark/15">
                <TrendingUp className="size-2.5 sm:size-3.5 md:size-4" />
                <span>+34%</span>
              </div>
            </div>
            <div className="text-[8px] sm:text-[10px] md:text-xs font-medium text-muted/80 mb-1.5 sm:mb-2.5 leading-tight">
              Recovered this quarter.
            </div>

            <div className="flex-1 flex items-end justify-between gap-1 sm:gap-2 mt-auto pt-2 sm:pt-4 border-t border-border">
              {[
                { label: "Jan", value: 35 },
                { label: "Feb", value: 45 },
                { label: "Mar", value: 35 },
                { label: "Apr", value: 65 },
                { label: "May", value: 80 },
                { label: "Jun", value: 92 },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex-1 flex flex-col justify-end items-center gap-1 sm:gap-1.5 h-full group"
                >
                  <div className="w-full bg-brand/5 rounded-sm relative overflow-hidden flex items-end h-full min-h-14 sm:min-h-18 md:min-h-20">
                    <motion.div
                      className="w-full bg-brand/80 rounded-sm group-hover:bg-brand transition-colors relative"
                      initial={{ height: 0 }}
                      animate={{ height: `${item.value}%` }}
                      transition={{
                        duration: 1,
                        delay: i * 0.1,
                        ease: "easeOut",
                      }}
                    >
                      {/* Gradient overlay for premium feel */}
                      <div className="absolute inset-0 bg-linear-to-t from-black/10 to-transparent" />
                    </motion.div>
                  </div>
                  <span className="text-[7px] sm:text-[9px] md:text-[8px] text-muted/80 font-bold uppercase tracking-wider">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
