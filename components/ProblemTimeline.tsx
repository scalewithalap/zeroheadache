"use client";

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Clock,
  PhoneMissed,
  MessageSquareOff,
  MoonStar,
  Check,
  AlertTriangle,
} from "lucide-react";

export default function ProblemTimeline() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  const events = [
    {
      time: "9:00 AM",
      activity: "On a Job Site",
      icon: <PhoneMissed className="w-5 h-5 text-red-500" />,
      title: "Missed Call ($1,500 HVAC Job)",
      desc: "You're in a crawl space or on a roof. The phone rings. It goes to voicemail. They don't leave a message — they just dial the next contractor on Google.",
      badgeColor: "bg-red-500/10 text-red-500 border-red-500/20",
    },
    {
      time: "1:30 PM",
      activity: "Driving Between Calls",
      icon: <MessageSquareOff className="w-5 h-5 text-amber-500" />,
      title: "Unanswered Yelp Inbound",
      desc: "A text lead comes through asking for a quote. You are driving. You reply 45 minutes later, but they've already booked with a competitor who answered in 2 minutes.",
      badgeColor: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    },
    {
      time: "7:15 PM",
      activity: "Family Dinner",
      icon: <AlertTriangle className="w-5 h-5 text-orange-500" />,
      title: "Unread Instagram DM",
      desc: "A client inquiries about a $900 service value. You are having dinner with family and want to disconnect. The message stays unread. By morning, they are gone.",
      badgeColor: "bg-orange-500/10 text-orange-500 border-orange-500/20",
    },
    {
      time: "10:30 PM",
      activity: "Asleep / Off-Hours",
      icon: <MoonStar className="w-5 h-5 text-[#818CF8]" />,
      title: "Late Night Emergency Call",
      desc: "A homeowner has an active leak and needs a plumber immediately. You are asleep. The voicemail is hit, they hang up, and call a 24/7 service.",
      badgeColor: "bg-[#818CF8]/10 text-[#818CF8] border-[#818CF8]/20",
    },
  ];

  return (
    <section
      className="py-24 bg-bg text-main relative overflow-hidden"
      id="problem"
    >
      <div className="mx-auto max-w-7xl px-2 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Sticky Problem copy */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col justify-start text-left">
            <motion.div
              ref={headerRef}
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
                The Hard Truth
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="italic text-4xl md:text-5xl font-serif text-main mb-6 leading-tight"
            >
              Your growth has a ceiling, <span className="text-gradient">and it&apos;s the phone.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg text-muted leading-normal font-medium mb-6"
            >
              You can&apos;t be on the job and on the phone at once; you can&apos;t answer
              a 9pm DM during dinner; and staffing a front desk around the clock
              is expensive, fragile, and prone to human error.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-base md:text-lg text-muted leading-normal font-medium mb-8"
            >
              Most callers who hit voicemail never leave one — they just dial
              the next name on Google. You already paid to make that phone ring;
              then the lead walked, and you never knew.
            </motion.p>

            {/* Callout box */}
            <div className="p-6 rounded-2xl bg-surface-2 border border-border">
              <div className="text-sm font-semibold text-main mb-2">
                Did you know?
              </div>
              <p className="text-sm text-muted leading-relaxed">
                Over 62% of calls to small businesses go unanswered. Out of
                those missed calls, 85% of callers will not call back or leave a
                message. They choose a competitor immediately.
              </p>
            </div>
          </div>

          {/* Right Column: Timeline & Reframe */}
          <div className="lg:col-span-7 space-y-12">
            {/* Timeline Wrapper */}
            <div className="relative border-l border-border pl-6 ml-4 space-y-12 py-2">
              {events.map((evt, idx) => (
                <div key={idx} className="relative group">
                  {/* Circle indicator */}
                  <div className="absolute left-[-37px] top-1.5 p-1.5 rounded-full bg-surface border border-border transition-colors duration-300 group-hover:border-brand shadow-xs">
                    {evt.icon}
                  </div>

                  {/* Event Detail */}
                  <div className="bg-surface border border-border rounded-2xl p-6 transition-all duration-300 hover:shadow-md hover:translate-x-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted" />
                        <span className="text-sm font-sans font-semibold text-muted">
                          {evt.time}
                        </span>
                        <span className="text-sm text-muted">•</span>
                        <span className="text-sm font-medium text-muted">
                          {evt.activity}
                        </span>
                      </div>
                      <span
                        className={`text-[10px] font-sans px-2 py-0.5 rounded-full border ${evt.badgeColor}`}
                      >
                        Opportunity Cost
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-main mb-2">
                      {evt.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed font-medium">
                      {evt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* THE REFRAME Callout Container */}
            <div className="relative p-8 rounded-3xl bg-brand text-white border border-brand/20 shadow-xl overflow-hidden mt-12">
              {/* Decorative elements */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-[10px] font-sans tracking-wider uppercase mb-6">
                  The Reframe
                </div>
                <h3 className="text-3xl font-serif mb-4 leading-tight">
                  This isn't a missing-leads problem — it's an{" "}
                  <span className="italic text-accent-2">unanswered-leads</span>{" "}
                  problem.
                </h3>
                <p className="text-sm font-medium leading-relaxed opacity-90 mb-8 max-w-2xl">
                  We are <span className="font-semibold underline">not</span> a
                  marketing, ads, SEO, or lead-gen agency. We make sure the
                  leads{" "}
                  <span className="font-semibold">you already generate</span>{" "}
                  get answered, qualified, booked, and logged in your CRM —
                  24/7, on every channel.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/20 pt-6">
                  <div className="flex items-start gap-2.5">
                    <div className="p-1 rounded-full bg-white/20 text-white mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        We Maximize Existing spend
                      </div>
                      <div className="text-sm opacity-75 mt-0.5">
                        Capture value you already paid to generate with
                        ad/marketing clicks.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="p-1 rounded-full bg-white/20 text-white mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Outcome-Based Guarantee
                      </div>
                      <div className="text-sm opacity-75 mt-0.5">
                        Never pay for minutes or AI runtime. Only pay for booked
                        appts.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
