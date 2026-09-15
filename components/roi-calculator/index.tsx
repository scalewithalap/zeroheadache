"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  HelpCircle,
  TrendingUp,
  Sparkles,
  TrendingDown,
  CircleCheckBig,
} from "lucide-react";
import Link from "next/link";
import { SHOW_TESTIMONIALS } from "@/lib/feature-flags";

export default function RoiCalculator({ className }: { className?: string }) {
  // Tooltip state for mobile touch & desktop hover
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const toggleTooltip = (name: string) => {
    setActiveTooltip((prev) => (prev === name ? null : name));
  };

  // Slider inputs
  const [avgValue, setAvgValue] = useState(1000); // $100 to $9,500, default $1000
  const [leadsPerMonth, setLeadsPerMonth] = useState(150); // 10 to 500, default 150 leads
  const [missedPercent, setMissedPercent] = useState(30); // 5% to 80%, default 30%
  const [bookingRate, setBookingRate] = useState(50); // 10% to 90%, default 50%

  // Calculated values
  const [missedLeads, setMissedLeads] = useState(0);
  const [recoveredBookings, setRecoveredBookings] = useState(0);
  const [losingRevenue, setLosingRevenue] = useState(0);
  const [recoveredRevenue, setRecoveredRevenue] = useState(0);
  const [recommendedPlan, setRecommendedPlan] = useState({
    name: "Launch",
    price: 997,
  });
  const [roiMultiple, setRoiMultiple] = useState(0);

  useEffect(() => {
    // 1. Calculate missed leads
    const missed = Math.round(leadsPerMonth * (missedPercent / 100));
    setMissedLeads(missed);

    // 2. Calculate recovered booked appointments (using 0.9 factor)
    const bookings = Math.round(missed * (bookingRate / 100) * 0.9);
    setRecoveredBookings(bookings);

    // 3. Calculate lost revenue (at 100% missed opportunity)
    const lostRev = Math.round(missed * (bookingRate / 100) * avgValue);
    setLosingRevenue(lostRev);

    // 4. Calculate recovered revenue (recovers ≈ $Y/month = bookings * avgValue)
    const recRev = Math.round(bookings * avgValue);
    setRecoveredRevenue(recRev);

    // 5. Select recommended plan based on monthly leads capacity (estimating 2 conversations per lead)
    const estimatedConversations = leadsPerMonth * 2.0;
    let plan = { name: "Launch", price: 997 };
    if (estimatedConversations > 300 && estimatedConversations <= 675) {
      plan = { name: "Scale", price: 1997 };
    } else if (estimatedConversations > 675) {
      plan = { name: "Growth", price: 2997 };
    }
    setRecommendedPlan(plan);

    // 6. Calculate Z-return multiple
    const roi = parseFloat((recRev / plan.price).toFixed(1));
    setRoiMultiple(isNaN(roi) ? 0 : roi);
  }, [avgValue, leadsPerMonth, missedPercent, bookingRate]);

  // Formatter helper
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const rescueRatio =
    losingRevenue > 0 ? (recoveredRevenue / losingRevenue) * 100 : 90;

  return (
    <section
      className={`relative z-10 w-full overflow-hidden px-2 md:px-0 ${className || "bg-bg py-12 md:py-18"}`}
      id="roi-calculator"
    >
      <div className="mx-auto max-w-7xl w-full relative">
        {/* Header */}
        <div className="text-center mb-4 md:mb-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              WHAT IT'S COSTING YOU?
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
            How Much Do{" "}
            <span className="text-gradient-underline">
              Unanswered Leads Cost You?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-5xl md:px-6"
          >
            Move the sliders to match your business. You will see the revenue
            slipping out the back door every month, and the plan that fits your
            lead volume. If the recovered number is bigger than the plan price,
            the decision makes itself.
          </motion.p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Sliders (Left Column) */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="md:col-span-7 bg-surface border border-border rounded-3xl p-4 sm:p-6 md:p-8 shadow-md flex flex-col justify-between"
          >
            <div className="space-y-6 sm:space-y-8">
              {/* Slider 1: Average Job Value */}
              <div>
                <div className="flex justify-between items-center mb-2.5 sm:mb-3">
                  <label
                    htmlFor="roi-avg-value"
                    className="text-base md:text-lg font-semibold text-main flex items-center gap-1.5 cursor-pointer"
                  >
                    Average Job Value
                    <button
                      type="button"
                      onClick={() => toggleTooltip("avgValue")}
                      onMouseEnter={() => setActiveTooltip("avgValue")}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="group relative cursor-pointer text-muted hover:text-main focus:text-main focus:outline-none inline-flex items-center"
                      aria-label="Average Job Value information"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span
                        className={`absolute -right-41 top-full mt-2 w-[85vw] sm:left-1/2 sm:right-auto sm:-translate-x-1/2 md:left-full md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:ml-2 md:w-90 px-4 py-2 bg-main text-bg text-sm rounded-md transition-opacity duration-200 leading-normal z-30 text-left shadow-lg ${
                          activeTooltip === "avgValue"
                            ? "opacity-100 pointer-events-auto"
                            : "opacity-0 pointer-events-none"
                        }`}
                      >
                        The average gross revenue generated from one completed
                        service booking.
                      </span>
                    </button>
                  </label>
                  <span className="text-base md:text-lg font-sans font-bold text-accent bg-accent/10 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg">
                    {formatCurrency(avgValue)} / job
                  </span>
                </div>
                <input
                  id="roi-avg-value"
                  aria-label="Average Job Value in dollars"
                  type="range"
                  min="100"
                  max="9500"
                  step="100"
                  value={avgValue}
                  onChange={(e) => setAvgValue(Number(e.target.value))}
                  className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
                />
                <div className="flex justify-between text-[11px] sm:text-xs text-muted mt-1 font-sans">
                  <span>$100</span>
                  <span>$5,000</span>
                  <span>$9,500</span>
                </div>
              </div>

              {/* Slider 2: Inbound Leads / Month */}
              <div>
                <div className="flex justify-between items-center mb-2.5 sm:mb-3">
                  <label
                    htmlFor="roi-leads-month"
                    className="text-base md:text-lg font-semibold text-main flex items-center gap-1.5 cursor-pointer"
                  >
                    Inbound Leads / Month
                    <button
                      type="button"
                      onClick={() => toggleTooltip("leadsPerMonth")}
                      onMouseEnter={() => setActiveTooltip("leadsPerMonth")}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="group relative cursor-pointer text-muted hover:text-main focus:text-main focus:outline-none inline-flex items-center"
                      aria-label="Inbound Leads information"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span
                        className={`absolute -right-32 top-full mt-2 w-[85vw] sm:left-1/2 sm:right-auto sm:-translate-x-1/2 md:left-full md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:ml-2 md:w-100 px-4 py-2 bg-main text-bg text-sm rounded-md transition-opacity duration-200 leading-normal z-30 text-left shadow-lg ${
                          activeTooltip === "leadsPerMonth"
                            ? "opacity-100 pointer-events-auto"
                            : "opacity-0 pointer-events-none"
                        }`}
                      >
                        Total inquiries across phone, SMS, web chat, forms, and
                        DMs. We assume an average of 2 conversations per lead
                        for plan recommendation calculations.
                      </span>
                    </button>
                  </label>
                  <span className="text-base md:text-lg font-sans font-bold text-brand bg-brand/10 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg">
                    {leadsPerMonth} leads
                  </span>
                </div>
                <input
                  id="roi-leads-month"
                  aria-label="Inbound leads per month"
                  type="range"
                  min="10"
                  max="1000"
                  step="10"
                  value={leadsPerMonth}
                  onChange={(e) => setLeadsPerMonth(Number(e.target.value))}
                  className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-brand"
                />
                <div className="flex justify-between text-[11px] sm:text-xs text-muted mt-1 font-sans">
                  <span>10 leads</span>
                  <span>500 leads</span>
                  <span>1,000 leads</span>
                </div>
              </div>

              {/* Slider 3: % Leads Missed */}
              <div>
                <div className="flex justify-between items-center mb-2.5 sm:mb-3">
                  <label
                    htmlFor="roi-missed-percent"
                    className="text-base md:text-lg font-semibold text-main flex items-center gap-1.5 cursor-pointer"
                  >
                    Leads Currently Missed (%)
                    <button
                      type="button"
                      onClick={() => toggleTooltip("missedPercent")}
                      onMouseEnter={() => setActiveTooltip("missedPercent")}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="group relative cursor-pointer text-muted hover:text-main focus:text-main focus:outline-none inline-flex items-center"
                      aria-label="Leads Missed information"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span
                        className={`absolute -right-25 top-full mt-2 w-[85vw] sm:left-1/2 sm:right-auto sm:-translate-x-1/2 md:left-full md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:ml-2 md:w-90 px-4 py-2 bg-main text-bg text-sm rounded-md transition-opacity duration-200 leading-normal z-30 text-left shadow-lg ${
                          activeTooltip === "missedPercent"
                            ? "opacity-100 pointer-events-auto"
                            : "opacity-0 pointer-events-none"
                        }`}
                      >
                        The percentage of leads missed due to busy line,
                        off-hours, slow replies, etc.
                      </span>
                    </button>
                  </label>
                  <span className="text-base md:text-lg font-sans font-bold text-accent bg-accent/10 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg">
                    {missedPercent}%
                  </span>
                </div>
                <input
                  id="roi-missed-percent"
                  aria-label="Percentage of leads currently missed"
                  type="range"
                  min="10"
                  max="80"
                  step="1"
                  value={missedPercent}
                  onChange={(e) => setMissedPercent(Number(e.target.value))}
                  className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
                />
                <div className="flex justify-between text-[11px] sm:text-xs text-muted mt-1 font-sans">
                  <span>10%</span>
                  <span>45%</span>
                  <span>80%</span>
                </div>
              </div>

              {/* Slider 4: Booking Rate (%) */}
              <div>
                <div className="flex justify-between items-center mb-2.5 sm:mb-3">
                  <label
                    htmlFor="roi-booking-rate"
                    className="text-base md:text-lg font-semibold text-main flex items-center gap-1.5 cursor-pointer"
                  >
                    Qualified Lead Booking Rate (%)
                    <button
                      type="button"
                      onClick={() => toggleTooltip("bookingRate")}
                      onMouseEnter={() => setActiveTooltip("bookingRate")}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="group relative cursor-pointer text-muted hover:text-main focus:text-main focus:outline-none inline-flex items-center"
                      aria-label="Booking Rate information"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span
                        className={`absolute -right-18 top-full mt-2 w-[85vw] sm:left-1/2 sm:right-auto sm:-translate-x-1/2 md:left-full md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:ml-2 md:w-82 px-4 py-2 bg-main text-bg text-sm rounded-md transition-opacity duration-200 leading-normal z-30 text-left shadow-lg ${
                          activeTooltip === "bookingRate"
                            ? "opacity-100 pointer-events-auto"
                            : "opacity-0 pointer-events-none"
                        }`}
                      >
                        The percentage of qualified inquiries that schedule an
                        appointment on your calendar.
                      </span>
                    </button>
                  </label>
                  <span className="text-base md:text-lg font-sans font-bold text-brand bg-brand/10 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg">
                    {bookingRate}%
                  </span>
                </div>
                <input
                  id="roi-booking-rate"
                  aria-label="Qualified lead booking rate percentage"
                  type="range"
                  min="10"
                  max="90"
                  step="5"
                  value={bookingRate}
                  onChange={(e) => setBookingRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-brand"
                />
                <div className="flex justify-between text-[11px] sm:text-xs text-muted mt-1 font-sans">
                  <span>10%</span>
                  <span>50%</span>
                  <span>90%</span>
                </div>
              </div>
            </div>

            {/* Formula Callout */}
            <div className="border-t border-border/80 pt-4 sm:pt-6 mt-6 sm:mt-8">
              <label className="text-base md:text-lg font-semibold text-main flex items-center gap-1.5 mb-2 sm:mb-2.5">
                Projection Methodology
                <button
                  type="button"
                  onClick={() => toggleTooltip("methodology")}
                  onMouseEnter={() => setActiveTooltip("methodology")}
                  onMouseLeave={() => setActiveTooltip(null)}
                  className="group relative cursor-pointer text-muted hover:text-main focus:text-main focus:outline-none inline-flex items-center"
                  aria-label="Projection Methodology information"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span
                    className={`absolute -right-31 top-full mt-2 w-[85vw] sm:left-1/2 sm:right-auto sm:-translate-x-1/2 md:left-full md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:ml-2 md:w-85 px-4 py-2 bg-main text-bg text-sm rounded-md transition-opacity duration-200 leading-normal z-30 text-left shadow-lg ${
                      activeTooltip === "methodology"
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                    }`}
                  >
                    We're assuming a conservative 90% capture rate to account
                    for immediate hang-ups.
                  </span>
                </button>
              </label>

              <div className="flex flex-wrap items-center justify-center sm:justify-between gap-1.5 md:gap-2 p-2 sm:p-2.5 bg-surface-2/45 rounded-2xl border border-border/40 font-sans text-xs sm:text-sm text-muted leading-relaxed">
                <div className="flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-accent/5 border border-accent/15 rounded-lg text-main">
                  <span className="font-medium">Missed Leads</span>
                  <span className="font-semibold text-accent">
                    {missedLeads}
                  </span>
                </div>

                <span className="text-muted">×</span>

                <div className="flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-brand/5 border border-brand/15 rounded-lg text-main">
                  <span className="font-medium">Booking Rate</span>
                  <span className="font-semibold text-brand">
                    {bookingRate}%
                  </span>
                </div>

                <span className="text-muted">×</span>

                <div className="flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-accent/5 border border-accent/15 rounded-lg text-main">
                  <span className="font-medium">Avg Value</span>
                  <span className="font-semibold text-accent">
                    {formatCurrency(avgValue)}
                  </span>
                </div>

                <span className="text-muted">×</span>

                <div className="flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-brand/5 border border-brand/15 rounded-lg text-main">
                  <span className="font-medium">Capture Rate</span>
                  <span className="font-semibold text-brand">90%</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Results Display (Right Column) */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="md:col-span-5 bg-zinc-950 text-white border border-zinc-700 rounded-3xl p-3.5 sm:p-6 shadow-xl flex flex-col relative overflow-hidden group"
          >
            {/* Animated Mesh glowing accents */}
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-brand/20 rounded-full blur-[100px] pointer-events-none glow-orb group-hover:bg-brand/30 transition-colors duration-1000" />
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-[100px] pointer-events-none glow-orb group-hover:bg-accent/20 transition-colors duration-1000" />

            <div className="relative flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-accent-3" />
                  <span className="text-accent-3 font-semibold text-lg sm:text-xl">
                    Recovery Projections
                  </span>
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-3.5 sm:gap-4 mb-4 sm:mb-6">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.75 w-full">
                  {/* Leaked Revenue (Losses) */}
                  <div className="relative px-3.5 sm:px-6 py-3.5 sm:py-4 rounded-2xl bg-zinc-900/40 border border-zinc-700 overflow-hidden backdrop-blur-sm transition-all duration-300 hover:bg-zinc-900/60 hover:border-zinc-700/50 flex flex-col justify-between">
                    <div className="absolute left-0 top-0 w-1 h-full bg-linear-to-b from-accent to-transparent opacity-70" />
                    <div>
                      <p className="text-[11.5px] sm:text-sm text-white/85 font-semibold mb-1.5 sm:mb-2.25 flex items-center gap-1.5">
                        <TrendingDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent" />
                        Monthly Leakage
                      </p>
                      <div className="flex items-baseline gap-1 py-1">
                        <div className="text-3xl sm:text-4xl font-serif text-accent font-bold leading-none">
                          {formatCurrency(losingRevenue)}
                        </div>
                        <span className="text-xs font-sans font-medium text-white/85">
                          /mo
                        </span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-white/85 mt-2 flex items-center gap-1.5">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      <span>
                        Losing{" "}
                        <span className="text-white">~{missedLeads} leads</span>
                      </span>
                    </p>
                  </div>

                  {/* Recovery Potential (Recovered) */}
                  <div className="relative px-3.5 sm:px-6 py-3.5 sm:py-4 rounded-2xl bg-zinc-900/40 border border-zinc-700 overflow-hidden backdrop-blur-sm transition-all duration-300 hover:bg-zinc-900/60 hover:border-zinc-700/50 flex flex-col justify-between">
                    <div className="absolute left-0 top-0 w-1 h-full bg-linear-to-b from-success to-transparent opacity-70" />
                    <div>
                      <p className="text-[11.5px] sm:text-sm text-white/85 font-semibold mb-1.5 sm:mb-2.25 flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-success" />
                        Recovered
                      </p>
                      <div className="flex items-baseline gap-1 py-1">
                        <div className="text-3xl sm:text-4xl font-serif text-success font-bold leading-none">
                          {formatCurrency(recoveredRevenue)}
                        </div>
                        <span className="text-xs font-sans font-medium text-white/85">
                          /mo
                        </span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-white/85 mt-2 flex items-center gap-1.5">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                      <span>
                        Securing{" "}
                        <span className="text-white">
                          ~{recoveredBookings} jobs
                        </span>
                      </span>
                    </p>
                  </div>
                </div>

                {/* Recovery Efficiency Bar */}
                <div className="space-y-2 sm:space-y-2.5 p-4 sm:p-5 rounded-2xl bg-zinc-900/30 border border-zinc-700 backdrop-blur-sm">
                  <div className="flex justify-between items-center text-xs sm:text-base text-white/85 font-semibold mb-2 sm:mb-2.25">
                    <p className="flex items-center gap-1.5">
                      <CircleCheckBig className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-success" />
                      Recovery Efficiency
                    </p>
                    <span className="text-success font-semibold">
                      {rescueRatio.toFixed(0)}% Rescued
                    </span>
                  </div>
                  <div className="h-2 w-full bg-accent rounded-full overflow-hidden border border-zinc-700/80 relative">
                    <div
                      className="h-full bg-linear-to-r from-success to-success/80 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(15,175,0,0.25)]"
                      style={{ width: `${rescueRatio}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm text-white/85 font-sans mt-2 sm:mt-2.25">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                      {formatCurrency(recoveredRevenue)} Captured
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      {formatCurrency(losingRevenue - recoveredRevenue)} Lost
                    </span>
                  </div>
                </div>

                {/* Zero Headache Advantages Checklist */}
                <div className="pt-2 sm:pt-3.5 space-y-2 sm:space-y-2.5">
                  <p className="text-accent-3 text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                    Included in all plans
                  </p>
                  <div className="grid grid-cols-2 w-full items-center gap-y-2 sm:gap-y-2.5 sm:gap-x-8 text-base md:text-lg">
                    <div className="flex items-center gap-1 md:gap-1.5">
                      <CircleCheckBig className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/85 shrink-0" />
                      <span>24/7 availability</span>
                    </div>
                    <div className="flex items-center gap-1 md:gap-1.5">
                      <CircleCheckBig className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/85 shrink-0" />
                      <span>Picks up calls in &lt;10s</span>
                    </div>
                    <div className="flex items-center gap-1 md:gap-1.5">
                      <CircleCheckBig className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/85 shrink-0" />
                      <span>Instant CRM sync</span>
                    </div>
                    <div className="flex items-center gap-1 md:gap-1.5">
                      <CircleCheckBig className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/85 shrink-0" />
                      <span>Outbound follow-ups</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommended Plan / ROI Section */}
              <div className="my-auto">
                <div className="p-3.5 sm:p-4 rounded-2xl bg-zinc-900/60 border border-zinc-700 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 mb-4 sm:mb-6 relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-accent-2/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />

                  <div className="relative w-full sm:w-auto text-center sm:text-left">
                    <p className="text-md sm:text-base text-white/85 font-semibold mb-1">
                      {recoveredRevenue === 0
                        ? "My Recommendation"
                        : "Best Fit Plan"}
                    </p>
                    <div className="flex items-baseline justify-center sm:justify-start gap-1.5 py-0.5 sm:py-1">
                      {recoveredRevenue === 0 ? (
                        <span className="text-xl sm:text-2xl font-serif font-bold text-accent-2 leading-none">
                          Work on your marketing first
                        </span>
                      ) : (
                        <span className="text-xl sm:text-2xl font-serif font-bold text-accent leading-none tracking-wide">
                          {recommendedPlan.name} Plan (
                          {formatCurrency(recommendedPlan.price)}/mo)
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="hidden sm:block w-px h-12 bg-zinc-700" />
                  <div className="sm:hidden block w-[75vw] h-px bg-zinc-700" />

                  <div className="relative w-full sm:w-auto text-center sm:text-right flex md:flex-col justify-around md:items-end items-center md:justify-end">
                    <p className="text-md sm:text-base text-white/85 font-semibold md:mb-1">
                      Potential ROI
                    </p>
                    <div className="flex items-baseline justify-center sm:justify-end gap-1.5 py-0.5 sm:py-1">
                      <div className="text-xl sm:text-2xl tracking-wide font-serif text-success font-bold leading-none flex items-center gap-1.5 justify-center sm:justify-end">
                        <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-success" />
                        {roiMultiple}x Return
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row justify-between gap-2.5 sm:gap-3 relative w-full">
                  <Link
                    href="/pricing"
                    className="w-full text-sm sm:text-md inline-flex items-center justify-center gap-2 bg-brand text-white font-bold px-4 sm:px-5 py-2.5 rounded-xl hover:bg-brand/95 transition-all duration-300 shadow-[0_0_20px_rgba(152,131,255,0.25)] hover:shadow-[0_0_30px_rgba(152,131,255,0.45)] hover:-translate-y-0.5 cursor-pointer group text-center"
                  >
                    {recoveredRevenue === 0
                      ? "Explore Plans & Pricing"
                      : `Get Started with ${recommendedPlan.name} Plan`}
                    <ArrowRight className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  {recoveredRevenue != 0 && (
                    <Link
                      href="/book-a-call"
                      className="w-full sm:w-fit whitespace-nowrap text-sm sm:text-md inline-flex items-center justify-center bg-white text-zinc-950 hover:bg-zinc-100 transition-all duration-300 font-bold px-4 sm:px-5 py-2.5 rounded-xl cursor-pointer hover:-translate-y-0.5 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_25px_rgba(255,255,255,0.25)] text-center"
                    >
                      Book a Call
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Callout: Guarantee Callout (when SHOW_TESTIMONIALS is true) vs Founding Customer Program (when false) */}
        {SHOW_TESTIMONIALS ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 md:mt-8 w-full"
          >
            <div className="shadow-sm bg-surface border border-border rounded-2xl md:rounded-3xl p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4 text-start">
              <div className="shrink-0 w-11 h-11 md:w-12 md:h-12 rounded-full bg-success-dark/5 border border-success-dark/20 flex items-center justify-center text-success-dark">
                <TrendingUp className="w-5.5 h-5.5 md:w-6 md:h-6" />
              </div>
              <p className="text-base md:text-lg text-main font-medium leading-tight md:leading-snug">
                <span className="font-semibold text-brand">
                  AI agents have recovered an average of $42,000+ in lost annual
                  revenue for businesses like yours.
                </span>{" "}
                <br className="inline md:hidden" />
                They achieve this by answering after-hours calls, following up
                with leads instantly, and scheduling appointments automatically.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 md:mt-8 w-full"
          >
            <div className="shadow-sm bg-surface border border-border rounded-2xl md:rounded-3xl p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-6 text-start">
              <div className="flex items-start md:items-center gap-4">
                <div className="shrink-0 w-11 h-11 md:w-12 md:h-12 rounded-full bg-brand/10 border border-brand/20 flex items-center justify-center text-brand">
                  <Sparkles className="w-5.5 h-5.5 md:w-6 md:h-6" />
                </div>
                <div>
                  <p className="text-lg sm:text-xl md:text-3xl font-serif italic font-bold text-main leading-tight mb-1">
                    Hurry! Zero-dollar setup fee for our first 10 customers.
                  </p>
                  <p className="text-sm sm:text-base text-muted font-medium leading-tight md:leading-snug md:pr-8">
                    We set up your AI front desk, assign your dedicated local
                    phone number, configure call forwarding, and launch
                    everything with zero upfront fees. In return, we just ask
                    for your honest feedback, a quick testimonial, and a handful
                    of references once the bookings start coming in.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-1 items-center shrink-0 w-full md:w-auto">
                <Link
                  href="/pricing"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white hover:text-brand font-semibold px-5 py-2.5 sm:px-6 sm:py-2.75 rounded-xl hover:bg-transparent border-2 border-brand transition-all duration-200 shadow-sm hover:shadow-md text-base cursor-pointer group whitespace-nowrap"
                >
                  <span>Explore Pricing</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <span className="text-xs sm:text-sm text-muted font-medium">
                  Limited spots left
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
