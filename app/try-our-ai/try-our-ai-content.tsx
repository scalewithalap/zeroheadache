"use client";

import { motion } from "framer-motion";
import { PhoneIncoming } from "lucide-react";
import { TrustLine } from "@/components/shared/trust-line";
import TestimonialsSection from "@/components/testimonials";
import Faq from "@/components/faq";
import { tryOurAiFaqs } from "@/lib/faqs";
import LogoMarquee from "@/components/shared/logo-marquee";
import ProblemTimeline from "@/components/problem";

export default function TryOurAiContent() {
  return (
    <main className="min-h-screen bg-bg relative flex-col overflow-hidden flex items-center w-full z-10">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
      </div>

      <div className="flex flex-col items-center text-center relative z-10 max-w-7xl mx-auto pt-22 pb-9 md:pb-18 md:pt-32 w-full">
        {/* Hero Section */}
        <div className="w-full flex flex-col items-center text-center pb-1.5 md:pb-3 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4 md:mb-6"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-brand">
              Talk to Our AI Agent
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight"
          >
            Hear it Before{" "}
            <span className="text-gradient-underline">You Hire it.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-lg md:text-xl text-muted font-medium mx-auto max-w-3xl mb-6 md:mb-8"
          >
            Call our AI agent or let it call you. It picks up in under 10
            seconds, asks the same qualifying questions it would ask your real
            customers, and books an appointment into a test calendar. Judge the
            voice and the speed for yourself.
          </motion.p>

          <TrustLine className="pt-2 md:pt-4" />
        </div>
        {/* Direct Call Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.4 }}
          className="w-full max-w-2xl mx-auto px-4 text-center mt-8 md:mt-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-brand">
              Or call the agent directly
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </div>

          <a
            href="tel:+14244607084"
            className="inline-flex items-center justify-center gap-3 bg-brand text-white font-semibold text-xl md:text-2xl px-8 py-4 rounded-xl border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:border-accent hover:bg-accent hover:-translate-y-0.5 group cursor-pointer"
          >
            <PhoneIncoming className="w-6 h-6 transition-transform duration-200 group-hover:scale-110" />
            +1 (424) 460-7084
          </a>
          <p className="text-muted font-medium mt-6 text-sm">
            Available 24/7. The same agent that would answer your business line.
          </p>
        </motion.div>
      </div>

      <TestimonialsSection className="bg-surface" />

      <ProblemTimeline />

      <LogoMarquee className="pt-4.5 md:pt-9 pb-7 md:pb-14 bg-surface" />

      <Faq faqs={tryOurAiFaqs} className="bg-surface mt-0" />
    </main>
  );
}
