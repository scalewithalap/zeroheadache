"use client";

import React, { useState } from "react";
import {
  Plus,
  Minus,
  Search,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Star,
  ArrowDown,
} from "lucide-react";
import Pricing from "@/components/pricing/Pricing";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { pricingFaqs } from "@/lib/faqs";

export default function PricingPage() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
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
            <div className="text-muted flex items-center animate-fade-in-up mb-14 max-w-fit mx-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 23 37"
                className="-mr-2 size-10 stroke-1 md:-mr-3 md:size-13"
              >
                <path
                  fill="#B6B7BA"
                  d="M17.047 36.286c4.22 1.634 5.936.086 5.936-.891-1.495-.126-5.067-.331-5.936.891M11.69 34.95a5.485 5.485 0 0 0 7.083-.497c-1.44-.4-5.372-.874-7.083.497m7.139-3.176c-.16 2.033 1.922 3.176 4.17 3.341-.41-2.045-2.509-2.958-4.17-3.341M14.798 29.9c-.238.869.089 3.228 3.323 4.164-.139-1.593-.986-3.667-3.323-4.164m-6.413 2.365a5.005 5.005 0 0 0 6.385.571c-1.296-.668-4.408-1.57-6.385-.571m3.417-4.706c-.443.856-.537 3.295 2.326 4.763.166-1.57-.465-4.255-2.326-4.763m-7.083.948a4.4 4.4 0 0 0 2.657 2.217 4.24 4.24 0 0 0 3.39-.44c-1.805-1.697-4.685-2.348-6.047-1.777m4.28-4.547c-1.284 2.24.073 4.798 1.485 5.849.628-2.082.052-4.351-1.484-5.849zm-6.662-.097c-.155 3.479 3.478 3.29 5.184 3.313-.537-.731-3.522-3.381-5.184-3.313m4.48-3.25c-.675.743-1.688 3.599.555 5.929.703-1.685.857-4.272-.555-5.929M.433 19.071c-.116 2.81 2.249 4.232 4.53 4.21-.686-1.354-2.52-3.964-4.53-4.21m4.785-1.936c-1.512.89-1.34 3.764-.448 5.26 1.002-1.393 1.75-3.124.448-5.26M.333 14.502c-.748 2.559 1.45 4.29 2.769 4.438-.338-1.222-.781-3.387-2.77-4.438zm4.607-.851c-1.667.835-2.457 2.832-1.833 4.632 1.163-.937 2.564-2.919 1.833-4.632M.255 10.555c-1.03 3.113 1.335 4.13 2.215 4.38-.105-1.324-.947-3.963-2.215-4.38m4.619-.817c-.676.195-2.603 1.777-2.254 4.61 1.268-.714 2.808-2.074 2.254-4.61m-3.921-3.9c-1.152 3.826.77 5.397 1.401 5.71-.1-1.21-.222-4.037-1.401-5.71m4.264.096c-1.207.337-2.73 2.553-2.658 4.684 1.196-.548 2.985-2.827 2.658-4.684M4.857 0C2.055 2.896 1.662 5.18 2.481 7.996 3.75 6.854 4.763 3.427 4.857 0"
                />
              </svg>
              <h3 className="text-sm leading-tight font-semibold md:text-3xl font-serif">
                <span className="text-main">Transparent Pricing</span>
              </h3>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 23 37"
                className="-ml-2 size-10 stroke-1 md:-mr-3 md:size-13"
              >
                <path
                  fill="#B6B7BA"
                  d="M5.953 36.286c-4.22 1.634-5.936.086-5.936-.891 1.495-.126 5.067-.331 5.936.891m5.356-1.336a5.485 5.485 0 0 1-7.083-.497c1.44-.4 5.372-.874 7.083.497M4.17 31.774c.16 2.033-1.922 3.176-4.17 3.341.41-2.045 2.509-2.958 4.17-3.341M8.202 29.9c.238.869-.089 3.228-3.323 4.164.139-1.593.986-3.667 3.323-4.164m6.413 2.365a5.005 5.005 0 0 1-6.385.571c1.296-.668 4.408-1.57 6.385-.571m-3.417-4.706c.443.856.537 3.295-2.326 4.763-.166-1.57.465-4.255 2.326-4.763m7.083.948a4.39 4.39 0 0 1-2.657 2.217 4.24 4.24 0 0 1-3.39-.44c1.805-1.697 4.685-2.348 6.047-1.777m-4.28-4.547c1.284 2.24-.073 4.798-1.485 5.849-.628-2.082-.051-4.351 1.485-5.849m6.662-.097c.155 3.479-3.478 3.29-5.184 3.313.537-.731 3.522-3.381 5.184-3.313m-4.48-3.25c.675.743 1.688 3.599-.555 5.929-.703-1.685-.857-4.272.555-5.929m6.385-1.542c.116 2.81-2.249 4.232-4.53 4.21.686-1.354 2.52-3.964 4.53-4.21m-4.785-1.936c1.512.89 1.34 3.764.448 5.26-1.002-1.393-1.75-3.124-.448-5.26m4.884-2.633c.748 2.559-1.45 4.29-2.769 4.438.338-1.222.78-3.387 2.769-4.438m-4.607-.851c1.667.835 2.457 2.832 1.833 4.632-1.163-.937-2.564-2.919-1.833-4.632m4.685-3.096c1.03 3.113-1.335 4.13-2.215 4.38.105-1.324.947-3.963 2.215-4.38m-4.619-.817c.676.195 2.603 1.777 2.254 4.61-1.268-.714-2.808-2.074-2.254-4.61m3.921-3.9c1.152 3.826-.77 5.397-1.401 5.71-.1-1.21-.222-4.037 1.401-5.71m-4.264.096c1.207.337 2.73 2.553 2.658 4.684-1.196-.548-2.985-2.827-2.658-4.684M18.143 0c2.802 2.896 3.195 5.18 2.376 7.996C19.25 6.854 18.237 3.427 18.143 0"
                />
              </svg>
            </div>

            <h1 className="italic text-5xl md:text-7xl lg:text-8xl font-serif text-main leading-[1.08] tracking-tight mb-6">
              Outcome-based Pricing.
              <br />
              <span className="text-gradient">Built for ROI.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted leading-relaxed mb-6 font-medium mx-auto">
              Instead of charging for raw usage, token consumption, or software
              seats, Scale with Alap operates purely on an outcome-based model.
              You pay for qualified engagements.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mb-6 mx-auto">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
              >
                View Plans
                <ArrowDown className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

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

      <Pricing hideHeader={true} />

      {/* FAQs Accordion Section */}
      <section className="relative bg-surface z-10 py-12 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl mx-auto mb-16" id="pricing-faq">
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
              className="italic text-4xl md:text-6xl font-serif text-main mb-3 leading-16"
            >
              Pricing & Contract
              <span className="text-gradient-underline"> Questions.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-base md:text-lg text-muted leading-snug font-medium mx-auto px-4"
            >
              Everything you need to know about limits, extra volumes, billing,
              and setup fees.
            </motion.p>

            {/* Search bar */}
            <div className="relative mt-5 max-w-md mx-auto">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-muted">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search pricing questions..."
                value={faqSearchQuery}
                onChange={(e) => setFaqSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-surface-2/40 border border-border rounded-full text-sm text-main placeholder-muted focus:outline-hidden focus:border-brand transition-colors duration-200"
              />
            </div>
          </div>

          {filteredFaqs.length > 0 ? (
            <div className="space-y-6">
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

        <div className="text-center text-xs text-muted mb-16 italic border-t border-border/50 pt-6">
          *All allotments are shared dynamically across active locations.
          Platform setup requires 3-7 days.
        </div>
      </section>
    </main>
  );
}
