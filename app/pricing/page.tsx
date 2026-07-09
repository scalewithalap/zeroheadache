"use client";

import React, { useState } from "react";
import {
  Search,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Star,
  ArrowDown,
} from "lucide-react";
import Pricing from "@/components/pricing";
import { motion } from "motion/react";
import Link from "next/link";
import { pricingFaqs } from "@/lib/faqs";
import TestimonialsSection from "@/components/testimonials";
import FaqAccordion from "@/components/faq/accordion";

export default function PricingPage() {
  const [faqSearchQuery, setFaqSearchQuery] = useState("");

  const filteredFaqs = pricingFaqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(faqSearchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(faqSearchQuery.toLowerCase()),
  );

  return (
    <main className="flex-1 flex flex-col w-full relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-bg">
        {/* Background Gradients & Grid */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full bg-accent-3/40 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[20%] right-[-30%] w-[85%] h-[85%] rounded-full bg-accent-2/30 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-20%] left-[0%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto px-2 w-full z-10 flex flex-col items-center justify-center gap-16 py-12">
          <div className="w-full flex flex-col items-center text-center max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-brand">
                Transparent Pricing
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight"
            >
              Outcome-based Pricing. <br />
              <span className="text-gradient-underline">
                Built for ROI.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-muted mb-6 font-medium mx-auto max-w-4xl"
            >
              Instead of charging for raw usage, token consumption, or software
              seats, Zero Headache operates purely on an outcome-based model.
              You pay for qualified engagements.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mb-6 mx-auto"
            >
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
              >
                View Plans
                <ArrowDown className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>

            {/* Trust Strip: Guarantee + ROI Quote */}
            <div className="w-full border-t border-border pt-8 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start text-center">
                {/* Item 1: Guarantee */}
                <div className="flex flex-col items-center space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <div className="p-1 bg-brand/10 text-brand rounded-md">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-sans font-bold uppercase tracking-wider text-brand">
                      Month-to-Month SLA
                    </span>
                  </div>
                  <p className="text-md text-muted font-medium max-w-xs">
                    No hidden fees. Cancel anytime. Pay only for qualified
                    outcomes.
                  </p>
                </div>

                {/* Item 2: Customer Proof */}
                <div className="flex flex-col items-center space-y-1.5 md:border-l border-border pt-6 md:pt-0 md:px-8">
                  <div className="flex items-center gap-1">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-amber-500 text-amber-500"
                        />
                      ))}
                    </div>
                    <span className="text-sm font-sans font-bold text-main ml-0.5">
                      Sarah J. (Plumbing Business)
                    </span>
                  </div>
                  <p className="text-md text-muted font-medium italic max-w-sm">
                    "The pricing model is a no-brainer. They paid for themselves
                    in the first 48 hours."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <Pricing />

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection />

      {/* FAQs Section */}
      <section className="relative bg-surface z-10 py-12 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl mx-auto mb-6" id="pricing-faq">
          <div className="text-center max-w-4xl mx-auto mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
                Pricing FAQs
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl md:text-6xl font-serif text-main mb-2 md:mb-4 leading-none"
            >
              Questions regarding{" "}
              <span className="text-gradient-underline">
                Pricing & Billing.
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-5xl"
            >
              Everything you need to know about limits, extra volumes, billing,
              and setup fees. We explain exactly how we calculate your bill so
              you never see a surprise charge.
            </motion.p>

            {/* Search bar */}
            <div className="relative mt-5 max-w-md mx-auto">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-muted">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search pricing & billing related questions..."
                value={faqSearchQuery}
                onChange={(e) => setFaqSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-bg/70 border border-border rounded-full text-sm text-main placeholder-muted focus:outline-hidden focus:border-brand transition-colors duration-200"
              />
            </div>
          </div>

          {filteredFaqs.length > 0 ? (
            <div className="space-y-6">
              <FaqAccordion faqs={filteredFaqs} />
              <div className="text-center mt-8">
                <Link
                  href="/faq#pricing-billing"
                  className="inline-flex items-center gap-2 text-brand font-semibold hover:underline"
                >
                  See all pricing FAQs
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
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
      </section>
    </main>
  );
}
