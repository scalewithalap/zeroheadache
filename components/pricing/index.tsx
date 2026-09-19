"use client";

import {
  ArrowRight,
  ShieldCheck,
  LayersPlus,
  HelpCircle,
  PhoneCall,
  Calendar,
  Database,
  MapPin,
  CircleCheckBig,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";

interface Plan {
  name: string;
  tagline: string;
  foundingPrice: string;
  regularPrice: string;
  foundingSetup: string;
  regularSetup: string;
  bookings: number;
  convos: number;
  locations: string;
  popular: boolean;
}

export default function Pricing() {
  const plans: Plan[] = [
    {
      name: "Launch",
      tagline: "Best for a single-location local business.",
      foundingPrice: "$247",
      regularPrice: "$497",
      foundingSetup: "$598",
      regularSetup: "$1,198",
      bookings: 50,
      convos: 100,
      locations: "Single location",
      popular: false,
    },
    {
      name: "Scale",
      tagline: "Best for local businesses running 2 to 5 locations.",
      foundingPrice: "$397",
      regularPrice: "$797",
      foundingSetup: "$798",
      regularSetup: "$1,598",
      bookings: 100,
      convos: 200,
      locations: "Up to 5 locations",
      popular: true,
    },
    {
      name: "Growth",
      tagline: "Best for local businesses running 6 to 10 locations.",
      foundingPrice: "$497",
      regularPrice: "$997",
      foundingSetup: "$998",
      regularSetup: "$1,998",
      bookings: 150,
      convos: 300,
      locations: "Up to 10 locations",
      popular: false,
    },
  ];

  return (
    <section
      className="pt-8 md:pt-16 overflow-x-clip relative w-full"
      id="pricing"
    >
      <div className="mx-auto max-w-7xl w-full z-10">
        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch mb-8 sm:mb-12">
          {plans.map((plan, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
                ease: "easeOut",
              }}
              key={plan.name}
              className={`rounded-3xl p-6 sm:p-7 md:p-8 flex flex-col justify-between relative transition-all duration-300 ${
                plan.popular
                  ? "bg-bg/80 scale-99 md:scale-100 shadow-lg ring-2 ring-brand md:-mt-3 md:mb-3"
                  : "bg-surface border border-border shadow-md"
              }`}
            >
              {/* Popular flag */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30">
                  <span className="bg-brand text-white text-[11px] sm:text-xs font-sans font-bold tracking-wider uppercase px-4 py-1 rounded-full shadow-md flex items-center gap-1">
                    ★ Most popular
                  </span>
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="text-left mb-5">
                  <div className="flex items-center justify-start gap-2">
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-main">
                      {plan.name}
                    </h3>
                    <Link
                      href="#founding-offer"
                      className="text-xs font-semibold px-2.5 py-1 rounded-full bg-success/10 border border-success/30 text-success-dark"
                    >
                      Founding Offer
                    </Link>
                  </div>
                  <p className="text-xs sm:text-sm text-muted mt-1">
                    {plan.tagline}
                  </p>

                  {/* Pricing Display */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-serif font-bold text-main">
                        {plan.foundingPrice}
                      </span>
                      <span className="text-md md:text-lg text-muted line-through">
                        {plan.regularPrice}
                      </span>
                      <span className="text-md md:text-lg text-muted">
                        / month
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-brand font-medium mt-1">
                      Founding monthly fees locked-in for 12 months
                    </p>
                  </div>

                  {/* Setup Fee */}
                  <div className="mt-3 py-2 px-3 rounded-xl bg-surface-2/20 border border-border text-sm sm:text-base text-main">
                    <span className="text-main font-semibold">
                      One-time setup fee:{" "}
                    </span>
                    <span className="line-through text-muted mr-1 font-semibold">
                      {plan.regularSetup}
                    </span>
                    <b className="text-red-500 font-bold">
                      {plan.foundingSetup}
                    </b>
                    <span className="text-main/85 text-xs md:text-sm block mt-0.5 leading-snug">
                      Covers a dedicated local number, integration with all lead
                      sources & your CRM, AI-powered workflows, and testing
                      before going live.
                    </span>
                  </div>
                </div>

                {/* Plain-English Features Checklist */}
                <div className="space-y-3 my-4 border-t border-border pt-5 pb-2 text-xs sm:text-sm text-main">
                  {/* Primary Focus: Booked Jobs */}
                  <div className="flex items-start gap-2.5 py-1.5 px-3.5 rounded-xl bg-success-dark/5 border border-success-dark/15">
                    <Calendar className="w-4 h-4 text-success-dark shrink-0 mt-1.25" />
                    <div>
                      <span className="font-bold text-main text-sm sm:text-base">
                        Up to {plan.bookings} booked jobs / month
                      </span>
                      <span className="text-xs text-muted block">
                        Scheduled directly onto your calendar & CRM
                      </span>
                    </div>
                  </div>

                  {/* Secondary: Customer Conversations */}
                  <div className="flex items-start gap-2.5">
                    <CircleCheckBig className="w-4 h-4 text-success-dark shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-main">
                        Up to {plan.convos} conversations / month
                      </span>
                      <span className="text-xs text-muted block">
                        Distributed across calls, texts, DMs, and chat
                      </span>
                    </div>
                  </div>

                  {/* 24/7 Answering */}
                  <div className="flex items-start gap-2.5">
                    <PhoneCall className="w-4 h-4 text-success-dark shrink-0 mt-0.75" />
                    <div>
                      <span className="font-semibold text-main">
                        24/7 answering on all lead sources
                      </span>
                      <span className="text-xs text-muted block">
                        Calls, texts, website chat, DMs, and web forms
                      </span>
                    </div>
                  </div>

                  {/* CRM Integration */}
                  <div className="flex items-start gap-2.5">
                    <Database className="w-4 h-4 text-success-dark shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-main">
                        1 CRM connection + free Google Sheet
                      </span>
                      <span className="text-xs text-muted block">
                        Jobber, ServiceTitan, HubSpot, and 35+ others
                      </span>
                    </div>
                  </div>

                  {/* Locations */}
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-success-dark shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-main">
                        {plan.locations}
                      </span>

                      {plan.convos > 100 ? (
                        <span className="text-xs text-muted block">
                          Servicing multiple locations or job sites
                        </span>
                      ) : (
                        <span className="text-xs text-muted block">
                          Servicing single location or job site
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Clear Overage Terms */}
                  <div className="pt-3 border-t border-border text-xs md:text-sm text-muted space-y-1">
                    <div className="flex justify-between">
                      <span>Extra booked job</span>
                      <b className="text-main font-semibold">$10/job</b>
                    </div>
                    <div className="flex justify-between">
                      <span>Extra conversation (past {plan.convos})</span>
                      <b className="text-main font-semibold">$2.50/convo</b>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <Link
                  href="/book-a-call"
                  className={`w-full flex items-center justify-center gap-2 font-semibold text-base px-4 py-3 rounded-xl transition-all duration-200 text-center cursor-pointer ${
                    plan.popular
                      ? "bg-brand hover:bg-transparent text-white hover:text-brand border border-brand shadow-lg"
                      : "bg-transparent border border-muted/50 text-main hover:text-white hover:bg-brand"
                  }`}
                >
                  Get started with {plan.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pricing#roi-calculator"
                  className="w-full inline-flex items-center font-semibold justify-center text-xs md:text-sm underline underline-offset-2 hover:text-brand text-muted transition-colors py-1 text-center cursor-pointer"
                >
                  Calculate your approximate return
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 30-Day Performance Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="p-5 sm:p-6 bg-brand/5 border border-brand/20 rounded-2xl text-left mb-8"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-brand shrink-0 mt-1" />
            <div>
              <p className="text-lg sm:text-2xl font-serif font-bold text-brand mb-2">
                First 30-day performance guarantee
              </p>
              <p className="text-base sm:text-lg text-main font-medium leading-tight mt-1">
                We agree on a monthly appointments target at the time of
                onboarding, based on your current incoming calls or leads
                volume. If we don't hit it in your first 30 days after going
                live,{" "}
                <b>
                  <u>your next month is free</u>
                </b>
                . Meanwhile we'll keep tuning & optimizing your AI front desk.{" "}
                <Link
                  href="/legal/sla-terms"
                  target="_blank"
                  className="underline text-main hover:text-brand inline-flex items-center gap-1 ml-0.5"
                >
                  Learn more{" "}
                  <ExternalLink className="h-4 w-4 mt-px" strokeWidth={2.25} />
                </Link>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Overages, Add-ons & Definitions Box */}
        <div className="border border-border bg-surface p-6 sm:p-8 rounded-3xl flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-brand font-bold mb-2 flex items-center gap-2">
              <LayersPlus className="w-6 h-6 text-brand shrink-0" />
              Simple overages and extras
            </h3>
            <p className="text-sm sm:text-base text-muted font-medium mb-6">
              Only two extra fees exist. No per-minute phone charges and no
              hidden fees.
            </p>

            {/* 3 Clean Rate Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="p-4 bg-bg/70 border border-border/80 rounded-2xl">
                <div className="text-xs sm:text-sm text-muted font-medium">
                  Extra booked jobs
                </div>
                <div className="text-2xl font-serif font-bold text-main mt-1">
                  $10
                </div>
                <p className="text-xs text-muted mt-1">
                  Per appointment scheduled past your plan allowance
                </p>
              </div>

              <div className="p-4 bg-bg/70 border border-border/80 rounded-2xl">
                <div className="text-xs sm:text-sm text-muted font-medium">
                  Extra conversations
                </div>
                <div className="text-2xl font-serif font-bold text-main mt-1">
                  $2.50
                </div>
                <p className="text-xs text-muted mt-1">
                  Per conversation past your usage limit
                </p>
              </div>

              <div className="p-4 bg-bg/70 border border-border/80 rounded-2xl">
                <div className="text-xs sm:text-sm text-muted font-medium">
                  Extra CRM connection
                </div>
                <div className="text-2xl font-serif font-bold text-main mt-1">
                  $297
                </div>
                <p className="text-xs text-muted mt-1">
                  One-time setup per additional CRM system
                </p>
              </div>
            </div>
          </motion.div>

          {/* Plain Definitions for Business Owners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border/70 text-left">
            <div className="p-4 rounded-xl bg-surface-2/40 border border-border/60">
              <div className="flex items-center gap-1.5 font-bold text-main text-sm sm:text-base mb-1">
                <HelpCircle className="w-4 h-4 text-brand shrink-0" />
                What counts as a booked job?
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                A booked appointment is a confirmed job on your calendar with a
                customer name, phone number, and scheduled time. Someone who
                calls to ask questions and hangs up without scheduling does not
                count against your plan.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface-2/40 border border-border/60">
              <div className="flex items-center gap-1.5 font-bold text-main text-sm sm:text-base mb-1">
                <HelpCircle className="w-4 h-4 text-brand shrink-0" />
                What counts as a conversation?
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                One complete back-and-forth interaction from initial contact to
                resolution (a phone call of any length, or an SMS/chat thread
                within 24 hours), regardless of how many individual messages are
                exchanged.
              </p>
            </div>
          </div>

          {/* Multi-Location / Franchise Box */}
          <div className="p-5 rounded-2xl bg-bg/70 border border-border/80 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 font-bold text-main text-sm sm:text-base mb-1">
                <MapPin className="w-4 h-4 text-brand shrink-0" />
                Exclusively serving 10 countries.
              </p>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Available for local service businesses located in the{" "}
                <b className="text-main">
                  United States, Canada, United Kingdom, France, Germany,
                  Netherlands, Austria, Belgium, Ireland, and Australia
                </b>
                . Dedicated local phone numbers and carrier compliance are
                tailored to each country.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
