"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  Zap,
  Lock,
  ShieldCheck,
  CalendarClock,
  ArrowRight,
  Handshake,
  Check,
  CircleCheckBig,
} from "lucide-react";

interface FoundingOfferProps {
  className?: string;
}

export default function FoundingOffer({ className }: FoundingOfferProps) {
  const setupTiers = [
    { plan: "Launch", regular: "$1,198", founding: "$598" },
    { plan: "Scale", regular: "$1,598", founding: "$798" },
    { plan: "Growth", regular: "$1,998", founding: "$998" },
  ];

  const monthlyTiers = [
    { plan: "Launch", regular: "$497/mo", founding: "$247/mo" },
    { plan: "Scale", regular: "$797/mo", founding: "$397/mo" },
    { plan: "Growth", regular: "$997/mo", founding: "$497/mo" },
  ];

  const deliverables = [
    {
      step: "01",
      title: "Honest feedback",
      desc: "Tell us what is working and what to tune during onboarding and your first month.",
    },
    {
      step: "02",
      title: "Video testimonial",
      desc: "Record a short 60-second video once your AI front desk is booking appointments.",
    },
    {
      step: "03",
      title: "3 peer referrals",
      desc: "Introduce us to three fellow local business owners once we prove the ROI.",
    },
  ];

  return (
    <section
      id="founding-offer"
      className={`relative z-10 w-full py-12 md:py-18 overflow-hidden ${className || "bg-bg"}`}
    >
      {/* Background glow orbs — matching hero / comparison section pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="glow-orb absolute top-[-15%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent-2/20 filter blur-[120px] animate-glow-2" />
        <div className="glow-orb absolute top-[-15%] left-0 right-0 mx-auto w-[25%] h-[50%] rounded-full bg-accent-2/20 filter blur-[120px] animate-glow-2" />
        <div className="glow-orb absolute top-[-15%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent-2/20 filter blur-[120px] animate-glow-2" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Founding Customer Program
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
            Half Off Setup & Retainer for{" "}
            <span className="text-gradient-underline">First 10 Customers.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-6xl md:px-10"
          >
            We are taking on our first 10 customers at half off setup and half
            off monthly fees. Limited spots left. Your monthly rate locks in for
            12 months from the day you sign, so nothing changes on you mid-year.
          </motion.p>
        </div>

        {/* 3-Pillar Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch max-w-6xl mx-auto mb-8 sm:mb-12">
          {/* Card 1: 50% Off Setup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="rounded-3xl p-6 sm:p-7 md:p-8 flex flex-col justify-between relative transition-all duration-300 bg-surface border border-border shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-success/15 border border-success/30 flex items-center justify-center text-success-dark">
                  <Zap className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-main mb-2">
                50% Off Setup Fee
              </h3>
              <p className="text-xs sm:text-sm text-muted font-medium leading-relaxed mb-4">
                We assign you a dedicated local number, program custom call &
                text workflows, connect your lead sources, sync your CRM, and
                run live test calls before launch.
              </p>
            </div>

            <div className="pt-4 border-t border-border space-y-2 mt-auto">
              {setupTiers.map((tier) => (
                <div
                  key={tier.plan}
                  className="flex items-center justify-between text-xs sm:text-sm py-1.5 px-3 rounded-xl bg-surface-2/60 border border-border/60"
                >
                  <span className="font-semibold text-main">
                    {tier.plan} Plan
                  </span>
                  <div className="flex items-center gap-2 text-sm sm:text-base">
                    <span className="text-muted line-through">
                      {tier.regular}
                    </span>
                    <span className="font-bold text-main font-sans">
                      {tier.founding}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: 12-Month Rate Lock (Featured Core Card) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="rounded-3xl p-6 sm:p-7 md:p-8 flex flex-col justify-between relative transition-all duration-300 bg-bg/90 scale-99 md:scale-100 shadow-xl ring-2 ring-brand md:-mt-3 md:mb-3"
          >
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30">
              <span className="bg-brand text-white text-[11px] sm:text-xs font-sans font-bold tracking-wider uppercase px-4 py-1 rounded-full shadow-md flex items-center gap-1.5 whitespace-nowrap">
                <Lock className="w-3.5 h-3.5" /> Locked for 12 Months
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between gap-3 mb-5 mt-1">
                <div className="w-10 h-10 rounded-xl bg-brand/15 border border-brand/30 flex items-center justify-center text-brand">
                  <CalendarClock className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-main mb-2">
                50% Off Monthly Fees
              </h3>
              <p className="text-xs sm:text-sm text-muted font-medium leading-relaxed mb-4">
                Your monthly subscription is cut in half and locked in for a
                full 12 months from the day you sign. No mid-year bumps, no
                surprises.
              </p>
            </div>

            <div className="pt-4 border-t border-border space-y-2 mt-auto">
              {monthlyTiers.map((tier) => (
                <div
                  key={tier.plan}
                  className="flex items-center justify-between text-xs sm:text-sm py-1.5 px-3 rounded-xl bg-brand/5 border border-brand/15"
                >
                  <span className="font-semibold text-main">
                    {tier.plan} Plan
                  </span>
                  <div className="flex items-center gap-2 text-sm sm:text-base">
                    <span className="text-muted line-through">
                      {tier.regular}
                    </span>
                    <span className="font-bold text-brand font-sans">
                      {tier.founding}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: 30-Day Guarantee */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="rounded-3xl p-6 sm:p-7 md:p-8 flex flex-col justify-between relative transition-all duration-300 bg-surface border border-border shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-success/15 border border-success/30 flex items-center justify-center text-success-dark">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-main mb-2">
                30-Day Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-muted font-medium leading-relaxed mb-4">
                We agree on a booked-job target before you go live. If your AI
                front desk misses that target in your first 30 days after
                launch, your next month of service is free.
              </p>
            </div>

            <div className="pt-4 border-t border-border mt-auto">
              <div className="p-3.5 rounded-xl bg-bg border border-border flex items-start gap-2.5">
                <CircleCheckBig className="w-4 h-4 text-success-dark shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-main font-medium leading-snug">
                  Agreed booked-job target before launch. If we don't hit it in
                  your first 30 days, your next month is on us.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Partnership Exchange Tray */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="max-w-6xl mx-auto rounded-3xl bg-surface border border-border p-6 sm:p-8 shadow-md mb-8 sm:mb-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="lg:max-w-sm text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand/10 text-brand text-xs font-semibold uppercase tracking-wider mb-2">
                <Handshake className="w-3.5 h-3.5 text-brand" />
                The Partnership
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-main mb-2">
                What We Ask in Return
              </h3>
              <p className="text-xs sm:text-sm text-muted font-medium leading-relaxed">
                We cut our rates in half because our first 10 clients form our
                core case studies. In exchange, we ask for three simple
                commitments:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 flex-1 text-left">
              {deliverables.map((item) => (
                <div
                  key={item.step}
                  className="p-4 rounded-2xl bg-bg/80 border border-border/80 flex flex-col gap-1.5 transition-all duration-300 hover:border-brand/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand font-sans">
                      {item.step}
                    </span>
                    <Check className="w-3.5 h-3.5 text-success-dark" />
                  </div>
                  <p className="text-sm font-bold text-main font-sans">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.4 }}
          className="flex flex-col items-center justify-center gap-4"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Link
              href="/book-a-call"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-6 py-3 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group text-base sm:text-lg text-center cursor-pointer"
            >
              <span>Claim a Founding Spot</span>
              <CalendarClock className="w-4.5 h-4.5 group-hover:scale-110 transition-transform" />
            </Link>
            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface hover:bg-bg text-main hover:text-brand font-semibold px-6 py-3 rounded-xl border-2 border-border hover:border-brand/40 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 text-base sm:text-lg text-center cursor-pointer"
            >
              <span>View Pricing Plans</span>
              <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-muted font-medium pt-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Strictly limited to 10 spots
            </span>
            <span className="hidden sm:inline text-muted/30">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-brand" />
              12-month rate protection
            </span>
            <span className="hidden sm:inline text-muted/30">•</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-success-dark" />
              30-day performance guarantee
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
