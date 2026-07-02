"use client";

import React from "react";
import { motion } from "motion/react";
import { Link, Zap, CalendarCheck, ShieldCheck, Check } from "lucide-react";
import {
  ConnectAndGoLiveVisual,
  AnswerAndQualifyVisual,
  BookAndSyncVisual,
  ProveAndProtectVisual,
} from "./HowItWorksVisuals";

interface StepItem {
  num: string;
  title: string;
  desc: string;
  bullets: string[];
  icon: React.ReactNode;
  visual: React.ReactNode;
  accent: string;
  accentSoft: string;
  glow: string;
}

export default function HowItWorks() {
  const steps: StepItem[] = [
    {
      num: "01",
      title: "Connect Stacks & Go Live in Days",
      desc: "We plug directly into your existing phone numbers, lead channels (SMS, Web Chat, Lead forms, WhatsApp, Messenger, Instagram, etc.), and CRM platforms like JobNimbus or HubSpot. There is nothing to rip out or migrate. Your AI's qualification rules are custom-built around your actual business operations and service areas, not a generic template.",
      bullets: [
        "Keep your existing phone numbers & software",
        "Integrates natively with JobNimbus, HubSpot & more",
        "Custom qualification rules built for your business specifically",
      ],
      icon: <Link className="w-5 h-5" />,
      visual: <ConnectAndGoLiveVisual />,
      accent: "var(--brand)",
      accentSoft: "color-mix(in srgb, var(--brand) 5%, transparent)",
      glow: "shadow-[0_20px_60px_-20px_color-mix(in_srgb,var(--brand)_35%,transparent)]",
    },
    {
      num: "02",
      title: "Answer to Leads & Qualify Them",
      desc: "Every inbound call, text message & form submission gets answered instantly, 24/7. The AI speaks in a natural, conversational voice trained exactly on your playbook to triage emergencies, qualify job types, and capture the lead. Anything outside its scope is immediately escalated to your human team.",
      bullets: [
        "Zero missed calls while you are on the job",
        "Natural voice AI trained on your specific services",
        "Escalates complex issues to a real human instantly",
      ],
      icon: <Zap className="w-5 h-5" />,
      visual: <AnswerAndQualifyVisual />,
      accent: "var(--accent)",
      accentSoft: "color-mix(in srgb, var(--accent) 5%, transparent)",
      glow: "shadow-[0_20px_60px_-20px_color-mix(in_srgb,var(--accent)_35%,transparent)]",
    },
    {
      num: "03",
      title: "Book Jobs & Sync Instantly",
      desc: "Once a lead is qualified, the AI instantly offers open slots straight from your live calendar. No more back-and-forth scheduling or double-booking. The confirmed appointment, full chat transcript, and customer details sync directly into your CRM so your dispatch team is ready.",
      bullets: [
        "Direct integration with your live calendar",
        "Eliminates back-and-forth scheduling friction",
        "Zero manual data entry required from your team",
      ],
      icon: <CalendarCheck className="w-5 h-5" />,
      visual: <BookAndSyncVisual />,
      accent: "var(--brand)",
      accentSoft: "color-mix(in srgb, var(--brand) 5%, transparent)",
      glow: "shadow-[0_20px_60px_-20px_color-mix(in_srgb,var(--brand)_35%,transparent)]",
    },
    {
      num: "04",
      title: "Prove ROI & Protect Revenue",
      desc: "Stop guessing your ROI. You get a transparent, live dashboard showing every call answered, lead qualified, and high-value job booked. We guarantee our performance with an SLA: if we drop the ball on a response, you do not pay for it.",
      bullets: [
        "Real-time dashboard of every captured lead",
        "Track exact ROI and revenue recovered",
        "Full visibility into AI conversation logs",
      ],
      icon: <ShieldCheck className="w-5 h-5" />,
      visual: <ProveAndProtectVisual />,
      accent: "var(--accent)",
      accentSoft: "color-mix(in srgb, var(--accent) 5%, transparent)",
      glow: "shadow-[0_20px_60px_-20px_color-mix(in_srgb,var(--accent)_35%,transparent)]",
    },
  ];

  return (
    <section
      className="pt-18 pb-22 bg-bg relative overflow-hidden"
      id="how-it-works"
    >
      <div className="mx-auto max-w-7xl px-4 w-full relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              No Guesswork Before You Buy
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="italic text-4xl md:text-6xl font-serif text-main mb-3 leading-16"
          >
            From First Ring to
            <span className="text-gradient-underline"> Booked Job.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-muted max-w-3xl leading-snug font-medium mx-auto"
          >
            Here's exactly what happens after you sign up — no vague promises,
            no manual busywork left for you. Most businesses go live within
            days, using the number, calendar, and CRM they already have.
          </motion.p>
        </div>

        {/* Zig-Zag Timeline */}
        <div className="relative">
          {/* Central spine — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-2 bottom-2 w-px bg-border -translate-x-1/2" />

          <div className="flex flex-col gap-12">
            {steps.map((step, idx) => {
              const imageFirst = idx % 2 === 0;
              return (
                <div key={step.num} className="relative">
                  {/* Node on the spine — desktop only */}
                  <div
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center size-12 rounded-full bg-surface border-2"
                    style={{ borderColor: step.accent, color: step.accent }}
                  >
                    {step.icon}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-28 items-center">
                    {/* Image side */}
                    <motion.div
                      initial={{
                        opacity: 0,
                        x: imageFirst ? -30 : 30,
                      }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={`relative order-1 ${
                        imageFirst ? "md:order-1" : "md:order-2"
                      }`}
                    >
                      <div className="relative w-full aspect-3/2 overflow-hidden">
                        {step.visual}
                      </div>
                    </motion.div>

                    {/* Text side */}
                    <motion.div
                      initial={{
                        opacity: 0,
                        x: imageFirst ? 30 : -30,
                      }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{
                        duration: 0.6,
                        ease: "easeOut",
                        delay: 0.1,
                      }}
                      className={`order-2 ${
                        imageFirst ? "md:order-2" : "md:order-1"
                      }`}
                    >
                      <span className="text-xs font-sans font-bold uppercase tracking-wider text-muted">
                        Step {step.num}
                      </span>
                      <h3
                        className="text-2xl md:text-4xl text-main mt-2.5 mb-2.5"
                        style={{ color: step.accent }}
                      >
                        {step.title}
                      </h3>
                      <p className="text-sm md:text-base text-muted leading-snug font-medium mb-4">
                        {step.desc}
                      </p>
                      <ul className="space-y-2.5">
                        {step.bullets.map((bullet, bidx) => (
                          <li
                            key={bidx}
                            className="flex items-center gap-3 text-lg text-main font-medium"
                          >
                            <span
                              className="flex items-center justify-center size-5 rounded-full border shrink-0"
                              style={{
                                borderColor: step.accent,
                                color: step.accent,
                                backgroundColor: step.accentSoft,
                              }}
                            >
                              <Check className="size-3" strokeWidth={3} />
                            </span>
                            <span>{bullet}.</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
