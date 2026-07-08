"use client";

import React from "react";
import { motion } from "motion/react";
import { TestimonialMarquee } from "../shared/testimonials-marquee";

interface TestimonialsSectionProps {
  className?: string;
}

export default function TestimonialsSection({
  className,
}: TestimonialsSectionProps) {
  return (
    <section className={`relative z-10 py-9 sm:py-18 ${className || "bg-bg"}`}>
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mx-auto mb-4 md:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              The Proof
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl md:text-6xl text-main mb-2 md:mb-4 leading-none"
          >
            They&apos;ve Stopped Missing Calls. <br className="md:hidden" />
            <span className="text-gradient-underline">You Can Too!</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-5xl"
          >
            See how local service operators use our AI receptionist to answer
            the phone at 8 PM, qualify leads instantly, and keep their calendars
            full.
          </motion.p>
        </div>
      </div>

      <div className="w-full">
        <TestimonialMarquee className="py-0" />
      </div>
    </section>
  );
}
