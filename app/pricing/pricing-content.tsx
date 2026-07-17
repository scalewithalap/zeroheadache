"use client";

import { CalendarClock } from "lucide-react";
import Pricing from "@/components/pricing";
import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { pricingFaqs } from "@/lib/faqs";
import TestimonialsSection from "@/components/testimonials";
import Faq from "@/components/faq";
import FounderNote from "@/components/founder";
import RoiCalculator from "@/components/roi-calculator";
import { LogoMarquee } from "@/components/shared/logo-marquee";
import CurvedLoop from "@/components/shared/curved-text-marquee";

export default function PricingContent() {
  return (
    <main className="min-h-screen bg-bg relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative z-10 pt-22 md:pt-32">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto max-w-7xl relative z-10 pb-5 md:pb-10">
          <div className="text-center mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-brand">
                No hidden fees. Every fee is on this page.
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight"
            >
              Outcome-based Pricing.{" "}
              <span className="text-gradient-underline">
                Based on Booked Jobs.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-muted font-medium mx-auto max-w-6xl"
            >
              No per-minute charges. No per-text fees. No software seats. One
              flat monthly price that includes a set number of booked
              appointments and conversations. You pay for results. You do not
              pay for the phone ringing.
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
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mx-auto md:mt-1"
            >
              <Link
                href="/book-a-call"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-5 py-2.5 rounded-full hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
              >
                Talk to an AI Expert
                <CalendarClock className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.35 }}
          >
            <LogoMarquee className="pt-7.5 md:pt-15 relative z-10" />
          </motion.div>

          {/* Pricing Section */}
          <Pricing />
        </div>
      </section>

      {/* Interactive ROI Calculator */}
      <RoiCalculator className="py-9 md:py-18 bg-surface" />

      <CurvedLoop
        marqueeText="STOP LOSING REVENUE TO COMPETITORS ✦ NEVER MISS ANOTHER LEAD ✦ BOOK APPOINTMENTS 24/7 WITH AI ✦ TURN MISSED CALLS INTO REVENUE ✦ "
        speed={1}
        curveAmount={500}
        interactive={false}
        className="text-brand font-sans tracking-tight"
        containerClassName="bg-surface"
      />

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-surface -mt-24 md:-mt-46" />

      {/* ─── Founder Note Section ─── */}
      <FounderNote />

      {/* FAQs Section */}
      <Faq className="bg-surface" faqs={pricingFaqs} />
    </main>
  );
}
