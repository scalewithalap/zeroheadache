import React from "react";
import { Check, Info } from "lucide-react";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import CalEmbed from "@/components/CalEmbed";

export const metadata = {
  title: "Book a Strategy Call — Scale with Alap",
  description:
    "Schedule your 30-minute missed-lead analysis. See your math, map leaks, and get a custom plan.",
};

export default function BookCallPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 flex flex-col w-full relative pt-28">
        <div className="absolute inset-0 z-0 pointer-events-none bg-grid-pattern opacity-[0.2]" />

        <section className="relative z-10 py-12 md:py-20 max-w-6xl mx-auto px-4 w-full text-center space-y-12">
          {/* Header Copy */}
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 bg-brand/5 px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-widest text-brand border border-brand/10">
              1-on-1 Strategy Session
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-main leading-tight">
              Book your 30-minute strategy call
            </h1>
            <p className="text-lg text-muted leading-relaxed font-medium">
              We&apos;ll map where your leads are leaking and show you exactly what
              we&apos;d capture — no pressure, no fluff.
            </p>
          </div>

          {/* Bullets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
            <div className="bg-surface border border-border p-6 rounded-2xl flex flex-col justify-between shadow-xs">
              <div>
                <div className="bg-success/10 p-1.5 rounded-full w-fit mb-3">
                  <Check className="w-4 h-4 text-success" />
                </div>
                <h4 className="text-base font-sans font-bold text-main">
                  See your missed-lead math
                </h4>
                <p className="text-xs text-muted font-medium mt-1">
                  Calculate the true revenue value of calls hitting your
                  voicemail.
                </p>
              </div>
            </div>

            <div className="bg-surface border border-border p-6 rounded-2xl flex flex-col justify-between shadow-xs">
              <div>
                <div className="bg-success/10 p-1.5 rounded-full w-fit mb-3">
                  <Check className="w-4 h-4 text-success" />
                </div>
                <h4 className="text-base font-sans font-bold text-main">
                  Get a custom plan &amp; pricing
                </h4>
                <p className="text-xs text-muted font-medium mt-1">
                  Custom layout of the channels, scripts, and CRM syncs you
                  need.
                </p>
              </div>
            </div>

            <div className="bg-surface border border-border p-6 rounded-2xl flex flex-col justify-between shadow-xs">
              <div>
                <div className="bg-success/10 p-1.5 rounded-full w-fit mb-3">
                  <Check className="w-4 h-4 text-success" />
                </div>
                <h4 className="text-base font-sans font-bold text-main">
                  Walk away with value either way
                </h4>
                <p className="text-xs text-muted font-medium mt-1">
                  Actionable advice on your intake funnel, whether you hire
                  us or not.
                </p>
              </div>
            </div>
          </div>

          {/* Full-width Calendar Container */}
          <div className="bg-white border border-border rounded-3xl overflow-hidden shadow-sm h-[700px] w-full relative p-4 max-w-5xl mx-auto">
            <CalEmbed />
          </div>

          {/* Fallback Email Notice */}
          <div className="p-4 bg-surface border border-border rounded-2xl flex items-center justify-center gap-3 text-xs text-muted max-w-md mx-auto">
            <Info className="w-4 h-4 text-brand shrink-0" />
            <span>
              Prefer email instead? Reach us directly at{" "}
              <a
                href="mailto:hi@scalewithalap.com"
                className="font-bold underline hover:text-brand"
              >
                hi@scalewithalap.com
              </a>
              .
            </span>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
