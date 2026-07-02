"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle,
  LayersPlus,
} from "lucide-react";
import Link from "next/link";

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
      locations: "1",
      sources: "3",
      crms: "1",
      calls: "5",
      popular: false,
    },
    {
      name: "Scale",
      price: "$1,997",
      setup: "$3,997",
      bookings: "225",
      convos: "625",
      locations: "3",
      sources: "6",
      crms: "2",
      calls: "10",
      popular: true,
    },
    {
      name: "Growth",
      price: "$2,997",
      setup: "$5,997",
      bookings: "450",
      convos: "950",
      locations: "6",
      sources: "10",
      crms: "3",
      calls: "20",
      popular: false,
    },
  ];

  return (
    <section className="py-18 bg-surface overflow-hidden relative" id="pricing">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full bg-accent-3/40 filter blur-[150px] animate-glow-1 opacity-25" />
        <div className="absolute top-[20%] right-[-30%] w-[85%] h-[85%] rounded-full bg-accent-2/30 filter blur-[150px] animate-glow-2 opacity-25" />
        <div className="absolute bottom-[-20%] left-[0%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[150px] animate-glow-3 opacity-25" />
      </div>

      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <div className="h-px w-8 bg-brand/30" />
          <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
            Transparent Pricing & No Undisclosed Fees
          </p>
          <div className="h-px w-8 bg-brand/30" />
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="italic text-4xl md:text-5xl lg:text-6xl mb-3 font-serif text-main leading-16"
        >
          Outcome-based Pricing.
          <span className="text-gradient-underline"> Built for ROI.</span>
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base md:text-lg text-muted max-w-4xl mx-auto leading-snug font-medium"
        >
          You pay only for the conversations we handle and the booked
          appointments we place on your calendar. Never per minute, per text
          message, or per API call.
        </motion.p>
      </div>

      <div className="mx-auto max-w-7xl px-2 w-full z-10">
        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                plan.popular
                  ? "bg-bg/50 shadow-xl ring-1 ring-brand -mt-4 mb-4"
                  : "bg-surface border border-border shadow-lg"
              }`}
            >
              {/* Popular flag */}
              {plan.popular && (
                <span className="mt-0.25 absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand text-white text-xs font-sans font-bold tracking-wider uppercase px-4 py-1 rounded-full shadow-sm">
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
                    <span
                      className={`text-4xl md:text-5xl font-serif font-bold ${
                        plan.popular ? "text-brand" : "text-main"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-sm text-muted">/ month</span>
                  </div>
                  <div className="mt-6 pt-6 border-t border-border text-left">
                    <div className="flex justify-between mb-1.5">
                      <p className="inline-flex items-center gap-1.25 text-lg font-semibold text-main">
                        <Sparkles className="w-4 h-4" />
                        One-time setup for {plan.setup} only.
                      </p>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      Covers lead sources & CRM integrations, onboarding, custom
                      qualification rules design, agent training & more.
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
                      ? "bg-brand hover:bg-brand/90 text-white shadow-lg"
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
                  Book a 30-min Discovery Call
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote explanations */}
        <div className="text-sm text-muted text-left leading-relaxed font-medium mb-12 max-w-7xl mx-auto p-4 bg-surface-2/40 border border-border rounded-2xl flex flex-col gap-2">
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
              $10 per booked appointment
            </span>{" "}
            and{" "}
            <span className="font-semibold text-main">
              $2.50 per conversation
            </span>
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
            Note: the under-60-second SLA applies while a call line is
            available. During moments when all of your contracted concurrent
            call lines are busy at once, new callers are queued or captured by
            voicemail/callback and the SLA does not apply. Concurrency is fixed
            per your contract and does not auto-burst — add lines anytime at
            $15/line/month.
          </p>
        </div>

        {/* Add-ons & Special Request Box */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Add-ons List */}
          <div className="border border-border bg-surface p-8 rounded-3xl">
            <h3 className="text-2xl font-serif text-brand font-bold mb-4 flex items-center gap-1.5">
              <LayersPlus className="w-5 h-5 text-brand" /> Add-ons (Set at
              signing) & Overages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-bg border border-border/60 rounded-xl">
                <div className="font-semibold text-main">Extra Location</div>
                <div className="text-brand font-sans font-bold mt-1">
                  $995{" "}
                  <span className="text-sm text-muted font-normal">
                    per location (one-time)
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg border border-border/60 rounded-xl">
                <div className="font-semibold text-main">Extra Lead Source</div>
                <div className="text-brand font-sans font-bold mt-1">
                  $195{" "}
                  <span className="text-sm text-muted font-normal">
                    per source (one-time)
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg border border-border/60 rounded-xl">
                <div className="font-semibold text-main">
                  Extra CRM Integration
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $495{" "}
                  <span className="text-sm text-muted font-normal">
                    per CRM (one-time)
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg border border-border/60 rounded-xl">
                <div className="font-semibold text-main">
                  Concurrent Call Line
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $15{" "}
                  <span className="text-sm text-muted font-normal">
                    / line / mo
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg border border-border/60 rounded-xl">
                <div className="font-semibold text-main">
                  Extra Booked Appointments
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $10{" "}
                  <span className="text-sm text-muted font-normal">
                    per appointment
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg border border-border/60 rounded-xl">
                <div className="font-semibold text-main">
                  Extra Conversations
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $2.50{" "}
                  <span className="text-sm text-muted font-normal">
                    per conversation
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Special Requirements */}
          <div className="border border-border bg-surface p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-serif text-brand font-bold mb-4 flex items-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-brand" />
                <span>Enterprise & Franchise Organizations</span>
              </h3>
              <p className="text-md text-muted leading-relaxed font-medium mb-4">
                Are you operating a franchise group or large multi-location
                brand beyond 6 locations? Need custom HIPAA compliance or
                zero-data-retention security policies for healthcare or legal
                practices?
              </p>

              <ul className="space-y-2 text-lg text-muted mb-4 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                  <span>HIPAA business associate agreements (BAA) signed.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                  <span>
                    Franchise configurations with unified billing dashboard.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                  <span>
                    Zero-data-retention options for high-security environments.
                  </span>
                </li>
              </ul>
            </div>

            <span className="inline-flex items-center justify-center gap-2 bg-main text-bg font-medium text-md px-6 py-3.5 rounded-xl hover:opacity-90 transition-all duration-200">
              Coming soon! We're working hard to serve you.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
