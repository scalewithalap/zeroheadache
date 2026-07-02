"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Link, Zap, CalendarCheck, ShieldCheck, Check } from "lucide-react";

interface StepItem {
  num: string;
  title: string;
  badge: string;
  desc: string;
  bullets: string[];
  icon: React.ReactNode;
  image: string;
  accent: string;
  accentSoft: string;
  glow: string;
}

export default function HowItWorks() {
  const steps: StepItem[] = [
    {
      num: "01",
      title: "Connect & Go Live",
      badge: "No Rip-and-Replace",
      desc: "We plug into your existing phone number, lead channels, and CRM — nothing to rip out, nothing to migrate. Your qualification rules are built around how your business actually operates, not a generic script.",
      bullets: ["Keep your number, calendar & CRM", "Live in days, not months"],
      icon: <Link className="w-5 h-5" />,
      image:
        "https://images.pexels.com/photos/13988974/pexels-photo-13988974.jpeg?auto=compress&cs=tinysrgb&w=1600",
      accent: "#0400E1",
      accentSoft: "rgba(4,0,225,0.12)",
      glow: "shadow-[0_20px_60px_-20px_rgba(4,0,225,0.35)]",
    },
    {
      num: "02",
      title: "Answer & Qualify",
      badge: "24/7 Live Response",
      desc: "Every call, text, and DM gets answered in seconds, 24/7 — in a natural voice trained on your exact playbook. Anything outside the script gets handed straight to a real person, never guessed at.",
      bullets: [
        "Under-60-second response, day or night",
        "Escalates to a human when it should",
      ],
      icon: <Zap className="w-5 h-5" />,
      image:
        "https://images.pexels.com/photos/6862836/pexels-photo-6862836.jpeg?auto=compress&cs=tinysrgb&w=1600",
      accent: "#FF5623",
      accentSoft: "rgba(255,86,35,0.12)",
      glow: "shadow-[0_20px_60px_-20px_rgba(255,86,35,0.35)]",
    },
    {
      num: "03",
      title: "Book & Sync",
      badge: "Instant CRM Sync",
      desc: "Qualified leads pick an open slot straight from your live calendar — no back-and-forth, no double-booking. The appointment, the transcript, and the contact details sync to your CRM automatically.",
      bullets: ["Real-time calendar booking", "Zero manual data entry"],
      icon: <CalendarCheck className="w-5 h-5" />,
      image:
        "https://images.pexels.com/photos/6473735/pexels-photo-6473735.jpeg?auto=compress&cs=tinysrgb&w=1600",
      accent: "#9883FF",
      accentSoft: "rgba(152,131,255,0.14)",
      glow: "shadow-[0_20px_60px_-20px_rgba(152,131,255,0.35)]",
    },
    {
      num: "04",
      title: "Prove & Protect",
      badge: "SLA-Backed",
      desc: "You get a live dashboard showing every call answered, every lead qualified, and every job booked — so you're never just taking our word for it. It's backed by our response-time SLA: if we miss it, you don't pay.",
      bullets: [
        "Full visibility into every interaction",
        "Backed by our response-time SLA",
      ],
      icon: <ShieldCheck className="w-5 h-5" />,
      image:
        "https://images.pexels.com/photos/35501997/pexels-photo-35501997.jpeg?auto=compress&cs=tinysrgb&w=1600",
      accent: "#0FAF00",
      accentSoft: "rgba(15,175,0,0.12)",
      glow: "shadow-[0_20px_60px_-20px_rgba(15,175,0,0.3)]",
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
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center size-16 rounded-full bg-surface border-2"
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
                      <div
                        className={`relative w-full aspect-video rounded-2xl overflow-hidden border border-border bg-surface-2 ${step.glow}`}
                      >
                        <Image
                          src={step.image}
                          alt={step.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

                        {/* Reassurance badge overlay */}
                        <div className="absolute bottom-4 left-4">
                          <span
                            className="text-xs font-sans font-semibold uppercase tracking-wider text-white backdrop-blur-md px-2.5 py-1 rounded-lg border"
                            style={{
                              backgroundColor: "rgba(0,0,0,0.35)",
                              borderColor: "rgba(255,255,255,0.25)",
                            }}
                          >
                            {step.badge}
                          </span>
                        </div>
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
