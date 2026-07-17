"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarClock } from "lucide-react";

import TestimonialsSection from "@/components/testimonials";
import ChannelsGrid from "@/components/channels";
import CrmPartnersSection from "@/components/crms";
import Faq from "@/components/faq";
import { integrationsFaqs } from "@/lib/faqs";
import CircularText from "@/components/shared/circular-text";

export default function IntegrationsContent() {
  return (
    <main className="min-h-screen flex flex-col w-full relative bg-bg overflow-hidden items-center z-10">
      <section className="relative z-10 pt-22 md:pt-32 w-full">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto max-w-7xl relative z-10 mb-10 md:mb-20">
          <div className="text-center mx-auto mb-6 md:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6 pointer-events-none"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
                Plugs into what you already use
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight pointer-events-none"
            >
              No New Tools to Learn.{" "}
              <span className="text-gradient-underline">
                Nothing to Replace.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-main font-medium mx-auto max-w-6xl pointer-events-none"
            >
              Zero Headache links directly to your existing phone numbers, lead
              channels, calendar, and CRM. The moment the AI qualifies and books
              a lead, the appointment lands on your calendar and the customer
              record updates in your CRM, automatically and in real time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left py-6 md:py-8 pointer-events-none"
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
                Book a Call
                <CalendarClock className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Navigation Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto relative z-20 pointer-events-none">
            {/* Card 1: CRM Integrations */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col items-center text-center p-10 md:p-16 rounded-4xl border border-border bg-surface shadow-sm justify-between"
            >
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans tracking-tight mb-4 text-brand">
                  CRM Integrations
                </h2>
                <p className="text-base md:text-lg text-muted font-medium mb-6 max-w-md leading-snug">
                  We sync leads, calendar events, and job details directly to
                  Salesforce, HubSpot, Zoho, JobNimbus, and many more other
                  CRMs.
                </p>
              </div>
              <div className="inline-block px-6 py-3 rounded-xl bg-brand text-white hover:text-brand border border-brand/50 font-sans text-md font-semibold hover:bg-transparent transition-colors">
                Supports 35+ CRMs
              </div>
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
                  text="CONNECT 12 CHANNELS • INSTANT CRM SYNC • "
                  onHover="speedUp"
                  spinDuration={20}
                  className="text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="flex z-15 flex-col items-center text-center p-10 md:p-16 rounded-4xl bg-zinc-950 text-white border border-border shadow-xl relative overflow-hidden h-full justify-between"
              >
                {/* Mesh glowing accents */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand/35 rounded-full blur-[90px] pointer-events-none z-0" />
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[90px] pointer-events-none z-0" />

                <div className="relative z-10 flex flex-col items-center">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans text-accent-2 tracking-tight mb-4">
                    Communication Channels
                  </h2>
                  <p className="text-base md:text-lg text-white/90 mb-6 max-w-md leading-snug">
                    We connect to multiple channels like voice calls, SMS,
                    email, website chatbots & forms, Facebook & Instagram lead
                    forms & DMs, WhatsApp etc.
                  </p>
                </div>
                <div className="inline-block px-6 py-3 rounded-xl border border-accent-2/50 bg-transparent text-accent-2 hover:text-main font-sans text-md font-semibold hover:bg-accent-2 transition-colors">
                  Connects with 12 Channels
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CRM Partners Section */}
      <div id="crms" className="w-full border-t border-border">
        <CrmPartnersSection />
      </div>

      {/* 10 Channels Coverage and Integrations Grid */}
      <div id="channels" className="w-full">
        <ChannelsGrid />
      </div>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-bg" />

      {/* ─── FAQ Section ─── */}
      <Faq faqs={integrationsFaqs} className="bg-surface mt-0" />
    </main>
  );
}
