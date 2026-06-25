"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ShieldCheck, CreditCard, Sparkles, Loader2, ArrowRight } from "lucide-react";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";

const plans = [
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
  },
];

function CheckoutForm() {
  const searchParams = useSearchParams();
  const [selectedPlanId, setSelectedPlanId] = useState("scale");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const planParam = searchParams.get("plan");
    if (planParam && plans.some((p) => p.id === planParam.toLowerCase())) {
      setSelectedPlanId(planParam.toLowerCase());
    }
  }, [searchParams]);

  const activePlan = plans.find((p) => p.id === selectedPlanId) || plans[1];

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate redirection to Dodo Payments checkout
    setTimeout(() => {
      window.location.href = "/thank-you/checkout";
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Plan Selector Sidebar */}
      <div className="lg:col-span-8 space-y-6">
        <div className="space-y-4 text-left">
          <h2 className="text-2xl font-serif font-bold text-main">Select Your Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlanId(plan.id)}
                className={`p-5 rounded-2xl border text-left flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                  selectedPlanId === plan.id
                    ? "bg-brand/5 border-brand ring-1 ring-brand shadow-xs"
                    : "bg-surface border-border hover:bg-surface-2/30"
                }`}
              >
                <div>
                  <h3 className="font-serif font-bold text-lg text-main">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-2xl font-serif font-bold text-main">{plan.price}</span>
                    <span className="text-xs text-muted">/mo</span>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-border/60 text-xs text-muted">
                  Setup: <span className="font-semibold text-main">{plan.setup}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Client details form */}
        <form onSubmit={handleCheckout} className="bg-surface border border-border p-6 md:p-8 rounded-3xl text-left space-y-4">
          <h2 className="text-2xl font-serif font-bold text-main">Billing Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold text-muted mb-1 uppercase tracking-wider">Full Name</label>
              <input
                type="text"
                id="fullName"
                required
                className="w-full bg-surface-2/40 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand"
                placeholder="Alap Putatunda"
              />
            </div>
            <div>
              <label htmlFor="companyName" className="block text-xs font-semibold text-muted mb-1 uppercase tracking-wider">Company Name</label>
              <input
                type="text"
                id="companyName"
                required
                className="w-full bg-surface-2/40 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand"
                placeholder="Scale with Alap"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-muted mb-1 uppercase tracking-wider">Business Email</label>
              <input
                type="email"
                id="email"
                required
                className="w-full bg-surface-2/40 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand"
                placeholder="hi@scalewithalap.com"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-muted mb-1 uppercase tracking-wider">Business Phone</label>
              <input
                type="tel"
                id="phone"
                required
                className="w-full bg-surface-2/40 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-md py-4 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-md cursor-pointer disabled:bg-brand/60"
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
            <p className="text-[10px] text-muted text-center mt-3 leading-relaxed">
              By continuing you agree to our <a href="/legal/terms" className="underline hover:text-brand">Terms of Service</a>, <a href="/legal/privacy" className="underline hover:text-brand">Privacy Policy</a>, and <a href="/legal/sla" className="underline hover:text-brand">SLA Terms</a>.
            </p>
          </div>
        </form>
      </div>

      {/* Summary card */}
      <div className="lg:col-span-4 bg-surface border border-border p-6 rounded-3xl shadow-xs text-left lg:sticky lg:top-28 space-y-6">
        <div>
          <span className="text-xs font-sans font-bold text-muted uppercase tracking-widest block mb-1">Plan Summary</span>
          <h3 className="text-2xl font-serif font-bold text-main">{activePlan.name} Plan</h3>
        </div>

        <div className="space-y-3.5 text-sm border-y border-border py-4 font-medium text-muted">
          <div className="flex justify-between items-center">
            <span>Booked appointments</span>
            <span className="text-main font-bold">Max. {activePlan.bookings} /mo</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Conversations included</span>
            <span className="text-main font-bold">Max. {activePlan.convos} /mo</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Locations</span>
            <span className="text-main font-bold">Up to {activePlan.locations}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Lead sources</span>
            <span className="text-main font-bold">Up to {activePlan.sources}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>CRM integrations</span>
            <span className="text-main font-bold">Up to {activePlan.crms} + Google Sheets*</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Concurrent call lines</span>
            <span className="text-main font-bold">Max. {activePlan.calls}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Supported languages</span>
            <span className="text-main font-bold">75+</span>
          </div>
          <div className="text-[10px] text-muted italic text-right mt-1">
            *Google Sheets fallback CRM included free
          </div>
        </div>

        <div className="space-y-2.5 font-medium text-sm">
          <div className="flex justify-between items-center">
            <span className="text-muted">Monthly Subscription</span>
            <span className="text-main font-bold text-base">{activePlan.price}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted">One-time Setup Fee</span>
            <span className="text-main font-bold text-base">{activePlan.setup}</span>
          </div>
        </div>

        <div className="p-4 bg-surface-2/60 border border-border rounded-xl space-y-3 text-xs text-muted">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-success" />
            <span className="font-semibold">SLA-backed from day one</span>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-success" />
            <span className="font-semibold">Secure checkout via Dodo Payments</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-success" />
            <span className="font-semibold">Onboarding starts immediately</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 flex flex-col w-full relative pt-28">
        <div className="absolute inset-0 z-0 pointer-events-none bg-grid-pattern opacity-[0.2]" />

        <section className="relative z-10 py-16 md:py-24 max-w-6xl mx-auto px-4 w-full">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 bg-brand/5 px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-widest text-brand border border-brand/10">
              Get Started Now
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-main mt-4 leading-tight">
              Start filling your calendar
            </h1>
            <p className="text-lg text-muted mt-3 font-medium">
              Pick your plan. Live in days. SLA-backed from day one.
            </p>
          </div>

          <Suspense fallback={<div className="text-center py-12">Loading checkout configurations...</div>}>
            <CheckoutForm />
          </Suspense>
        </section>
      </main>

      <Footer />
    </>
  );
}
