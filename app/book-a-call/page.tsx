"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Info, ArrowRight, Star } from "lucide-react";
import CalEmbed from "@/components/shared/cal-com";
import Image from "next/image";

export default function BookCallPage() {
  return (
    <main className="flex-1 flex flex-col w-full relative bg-bg overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-bg">
        {/* Background Gradients & Grid */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full bg-accent-3/40 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[20%] right-[-30%] w-[85%] h-[85%] rounded-full bg-accent-2/30 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-20%] left-[0%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto px-2 w-full z-10 flex flex-col items-center justify-center gap-16 py-12">
          <div className="w-full flex flex-col items-center text-center max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-brand">
                1-on-1 Strategy Session
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-2 md:mb-4 leading-none tracking-tight"
            >
              Book your 30-minute <br />
              <span className="text-gradient-underline">
                strategy call.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-muted mb-6 font-medium mx-auto max-w-4xl"
            >
              We'll map where your leads are leaking and show you exactly what
              we'd capture — no pressure, no fluff.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mb-6 mx-auto"
            >
              <a
                href="#calendar-section"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
              >
                Select a Date & Time
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>

            {/* Overlapping Avatars and Trust Text */}
            <div className="w-full border-t border-border pt-8 mt-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
                {/* Avatar Stack */}
                <div className="flex -space-x-3 overflow-hidden">
                  <Image
                    src="https://i.pravatar.cc/100?img=33"
                    alt="Client Avatar 1"
                    width={32}
                    height={32}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-bg object-cover"
                  />
                  <Image
                    src="https://i.pravatar.cc/100?img=12"
                    alt="Client Avatar 2"
                    width={32}
                    height={32}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-bg object-cover"
                  />
                  <Image
                    src="https://i.pravatar.cc/100?img=47"
                    alt="Client Avatar 3"
                    width={32}
                    height={32}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-bg object-cover"
                  />
                  <Image
                    src="https://i.pravatar.cc/100?img=60"
                    alt="Client Avatar 4"
                    width={32}
                    height={32}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-bg object-cover"
                  />
                  <Image
                    src="https://i.pravatar.cc/100?img=65"
                    alt="Client Avatar 5"
                    width={32}
                    height={32}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-bg object-cover"
                  />
                </div>
                {/* Trust Text & Stars */}
                <div className="flex flex-col items-center sm:items-start gap-1">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-amber-500 text-amber-500"
                      />
                    ))}
                    <span className="text-xs font-sans font-bold text-main ml-1.5">
                      5.0 Rating
                    </span>
                  </div>
                  <p className="text-sm font-sans font-semibold text-muted leading-tight">
                    Trusted by <span className="text-brand font-bold">50+</span>{" "}
                    home service businesses across the US & Canada
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid & Calendar Section */}
      <section
        id="calendar-section"
        className="relative z-10 py-9 md:py-18 border-t border-border/50 max-w-7xl mx-auto px-4 w-full space-y-16"
      >
        {/* Bullets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-surface/50 backdrop-blur-md border border-border/80 p-6 rounded-2xl flex flex-col justify-between shadow-xs hover:border-brand/35 hover:shadow-md transition-all duration-300">
            <div>
              <div className="bg-brand/10 p-2 rounded-xl w-fit mb-3 text-brand">
                <Check className="w-5 h-5 text-brand" strokeWidth={3.5} />
              </div>
              <h4 className="text-base font-sans font-bold text-main">
                See your missed-lead math
              </h4>
              <p className="text-xs text-muted font-medium mt-1 leading-normal">
                Calculate the true revenue value of calls hitting your
                voicemail.
              </p>
            </div>
          </div>

          <div className="bg-surface/50 backdrop-blur-md border border-border/80 p-6 rounded-2xl flex flex-col justify-between shadow-xs hover:border-brand/35 hover:shadow-md transition-all duration-300">
            <div>
              <div className="bg-brand/10 p-2 rounded-xl w-fit mb-3 text-brand">
                <Check className="w-5 h-5 text-brand" strokeWidth={3.5} />
              </div>
              <h4 className="text-base font-sans font-bold text-main">
                Get a custom plan & pricing
              </h4>
              <p className="text-xs text-muted font-medium mt-1 leading-normal">
                Custom layout of the channels, scripts, and CRM syncs you need.
              </p>
            </div>
          </div>

          <div className="bg-surface/50 backdrop-blur-md border border-border/80 p-6 rounded-2xl flex flex-col justify-between shadow-xs hover:border-brand/35 hover:shadow-md transition-all duration-300">
            <div>
              <div className="bg-brand/10 p-2 rounded-xl w-fit mb-3 text-brand">
                <Check className="w-5 h-5 text-brand" strokeWidth={3.5} />
              </div>
              <h4 className="text-base font-sans font-bold text-main">
                Walk away with value either way
              </h4>
              <p className="text-xs text-muted font-medium mt-1 leading-normal">
                Actionable advice on your intake funnel, whether you hire us or
                not.
              </p>
            </div>
          </div>
        </div>

        {/* Full-width Calendar Container */}
        <div className="bg-surface/60 backdrop-blur-md border border-border/85 rounded-3xl overflow-hidden shadow-lg h-[700px] w-full relative p-4">
          <CalEmbed />
        </div>

        {/* Fallback Email Notice */}
        <div className="p-4 bg-surface/50 backdrop-blur-md border border-border/80 rounded-2xl flex items-center justify-center gap-3 text-xs text-muted max-w-md mx-auto shadow-xs">
          <Info className="w-4 h-4 text-brand shrink-0 animate-pulse" />
          <span>
            Prefer email instead? Reach us directly at{" "}
            <a
              href="mailto:contact@zeroheadache.co"
              className="font-bold underline hover:text-brand transition-colors"
            >
              contact@zeroheadache.co
            </a>
            .
          </span>
        </div>
      </section>
    </main>
  );
}
