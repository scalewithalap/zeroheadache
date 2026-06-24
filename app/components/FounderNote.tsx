"use client";

import React from "react";
import Image from "next/image";

export default function FounderNote() {
  return (
    <section
      className="py-24 bg-bg text-text-main relative overflow-hidden"
      id="founder-note"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent-2/15 dark:bg-accent-2/5 filter blur-3xl animate-pulse" />
      </div>

      <div className="mx-auto max-w-5xl px-4 md:px-8 w-full relative z-10">
        <div className="bg-surface dark:bg-surface-2 border border-border-color rounded-[32px] overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
          {/* Text Half */}
          <div className="p-8 md:p-12 lg:p-16 md:col-span-7 flex flex-col justify-center text-left">
            <span className="text-[10px] font-sans uppercase tracking-widest text-brand mb-6 bg-brand/10 dark:bg-brand/20 px-2.5 py-1 rounded-md w-fit">
              A Message From The Founder
            </span>

            <blockquote className="text-2xl md:text-3xl font-serif text-text-main leading-relaxed mb-8 italic">
              "I'm Alap. Before this I ran an operating business for six years
              and exited it — so I know exactly what a missed call costs. We
              design, build, and run the whole system, sync it to your CRM, and
              back it with a monthly SLA."
            </blockquote>

            <div>
              <div className="font-semibold text-text-main text-base">
                Alap Putatunda
              </div>
              <div className="text-xs text-text-muted mt-1 font-sans">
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
    </section>
  );
}
