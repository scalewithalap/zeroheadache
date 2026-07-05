"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Zap,
  Target,
  RefreshCw,
  Phone,
  CalendarCheck2,
  Link2,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Globe,
  CheckCircle,
  Clock,
  PhoneIncoming,
  Headphones,
  Form,
  Calculator,
  CalendarClock,
} from "lucide-react";

/* ─── Use Case Data ─────────────────────────────────────────────────────── */

interface UseCase {
  id: string;
  name: string;
  pitch: string;
  bullets: { icon: React.ReactNode; text: string }[];
  ctaLabel: string;
  ctaHref: string;
}

const USE_CASES: UseCase[] = [
  {
    id: "speed-to-lead",
    name: "AI Speed-to-Lead System",
    pitch:
      "Responds to every SMS, DM, web chat, and form fill in under 60 seconds. Qualifies the lead, answers questions, and books the appointment — across 10 channels, 24/7.",
    bullets: [
      {
        icon: <Zap className="w-4 h-4" />,
        text: "Under-60s response on all text channels",
      },
      {
        icon: <Target className="w-4 h-4" />,
        text: "Auto-qualifies & books to your calendar",
      },
      {
        icon: <RefreshCw className="w-4 h-4" />,
        text: "Pushes lead + transcript to your CRM",
      },
    ],
    ctaLabel: "Calculate Your ROI",
    ctaHref: "#roi-calculator",
  },
  {
    id: "ai-receptionist",
    name: "AI Receptionist",
    pitch:
      "Answers every inbound call like your best employee. Handles scheduling, rescheduling, and customer inquiries with natural voice AI — no hold music, no missed calls.",
    bullets: [
      {
        icon: <Phone className="w-4 h-4" />,
        text: "Picks up every call, 24/7/365",
      },
      {
        icon: <CalendarCheck2 className="w-4 h-4" />,
        text: "Books, reschedules & confirms appointments",
      },
      {
        icon: <Link2 className="w-4 h-4" />,
        text: "Live-transfers hot leads to your team",
      },
    ],
    ctaLabel: "Calculate Your ROI",
    ctaHref: "#roi-calculator",
  },
];

/* ─── Speed-to-Lead Mock UI ─────────────────────────────────────────────── */

