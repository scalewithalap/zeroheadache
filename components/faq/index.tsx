"use client";

import React, { useState } from "react";
import {
  Search,
  HelpCircle,
  ArrowRight,
  Plus,
  Minus,
  HelpCircle as HelpCircleIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { homeFaqs, FaqItem } from "@/lib/faqs";
import Link from "next/link";

interface FaqProps {
  className?: string;
  faqs?: FaqItem[];
}

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3 sm:space-y-4 max-w-5xl mx-auto">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.5,
              delay: idx * 0.02,
              ease: "easeOut",
            }}
            className="border border-border rounded-xl sm:rounded-2xl bg-surface overflow-hidden transition-all duration-200 shadow-xs"
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full flex justify-between items-center px-3.5 md:px-6 pt-3 md:pt-6 pb-2.75 md:pb-4.75 text-left cursor-pointer group gap-2.5 md:gap-4"
              aria-expanded={isOpen}
            >
              <span
                className={`text-[15.5px] md:text-lg font-semibold group-hover:text-brand ${isOpen ? "text-accent" : "text-main"} transition-colors duration-200 flex items-center gap-2.5 md:gap-3 leading-4.25 md:leading-snug`}
              >
                <HelpCircleIcon
                  className={`w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 group-hover:text-brand -mt-px md:-mt-0.5 ${isOpen ? "text-accent" : "text-main"}`}
                />
                <span>{faq.question}</span>
              </span>
              <div className="p-0.75 md:p-1 rounded-full bg-bg border border-border shrink-0 text-main">
                {isOpen ? (
                  <Minus className="w-3.25 h-3.25 sm:w-4 sm:h-4" />
                ) : (
                  <Plus className="w-3.25 h-3.25 sm:w-4 sm:h-4" />
                )}
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-3.5 sm:px-5 md:px-6 pb-3.5 sm:pb-5 md:pb-6 text-[14px] md:text-base leading-tight text-muted md:leading-snug font-medium border-t border-border pt-3 sm:pt-4">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function Faq({ className, faqs = homeFaqs }: FaqProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://zeroheadache.co/#schema",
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
    <section
      className={`relative py-12 md:py-18 z-20 w-full px-2 md:px-0 ${className || "bg-bg -mt-56"}`}
      id="faq"
    >
      {/* Inject JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-5xl w-full">
        {/* Header */}
        <div className="text-center mb-4 md:mb-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Frequently Asked Questions
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl sm:text-5xl md:text-6xl text-main mb-2.5 md:mb-3.5 leading-9.5 md:leading-none ml-2 tracking-[-0.5]"
          >
            Straight Answers,{" "}
            <span className="text-gradient-underline">No Fine Print.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-4xl md:px-10"
          >
            Setup, pricing, what the AI can and cannot say, who owns your data,
            and how our service commitment works. If something here does not
            answer your question, ask us directly. We will tell you the truth,
            including when we are not the right fit.
          </motion.p>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mt-5 max-w-xl mx-auto"
          >
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-muted">
              <Search className="w-4.5 h-4.5" />
            </div>
            <input
              id="faq-search-input"
              aria-label="Search frequently asked questions"
              type="text"
              placeholder="Search questions or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12.5 pr-4 py-3 bg-surface border border-border rounded-full text-md text-main placeholder-muted focus:outline-hidden focus:border-brand transition-colors duration-200"
            />
          </motion.div>
        </div>

        {/* FAQ Accordion List */}
        {filteredFaqs.length > 0 ? (
          <div>
            <FaqAccordion faqs={filteredFaqs} />
            <div className="text-center mt-3 md:mt-6">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-brand font-semibold hover:underline"
              >
                Explore all FAQs
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-18 border border-dashed border-border rounded-2xl">
            <HelpCircle className="w-8 h-8 text-muted mx-auto mb-3" />
            <p className="text-sm text-muted">
              Nothing found for "{searchQuery}".
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
