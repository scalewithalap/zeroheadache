"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import DemoCallsModal from "@/components/demo-calls/demo-calls-modal";
import {
  ArrowRight,
  CalendarClock,
  CircleCheckBig,
  ExternalLink,
  Headphones,
  XCircle,
} from "lucide-react";
import { industries } from "@/lib/industries";

import { TrustLine } from "@/components/shared/trust-line";
import { LogoMarquee } from "@/components/shared/logo-marquee";
import {
  Waves,
  Droplets,
  Warehouse,
  HardHat,
  Truck,
  TreePine,
} from "lucide-react";
import TestimonialsSection from "@/components/testimonials";
import { homeFaqs } from "@/lib/faqs";
import Faq from "@/components/faq";

const industryIcons: Record<string, React.ReactNode> = {
  "foundation-repair": <HardHat className="w-5 h-5 shrink-0" />,
  "basement-waterproofing": <Droplets className="w-5 h-5 shrink-0" />,
  "packers-movers": <Truck className="w-5 h-5 shrink-0" />,
  "tree-services": <TreePine className="w-5 h-5 shrink-0" />,
  "garage-door-repair": <Warehouse className="w-5 h-5 shrink-0" />,
  "pool-services": <Waves className="w-5 h-5 shrink-0" />,
};

function AnimatedSection({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function IndustriesContent() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-bg z-10 pt-22 md:pt-32 pb-7 md:pb-9.5">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto max-w-7xl relative z-10 px-2 md:px-0">
          <div className="text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
                Industries We Serve
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 1,
                delay: 0.2,
                type: "spring",
                bounce: 0.3,
              }}
              className="ml-2 text-[42px] sm:text-[67.5px] md:text-[90px] font-serif text-main leading-11 sm:leading-tight md:leading-25 tracking-tight md:tracking-[-3.5px] mb-3 md:mb-4 italic mx-auto"
            >
              Custom-Trained AI.
              <br />
              <span className="text-gradient-underline">
                Built for Your Industry.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.2,
                type: "spring",
                bounce: 0.3,
              }}
              className="text-base sm:text-lg md:text-xl text-main font-medium mx-auto max-w-3xl leading-tight md:leading-snug"
            >
              <span className="block sm:hidden">
                See how our custom-trained AI helps local service businesses
                answer every lead instantly and book more appointments 24/7.
              </span>
              <span className="hidden sm:inline">
                From emergency home repairs to high-ticket renovation quotes,
                see how we help businesses book more appointments and answer
                every critical inquiry instantly.
              </span>
            </motion.p>

            <TrustLine className="py-6 md:py-8" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-2.5 md:gap-3.5 px-4"
            >
              <Link
                href="/book-a-call"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-base sm:text-lg md:text-xl px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:border-accent hover:bg-accent hover:-translate-y-0.5 group cursor-pointer text-center"
              >
                <span className="mt-px">Book a Free Audit</span>
                <CalendarClock
                  size={18}
                  className="sm:w-5 sm:h-5"
                  strokeWidth={2.5}
                />
              </Link>

              <button
                onClick={() => setIsDemoModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-transparent border-2 border-brand hover:border-accent hover:text-accent text-brand font-semibold text-base sm:text-lg md:text-xl px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer text-center"
              >
                <Headphones
                  size={18}
                  className="sm:w-5 sm:h-5"
                  strokeWidth={2.5}
                />
                <span className="mt-px">Hear the AI in Action</span>
              </button>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.35 }}
          >
            <LogoMarquee className="pt-8.5 md:pt-10.5 relative z-10" />
          </motion.div>
        </div>
      </section>

      {/* Industries List */}
      <section className="relative z-10 w-full max-w-7xl mx-auto px-2 md:px-0 space-y-12 sm:space-y-16 md:space-y-32 bg-surface my-12 md:my-18">
        {industries.map((industry, index) => {
          const isEven = index % 2 === 0;

          return (
            <AnimatedSection key={industry.id}>
              <div
                className={`flex flex-col gap-5 md:gap-16 items-center ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Text Content */}
                <div className="w-full md:w-1/2 space-y-4 order-2 md:order-1">
                  <div className="flex items-center gap-2.5 sm:gap-3 mb-1.5 sm:mb-2">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl bg-brand/10 flex items-center justify-center text-brand shrink-0">
                      {industryIcons[industry.id]}
                    </div>
                    <div>
                      <h2 className="italic text-2xl sm:text-3xl md:text-[44px] lg:text-5xl font-serif text-main leading-tight tracking-tight">
                        {industry.name}
                      </h2>
                    </div>
                  </div>

                  <p className="text-base md:text-xl text-muted font-medium leading-tight md:leading-snug">
                    {industry.tagline} Our AI{" "}
                    <span>
                      {industry.outcome.charAt(0).toLowerCase() +
                        industry.outcome.slice(1)}
                    </span>
                  </p>

                  <div className="space-y-3 sm:space-y-4 pt-3.5 sm:pt-5 border-t border-border">
                    <div className="flex items-start gap-2.5 sm:gap-3">
                      <XCircle className="w-3.5 h-3.5 md:w-4.5 md:h-4.5 text-accent shrink-0 mt-0.5 md:mt-1" />

                      <p className="text-sm md:text-base font-medium leading-snug sm:leading-relaxed text-main">
                        <span className="font-semibold text-accent">
                          The problem businesses face:
                        </span>{" "}
                        {industry.problem}
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5 sm:gap-3">
                      <CircleCheckBig className="w-3.5 h-3.5 md:w-4.5 md:h-4.5 text-success-dark shrink-0 mt-0.5 md:mt-1" />

                      <p className="text-sm md:text-base text-main font-medium leading-snug sm:leading-relaxed">
                        <span className="font-semibold text-success-dark">
                          How we fix it:
                        </span>{" "}
                        {industry.solution}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 sm:pt-4">
                    <Link
                      href={`/industries/${industry.id}`}
                      aria-label={`Explore AI solutions for ${industry.name}`}
                      className="w-fit inline-flex items-center justify-center gap-1 md:gap-2 bg-brand text-white hover:text-brand font-semibold px-6 py-1.5 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-sm hover:shadow-md text-md md:text-lg cursor-pointer group"
                    >
                      Explore {industry.name}
                      <ExternalLink
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                        strokeWidth={2.25}
                      />
                    </Link>
                  </div>
                </div>

                {/* Image Content */}
                <div className="w-full md:w-1/2 order-1 md:order-2">
                  <div className="relative aspect-16/10 sm:aspect-4/3 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl border border-border bg-surface">
                    {/* Badge */}
                    <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-10 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 sm:px-4 sm:py-1.5 rounded-xl sm:rounded-2xl text-white">
                      <span className="text-xs sm:text-sm md:text-base font-semibold tracking-wide">
                        {industry.subtitle}.
                      </span>
                    </div>
                    <Image
                      src={industry.image}
                      alt={`${industry.name} illustration`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority={index < 2}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </section>

      {/* CTA Section */}
      <section className="relative z-10 w-full pb-12 md:pb-18 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-2 md:px-0">
          <AnimatedSection>
            <div className="relative overflow-hidden bg-linear-to-tr from-surface to-surface-2 border border-border p-6 sm:p-10 md:p-16 rounded-3xl sm:rounded-4xl shadow-md md:shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-8 md:gap-10">
              {/* Background Glows */}
              <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-brand opacity-5 blur-[120px] pointer-events-none glow-orb" />
              <div className="absolute -left-32 -bottom-32 w-96 h-96 rounded-full bg-accent opacity-5 blur-[120px] pointer-events-none glow-orb" />

              <div className="space-y-2 sm:space-y-3 relative z-10 text-center md:text-left">
                <h2 className="italic text-4xl md:text-6xl font-serif text-main md:leading-tight font-bold tracking-tight">
                  Don't see your industry?
                  <br className="inline md:hidden" />{" "}
                  <span className="text-gradient">Let's build it.</span>
                </h2>
                <p className="text-base md:text-lg text-muted font-medium leading-tight md:leading-snug">
                  Our system is fully customizable. If your business depends on
                  answering customers instantly, qualifying leads, and booking
                  appointments, we can train an AI specifically for your
                  workflow.
                </p>
              </div>

              <div className="w-full sm:w-auto shrink-0 relative z-10 flex justify-center">
                <Link
                  href="/contact"
                  className="w-fit inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-5 py-2.5 md:px-8 md:py-4 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-md hover:shadow-xl text-base sm:text-lg md:text-xl cursor-pointer group"
                >
                  Contact Us
                  <ArrowRight
                    className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.75"
                    strokeWidth={2.25}
                  />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-bg" />

      {/* Interactive FAQs Accordion */}
      <Faq faqs={homeFaqs} className="bg-surface mt-0" />

      {/* Demo Calls Modal */}
      <DemoCallsModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </main>
  );
}
