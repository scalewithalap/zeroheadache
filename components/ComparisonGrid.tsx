"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Check, X, Sparkles } from "lucide-react";

interface CompareRow {
  feature: string;
  alap: string | boolean;
  voicemail: string | boolean;
  receptionist: string | boolean;
  diyBot: string | boolean;
  agency: string | boolean;
}

export default function ComparisonGrid() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });
  const [selectedCompetitor, setSelectedCompetitor] = useState<
    "voicemail" | "receptionist" | "diyBot" | "agency"
  >("voicemail");

  const comparisonData: CompareRow[] = [
    {
      feature: "Answers 24/7/365",
      alap: true,
      voicemail: "Yes (But 85% hang up)",
      receptionist: "No (Hours only)",
      diyBot: true,
      agency: "No (Delay of hours/days)",
    },
    {
      feature: "All 10 Channels Covered",
      alap: "Yes (Phone, SMS, Email, Forms, Social DMs)",
      voicemail: false,
      receptionist: false,
      diyBot: "No (Web chat only)",
      agency: false,
    },
    {
      feature: "Actually Books Calendar",
      alap: true,
      voicemail: false,
      receptionist: "Yes (If trained & paid)",
      diyBot: "No (Links out, low rate)",
      agency: false,
    },
    {
      feature: "Qualifies on Custom Rules",
      alap: "Yes (Strict checklists in 75+ languages)",
      voicemail: false,
      receptionist: "Basic",
      diyBot: "No (Flowchart bots)",
      agency: "No (Captures fields only)",
    },
    {
      feature: "Direct CRM Auto-Sync",
      alap: true,
      voicemail: false,
      receptionist: "No (Email logs only)",
      diyBot: "No (Zapier mess)",
      agency: "Sometimes",
    },
    {
      feature: "Backs Up Your Team",
      alap: "Yes (Catches overflow & off-hours)",
      voicemail: false,
      receptionist: "No (All or nothing)",
      diyBot: false,
      agency: false,
    },
    {
      feature: "Pay for Outcomes",
      alap: "Yes (Booked appointments, never minutes)",
      voicemail: "Free (but loses jobs)",
      receptionist: "No (Hourly salary + overhead)",
      diyBot: "No (Fixed fee + API costs)",
      agency: "No (Fixed monthly retainer + ad budgets)",
    },
  ];

  const renderCell = (val: string | boolean, highlight: boolean = false) => {
    if (typeof val === "boolean") {
      return val ? (
        <div className="flex items-center justify-center">
          <div
            className={`p-1.5 rounded-full ${highlight ? "bg-white/20 text-white" : "bg-success/10 text-success"}`}
          >
            <Check className="w-4.5 h-4.5" />
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center">
          <div className="p-1.5 rounded-full bg-red-500/10 text-red-500">
            <X className="w-4.5 h-4.5" />
          </div>
        </div>
      );
    }

    return (
      <div
        className={`text-sm ${highlight ? "text-white opacity-95 font-medium" : "text-muted font-medium"} leading-normal`}
      >
        {val}
      </div>
    );
  };

  const competitorNames = {
    voicemail: "Voicemail / No Answer",
    receptionist: "Traditional Receptionist",
    diyBot: "DIY Chatbot / Auto-reply",
    agency: "Lead-Gen / Ads Agency",
  };

  return (
    <section
      className="py-24 bg-bg text-main relative overflow-hidden"
      id="comparison"
    >
      <div className="mx-auto max-w-7xl px-2 w-full">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Competitive Matrix
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="italic text-4xl md:text-6xl font-serif text-main mb-2 leading-tight"
          >
            How we compare to{" "}
            <span className="text-gradient">the alternatives</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-snug font-medium mx-auto"
          >
            Other solutions charge you for hours worked, minutes logged, or
            clicks received. Scale with Alap is outcome-driven. You pay when a
            qualified booking drops into your schedule.
          </motion.p>
        </div>

        {/* Desktop Comparison Table */}
        <div className="hidden lg:block border border-border bg-surface rounded-3xl overflow-hidden shadow-sm">
          <table className="w-full border-collapse text-center">
            <thead>
              <tr className="border-b border-border bg-surface-2/40">
                <th className="p-6 text-left text-sm font-sans uppercase tracking-wider text-muted w-1/4">
                  Comparison Criteria
                </th>
                <th className="p-6 text-sm font-sans uppercase tracking-wider text-white bg-brand w-1/5 relative">
                  <span className="flex items-center justify-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Scale with Alap
                  </span>
                </th>
                <th className="p-6 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-l border-border/60">
                  Voicemail
                </th>
                <th className="p-6 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-l border-border/60">
                  Receptionist
                </th>
                <th className="p-6 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-l border-border/60">
                  DIY Chatbot
                </th>
                <th className="p-6 text-sm font-sans uppercase tracking-wider text-muted w-1/5 border-l border-border/60">
                  Lead-Gen Agency
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-border last:border-0 hover:bg-surface-2/10"
                >
                  <td className="p-5 text-left text-sm font-semibold text-main border-r border-border/60">
                    {row.feature}
                  </td>
                  <td className="p-5 bg-brand text-white font-medium">
                    {renderCell(row.alap, true)}
                  </td>
                  <td className="p-5 border-l border-border/60">
                    {renderCell(row.voicemail)}
                  </td>
                  <td className="p-5 border-l border-border/60">
                    {renderCell(row.receptionist)}
                  </td>
                  <td className="p-5 border-l border-border/60">
                    {renderCell(row.diyBot)}
                  </td>
                  <td className="p-5 border-l border-border/60">
                    {renderCell(row.agency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Comparison Layout */}
        <div className="block lg:hidden space-y-6">
          {/* Competitor Picker Buttons */}
          <div className="flex flex-wrap gap-2 justify-center">
            {Object.keys(competitorNames).map((key) => (
              <button
                key={key}
                onClick={() =>
                  setSelectedCompetitor(
                    key as "voicemail" | "receptionist" | "diyBot" | "agency",
                  )
                }
                className={`px-4 py-2 rounded-full text-sm font-semibold border cursor-pointer transition-all duration-200 ${
                  selectedCompetitor === key
                    ? "bg-brand text-white border-brand"
                    : "bg-surface text-muted border-border hover:text-main"
                }`}
              >
                vs{" "}
                {
                  competitorNames[key as keyof typeof competitorNames].split(
                    "/",
                  )[0]
                }
              </button>
            ))}
          </div>

          {/* Comparison Cards list */}
          <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-xs divide-y divide-border">
            <div className="p-5 bg-surface-2/40 grid grid-cols-2 text-center text-sm font-sans uppercase tracking-wider text-muted">
              <div>Scale with Alap</div>
              <div>{competitorNames[selectedCompetitor]}</div>
            </div>

            {comparisonData.map((row, idx) => {
              const compVal = row[selectedCompetitor as keyof CompareRow];
              return (
                <div key={idx} className="p-5 space-y-3">
                  <div className="text-sm font-semibold text-main text-center bg-surface-2 py-1 px-3 rounded-md border border-border/50">
                    {row.feature}
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center items-center">
                    {/* Scale with Alap */}
                    <div className="p-3 bg-brand/5 border border-brand/10 rounded-xl min-h-[70px] flex items-center justify-center">
                      {renderCell(row.alap)}
                    </div>
                    {/* Selected Competitor */}
                    <div className="p-3 bg-surface-2/20 border border-border rounded-xl min-h-[70px] flex items-center justify-center">
                      {renderCell(compVal)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