function SpeedToLeadMock() {
  const [step, setStep] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => ((prev + 1) % 3) as 0 | 1 | 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[320px] md:min-h-[380px] flex flex-col justify-center items-center p-4 md:p-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-brand/8 rounded-full blur-[60px] pointer-events-none" />

      {/* Step indicators */}
      <div className="flex items-center gap-2 mb-4 z-10">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              step === i ? "w-8 bg-brand" : "w-3 bg-border"
            }`}
          />
        ))}
      </div>

      {/* Animated cards */}
      <div className="relative w-full max-w-md z-10">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="stl-arrive"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="space-y-2.5"
            >
              {/* Notification stack */}
              {[
                {
                  icon: <MessageSquare className="w-3.5 h-3.5" />,
                  channel: "SMS",
                  message: '"Hi, I need a plumber ASAP for a leak..."',
                  time: "Just now",
                  color: "bg-brand",
                },
                {
                  icon: (
                    <Image
                      src="/logos/instagram.svg"
                      alt="Instagram"
                      width={14}
                      height={14}
                      className="w-3.5 h-3.5 object-contain brightness-0 invert"
                    />
                  ),
                  channel: "Instagram DM",
                  message: '"Do you do emergency water heater repair?"',
                  time: "12s ago",
                  color: "bg-[#E1306C]",
                },
                {
                  icon: <Globe className="w-3.5 h-3.5" />,
                  channel: "Web Chat",
                  message: '"Looking for a quote on bathroom remodel"',
                  time: "28s ago",
                  color: "bg-accent",
                },
                {
                  icon: (
                    <Image
                      src="/logos/messenger.svg"
                      alt="Messenger"
                      width={14}
                      height={14}
                      className="w-3.5 h-3.5 object-contain brightness-0 invert"
                    />
                  ),
                  channel: "Messenger DM",
                  message: '"Need a quote for a kitchen sink replacement?"',
                  time: "45s ago",
                  color: "bg-[#0084FF]",
                },
                {
                  icon: <Form className="w-3.5 h-3.5" />,
                  channel: "Lead Form",
                  message: '"Contact request: Commercial AC installation"',
                  time: "1m ago",
                  color: "bg-success",
                },
              ].map((notif, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.25 }}
                  className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-border"
                >
                  <div
                    className={`shrink-0 w-8 h-8 rounded-lg ${notif.color} flex items-center justify-center text-white`}
                  >
                    {notif.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand">
                        {notif.channel}
                      </span>
                      <span className="text-[10px] text-muted font-medium shrink-0">
                        {notif.time}
                      </span>
                    </div>
                    <p className="text-xs text-main font-medium truncate mt-0.5">
                      {notif.message}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div className="text-center mt-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand bg-brand/5 px-3 py-1.5 rounded-full border border-brand/15">
                  <span className="relative flex size-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75" />
                    <span className="relative inline-flex rounded-full size-1.5 bg-brand" />
                  </span>
                  5 New Leads Incoming
                </span>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="stl-qualify"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-border"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white">
                  <MessageSquare className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand">
                    AI Qualifying Lead
                  </div>
                  <div className="text-xs text-muted font-medium">
                    SMS • Emergency Plumber Request
                  </div>
                </div>
                <div className="ml-auto">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    <Clock className="w-3 h-3" />
                    Qualifying
                  </span>
                </div>
              </div>

              {/* Mock conversation */}
              <div className="space-y-2 mb-3">
                <div className="flex justify-end">
                  <div className="bg-brand/5 border border-brand/10 rounded-xl rounded-br-sm px-3 py-2 max-w-[80%]">
                    <p className="text-xs text-main font-medium">
                      Hi! I'd be happy to help. What type of service do you
                      need?
                    </p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-surface-2 rounded-xl rounded-bl-sm px-3 py-2 max-w-[80%]">
                    <p className="text-xs text-main font-medium">
                      Emergency leak — water is coming through the ceiling
                    </p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-brand/5 border border-brand/10 rounded-xl rounded-br-sm px-3 py-2 max-w-[80%]">
                    <p className="text-xs text-main font-medium">
                      I can get a technician to you today. What's your zip code?
                    </p>
                  </div>
                </div>
              </div>

              {/* Qualification progress */}
              <div className="bg-surface-2/50 rounded-xl p-2.5 border border-border">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-muted mb-1.5">
                  <span>Qualification Progress</span>
                  <span className="text-brand">75%</span>
                </div>
                <div className="h-1.5 bg-border rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-brand rounded-full"
                    initial={{ width: "30%" }}
                    animate={{ width: "75%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="stl-booked"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-success/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 12,
                    delay: 0.2,
                  }}
                  className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center text-success border border-success/20"
                >
                  <CheckCircle className="w-5 h-5" />
                </motion.div>
                <div>
                  <div className="text-sm font-bold text-main">
                    Lead Qualified & Booked
                  </div>
                  <div className="text-xs text-muted font-medium">
                    Responded in 14 seconds
                  </div>
                </div>
              </div>

              {/* Booking details */}
              <div className="space-y-2">
                {[
                  { label: "Service", value: "Emergency Leak Repair" },
                  { label: "Appointment", value: "Today, 2:30 PM" },
                  { label: "Est. Value", value: "$950" },
                  { label: "CRM Status", value: "Synced to HubSpot" },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + idx * 0.08, duration: 0.2 }}
                    className="flex items-center justify-between py-1.5 px-3 rounded-lg bg-surface-2/30"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                      {item.label}
                    </span>
                    <span className="text-xs font-semibold text-main">
                      {item.value}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-3 text-center">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-success bg-success/5 px-3 py-1.5 rounded-full border border-success/15">
                  <CheckCircle className="w-3 h-3" />
                  Qualified → Booked
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── AI Receptionist Mock UI ───────────────────────────────────────────── */

function ReceptionistMock() {
  const [step, setStep] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => ((prev + 1) % 3) as 0 | 1 | 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[320px] md:min-h-[380px] flex flex-col justify-center items-center p-4 md:p-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-brand/8 rounded-full blur-[50px] pointer-events-none" />

      {/* Step indicators */}
      <div className="flex items-center gap-2 mb-4 z-10">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              step === i ? "w-8 bg-accent" : "w-3 bg-border"
            }`}
          />
        ))}
      </div>

      {/* Animated cards */}
      <div className="relative w-full max-w-md z-10">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="rec-ring"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-border text-center"
            >
              {/* Ringing animation */}
              <div className="relative w-16 h-16 mx-auto mb-4">
                <span className="absolute inset-0 rounded-full bg-accent/15 animate-ping" />
                <span className="absolute inset-1 rounded-full bg-accent/10 animate-pulse" />
                <div className="relative w-full h-full rounded-full bg-accent flex items-center justify-center text-white shadow-lg">
                  <PhoneIncoming className="w-7 h-7" />
                </div>
              </div>

              <div className="text-[11px] font-bold uppercase tracking-wider text-accent mb-1">
                Incoming Call
              </div>
              <div className="text-lg font-bold text-main mb-0.5">
                Sarah Mitchell
              </div>
              <div className="text-sm text-muted font-medium mb-4">
                (480) 555-0173
              </div>

              <div className="flex items-center justify-center gap-3">
                <div className="px-5 py-2 rounded-full bg-success text-white text-sm font-bold shadow-md flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  AI Answering...
                </div>
              </div>

              <div className="mt-3 text-xs text-muted font-medium">
                Picked up in <span className="text-accent font-bold">0.8s</span>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="rec-handle"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-border"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white shadow-md">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-main">
                    AI Receptionist Active
                  </div>
                  <div className="text-xs text-muted font-medium">
                    Speaking with Sarah Mitchell
                  </div>
                </div>
                <div className="ml-auto">
                  <span className="inline-flex items-center text-[10px] font-bold text-accent bg-accent/5 px-2 py-0.5 rounded-md border border-accent/15">
                    1:24
                  </span>
                </div>
              </div>

              {/* Voice waveform placeholder */}
              <div className="flex items-center justify-center gap-[3px] h-8 mb-4">
                {Array.from({ length: 24 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-[3px] rounded-full bg-accent/60"
                    animate={{
                      height: [6, 12 + ((i * 7) % 17), 6],
                    }}
                    transition={{
                      duration: 0.6 + ((i * 3) % 5) * 0.1,
                      repeat: Infinity,
                      delay: i * 0.04,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>

              {/* Checking availability */}
              <div className="bg-surface-2/50 rounded-xl p-3 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <CalendarClock className="w-4 h-4 text-accent" />
                  <span className="text-xs font-bold uppercase tracking-wider text-muted">
                    Checking Availability
                  </span>
                </div>
                <div className="h-1.5 bg-border rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-accent rounded-full"
                    initial={{ width: "20%" }}
                    animate={{ width: "85%" }}
                    transition={{
                      duration: 2,
                      ease: "easeOut",
                    }}
                  />
                </div>
                <div className="mt-2 text-xs text-muted font-medium">
                  Scanning calendar for open slots...
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="rec-booked"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-success/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 12,
                    delay: 0.2,
                  }}
                  className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center text-success border border-success/20"
                >
                  <CheckCircle className="w-5 h-5" />
                </motion.div>
                <div>
                  <div className="text-sm font-bold text-main">
                    Appointment Confirmed
                  </div>
                  <div className="text-xs text-muted font-medium">
                    Call duration: 1 min 52 sec
                  </div>
                </div>
              </div>

              {/* Booking card */}
              <div className="bg-surface-2/30 rounded-xl p-3 border border-border space-y-2">
                {[
                  { label: "Patient", value: "Sarah Mitchell" },
                  { label: "Service", value: "Teeth Whitening Consult" },
                  { label: "Date & Time", value: "Tue, Jul 8 — 10:00 AM" },
                  { label: "Provider", value: "Dr. Patel" },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + idx * 0.08, duration: 0.2 }}
                    className="flex items-center justify-between"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                      {item.label}
                    </span>
                    <span className="text-xs font-semibold text-main">
                      {item.value}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-success bg-success/5 px-3 py-1.5 rounded-full border border-success/15">
                  <CheckCircle className="w-3 h-3" />
                  Booked & Confirmed via SMS
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── Main UseCases Component ───────────────────────────────────────────── */

const MOCK_UIS = [SpeedToLeadMock, ReceptionistMock];

export default function UseCases() {
  const [activeIdx, setActiveIdx] = useState(0);

  const goNext = () => setActiveIdx((prev) => (prev + 1) % USE_CASES.length);
  const goPrev = () =>
    setActiveIdx((prev) => (prev - 1 + USE_CASES.length) % USE_CASES.length);

  const ActiveMock = MOCK_UIS[activeIdx];

  return (
    <section
      className="py-18 bg-surface relative overflow-hidden"
      id="use-cases"
    >
      <div className="mx-auto max-w-7xl px-2 w-full relative z-10">
        {/* ─── Section Header ─── */}
        <div className="text-center mb-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Two AI Systems. Every Channel Covered.
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl md:text-6xl text-main mb-3 leading-16"
          >
            Never Lose Another Lead to{" "}
            <span className="text-gradient-underline">Slow Response.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-5xl md:px-2"
          >
            Whether they call, text, DM, or fill out a form — your AI employee
            answers instantly, qualifies the lead, and books the appointment
            while you stay focused on the job.
          </motion.p>
        </div>

        {/* ─── Main Card Section with Side Navigation ─── */}
        <div className="relative w-full max-w-7xl mx-auto px-4 md:px-8 flex items-center">
          {/* Left Arrow Button */}
          <button
            onClick={goPrev}
            className="absolute left-0 md:left-2 z-20 p-2.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-md transition-all cursor-pointer flex items-center justify-center size-10 md:size-12 top-1/2 -translate-y-1/2"
            aria-label="Go to Previous"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                className="relative bg-bg border border-border rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 h-full w-full"
              >
                {activeIdx === 0 && (
                  <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-accent/8 rounded-full blur-[50px] pointer-events-none" />
                )}
                {activeIdx === 1 && (
                  <div className="absolute -top-15 -left-15 w-48 h-48 bg-accent/8 rounded-full blur-[60px] pointer-events-none" />
                )}
                {/* ─── Left: Text Content ─── */}
                <div className="px-6 md:px-12 py-8 md:py-10 flex flex-col justify-between h-full md:col-span-6">
                  <div>
                    <span className="inline-block text-xs font-sans font-bold uppercase tracking-wider text-brand bg-brand/5 px-2.5 py-1 rounded-md border border-brand/20 mb-4">
                      {activeIdx === 0
                        ? "Text & Chat Channels"
                        : "Voice & Phone Calls"}
                    </span>

                    <h3 className="text-3xl md:text-5xl font-bold text-accent mb-3">
                      {USE_CASES[activeIdx].name}
                    </h3>

                    <p className="text-md text-muted leading-relaxed font-medium mb-6">
                      {USE_CASES[activeIdx].pitch}
                    </p>

                    {/* Feature bullets */}
                    <div className="space-y-3 mb-6">
                      {USE_CASES[activeIdx].bullets.map((bullet, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 text-sm text-main font-medium"
                        >
                          <div className="shrink-0 w-8 h-8 rounded-lg bg-brand/5 border border-brand/10 flex items-center justify-center text-brand">
                            {bullet.icon}
                          </div>
                          <span>{bullet.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="border-t border-border pt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href="/book-a-call"
                      className="inline-flex items-center gap-1.5 bg-brand hover:bg-accent text-white font-semibold px-6 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg text-md cursor-pointer"
                    >
                      Book a Call
                      <CalendarCheck2 className="w-4 h-4" />
                    </Link>
                    <Link
                      href={USE_CASES[activeIdx].ctaHref}
                      className="inline-flex items-center gap-1.5 border border-border bg-surface hover:bg-surface-2/50 text-main font-semibold px-6 py-2.5 rounded-full transition-all duration-200 text-md cursor-pointer"
                    >
                      {USE_CASES[activeIdx].ctaLabel}
                      <Calculator className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* ─── Right: Mock UI ─── */}
                <div className="md:col-span-6 bg-bg border-t md:border-t-0 md:border-l border-border">
                  <ActiveMock />
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Arrow Button */}
          <button
            onClick={goNext}
            className="absolute right-0 md:right-2 z-20 p-2.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-md transition-all cursor-pointer flex items-center justify-center size-10 md:size-12 top-1/2 -translate-y-1/2"
            aria-label="Go to Next"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
