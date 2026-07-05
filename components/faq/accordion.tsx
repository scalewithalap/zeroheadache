"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion } from "motion/react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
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
            className="border border-border rounded-2xl bg-surface overflow-hidden transition-all duration-200"
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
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

            {isOpen && (
              <div className="px-6 pb-6 text-md text-muted leading-relaxed font-medium border-t border-border/60 pt-4 animate-fade-in-up">
                {faq.answer}
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
