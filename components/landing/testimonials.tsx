"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn, AnimatedCounter } from "@/components/landing/animations";

export const Testimonials = () => {
  const testimonials = [
    {
      quote:
        "We handled 1,200 support tickets a month with a team of four. Six weeks after Scale with Alap deployed the AI agent, 65% of those tickets resolved without a human touching them. Support costs dropped from $16,200/mo to under $6,000/mo. My team now spends their time on expansion revenue instead of answering the same 20 questions.",
      author: "Sarah, CEO, E-commerce Brand",
      tags: "MULTILINGUAL AI SUPPORT AGENT · $10K/MO COST REDUCTION",
    },
    {
      quote:
        "Our SDR team was spending 4 hours a day on prospect research before every outreach. After the AI outbound system went live, reply rates jumped from 1.8% to 9.2% — a 5× improvement. We didn't add headcount. We didn't change the pitch. The AI gave every rep real-time intel on every prospect. It paid for itself on the second closed deal.",
      author: "Marcus, Head of Sales, B2B SaaS",
      tags: "AI OUTBOUND SDR SYSTEM · 5× REPLY RATE · $0 ADDITIONAL HEADCOUNT",
    },
    {
      quote:
        "We scoped 10–12 weeks of engineering time to build the workflow automation in-house. Scale with Alap shipped it in 4 weeks. Production-grade architecture — Langfuse observability, human override dashboard, runbook documented day one. Those 10 engineering weeks went back to the product roadmap. The ROI was immediate and compounding.",
      author: "James, CTO, Series A SaaS",
      tags: "AGENTIC WORKFLOW AUTOMATION · 10 ENGINEERING WEEKS RECOVERED",
    },
  ];

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const [direction, setDirection] = React.useState(0);

  const next = React.useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = () => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const goTo = (idx: number) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  React.useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <section
      id="proof"
      className="py-24 bg-[#0a0a0a] border-y border-[#1a1a1a]"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="max-w-6xl mx-auto text-center mb-16 lg:mb-24">
          <FadeIn>
            <Badge variant="neon" className="mb-6">
              CLIENT RESULTS. NOT CASE STUDIES.
            </Badge>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
              Real revenue impact. Verified by the{" "}
              <span className="text-[#ccff00]">founders who paid for it.</span>
            </h2>
            <p className="text-lg md:text-xl text-zinc-400 mb-10 mx-auto font-normal leading-relaxed"></p>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <div
            className="max-w-6xl mx-auto relative mb-16"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative rounded-2xl border border-[#1a1a1a] bg-[#050505] min-h-[350px] md:min-h-[300px] overflow-hidden">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 w-full p-8 md:p-10 lg:p-12 flex flex-col justify-center"
                >
                  <p className="text-lg md:text-xl text-white font-medium leading-[1.8] tracking-wide mb-8">
                    "{testimonials[currentIndex].quote}"
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] flex items-center justify-center border border-[#333] shrink-0 text-white font-bold text-xl ring-1 ring-white/10 shadow-[0_0_15px_rgba(204,255,0,0.05)]">
                      {testimonials[currentIndex].author.charAt(0)}
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="font-bold text-[#ccff00] text-base md:text-lg font-heading">
                        {testimonials[currentIndex].author}
                      </div>
                      <div className="text-xs md:text-sm text-white capitalize font-semibold tracking-[0.15em] leading-relaxed font-heading">
                        {testimonials[currentIndex].tags}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                className="w-12 h-12 rounded-full border-[#ccff00]/30 bg-[#050505] hover:bg-[#ccff00] hover:text-black text-[#ccff00] transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <div className="flex gap-3">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goTo(idx)}
                    className={`h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? "bg-[#ccff00] w-8" : "bg-zinc-700 hover:bg-zinc-500 w-3"}`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={next}
                className="w-12 h-12 rounded-full border-[#ccff00]/30 bg-[#050505] hover:bg-[#ccff00] hover:text-black text-[#ccff00] transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="max-w-4xl mx-auto border-t border-[#1a1a1a] pt-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={6} />
                </div>
                <div className="text-xs text-zinc-500 font-heading">Active Services</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={7000} prefix="$" />
                </div>
                <div className="text-xs text-zinc-500">Avg. Setup Fee</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={1100} prefix="$" />
                  <span className="text-sm text-zinc-500">/mo</span>
                </div>
                <div className="text-xs text-zinc-500">Avg. Retainer</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={5} suffix=" days" />
                </div>
                <div className="text-xs text-zinc-500">Fastest TTV</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={85} suffix="%" />
                </div>
                <div className="text-xs text-zinc-500">Automation Ratio*</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={20200} prefix="$" />
                </div>
                <div className="text-xs text-zinc-500">Avg. 12-Mo LTV</div>
              </div>
            </div>
            <div className="text-center mt-6 text-xs text-zinc-600">
              * industry benchmark for deployed agentic workflows
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
