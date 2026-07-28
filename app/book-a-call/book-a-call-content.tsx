"use client";

import { motion } from "motion/react";
import { CircleQuestionMark } from "lucide-react";
import { TrustLine } from "@/components/shared/trust-line";
import TestimonialsSection from "@/components/testimonials";
import Link from "next/link";
import Faq from "@/components/faq";
import { bookACallFaqs } from "@/lib/faqs";
import TallyEmbed from "@/components/shared/tally-embed";

export default function BookACallContent() {
  return (
    <main className="min-h-screen bg-bg relative flex-col overflow-hidden flex items-center w-full z-10">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
      </div>

      <div className="flex flex-col items-center text-center relative z-10 max-w-7xl mx-auto pt-22 pb-8 md:pb-12 md:pt-32 px-2 md:px-0">
        {/* Hero Section */}
        <div className="text-center mb-4 md:mb-8 relative w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4 md:mb-6"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm md:text-base font-sans font-medium uppercase tracking-wider md:tracking-widest text-brand">
              Free 30-minute intake audit
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)", scale: 0.95 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.2,
              type: "spring",
              bounce: 0.3,
            }}
            className="text-5xl ml-2 sm:text-6xl md:text-8xl font-serif text-main leading-12.5 sm:leading-tight md:leading-25 tracking-tight md:tracking-[-3.5px] mb-3 md:mb-6 italic mx-auto"
          >
            Find Where You're{" "}
            <span className="text-gradient-underline">Losing Leads.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 1,
              delay: 0.2,
              type: "spring",
              bounce: 0.3,
            }}
            className="text-base sm:text-lg md:text-xl text-main font-medium mx-auto max-w-6xl leading-tight md:leading-snug"
          >
            <span className="block sm:hidden">
              We map your lead flow end to end & show you exactly where leads
              are slipping through. Then we show you what a custom AI agent
              would capture instead. No pressure & no obligations.
            </span>
            <span className="hidden sm:inline">
              We map your current lead flow end to end, from your ads and
              website to your phone, your inbox, and your CRM, and show you
              exactly where leads are slipping through. Then we show you what a
              custom AI agent would capture instead. No pressure & no
              obligations.
            </span>
          </motion.p>

          <TrustLine className="pt-5.5 md:pt-7.5" />
        </div>

        {/* Tally Form Section (Full Width, centered) */}
        <div className="w-full max-w-6xl mx-auto relative z-10">
          <TallyEmbed formId="Meq9M8" title="Book a Call" height={520} />
        </div>
      </div>

      {/* Strategy Call Details Section */}
      <section className="w-full bg-surface border-t border-border/40 py-12 md:py-18 relative z-10 px-2 md:px-0">
        <div className="w-full select-none max-w-7xl flex flex-col items-center mx-auto">
          <div className="mx-auto max-w-7xl text-center mb-4 md:mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
                The Agenda
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-6xl text-main mb-2.5 md:mb-3.5 leading-9.5 md:leading-none ml-2 tracking-[-0.5]"
            >
              What We Map Out{" "}
              <span className="text-gradient-underline">
                On the Infra Review?
              </span>
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-sm sm:text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-4xl"
            >
              We map your intake channels & CRM, then build a custom AI that
              uses your existing tools to answer inquiries and book
              appointments.
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full mb-8">
            {/* Step 1 */}
            <div className="relative flex flex-col gap-4 md:gap-5 p-5 md:p-6 rounded-2xl md:rounded-3xl bg-bg border border-border/80 hover:border-brand/40 hover:bg-brand/5 hover:shadow-[0_8px_30px_rgba(4,0,224,0.04)] transition-all duration-500 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-surface border-[1.5px] border-border/80 flex items-center justify-center shrink-0 group-hover:border-brand group-hover:bg-brand group-hover:shadow-[0_4px_20px_rgba(4,0,224,0.08)] transition-all duration-500">
                <span className="text-xs md:text-sm font-bold text-muted group-hover:text-white transition-colors duration-300">
                  01
                </span>
              </div>
              <div className="transform group-hover:translate-x-1 transition-transform duration-500">
                <h4 className="italic text-2xl md:text-3xl font-serif font-bold text-brand mb-1.5 md:mb-2 group-hover:text-brand transition-colors duration-300">
                  Identify the drop-off.
                </h4>
                <p className="text-sm sm:text-base text-muted font-medium leading-tight md:leading-snug">
                  Calculate exactly how much revenue you lose to voicemails and
                  missed calls each month.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col gap-4 md:gap-5 p-5 md:p-6 rounded-2xl md:rounded-3xl bg-bg border border-border/80 hover:border-accent/40 hover:bg-accent/5 hover:shadow-[0_8px_30px_rgba(255,51,0,0.04)] transition-all duration-500 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-surface border-[1.5px] border-border/80 flex items-center justify-center shrink-0 group-hover:border-accent group-hover:bg-accent group-hover:shadow-[0_4px_20px_rgba(255,51,0,0.08)] transition-all duration-500">
                <span className="text-xs md:text-sm font-bold text-muted group-hover:text-white transition-colors duration-300">
                  02
                </span>
              </div>
              <div className="transform group-hover:translate-x-1 transition-transform duration-500">
                <h4 className="italic text-2xl md:text-3xl font-serif font-bold text-accent mb-1.5 md:mb-2 group-hover:text-accent transition-colors duration-300">
                  Map the infrastructure.
                </h4>
                <p className="text-sm sm:text-base text-muted font-medium leading-tight md:leading-snug">
                  Build the exact inbound routing, automated follow-ups & CRM
                  syncs required for your business.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col gap-4 md:gap-5 p-5 md:p-6 rounded-2xl md:rounded-3xl bg-bg border border-border/80 hover:border-success-dark/40 hover:bg-success-dark/5 hover:shadow-[0_8px_30px_rgba(16,185,129,0.04)] transition-all duration-500 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-surface border-[1.5px] border-border/80 flex items-center justify-center shrink-0 group-hover:border-success-dark group-hover:bg-success-dark group-hover:shadow-[0_4px_20px_rgba(16,185,129,0.08)] transition-all duration-500">
                <span className="text-xs md:text-sm font-bold text-muted group-hover:text-white transition-colors duration-300">
                  03
                </span>
              </div>
              <div className="transform group-hover:translate-x-1 transition-transform duration-500">
                <h4 className="italic text-2xl md:text-3xl font-serif font-bold text-success-dark mb-1.5 md:mb-2 group-hover:text-success-dark transition-colors duration-300">
                  Compare the margins.
                </h4>
                <p className="text-sm sm:text-base text-muted font-medium leading-tight md:leading-snug">
                  Review the cost difference between human dispatchers and
                  automated intake.
                </p>
              </div>
            </div>
          </div>

          {/* Fallback Email Notice */}
          <div className="flex md:items-center justify-center gap-2 text-left text-sm sm:text-base md:text-lg leading-tight md:leading-snug text-muted font-medium px-4 md:text-center">
            <CircleQuestionMark className="w-4 h-4 text-brand shrink-0" />
            <span>
              Want other ways to contact us? Then check out{" "}
              <Link
                href="/contact"
                className="text-main hover:text-brand transition-colors underline decoration-brand/70 underline-offset-4"
              >
                this page
              </Link>
              .
            </span>
          </div>
        </div>
      </section>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-bg" />

      {/* ─── FAQ Section ─── */}
      <Faq className="bg-surface" faqs={bookACallFaqs} />
    </main>
  );
}
