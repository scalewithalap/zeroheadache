"use client";

import React from "react";
import { Link, ClipboardCheck, CalendarCheck, HelpCircle } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Connect",
      subtitle: "Seamless integrations, live in days",
      desc: "We connect your existing phone lines, web forms, social media profiles, and directories to our system. We sync directly with your CRM and calendar. Nothing changes for your customers except response speed.",
      icon: <Link className="w-8 h-8 text-brand" />,
      bullets: [
        "Integrates with ServiceTitan, Jobber, Dentrix, etc.",
        "Uses your existing phone number and brand assets",
        "Setup completed by our engineering team in days",
      ],
      visual: (
        <div className="relative p-6 bg-surface dark:bg-surface-2 border border-border-color rounded-2xl h-48 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] dark:opacity-[0.05]" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-surface-2 dark:bg-bg border border-border-color flex items-center justify-center font-bold text-xs">
              CRM
            </div>
            <div className="h-[2px] w-8 bg-brand/35 border-t border-dashed border-brand/50 relative">
              <span className="absolute w-2 h-2 rounded-full bg-brand top-[-3px] left-0 animate-ping" />
            </div>
            <div className="w-16 h-16 rounded-2xl bg-brand text-white flex items-center justify-center shadow-lg font-serif italic font-semibold text-lg">
              Alap
            </div>
            <div className="h-[2px] w-8 bg-brand/35 border-t border-dashed border-brand/50 relative">
              <span className="absolute w-2 h-2 rounded-full bg-brand top-[-3px] right-0 animate-ping" />
            </div>
            <div className="w-12 h-12 rounded-xl bg-surface-2 dark:bg-bg border border-border-color flex items-center justify-center font-bold text-xs">
              Calendar
            </div>
          </div>
        </div>
      ),
    },
    {
      num: "02",
      title: "Capture & Qualify",
      subtitle: "Instant response on your rules",
      desc: "Every inbound inquiry is answered in seconds. Using rules you approve, the AI qualifies the lead (address, service type, urgency, home ownership). It never freelances or advises; out-of-scope queries route to you.",
      icon: <ClipboardCheck className="w-8 h-8 text-accent-ember" />,
      bullets: [
        "Answers in under 60 seconds, 24/7/365",
        "Supports 75+ languages automatically",
        "Qualifies strictly on parameters you approve",
      ],
      visual: (
        <div className="relative p-5 bg-surface dark:bg-surface-2 border border-border-color rounded-2xl h-48 flex flex-col justify-center overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] dark:opacity-[0.05]" />
          <div className="space-y-2 relative z-10 text-left">
            <div className="flex items-center justify-between p-2 rounded-xl bg-success-green/10 border border-success-green/20 text-xs text-success-green">
              <span>Is Home Owner?</span>
              <span className="font-semibold font-sans">YES [QUALIFIED]</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-success-green/10 border border-success-green/20 text-xs text-success-green">
              <span>Service Area Match?</span>
              <span className="font-semibold font-sans">YES [QUALIFIED]</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-surface-2 dark:bg-bg/60 border border-border-color text-xs text-text-muted">
              <span>Wants Advice on Code?</span>
              <span className="font-semibold font-sans text-accent-ember flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5" /> ROUTE TO HUMAN
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      num: "03",
      title: "Book & Sync",
      subtitle: "Appointments locked into CRM",
      desc: "Qualified leads choose open slots directly from your schedule. Booked jobs appear on your calendar instantly. Every detail of the conversation is logged and synced back into your CRM automatically.",
      icon: <CalendarCheck className="w-8 h-8 text-accent-lilac" />,
      bullets: [
        "Integrates with Google Calendar, Outlook, etc.",
        "Zero double entry; full transcripts logged in CRM",
        "Dispatches notifications instantly to your staff",
      ],
      visual: (
        <div className="relative p-5 bg-surface dark:bg-surface-2 border border-border-color rounded-2xl h-48 flex flex-col justify-center overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] dark:opacity-[0.05]" />
          <div className="relative z-10 text-left border border-border-color bg-surface-2/40 dark:bg-bg/40 rounded-xl p-4 shadow-xs">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] uppercase font-sans tracking-wider text-brand font-semibold">
                Appointment Booked
              </span>
              <span className="text-[9px] font-sans bg-success-green/10 text-success-green px-1.5 py-0.5 rounded border border-success-green/20">
                Synced
              </span>
            </div>
            <div className="text-sm font-semibold text-text-main">
              Emergency AC Diagnostics
            </div>
            <div className="text-xs text-text-muted mt-1">
              Today, 2:00 PM — 3:00 PM
            </div>
            <div className="text-[10px] text-text-muted mt-2 border-t border-border-color/60 pt-2 font-sans">
              CRM Sync: Dispatching tech to 124 Oak Road...
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      className="py-24 bg-surface dark:bg-bg border-y border-border-color relative overflow-hidden"
      id="how-it-works"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="text-xs font-sans uppercase tracking-widest text-brand mb-4">
            OUR THREE-STEP SYSTEM
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-text-main mb-6 leading-tight">
            How it works:{" "}
            <span className="italic text-brand">
              from setup to auto-booking
            </span>
          </h2>
          <p className="text-base md:text-lg text-text-muted leading-relaxed font-light">
            We build and manage the entire infrastructure. Within days, your
            business responds to inbound leads with lightning speed without
            adding headcount.
          </p>
        </div>

        {/* Steps Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="flex flex-col justify-between p-8 rounded-3xl border border-border-color bg-surface dark:bg-surface-2 transition-all duration-300 hover:shadow-lg relative"
            >
              <div>
                {/* Number & Icon header */}
                <div className="flex justify-between items-center mb-8">
                  <span className="text-5xl font-serif italic text-text-muted/20 font-bold">
                    {step.num}
                  </span>
                  <div className="p-3 bg-surface-2 dark:bg-bg rounded-2xl border border-border-color">
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="mb-8">
                  <h3 className="text-2xl font-serif text-text-main mb-1">
                    {step.title}
                  </h3>
                  <div className="text-xs text-brand font-medium tracking-wide uppercase mb-4">
                    {step.subtitle}
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed font-light mb-6">
                    {step.desc}
                  </p>

                  {/* Bullet checklist */}
                  <ul className="space-y-2 border-t border-border-color/60 pt-4">
                    {step.bullets.map((bullet, bidx) => (
                      <li
                        key={bidx}
                        className="flex items-start gap-2 text-xs text-text-muted leading-relaxed font-light"
                      >
                        <span className="text-brand font-bold text-base leading-none">
                          •
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Visual preview widget */}
              <div className="mt-4">{step.visual}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
