"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  X,
  Sparkles,
  PhoneOff,
  UsersRound,
  MessageCircle,
  Bot,
  CircleCheckBig,
} from "lucide-react";
import CurvedLoop from "../shared/curved-text-marquee";

interface CompareRow {
  feature: string;
  zeroHeadache: string | boolean;
  voicemail: string | boolean;
  receptionist: string | boolean;
  diyBot: string | boolean;
  aiCompetitor: string | boolean;
}

const colVariants = {
  col1: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, delay: 0.15, ease: "easeOut" },
    },
  },
  col2: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, delay: 0.12, ease: "easeOut" },
    },
  },
  col3: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, delay: 0.09, ease: "easeOut" },
    },
  },
  col4: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, delay: 0.06, ease: "easeOut" },
    },
  },
  col5: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, delay: 0.03, ease: "easeOut" },
    },
  },
} as const;

export default function ComparisonTable() {
  const [selectedCompetitor, setSelectedCompetitor] = useState<
    "voicemail" | "receptionist" | "diyBot" | "aiCompetitor"
  >("voicemail");

  const comparisonData: CompareRow[] = [
    {
      feature: "Fully Managed Setup",
      zeroHeadache: "Yes (100% Done-For-You)",
      voicemail: "N/A",
      receptionist: "You hire & train",
      diyBot: "No (DIY Builder)",
      aiCompetitor: "DIY or $299+ Setup Fee",
    },
    {
      feature: "Pay for Outcomes",
      zeroHeadache: "Yes (Booked meetings, never minutes)",
      voicemail: "Free (but loses jobs)",
      receptionist: "No (Hourly salary + overhead)",
      diyBot: "No (Fixed fee + API costs)",
      aiCompetitor: "No (Per-minute or per-seat billing)",
    },

    {
      feature: "Languages Supported",
      zeroHeadache: "75+ (auto-detected)",
      voicemail: "English only",
      receptionist: "1–2 Languages",
      diyBot: "EN only or limited",
      aiCompetitor: "30–50 (translation layer)",
    },
    {
      feature: "Ongoing AI Optimization",
      zeroHeadache:
        "Included, we review your calls monthly and refine the qualification logic",
      voicemail: "N/A",
      receptionist: "Requires constant management",
      diyBot: "No (Set it and forget it)",
      aiCompetitor: "No (You A/B test & tune yourself)",
    },
    {
      feature: "Qualifies on Custom Rules",
      zeroHeadache: "Yes, custom rules you approve",
      voicemail: false,
      receptionist: "Basic script only",
      diyBot: "No (Flowchart bots)",
      aiCompetitor: "Yes (But you build the logic)",
    },
    {
      feature: "Instant Omnichannel Response",
      zeroHeadache: "Yes (Phone, SMS, Email, Forms, Social DMs)",
      voicemail: false,
      receptionist: "Phone only",
      diyBot: "Web chat only",
      aiCompetitor: "Voice & SMS only",
    },
    {
      feature: "Actually Books Calendar",
      zeroHeadache: true,
      voicemail: false,
      receptionist: "Yes (If trained & paid)",
      diyBot: "No (External links)",
      aiCompetitor: "Some (Requires integration work)",
    },
    {
      feature: "Direct CRM Auto-Sync",
      zeroHeadache: true,
      voicemail: false,
      receptionist: "No (Email logs only)",
      diyBot: "No (Zapier or middleware)",
      aiCompetitor: "Some (Webhooks, not native)",
    },
  ];

  const competitorShortNames = {
    voicemail: "Voicemail",
    receptionist: "Receptionist",
    diyBot: "DIY Chatbot",
    aiCompetitor: "AI Competitor",
  };

  const competitorNames = {
    voicemail: "Voicemail / No Answer",
    receptionist: "Traditional Receptionist",
    diyBot: "DIY Chatbot / Auto-reply",
    aiCompetitor: "Other AI Platforms",
  };

  const renderCell = (val: string | boolean, highlight: boolean = false) => {
    if (typeof val === "boolean") {
      return val ? (
        <div className="flex items-center justify-center">
          <CircleCheckBig
            className="w-5 h-5 text-success-dark"
            strokeWidth={2.5}
          />
        </div>
      ) : (
        <div className="flex items-center justify-center">
          <X className="w-5 h-5 text-accent" strokeWidth={3} />
        </div>
      );
    }

    return (
      <div
        className={`text-sm px-2 ${
          highlight ? "text-brand font-bold" : "text-muted font-medium"
        } leading-relaxed`}
      >
        {val}
      </div>
    );
  };

  return (
    <section
      className="pt-12 md:pt-18 bg-surface text-main relative overflow-hidden w-full px-2 md:px-0"
      id="comparison"
    >
      <div className="mx-auto max-w-7xl w-full pb-30 md:pb-6">
        {/* Section Header */}
        <div className="text-center mb-4 md:mb-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              How we compare?
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl sm:text-5xl md:text-6xl text-main mb-2.5 md:mb-3.5 leading-9.5 md:leading-none ml-2 tracking-[-0.5]"
          >
            The Old Way Keeps Charging You{" "}
            <span className="text-gradient-underline">for Nothing.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-5xl"
          >
            Voicemail loses 80% of callers. Human receptionists cost $3,000+ a
            month and miss calls when lines are busy. DIY bots take weeks to
            build and break on real edge cases. Zero Headache is the only one
            that picks up in seconds, qualifies, and books, guaranteed.
          </motion.p>
        </div>

        {/* Desktop & Tablet Comparison Table */}
        <div className="hidden md:block overflow-x-auto">
          <motion.table
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full border-separate border-spacing-0 text-center min-w-175"
          >
            <thead>
              <tr>
                <th className="p-4 text-left text-xs font-bold uppercase tracking-wider text-main/80 w-1/4 align-bottom pb-8 border-b border-border">
                  Comparison Criteria
                </th>
                <motion.th
                  variants={colVariants.col1}
                  className="p-4 bg-brand/2 border border-brand/15 rounded-t-2xl w-1/5 relative overflow-hidden align-bottom pb-4"
                >
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-brand" />
                  <div className="flex flex-col items-center gap-3 mt-2">
                    <div className="w-12 h-12 rounded-2xl border border-brand/10 bg-brand/5 flex items-center justify-center text-brand shadow-xs">
                      <Sparkles className="w-6 h-6 fill-brand/10 text-brand" />
                    </div>
                    <span className="font-sans font-extrabold text-brand tracking-tight text-base md:text-lg">
                      Zero Headache
                    </span>
                  </div>
                </motion.th>
                <motion.th
                  variants={colVariants.col2}
                  className="p-4 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-b border-border align-bottom pb-5"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-muted/5 border border-border/70 flex items-center justify-center text-muted/50">
                      <PhoneOff className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-muted text-sm tracking-tight normal-case">
                      Voicemail
                    </span>
                  </div>
                </motion.th>
                <motion.th
                  variants={colVariants.col3}
                  className="p-4 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-b border-border align-bottom pb-5"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-muted/5 border border-border/70 flex items-center justify-center text-muted/50">
                      <UsersRound className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-muted text-sm tracking-tight normal-case">
                      Human Receptionists
                    </span>
                  </div>
                </motion.th>
                <motion.th
                  variants={colVariants.col4}
                  className="p-4 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-b border-border align-bottom pb-5"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-muted/5 border border-border/70 flex items-center justify-center text-muted/50">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-muted text-sm tracking-tight normal-case">
                      AI Chatbot
                    </span>
                  </div>
                </motion.th>
                <motion.th
                  variants={colVariants.col5}
                  className="p-4 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-b border-border align-bottom pb-5"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-muted/5 border border-border/70 flex items-center justify-center text-muted/50">
                      <Bot className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-muted text-sm tracking-tight normal-case">
                      Competitors
                    </span>
                  </div>
                </motion.th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, idx) => {
                const isLast = idx === comparisonData.length - 1;
                return (
                  <tr
                    key={idx}
                    className="hover:bg-surface-2/10 transition-all duration-150 group"
                  >
                    <td
                      className={`p-4 text-left text-sm font-semibold text-main pr-8 ${
                        isLast ? "border-b-0" : "border-b border-border/85"
                      }`}
                    >
                      {row.feature}
                    </td>
                    <motion.td
                      variants={colVariants.col1}
                      className={`p-4 bg-brand/2 border-x border-brand/15 text-brand font-medium group-hover:bg-brand/5 transition-colors duration-150 ${
                        isLast
                          ? "border-b border-brand/15 rounded-b-2xl"
                          : "border-b border-brand/8"
                      }`}
                    >
                      {renderCell(row.zeroHeadache, true)}
                    </motion.td>
                    <motion.td
                      variants={colVariants.col2}
                      className={`p-4 text-muted/85 ${
                        isLast ? "border-b-0" : "border-b border-border/85"
                      }`}
                    >
                      {renderCell(row.voicemail)}
                    </motion.td>
                    <motion.td
                      variants={colVariants.col3}
                      className={`p-4 text-muted/85 ${
                        isLast ? "border-b-0" : "border-b border-border/85"
                      }`}
                    >
                      {renderCell(row.receptionist)}
                    </motion.td>
                    <motion.td
                      variants={colVariants.col4}
                      className={`p-4 text-muted/85 ${
                        isLast ? "border-b-0" : "border-b border-border/85"
                      }`}
                    >
                      {renderCell(row.diyBot)}
                    </motion.td>
                    <motion.td
                      variants={colVariants.col5}
                      className={`p-4 text-muted/85 ${
                        isLast ? "border-b-0" : "border-b border-border/85"
                      }`}
                    >
                      {renderCell(row.aiCompetitor)}
                    </motion.td>
                  </tr>
                );
              })}
            </tbody>
          </motion.table>
        </div>

        {/* Mobile Comparison Layout */}
        <div className="block md:hidden space-y-6">
          {/* Competitor Picker Buttons */}
          <div className="flex p-1 bg-surface-2/30 border border-border rounded-full max-w-md mx-auto overflow-x-auto scrollbar-none">
            {Object.keys(competitorNames).map((key) => {
              const isActive = selectedCompetitor === key;
              return (
                <button
                  key={key}
                  onClick={() =>
                    setSelectedCompetitor(
                      key as
                        | "voicemail"
                        | "receptionist"
                        | "diyBot"
                        | "aiCompetitor",
                    )
                  }
                  className={`flex-1 py-2 px-4 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-brand text-white shadow-md shadow-brand/10"
                      : "text-muted hover:text-main"
                  }`}
                >
                  vs{" "}
                  {
                    competitorShortNames[
                      key as keyof typeof competitorShortNames
                    ]
                  }
                </button>
              );
            })}
          </div>

          {/* Comparison Cards list */}
          <div className="space-y-4">
            {comparisonData.map((row, idx) => {
              const compVal = row[selectedCompetitor as keyof CompareRow];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="bg-surface border border-border/60 rounded-2xl p-2 shadow-sm flex flex-col gap-2"
                >
                  <div className="text-sm font-bold text-main tracking-tight text-center border-b border-border pb-2">
                    {row.feature}
                  </div>

                  <div className="grid grid-cols-2 gap-4 items-stretch relative">
                    {/* Divider Line / VS Badge */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 size-6 rounded-full bg-surface border border-border text-[9px] font-black flex items-center justify-center text-muted/60 shadow-xs">
                      VS
                    </div>

                    {/* Zero Headache */}
                    <div className="p-3 bg-brand/2 border border-brand/15 rounded-xl flex flex-col justify-center items-center text-center gap-1.5">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand">
                        Zero Headache
                      </span>
                      <div className="w-full flex justify-center text-[11px]">
                        {renderCell(row.zeroHeadache, true)}
                      </div>
                    </div>

                    {/* Competitor */}
                    <div className="p-3 bg-muted/2 border border-border rounded-xl flex flex-col justify-center items-center text-center gap-1.5">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-muted/65">
                        {competitorShortNames[selectedCompetitor]}
                      </span>
                      <div className="w-full flex justify-center text-[11px]">
                        {renderCell(compVal)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="-mt-18 md:mt-0"
      >
        <CurvedLoop
          marqueeText="ZERO MISSED CALLS ✦ FASTER THAN CALL CENTERS ✦ SMARTER THAN AUTORESPONDERS ✦ FULLY MANAGED LEAD CAPTURE WITH AI ✦ "
          speed={1}
          curveAmount={500}
          interactive={true}
          className="text-brand font-sans tracking-tight"
          containerClassName="bg-surface"
        />
      </motion.div>
    </section>
  );
}
