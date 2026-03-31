"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TrendingUp,
  PhoneMissed,
  Zap,
  ShieldCheck,
  Lock,
  ArrowRight,
} from "lucide-react";
import {
  FadeIn,
  SpotlightCard,
  AnimatedCounter,
} from "@/components/landing/animations";

const SimpleTooltip = ({
  children,
  content,
  align = "center",
}: {
  children: React.ReactNode;
  content: React.ReactNode;
  align?: "left" | "center" | "right";
}) => {
  const getAlignClass = () => {
    switch (align) {
      case "left":
        return "left-0";
      case "right":
        return "right-0";
      case "center":
      default:
        return "left-1/2 -translate-x-1/2";
    }
  };

  const getArrowClass = () => {
    switch (align) {
      case "left":
        return "left-6";
      case "right":
        return "right-6";
      case "center":
      default:
        return "left-1/2 -translate-x-1/2";
    }
  };

  return (
    <div className="group relative inline-block cursor-help">
      {children}
      <div
        className={`absolute bottom-full mb-2 hidden group-hover:block w-max max-w-xs p-3 bg-zinc-800 text-zinc-200 text-xs rounded-lg shadow-xl z-50 border border-zinc-700 ${getAlignClass()}`}
      >
        {content}
        <div
          className={`absolute top-full border-4 border-transparent border-t-zinc-800 ${getArrowClass()}`}
        />
      </div>
    </div>
  );
};

