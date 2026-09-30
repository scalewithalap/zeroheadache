"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { TrustLine } from "@/components/shared/trust-line";
import { motion, AnimatePresence } from "motion/react";
import Faq from "@/components/faq";
import { aboutFaqs } from "@/lib/faqs";
import TestimonialsSection from "@/components/testimonials";
import Link from "next/link";
import CircularText from "@/components/shared/circular-text";
import FounderNote from "@/components/founder";
import {
  DollarSign,
  Headphones,
  CalendarClock,
  PhoneIncoming,
} from "lucide-react";
import DemoCallsModal from "@/components/demo-calls/demo-calls-modal";

const ABOUT_IMAGES = [
  "https://images.pexels.com/photos/12932359/pexels-photo-12932359.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/7812853/pexels-photo-7812853.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/5025669/pexels-photo-5025669.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/8986038/pexels-photo-8986038.jpeg?auto=compress&cs=tinysrgb&w=800",
];

export default function AboutContent() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % ABOUT_IMAGES.length);
    }, 2500); // changes every 2.5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-bg relative overflow-hidden">
      <section className="relative z-10 pt-22 pb-10 md:pb-20 md:pt-32">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
          <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
          <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto max-w-7xl relative z-10 px-2 md:px-0">
          <div className="text-center mb-8 md:mb-12 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
                Our Story & Mission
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
              We Hated Missed Calls.
              <br />
              <span className="text-gradient-underline">So We Fixed Them.</span>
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
                We kept watching local service businesses lose bookings from
                missed calls. Zero Headache answers instantly & secures the
                booking.
              </span>
              <span className="hidden sm:inline">
                We kept watching local service businesses lose bookings for one
                reason: they could not get to the phone. Zero Headache answers
                the second it rings, qualifies the lead, and puts the booking
                straight on your calendar & CRM.
              </span>
            </motion.p>

            <TrustLine className="pt-7 md:pt-9" />
          </div>

          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
            {/* AI Front Desk Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-col items-center text-center p-6 sm:p-10 md:p-12 lg:p-14 rounded-3xl md:rounded-4xl border border-border bg-surface shadow-sm"
            >
              <h2 className="text-3xl md:text-5xl tracking-tight mb-4 sm:mb-6 text-brand font-semibold">
                Our Mission
              </h2>
              <p className="text-base md:text-lg text-muted font-medium mb-3 md:mb-4 leading-snug sm:leading-relaxed">
                Zero Headache stops missing leads for local service businesses.
                We build & manage AI front desks that respond to leads, qualify
                the leads, book the appointments, and sync everything to your
                CRM. So business owners can focus on the actual work instead of
                the phone.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mt-2">
                <Link
                  href="/pricing"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-sm sm:text-base md:text-lg px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:border-accent hover:bg-accent hover:-translate-y-0.5 group cursor-pointer text-center"
                >
                  <span className="mt-px">Explore Pricing</span>
                  <DollarSign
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
                className="flex z-15 flex-col items-center text-center p-6 sm:p-10 md:p-12 lg:p-14 rounded-3xl md:rounded-4xl bg-zinc-950 text-white border border-border shadow-xl relative overflow-hidden h-full"
              >
                {/* Mesh glowing accents */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand/35 rounded-full blur-[90px] pointer-events-none z-0 glow-orb" />
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-[90px] pointer-events-none z-0 glow-orb" />

                <h2 className="text-3xl md:text-5xl text-accent tracking-tight mb-3 sm:mb-6 font-semibold">
                  Our Vision
                </h2>
                <p className="text-base md:text-lg text-white/85 font-medium mb-3 md:mb-4 leading-snug sm:leading-relaxed">
                  Consumers expect immediate answers. We provide a fully-managed
                  service so local businesses can answer every lead and schedule
                  every job 24 hours a day. This eliminates the need for human
                  dispatchers and ensures no lead is lost to voicemail.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mt-2">
                  <Link
                    href="/book-a-call"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-success text-main font-semibold text-sm sm:text-base md:text-lg px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl border-2 border-success transition-all duration-300 shadow-md hover:shadow-lg hover:bg-transparent hover:text-success hover:-translate-y-0.5 group cursor-pointer text-center"
                  >
                    <span className="mt-px">Book a Free Audit</span>
                    <CalendarClock
                      size={18}
                      className="sm:w-5 sm:h-5"
                      strokeWidth={2.5}
                    />
                  </Link>
                  <Link
                    href="/try-our-ai"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent-3 text-main font-semibold text-sm sm:text-base md:text-lg px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl border-2 border-accent-3/50 hover:border-accent-3 hover:bg-transparent hover:text-accent-3 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer text-center"
                  >
                    <span className="mt-px">Talk to Our AI</span>
                    <PhoneIncoming
                      size={18}
                      className="sm:w-5 sm:h-5"
                      strokeWidth={2.5}
                    />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pt-8 md:pt-12 border-t border-border items-stretch">
            <div className="md:col-span-5 flex flex-col h-full">
              <h2 className="text-4xl md:text-5xl font-serif text-main font-semibold md:mb-4 leading-10.5 md:leading-13.5 tracking-tight italic order-2 md:order-1 mt-4 md:mt-0">
                Three things we know to be true about local businesses.
              </h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="relative w-full flex-1 aspect-4/3 md:aspect-auto rounded-3xl overflow-hidden border border-border/60 shadow-sm min-h-64 sm:min-h-75 order-1 md:order-2"
              >
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <Image
                      src={ABOUT_IMAGES[currentImageIndex]}
                      alt="Local business trades"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-center"
                      priority={currentImageIndex === 0}
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            <div className="md:col-span-7 space-y-6 sm:space-y-8 md:space-y-10 flex flex-col justify-center">
              <div className="border-l-2 md:border-l-3 border-accent pl-4 sm:pl-6 md:pl-8 space-y-2 md:space-y-3 py-1.5 sm:py-2 md:py-4">
                <h3 className="text-2xl md:text-3xl font-semibold text-brand italic leading-7 md:leading-tight">
                  1. Operators should focus on the work, not the phone.
                </h3>
                <p className="text-base md:text-lg text-muted font-medium leading-tight sm:leading-snug">
                  Running a local service business requires direct attention to
                  the job at hand. Answering incoming calls interrupts the
                  workflow. Relying on technicians to double as dispatchers
                  slows down operations and introduces scheduling errors.
                </p>
              </div>

              <div className="border-l-2 md:border-l-3 border-accent pl-4 sm:pl-6 md:pl-8 space-y-2 md:space-y-3 py-1.5 sm:py-2 md:py-4">
                <h3 className="text-2xl md:text-3xl font-semibold text-brand italic leading-7 md:leading-tight">
                  2. Marketing is useless if nobody answers.
                </h3>
                <p className="text-base md:text-lg text-muted font-medium leading-tight sm:leading-snug">
                  Businesses pay to drive traffic to their websites and phone
                  numbers. When a lead reaches voicemail, they usually hang up
                  and call a competitor. A lead answered within two minutes is
                  far more likely to book than one called back in thirty. Speed
                  is the single biggest factor in who gets the job.
                </p>
              </div>

              <div className="border-l-2 md:border-l-3 border-accent pl-4 sm:pl-6 md:pl-8 space-y-2 md:space-y-3 py-1.5 sm:py-2 md:py-4">
                <h3 className="text-2xl md:text-3xl font-semibold text-brand italic leading-7 md:leading-tight">
                  3. Response time determines who gets the job.
                </h3>
                <p className="text-base md:text-lg text-muted font-medium leading-tight sm:leading-snug">
                  Customers prioritize immediate communication when hiring local
                  services. The first business to answer the phone and schedule
                  the job wins it 80% of the time. Speed beats price. Speed
                  beats brand. Speed beats everything except already standing in
                  their driveway.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Founder Note Section ─── */}
      <FounderNote className="bg-surface" />

      {/* ─── Testimonials Section ─── */}
      <TestimonialsSection className="bg-bg" />

      {/* Interactive FAQs Accordion */}
      <Faq
        faqs={aboutFaqs}
        className="bg-surface mt-0 border-t border-border"
      />

      {/* Demo Calls Modal */}
      <DemoCallsModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </main>
  );
}
