"use client";

import { motion } from "motion/react";
import { TestimonialMarquee } from "../shared/testimonials-marquee";
import FoundingOffer from "../founding-offer";
import { FOUNDING_MODE_DEACTIVE } from "@/lib/feature-flags";

interface TestimonialsSectionProps {
  className?: string;
}

export default function TestimonialsSection({
  className,
}: TestimonialsSectionProps) {
  if (!FOUNDING_MODE_DEACTIVE) {
    return <FoundingOffer className={className} />;
  }

  return (
    <section
      className={`relative z-10 w-full py-12 md:py-18 ${className || "bg-bg"}`}
    >
      <div className="text-center mb-4 md:mb-8 relative px-2 md:px-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.1 }}
          className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
        >
          <div className="h-px w-8 bg-brand/30" />
          <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
            What Our Customers Say
          </p>
          <div className="h-px w-8 bg-brand/30" />
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.15 }}
          className="italic text-4xl sm:text-5xl md:text-6xl text-main mb-2.5 md:mb-3.5 leading-9.5 md:leading-none ml-2 tracking-[-0.5]"
        >
          They've Stopped Missing Calls.{" "}
          <span className="text-gradient-underline">So Can You.</span>
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.2 }}
          className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-5xl md:px-6"
        >
          See how local service operators use our AI front desk to answer the
          leads while you're busy on the job, qualify leads instantly & keep
          their calendars full.
        </motion.p>
      </div>

      <div className="w-full">
        <TestimonialMarquee className="py-0" />
      </div>
    </section>
  );
}
