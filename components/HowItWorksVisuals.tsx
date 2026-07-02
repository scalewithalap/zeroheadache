"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import {
  ShieldCheck,
  TrendingUp,
  Calendar,
  Activity,
  PhoneIncoming,
  Database,
  Volume2,
  CheckCircle2,
  BotMessageSquare,
  PhoneCall,
  UserRound,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Step 1: Connect & Go Live (Hub-and-Spoke Connection)
// ---------------------------------------------------------------------------
export function ConnectAndGoLiveVisual() {
  const nodes = [
    {
      src: "/logos/hubspot.svg",
      name: "HubSpot",
      angle: 0,
      type: "crm",
      radius: 130,
    },
    {
      src: "/logos/messenger.svg",
      name: "Messenger",
      angle: 45,
      type: "channel",
      radius: 185,
    },
    {
      src: "/logos/salesforce.svg",
      name: "Salesforce",
      angle: 90,
      type: "crm",
      radius: 130,
    },
    {
      src: "/logos/whatsapp.svg",
      name: "WhatsApp",
      angle: 135,
      type: "channel",
      radius: 185,
    },
    {
      src: "/logos/jobnimbus.svg",
      name: "JobNimbus",
      angle: 180,
      type: "crm",
      radius: 130,
    },
    {
      src: "/logos/instagram.svg",
      name: "Instagram",
      angle: 225,
      type: "channel",
      radius: 185,
    },
    {
      src: "/logos/zoho.svg",
      name: "Zoho",
      angle: 270,
      type: "crm",
      radius: 130,
    },
    {
      src: "",
      icon: PhoneIncoming,
      name: "Call",
      angle: 315,
      type: "channel",
      radius: 185,
    },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      {/* Base container */}
      <motion.div className="relative flex items-center justify-center w-full h-full">
        {/* SVG Network Paths with Bezier Curves */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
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
                d={`M 50% 50% Q calc(50% + ${cx}px) calc(50% + ${cy}px) calc(50% + ${x}px) calc(50% + ${y}px)`}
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
                    {node.icon ? (
                      <node.icon
                        className="size-7 text-brand drop-shadow-sm"
                        strokeWidth={1.5}
                      />
                    ) : (
                      <Image
                        src={node.src}
                        alt={node.name}
                        width={26}
                        height={26}
                        className="object-contain drop-shadow-sm"
                      />
                    )}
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
            let delay = Math.random() * 30 + 15; // standard typing speed (15ms to 45ms)
            if (char === "," || char === ";") {
              delay = 220; // Pause at comma
            } else if (char === "." || char === "?" || char === "!") {
              delay = 500; // Longer pause at punctuation boundaries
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
      await new Promise((r) => setTimeout(r, 2500));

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
    <div className="absolute inset-0 flex items-center justify-center p-4 overflow-hidden">
      {/* Outer Glassmorphic Browser Mockup */}
      <div className="w-full h-full bg-white/70 rounded-2xl border border-border shadow-md overflow-hidden flex flex-col aspect-video relative z-10">
        {/* Header bar */}
        <div className="bg-slate-50/80 px-4 py-2.5 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <div className="size-2.5 rounded-full bg-red-500" />
              <div className="size-2.5 rounded-full bg-amber-500" />
              <div className="size-2.5 rounded-full bg-green-500" />
            </div>
            <span className="text-xs font-sans font-bold uppercase tracking-wider text-muted/80">
              AI Receptionist
            </span>
          </div>
          <div className="flex items-center gap-1.5 bg-brand/5 border border-brand/20 px-2 py-1 rounded-md text-xs font-bold text-brand shadow-sm">
            <Volume2 className="size-3" />
            <span>Real-time Voice & Text Chat</span>
          </div>
        </div>

        {/* Workspace splitting Voice Wave (Left) & Chat Bubbles (Right) */}
        <div className="flex-1 grid grid-cols-5 p-3 gap-3 overflow-hidden">
          {/* Left panel: Voice Call status & animated waveform */}
          <div className="col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex flex-col justify-between items-center relative overflow-hidden">
            <div className="text-center z-10 w-full">
              <span className="text-[9px] font-sans font-bold uppercase tracking-widest text-muted/80 block mb-1">
                Texas • Active Line
              </span>
              <div className="flex items-center justify-center gap-1.5 text-sm font-bold text-slate-800 bg-slate-50 py-1.5 rounded-lg border border-slate-100">
                <PhoneCall className="h-4 w-4 text-brand animate-pulse" /> +1
                202 555 0123
              </div>
            </div>

            {/* Siri-style multi-layered colored fluid audio waveform */}
            <div className="flex items-center justify-center h-16 w-full z-10 relative">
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
            <div className="w-full bg-slate-50 border border-slate-200/60 rounded-lg p-2 text-[10px] font-medium text-slate-600 text-center z-10 shadow-inner">
              <span className="opacity-50 text-[9px] block mb-0.5 uppercase tracking-wider font-bold">
                Live Transcript
              </span>
              {stage === 0 && '"electrician free tonight? panel dead..."'}
              {stage === 1 && '"checking available slots & dispatch list..."'}
              {stage === 2 && '"we have emergency slots open are you ..."'}
              {stage === 3 && '"yes, home panel when will they arrive..."'}
            </div>
          </div>

          {/* Right panel: Chat messages rendering sequentially */}
          <div className="col-span-3 bg-slate-50/50 rounded-xl border border-slate-100 items-center p-3 flex flex-col gap-2.5 justify-end overflow-hidden shadow-inner">
            <AnimatePresence initial={false}>
              {/* User message */}
              {stage >= 0 && (
                <motion.div
                  key="msg-1"
                  layout
                  className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-3 max-w-[80%] self-start shadow-sm"
                  initial={{ opacity: 0, y: 15, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                >
                  <div className="flex items-center gap-1 mb-1 opacity-60">
                    <UserRound className="h-3 w-3" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      Customer
                    </span>
                  </div>
                  <p className="text-xs text-muted font-medium leading-snug">
                    Do you have an electrician free tonight? Panel is dead.
                  </p>
                </motion.div>
              )}

              {/* AI Typing Indicator */}
              {stage === 1 && (
                <motion.div
                  key="msg-typing"
                  layout
                  className="bg-brand/5 border border-brand/10 rounded-2xl rounded-tr-sm px-4 py-3 self-end flex items-center gap-1.5"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    transition: { duration: 0.2 },
                  }}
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

              {/* AI response message (Typing effect) - Layout disabled to prevent jitter */}
              {stage >= 2 && (
                <motion.div
                  key="msg-2"
                  className="bg-brand text-white rounded-2xl rounded-tr-sm p-3 max-w-[80%] self-end shadow-lg shadow-brand/20"
                  initial={{ opacity: 0, y: 15, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                >
                  <div className="flex items-center gap-1 mb-1 text-white/90">
                    <BotMessageSquare className="h-3.5 w-3.5" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      AI Agent
                    </span>
                  </div>
                  <p className="text-xs font-medium leading-snug min-h-fit relative wrap-break-word">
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
                  className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-3 max-w-[80%] self-start shadow-sm"
                  initial={{ opacity: 0, y: 15, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                >
                  <div className="flex items-center gap-1 mb-1 opacity-60">
                    <UserRound className="h-3 w-3" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      Customer
                    </span>
                  </div>
                  <p className="text-xs text-muted font-semibold leading-snug">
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

  useEffect(() => {
    const timer = setInterval(() => {
      setBookingState((prev) => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 overflow-hidden">
      {/* Container for Flat Layout */}
      <div className="w-full h-full relative flex items-center justify-center scale-90">
        {/* Left: Calendar Component */}
        <div className="absolute left-[-5%] md:left-[5%] w-[200px] bg-white rounded-2xl border border-slate-200 shadow-xl p-4 z-10">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <div className="p-2 bg-brand/10 rounded-lg">
              <Calendar className="size-5 text-brand" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-800">Booking</div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Oct 24, 2026
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {["09:00 AM", "10:30 AM", "01:00 PM", "03:45 PM"].map(
              (time, idx) => {
                const isSelected = idx === 1; // 10:30 AM is the target
                const isActive = isSelected && bookingState >= 1;
                return (
                  <motion.div
                    key={time}
                    className={`text-xs font-medium text-center py-2.5 rounded-lg border relative overflow-hidden ${
                      isActive
                        ? "bg-brand text-white border-brand shadow-[0_0_15px_rgba(4,0,225,0.4)]"
                        : "bg-slate-50 border-slate-200 text-slate-600"
                    }`}
                    animate={
                      isSelected && bookingState === 0
                        ? { scale: [1, 1.05, 1] }
                        : {}
                    }
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <span className="relative z-10">{time}</span>
                    {/* Ripple Effect inside active slot */}
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 bg-white/30 rounded-lg"
                        initial={{ scale: 0, opacity: 1 }}
                        animate={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 1 }}
                      />
                    )}
                  </motion.div>
                );
              },
            )}
          </div>
        </div>

        {/* The Flying Data Packet (Curved Trajectory) */}
        <AnimatePresence>
          {bookingState === 1 && (
            <motion.div
              className="absolute z-50 flex items-center justify-center"
              initial={{ x: "-10%", y: 20, scale: 0 }}
              animate={{
                x: ["-10%", "20%", "50%"],
                y: [20, -60, -20], // Parabolic arc
                scale: [0.5, 1.2, 0.8],
                opacity: [0, 1, 1],
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              style={{ left: "30%", top: "45%" }}
            >
              <div className="bg-white rounded-xl shadow-2xl border border-brand/30 p-2 flex items-center gap-3">
                <div className="size-8 rounded-full bg-brand/10 flex items-center justify-center">
                  <Activity className="size-4 text-brand" />
                </div>
                <div className="pr-2">
                  <div className="text-[10px] font-bold text-slate-800">
                    New Appointment
                  </div>
                  <div className="text-[9px] text-slate-500">
                    Syncing to CRM...
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right: CRM Sync Component */}
        <div className="absolute right-[-5%] md:right-[5%] w-[220px] bg-white rounded-2xl border border-slate-200 shadow-xl p-4 z-10">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Database className="size-5 text-accent" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-800">CRM Record</div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                HubSpot Live
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100">
              <div className="flex items-center gap-2">
                <div className="size-6 rounded-full bg-slate-200" />
                <div>
                  <div className="text-xs font-bold text-slate-700">
                    John Doe
                  </div>
                  <div className="text-[9px] text-slate-500">Lead • Active</div>
                </div>
              </div>
              <CheckCircle2 className="size-4 text-slate-300" />
            </div>

            {/* Target CRM Entry that updates */}
            <motion.div
              className={`flex justify-between items-center p-2.5 rounded-lg border relative overflow-hidden transition-colors duration-500 ${
                bookingState === 2
                  ? "bg-brand/5 border-brand/30"
                  : "bg-slate-50 border-slate-100"
              }`}
            >
              {bookingState === 2 && (
                <motion.div
                  className="absolute inset-0 bg-brand/10"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
              )}
              <div className="flex items-center gap-2 relative z-10">
                <div
                  className={`p-1.5 rounded-md ${bookingState === 2 ? "bg-brand text-white" : "bg-slate-200 text-slate-500"}`}
                >
                  <Calendar className="size-3.5" />
                </div>
                <div>
                  <div
                    className={`text-[10px] font-bold ${bookingState === 2 ? "text-brand" : "text-slate-500"}`}
                  >
                    {bookingState === 2
                      ? "Appointment Booked"
                      : "Pending Schedule"}
                  </div>
                  <div className="text-[9px] text-slate-400">
                    {bookingState === 2
                      ? "Oct 24 • 10:30 AM"
                      : "Awaiting user..."}
                  </div>
                </div>
              </div>
              {bookingState === 2 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="relative z-10"
                >
                  <CheckCircle2 className="size-4 text-brand" />
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 4: Prove & Protect (Dashboards)
// ---------------------------------------------------------------------------
export function ProveAndProtectVisual() {
  const logs = [
    { text: "INCOMING CALL CONNECTED", status: "ok" },
    { text: "intent_identified: 'booking'", status: "info" },
    { text: "CHECKING CALENDAR AVAILABILITY...", status: "info" },
    { text: "SLOT FOUND: 10:30 AM", status: "ok" },
    { text: "sync_crm(hubspot, event_293)", status: "warn" },
    { text: "SUCCESS: CRM RECORD UPDATED", status: "ok" },
    { text: "dispatch_notification(team)", status: "info" },
  ];

  const [activeLog, setActiveLog] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLog((prev) => (prev + 1) % logs.length);
    }, 1200);
    return () => clearInterval(timer);
  }, [logs.length]);

  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 overflow-hidden">
      <div className="w-full max-w-[500px] grid grid-cols-2 gap-4 z-10">
        {/* Left Col: Charts & Gauge */}
        <div className="flex flex-col gap-4">
          {/* Animated SVG Area Chart */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col h-32 relative overflow-hidden">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 z-10">
              Lead Conversion
            </span>

            <div className="flex-1 relative z-10">
              <svg
                viewBox="0 0 100 40"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="chartGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#0400e1" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#0400e1" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Area Fill */}
                <motion.path
                  d="M 0 40 L 0 30 L 20 25 L 40 10 L 60 20 L 80 5 L 100 15 L 100 40 Z"
                  fill="url(#chartGradient)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                {/* Line Path */}
                <motion.path
                  d="M 0 30 L 20 25 L 40 10 L 60 20 L 80 5 L 100 15"
                  fill="none"
                  stroke="#0400e1"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 2,
                    ease: "easeOut",
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                />

                {/* Data Points */}
                {[
                  { cx: 40, cy: 10 },
                  { cx: 80, cy: 5 },
                ].map((pt, i) => (
                  <motion.circle
                    key={i}
                    cx={pt.cx}
                    cy={pt.cy}
                    r="2.5"
                    fill="white"
                    stroke="#0400e1"
                    strokeWidth="1.5"
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.5, 1] }}
                    transition={{ delay: 1 + i * 0.5, duration: 0.5 }}
                  />
                ))}
              </svg>
            </div>
            <div className="absolute bottom-2 right-3 text-lg font-black text-slate-800 z-10 flex items-center gap-1">
              <TrendingUp className="size-4 text-green-500" />
              <span>+42%</span>
            </div>
          </div>

          {/* Animated Circular Gauge */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between h-24">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                SLA Met
              </span>
              <div className="text-xl font-black text-slate-800">99.9%</div>
              <div className="text-[9px] font-semibold text-green-500 mt-1 flex items-center gap-1">
                <CheckCircle2 className="size-3" />
                <span>Response &lt; 60s</span>
              </div>
            </div>

            <div className="relative size-14">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                {/* Background Ring */}
                <path
                  className="stroke-slate-100"
                  strokeWidth="4"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                {/* Animated Progress Ring */}
                <motion.path
                  className="stroke-brand"
                  strokeWidth="4"
                  strokeDasharray="100, 100"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  initial={{ strokeDashoffset: 100 }}
                  animate={{ strokeDashoffset: 10 }} // 90% full
                  transition={{ duration: 2, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <ShieldCheck className="size-5 text-brand" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Terminal Logs */}
        <div className="bg-[#0f172a] rounded-xl border border-slate-700 shadow-xl p-4 flex flex-col h-full font-mono relative overflow-hidden">
          <div className="flex items-center gap-1.5 mb-3">
            <div className="size-2.5 rounded-full bg-slate-600" />
            <div className="size-2.5 rounded-full bg-slate-600" />
            <div className="size-2.5 rounded-full bg-slate-600" />
            <span className="text-[9px] uppercase tracking-widest text-slate-500 ml-2 font-sans font-bold">
              System Logs
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-end overflow-hidden space-y-1.5 relative">
            <div className="absolute inset-x-0 top-0 h-8 bg-linear-to-b from-[#0f172a] to-transparent z-10" />

            <AnimatePresence>
              {logs.slice(0, activeLog + 1).map((log, idx) => {
                const isLast = idx === activeLog;
                let textColor = "text-slate-400";
                if (log.status === "ok") textColor = "text-green-400";
                if (log.status === "warn") textColor = "text-amber-400";
                if (log.status === "info") textColor = "text-blue-400";

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: isLast ? 1 : 0.6, x: 0 }}
                    className="text-[9px] leading-tight flex items-start gap-2"
                  >
                    <span className="text-slate-600 shrink-0">{`[${10 + idx}:42:01]`}</span>
                    <span
                      className={`${textColor} ${isLast && log.status === "ok" ? "drop-shadow-[0_0_5px_rgba(74,222,128,0.5)]" : ""}`}
                    >
                      {log.text}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Blinking cursor */}
            <motion.div
              className="w-1.5 h-3 bg-slate-500 mt-1"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
