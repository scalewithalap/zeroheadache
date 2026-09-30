"use client";

import React, { useState } from "react";
import { AlertCircle, CalendarClock, Headphones, HomeIcon } from "lucide-react";
import Link from "next/link";
import DemoCallsModal from "@/components/demo-calls/demo-calls-modal";

export default function NotFoundContent() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <main className="flex-1 flex flex-col w-full relative pt-28 items-center justify-center min-h-screen">
      <section className="relative z-10 py-16 px-4 text-center max-w-3xl space-y-4 mx-auto">
        <div className="bg-accent/5 p-4 rounded-full w-fit mx-auto border border-accent/10">
          <AlertCircle className="w-12 h-12 text-accent" />
        </div>

        <h1 className="text-4xl md:text-5xl font-serif text-main leading-snug">
          This page went unanswered. <br />
          <span className="italic text-accent text-5xl md:text-6xl font-semibold">
            Ironic, we know.
          </span>
        </h1>

        <p className="text-base md:text-lg text-muted max-w-lg mx-auto font-medium leading-snug">
          The link's broken. But your leads don't have to be.
          <br />
          Let's get you back on track.
        </p>

        {/* Action Buttons styled like industries-content.tsx */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 md:gap-3.5 pt-4 px-2">
          <Link
            href="/book-a-call"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-sm sm:text-base md:text-lg px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:border-accent hover:bg-accent hover:-translate-y-0.5 group cursor-pointer text-center"
          >
            <span className="mt-px">Book a Free Audit</span>
            <CalendarClock
              size={18}
              className="sm:w-5 sm:h-5"
              strokeWidth={2.5}
            />
          </Link>

          <button
            type="button"
            onClick={() => setIsDemoModalOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-transparent border-2 border-brand hover:border-accent hover:text-accent text-brand font-semibold text-sm sm:text-base md:text-lg px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer text-center"
          >
            <Headphones size={18} className="sm:w-5 sm:h-5" strokeWidth={2.5} />
            <span className="mt-px">Hear the AI in Action</span>
          </button>
        </div>

        {/* Back to Home Text Link */}
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm md:text-base font-semibold text-muted hover:text-brand transition-colors duration-200 cursor-pointer"
          >
            <HomeIcon className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>

      <DemoCallsModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </main>
  );
}
