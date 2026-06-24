"use client";

import React from "react";
import { Check, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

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
      sources: "2",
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
      sources: "5",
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
    <section
      className="py-24 bg-surface dark:bg-bg border-y border-border-color"
      id="pricing"
    >
      <div className="mx-auto max-w-7xl px-2 w-full">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <p className="text-sm font-sans uppercase tracking-widest text-brand mb-2.5">
            Simple Pricing
          </p>
          <h2 className="text-4xl md:text-6xl font-serif text-text-main mb-2 leading-tight">
            Outcome-based Pricing.{" "}
            <span className="italic text-brand">Built for ROI</span>.
          </h2>
          <p className="text-base md:text-lg text-text-muted leading-normal font-medium mx-auto">
            You pay only for the conversations we handle and the booked
            appointments we place on your calendar. Never per minute, per text
            message, or per API call.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 border flex flex-col justify-between relative transition-all duration-300 ${
                plan.popular
                  ? "bg-surface dark:bg-surface-2 border-brand shadow-lg ring-1 ring-brand"
                  : "bg-surface-2/40 dark:bg-surface-2/20 border-border-color shadow-xs hover:shadow-md"
              }`}
            >
              {/* Popular flag */}
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand text-white text-[10px] font-sans font-bold tracking-widest uppercase px-4 py-1 rounded-full shadow-sm">
                  ★ Most popular
                </span>
              )}

              <div>
                {/* Plan Header */}
                <div className="text-left mb-6">
                  <h3 className="text-3xl font-serif text-text-main font-bold mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mt-3">
                    <span className="text-4xl md:text-5xl font-serif font-bold text-text-main">
                      {plan.price}
                    </span>
                    <span className="text-sm text-text-muted">/ month</span>
                  </div>
                  <div className="mt-6 pt-6 border-t border-border-color text-left">
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand bg-brand/10 border border-brand/20 px-2.5 py-1 rounded-full whitespace-nowrap">
                        <Sparkles className="w-3 h-3" />
                        One-time setup for
                        <span className="font-semibold text-brand">
                          {plan.setup}
                        </span>{" "}
                        only.
                      </span>
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">
                      Covers lead sources & CRM integrations, onboarding, custom
                      qualification rules design, agent training & more.
                    </p>
                  </div>
                </div>

                {/* Features Specifications */}
                <div className="space-y-3.5 my-4 border-t border-border-color py-6 text-sm text-text-main">
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">
                      Booked appointments / mo
                    </span>
                    <span className="font-sans font-bold text-brand bg-brand/10 dark:bg-brand/20 px-2 py-0.5 rounded">
                      Max. {plan.bookings}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Conversations* / mo</span>
                    <span className="font-sans font-semibold">
                      Max. {plan.convos}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Locations included</span>
                    <span className="font-sans font-semibold">
                      Up to {plan.locations}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Lead sources</span>
                    <span className="font-sans font-semibold">
                      Up to {plan.sources}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">CRM integrations</span>
                    <span className="font-sans font-semibold">
                      Up to {plan.crms}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">
                      Concurrent call lines
                    </span>
                    <span className="font-sans font-semibold">
                      Max. {plan.calls}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Languages supported</span>
                    <span className="font-sans font-semibold">75+</span>
                  </div>
                </div>
              </div>

              {/* //TODO: Action Buttons (Setup the buttons properly) */}
              <div className="space-y-2">
                <a
                  href={`https://cal.com/scalewithalap/start?plan=${plan.name.toLowerCase()}`}
                  className={`w-full inline-flex items-center justify-center gap-2 font-semibold text-md px-6 py-3.5 rounded-full transition-all duration-200 text-center cursor-pointer ${
                    plan.popular
                      ? "bg-brand text-white hover:bg-brand/90 shadow-md"
                      : "bg-surface dark:bg-surface border border-border-color text-text-main hover:bg-surface-2"
                  }`}
                >
                  Get Started with {plan.name}
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a
                  href="https://cal.com/scalewithalap/30-min-discovery-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center font-semibold justify-center text-sm underline underline-offset-2 text-text-muted hover:text-brand transition-colors py-2 text-center cursor-pointer"
                >
                  Book a 30-min Discovery Call
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote explanations */}
        <div className="text-sm text-text-muted text-left leading-relaxed font-medium mb-16 max-w-7xl mx-auto p-4 bg-surface-2/40 dark:bg-surface-2/20 border border-border-color rounded-2xl flex flex-col gap-2">
          <p>
            * A{" "}
            <span className="font-semibold text-text-main underline">
              conversation
            </span>{" "}
            is defined as one full multi-message interaction with a lead, and a{" "}
            <span className="font-semibold text-text-main underline">
              booked appointment
            </span>{" "}
            is when that lead schedules on your calendar. All allotments are
            account-wide and shared dynamically across all locations. Over the
            above stated monthly volume extra booked appointments and
            conversations are charged at{" "}
            <span className="font-semibold text-text-main">
              $10 per booked appointment
            </span>{" "}
            and{" "}
            <span className="font-semibold text-text-main">
              $2.50 per conversation
            </span>
            .
          </p>
          <p className="text-xs text-text-muted/80 border-t border-border-color/70 pt-2.5">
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
          <div className="border border-border-color bg-surface dark:bg-surface-2 p-8 rounded-3xl">
            <h3 className="text-xl font-serif text-text-main font-semibold mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand" /> Add-ons & Overages
              (Set at signing)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-bg dark:bg-bg/40 border border-border-color/60 rounded-xl">
                <div className="font-semibold text-text-main">
                  Extra Location
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $995{" "}
                  <span className="text-xs text-text-muted font-normal">
                    one-time
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg dark:bg-bg/40 border border-border-color/60 rounded-xl">
                <div className="font-semibold text-text-main">
                  Extra Lead Source
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $195{" "}
                  <span className="text-xs text-text-muted font-normal">
                    one-time
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg dark:bg-bg/40 border border-border-color/60 rounded-xl">
                <div className="font-semibold text-text-main">
                  Extra CRM Integration
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $495{" "}
                  <span className="text-xs text-text-muted font-normal">
                    one-time
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg dark:bg-bg/40 border border-border-color/60 rounded-xl">
                <div className="font-semibold text-text-main">
                  Concurrent Call Line
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $15{" "}
                  <span className="text-xs text-text-muted font-normal">
                    / line / mo
                  </span>
                </div>
              </div>
            </div>

            {/* Overage alert */}
            <div className="mt-4 text-sm text-text-muted leading-relaxed font-medium border-t border-border-color/60 pt-4 font-sans">
              Over monthly volume: $10 / extra booked appointment · $2.50 /
              extra conversation.
            </div>
          </div>

          {/* Special Requirements */}
          <div className="border border-border-color bg-surface dark:bg-surface-2 p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-serif text-text-main font-semibold mb-4">
                Enterprise & Franchise Organizations
              </h3>
              <p className="text-sm text-text-muted leading-relaxed font-medium mb-6">
                Are you operating a franchise group or large multi-location
                brand beyond 5 locations? Need custom HIPAA compliance or
                zero-data-retention security policies for healthcare or legal
                practices?
              </p>

              <ul className="space-y-2.5 text-sm text-text-main mb-6">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span>
                    Franchise configurations with unified billing dashboard
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span>HIPAA business associate agreements (BAA) signed</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span>
                    Zero-data-retention options for high-security environments
                  </span>
                </li>
              </ul>
            </div>

            <span className="inline-flex items-center justify-center gap-2 bg-text-main text-bg dark:bg-white dark:text-black font-semibold text-sm px-6 py-3.5 rounded-full hover:opacity-90 transition-all duration-200 cursor-pointer">
              Coming soon! We're working on these.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