const ROICalculator = () => {
  const [tickets, setTickets] = React.useState(500);
  const [leads, setLeads] = React.useState(200);
  const [engHours, setEngHours] = React.useState(80);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="mt-16 border-t border-[#2a2a2a] pt-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h3 className="font-heading text-3xl font-bold text-white mb-4">
            The Cost of Waiting
          </h3>
          <p className="text-zinc-400">
            Every month you delay AI adoption, your competitors compound their
            advantage. Calculate exactly how much you're leaving on the table.
          </p>
        </div>
        <div className="h-[400px] bg-[#0a0a0a] rounded-3xl border border-[#1a1a1a] animate-pulse" />
      </div>
    );
  }

  const costOfInaction =
    tickets * 13.5 * 12 + leads * 0.62 * 150 * 12 + engHours * 125 * 12;

  const costWithAlap =
    tickets * 1.84 * 12 + leads * 0.05 * 150 * 12 + engHours * 0.15 * 125 * 12;

  const savings = costOfInaction - costWithAlap;

  return (
    <div className="mt-16 border-t border-[#2a2a2a] pt-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h3 className="font-heading text-3xl font-bold text-white mb-4">
          Your 12-Month Revenue Leak
        </h3>
        <p className="text-zinc-400">
          Drag the sliders. See the number. That's not a projection — it's what
          you're already losing. Every month you wait, this number compounds.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8 bg-[#0a0a0a] rounded-3xl border border-[#1a1a1a] p-6 md:p-10 relative overflow-hidden shadow-2xl">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ccff00]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Sliders Section */}
        <div className="lg:col-span-3 space-y-8 relative z-10">
          {/* Slider 1 */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="text-sm font-heading font-semibold text-white">
                  Monthly Support Tickets
                </label>
                <p className="text-xs text-zinc-500 mt-1">
                  Every ticket costs $13.50. AI resolves it for $1.84.
                </p>
              </div>
              <span className="text-[#ccff00] font-heading text-lg">
                {tickets.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="10000"
              step="100"
              value={tickets}
              onChange={(e) => setTickets(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ccff00]"
            />
          </div>

          {/* Slider 2 */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="text-sm font-heading font-semibold text-white">
                  Monthly Sales Calls / Leads
                </label>
                <p className="text-xs text-zinc-500 mt-1">
                  62% of unanswered leads call your competitor next.
                </p>
              </div>
              <span className="text-[#ccff00] font-heading text-lg">
                {leads.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="5000"
              step="50"
              value={leads}
              onChange={(e) => setLeads(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ccff00]"
            />
          </div>

          {/* Slider 3 */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="text-sm font-heading font-semibold text-white">
                  Engineering Hrs (Non-Product)
                </label>
                <p className="text-xs text-zinc-500 mt-1">
                  Your engineers cost $125/hr. Keep them focused on product.
                </p>
              </div>
              <span className="text-[#ccff00] font-heading text-lg">
                {engHours}h
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={engHours}
              onChange={(e) => setEngHours(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ccff00]"
            />
          </div>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-2 bg-[#111] rounded-2xl p-6 md:p-8 border border-[#2a2a2a] flex flex-col justify-center relative z-10">
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-[#2a2a2a] pb-4">
              <span className="text-zinc-400 font-heading">Cost of Inaction (1yr)</span>
              <span className="text-red-400 font-heading text-xl">
                ${Math.round(costOfInaction).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-[#2a2a2a] pb-4">
              <span className="text-zinc-400 font-heading">Cost with Scale with Alap</span>
              <span className="text-zinc-300 font-heading text-xl">
                ${Math.round(costWithAlap).toLocaleString()}
              </span>
            </div>
            <div className="pt-2">
              <span className="text-zinc-400 font-heading text-sm block mb-2">
                Your Annual Savings
              </span>
              <div className="text-4xl md:text-5xl font-bold text-[#ccff00] font-heading tracking-tight">
                ${Math.round(savings).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Differentiators & CTA */}
      <div className="mt-12 flex flex-col items-center relative z-10">
        <div className="grid md:grid-cols-3 gap-4 mb-8 w-full max-w-4xl">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#111] border border-[#2a2a2a]">
            <Zap className="w-5 h-5 text-[#ccff00] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-heading font-semibold text-white block">
                5-Day Deployment
              </div>
              <div className="text-xs text-zinc-500 mt-1 block">
                Not 12-week SOWs.
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#111] border border-[#2a2a2a]">
            <ShieldCheck className="w-5 h-5 text-[#ccff00] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-heading font-semibold text-white block">
                You Own Everything
              </div>
              <div className="text-xs text-zinc-500 mt-1 block">
                No vendor lock-in. Full code handoff.
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#111] border border-[#2a2a2a]">
            <Lock className="w-5 h-5 text-[#ccff00] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-heading font-semibold text-white block">
                Fixed Price & Scope
              </div>
              <div className="text-xs text-zinc-500 mt-1 block">
                No discovery calls. No surprise invoices.
              </div>
            </div>
          </div>
        </div>

        <Button
          size="lg"
          className="w-full sm:w-auto h-12 text-base px-8 relative z-20"
          asChild
        >
          <Link href="#contact">
            Talk to Alap — Get a Custom ROI Estimate{" "}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export const Problems = () => (
  <section className="py-24 bg-[#0a0a0a] border-y border-[#1a1a1a]">
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="max-w-6xl mx-auto text-center mb-16 lg:mb-24">
        <FadeIn>
          <Badge variant="neon" className="mb-6">
            THE BLEED YOU'RE IGNORING
          </Badge>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Every month without automation, your margin shrinks.{" "}
            <span className="text-[#ccff00]">Here's the math.</span>
          </h2>
          <p className="text-xl text-zinc-300 leading-relaxed mx-auto">
            These aren't hypothetical losses. They're line items hiding in your
            P&L right now.
          </p>
        </FadeIn>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-16 mx-auto">
        <FadeIn delay={0.1}>
          <SpotlightCard className="h-full">
            <Card className="h-full bg-transparent border-none">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-red-500/10 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-red-500 animate-float" />
                </div>
                <CardTitle className="text-xl">
                  Your Support Team Is a 7× Cost Multiplier
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-400 text-sm mb-6">
                  The industry benchmark for agent-assisted contacts is $13.50
                  per interaction. AI-native platforms resolve the same
                  conversations for $1.84 — in under 3 minutes, at a 65%
                  first-contact resolution rate.
                </p>
                <div className="p-4 rounded-lg bg-[#1a1a1a]/50 border border-[#2a2a2a]">
                  <SimpleTooltip
                    align="left"
                    content={
                      <>
                        Calculated as: 1,000 tickets × ($13.50 human cost -
                        $1.84 AI cost) × 12 months = $139,920. Additional $22K
                        saved in management overhead.
                      </>
                    }
                  >
                    <div className="text-2xl font-bold text-[#ccff00] mb-1 border-b border-dashed border-[#ccff00]/50 inline-block">
                      <AnimatedCounter value={162} prefix="$" suffix="K/yr" />
                    </div>
                  </SimpleTooltip>
                  <div className="text-xs text-zinc-500 font-heading uppercase tracking-wider font-semibold mt-1">
                    Recoverable cost on 1k tickets/mo
                  </div>
                </div>
              </CardContent>
            </Card>
          </SpotlightCard>
        </FadeIn>

        <FadeIn delay={0.2}>
          <SpotlightCard className="h-full">
            <Card className="h-full bg-transparent border-none">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center mb-4">
                  <PhoneMissed className="w-6 h-6 text-orange-500 animate-float" />
                </div>
                <CardTitle className="text-xl">
                  Missed Calls Don't Leave Voicemails. They Call Your
                  Competitor.
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-400 text-sm mb-6">
                  When your phone rings out, 62% of callers don't leave a
                  voicemail — they dial the next listing. Five unanswered calls
                  per week bleeds up to $24,000 in annual revenue. You're dark
                  during highest-intent windows.
                </p>
                <div className="p-4 rounded-lg bg-[#1a1a1a]/50 border border-[#2a2a2a]">
                  <SimpleTooltip
                    align="center"
                    content={
                      <>
                        Calculated as: 5 missed calls/week × 52 weeks × 62%
                        drop-off × $150 average customer lifetime value =
                        $24,180.
                      </>
                    }
                  >
                    <div className="text-2xl font-bold text-orange-400 mb-1 border-b border-dashed border-orange-400/50 inline-block">
                      <AnimatedCounter value={24} prefix="$" suffix="K/yr" />
                    </div>
                  </SimpleTooltip>
                  <div className="text-xs text-zinc-500 font-heading uppercase tracking-wider font-semibold mt-1">
                    Revenue lost to 5 missed calls/wk
                  </div>
                </div>
              </CardContent>
            </Card>
          </SpotlightCard>
        </FadeIn>

        <FadeIn delay={0.3}>
          <SpotlightCard className="h-full">
            <Card className="h-full bg-transparent border-none">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-blue-500 animate-float" />
                </div>
                <CardTitle className="text-xl">
                  If You're Not First, You're Invisible
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-400 text-sm mb-6">
                  Contacting a lead within 5 minutes makes them 9× more likely
                  to convert. Yet 55% of companies take over 5 days to reply. By
                  the time your reps finish researching, AI-driven competitors
                  have sent the first email.
                </p>
                <div className="p-4 rounded-lg bg-[#1a1a1a]/50 border border-[#2a2a2a]">
                  <SimpleTooltip
                    align="left"
                    content={
                      <>
                        Based on the Lead Response Management Study. Leads
                        called within 5 minutes are 100x more likely to be
                        reached and 9x more likely to convert.
                      </>
                    }
                  >
                    <div className="text-2xl font-bold text-blue-400 mb-1 border-b border-dashed border-blue-400/50 inline-block">
                      <AnimatedCounter value={9} suffix="×" />
                    </div>
                  </SimpleTooltip>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mt-1">
                    More conversions with 5-min response
                  </div>
                </div>
              </CardContent>
            </Card>
          </SpotlightCard>
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <ROICalculator />
      </FadeIn>
    </div>
  </section>
);
