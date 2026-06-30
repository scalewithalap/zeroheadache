"use client";

import React, { useState, useEffect, Suspense, useRef } from "react";
import { useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  CreditCard,
  Sparkles,
  Loader2,
  ArrowRight,
  Plus,
  Minus,
  Search,
  HelpCircle,
  CheckCircle,
  Building2,
  Percent,
} from "lucide-react";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "motion/react";

interface Plan {
  id: string;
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

const plans: Plan[] = [
  {
    id: "launch",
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
    id: "scale",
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
    id: "growth",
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

interface FaqItem {
  question: string;
  answer: string;
}

const pricingFaqs: FaqItem[] = [
  {
    question: "What is included in the one-time setup fee?",
    answer:
      "The setup fee covers the end-to-end design, training, and deployment of your custom AI agents. SWA engineers build qualification playbooks, map CRM integrations, set up telephony trunk lines, construct webhook routing, and perform real-world testing. Typically, you go live and sync with your systems within 3 to 7 days.",
  },
  {
    question: "What is a 'booked appointment' vs. a 'conversation'?",
    answer:
      "A conversation is any multi-message back-and-forth session with a lead (whether via voice, SMS, email, or DM). A booked appointment is when the AI agent successfully qualifies that lead and places an active schedule entry on your connected calendar tool (like Cal.com, Google Calendar, or custom CRM schedulers).",
  },
  {
    question: "What happens if I go over my monthly plan limits?",
    answer:
      "All allotments are shared dynamically. If your account exceeds its monthly volume, your service continues seamlessly. Overage traffic is billed at a flat rate of $10 per extra booked appointment and $2.50 per conversation, which is added to your next monthly billing cycle. No hidden multipliers.",
  },
  {
    question: "Are there any hidden fees, token costs, or per-minute charges?",
    answer:
      "No. SWA uses an outcome-based model. You never pay for raw AI tokens, per-minute call durations, SMS segments, phone number rentals, or platform licensing fees. Everything is bundled into your monthly subscription price.",
  },
  {
    question: "How do concurrent call lines work, and can I add more?",
    answer:
      "Concurrency is the number of active phone lines SWA can process at the exact same second. A plan with 10 concurrent lines can talk to 10 customers on the phone simultaneously. If an 11th caller calls, they will experience a queue or fallback voicemail/callback. You can scale your capacity by adding lines for $15 / line / month.",
  },
  {
    question: "Do you support custom CRM integrations or database setups?",
    answer:
      "Every plan comes with a free Google Sheets fallback. SWA natively supports major CRMs (ServiceTitan, Jobber, HubSpot, Salesforce, Zoho, Pipedrive, GoHighLevel, etc.). If you operate a custom CRM or legacy database, our team can construct custom webhook integrations starting at $495 one-time.",
  },
  {
    question: "Can I upgrade, downgrade, or cancel my plan anytime?",
    answer:
      "Yes. You can scale your subscription up or down at the end of any billing cycle. Cancellations require a 30-day notice prior to your next renewal date. Setup fees are non-refundable as they cover custom developer configurations.",
  },
  {
    question: "What is your response speed SLA guarantee?",
    answer:
      "We guarantee SWA answers your leads in under 60 seconds, 24/7/365. If we fall below this standard, your next month of service is completely free. *SLA applies as long as a concurrent call line is available; during bursts exceeding your concurrency, calls are queued and SLA applies post-queue.",
  },
];

function PricingPageContent() {
  const searchParams = useSearchParams();
  const checkoutSectionRef = useRef<HTMLDivElement>(null);

  const [selectedPlanId, setSelectedPlanId] = useState("scale");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [faqSearchQuery, setFaqSearchQuery] = useState("");

  useEffect(() => {
    const planParam = searchParams.get("plan");
    if (planParam && plans.some((p) => p.id === planParam.toLowerCase())) {
      setSelectedPlanId(planParam.toLowerCase());
    }
  }, [searchParams]);

  const activePlan = plans.find((p) => p.id === selectedPlanId) || plans[1];

  const handleSelectPlan = (planId: string) => {
    setSelectedPlanId(planId);
    setTimeout(() => {
      checkoutSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 100);
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      window.location.href = `/thank-you/checkout?plan=${selectedPlanId}`;
    }, 1500);
  };

  const filteredFaqs = pricingFaqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(faqSearchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(faqSearchQuery.toLowerCase()),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 w-full">
      {/* 1. Hero Title */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
        <span className="inline-flex items-center gap-1.5 bg-brand/5 px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-widest text-brand border border-brand/10 mb-4 animate-fade-in">
          ★ Transparent Outcomes
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-main leading-tight tracking-tight">
          Outcome-based Pricing. <br />
          <span className="italic text-gradient">Built for positive ROI.</span>
        </h1>
        <p className="text-base md:text-lg text-muted mt-4 font-medium leading-relaxed max-w-2xl mx-auto">
          No hidden minutes, no token calculations, and no platform fees. Select
          your plan, enter your details, and activate your custom AI agent
          pipeline.
        </p>
      </div>

      {/* 2. Interactive Plans Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20">
        {plans.map((plan) => {
          const isSelected = selectedPlanId === plan.id;
          return (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 border flex flex-col justify-between relative transition-all duration-300 ${
                isSelected
                  ? "bg-surface border-brand shadow-lg ring-2 ring-brand/50 scale-[1.01]"
                  : "bg-surface-2/40 border-border hover:border-brand/40 shadow-xs hover:shadow-md"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand text-white text-[10px] font-sans font-bold tracking-widest uppercase px-4 py-1 rounded-full shadow-sm z-10">
                  ★ Recommended
                </span>
              )}

              <div>
                <div className="text-left mb-6">
                  <h3 className="text-2xl font-serif text-main font-bold mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mt-3">
                    <span className="text-4xl md:text-5xl font-serif font-bold text-main">
                      {plan.price}
                    </span>
                    <span className="text-sm text-muted">/ month</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border/80 text-left">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand bg-brand/10 border border-brand/20 px-2.5 py-1 rounded-full">
                      <Sparkles className="w-3 h-3" />
                      One-time setup: {plan.setup}
                    </span>
                  </div>
                </div>

                <div className="space-y-3.5 my-4 border-t border-border/80 py-6 text-sm text-main">
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Booked appointments / mo</span>
                    <span className="font-sans font-bold text-brand bg-brand/10 px-2 py-0.5 rounded">
                      Max. {plan.bookings}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Conversations / mo</span>
                    <span className="font-sans font-semibold">
                      Max. {plan.convos}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Locations included</span>
                    <span className="font-sans font-semibold">
                      {plan.locations}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Lead sources</span>
                    <span className="font-sans font-semibold">
                      Up to {plan.sources}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">CRM integrations</span>
                    <span className="font-sans font-semibold">
                      Up to {plan.crms} + Google Sheets*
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

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-200 text-center cursor-pointer ${
                    isSelected
                      ? "bg-brand text-white hover:bg-brand/90 shadow-md"
                      : "bg-surface border border-border text-main hover:bg-surface-2"
                  }`}
                >
                  {isSelected ? "Selected Plan" : `Choose ${plan.name}`}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Add-ons & Overages / Enterprise Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-20">
        {/* Add-ons List */}
        <div className="border border-border bg-surface p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-serif text-main font-semibold mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand" /> Add-ons & Capacity
              Boosts
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-surface-2/40 border border-border/60 rounded-xl">
                <div className="font-semibold text-main">Extra Location</div>
                <div className="text-brand font-sans font-bold mt-1">
                  $995{" "}
                  <span className="text-xs text-muted font-normal">
                    one-time
                  </span>
                </div>
              </div>
              <div className="p-4 bg-surface-2/40 border border-border/60 rounded-xl">
                <div className="font-semibold text-main">Extra Lead Source</div>
                <div className="text-brand font-sans font-bold mt-1">
                  $195{" "}
                  <span className="text-xs text-muted font-normal">
                    one-time
                  </span>
                </div>
              </div>
              <div className="p-4 bg-surface-2/40 border border-border/60 rounded-xl">
                <div className="font-semibold text-main">
                  Extra CRM Integration
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $495{" "}
                  <span className="text-xs text-muted font-normal">
                    one-time
                  </span>
                </div>
              </div>
              <div className="p-4 bg-surface-2/40 border border-border/60 rounded-xl">
                <div className="font-semibold text-main">
                  Concurrent Call Line
                </div>
                <div className="text-brand font-sans font-bold mt-1">
                  $15{" "}
                  <span className="text-xs text-muted font-normal">
                    / line / mo
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 text-xs text-muted leading-relaxed font-medium border-t border-border/60 pt-4 flex items-center gap-2">
            <Percent className="w-4 h-4 text-brand shrink-0" />
            <span>
              Over-limit usage: $10 / extra booked appointment · $2.50 / extra
              conversation.
            </span>
          </div>
        </div>

        {/* Enterprise Card */}
        <div className="border border-border bg-surface p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-serif text-main font-semibold mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-brand" /> Enterprise & Large
              Franchise
            </h3>
            <p className="text-sm text-muted leading-relaxed font-medium mb-6">
              Do you operate a franchise network, home healthcare network, medical group, or
              multi-state service brand with custom requirements? SWA supports
              bespoke integrations, dedicated telephony compliance, and volume
              scaling.
            </p>
            <ul className="space-y-3 text-sm text-main mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-brand shrink-0" />
                <span>Signed HIPAA Business Associate Agreements (BAA)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-brand shrink-0" />
                <span>Unified billing consoles & multi-account controls</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-brand shrink-0" />
                <span>
                  Strict zero-data-retention options for high-security firms
                </span>
              </li>
            </ul>
          </div>
          <div>
            <span className="w-full inline-flex items-center justify-center gap-2 bg-main text-bg font-semibold text-sm px-6 py-3.5 rounded-full hover:opacity-90 transition-all duration-200 cursor-pointer">
              Coming Soon! We're Working On It...
            </span>
          </div>
        </div>
      </div>

      {/* 4. Integrated Secure Checkout Section */}
      <div
        ref={checkoutSectionRef}
        className="bg-surface-2/20 border border-border p-6 md:p-12 rounded-3xl mb-20 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Checkout Form */}
          <div className="lg:col-span-8 text-left">
            <h2 className="text-3xl font-serif font-bold text-main mb-2">
              Secure Setup Activation
            </h2>
            <p className="text-sm text-muted mb-8 font-medium">
              You've chosen the{" "}
              <span className="text-brand font-semibold">
                {activePlan.name}
              </span>{" "}
              plan. Complete the billing form below to initiate agent
              onboarding.
            </p>

            <form onSubmit={handleCheckout} className="space-y-5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-wider"
                  >
                    Contact Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    required
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand text-main"
                    placeholder="Alap Putatunda"
                  />
                </div>
                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-wider"
                  >
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    required
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand text-main"
                    placeholder="Scale with Alap"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-wider"
                  >
                    Business Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand text-main"
                    placeholder="hi@scalewithalap.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold text-muted mb-1.5 uppercase tracking-wider"
                  >
                    Business Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand text-main"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-sm px-8 py-4 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-md cursor-pointer disabled:bg-brand/60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Connecting to secure checkout...
                    </>
                  ) : (
                    <>
                      Continue to secure checkout
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-[10px] text-muted mt-3 leading-relaxed">
                  By continuing, you agree to our{" "}
                  <a
                    href="/legal/terms-of-service"
                    className="underline hover:text-brand"
                  >
                    Terms of Service
                  </a>
                  ,{" "}
                  <a
                    href="/legal/privacy-policy"
                    className="underline hover:text-brand"
                  >
                    Privacy Policy
                  </a>
                  , and{" "}
                  <a
                    href="/legal/sla-terms"
                    className="underline hover:text-brand"
                  >
                    SLA Terms
                  </a>
                  .
                </p>
              </div>
            </form>
          </div>

          {/* Right summary card */}
          <div className="lg:col-span-4 bg-surface border border-border p-6 rounded-2xl shadow-xs text-left space-y-6">
            <div>
              <span className="text-[10px] font-sans font-bold text-muted uppercase tracking-widest block mb-1">
                Order Summary
              </span>
              <h3 className="text-xl font-serif font-bold text-main">
                {activePlan.name} Plan
              </h3>
            </div>

            <div className="space-y-3 text-xs border-y border-border py-4 font-medium text-muted">
              <div className="flex justify-between items-center">
                <span>Booked appointments</span>
                <span className="text-main font-bold">
                  Max. {activePlan.bookings} /mo
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Conversations included</span>
                <span className="text-main font-bold">
                  Max. {activePlan.convos} /mo
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>CRM integration</span>
                <span className="text-main font-bold">
                  Up to {activePlan.crms} + Google Sheets*
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Call concurrency lines</span>
                <span className="text-main font-bold">
                  {activePlan.calls} Lines
                </span>
              </div>
            </div>

            <div className="space-y-2 font-medium text-xs">
              <div className="flex justify-between items-center">
                <span className="text-muted">Monthly billing</span>
                <span className="text-main font-bold text-sm">
                  {activePlan.price}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted">One-time setup</span>
                <span className="text-main font-bold text-sm">
                  {activePlan.setup}
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-surface-2/60 border border-border rounded-xl space-y-2.5 text-[11px] text-muted">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-success shrink-0" />
                <span className="font-semibold">SLA-backed from day one</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-3.5 h-3.5 text-success shrink-0" />
                <span className="font-semibold">
                  Secure checkout via Dodo Payments
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-success shrink-0" />
                <span className="font-semibold">
                  Setup phase begins immediately
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. FAQs Accordion */}
      <div className="max-w-4xl mx-auto mb-16" id="pricing-faq">
        <div className="text-center mb-8">
          <span className="text-xs font-sans uppercase tracking-widest text-brand mb-2.5 block">
            PRICING FAQS
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-main mb-2 leading-tight">
            Pricing & Contract{" "}
            <span className="italic text-gradient">Questions.</span>
          </h2>
          <p className="text-sm md:text-base text-muted font-medium max-w-2xl mx-auto">
            Everything you need to know about limits, extra volumes, billing,
            and setup fees.
          </p>

          <div className="relative mt-6 max-w-md mx-auto">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-muted">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search pricing questions..."
              value={faqSearchQuery}
              onChange={(e) => setFaqSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-surface-2/40 border border-border rounded-full text-xs text-main placeholder-muted focus:outline-none focus:border-brand transition-colors duration-200"
            />
          </div>
        </div>

        {filteredFaqs.length > 0 ? (
          <div className="space-y-4 text-left">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="border border-border rounded-xl bg-surface overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center p-5 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-main group-hover:text-brand transition-colors duration-200">
                      {faq.question}
                    </span>
                    <div className="p-1 rounded-full bg-surface-2 border border-border ml-4 shrink-0 text-main">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                      >
                        <div className="px-5 pb-5 text-sm text-muted leading-relaxed font-medium border-t border-border/60 pt-3">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 border border-dashed border-border rounded-2xl">
            <HelpCircle className="w-8 h-8 text-muted mx-auto mb-3" />
            <p className="text-sm text-muted">
              No matching FAQ found for "{faqSearchQuery}".
            </p>
          </div>
        )}
      </div>

      <div className="text-center text-xs text-muted mb-16 italic border-t border-border/50 pt-6">
        *All allotments are shared dynamically across active locations. Platform
        setup requires 3-7 days.
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 flex flex-col w-full relative pt-28 bg-bg">
        <div className="absolute inset-0 z-0 pointer-events-none bg-grid-pattern opacity-[0.2]" />

        <section className="relative z-10 py-12 max-w-7xl mx-auto px-4 w-full">
          <Suspense
            fallback={
              <div className="text-center py-20 flex flex-col items-center justify-center">
                <Loader2 className="w-8 h-8 text-brand animate-spin mb-4" />
                <p className="text-muted font-medium text-sm">
                  Loading pricing options...
                </p>
              </div>
            }
          >
            <PricingPageContent />
          </Suspense>
        </section>
      </main>

      <Footer />
    </>
  );
}
