"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FounderNote from "@/components/founder";
import Faq from "@/components/faq";
import { aboutFaqs } from "@/lib/faqs";
import TestimonialsSection from "@/components/testimonials";
import Link from "next/link";
import CircularText from "@/components/shared/circular-text";
import { CalendarClock } from "lucide-react";

export default function AboutContent() {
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
                Our Story & Mission
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight"
            >
              We Hated Missed Calls.{" "}
              <span className="text-gradient-underline">So We Fixed Them.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-main font-medium mx-auto max-w-6xl md:px-8"
            >
              We ran a pharmaceutical company for six years, then spent years
              building AI systems for clients. The whole time, we kept watching
              local service businesses lose booked jobs for one reason: they
              could not get to the phone. Zero Headache answers the second it
              rings, qualifies the lead and puts the job straight on your
              calendar.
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
              className="flex flex-col items-center text-center p-10 md:p-16 rounded-4xl border border-border bg-surface shadow-sm"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans tracking-tight mb-6 text-brand">
                Our Mission
              </h2>
              <p className="text-lg md:text-xl text-muted font-medium mb-8 leading-normal">
                Zero Headache stops missed calls for local service businesses.
                We build AI agents that answer the phone, qualify the lead, book
                the job, and sync everything to your CRM. Operators focus on the
                actual work instead of the phone lines. This setup ensures every
                marketing dollar spent actually results in a conversation.
              </p>
              <Link
                href="/pricing"
                className="inline-block px-6 py-3 rounded-xl bg-brand text-white hover:text-brand border border-brand/50 font-sans text-lg tracking-wide font-medium hover:bg-transparent transition-colors"
              >
                Explore Pricing
              </Link>
            </motion.div>

            {/* Sales Card Wrapper */}
            <div className="relative h-full">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="absolute -top-21 -right-21 z-10 scale-70 hidden md:block"
              >
                <CircularText
                  text="ZERO MISSED LEADS • BOOK MORE JOBS • "
                  onHover="speedUp"
                  spinDuration={20}
                  className="text-accent"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="flex z-15 flex-col items-center text-center p-10 md:p-16 rounded-4xl bg-zinc-950 text-white border border-border shadow-xl relative overflow-hidden h-full"
              >
                {/* Mesh glowing accents */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand/35 rounded-full blur-[90px] pointer-events-none z-0" />
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[90px] pointer-events-none z-0" />

                <div className="relative z-10 flex flex-col items-center">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans text-accent tracking-tight mb-6">
                    Our Vision
                  </h2>
                  <p className="text-lg md:text-xl text-white/85 font-medium mb-8 leading-normal">
                    Consumers expect immediate answers. We provide a fully
                    managed service so local businesses can answer every lead
                    and schedule every job 24 hours a day. This eliminates the
                    need for human dispatchers and ensures no lead is lost to
                    voicemail.
                  </p>
                  <Link
                    href="/book-a-call"
                    className="inline-block px-6 py-3 rounded-xl border border-success/50 hover:bg-transparent hover:text-success text-main font-sans text-lg font-semibold bg-success transition-colors"
                  >
                    Book a Call
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 md:pt-12 border-t border-border items-stretch">
            <div className="lg:col-span-5 flex flex-col h-full">
              <h2 className="text-3xl md:text-5xl font-serif text-main font-semibold mb-4 md:mb-6 leading-13.5 tracking-tight italic">
                Three things we know to be true about local businesses.
              </h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="relative w-full flex-1 aspect-4/3 lg:aspect-auto rounded-3xl overflow-hidden border border-border/60 shadow-sm"
              >
                <Image
                  src="https://images.pexels.com/photos/37704240/pexels-photo-37704240.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Woodworker workshop"
                  fill
                  className="object-cover object-[center_60%] scale-150"
                />
              </motion.div>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <div className="border-l-3 border-accent pl-6 md:pl-8 space-y-3 py-2 md:py-4">
                <h3 className="text-2xl md:text-3xl font-serif font-semibold text-brand italic">
                  1. Operators should focus on the work, not the phone.
                </h3>
                <p className="text-muted leading-relaxed font-medium text-lg">
                  Running a local service business requires direct attention to
                  the job at hand. Answering incoming calls interrupts the
                  workflow. Relying on technicians to double as dispatchers
                  slows down operations and introduces scheduling errors.
                </p>
              </div>

              <div className="border-l-3 border-accent pl-6 md:pl-8 space-y-3 py-2 md:py-4">
                <h3 className="text-2xl md:text-3xl font-serif font-semibold text-brand italic">
                  2. Marketing is useless if nobody answers.
                </h3>
                <p className="text-muted leading-relaxed font-medium text-lg">
                  Businesses pay to drive traffic to their websites and phone
                  numbers. When a lead reaches voicemail, they usually hang up
                  and call a competitor. A lead answered within two minutes is
                  far more likely to book than one called back in thirty. Speed
                  is the single biggest factor in who gets the job.
                </p>
              </div>

              <div className="border-l-3 border-accent pl-6 md:pl-8 space-y-3 py-2 md:py-4">
                <h3 className="text-2xl md:text-3xl font-serif font-semibold text-brand italic">
                  3. Response time determines who gets the job.
                </h3>
                <p className="text-muted leading-relaxed font-medium text-lg">
                  Customers prioritize immediate communication when hiring local
                  services. The first business to answer the phone and schedule
                  the job wins it 80% of the time. Speed beats price. Speed
                  beats brand. Speed beats everything except being already on
                  the roof.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-surface" />

      {/* ─── Founder Note Section ─── */}
      <FounderNote />

      {/* Interactive FAQs Accordion */}
      <Faq faqs={aboutFaqs} className="bg-surface mt-0" />
    </main>
  );
}
