"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  PhoneIncoming,
  Ear,
  CircleCheckBig,
  BotMessageSquare,
} from "lucide-react";
import { TrustLine } from "@/components/shared/trust-line";
import TestimonialsSection from "@/components/testimonials";
import Faq from "@/components/faq";
import { tryOurAiFaqs } from "@/lib/faqs";
import ComparisonTable from "@/components/comparison";

const DEMO_IMAGES = [
  "https://images.pexels.com/photos/4254162/pexels-photo-4254162.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/5463575/pexels-photo-5463575.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/37704251/pexels-photo-37704251.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/32055757/pexels-photo-32055757.jpeg?auto=compress&cs=tinysrgb&w=800",
];

export default function TryOurAiContent() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % DEMO_IMAGES.length);
    }, 3000); // changes every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-bg relative flex flex-col items-center w-full z-10">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
      </div>

      <div className="flex flex-col items-center text-center relative z-10 max-w-7xl mx-auto pt-22 pb-2 md:pt-32 w-full px-2 md:px-0">
        {/* Hero Section */}
        <div className="text-center relative w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Let AI Answer Your Call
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
            className="text-5xl ml-2 sm:text-6xl md:text-8xl font-serif text-main leading-12.5 sm:leading-tight md:leading-25 tracking-tight md:tracking-[-3.5px] mb-3 md:mb-6 italic mx-auto"
          >
            Hear It Before{" "}
            <span className="text-gradient-underline">You Hire It.</span>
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
            className="text-base sm:text-lg md:text-xl text-main font-medium mx-auto max-w-4xl leading-tight md:leading-snug"
          >
            <span className="block sm:hidden">
              Call our AI CSR now. It picks up in under 10 seconds, qualifies
              your inquiry, and books a meeting straight into our calendar.
            </span>
            <span className="hidden sm:inline">
              Call our AI CSR. It picks up in under 10 seconds, asks qualifying
              questions, and determines if you fit our ideal customer profile.
              It then books a meeting on our calendar. Judge the voice quality
              and latency yourself.
            </span>
          </motion.p>
        </div>
        <TrustLine className="pt-5 md:pt-6 mb-2.5 md:mb-5" />
      </div>

      {/* Direct Call Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.4 }}
        className="w-full max-w-2xl mx-auto text-center px-2 md:px-0"
      >
        <a
          href="tel:+14244607084"
          className="inline-flex items-center justify-center gap-2.5 md:gap-3.5 bg-brand text-white font-semibold text-lg md:text-2xl py-2.5 px-5 md:px-8 md:py-4 rounded-xl border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:border-accent hover:bg-accent hover:-translate-y-0.5 group cursor-pointer"
        >
          <PhoneIncoming className="md:w-6 md:h-6 w-4.5 h-4.5 text-white/90 shrink-0 group-hover:scale-110 transition-transform duration-200" />
          <span>+1 (424) 460 7084</span>
          <span className="text-[10px] md:text-xs font-sans font-bold bg-white/20 text-white px-2.5 py-0.5 md:py-1 rounded-full uppercase tracking-wider border border-white/20 shadow-xs shrink-0 flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Live 24/7
          </span>
        </a>
        <p className="text-muted font-medium mt-4 text-xs md:text-sm mx-auto max-w-md leading-tight md:leading-snug">
          Call from your mobile. It picks up in &lt;10 seconds. Available 24/7.
          <br className="hidden md:inline" /> If you would not let it answer
          your phones, neither would we.
        </p>
      </motion.div>

      {/* ─── How It Works ─── */}
      <section className="w-full pt-4 md:pt-8 pb-9 md:pb-18 relative z-10 px-2 md:px-0">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 pt-4 md:pt-10 md:border-t border-border items-stretch">
            <div className="md:col-span-5 flex flex-col h-full">
              <h2 className="text-4xl md:text-5xl font-serif text-main font-semibold md:mb-4 leading-tight tracking-tight italic order-2 md:order-1 mt-4 md:mt-0">
                The full call, start to finish.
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
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1.18 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: 0.8 },
                      scale: { duration: 3.5, ease: "easeOut" },
                    }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <Image
                      src={DEMO_IMAGES[currentImageIndex]}
                      alt="Zero Headache Demo Flow"
                      fill
                      className="object-cover object-center"
                      priority={currentImageIndex === 0}
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            <div className="md:col-span-7 space-y-5 sm:space-y-6 md:space-y-8 flex flex-col justify-center">
              <div className="border-l-2 md:border-l-3 border-accent pl-4 sm:pl-6 md:pl-8 space-y-1.5 sm:space-y-2 md:space-y-3 py-1 sm:py-2 md:py-3">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-brand italic">
                  1. The AI picks up your call.
                </h3>
                <p className="text-base md:text-lg text-muted font-medium leading-snug sm:leading-relaxed">
                  As soon you dial our number, our AI picks up in under 10
                  seconds and greets you the same way it would greet a customer
                  calling your business.
                </p>
              </div>

              <div className="border-l-2 md:border-l-3 border-accent pl-4 sm:pl-6 md:pl-8 space-y-1.5 sm:space-y-2 md:space-y-3 py-1 sm:py-2 md:py-3">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-brand italic">
                  2. It asks about your business.
                </h3>
                <p className="text-base md:text-lg text-muted font-medium leading-snug sm:leading-relaxed">
                  Then our AI collects your name, company name, industry, number
                  of locations, what CRM you use, etc. These are the details
                  that we need to prepare for the call.
                </p>
              </div>

              <div className="border-l-2 md:border-l-3 border-accent pl-4 sm:pl-6 md:pl-8 space-y-1.5 sm:space-y-2 md:space-y-3 py-1 sm:py-2 md:py-3">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-brand italic">
                  3. It books a 30-minute meeting.
                </h3>
                <p className="text-base md:text-lg text-muted font-medium leading-snug sm:leading-relaxed">
                  The agent checks our calendar for open slots and schedules a
                  30-minute call with our team. You pick the time that works for
                  you, right there on the phone.
                </p>
              </div>

              <div className="border-l-2 md:border-l-3 border-accent pl-4 sm:pl-6 md:pl-8 space-y-1.5 sm:space-y-2 md:space-y-3 py-1 sm:py-2 md:py-3">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-brand italic">
                  4. You get a confirmation.
                </h3>
                <p className="text-base md:text-lg text-muted font-medium leading-snug sm:leading-relaxed">
                  After the call ends, you receive a booking confirmation by
                  email or SMS with the date, time, and a calendar invite. No
                  follow-up needed from our side.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What to Expect ─── */}
      <section className="w-full bg-surface py-12 md:py-18 relative z-10 px-2 md:px-0">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Before you dial
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl sm:text-5xl md:text-6xl text-main mb-2.5 md:mb-3.5 leading-9.5 md:leading-none ml-2 tracking-[-0.5] text-center"
          >
            Here's What the Call{" "}
            <span className="text-gradient-underline">Sounds Like.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="mx-auto text-base md:text-lg text-muted text-center leading-snug font-medium max-w-3xl mb-6 md:mb-8"
          >
            The first card lists what the agent will say and do. The second
            lists what to listen for so you can judge the quality yourself.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            {/* What the AI does on the call */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4 }}
              className="p-5 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl border border-border bg-bg shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand/5 border border-brand/20 flex items-center justify-center shrink-0">
                  <BotMessageSquare className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-brand" />
                </div>
                <h3 className="text-2xl md:text-3xl italic font-serif font-bold text-brand">
                  What the AI does on the call?
                </h3>
              </div>
              <ul className="space-y-2.5 md:space-y-3.5">
                {[
                  "Picks up & greets you as our AI front desk - Zeha.",
                  "Asks for your name, company name & your business type.",
                  "Asks for your operated locations & sources of your leads.",
                  "Asks what CRM or scheduling tool you currently use.",
                  "Checks the calendar & books a 30-minute call with us.",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 sm:gap-3">
                    <CircleCheckBig className="w-4 h-4 text-brand shrink-0" />
                    <span className="text-main text-sm md:text-lg font-medium leading-tight md:leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* What to pay attention to */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="p-5 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl border border-border bg-bg shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-accent/5 border border-accent/20 flex items-center justify-center shrink-0">
                  <Ear className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-accent" />
                </div>
                <h3 className="text-2xl md:text-3xl italic font-serif font-bold text-accent">
                  What to pay attention to?
                </h3>
              </div>
              <ul className="space-y-2.5 sm:space-y-3.5">
                {[
                  "Pickup speed. It should answer in under 10 seconds.",
                  "Whether the voice sounds natural or like a recording.",
                  "How it handles pauses, interruptions, noise, and questions.",
                  "Whether it matches your pace or plows through a script.",
                  "If you'd let this voice answer your business line tomorrow.",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 sm:gap-3">
                    <CircleCheckBig className="w-4 h-4 text-accent shrink-0" />
                    <span className="text-main text-sm md:text-lg font-medium leading-tight md:leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <TestimonialsSection className="bg-bg" />

      {/* Competitor comparison matrix */}
      <ComparisonTable />

      {/* Interactive FAQs Accordion */}
      <Faq faqs={tryOurAiFaqs} className="bg-surface -mt-54" />
    </main>
  );
}
