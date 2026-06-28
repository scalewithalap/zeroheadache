"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight, HelpCircle, TrendingUp, Sparkles } from "lucide-react";
import CurvedLoop from "./ui/CurvedLoop";

export default function RoiCalculator() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });
  // Slider inputs
  const [avgValue, setAvgValue] = useState(1500); // $100 to $10,000, default $1,500
  const [leadsPerMonth, setLeadsPerMonth] = useState(100); // 10 to 500, default 100
  const [missedPercent, setMissedPercent] = useState(35); // 5% to 80%, default 35%
  const [bookingRate, setBookingRate] = useState(40); // 10% to 90%, default 40%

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

    // 5. Select recommended plan
    let plan = { name: "Launch", price: 997 };
    if (bookings > 100 && bookings <= 225) {
      plan = { name: "Scale", price: 1997 };
    } else if (bookings > 225) {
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

  return (
    <section
      className="pb-18 bg-bg relative overflow-hidden"
      id="roi-calculator"
    >
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 -mt-1 z-0 pointer-events-none bg-grid-pattern opacity-25" />

      <CurvedLoop
        marqueeText="SCALE ON AUTOPILOT ✦ NEVER MISS A LEAD ✦ AI AGENTS WORK 24/7 ✦ "
        speed={1.2}
        curveAmount={500}
        interactive={false}
        className="text-brand font-sans tracking-tight"
      />

      {/* Background blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-accent-3/30 filter blur-3xl" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-accent-2/20 filter blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-2 w-full relative z-10 -mt-32">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 20 }}
            animate={
              isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              ROI Projection Model
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={
              isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.15 }}
            className="italic text-4xl md:text-6xl font-serif text-main mb-2 leading-tight"
          >
            Calculate what unanswered leads{" "}
            <span className="text-gradient">are costing you</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={
              isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-normal font-medium mx-auto"
          >
            Adjust the sliders below based on your current business metrics.
            Watch how fast missed phone calls and unread messages compound into
            lost revenue, and see what you recover.
          </motion.p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Sliders (Left Column) */}
          <div className="lg:col-span-7 bg-surface border border-border rounded-3xl p-8 shadow-xs flex flex-col justify-between">
            <div className="space-y-8">
              {/* Slider 1: Average Job Value */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-main flex items-center gap-1.5">
                    Average Job Value
                    <span className="group relative cursor-pointer text-muted hover:text-main">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-main text-bg text-[10px] rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 leading-normal z-20 text-center font-normal">
                        The average gross revenue generated from one completed
                        service booking.
                      </span>
                    </span>
                  </label>
                  <span className="text-lg font-sans font-bold text-brand bg-brand/10 px-3 py-1 rounded-lg">
                    {formatCurrency(avgValue)}
                  </span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={avgValue}
                  onChange={(e) => setAvgValue(Number(e.target.value))}
                  className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-brand"
                />
                <div className="flex justify-between text-[10px] text-muted mt-1 font-sans">
                  <span>$100</span>
                  <span>$5,000</span>
                  <span>$10,000</span>
                </div>
              </div>

              {/* Slider 2: Inbound Leads / Month */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-main flex items-center gap-1.5">
                    Inbound Leads / Month
                    <span className="group relative cursor-pointer text-muted hover:text-main">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-main text-bg text-[10px] rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 leading-normal z-20 text-center font-normal">
                        Total inquiries across phone, SMS, web chat, forms, and
                        DMs.
                      </span>
                    </span>
                  </label>
                  <span className="text-lg font-sans font-bold text-brand bg-brand/10 px-3 py-1 rounded-lg">
                    {leadsPerMonth} leads
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="500"
                  step="5"
                  value={leadsPerMonth}
                  onChange={(e) => setLeadsPerMonth(Number(e.target.value))}
                  className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-brand"
                />
                <div className="flex justify-between text-[10px] text-muted mt-1 font-sans">
                  <span>10 leads</span>
                  <span>250 leads</span>
                  <span>500 leads</span>
                </div>
              </div>

              {/* Slider 3: % Leads Missed */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-main flex items-center gap-1.5">
                    Leads Currently Missed (%)
                    <span className="group relative cursor-pointer text-muted hover:text-main">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-main text-bg text-[10px] rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 leading-normal z-20 text-center font-normal">
                        Percentage of leads missed due to busy line, off-hours,
                        or slow DMs.
                      </span>
                    </span>
                  </label>
                  <span className="text-lg font-sans font-bold text-accent bg-accent/10 px-3 py-1 rounded-lg">
                    {missedPercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="80"
                  step="1"
                  value={missedPercent}
                  onChange={(e) => setMissedPercent(Number(e.target.value))}
                  className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
                />
                <div className="flex justify-between text-[10px] text-muted mt-1 font-sans">
                  <span>5%</span>
                  <span>42%</span>
                  <span>80%</span>
                </div>
              </div>

              {/* Slider 4: Booking Rate (%) */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-main flex items-center gap-1.5">
                    Qualified Lead Booking Rate (%)
                    <span className="group relative cursor-pointer text-muted hover:text-main">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-main text-bg text-[10px] rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 leading-normal z-20 text-center font-normal">
                        The % of qualified inquiries that schedule an
                        appointment on your calendar.
                      </span>
                    </span>
                  </label>
                  <span className="text-lg font-sans font-bold text-brand bg-brand/10 px-3 py-1 rounded-lg">
                    {bookingRate}%
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="90"
                  step="5"
                  value={bookingRate}
                  onChange={(e) => setBookingRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-brand"
                />
                <div className="flex justify-between text-[10px] text-muted mt-1 font-sans">
                  <span>10%</span>
                  <span>50%</span>
                  <span>90%</span>
                </div>
              </div>
            </div>

            {/* Formula Callout */}
            <div className="border-t border-border/80 pt-6 mt-8">
              <div className="text-[10px] font-sans uppercase tracking-wider text-muted mb-2">
                Mathematical SLA Model
              </div>
              <div className="text-[11px] text-muted bg-surface-2 p-3 rounded-lg border border-border/50 font-sans">
                Formula:{" "}
                <span className="text-main font-semibold">
                  missed ({missedLeads})
                </span>{" "}
                ×{" "}
                <span className="text-main font-semibold">
                  booking rate ({bookingRate}%)
                </span>{" "}
                × <span className="text-brand font-semibold">0.9 SLA</span> ×{" "}
                <span className="text-main font-semibold">
                  value ({formatCurrency(avgValue)})
                </span>
              </div>
            </div>
          </div>

          {/* Results Display (Right Column) */}
          <div className="lg:col-span-5 bg-brand text-white rounded-3xl p-8 shadow-xl flex flex-col justify-between relative overflow-hidden">
            {/* Background glow overlay */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-accent-2" />
                <span className="text-sm font-sans uppercase tracking-widest text-accent-2 font-semibold">
                  Recovery Projections
                </span>
              </div>

              {/* Losses */}
              <div className="mb-6">
                <div className="text-sm opacity-75 font-medium">
                  You are losing approximately
                </div>
                <div className="text-3xl font-serif text-accent font-bold mt-1">
                  {formatCurrency(losingRevenue)}{" "}
                  <span className="text-sm font-sans opacity-70 font-normal">
                    / month
                  </span>
                </div>
                <div className="text-sm opacity-60 mt-1">
                  From ~{missedLeads} unanswered leads hitting voicemail.
                </div>
              </div>

              {/* Recovered */}
              <div className="mb-8 p-6 bg-white/10 rounded-2xl border border-white/15">
                <div className="flex items-center gap-1.5 text-sm text-accent-2 font-semibold mb-2">
                  <Sparkles className="w-3.5 h-3.5" /> Scale with Alap Recovers
                </div>
                <div className="text-4xl font-serif text-white font-bold">
                  {formatCurrency(recoveredRevenue)}{" "}
                  <span className="text-sm font-sans opacity-80 font-normal">
                    / month
                  </span>
                </div>
                <div className="text-sm opacity-80 mt-1">
                  Rescuing{" "}
                  <span className="font-semibold text-white">
                    {recoveredBookings} booked appointments
                  </span>{" "}
                  on your calendar.
                </div>
              </div>

              {/* Recommended Plan */}
              <div className="border-t border-white/20 pt-6 mb-8">
                <div className="flex justify-between items-center text-sm opacity-75 mb-2">
                  <span>Recommended Plan:</span>
                  <span className="font-sans bg-white/15 px-2 py-0.5 rounded font-semibold text-white">
                    {recommendedPlan.name} Plan
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-2xl font-serif font-bold">
                    {formatCurrency(recommendedPlan.price)}{" "}
                    <span className="text-sm font-sans opacity-75 font-normal">
                      / month
                    </span>
                  </span>
                  <span className="text-sm font-sans text-accent-2 font-bold bg-white/10 px-2.5 py-1 rounded-full">
                    {roiMultiple}x Est. ROI
                  </span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 relative z-10">
              <a
                href="/pricing"
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-brand font-semibold px-6 py-3.5 rounded-full hover:bg-opacity-95 transition-all duration-200 shadow-md group text-sm cursor-pointer"
              >
                Start your plan
                <ArrowRight className="w-4 h-4 text-brand transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="/book-a-call"
                className="w-full inline-flex items-center justify-center border border-white/20 bg-white/5 hover:bg-white/15 transition-all duration-200 text-white font-semibold px-6 py-3.5 rounded-full text-sm cursor-pointer"
              >
                Book a 30-min call
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
