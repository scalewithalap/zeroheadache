"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "motion/react";
import { Link, CalendarCheck, Zap } from "lucide-react";

export default function HowItWorks() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "01",
      title: "Connect & Configure",
      desc: "We integrate with your lead sources and CRM in days. We design your custom qualification rules, train the AI, and provision dedicated concurrent call lines for your volume.",
      icon: <Link className="w-5 h-5" />,
      bullets: [
        "Direct CRM or Google Sheets sync",
        "Custom qualification rules & training",
      ],
      image:
        "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=1200&q=80",
      themeColor: "brand",
      bgGradient: "from-[#0400E1]/20 via-[#0400E1]/5 to-transparent",
      borderColor: "border-[#0400E1]/50",
      iconColor: "text-[#0400E1]",
      glowColor: "shadow-[0_0_40px_-10px_rgba(4,0,225,0.4)]",
      badgeText: "Setup Phase",
    },
    {
      num: "02",
      title: "Capture & Qualify",
      desc: "SWA responds to inbound leads instantly on available call lines, 24/7. The AI strictly follows your playbook and smoothly handles queued calls when concurrency is maxed.",
      icon: <Zap className="w-5 h-5" />,
      bullets: [
        "Under-60s SLA on available lines",
        "Strict compliance with your playbook",
      ],
      image:
        "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
      themeColor: "accent",
      bgGradient: "from-[#FF5623]/20 via-[#FF5623]/5 to-transparent",
      borderColor: "border-[#FF5623]/50",
      iconColor: "text-[#FF5623]",
      glowColor: "shadow-[0_0_40px_-10px_rgba(255,86,35,0.4)]",
      badgeText: "Active State",
    },
    {
      num: "03",
      title: "Book & Sync",
      desc: "Fully qualified leads choose available slots directly from your calendar. Appointments and complete transcripts sync instantly back to your CRM with zero double-entry.",
      icon: <CalendarCheck className="w-5 h-5" />,
      bullets: [
        "Real-time calendar booking",
        "Zero manual data entry required",
      ],
      image:
        "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=1200&q=80",
      themeColor: "accent-2",
      bgGradient: "from-[#9883FF]/20 via-[#9883FF]/5 to-transparent",
      borderColor: "border-[#9883FF]/50",
      iconColor: "text-[#9883FF]",
      glowColor: "shadow-[0_0_40px_-10px_rgba(152,131,255,0.4)]",
      badgeText: "Success State",
    },
  ];

  return (
    <section
      className="py-24 bg-surface border-y border-border relative overflow-hidden"
      id="how-it-works"
    >
      <div className="mx-auto max-w-7xl px-4 w-full relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-5xl mx-auto mb-8">
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 20 }}
            animate={
              isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Our Three-Step System
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={
              isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.15 }}
            className="italic text-4xl md:text-6xl font-serif text-main mb-2 leading-tight"
          >
            How it Works?
            <span className="text-gradient"> From Setup to Booked Jobs.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={
              isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-muted max-w-5xl leading-snug font-medium mx-auto md:px-2"
          >
            We handle the entire implementation process from end-to-end. Our
            team connects your existing channels, integrates your CRM &
            calendar, and trains the AI on your specific business rules so you
            can go live without changing your current workflow.
          </motion.p>
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Left Side: Accordion Steps */}
          <div className="flex flex-col gap-4">
            {steps.map((step, idx) => {
              const isOpen = activeStep === idx;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`relative rounded-3xl transition-all duration-500 cursor-pointer overflow-hidden border backdrop-blur-sm group ${
                    isOpen
                      ? `bg-surface border-transparent scale-[1.02] ${step.glowColor}`
                      : "bg-surface-2/40 border-border hover:bg-surface-2/80 hover:border-border/80"
                  }`}
                >
                  {/* Fancy Animated Background Gradient */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className={`absolute inset-0 bg-linear-to-br ${step.bgGradient} opacity-80 pointer-events-none`}
                      />
                    )}
                  </AnimatePresence>

                  {/* Active Border Glow */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        layoutId="activeBorder"
                        className={`absolute inset-0 border-2 rounded-3xl pointer-events-none ${step.borderColor}`}
                        transition={{
                          type: "spring",
                          bounce: 0.2,
                          duration: 0.6,
                        }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Watermark Number */}
                  <div
                    className={`absolute -right-4 -bottom-6 text-9xl font-serif font-black italic opacity-[0.03] pointer-events-none transition-colors duration-500 ${isOpen ? step.iconColor : "text-main"}`}
                  >
                    {step.num}
                  </div>

                  <div className="p-6 md:p-8 relative z-10">
                    {/* Header Row */}
                    <div className="flex flex-wrap items-center gap-4 mb-2">
                      <div
                        className={`flex items-center justify-center size-12 rounded-2xl border transition-all duration-500 ${
                          isOpen
                            ? `bg-bg shadow-sm ${step.borderColor} ${step.iconColor} scale-110`
                            : "bg-surface-2 border-border text-muted"
                        }`}
                      >
                        {step.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className={`text-[10px] uppercase font-sans tracking-widest font-bold transition-colors duration-500 ${
                              isOpen ? step.iconColor : "text-muted/60"
                            }`}
                          >
                            Step {step.num}
                          </span>
                          {isOpen && (
                            <motion.span
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              className={`text-[10px] uppercase font-sans tracking-widest font-bold px-2 py-0.5 rounded-full border bg-bg/50 ${step.borderColor} ${step.iconColor}`}
                            >
                              {step.badgeText}
                            </motion.span>
                          )}
                        </div>
                        <h3
                          className={`text-2xl font-serif font-semibold transition-colors duration-500 ${
                            isOpen ? "text-main" : "text-muted"
                          }`}
                        >
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {/* Expandable Content */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 md:pl-16 space-y-5">
                            <p className="text-sm md:text-base text-main/80 leading-relaxed font-medium">
                              {step.desc}
                            </p>
                            <ul className="space-y-3 pt-2">
                              {step.bullets.map((bullet, bidx) => (
                                <motion.li
                                  key={bidx}
                                  initial={{ opacity: 0, y: 5 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.2 + bidx * 0.1 }}
                                  className="flex items-start gap-3 text-sm text-main/80 font-medium"
                                >
                                  <span
                                    className={`flex items-center justify-center size-5 rounded-full border bg-bg/50 ${step.borderColor} ${step.iconColor} text-[10px] font-bold shrink-0 mt-0.5`}
                                  >
                                    ✓
                                  </span>
                                  <span>{bullet}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: Embedded Covered Stock Images */}
          <div className="relative w-full h-[400px] lg:h-auto rounded-4xl overflow-hidden border border-border bg-surface shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  fill
                  className="object-cover"
                  sizes="(max-w-1024px) 100vw, 50vw"
                  priority
                />
                {/* Dual Gradient Overlay to ensure contrast and add mood */}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
                <div
                  className={`absolute inset-0 bg-linear-to-tr ${steps[activeStep].bgGradient} mix-blend-color opacity-50`}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
