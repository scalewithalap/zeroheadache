"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Archive,
  ArrowRight,
  Clock,
  FileSearch,
  PhoneMissed,
  TrendingUp,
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
  const [supportTickets, setSupportTickets] = React.useState(500);
  const [missedLeads, setMissedLeads] = React.useState(80);
  const [manualHours, setManualHours] = React.useState(40);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="mt-16 border-t border-[#2a2a2a] pt-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h3 className="font-heading text-3xl font-bold text-white mb-4">
            Estimate the annual revenue leak
          </h3>
          <p className="text-zinc-400">
            Adjust the inputs around the operational delays your team is already
            carrying.
          </p>
        </div>
        <div className="h-[400px] bg-[#0a0a0a] rounded-xl border border-[#1a1a1a] animate-pulse" />
      </div>
    );
  }

  const humanSupportCost = supportTickets * 13.5 * 12;
  const aiAssistedSupportCost = supportTickets * 1.84 * 12;
  const supportLeak = humanSupportCost - aiAssistedSupportCost;
  const missedLeadLeak = missedLeads * 0.62 * 250 * 12;
  const manualOpsLeak = manualHours * 85 * 52;
  const annualLeak = supportLeak + missedLeadLeak + manualOpsLeak;
  const likelySystemCost = 5000 + 1000 * 12; // Individual system starting point
  const recoverableDelta = annualLeak - likelySystemCost;

  return (
    <div className="mt-16 border-t border-[#2a2a2a] pt-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h3 className="font-heading text-3xl font-bold text-white mb-4">
          Estimate the annual revenue leak
        </h3>
        <p className="text-zinc-400">
          This is a planning model that turns operational delays into a
          business case so the right AI system is easier to justify.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8 bg-[#0a0a0a] rounded-xl border border-[#1a1a1a] p-6 md:p-10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ccff00]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="lg:col-span-3 space-y-8 relative z-10">
          <div className="space-y-4">
            <div className="flex justify-between items-end gap-4">
              <div>
                <label className="text-sm font-heading font-semibold text-white">
                  Monthly Customer/Lead Inquiries
                </label>
                <p className="text-xs text-zinc-500 mt-1">
                  Manual handling of repeat questions and inquiries burns staff time.
                </p>
              </div>
              <span className="text-[#ccff00] font-heading text-lg">
                {supportTickets.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="10000"
              step="100"
              value={supportTickets}
              onChange={(e) => setSupportTickets(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ccff00]"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end gap-4">
              <div>
                <label className="text-sm font-heading font-semibold text-white">
                  Monthly Missed Calls or Slow Leads
                </label>
                <p className="text-xs text-zinc-500 mt-1">
                  The model assumes 62% of unanswered prospects go to a competitor.
                </p>
              </div>
              <span className="text-[#ccff00] font-heading text-lg">
                {missedLeads.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={missedLeads}
              onChange={(e) => setMissedLeads(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ccff00]"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end gap-4">
              <div>
                <label className="text-sm font-heading font-semibold text-white">
                  Weekly Manual Admin Hours
                </label>
                <p className="text-xs text-zinc-500 mt-1">
                  Document work, manual data entry, and repetitive admin tasks.
                </p>
              </div>
              <span className="text-[#ccff00] font-heading text-lg">
                {manualHours}h
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="250"
              step="5"
              value={manualHours}
              onChange={(e) => setManualHours(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ccff00]"
            />
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#111] rounded-xl p-6 md:p-8 border border-[#2a2a2a] flex flex-col justify-center relative z-10">
          <div className="space-y-6">
            <div className="flex justify-between items-center gap-4 border-b border-[#2a2a2a] pb-4">
              <span className="text-zinc-400 font-heading">
                Estimated Annual Leak
              </span>
              <span className="text-red-400 font-heading text-xl">
                ${Math.round(annualLeak).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center gap-4 border-b border-[#2a2a2a] pb-4">
              <span className="text-zinc-400 font-heading">
                System Setup + Retainer (Year 1)
              </span>
              <span className="text-zinc-300 font-heading text-xl">
                ${likelySystemCost.toLocaleString()}
              </span>
            </div>
            <div className="pt-2">
              <span className="text-zinc-400 font-heading text-sm block mb-2">
                Potential Recovered Revenue
              </span>
              <div className="text-4xl md:text-5xl font-bold text-[#ccff00] font-heading tracking-tight">
                ${Math.max(0, Math.round(recoverableDelta)).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center relative z-10">
        <div className="grid md:grid-cols-3 gap-4 mb-8 w-full max-w-4xl">
          {[
            {
              icon: Clock,
              title: "Instant Lead Response",
              desc: "Every lead handled in under 60 seconds.",
            },
            {
              icon: FileSearch,
              title: "Fixed-Price Setup",
              desc: "No open-ended consulting or surprise bills.",
            },
            {
              icon: TrendingUp,
              title: "Outcome-Based ROI",
              desc: "Monthly optimization tied to your revenue goals.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 p-4 rounded-xl bg-[#111] border border-[#2a2a2a]"
            >
              <item.icon className="w-5 h-5 text-[#ccff00] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-heading font-semibold text-white block">
                  {item.title}
                </div>
                <div className="text-xs text-zinc-500 mt-1 block">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button
          size="lg"
          className="w-full sm:w-auto h-auto min-h-12 text-base px-8 relative z-20 whitespace-normal"
          asChild
        >
          <Link href="https://cal.com/scalewithalap/discovery">
            Scope Your AI System <ArrowRight className="ml-2 w-4 h-4" />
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
            THE REVENUE LEAK
          </Badge>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            The problem is not AI adoption.{" "}
            <span className="text-[#ccff00]">It is operational delay.</span>
          </h2>
          <p className="text-xl text-zinc-300 leading-relaxed mx-auto max-w-4xl">
            Businesses do not need another chatbot or brainstorm. They need practical, 
            done-for-you systems that respond to leads, answer calls, and handle 
            paperwork instantly.
          </p>
        </FadeIn>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-16 mx-auto">
        <FadeIn delay={0.1}>
          <SpotlightCard className="h-full">
            <Card className="h-full bg-transparent border-none">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center mb-4">
                  <PhoneMissed className="w-6 h-6 text-orange-500 animate-float" />
                </div>
                <CardTitle className="text-xl">
                  Inbound leads go cold while your team is busy.
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-400 text-sm mb-6">
                  Leads contacted within 5 minutes are 10x more likely to convert. 
                  Most local businesses still respond in hours or days, losing 
                  revenue to faster competitors.
                </p>
                <div className="p-4 rounded-lg bg-[#1a1a1a]/50 border border-[#2a2a2a]">
                  <SimpleTooltip
                    align="left"
                    content="Revenue Capture systems are designed to respond and qualify every lead in under 60 seconds."
                  >
                    <div className="text-2xl font-bold text-orange-400 mb-1 border-b border-dashed border-orange-400/50 inline-block">
                      Under <AnimatedCounter value={60} /> sec
                    </div>
                  </SimpleTooltip>
                  <div className="text-xs text-zinc-500 font-heading uppercase tracking-wider font-semibold mt-1">
                    Target Lead Response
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
                <div className="w-12 h-12 rounded-lg bg-[#ccff00]/10 flex items-center justify-center mb-4">
                  <Archive className="w-6 h-6 text-[#ccff00] animate-float" />
                </div>
                <CardTitle className="text-xl">
                  Calls go unanswered and appointments are lost.
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-400 text-sm mb-6">
                  62% of calls to small businesses go unanswered. Every missed 
                  call is a high-intent customer who will likely call the next 
                  listing on Google.
                </p>
                <div className="p-4 rounded-lg bg-[#1a1a1a]/50 border border-[#2a2a2a]">
                  <SimpleTooltip
                    content="The 24/7 Reception & Booking System ensures every call is answered and every appointment is captured."
                  >
                    <div className="text-2xl font-bold text-[#ccff00] mb-1 border-b border-dashed border-[#ccff00]/50 inline-block">
                      <AnimatedCounter value={100} />%
                    </div>
                  </SimpleTooltip>
                  <div className="text-xs text-zinc-500 font-heading uppercase tracking-wider font-semibold mt-1">
                    Call Answer Rate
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
                  <FileSearch className="w-6 h-6 text-blue-500 animate-float" />
                </div>
                <CardTitle className="text-xl">
                  Skilled staff is doing machine work by hand.
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-400 text-sm mb-6">
                  Onboarding, document extraction, and manual data entry burn 
                  high-value capacity. Most teams waste 60% of their time on 
                  tasks AI can handle.
                </p>
                <div className="p-4 rounded-lg bg-[#1a1a1a]/50 border border-[#2a2a2a]">
                  <SimpleTooltip
                    align="right"
                    content="Admin Automation systems remove the manual drag of paperwork and data entry from your delivery team."
                  >
                    <div className="text-2xl font-bold text-blue-400 mb-1 border-b border-dashed border-blue-400/50 inline-block">
                      <AnimatedCounter value={80} />%
                    </div>
                  </SimpleTooltip>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mt-1">
                    Manual Task Reduction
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
