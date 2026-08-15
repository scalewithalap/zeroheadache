"use client";

import Image from "next/image";
import { memo, useState, useRef } from "react";
import { BadgeCheck, Star, ChevronLeft, ChevronRight } from "lucide-react";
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
    <div className="testimonial-card shrink-0 w-[calc(100vw-16px)]  md:w-[calc(50vw)] p-4 md:p-6 rounded-3xl bg-surface border border-border hover:border-brand/30 transition-all duration-300 shadow-md md:hover:shadow-lg flex flex-col sm:flex-row gap-4 sm:gap-5 items-stretch">
      {/* Left side: Avatar Portrait */}
      <div className="relative w-full sm:w-37.5 md:w-50 shrink-0 rounded-2xl overflow-hidden bg-muted h-50 md:h-auto">
        <Image
          src={testimonial.avatar}
          alt={testimonial.name}
          fill
          sizes="(max-width: 640px) 360px, (max-width: 1024px) 180px, 200px"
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
            <p className="text-xl md:text-2xl italic font-bold font-serif text-brand leading-none mt-1 mb-2">
              {testimonial.title}.
            </p>
          )}

          {/* Quote */}
          <p className="text-sm md:text-lg text-main font-sans leading-tight md:leading-snug mb-4 md:mb-8 wrap-break-word">
            "{testimonial.text}"
          </p>
        </div>

        {/* Author */}
        <div className="mt-auto">
          <p className="flex items-center gap-0.75 text-lg md:text-2xl font-serif font-semibold text-main tracking-wide">
            {testimonial.name}
            <BadgeCheck className="w-5 h-5 fill-brand text-white shrink-0" />
          </p>
          <p className="text-xs md:text-base text-muted leading-tight font-sans capitalize md:leading-4.5">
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
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isProgrammaticScroll = useRef(false);

  const scrollToCard = (index: number) => {
    setActiveIdx(index);
    if (
      scrollRef.current &&
      typeof window !== "undefined" &&
      window.innerWidth < 1024
    ) {
      isProgrammaticScroll.current = true;
      const cards = scrollRef.current.querySelectorAll(".testimonial-card");
      const targetCard = cards[index] as HTMLElement;
      if (targetCard) {
        targetCard.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
      setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 500);
    }
  };

  const goPrev = () => {
    const nextIdx = activeIdx === 0 ? TESTIMONIALS.length - 1 : activeIdx - 1;
    scrollToCard(nextIdx);
  };

  const goNext = () => {
    const nextIdx = activeIdx === TESTIMONIALS.length - 1 ? 0 : activeIdx + 1;
    scrollToCard(nextIdx);
  };

  const handleScroll = () => {
    if (
      isProgrammaticScroll.current ||
      !scrollRef.current ||
      typeof window === "undefined" ||
      window.innerWidth >= 1024
    ) {
      return;
    }

    const container = scrollRef.current;
    const cards = container.querySelectorAll(".testimonial-card");
    if (!cards.length) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let minDistance = Infinity;

    cards.forEach((card, i) => {
      if (i >= TESTIMONIALS.length) return;
      const cardEl = card as HTMLElement;
      const cardCenter = cardEl.offsetLeft + cardEl.offsetWidth / 2;
      const distance = Math.abs(containerCenter - cardCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = i;
      }
    });

    if (closestIndex !== activeIdx) {
      setActiveIdx(closestIndex);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`relative w-full overflow-hidden px-2 md:px-0 ${className || "bg-surface py-6 md:py-10"}`}
    >
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="pb-2.5 md:pb-4 testimonial-marquee-shell overflow-x-auto scrollbar-none md:overflow-hidden"
      >
        <div className="testimonial-track-left flex w-max gap-3 md:gap-5">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className={`flex gap-3 md:gap-5 ${copy === 1 ? "hidden md:flex" : ""}`}
            >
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

      {/* Mobile & Tablet Controls (Steps Counter & Arrows) */}
      <div className="flex md:hidden items-center justify-center mt-1.5 px-1 w-full gap-5">
        <button
          onClick={goPrev}
          className="p-1.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
          aria-label="Go to Previous Testimonial"
        >
          <ChevronLeft className="w-4.5 h-4.5" />
        </button>

        {/* Mobile & Tablet Pagination Dots */}
        <div className="flex justify-center items-center gap-0.5">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToCard(idx)}
              className="p-2 min-w-7 min-h-7 flex items-center justify-center cursor-pointer"
              aria-label={`Go to testimonial slide ${idx + 1}`}
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 block ${
                  activeIdx === idx
                    ? "w-6 bg-brand"
                    : "w-2 bg-brand/30 hover:bg-brand/50"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          onClick={goNext}
          className="p-1.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
          aria-label="Go to Next Testimonial"
        >
          <ChevronRight className="w-4.5 h-4.5" />
        </button>
      </div>
    </motion.section>
  );
});
