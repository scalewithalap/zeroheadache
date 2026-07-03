"use client";

import React, { useState } from "react";
import { Plus, Minus, Search, HelpCircle } from "lucide-react";
import Pricing from "@/components/Pricing";
import { motion, AnimatePresence } from "motion/react";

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

export default function PricingPage() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [faqSearchQuery, setFaqSearchQuery] = useState("");

  const filteredFaqs = pricingFaqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(faqSearchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(faqSearchQuery.toLowerCase()),
  );

  return (
    <main className="flex-1 flex flex-col w-full relative pt-18 px-2">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full bg-accent-3/40 filter blur-[150px] animate-glow-1 opacity-25" />
        <div className="absolute top-[20%] right-[-30%] w-[85%] h-[85%] rounded-full bg-accent-2/30 filter blur-[150px] animate-glow-2 opacity-25" />
        <div className="absolute bottom-[-20%] left-[0%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[150px] animate-glow-3 opacity-25" />
      </div>

      <Pricing />

      {/* FAQs Accordion Section */}
      <section className="relative z-10 py-12 max-w-7xl mx-auto w-full">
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
          *All allotments are shared dynamically across active locations.
          Platform setup requires 3-7 days.
        </div>
      </section>
    </main>
  );
}
