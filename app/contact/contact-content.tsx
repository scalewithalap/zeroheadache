"use client";

import React from "react";
import { motion } from "framer-motion";
import TestimonialsSection from "@/components/testimonials";
import CircularText from "@/components/shared/circular-text";
import Faq from "@/components/faq";
import FounderNote from "@/components/founder";
import Link from "next/link";
import { contactFaqs } from "@/lib/faqs";
import Image from "next/image";
import { CalendarClock } from "lucide-react";

export default function ContactContent() {
  return (
    <main className="min-h-screen bg-bg relative overflow-hidden">
      <section className="relative z-10 pt-22 pb-10 md:pb-20 md:pt-32">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>
        <div className="mx-auto max-w-7xl relative z-10">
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight"
            >
              Got Questions?{" "}
              <span className="text-gradient-underline">
                We're Here to Help.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-main font-medium mx-auto max-w-4xl"
            >
              Call the number below. Our AI receptionist picks up in under 10
              seconds, the same speed it answers for your customers. Test the
              voice and the latency yourself. Want a human instead? Email or
              WhatsApp us and we will reply within one business day.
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
                Book a Call
                <CalendarClock className="w-4 h-4" />
              </Link>
            </motion.div>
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
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans tracking-tight mb-4 text-brand">
                Zeha (AI Receptionist)
              </h2>
              <p className="text-base md:text-lg text-muted font-medium mb-6 max-w-md leading-snug">
                Call our AI receptionist directly from your mobile. It picks up
                in under 5 seconds.
              </p>
              <Link
                href="tel:+14244607084"
                className="inline-block px-6 py-3 rounded-xl bg-brand text-white hover:text-brand border border-brand/50 font-sans text-md font-semibold hover:bg-transparent transition-colors"
              >
                +1 (424) 460-7084
              </Link>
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
                className="flex z-15 flex-col items-center text-center p-10 md:p-18 rounded-4xl bg-zinc-950 text-white border border-border shadow-xl relative overflow-hidden h-full"
              >
                {/* Mesh glowing accents */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand/35 rounded-full blur-[90px] pointer-events-none z-0" />
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[90px] pointer-events-none z-0" />

                <div className="relative z-10 flex flex-col items-center">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans text-accent-2 tracking-tight mb-4">
                    Sales & Support
                  </h2>
                  <p className="text-base md:text-lg text-white/90 mb-6 max-w-md leading-snug">
                    Our current & new clients can reach our human team directly
                    via email or WhatsApp.
                  </p>
                  <div className="flex flex-col md:flex-row md:items-center gap-2.5 md:gap-4">
                    <Link
                      href="mailto:contact@zeroheadache.co"
                      className="inline-block px-6 py-3 rounded-xl border border-success/50 bg-transparent text-success hover:text-main font-sans text-md font-semibold hover:bg-success transition-colors"
                    >
                      contact@zeroheadache.co
                    </Link>
                    <Link
                      href="https://wa.me/917980301128"
                      target="_blank"
                      className="inline-block px-6 py-3 rounded-xl border border-accent-2/50 bg-transparent text-accent-2 hover:text-main font-sans text-md font-semibold hover:bg-accent-2 transition-colors"
                    >
                      WhatsApp
                    </Link>
                  </div>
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

      {/* ─── Founder Note Section ─── */}
      <FounderNote />

      {/* Interactive FAQs Accordion */}
      <Faq faqs={contactFaqs} className="bg-surface mt-0" />
    </main>
  );
}
