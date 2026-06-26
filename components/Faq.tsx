"use client";

import React, { useState } from "react";
import { Plus, Minus, Search, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const faqs: FaqItem[] = [
    {
      question: "Is this a robotic or artificial-sounding voice?",
      answer:
        "No. Scale with Alap uses warm, natural, human-like voice synthesis and chat models. It speaks with the cadence, warmth, and friendly tone of an in-house receptionist. Most callers have no idea they are speaking to an AI.",
    },
    {
      question: "Will this replace my existing office team?",
      answer:
        "Absolutely not. Our system is designed to back up your team, not replace them. We catch the overflow calls when your receptionist is busy, answer after-hours inquiries at 9:00 PM, and handle weekends so your staff can rest and focus on high-priority tasks when they are in the office.",
    },
    {
      question: "Does it work with my specific CRM?",
      answer:
        "Yes, we support automatic direct synchronization with major CRMs (ServiceTitan, Jobber, Dentrix, HubSpot, Salesforce, Clio, etc.). Once a lead qualifies and books an appointment, all customer details and call transcripts are pushed straight to your database. No manual double entry.",
    },
    {
      question: "Is Scale with Alap just a lead-generation agency?",
      answer:
        "No, we are not a marketing, advertising, SEO, or lead-gen agency. We do not run ads or guarantee new clicks. Instead, we make sure that the leads you already pay to generate actually get answered, qualified, and booked on your calendar.",
    },
    {
      question: "Can it operate in highly regulated fields (medical, legal)?",
      answer:
        "Yes. Our agent qualifies and books appointments based strictly on rules you approve. It never advises, prescribes, or freelances on subject matter. If a caller asks for medical or legal advice, the system immediately routes them to a human. HIPAA compliance and zero-data-retention options are available.",
    },
    {
      question: "How does the pricing and overage billing work?",
      answer:
        "You pay a monthly fee and a one-time setup fee based on your plan. Every plan includes a large allocation of booked appointments and conversations. Over-allotment volume is billed at a flat rate of $10 per booked appointment and $2.50 per conversation. There are no hidden fees or per-minute charges.",
    },
    {
      question: "What if I have multiple locations?",
      answer:
        "Our Launch plan includes 1 location, Scale includes 3, and Growth includes 5. Additional locations can be configured for a flat $995 one-time setup fee. Allotments are shared account-wide across all locations.",
    },
    {
      question: "What languages are supported?",
      answer:
        "We support over 75+ languages automatically. The AI detects the language the customer is using (via voice or text) and instantly responds in that same language without delay.",
    },
    {
      question: "What is your SLA guarantee?",
      answer:
        "Every lead must be answered in under 60 seconds, 24/7/365, or your next month is free (credited to your account). *Please note the SLA applies as long as a concurrent call line is available; when all contracted lines are busy, callers are queued and the SLA is waived during queue time.",
    },
    {
      question: "How fast can we launch?",
      answer:
        "Our engineering team designs, builds, and deploys your custom agent flow. Typically, we go live and sync with your CRM within 3 to 7 days from the initial onboarding call.",
    },
    {
      question: "What is not included in the service?",
      answer:
        "We do not run marketing campaigns, manage Google Ads, build websites, or perform SEO optimizations. We are strictly a managed lead capture, qualification, and calendar booking service.",
    },
  ];

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://scalewithalap.com/#faq-schema",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-24 bg-surface border-y border-border" id="faq">
      {/* Inject JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-5xl w-full">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Frequently Asked Questions
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </div>
          <h2 className="italic text-4xl md:text-6xl font-serif text-main mb-2 leading-tight">
            No Secrets Kept.{" "}
            <span className="text-gradient">Crystal Clear Answers.</span>
          </h2>
          <p className="text-base md:text-lg text-muted leading-normal font-medium mx-auto">
            Everything you need to know about Scale with Alap - onboarding,
            setup, deploy and managing your 24/7 AI-native lead capture,
            qualification, and CRM-synced booking system.
          </p>

          {/* Search bar */}
          <div className="relative mt-6 max-w-md mx-auto">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-muted">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search questions or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-surface-2/40 border border-border rounded-full text-sm text-main placeholder-muted focus:outline-hidden focus:border-brand transition-colors duration-200"
            />
          </div>
        </div>

        {/* FAQ Accordion List */}
        {filteredFaqs.length > 0 ? (
          <div className="space-y-4">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="border border-border rounded-2xl bg-surface overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center p-6 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg font-semibold text-main group-hover:text-brand transition-colors duration-200">
                      {faq.question}
                    </span>
                    <div className="p-1 rounded-full bg-surface-2 border border-border ml-4 shrink-0 text-main">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-md text-muted leading-relaxed font-medium border-t border-border/60 pt-4">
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
              Nothing found for"{searchQuery}"!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
