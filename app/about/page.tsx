import React from "react";
import Image from "next/image";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Scale with Alap — Founder Story",
  description:
    "Learn about the mission and founder behind Scale with Alap — built by operators to recover missed lead revenue.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 flex flex-col w-full relative pt-28">
        <div className="absolute inset-0 z-0 pointer-events-none bg-grid-pattern opacity-[0.2]" />

        <section className="relative z-10 py-16 md:py-24 max-w-5xl mx-auto px-4 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-1.5 bg-brand/5 px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-widest text-brand border border-brand/10">
                Our Story & Mission
              </span>
              <h1 className="text-4xl md:text-6xl font-serif text-main leading-tight">
                We're operators, not a software company that hands you a login.
              </h1>

              <div className="prose text-base md:text-lg text-muted space-y-5 leading-relaxed font-medium">
                <p>
                  Scale with Alap was founded by <strong>Alap Putatunda</strong>
                  . Before this, Alap ran an operating business for six years
                  and exited it — and felt firsthand what a missed call actually
                  costs.
                </p>
                <p>
                  He has since built AI systems, custom automations, and
                  full-stack software for businesses, and started Scale with
                  Alap to fix the single most expensive, most ignored leak in
                  local service:{" "}
                  <strong>leads that ring through to no one</strong>.
                </p>
                <p>
                  Our belief is simple: you already pay marketing and
                  advertising fees to make the phone ring. The highest-ROI thing
                  we can do is make sure <strong>every single ring</strong> gets
                  answered, qualified, booked, and logged — 24/7 — and tie our
                  pricing directly to that outcome. If your calendar isn't
                  filling, we haven't done our job.
                </p>
              </div>

              {/* Core Values / Stance */}
              <div className="space-y-4 pt-6 border-t border-border">
                <h3 className="text-2xl font-serif font-bold text-main">
                  What We Build For:
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium text-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    24/7/365 Persistent Coverage
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Direct CRM Integration
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Outcome-aligned Subscriptions
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Strict 60-Second SLAs
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Profile Column */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="bg-surface border border-border rounded-3xl p-6 shadow-xs relative overflow-hidden">
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6 bg-surface-2">
                  <Image
                    src="/alap.webp"
                    alt="Alap Putatunda"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-serif font-bold text-main">
                    Alap Putatunda
                  </h3>
                  <p className="text-sm font-sans uppercase tracking-widest text-brand font-semibold">
                    Founder, Scale with Alap
                  </p>
                  <p className="text-xs text-muted font-medium mt-1">
                    Based in Remote (India) · Open to relocation & roles
                  </p>
                </div>

                <div className="border-t border-border mt-6 pt-6 space-y-4">
                  <a
                    href="mailto:hi@scalewithalap.com"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-2 transition-colors border border-transparent hover:border-border text-sm font-medium text-muted hover:text-main"
                  >
                    <span>Contact via Email</span>
                    <Mail className="w-4 h-4 text-brand" />
                  </a>
                  <a
                    href="/me"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-2 transition-colors border border-transparent hover:border-border text-sm font-medium text-muted hover:text-main"
                  >
                    <span>View Engineering Portfolio</span>
                    <ArrowRight className="w-4 h-4 text-brand" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
