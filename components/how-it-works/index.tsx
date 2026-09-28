"use client";

import React from "react";
import { motion } from "motion/react";
import { Link, Zap, ShieldCheck, CircleCheckBig } from "lucide-react";
import {
  ConnectAndGoLiveVisual,
  AnswerAndQualifyVisual,
  ProveAndProtectVisual,
} from "./steps-visuals";
import CurvedLoop from "../shared/curved-text-marquee";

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

export default function HowItWorks({
  className,
  showMarquee = true,
}: {
  className?: string;
  showMarquee?: boolean;
}) {
  const steps: StepItem[] = [
    {
      num: "01",
      title: "We Build It, You Go Live",
      desc: "We assign a dedicated local number, connect your lead sources (calls, SMS, web forms, Facebook, WhatsApp), and sync your CRM. Your AI front desk is trained on your services, pricing, service areas, and call handling rules.",
      bullets: [
        "Works with JobNimbus, ServiceTitan, HubSpot, and 35+ CRMs",
        "Custom qualification rules based on your actual operations",
        "Get a new dedicated local number and go live within 7 days",
      ],
      icon: <Link className="w-5 h-5" />,
      visual: <ConnectAndGoLiveVisual />,
      accent: "var(--brand)",
      accentSoft: "color-mix(in srgb, var(--brand) 5%, transparent)",
      glow: "shadow-[0_20px_60px_-20px_color-mix(in_srgb,var(--brand)_35%,transparent)]",
    },
    {
      num: "02",
      title: "Every Lead Answered, Qualified & Booked",
      desc: "Calls are picked up in under 10 seconds, 24/7. Texts, form fills, and WhatsApp messages get an instant response. Qualified leads are booked straight into your live calendar and synced to your CRM with all the required information.",
      bullets: [
        "Natural voice AI trained on your specific services",
        "Handles scheduling directly from your live calendar",
        "Escalates anything outside its scope to your team",
      ],
      icon: <Zap className="w-5 h-5" />,
      visual: <AnswerAndQualifyVisual />,
      accent: "var(--accent)",
      accentSoft: "color-mix(in srgb, var(--accent) 5%, transparent)",
      glow: "shadow-[0_20px_60px_-20px_color-mix(in_srgb,var(--accent)_35%,transparent)]",
    },
    {
      num: "03",
      title: "Follow-ups, Reviews & Weekly Reports",
      desc: "Our AI front desk follows up with leads who went quiet, recovers customers who no-showed, sends appointment reminders, runs nurture sequences for qualified-but-unbooked leads, and requests reviews after a job is completed. Every outbound touch is consent-based and respects quiet hours. You get a weekly report with all results.",
      bullets: [
        "Follows up with quiet leads, no-shows, and sends reminders",
        "Nurtures unbooked leads and requests post-job Google reviews",
        "Get weekly reports with calls, bookings & performance metrics",
      ],
      icon: <ShieldCheck className="w-5 h-5" />,
      visual: <ProveAndProtectVisual />,
      accent: "var(--brand)",
      accentSoft: "color-mix(in srgb, var(--brand) 5%, transparent)",
      glow: "shadow-[0_20px_60px_-20px_color-mix(in_srgb,var(--brand)_35%,transparent)]",
    },
  ];

  return (
    <section
      className={`relative z-10 w-full overflow-hidden px-2 md:px-0 ${
        showMarquee ? "pb-12 md:pb-18" : "py-12 md:py-18"
      } ${className || "bg-bg"}`}
      id="how-it-works"
    >
      {showMarquee && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.35, delay: 0.15 }}
        >
          <CurvedLoop
            marqueeText="STOP LOSING REVENUE TO COMPETITORS ✦ NEVER MISS ANOTHER LEAD ✦ BOOK APPOINTMENTS 24/7 WITH AI ✦ TURN MISSED CALLS INTO REVENUE ✦ "
            speed={1}
            curveAmount={500}
            interactive={true}
            className="text-brand font-sans tracking-tight"
          />
        </motion.div>
      )}

      <div
        className={`mx-auto max-w-7xl w-full relative ${
          showMarquee ? "-mt-4 md:-mt-38" : ""
        }`}
      >
        {/* Section Header */}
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
              NO SETUP ON YOUR END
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
            From First Ring to Booked Job,{" "}
            <span className="text-gradient-underline">Done for You.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-5xl"
          >
            We do the whole build for you. Your AI front desk gets a dedicated
            local number, connection with your lead sources, and seamless
            calendar & CRM sync. After launch, we handle outbound follow-ups,
            review collection, and weekly reporting.
          </motion.p>
        </div>

        {/* Zig-Zag Timeline */}
        <div className="relative">
          {/* Central spine — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-2 bottom-2 w-px bg-muted/15 -translate-x-1/2" />

          <div className="flex flex-col gap-7.5 md:gap-10">
            {steps.map((step, idx) => {
              const imageFirst = idx % 2 === 0;
              const isLast = idx === steps.length - 1;
              return (
                <div key={step.num} className="relative">
                  {/* Node on the spine — desktop only */}
                  <div
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center size-12 rounded-full bg-surface border-2"
                    style={{ borderColor: step.accent, color: step.accent }}
                  >
                    {step.icon}
                  </div>

                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-28 items-center ${
                      isLast
                        ? ""
                        : "pb-7.5 md:pb-0 border-b border-border md:border-0"
                    }`}
                  >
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
                      <div className="relative w-full h-auto md:aspect-3/2 overflow-hidden">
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
                      <span className="text-[11px] md:text-xs font-sans font-bold uppercase tracking-wider text-muted">
                        Step {step.num}
                      </span>
                      <h3
                        className="text-2xl md:text-4xl text-main mt-1 md:my-2.5"
                        style={{ color: step.accent }}
                      >
                        {step.title}
                      </h3>
                      <p className="text-sm md:text-base text-muted leading-tight md:leading-snug font-medium mb-4">
                        {step.desc}
                      </p>
                      <ul className="space-y-2.5 pl-1">
                        {step.bullets.map((bullet, bidx) => (
                          <li
                            key={bidx}
                            className="flex items-center gap-2.5 text-sm md:text-lg text-main leading-tight md:leading-snug font-medium"
                          >
                            <CircleCheckBig
                              className="size-4 md:size-4.5 shrink-0"
                              style={{ color: step.accent }}
                              strokeWidth={2}
                            />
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
