"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from "lucide-react";

interface FoundingOfferProps {
  className?: string;
}

export default function FoundingOffer({ className }: FoundingOfferProps) {
  return (
    <section
      className={`relative z-10 w-full py-14 md:py-20 overflow-hidden ${className || "bg-bg"}`}
    >
      {/* Background glow orbs — matches hero / comparison section pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-15%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent-2/20 filter blur-[120px] animate-glow-2" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-accent-3/15 filter blur-[120px] animate-glow-3" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-2 md:px-0">
        {/* Section header — matches comparison / use-cases header pattern */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.1 }}
          className="flex items-center justify-center gap-3 mb-4 md:mb-6"
        >
          <div className="h-px w-8 bg-brand/30" />
          <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
            Founding Customer Program
          </p>
          <div className="h-px w-8 bg-brand/30" />
        </motion.div>

        {/* Headline */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="text-center text-4xl sm:text-5xl md:text-7xl font-serif text-main italic tracking-tight mb-4 md:mb-6 leading-tight mx-auto"
        >
          $0 Setup for Our{" "}
          <span className="text-gradient-underline">First 10 Customers.</span>
        </motion.h3>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.2 }}
          className="text-center text-base sm:text-lg md:text-xl text-muted font-medium leading-relaxed max-w-4xl mx-auto mb-10 md:mb-14"
        >
          We are building our first 10 deployments and want them to be great.
          You get a custom AI front desk, dedicated local phone number, call
          forwarding setup, and CRM integration at no cost. We ask for your
          honest feedback and a reference once your agent is producing real
          numbers.
        </motion.p>

        {/* 3-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto mb-10 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="p-5 sm:p-7 rounded-2xl md:rounded-3xl bg-surface border border-border shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="text-lg sm:text-xl font-sans font-bold text-main mb-2">
              $0 Custom Setup
            </h4>
            <p className="text-sm sm:text-base text-muted font-medium leading-relaxed">
              We write your qualification playbook, assign your dedicated local
              AI number, set up call forwarding from your business line, and test
              everything live before launch. Normally starts at $797.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.28 }}
            className="p-5 sm:p-7 rounded-2xl md:rounded-3xl bg-surface border border-border shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-success/15 border border-success/30 flex items-center justify-center text-success-dark mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-lg sm:text-xl font-sans font-bold text-main mb-2">
              30-Day Guarantee
            </h4>
            <p className="text-sm sm:text-base text-muted font-medium leading-relaxed">
              We agree on a target appointment count before launch. If we
              miss it in month one, your second month is free.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.36 }}
            className="p-5 sm:p-7 rounded-2xl md:rounded-3xl bg-surface border border-border shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent mb-4">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h4 className="text-lg sm:text-xl font-sans font-bold text-main mb-2">
              Direct Founder Access
            </h4>
            <p className="text-sm sm:text-base text-muted font-medium leading-relaxed">
              You work with the founders directly. We review your call
              transcripts weekly and tune the agent to match your exact
              workflow.
            </p>
          </motion.div>
        </div>

        {/* What we ask — inline callout */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.3 }}
          className="max-w-3xl mx-auto p-4 sm:p-5 rounded-2xl bg-brand/5 border border-brand/15 text-center mb-10"
        >
          <p className="text-sm md:text-base text-main font-medium leading-relaxed">
            <span className="font-bold text-brand">What we ask:</span>{" "}
            A 30-minute onboarding call so we can learn your services, honest
            feedback during the first 30 days, and permission to document
            your booking numbers once the results are in.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/book-a-call"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-6 py-3 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-md hover:shadow-lg text-base md:text-lg cursor-pointer"
          >
            Claim a Founding Spot
            <CalendarClock className="w-4.5 h-4.5" />
          </Link>
          <Link
            href="/pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent text-main hover:text-brand font-semibold px-6 py-3 rounded-xl border border-border hover:border-brand/40 transition-all duration-200 text-base md:text-lg cursor-pointer"
          >
            View Monthly Plans
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
