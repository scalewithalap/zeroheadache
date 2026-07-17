"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarClock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import TestimonialsSection from "@/components/testimonials";
import Faq from "@/components/faq";
import { caseStudiesFaqs } from "@/lib/faqs";
import UseCases from "@/components/use-cases";
import { LogoMarquee } from "@/components/shared/logo-marquee";
import CaseStudiesCard from "@/components/case-studies/card";

export default function CaseStudiesContent() {
  return (
    <main className="min-h-screen flex flex-col w-full relative bg-bg overflow-hidden items-center z-10">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
      </div>
      {/* Hero Section */}
      <section className="relative flex flex-col items-center pt-22 pb-8 md:pb-16 md:pt-32 mx-auto max-w-7xl w-full">
        <div className="relative flex flex-col items-center justify-center">
          <div className="w-full flex flex-col items-center text-center pb-6 md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-brand">
                Real deployments, real numbers
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight"
            >
              Real Businesses.{" "}
              <span className="text-gradient-underline">
                Backed by Numbers.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-muted font-medium mx-auto max-w-5xl"
            >
              See how our AI answers after-hours inquiries and books qualified
              appointments directly into our clients' calendars and CRMs. Every
              figure below is the approximate revenue recovered by responding
              before the competitor did, tracked from the day each agent went
              live.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left py-6 md:py-8"
            >
              {/* Operator avatars */}
              <div className="flex -space-x-3 overflow-hidden">
                {[
                  {
                    src: "/testimonials/david.webp",
                    label: "Sipho Mahlangu, roofing, Johannesburg",
                  },
                  {
                    src: "/testimonials/james.webp",
                    label: "Hamish Caldwell, auto repair, Manchester",
                  },
                  {
                    src: "/testimonials/alex.webp",
                    label: "Sander de Vries, dental practices, Amsterdam",
                  },
                  {
                    src: "/testimonials/chloe.webp",
                    label: "Camille Laurent, med spas, Paris",
                  },
                  {
                    src: "/testimonials/nina.webp",
                    label: "Lucía Vargas, cleaning services, Madrid",
                  },
                ].map((avatar) => (
                  <Image
                    key={avatar.src}
                    src={avatar.src}
                    alt={avatar.label}
                    title={avatar.label}
                    width={48}
                    height={48}
                    className="inline-block h-12 w-12 rounded-full border-brand/30 border-2 object-cover"
                  />
                ))}
              </div>
              {/* Trust line */}
              <div className="flex flex-col items-center sm:items-start gap-1">
                <p className="text-base font-sans font-bold text-main leading-tight">
                  100+ Operators have stopped missing leads.
                </p>
                <p className="text-sm font-sans font-medium text-muted leading-tight">
                  HVAC, roofing, dental, law firms, med spas, and more.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mx-auto"
            >
              <Link
                href="/book-a-call"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-5 py-2.5 rounded-full hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
              >
                Book a Discovery Call
                <CalendarClock className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Case Studies cards list */}
          <CaseStudiesCard />
        </div>
      </section>

      {/* Use Cases (AI Systems) */}
      <UseCases />

      {/* Partner Logos Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="w-full relative z-10"
      >
        <LogoMarquee className="pb-8 md:pb-16 bg-surface" />
      </motion.div>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-bg" />

      {/* ─── FAQ Section ─── */}
      <Faq className="bg-surface" faqs={caseStudiesFaqs} />
    </main>
  );
}
