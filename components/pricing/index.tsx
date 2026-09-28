"use client";

import {
  ArrowRight,
  ShieldCheck,
  LayersPlus,
  HelpCircle,
  Calendar,
  Database,
  MapPin,
  ExternalLink,
  Star,
  PhoneForwarded,
  BarChart3,
  Zap,
  PhoneOutgoing,
  BrainCircuit,
} from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import { FOUNDING_MODE_DEACTIVE } from "@/lib/feature-flags";

const includedFeatures = [
  {
    name: "24/7 Answering on Every Channel",
    description: "Phone calls, texts, WhatsApp, website forms, and ads.",
    icon: Zap,
  },
  {
    name: "Instant Callbacks on New Leads",
    description: "Calls back website and ad form submissions instantly.",
    icon: PhoneOutgoing,
  },
  {
    name: "Your CRM + Google Sheets (Free) Sync",
    description: "Connects with Jobber, ServiceTitan, and 35+ others.",
    icon: Database,
  },
  {
    name: "Trained on Your Business",
    description: "Your pricing, services, service areas, and questions.",
    icon: BrainCircuit,
  },
  {
    name: "Follow-ups, Reminders, and Check-ins",
    description: "Re-engages quiet leads, no-shows & unbooked quotes.",
    icon: PhoneForwarded,
  },
  {
    name: "Post-job Review Requests",
    description: "Calls and texts customers to collect reviews after jobs.",
    icon: Star,
  },
  {
    name: "Emergency Call Transfer",
    description: "Transfers urgent calls directly to you or your team.",
    icon: ShieldCheck,
  },
  {
    name: "Automated Weekly Reports",
    description: "Summary of answered calls, booked jobs, and revenue.",
    icon: BarChart3,
  },
];

interface Plan {
  name: string;
  tagline: string;
  foundingPrice: string;
  regularPrice: string;
  foundingSetup: string;
  regularSetup: string;
  bookings: number;
  convos: number;
  extraBookingPrice: string;
  extraConvoPrice: string;
  popular: boolean;
}

