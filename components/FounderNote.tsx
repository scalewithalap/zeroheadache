"use client";

import React from "react";
import Image from "next/image";
import { TrendingUp, Zap } from "lucide-react";

export default function FounderNote() {
  return (
    <section
      className="py-24 bg-transparent text-text-main relative"
      id="founder-note"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent-2/15 dark:bg-accent-2/5 filter blur-3xl animate-pulse" />
      </div>

      <div className="mx-auto max-w-5xl px-2 w-full relative z-10">
        <div className="bg-surface dark:bg-surface-2 border border-border-color rounded-4xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
          {/* Text Half */}
          <div className="p-8 md:p-12 lg:p-16 md:col-span-7 flex flex-col justify-center text-left">
            <span className="text-xs font-sans uppercase tracking-widest text-brand mb-6 bg-brand/10 dark:bg-brand/20 px-2.5 py-1 rounded-md w-fit">
              A Message From The Founder
            </span>

            <blockquote className="text-2xl md:text-3xl font-serif text-text-main leading-normal mb-6 italic">
              "I'm Alap. Before this I ran an operating business for six years
              and exited it — so I know exactly what a missed call costs. We
              design, build, and run the whole system, sync it to your CRM, and
              back it with a monthly SLA."
            </blockquote>

            <div>
              <div className="font-semibold text-text-main text-base">
                Alap Putatunda
              </div>
              <div className="text-sm text-text-muted mt-1 font-sans">
                Founder, Scale with Alap
              </div>
            </div>
          </div>

          {/* Image Half */}
          <div className="md:col-span-5 relative w-full h-[350px] md:h-full min-h-[400px] bg-surface-2">
            <Image
              src="/alap.webp"
              alt="Alap Putatunda - Founder of Scale with Alap"
              fill
              sizes="(max-w-768px) 100vw, 40vw"
              className="object-cover"
              priority
            />
            {/* Border frame effects */}
            <div className="absolute inset-0 border-l border-border-color hidden md:block" />
          </div>
        </div>
      </div>

      {/* Stat Callouts Row */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 max-w-5xl mx-auto px-2">
        <div className="flex items-center gap-2 bg-success-green/5 border border-success-green/15 text-success-green px-4 py-2 rounded-xl">
          <TrendingUp className="w-4 h-4 shrink-0" />
          <span className="text-sm font-semibold font-sans">
            AI front-desk agents have recovered $42,000+ annually for businesses
            like yours.
          </span>
        </div>
        <div className="flex items-center gap-2 bg-accent-ember/5 border border-accent-ember/15 text-accent-ember px-4 py-2 rounded-xl">
          <Zap className="w-4 h-4 shrink-0" />
          <span className="text-sm font-semibold font-sans">
            Under 60-second response guaranteed (SLA).
          </span>
        </div>
      </div>
    </section>
  );
}
