"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  BotMessageSquare,
  Globe,
  CheckCircle,
  PhoneIncoming,
  Headphones,
  Form,
  CalendarClock,
  Send,
  RotateCcw,
  MessageSquare,
  UserRound,
} from "lucide-react";

/* ─── Speed-to-Lead Mock UI ─────────────────────────────────────────────── */

export function SpeedToLeadMock() {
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
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-brand/5 rounded-full blur-[50px] pointer-events-none" />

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
      <div className="relative w-full max-w-md z-10 items-start">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="stl-arrive"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="space-y-2.5 min-h-fit"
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
                  time: "26s ago",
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
                  time: "19s ago",
                  color: "bg-[#0084FF]",
                },
                {
                  icon: <Form className="w-3.5 h-3.5" />,
                  channel: "Lead Form",
                  message: '"Contact request: Commercial AC installation"',
                  time: "34s ago",
                  color: "bg-success-dark",
                },
              ].map((notif, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.25 }}
                  className="flex items-center gap-3 bg-surface rounded-xl p-3 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-border"
                >
                  <div
                    className={`shrink-0 w-8 h-8 rounded-lg ${notif.color} flex items-center justify-center text-white`}
                  >
                    {notif.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-brand">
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
              <div className="text-center mt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand/5 px-3 py-1.5 rounded-full border border-brand/15">
                  <span className="relative flex size-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75" />
                    <span className="relative inline-flex rounded-full size-1.5 bg-brand" />
                  </span>
                  Incoming Leads from 5 Sources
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
              className="bg-surface rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-border min-h-[385px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white">
                    <BotMessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-brand">
                      Qualifying a Lead (SMS)
                    </div>
                    <div className="text-xs text-muted font-medium">
                      Emergency Plumber Request
                    </div>
                  </div>
                  <div className="ml-auto">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-accent bg-accent/5 px-2 py-0.5 rounded-md border border-accent/20">
                      <UserRound className="w-3 h-3" />
                      New Lead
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
                    <div className="bg-bg rounded-xl rounded-bl-sm px-3 py-2 max-w-[80%]">
                      <p className="text-xs text-main font-medium">
                        Emergency leak — water is coming through the ceiling
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-brand/5 border border-brand/10 rounded-xl rounded-br-sm px-3 py-2 max-w-[80%]">
                      <p className="text-xs text-main font-medium">
                        I can get a technician to you today. What's your zip
                        code?
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-bg rounded-xl rounded-bl-sm px-3 py-2 max-w-[80%]">
                      <p className="text-xs text-main font-medium">90210</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-brand/5 border border-brand/10 rounded-xl rounded-br-sm px-3 py-2 max-w-[80%]">
                      <p className="text-xs text-main font-medium">
                        Perfect. We have an opening at 2:30 PM today. Should I
                        book that for you?
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Qualification progress */}
              <div className="bg-bg rounded-xl p-2.5 border border-border">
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
              className="bg-surface rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-success-dark/20 min-h-[385px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3.5">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 12,
                      delay: 0.2,
                    }}
                    className="w-9 h-9 rounded-full bg-success-dark/10 flex items-center justify-center text-success-dark border border-success-dark/20"
                  >
                    <CheckCircle className="w-4 h-4" />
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
                <div className="space-y-1.5">
                  {[
                    { label: "Customer", value: "John Doe" },
                    { label: "Location", value: "Beverly Hills (90210)" },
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
                      className="flex items-center justify-between py-1.25 px-2.5 rounded-lg bg-surface-2/25"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                        {item.label}
                      </span>
                      <span className="text-xs font-semibold text-main">
                        {item.value}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* System automation logs */}
                <div className="mt-4 pt-3.5 border-t border-border/60">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-muted/50 mb-2 block">
                    System automation logs
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-muted font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-success-dark animate-pulse" />
                      <span>HubSpot CRM contact profile created</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-success-dark animate-pulse" />
                      <span>Dispatch confirmation sent to Tech #4</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-success-dark bg-success-dark/5 px-3 py-1.5 rounded-full border border-success-dark/15">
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

export function ReceptionistMock() {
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
      <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-accent/8 rounded-full blur-[50px] pointer-events-none" />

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
              className="bg-surface rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-border text-center min-h-[385px] flex flex-col items-center"
            >
              {/* Ringing animation */}
              <div className="relative w-16 h-16 mx-auto mb-4 mt-2">
                <span className="absolute inset-0 rounded-full bg-accent/15 animate-ping" />
                <span className="absolute inset-1 rounded-full bg-accent/10 animate-pulse" />
                <div className="relative w-full h-full rounded-full bg-accent flex items-center justify-center text-white shadow-lg">
                  <PhoneIncoming className="w-7 h-7" />
                </div>
              </div>

              <div className="text-xs font-bold uppercase tracking-wider text-accent mb-1">
                Incoming Call
              </div>
              <div className="text-lg font-bold text-main mb-0.5">
                Sarah Mitchell
              </div>
              <div className="text-sm text-muted font-medium mb-4">
                (480) 555-0173
              </div>

              <div className="bg-surface-2/30 rounded-xl p-3 border border-border space-y-3 w-full text-left mt-auto mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase text-muted">
                    Status
                  </span>
                  <span className="text-xs font-bold text-main">
                    New Caller
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase text-muted">
                    Routing
                  </span>
                  <span className="text-xs font-bold text-main">
                    AI Voice Agent
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 w-full">
                <div className="px-5 py-2 rounded-full bg-success-dark text-white text-sm font-bold shadow-md flex items-center justify-center gap-1.5 w-full">
                  <PhoneIncoming className="w-3.5 h-3.5" />
                  AI Receptionist Answering...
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
              className="bg-surface rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-border min-h-[385px] flex flex-col"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white shadow-md">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-main">
                    AI Receptionist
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
              <div className="flex items-center justify-center gap-[3px] h-10 mb-8 mt-2">
                {Array.from({ length: 28 }).map((_, i) => (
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

              <div className="bg-surface-2/30 rounded-xl p-3 border border-border w-full text-left space-y-2 mb-4 mt-auto">
                <div className="text-[10px] text-muted font-bold uppercase tracking-wider">
                  Live Transcript Snapshot
                </div>
                <div className="text-xs text-main font-medium leading-relaxed italic">
                  "I'd like to schedule a teeth whitening consultation for
                  sometime next week if possible."
                </div>
              </div>

              {/* Checking availability */}
              <div className="bg-surface-2/50 rounded-xl p-3 border border-border w-full">
                <div className="flex items-center gap-1 mb-2">
                  <CalendarClock className="w-3.5 h-3.5 text-accent" />
                  <span className="text-sm font-semibold text-muted">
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
              className="bg-surface rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-success-dark/20 min-h-[385px] flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6 justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 12,
                    delay: 0.2,
                  }}
                  className="w-10 h-10 rounded-full bg-success-dark/10 flex items-center justify-center text-success-dark border border-success-dark/20"
                >
                  <CheckCircle className="w-5 h-5" />
                </motion.div>
                <div className="text-left">
                  <div className="text-sm font-bold text-main">
                    Appointment Confirmed
                  </div>
                  <div className="text-xs text-muted font-medium">
                    Call duration: 1 min 52 sec
                  </div>
                </div>
              </div>

              {/* Booking card */}
              <div className="bg-surface-2/30 rounded-xl p-3 border border-border space-y-2 mt-auto mb-4">
                {[
                  { label: "Patient", value: "Sarah Mitchell" },
                  { label: "Service", value: "Teeth Whitening Consult" },
                  { label: "Date & Time", value: "Tue, Jul 8 — 10:00 AM" },
                  { label: "Provider", value: "Dr. Patel" },
                  { label: "Location", value: "Downtown Clinic" },
                  { label: "Calendar", value: "Synced Automatically" },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + idx * 0.08, duration: 0.2 }}
                    className="flex items-center justify-between py-0.5"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-muted">
                      {item.label}
                    </span>
                    <span className="text-xs font-semibold text-main">
                      {item.value}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-success-dark bg-success-dark/5 px-3 py-1.5 rounded-full border border-success-dark/15">
                  <CheckCircle className="w-3 h-3" />
                  Booked & Confirmed
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── AI Outbound Mock UI ───────────────────────────────────────────── */

export function OutboundMock() {
  const [step, setStep] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => ((prev + 1) % 3) as 0 | 1 | 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col justify-center items-center p-4 md:p-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-brand/5 rounded-full blur-[60px] pointer-events-none" />

      {/* Step indicators */}
      <div className="flex items-center gap-2 mb-4 z-10">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              step === i ? "w-8 bg-success-dark" : "w-3 bg-border"
            }`}
          />
        ))}
      </div>

      {/* Animated cards */}
      <div className="relative w-full max-w-md z-10">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="out-trigger"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="bg-surface rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-border text-center min-h-[385px] flex flex-col"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/5 rounded-full flex items-center justify-center text-accent border border-accent/20">
                <CalendarClock className="w-7 h-7" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-accent mb-1">
                Trigger Event
              </div>
              <div className="text-lg font-bold text-main mb-1">
                Missed Appointment
              </div>
              <div className="text-sm text-muted font-medium mb-6">
                Customer: Michael Ross • 15 mins ago
              </div>

              <div className="bg-surface-2/30 rounded-xl p-3 border border-border mb-6 space-y-3 text-left w-full mt-auto">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase text-muted">
                    Service Value
                  </span>
                  <span className="text-xs font-bold text-main">$245.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase text-muted">
                    Service Type
                  </span>
                  <span className="text-xs font-bold text-main">
                    HVAC Maintenance
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase text-muted">
                    Assigned Tech
                  </span>
                  <span className="text-xs font-bold text-main">
                    Sarah Jenkins
                  </span>
                </div>
              </div>

              <div className="mt-auto">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-accent bg-accent/5 px-3 py-1.5 rounded-full border border-accent/20">
                  Initiating Recovery Sequence
                </div>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="out-reach"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="bg-surface rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-border min-h-[385px] flex flex-col"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-success-dark flex items-center justify-center text-white">
                  <Send className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-success-dark">
                    AI Agent
                  </div>
                  <div className="text-xs text-muted font-medium">
                    SMS Recovery Sequence
                  </div>
                </div>
              </div>

              <div className="space-y-3 mt-auto mb-2">
                <div className="flex justify-end">
                  <div className="bg-success-dark/5 border border-success-dark/10 rounded-xl rounded-br-sm px-3 py-2 max-w-[85%]">
                    <p className="text-xs text-main font-medium leading-relaxed">
                      Hi Michael, it looks like we missed you for your 2:00 PM
                      appointment.
                    </p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-success-dark/5 border border-success-dark/10 rounded-xl rounded-br-sm px-3 py-2 max-w-[85%]">
                    <p className="text-xs text-main font-medium leading-relaxed">
                      Would you like to reschedule for tomorrow at 10:00 AM or
                      1:30 PM?
                    </p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-bg rounded-xl rounded-bl-sm px-3 py-2 max-w-[85%]">
                    <p className="text-xs text-main font-medium leading-relaxed">
                      Sorry about that! 10:00 AM tomorrow works for me.
                    </p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-success-dark/5 border border-success-dark/10 rounded-xl rounded-br-sm px-3 py-2 max-w-[85%]">
                    <p className="text-xs text-main font-medium leading-relaxed">
                      Perfect, you're all set for 10:00 AM tomorrow. We've
                      updated your calendar.
                    </p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-bg rounded-xl rounded-bl-sm px-3 py-2 max-w-[85%]">
                    <p className="text-xs text-main font-medium leading-relaxed">
                      Thanks, appreciate it!
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="out-success-dark"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="bg-surface rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-success-dark/20 min-h-[385px] flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6 justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 12,
                  }}
                  className="w-10 h-10 rounded-full bg-success-dark/10 flex items-center justify-center text-success-dark border border-success-dark/20"
                >
                  <RotateCcw className="w-5 h-5" />
                </motion.div>
                <div>
                  <div className="text-sm font-bold text-main">
                    Appointment Recovered
                  </div>
                  <div className="text-xs text-muted font-medium">
                    Rebooked in 3 minutes
                  </div>
                </div>
              </div>

              <div className="bg-surface-2/30 rounded-xl p-3 border border-border space-y-2.5 mt-auto mb-4">
                {[
                  { label: "Customer", value: "Michael Ross" },
                  { label: "Service", value: "HVAC Maintenance" },
                  { label: "New Date", value: "Tomorrow, 10:00 AM" },
                  { label: "Assigned Tech", value: "Sarah Jenkins" },
                  { label: "Value", value: "$245.00" },
                  { label: "Channel", value: "SMS" },
                  { label: "CRM Status", value: "Updated automatically" },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + idx * 0.08, duration: 0.2 }}
                    className="flex items-center justify-between py-1"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-muted">
                      {item.label}
                    </span>
                    <span className="text-xs font-semibold text-main">
                      {item.value}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-success-dark bg-success-dark/5 px-3 py-1.5 rounded-full border border-success-dark/15">
                  <CheckCircle className="w-3 h-3" />
                  Revenue Recovered
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