export default function Pricing() {
  const plans: Plan[] = [
    {
      name: "Launch",
      tagline: "For small local service businesses to get started.",
      foundingPrice: "$297",
      regularPrice: "$597",
      foundingSetup: "$598",
      regularSetup: "$1,198",
      bookings: 50,
      convos: 250,
      extraBookingPrice: "$15",
      extraConvoPrice: "$3",
      popular: false,
    },
    {
      name: "Scale",
      tagline: "For growing businesses to capture more leads.",
      foundingPrice: "$447",
      regularPrice: "$897",
      foundingSetup: "$798",
      regularSetup: "$1,598",
      bookings: 100,
      convos: 500,
      extraBookingPrice: "$12.50",
      extraConvoPrice: "$2.50",
      popular: true,
    },
    {
      name: "Growth",
      tagline: "For high-volume businesses to never miss a lead.",
      foundingPrice: "$597",
      regularPrice: "$1,197",
      foundingSetup: "$998",
      regularSetup: "$1,998",
      bookings: 200,
      convos: 1000,
      extraBookingPrice: "$10",
      extraConvoPrice: "$2",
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
                    {!FOUNDING_MODE_DEACTIVE && (
                      <Link
                        href="#founding-offer"
                        className="text-xs font-semibold px-2.5 py-1 rounded-full bg-success/10 border border-success/30 text-success-dark"
                      >
                        Founding Offer
                      </Link>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-muted mt-1">
                    {plan.tagline}
                  </p>

                  {/* Pricing Display */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-serif font-bold text-main">
                        {FOUNDING_MODE_DEACTIVE
                          ? plan.regularPrice
                          : plan.foundingPrice}
                      </span>
                      {!FOUNDING_MODE_DEACTIVE && (
                        <span className="text-md md:text-lg text-muted line-through">
                          {plan.regularPrice}
                        </span>
                      )}
                      <span className="text-md md:text-lg text-muted">
                        / month
                      </span>
                    </div>
                    {!FOUNDING_MODE_DEACTIVE && (
                      <p className="text-xs md:text-sm text-brand font-medium mt-1">
                        Founding monthly rate locked-in for 12 months.
                      </p>
                    )}
                  </div>

                  {/* Setup Fee */}
                  <div className="mt-3 py-2 px-3 rounded-xl bg-surface-2/20 border border-border text-sm sm:text-base text-main">
                    <span className="text-main font-semibold">
                      One-time setup fee:{" "}
                    </span>
                    {!FOUNDING_MODE_DEACTIVE ? (
                      <>
                        <span className="line-through text-muted mr-1 font-semibold">
                          {plan.regularSetup}
                        </span>
                        <b className="text-red-500 font-bold">
                          {plan.foundingSetup}
                        </b>
                      </>
                    ) : (
                      <b className="text-main font-bold">
                        {plan.regularSetup}
                      </b>
                    )}
                    <span className="text-main/85 text-xs md:text-sm block mt-0.5 leading-snug">
                      Covers a new dedicated local number, business knowledge
                      setup, integration with all your lead sources & CRM, AI
                      training, configuration of call flows & personalized
                      workflows. Includes up to <b>50 test conversations</b> to
                      review the AI front desk before going live.
                    </span>
                  </div>
                </div>

                {/* Plain-English Features Checklist */}
                <div className="space-y-4.5 my-4 border-t border-border pt-4 pb-2 text-xs sm:text-sm text-main">
                  {/* Standard Included Options */}
                  {includedFeatures.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <div
                        key={feature.name}
                        className="flex items-start gap-2.5"
                      >
                        <Icon className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-main">
                            {feature.name}
                          </span>
                          <span className="text-xs text-muted block">
                            {feature.description}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Clear Overage Terms */}
                  <div className="pt-4.5 border-t border-border text-xs md:text-sm text-main/90 space-y-1">
                    {/* Primary Focus: Bookings */}
                    <div className="flex items-start gap-2.5 px-3.5 py-1.5 rounded-xl bg-brand/5 border border-brand/15 mb-3">
                      <Calendar className="w-4 h-4 text-brand shrink-0 mt-1.25" />
                      <div>
                        <span className="font-bold text-main text-sm sm:text-base">
                          Up to {plan.bookings} bookings / month
                        </span>
                        <span className="text-xs text-muted block">
                          Scheduled directly onto your calendar & CRM.
                        </span>
                        <span className="text-xs text-muted block">
                          Includes up to <b>{plan.convos} conversations</b>{" "}
                          across calls, texts, and messaging.
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span>Extra booking</span>
                      <b className="text-main font-semibold">
                        {plan.extraBookingPrice}/booking
                      </b>
                    </div>
                    <div className="flex justify-between">
                      <span>Extra conversation (past {plan.convos})</span>
                      <b className="text-main font-semibold">
                        {plan.extraConvoPrice}/unit
                      </b>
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
                  Get started with {plan.name} (
                  {FOUNDING_MODE_DEACTIVE
                    ? plan.regularPrice
                    : plan.foundingPrice}
                  /mo)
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

        {/* Zero Risk Commitment */}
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
                Zero Risk Commitment
              </p>
              <p className="text-base sm:text-lg text-main font-medium leading-tight mt-1">
                Every plan includes 99% uptime, weekly performance reports,
                dedicated support, and month-to-month billing. If you're ever
                unsatisfied, you can cancel anytime with zero penalties.{" "}
                <Link
                  href="/legal/terms-of-service#service-levels"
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
              Only two overage fees exist. No per-minute phone charges and no
              hidden fees.
            </p>

            {/* 3 Clean Rate Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="p-4 bg-bg/70 border border-border/80 rounded-2xl">
                <div className="text-xs sm:text-sm text-muted font-medium">
                  Extra bookings
                </div>
                <div className="text-2xl font-serif font-bold text-main mt-1">
                  $10 – $15
                </div>
                <p className="text-xs text-muted mt-1">
                  $15 on Launch, $12.50 on Scale, $10 on Growth
                </p>
              </div>

              <div className="p-4 bg-bg/70 border border-border/80 rounded-2xl">
                <div className="text-xs sm:text-sm text-muted font-medium">
                  Extra conversations
                </div>
                <div className="text-2xl font-serif font-bold text-main mt-1">
                  $2 – $3
                </div>
                <p className="text-xs text-muted mt-1">
                  $3 on Launch, $2.50 on Scale, $2 on Growth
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
          <div className="flex flex-col gap-4 pt-4 border-t border-border/70 text-left">
            <div className="p-4 rounded-xl bg-surface-2/40 border border-border/60">
              <div className="flex items-center gap-1.5 font-bold text-main text-sm sm:text-base mb-1">
                <HelpCircle className="w-4 h-4 text-brand shrink-0" />
                What counts as a booking?
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                A booking is a confirmed appointment on your calendar with a
                customer name, phone number, and scheduled time. Someone who
                calls to ask questions and hangs up without scheduling does not
                count against your plan.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface-2/40 border border-border/60">
              <div className="flex items-center gap-1.5 font-bold text-main text-sm sm:text-base mb-1.5">
                <HelpCircle className="w-4 h-4 text-brand shrink-0" />
                What counts as a conversation?
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed mb-3">
                A conversation is simply one complete interaction between the AI
                and an actual human customer, whether inbound (they reach out to
                you) or outbound (the AI reaches out to them).
              </p>
              <div className="space-y-2 text-xs sm:text-sm text-muted">
                <p>
                  <strong className="text-main font-semibold">
                    A Phone Call:
                  </strong>{" "}
                  A customer calls your business to ask about prices. The AI
                  picks up, answers their questions, and schedules a time for an
                  estimate. When they hang up, that counts as 1 conversation.
                </p>
                <p>
                  <strong className="text-main font-semibold">
                    A Text or WhatsApp Chat:
                  </strong>{" "}
                  A homeowner texts your business asking if you are available
                  this weekend. The AI texts back and forth a few times to get
                  their address and book the job. That entire back-and-forth
                  session counts as 1 conversation.
                </p>
                <p>
                  <strong className="text-main font-semibold">
                    A Fast Follow-Up:
                  </strong>{" "}
                  A potential client submits a contact form on your website.
                  Within seconds, the AI calls or texts them to qualify the
                  lead. That outreach is 1 conversation.
                </p>
              </div>
            </div>
          </div>

          {/* Eligibility & Coverage Box */}
          <div className="p-5 rounded-2xl bg-bg/70 border border-border/80 text-left flex flex-col gap-3">
            <div>
              <p className="flex items-center gap-1.5 font-bold text-main text-sm sm:text-base mb-1">
                <MapPin className="w-4 h-4 text-brand shrink-0" />
                Built for local service businesses.
              </p>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Zero Headache is built for local service businesses with{" "}
                <b className="text-main">
                  25 or fewer employees or technicians
                </b>
                . We exclusively service businesses located in the{" "}
                <b className="text-main">
                  United States, Canada, United Kingdom, Australia, Ireland, and
                  South Africa
                </b>
                . To know more{" "}
                <Link
                  href="/book-a-call"
                  target="_blank"
                  className="underline font-semibold hover:text-brand inline-flex items-center gap-1"
                >
                  book a discovery call
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
