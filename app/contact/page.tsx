"use client";

import React from "react";
import { motion } from "framer-motion";
import TestimonialsSection from "@/components/testimonials";
import CircularText from "@/components/shared/circular-text";
import Faq from "@/components/faq";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-bg relative overflow-hidden">
      <section className="relative z-10 pt-28 pb-12 sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-7xl">
          {/* Header Section */}
          <div className="text-center mx-auto mb-8 md:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-brand">
                Talk to us
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-4 md:mb-6 leading-none tracking-tight"
            >
              Got Questions?{" "}
              <span className="text-gradient-underline">
                We're Here to Help!
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-main mb-6 font-medium mx-auto max-w-5xl md:px-6"
            >
              Call the number below. Our AI receptionist answers in under 5
              seconds. Test the voice quality & latency yourself. Need a human
              to talk with? Email us and we'll reply within 24 business hours.
            </motion.p>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12 md:mb-16">
            {/* AI Agent Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col items-center text-center p-10 md:p-18 rounded-4xl border border-border bg-surface shadow-sm"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans tracking-tight mb-4 text-main">
                AI Sales & Support
              </h2>
              <p className="text-base md:text-lg text-muted mb-8 max-w-sm leading-snug">
                Call or text our AI agent directly from your mobile. Zeha picks
                up in under 5 seconds.
              </p>
              <a
                href="tel:+14244607084"
                className="inline-block px-6 py-4 rounded-xl bg-main text-surface font-sans text-sm tracking-wider font-medium hover:bg-main/90 transition-colors"
              >
                +1 (424) 460-7084
              </a>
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
                transition={{ duration: 0.5, delay: 0.35 }}
                className="flex z-15 flex-col items-center text-center p-10 md:p-18 rounded-4xl bg-zinc-950 text-white border border-zinc-800 shadow-xl relative overflow-hidden h-full"
              >
                {/* Mesh glowing accents */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand/35 rounded-full blur-[90px] pointer-events-none z-0" />
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[90px] pointer-events-none z-0" />

                <div className="relative z-10 flex flex-col items-center">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans tracking-tight mb-4">
                    Sales & Support
                  </h2>
                  <p className="text-base md:text-lg text-white/70 mb-8 max-w-sm leading-snug">
                    Current and new clients can reach our human team directly
                    via email.
                  </p>
                  <a
                    href="mailto:contact@zeroheadache.co"
                    className="inline-block px-6 py-4 rounded-xl border border-white/20 bg-transparent text-white font-sans text-sm tracking-widest uppercase font-medium hover:bg-white/10 transition-colors"
                  >
                    contact@zeroheadache.co
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Info Text Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 pt-8 md:pt-12 border-t border-border">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
              className="pb-8 md:pb-0 md:pr-10"
            >
              <h3 className="text-2xl sm:text-4xl text-brand mb-4 italic font-semibold underline decoration-2 underline-offset-2">
                What happens during the call?
              </h3>
              <p className="text-muted leading-snug font-medium text-lg">
                We spend 30 minutes reviewing your workflow for free. We show
                you exactly how the AI agent handles any lead, books
                appointments, and syncs with a CRM. We answer every question you
                have about pricing, setup & what to expect.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="border-t md:border-t-0 md:border-l border-border pt-8 md:pt-0 md:pl-10"
            >
              <h3 className="text-2xl sm:text-4xl text-brand mb-4 italic font-semibold underline decoration-2 underline-offset-2">
                What happens next?
              </h3>
              <p className="text-muted leading-snug text-lg font-medium">
                If we're a fit, we'll provide a fully managed service. We'll
                build & deploy your agent, craft the rules & scripts, and
                connect your calendar & CRM. Your AI agent will start booking
                jobs in days, and we'll monitor, manage & improve it regularly.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-surface" />

      {/* Interactive FAQs Accordion */}
      <Faq className="mt-0" />

      {/* Add a founder note on bg-surface*/}
    </main>
  );
}
