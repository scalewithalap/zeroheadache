"use client";

import Image from "next/image";
import { memo } from "react";
import { BadgeCheck, Star } from "lucide-react";
import { motion } from "motion/react";
import {
  testimonials as TESTIMONIALS,
  type Testimonial,
} from "@/lib/testimonials";

function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <div className="testimonial-card shrink-0 w-[calc(100%-32px)] sm:w-[450px] md:w-[calc(50vw)] p-5 sm:p-6 rounded-3xl bg-surface border border-border hover:border-brand/30 transition-all duration-300 shadow-md hover:shadow-lg flex flex-col sm:flex-row gap-5 items-stretch">
      {/* Left side: Avatar Portrait */}
      <div className="relative w-full sm:w-[150px] md:w-[200px] shrink-0 rounded-2xl overflow-hidden bg-muted h-[180px] sm:h-auto">
        <Image
          src={testimonial.avatar}
          alt={testimonial.name}
          fill
          sizes="(max-width: 640px) 100vw, 200px"
          className="object-cover"
        />
      </div>

      {/* Right side: Content */}
      <div className="flex flex-col justify-between flex-1 min-w-0 py-0.5">
        <div>
          {/* Stars */}
          <div className="flex gap-0.5 mb-2 md:mb-3">
            {Array.from({ length: testimonial.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-accent text-accent" />
            ))}
          </div>

          {/* Title */}
          {testimonial.title && (
            <h4 className="text-xl md:text-2xl italic font-bold font-serif text-brand leading-none mt-1 mb-2">
              {testimonial.title}.
            </h4>
          )}

          {/* Quote */}
          <p className="text-md md:text-lg text-main font-sans leading-normal mb-2 md:mb-4 wrap-break-word">
            "{testimonial.text}"
          </p>
        </div>

        {/* Author */}
        <div className="mt-auto">
          <p className="flex items-center gap-0.75 text-base sm:text-lg md:text-[22px] font-serif font-semibold text-main tracking-wide">
            {testimonial.name}
            <BadgeCheck className="w-5 h-5 fill-brand text-white shrink-0" />
          </p>
          <p className="text-sm md:text-base text-muted font-sans capitalize leading-4.5">
            {testimonial.designation}
            <br />
            {testimonial.location}
          </p>
        </div>
      </div>
    </div>
  );
}

interface TestimonialMarqueeProps {
  className?: string;
}

export const TestimonialMarquee = memo(function TestimonialMarquee({
  className,
}: TestimonialMarqueeProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`relative w-full overflow-hidden ${className || "bg-surface py-2 md:py-4"}`}
    >
      <div className="testimonial-marquee-shell mb-2 md:mb-4">
        <div className="testimonial-track-left flex w-max gap-2 md:gap-4">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-2 md:gap-4">
              {TESTIMONIALS.map((t, i) => (
                <TestimonialCard
                  key={`${copy}-${i}`}
                  testimonial={t}
                  index={i}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
});
