"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Check,
  X,
  Sparkles,
  PhoneOff,
  UsersRound,
  MessageCircle,
  Bot,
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
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, delay: 0.25, ease: "easeOut" },
    },
  },
  col2: {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, delay: 0.2, ease: "easeOut" },
    },
  },
  col3: {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, delay: 0.15, ease: "easeOut" },
    },
  },
  col4: {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, delay: 0.1, ease: "easeOut" },
    },
  },
  col5: {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, delay: 0.05, ease: "easeOut" },
    },
  },
} as const;

export default function ComparisonTable() {
  const [selectedCompetitor, setSelectedCompetitor] = useState<
    "voicemail" | "receptionist" | "diyBot" | "aiCompetitor"
  >("voicemail");

  const comparisonData: CompareRow[] = [
    {
      feature: "Instant Omnichannel Response",
      zeroHeadache: "Yes (Phone, SMS, Email, Forms, Social DMs)",
      voicemail: false,
      receptionist: false,
      diyBot: "Web chat only",
      aiCompetitor: "Voice & SMS only",
    },
    {
      feature: "Fully Managed Setup",
      zeroHeadache: "Yes (100% Done-For-You)",
      voicemail: "N/A",
      receptionist: "You hire & train",
      diyBot: "No (DIY Builder)",
      aiCompetitor: "No (DIY Builder or Huge Onboarding Fees)",
    },
    {
      feature: "Actually Books Calendar",
      zeroHeadache: true,
      voicemail: false,
      receptionist: "Yes (If trained & paid)",
      diyBot: "No (Links out, low rate)",
      aiCompetitor: true,
    },
    {
      feature: "Qualifies on Custom Rules",
      zeroHeadache: "Yes (Strict checklists in 75+ languages)",
      voicemail: false,
      receptionist: "Basic",
      diyBot: "No (Flowchart bots)",
      aiCompetitor: "Yes (But limited languages/nuance)",
    },
    {
      feature: "Ongoing AI Optimization",
      zeroHeadache: "Included (We constantly tune prompts & analyze calls)",
      voicemail: "N/A",
      receptionist: "Requires constant management",
      diyBot: "No (Set it and forget it)",
      aiCompetitor: "No (You have to A/B test & tune yourself)",
    },
    {
      feature: "Direct CRM Auto-Sync",
      zeroHeadache: true,
      voicemail: false,
      receptionist: "No (Email logs only)",
      diyBot: "No (Zapier mess)",
      aiCompetitor: true,
    },
    {
      feature: "Pay for Outcomes",
      zeroHeadache: "Yes (Booked appointments, never minutes)",
      voicemail: "Free (but loses jobs)",
      receptionist: "No (Hourly salary + overhead)",
      diyBot: "No (Fixed fee + API costs)",
      aiCompetitor: "No (SaaS Subscription + Pay-Per-Minute)",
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
          <Check className="w-5 h-5 text-success-dark" strokeWidth={3.5} />
        </div>
      ) : (
        <div className="flex items-center justify-center">
          <X className="w-5 h-5 text-accent" strokeWidth={3.5} />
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
      className="pt-18 bg-surface text-main relative overflow-hidden w-full"
      id="comparison"
    >
      <div className="mx-auto max-w-7xl w-full pb-6">
        {/* Section Header */}
        <div className="text-center mb-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/20" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Competitive Matrix
            </p>
            <div className="h-px w-8 bg-brand/20" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl md:text-6xl font-serif text-main mb-2 md:mb-4 leading-none"
          >
            The Old Way is Broken.{" "}
            <span className="text-gradient-underline">See Why We Win!</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg text-muted max-w-5xl mx-auto leading-snug font-medium px-4"
          >
            Most solutions drain your budget by charging for minutes answered,
            software seats, or empty clicks — whether they deliver results or
            not. But we are 100% outcome-driven, meaning you only pay when a
            fully qualified lead drops an appointment directly onto your
            calendar.
          </motion.p>
        </div>

        {/* Desktop Comparison Table */}
        <div className="hidden lg:block overflow-hidden">
          <motion.table
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="w-full border-separate border-spacing-0 text-center"
          >
            <thead>
              <tr>
                <th className="p-5 text-left text-xs font-bold uppercase tracking-wider text-muted/65 w-1/4 align-bottom pb-8 border-b border-border/80">
                  Comparison Criteria
                </th>
                <motion.th
                  variants={colVariants.col1}
                  className="p-5 bg-brand/2 border border-brand/15 rounded-t-2xl w-1/5 relative overflow-hidden align-bottom pb-8"
                >
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-brand" />
                  <div className="flex flex-col items-center gap-3">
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
                  className="p-5 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-b border-border/80 align-bottom pb-8"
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
                  className="p-5 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-b border-border/80 align-bottom pb-8"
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
                  className="p-5 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-b border-border/80 align-bottom pb-8"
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
                  className="p-5 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-b border-border/80 align-bottom pb-8"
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
                      className={`p-5 text-left text-sm font-semibold text-main pr-8 ${
                        isLast ? "border-b-0" : "border-b border-border/85"
                      }`}
                    >
                      {row.feature}
                    </td>
                    <motion.td
                      variants={colVariants.col1}
                      className={`p-5 bg-brand/2 border-x border-brand/15 text-brand font-medium group-hover:bg-brand/5 transition-colors duration-150 ${
                        isLast
                          ? "border-b border-brand/15 rounded-b-2xl"
                          : "border-b border-brand/8"
                      }`}
                    >
                      {renderCell(row.zeroHeadache, true)}
                    </motion.td>
                    <motion.td
                      variants={colVariants.col2}
                      className={`p-5 text-muted/85 ${
                        isLast ? "border-b-0" : "border-b border-border/85"
                      }`}
                    >
                      {renderCell(row.voicemail)}
                    </motion.td>
                    <motion.td
                      variants={colVariants.col3}
                      className={`p-5 text-muted/85 ${
                        isLast ? "border-b-0" : "border-b border-border/85"
                      }`}
                    >
                      {renderCell(row.receptionist)}
                    </motion.td>
                    <motion.td
                      variants={colVariants.col4}
                      className={`p-5 text-muted/85 ${
                        isLast ? "border-b-0" : "border-b border-border/85"
                      }`}
                    >
                      {renderCell(row.diyBot)}
                    </motion.td>
                    <motion.td
                      variants={colVariants.col5}
                      className={`p-5 text-muted/85 ${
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
        <div className="block lg:hidden space-y-6">
          {/* Competitor Picker Buttons */}
          <div className="flex p-1 bg-surface-2/30 border border-border/80 rounded-full max-w-md mx-auto overflow-x-auto no-scrollbar">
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
                  className="bg-surface border border-border/60 rounded-2xl p-4 shadow-sm flex flex-col gap-3"
                >
                  <div className="text-sm font-bold text-main tracking-tight text-center border-b border-border/80 pb-2">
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
                      <div className="w-full flex justify-center">
                        {renderCell(row.zeroHeadache, true)}
                      </div>
                    </div>

                    {/* Competitor */}
                    <div className="p-3 bg-muted/2 border border-border/80 rounded-xl flex flex-col justify-center items-center text-center gap-1.5">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-muted/65">
                        {competitorShortNames[selectedCompetitor]}
                      </span>
                      <div className="w-full flex justify-center">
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

      <CurvedLoop
        marqueeText="10X YOUR LEAD CONVERSION ✦ FASTER THAN CALL CENTERS ✦ SMARTER THAN AUTORESPONDERS ✦ THE FUTURE OF INBOUND LEAD CAPTURE WITH AI ✦ "
        speed={1}
        curveAmount={500}
        interactive={false}
        className="text-brand font-sans tracking-tight"
      />
    </section>
  );
}
