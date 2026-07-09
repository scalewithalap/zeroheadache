"use client";

import React, { useState } from "react";
import { Search, HelpCircle, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import FaqAccordion from "./accordion";
import { homeFaqs } from "@/lib/faqs";
import Link from "next/link";

interface FaqProps {
  className?: string;
}

export default function Faq({ className }: FaqProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = homeFaqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://zeroheadache.co/#schema",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className={`py-18 bg-bg z-10 ${className || "-mt-54"}`} id="faq">
      {/* Inject JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-5xl w-full">
        {/* Header */}
        <div className="text-center mx-auto mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Frequently Asked Questions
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
            No Secrets Kept.{" "}
            <span className="text-gradient-underline">
              Crystal Clear Answers.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-5xl md:px-10"
          >
            Got questions? We've got answers. Explore everything from
            lightning-fast setup to how our AI agent answers & books leads
            straight into your calendar.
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
          <div className="space-y-8">
            <FaqAccordion faqs={filteredFaqs} />
            <div className="text-center mt-8">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-brand font-semibold hover:underline"
              >
                View all FAQs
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
