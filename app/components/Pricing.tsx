"use client";

import React from "react";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";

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
      sources: "5",
      crms: "2",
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
      sources: "10",
      crms: "4",
      calls: "10",
      popular: true,
    },
    {
      name: "Growth",
      price: "$2,997",
      setup: "$5,997",
      bookings: "450",
      convos: "950",
      locations: "5",
      sources: "15",
      crms: "6",
      calls: "20",
      popular: false,
    },
  ];

  const includes = [
    "All 9 channels available 24/7/365",
    "Automatic, direct CRM synchronization",
    "Multilingual support (75+ languages)",
    "60-second response SLA guarantee",
  ];

  return (
    <section
      className="py-24 bg-surface dark:bg-bg border-y border-border-color"
      id="pricing"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-sans uppercase tracking-widest text-brand mb-4">
            TRANSPARENT PRICING
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-text-main mb-6 leading-tight">
            Outcome-based pricing{" "}
            <span className="italic text-brand">built for ROI</span>
          </h2>
          <p className="text-base md:text-lg text-text-muted leading-relaxed font-light">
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
                  <h3 className="text-2xl font-serif text-text-main font-semibold mb-1">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mt-3">
                    <span className="text-4xl md:text-5xl font-serif font-bold text-text-main">
                      {plan.price}
                    </span>
                    <span className="text-xs text-text-muted">/ month</span>
                  </div>
                  <div className="text-xs text-text-muted mt-2 font-sans">
                    One-time setup: {plan.setup}
                  </div>
                </div>

                {/* Features Specifications */}
                <div className="space-y-3.5 my-8 border-y border-border-color/60 py-6 text-xs text-text-main">
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">
                      Booked appointments / mo
                    </span>
                    <span className="font-sans font-bold text-brand bg-brand/10 dark:bg-brand/20 px-2 py-0.5 rounded">
                      {plan.bookings}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Conversations / mo</span>
                    <span className="font-sans font-semibold">
                      {plan.convos}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Locations included</span>
                    <span className="font-sans font-semibold">
                      {plan.locations}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Lead sources</span>
                    <span className="font-sans font-semibold">
                      {plan.sources}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">CRM integrations</span>
                    <span className="font-sans font-semibold">{plan.crms}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">
                      Concurrent call lines
                    </span>
                    <span className="font-sans font-semibold">
                      {plan.calls}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Languages supported</span>
                    <span className="font-sans font-semibold">75+</span>
                  </div>
                </div>

                {/* Shared standard items list */}
                <div className="space-y-2.5 mb-8">
                  {includes.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-xs text-text-muted font-light"
                    >
                      <Check className="w-4 h-4 text-success-green shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* //TODO: Action Buttons (Setup the buttons properly) */}
              <div className="space-y-3 pt-4">
                <a
                  href={`https://cal.com/scalewithalap/start?plan=${plan.name.toLowerCase()}`}
                  className={`w-full inline-flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-200 text-center cursor-pointer ${
                    plan.popular
                      ? "bg-brand text-white hover:bg-brand/90 shadow-md"
                      : "bg-surface dark:bg-surface border border-border-color text-text-main hover:bg-surface-2"
                  }`}
                >
                  Start {plan.name}
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a
                  href="https://cal.com/scalewithalap/30-min-discovery-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center text-xs text-text-muted hover:text-text-main transition-colors py-2 text-center cursor-pointer"
                >
                  Or book a 30-min call
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote explanations */}
        <div className="text-xs text-text-muted leading-relaxed font-light mb-12 text-center max-w-4xl mx-auto p-4 bg-surface-2/40 dark:bg-surface-2/20 border border-border-color rounded-xl">
          * A <span className="font-semibold text-text-main">conversation</span>{" "}
          is defined as one full multi-message interaction with a lead; a{" "}
          <span className="font-semibold text-text-main">
            booked appointment
          </span>{" "}
          is when that lead schedules on your calendar. All allotments are
          account-wide and shared dynamically across all locations.
        </div>

        {/* Add-ons & Special Request Box */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Add-ons List */}
          <div className="border border-border-color bg-surface dark:bg-surface-2 p-8 rounded-3xl">
            <h3 className="text-xl font-serif text-text-main font-semibold mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand" /> Add-ons & Overages
              (Set at signing)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-bg dark:bg-bg/40 border border-border-color/60 rounded-xl">
                <div className="font-semibold text-text-main">
                  Extra Location
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $995{" "}
                  <span className="text-[10px] text-text-muted font-normal">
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
                  <span className="text-[10px] text-text-muted font-normal">
                    one-time
                  </span>
                </div>
              </div>
              <div className="p-4 bg-bg dark:bg-bg/40 border border-border-color/60 rounded-xl">
                <div className="font-semibold text-text-main">
                  Extra CRM Integration
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $195{" "}
                  <span className="text-[10px] text-text-muted font-normal">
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
                  <span className="text-[10px] text-text-muted font-normal">
                    / line / mo
                  </span>
                </div>
              </div>
            </div>

            {/* Overage alert */}
            <div className="mt-4 text-[11px] text-text-muted leading-relaxed font-light border-t border-border-color/60 pt-4 font-sans">
              Overage volume billing: $10 / booked appointment, $2.50 /
              conversation. No locked penalties.
            </div>
          </div>

          {/* Special Requirements */}
          <div className="border border-border-color bg-surface dark:bg-surface-2 p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-serif text-text-main font-semibold mb-4">
                Enterprise & Franchise Organizations
              </h3>
              <p className="text-xs text-text-muted leading-relaxed font-light mb-6">
                Are you operating a franchise group or large multi-location
                brand beyond 5 locations? Need custom HIPAA compliance or
                zero-data-retention security policies for healthcare or legal
                practices?
              </p>

              <ul className="space-y-2.5 text-xs text-text-main mb-6">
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

            <a
              href="https://cal.com/scalewithalap/enterprise"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-text-main text-bg dark:bg-white dark:text-black font-semibold text-xs px-6 py-3.5 rounded-full hover:opacity-90 transition-all duration-200 cursor-pointer"
            >
              Contact Enterprise Sales
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
