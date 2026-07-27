"use client";

import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle,
  LayersPlus,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";

interface Plan {
  name: string;
  price: string;
  setup: string;
  bookings: string;
  convos: string;
  locations: string;
  sources: string;
  crms: string;
  calls: string;
  popular: boolean;
}

export default function Pricing() {
  const plans: Plan[] = [
    {
      name: "Launch",
      price: "$997",
      setup: "$1,997",
      bookings: "100",
      convos: "300",
      locations: "3",
      sources: "3",
      crms: "1",
      calls: "10",
      popular: false,
    },
    {
      name: "Scale",
      price: "$1,997",
      setup: "$3,997",
      bookings: "225",
      convos: "675",
      locations: "6",
      sources: "6",
      crms: "2",
      calls: "20",
      popular: true,
    },
    {
      name: "Growth",
      price: "$2,997",
      setup: "$5,997",
      bookings: "350",
      convos: "1,050",
      locations: "10",
      sources: "12",
      crms: "3",
      calls: "30",
      popular: false,
    },
  ];

  return (
    <section
      className="pt-8 md:pt-18 overflow-x-clip relative w-full"
      id="pricing"
    >
      <div className="mx-auto max-w-7xl w-full z-10">
        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch mb-8 sm:mb-12">
          {plans.map((plan, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.25,
                ease: "easeOut",
              }}
              key={plan.name}
              className={`rounded-3xl p-5 sm:p-7 md:p-8 flex flex-col justify-between relative transition-all duration-300 ${
                plan.popular
                  ? "bg-bg/70 scale-99 md:scale-100 shadow-xl ring-1 ring-success-dark lg:-mt-4 lg:mb-4"
                  : "bg-surface border border-border shadow-lg"
              }`}
            >
              {/* Popular flag */}
              {plan.popular && (
                <div className="group absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 cursor-pointer">
                  <span className="mt-px bg-success-dark text-white text-[11px] sm:text-xs font-sans font-bold tracking-wider uppercase px-3.5 sm:px-4 py-1 rounded-full shadow-sm flex items-center gap-1 transition-all">
                    ★ Most popular
                  </span>

                  {/* Fancy Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-[90vw] max-w-md md:w-xl p-3.5 sm:p-4 rounded-2xl bg-muted backdrop-blur-md border border-muted/60 text-white shadow-2xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 ease-out z-50 text-left">
                    <p className="text-xs sm:text-sm md:text-base text-white font-normal leading-snug tracking-normal normal-case">
                      Scale is chosen by 3 to 6 location operators who want
                      headroom for growth without jumping to Growth-tier
                      pricing. The 225 booked appointments cover most busy
                      single-trade businesses.
                    </p>
                    {/* Tooltip Arrow */}
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-muted border-r border-b border-muted/60 rotate-45" />
                  </div>
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="text-left mb-4 sm:mb-6">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-1 sm:mb-2 text-main">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mt-2 sm:mt-3">
                    <span className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-main">
                      US{plan.price}
                    </span>
                    <span className="text-xs sm:text-sm text-muted">
                      / month
                    </span>
                  </div>
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border text-left">
                    <div className="flex justify-between mb-1 sm:mb-1.5">
                      <p className="inline-flex items-center gap-1.25 text-base sm:text-lg font-semibold text-main">
                        <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand shrink-0" />
                        One-time setup for US{plan.setup}.
                      </p>
                    </div>
                    <p
                      className={`text-xs sm:text-sm ${plan.popular ? "text-main" : "text-muted"} leading-relaxed`}
                    >
                      Covers the full custom build: your channels, your
                      calendar, your CRM, and a qualification playbook written
                      around your actual services and locations. We test it live
                      with you before it ever answers a real customer.
                    </p>
                  </div>
                </div>

                {/* Features Specifications */}
                <div className="space-y-2.5 sm:space-y-3.5 my-3 sm:my-4 border-t border-border py-4 sm:py-6 text-xs sm:text-sm text-main">
                  <div className="flex justify-between items-center">
                    <span className="text-muted">
                      Booked appointments* / mo
                    </span>
                    <span className="font-sans font-bold text-brand bg-brand/5 px-2 py-0.5 rounded">
                      Max. {plan.bookings}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Conversations* / mo</span>
                    <span className="font-sans font-semibold">
                      Max. {plan.convos}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Locations included</span>
                    <span className="font-sans font-semibold">
                      Up to {plan.locations}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Lead sources</span>
                    <span className="font-sans font-semibold">
                      Up to {plan.sources}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">
                      CRM integrations<sup>#</sup>
                    </span>
                    <span className="font-sans font-semibold">
                      Up to {plan.crms} + GS
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Concurrent call lines</span>
                    <span className="font-sans font-semibold">
                      Max. {plan.calls}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Languages supported</span>
                    <span className="font-sans font-semibold">75+</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <Link
                  href={`/pricing?plan=${plan.name.toLowerCase()}`}
                  className={`w-full flex items-center justify-center gap-2 font-semibold text-base sm:text-lg px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl transition-all duration-200 text-center cursor-pointer ${
                    plan.popular
                      ? "bg-brand hover:bg-transparent text-white hover:text-brand border border-brand shadow-lg"
                      : "bg-transparent border border-muted/50 text-main hover:text-white hover:bg-brand"
                  }`}
                >
                  Get Started with {plan.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/book-a-call"
                  className="w-full inline-flex items-center font-semibold justify-center text-sm md:text-[15px] underline underline-offset-2 hover:text-brand text-main transition-colors py-1.5 sm:py-2 text-center cursor-pointer"
                >
                  Book a Discovery Call
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Public Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="p-4 sm:p-6 bg-brand/5 border border-brand/20 rounded-2xl text-left"
        >
          <p className="text-sm sm:text-base md:text-lg text-main font-medium leading-relaxed">
            <span className="font-bold text-brand">
              First 30-day Performance Guarantee.
              <sup className="text-xs">##</sup>
            </span>
            <br /> We agree on an appointment target during onboarding, based on
            your actual lead volume. If we do not hit it in your first 30 days
            live, <b>your second month is free</b>. We keep tuning the agent in
            the meantime until we do.
          </p>
        </motion.div>

        {/* Add-ons & Special Request Box */}
        <div className="gap-6 md:gap-12 border border-border bg-surface p-5 sm:p-7 md:p-8 rounded-3xl flex flex-col mt-5 sm:mt-6 md:mt-10">
          {/* Add-ons List */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h3 className="text-xl sm:text-3xl md:text-4xl font-serif text-brand font-bold mb-3 sm:mb-4 flex items-center gap-1.5">
              <LayersPlus className="w-5 h-5 sm:w-7 sm:h-7 text-brand shrink-0" />
              Overages & Add-ons (Set at signing)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 text-xs sm:text-sm">
              <div className="p-3.5 sm:p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-sm sm:text-base">
                  Extra Booked Appointments*
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $15{" "}
                  <span className="text-xs sm:text-sm text-muted opacity-85">
                    per appointment
                  </span>
                </div>
              </div>
              <div className="p-3.5 sm:p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-sm sm:text-base">
                  Extra Conversations*
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $5{" "}
                  <span className="text-xs sm:text-sm text-muted opacity-85">
                    per conversation
                  </span>
                </div>
              </div>
              <div className="p-3.5 sm:p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-sm sm:text-base">
                  Extra Location
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $995{" "}
                  <span className="text-xs sm:text-sm text-muted opacity-85">
                    per location (one-time)
                  </span>
                </div>
              </div>
              <div className="p-3.5 sm:p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-sm sm:text-base">
                  Extra Lead Source
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $195{" "}
                  <span className="text-xs sm:text-sm text-muted opacity-85">
                    per source (one-time)
                  </span>
                </div>
              </div>
              <div className="p-3.5 sm:p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-sm sm:text-base">
                  Extra CRM Integration
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $495{" "}
                  <span className="text-xs sm:text-sm text-muted opacity-85">
                    per CRM (one-time)
                  </span>
                </div>
              </div>
              <div className="p-3.5 sm:p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-sm sm:text-base">
                  Concurrent Call Line
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $15{" "}
                  <span className="text-xs sm:text-sm text-muted opacity-85">
                    / line / mo
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Special Requirements */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          >
            <div className="mb-6 md:mb-12 w-full mx-auto">
              <h3 className="text-xl sm:text-3xl md:text-4xl font-serif text-brand font-bold mb-3 sm:mb-4 flex items-center gap-1.5">
                <ShieldCheck className="w-5 h-5 sm:w-7 sm:h-7 text-brand shrink-0" />
                <span>Enterprise or Regulated Practice?</span>
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-main leading-snug font-medium mb-6 sm:mb-8">
                Running more than 10 locations, or a regulated practice? We sign
                BAAs for healthcare, configure zero-data-retention for
                high-security verticals, and pin data to your required region.
                Multi-location billing and per-location analytics are included
                today. Per-location access controls and a unified franchise
                dashboard are on our roadmap. We will tell you the exact date
                before you sign.
              </p>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-y-3 text-xs sm:text-base md:text-[17px] text-main mb-4 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle
                    className="w-4 h-4 text-success-dark shrink-0"
                    strokeWidth={2.5}
                  />
                  <span>
                    Get signed HIPAA business associate agreements (BAA).
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle
                    className="w-4 h-4 text-success-dark shrink-0"
                    strokeWidth={2.5}
                  />
                  <span>
                    Zero-data-retention: audio and transcripts purged after CRM
                    sync.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle
                    className="w-4 h-4 text-success-dark shrink-0"
                    strokeWidth={2.5}
                  />
                  <span>
                    Get region-pinned hosting for US or EU data residency.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle
                    className="w-4 h-4 text-success-dark shrink-0"
                    strokeWidth={2.5}
                  />
                  <span>
                    Multi-location billing: one invoice, shared quotas across
                    all locations.
                  </span>
                </li>
                <li className="flex items-center gap-2 opacity-85">
                  <Sparkles
                    className="w-4 h-4 text-accent shrink-0"
                    strokeWidth={2.25}
                  />
                  <span>
                    [Coming soon] Per-location access controls for branch
                    managers.
                  </span>
                </li>
                <li className="flex items-center gap-2 opacity-85">
                  <Sparkles
                    className="w-4 h-4 text-accent shrink-0"
                    strokeWidth={2.25}
                  />
                  <span>
                    [Coming soon] Unified franchise dashboard across multiple
                    brands.
                  </span>
                </li>
              </ul>
            </div>

            <Link
              href="/book-a-call"
              className="md:mb-2 flex w-fit mx-auto bg-brand hover:bg-accent text-white items-center justify-center gap-2 font-semibold text-base sm:text-lg px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl transition-all duration-200 text-center"
            >
              Book a Call for Custom Pricing
              <ExternalLink className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
            </Link>
          </motion.div>
        </div>

        {/* Footnote explanations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          id="footnote"
          className="text-xs sm:text-sm md:text-base text-muted text-left leading-relaxed font-medium mt-5 sm:mt-6 md:mt-10 p-3.5 sm:p-4 md:p-5 bg-surface border border-border rounded-2xl flex flex-col gap-2"
        >
          <p>
            * A{" "}
            <span className="font-semibold text-main underline">
              conversation
            </span>{" "}
            is defined as one full multi-message interaction with a lead, and a{" "}
            <span className="font-semibold text-main underline">
              booked appointment
            </span>{" "}
            is when that lead schedules on your calendar. All allotments are
            account-wide and shared dynamically across all locations. Over the
            above stated monthly volume extra booked appointments and
            conversations are charged at{" "}
            <span className="font-semibold text-main">
              $15 per booked appointment
            </span>{" "}
            and{" "}
            <span className="font-semibold text-main">$5 per conversation</span>
            .
          </p>
          <p className="border-t border-border/85 pt-2.5">
            <sup>#</sup> Every plan includes{" "}
            <span className="font-semibold text-main underline">
              Google Sheets
            </span>{" "}
            as a fallback CRM integration for free, along with the mentioned
            quota of native CRM integrations. We support 35+ CRMs including
            Zoho, Jobber, HubSpot, Salesforce, GoHighLevel, JobNimbus, and
            ServiceTitan.
          </p>
          <p className="border-t border-border/85 pt-2.5">
            <sup>##</sup> Every call is answered in under 10 seconds while a
            call line is available. If all of your contracted lines are busy at
            once, new callers are queued or captured by callback. Concurrency is
            fixed per your plan — add lines anytime at $15 per line per month.
            The first 30-day performance guarantee is separate and applies to
            your first deployment only.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
