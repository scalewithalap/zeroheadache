"use client";

import React, { useState } from "react";
import { TrustLine } from "@/components/shared/trust-line";
import Link from "next/link";
import { motion } from "motion/react";
import { CalendarClock, Headphones } from "lucide-react";
import DemoCallsModal from "@/components/demo-calls/demo-calls-modal";

import TestimonialsSection from "@/components/testimonials";
import ChannelsGrid from "@/components/channels";
import CrmPartnersSection from "@/components/crms";
import Faq from "@/components/faq";
import { integrationsFaqs } from "@/lib/faqs";
import CircularText from "@/components/shared/circular-text";

export default function IntegrationsContent() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen flex flex-col w-full relative bg-bg overflow-hidden items-center">
      <section className="relative z-10 pt-22 pb-14 md:pb-20 md:pt-32 w-full">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto max-w-7xl relative z-10 px-2 md:px-0">
          <div className="text-center mx-auto mb-8 md:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
                Plugs into what you already use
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
              className="ml-2 text-[45px] sm:text-[67.5px] md:text-[90px] font-serif text-main leading-12.5 sm:leading-tight md:leading-25 tracking-tight md:tracking-[-3.5px] mb-3 md:mb-4 italic mx-auto"
            >
              No New Tools to Learn.
              <br />
              <span className="text-gradient-underline">
                Nothing to Replace.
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
              className="text-base sm:text-lg md:text-xl text-main font-medium mx-auto max-w-3xl leading-tight md:leading-snug md:px-4"
            >
              <span className="block sm:hidden">
                Zero Headache assigns a dedicated phone number to your AI front
                desk that works alongside your existing number. It answers
                calls, qualifies leads across channels, and books jobs into your
                calendar & CRM in real time.
              </span>
              <span className="hidden sm:inline">
                Zero Headache provides your AI front desk with a dedicated local
                phone number that works alongside your existing business line
                via simple call forwarding. It answers calls, qualifies leads
                across all your channels, and books appointments straight into
                your calendar & CRM in real time.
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

          {/* Navigation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto relative z-20">
            {/* Card 1: CRM Integrations */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col items-center text-center p-6 sm:p-10 md:p-12 lg:p-14 rounded-3xl md:rounded-4xl border border-border bg-surface shadow-sm justify-between"
            >
              <div>
                <h2 className="text-3xl md:text-5xl tracking-tight mb-4 sm:mb-6 text-brand font-semibold">
                  CRM Integrations
                </h2>
                <p className="text-base md:text-lg text-muted font-medium mb-4 sm:mb-6 max-w-md leading-snug sm:leading-relaxed">
                  We sync leads, calendar events, and job details directly to
                  Salesforce, HubSpot, Zoho, JobNimbus, and many more other
                  CRMs.
                </p>
              </div>
              <Link
                href="#crms"
                onClick={(e) => scrollToSection(e, "crms")}
                className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-brand text-white hover:text-brand border border-brand/50 font-sans text-sm sm:text-base font-semibold hover:bg-transparent transition-colors cursor-pointer"
              >
                Supports 35+ CRMs
              </Link>
            </motion.div>

            {/* Card 2: Communication Channels */}
            <div className="relative h-full">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="absolute -top-21 -right-21 z-10 scale-80 hidden md:block pointer-events-none"
              >
                <CircularText
                  text="CONNECT LEAD SOURCES • INSTANT CRM SYNC • "
                  onHover="speedUp"
                  spinDuration={20}
                  className="text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="flex z-15 flex-col items-center text-center p-6 sm:p-10 md:p-12 lg:p-14 rounded-3xl md:rounded-4xl bg-zinc-950 text-white border border-border shadow-xl relative overflow-hidden h-full justify-between"
              >
                {/* Mesh glowing accents */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand/35 rounded-full blur-[90px] pointer-events-none z-0 glow-orb" />
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[90px] pointer-events-none z-0 glow-orb" />

                <div className="relative z-10 flex flex-col items-center">
                  <h2 className="text-3xl md:text-5xl text-accent-2 tracking-tight mb-4 sm:mb-6 font-semibold">
                    Communication Channels
                  </h2>
                  <p className="text-base md:text-lg text-white/90 mb-4 sm:mb-6 max-w-md leading-snug sm:leading-relaxed">
                    We connect to 6 channels: voice calls, SMS, website contact
                    forms, Facebook lead forms, WhatsApp, and Google Local
                    Services Ads.
                  </p>
                </div>
                <Link
                  href="#channels"
                  onClick={(e) => scrollToSection(e, "channels")}
                  className="inline-block px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl border border-accent-2/50 bg-transparent text-accent-2 hover:text-main font-sans text-sm sm:text-base font-semibold hover:bg-accent-2 transition-colors relative z-10 cursor-pointer"
                >
                  Connects with 6 Channels
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CRM Partners Section */}
      <div id="crms" className="w-full border-t border-border">
        <CrmPartnersSection />
      </div>

      {/* 6 Channels Coverage and Integrations Grid */}
      <div id="channels" className="w-full">
        <ChannelsGrid />
      </div>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-bg" />

      {/* ─── FAQ Section ─── */}
      <Faq faqs={integrationsFaqs} className="bg-surface mt-0" />

      {/* Demo Calls Modal */}
      <DemoCallsModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </main>
  );
}
