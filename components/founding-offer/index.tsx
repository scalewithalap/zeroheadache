"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Handshake,
  CircleCheckBig,
  ShieldCheck,
  LockKeyhole,
  CalendarClock,
  CircleCheckBigIcon,
} from "lucide-react";

interface FoundingOfferProps {
  className?: string;
}

export default function FoundingOffer({ className }: FoundingOfferProps) {
  const benefits = [
    {
      label: "Half-price Setup Fees.",
      detail:
        "We build & manage everything: new local number, workflows, lead sources & CRM, and test everything before going live.",
    },
    {
      label: "50% Off Monthly Rates.",
      detail:
        "Your founding rate locks in for a full year from sign-up. No mid-contract price bumps.",
    },
    {
      label: "Risk-free Guarantee.",
      detail:
        "Month-to-month payments, cancel anytime, no contracts. You get weekly reports so the results speak for themselves.",
    },
  ];

  const asks = [
    {
      title: "Honest feedback.",
      desc: "Tell us what's working and what isn't during your first month. Feedback, bug reports, complaints — all fair game.",
    },
    {
      title: "Quick video testimonial.",
      desc: "Record a 60-second video once your AI front desk starts booking real jobs. We handle the rest of production.",
    },
    {
      title: "3 referrals.",
      desc: "Connect us with 3 business owners you know, only after we've already proven the results.",
    },
  ];

  return (
    <section
      id="founding-offer"
      className={`relative z-10 w-full py-12 md:py-18 overflow-hidden ${className || "bg-surface"}`}
    >
      {/* Background glow orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="glow-orb absolute top-[-15%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent-2/20 filter blur-[120px] animate-glow-2" />
        <div className="glow-orb absolute top-[-15%] left-0 right-0 mx-auto w-[25%] h-[50%] rounded-full bg-accent-2/20 filter blur-[120px] animate-glow-2" />
        <div className="glow-orb absolute top-[-15%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent-2/20 filter blur-[120px] animate-glow-2" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-4 md:mb-8">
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
            Half Price for Our{" "}
            <span className="text-gradient-underline">First 10.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-2xl"
          >
            We need 10 businesses to help us build case studies. You get half
            off setup fees and half off your monthly rate, locked in for a full
            year.
          </motion.p>
        </div>

        {/* Two-column layout matching reference style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 max-w-7xl mx-auto">
          {/* Left: What you get? */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="p-5 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl border border-border bg-bg shadow-sm flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand/5 border border-brand/20 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-brand" />
                </div>
                <h3 className="text-2xl md:text-3xl italic font-serif font-bold text-brand">
                  What do you get as a Founding Customer?
                </h3>
              </div>

              {/* Items List */}
              <ul className="space-y-4 md:space-y-5">
                {benefits.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-3 sm:gap-3.5"
                  >
                    <CircleCheckBig
                      className="w-4.25 h-4.25 sm:w-4.5 sm:h-4.5 text-brand shrink-0 mt-1"
                      strokeWidth={2}
                    />
                    <div>
                      <p className="text-base md:text-xl font-bold font-serif text-brand tracking-wide leading-tight md:leading-snug">
                        {item.label}
                      </p>
                      <p className="text-sm md:text-base text-muted font-medium leading-tight mt-1.5">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Left Button */}
            <div className="mt-6 pt-2">
              <Link
                href="/book-a-call"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-6 py-3.5 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] group text-base md:text-lg cursor-pointer"
              >
                <span>Claim a Founding Spot</span>
                <CalendarClock className="w-4.5 h-4.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right: What we ask in return? */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="p-5 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl border border-border bg-bg shadow-sm flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-accent/5 border border-accent/20 flex items-center justify-center shrink-0">
                  <Handshake className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-accent" />
                </div>
                <h3 className="text-2xl md:text-3xl italic font-serif font-bold text-accent">
                  What we humbly ask in return?
                </h3>
              </div>

              {/* Items List */}
              <ul className="space-y-4 md:space-y-5">
                {asks.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 sm:gap-3.5"
                  >
                    <CircleCheckBig
                      className="w-4.25 h-4.25 sm:w-4.5 sm:h-4.5 text-accent shrink-0 mt-1"
                      strokeWidth={2}
                    />
                    <div>
                      <p className="text-base md:text-xl font-bold font-serif text-accent tracking-wide leading-tight md:leading-snug">
                        {item.title}
                      </p>
                      <p className="text-sm md:text-base text-muted font-medium leading-tight mt-1.5">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Button */}
            <div className="mt-6 pt-2">
              <Link
                href="/pricing"
                className="w-full inline-flex items-center justify-center gap-2 bg-accent text-white hover:text-accent font-semibold px-6 py-3.5 rounded-xl hover:bg-transparent border-2 border-accent transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] group text-base md:text-lg cursor-pointer"
              >
                <span>Explore Pricing Plans</span>
                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform duration-300" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-6 md:mt-8"
        >
          <span className="inline-flex items-center gap-2 text-sm md:text-base text-muted font-medium">
            <ShieldCheck className="w-4.5 h-4.5 text-success-dark shrink-0" />
            Limited to 10 spots only.
          </span>
          <span className="hidden sm:inline text-muted/80">•</span>
          <span className="inline-flex items-center gap-2 text-sm md:text-base text-muted font-medium">
            <LockKeyhole className="w-4.5 h-4.5 text-success-dark shrink-0" />
            Rate locked for 12 months.
          </span>
          <span className="hidden sm:inline text-muted/80">•</span>
          <span className="inline-flex items-center gap-2 text-sm md:text-base text-muted font-medium">
            <CircleCheckBigIcon className="w-4.5 h-4.5 text-success-dark shrink-0" />
            Month-to-month billing.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
