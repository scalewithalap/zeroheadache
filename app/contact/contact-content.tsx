"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import TestimonialsSection from "@/components/testimonials";
import CircularText from "@/components/shared/circular-text";
import Faq from "@/components/faq";
import FounderNote from "@/components/founder";
import Link from "next/link";
import { contactFaqs } from "@/lib/faqs";
import { TrustLine } from "@/components/shared/trust-line";
import { CalendarClock, Headphones, PhoneIncoming } from "lucide-react";
import DemoCallsModal from "@/components/demo-calls/demo-calls-modal";

export default function ContactContent() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  return (
    <main className="min-h-screen bg-bg relative overflow-hidden">
      <section className="relative z-10 pt-22 pb-10 md:pb-20 md:pt-32">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>
        <div className="mx-auto max-w-7xl relative z-10 px-2 md:px-0">
          <div className="text-center mx-auto mb-6 md:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
                Talk to us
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
              className="text-5xl sm:text-6xl md:text-8xl font-serif text-main leading-12.5 sm:leading-tight md:leading-25 tracking-tight md:tracking-[-3.5px] mb-3 md:mb-6 italic mx-auto"
            >
              Got Questions?{" "}
              <span className="text-gradient-underline">
                We're Here to Help.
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
              className="text-base sm:text-lg md:text-xl text-main font-medium mx-auto max-w-6xl md:px-4 leading-tight md:leading-snug"
            >
              <span className="block sm:hidden">
                Speak with our AI receptionist to test voice and latency
                yourself, or reach out via email or calendar booking.
              </span>
              <span className="hidden sm:inline">
                Speak with our AI receptionist to test the voice and the latency
                yourself. Want a human instead? Email or book a free audit and
                we will get back to you as soon as possible.
              </span>
            </motion.p>

            <TrustLine className="pt-6 md:pt-8" />
          </div>

          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-10 md:mb-16">
            {/* AI Front Desk Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col items-center text-center p-6 sm:p-10 md:p-14 lg:p-16 rounded-3xl md:rounded-4xl border border-border bg-surface shadow-sm"
            >
              <h2 className="text-3xl md:text-5xl tracking-tight mb-3 sm:mb-4 text-brand font-semibold">
                Zeha (AI Front Desk)
              </h2>
              <p className="text-base md:text-lg text-muted font-medium mb-5 sm:mb-6 max-w-md leading-snug">
                Ask for a callback or call our AI receptionist directly from
                your mobile. It picks up in &lt;10 seconds.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
                <Link
                  href="/try-our-ai"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-sm sm:text-base md:text-lg px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:border-accent hover:bg-accent hover:-translate-y-0.5 group cursor-pointer text-center"
                >
                  <span className="mt-px">Talk to Our AI</span>
                  <PhoneIncoming
                    size={18}
                    className="sm:w-5 sm:h-5"
                    strokeWidth={2.5}
                  />
                </Link>
                <button
                  onClick={() => setIsDemoModalOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-transparent border-2 border-brand hover:border-accent hover:text-accent text-brand font-semibold text-sm sm:text-base md:text-lg px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer text-center"
                >
                  <Headphones
                    size={18}
                    className="sm:w-5 sm:h-5"
                    strokeWidth={2.5}
                  />
                  <span className="mt-px">Hear the AI in Action</span>
                </button>
              </div>
            </motion.div>

            {/* Sales Card Wrapper */}
            <div className="relative h-full">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="absolute -top-21 -right-21 z-10 scale-75 hidden md:block pointer-events-none"
              >
                <CircularText
                  text="GET IN TOUCH • WE ARE HERE TO HELP • "
                  onHover="speedUp"
                  spinDuration={20}
                  className="text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="flex z-15 flex-col items-center text-center p-6 sm:p-10 md:p-14 lg:p-16 rounded-3xl md:rounded-4xl bg-zinc-950 text-white border border-border shadow-xl relative overflow-hidden h-full"
              >
                {/* Mesh glowing accents */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand/35 rounded-full blur-[90px] pointer-events-none z-0 glow-orb" />
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[90px] pointer-events-none z-0 glow-orb" />

                <div className="relative z-10 flex flex-col items-center w-full">
                  <h2 className="text-3xl md:text-5xl text-accent tracking-tight mb-3 sm:mb-4 font-semibold">
                    Sales & Support
                  </h2>
                  <p className="text-base md:text-lg text-white/90 mb-5 sm:mb-6 max-w-md leading-snug">
                    Our current & new clients can reach our executives directly
                    via email or booking a call.
                  </p>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-4 w-full">
                    <Link
                      href="mailto:hello@zeroheadache.co"
                      target="_blank"
                      className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl border-2 border-success/50 hover:bg-transparent hover:text-success text-main font-sans text-sm sm:text-base md:text-lg font-semibold bg-success transition-colors text-center"
                    >
                      hello@zeroheadache.co
                    </Link>
                    <Link
                      href="/book-a-call"
                      className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl border-2 border-accent-3/50 hover:bg-transparent hover:text-accent-3 text-main font-sans text-sm sm:text-base md:text-lg font-semibold bg-accent-3 transition-colors text-center"
                    >
                      Book an Audit
                      <CalendarClock className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Info Text Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 pt-6 sm:pt-8 md:pt-12 border-t border-border gap-6 md:gap-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
              className="pb-4 md:pb-0 md:pr-10"
            >
              <h3 className="text-3xl md:text-5xl text-brand mb-2.5 sm:mb-4 italic font-semibold underline decoration-2 underline-offset-2">
                What happens during the call?
              </h3>
              <p className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium">
                We spend 30 minutes reviewing your workflow for free. We show
                you exactly how the AI front desk handles any lead, books
                appointments, and syncs with a CRM. We answer every question you
                have about pricing, setup & what to expect.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="border-t md:border-t-0 md:border-l border-border pt-6 md:pt-0 md:pl-10"
            >
              <h3 className="text-3xl md:text-5xl text-brand mb-2.5 md:mb-4 italic font-semibold underline decoration-2 underline-offset-2">
                What happens next?
              </h3>
              <p className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium">
                If we're a fit, we'll provide a fully-managed service. We'll
                build & deploy your AI front desk, craft the rules & scripts,
                and connect your calendar & CRM. Your AI front desk will start
                booking jobs in days, and we'll monitor, manage & improve it
                regularly.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-surface" />

      {/* ─── Founder Note Section ─── */}
      <FounderNote />

      {/* Interactive FAQs Accordion */}
      <Faq faqs={contactFaqs} className="bg-surface mt-0" />

      {/* Demo Calls Modal */}
      <DemoCallsModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </main>
  );
}
