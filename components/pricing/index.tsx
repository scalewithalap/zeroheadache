"use client";

import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle,
  LayersPlus,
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
      sources: "10",
      crms: "3",
      calls: "30",
      popular: false,
    },
  ];

  return (
    <section
      className="pt-16 md:pt-22 pb-5 md:pb-10 overflow-hidden relative w-full"
      id="pricing"
    >
      <div className="mx-auto max-w-7xl px-2 w-full z-10">
        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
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
              className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                plan.popular
                  ? "bg-bg/70 shadow-xl ring-1 ring-success-dark -mt-4 mb-4"
                  : "bg-surface border border-border shadow-lg"
              }`}
            >
              {/* Popular flag */}
              {plan.popular && (
                <span className="mt-0.25 absolute -top-3.5 left-1/2 -translate-x-1/2 bg-success-dark text-white text-xs font-sans font-bold tracking-wider uppercase px-4 py-1 rounded-full shadow-sm">
                  ★ Most popular
                </span>
              )}

              <div>
                {/* Plan Header */}
                <div className="text-left mb-6">
                  <h3 className="text-3xl md:text-4xl font-serif font-bold mb-2 text-main">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mt-3">
                    <span className="text-4xl md:text-5xl font-serif font-bold text-main">
                      US{plan.price}
                    </span>
                    <span className="text-sm text-muted">/ month</span>
                  </div>
                  <div className="mt-6 pt-6 border-t border-border text-left">
                    <div className="flex justify-between mb-1.5">
                      <p className="inline-flex items-center gap-1.25 text-lg font-semibold text-main">
                        <Sparkles className="w-4 h-4" />
                        One-time setup for US{plan.setup} only.
                      </p>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      Covers building your AI agent, connecting your channels,
                      calendar & CRM, writing custom scripts, prompts & rules,
                      and live testing before go-live.
                    </p>
                  </div>
                </div>

                {/* Features Specifications */}
                <div className="space-y-3.5 my-4 border-t border-border py-6 text-sm text-main">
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

              {/* //TODO: Action Buttons (Setup the buttons properly) */}
              <div className="space-y-2">
                <Link
                  href={`/pricing?plan=${plan.name.toLowerCase()}`}
                  className={`w-full inline-flex items-center justify-center hover:scale-102 gap-2 font-semibold text-lg px-6 py-3 rounded-full transition-all duration-200 text-center cursor-pointer ${
                    plan.popular
                      ? "bg-brand hover:bg-transparent text-white hover:text-brand border border-brand shadow-lg"
                      : "bg-surface border border-border text-main hover:text-white hover:bg-brand"
                  }`}
                >
                  Get Started with {plan.name}
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/book-a-call"
                  className={`w-full inline-flex items-center font-semibold justify-center text-sm underline underline-offset-2 hover:text-brand text-main transition-colors py-2 text-center cursor-pointer`}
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
          className="mb-8 p-6 bg-brand/5 border border-brand/20 rounded-2xl text-left"
        >
          <p className="text-lg text-main font-medium">
            <span className="font-bold text-brand">
              First 30-day performance guarantee.
            </span>{" "}
            We agree on an appointment target in onboarding based on your lead
            volume. If we don't hit it in your first 30 days,{" "}
            <b>your second month is on us</b> while we continue optimizing your
            AI agent to ensure you get the most out of it.
          </p>
        </motion.div>

        {/* Footnote explanations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-base text-muted text-left leading-relaxed font-medium mb-12 max-w-7xl mx-auto p-4 bg-surface border border-border rounded-2xl flex flex-col gap-2"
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
          <p className="border-t border-border/70 pt-2.5">
            <sup>#</sup> Every plan includes{" "}
            <span className="font-semibold text-main underline">
              Google Sheets
            </span>{" "}
            as a fallback CRM integration for free, along with the mentioned
            quota of native CRM integrations (e.g., Zoho, Pipedrive, HubSpot,
            Salesforce, GoHighLevel, JobNimbus, AccuLynx, etc.).
          </p>
          <p className="text-sm text-muted/80 border-t border-border/70 pt-2.5">
            Every call is answered in under 10 seconds while a call line is
            available. If all of your contracted lines are busy at once, new
            callers are queued or captured by callback. Concurrency is fixed per
            your plan — add lines anytime at $15 per line per month. The first
            30-day performance guarantee is separate and applies to your first
            deployment only.
          </p>
        </motion.div>

        {/* Add-ons & Special Request Box */}
        <div className="gap-6 md:gap-12 border border-border bg-surface p-6 md:p-10 rounded-3xl flex flex-col">
          {/* Add-ons List */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h3 className="text-3xl font-serif text-brand font-bold mb-4 flex items-center gap-1.5">
              <LayersPlus className="w-7 h-7 text-brand" />
              Overages & Add-ons (Set at signing)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-base">
                  Extra Booked Appointments
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $15{" "}
                  <span className="text-sm text-muted">per appointment</span>
                </div>
              </div>
              <div className="p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-base">
                  Extra Conversations
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $5{" "}
                  <span className="text-sm text-muted">per conversation</span>
                </div>
              </div>
              <div className="p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-base">
                  Extra Location
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $995{" "}
                  <span className="text-sm text-muted">
                    per location (one-time)
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-base">
                  Extra Lead Source
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $195{" "}
                  <span className="text-sm text-muted">
                    per source (one-time)
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-base">
                  Extra CRM Integration
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $495{" "}
                  <span className="text-sm text-muted">per CRM (one-time)</span>
                </div>
              </div>
              <div className="p-4 bg-bg/70 border border-border/60 rounded-xl">
                <div className="font-semibold text-main text-base">
                  Concurrent Call Line
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $15 <span className="text-sm text-muted">/ line / mo</span>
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
            <div>
              <h3 className="text-3xl font-serif text-brand font-bold mb-4 flex items-center gap-1.5">
                <ShieldCheck className="w-7 h-7 text-brand" />
                <span>Enterprise &amp; franchise</span>
              </h3>
              <p className="text-lg text-main leading-relaxed font-medium mb-6">
                Operating more than 10 locations, a franchise group, or a
                regulated practice? We sign BAAs for healthcare, configure
                zero-data-retention for high-security verticals, and pin data to
                your required region. Multi-location billing and per-location
                analytics are included today; per-location access controls and a
                unified franchise dashboard are on the roadmap.
              </p>

              <ul className="space-y-2 text-lg text-muted mb-6 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success-dark shrink-0" />
                  <span>Signed HIPAA business associate agreements (BAA).</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success-dark shrink-0" />
                  <span>
                    Zero-data-retention: audio and transcripts purged after CRM
                    sync.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success-dark shrink-0" />
                  <span>
                    Region-pinned hosting for US or EU data residency.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success-dark shrink-0" />
                  <span>
                    Multi-location billing: one invoice, shared allotments
                    across all locations.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success-dark shrink-0" />
                  <span>
                    Per-location analytics: filter appointments, conversations,
                    and conversion by location.
                  </span>
                </li>
                <li className="flex items-center gap-2 opacity-90">
                  <Sparkles className="w-4 h-4 text-brand shrink-0" />
                  <span>
                    Per-location access controls for branch managers. Coming
                    soon.
                  </span>
                </li>
                <li className="flex items-center gap-2 opacity-90">
                  <Sparkles className="w-4 h-4 text-brand shrink-0" />
                  <span>
                    Unified franchise dashboard across multiple brands. Coming
                    soon.
                  </span>
                </li>
              </ul>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-main text-bg font-medium text-lg px-6 py-3 rounded-xl hover:opacity-90 transition-all duration-200"
            >
              Contact us for a custom plan
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
