"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import {
  Workflow,
  ShieldCheck,
  Zap,
  Code2,
  Globe,
  Database,
  Cpu,
  Lock,
  CircleCheckBig,
} from "lucide-react";
import {
  FadeIn,
  SpotlightCard,
  AnimatedCounter,
} from "@/components/landing/animations";

const UniformIcon = ({
  icon: Icon,
  color,
  className = "",
}: {
  icon: any;
  color: "lime" | "blue" | "orange" | "purple" | "green";
  className?: string;
}) => {
  const colorConfig = {
    lime: {
      border: "group-hover:border-[#ccff00]/50",
      bg: "bg-[#ccff00]/10",
      text: "text-[#ccff00]",
      shadow: "shadow-[0_0_15px_rgba(204,255,0,0.1)]",
    },
    blue: {
      border: "group-hover:border-blue-500/50",
      bg: "bg-blue-500/10",
      text: "text-blue-500",
      shadow: "shadow-[0_0_15px_rgba(59,130,246,0.1)]",
    },
    orange: {
      border: "group-hover:border-orange-500/50",
      bg: "bg-orange-500/10",
      text: "text-orange-500",
      shadow: "shadow-[0_0_15px_rgba(249,115,22,0.1)]",
    },
    purple: {
      border: "group-hover:border-purple-500/50",
      bg: "bg-purple-500/10",
      text: "text-purple-500",
      shadow: "shadow-[0_0_15px_rgba(168,85,247,0.1)]",
    },
    green: {
      border: "group-hover:border-green-500/50",
      bg: "bg-green-500/10",
      text: "text-green-500",
      shadow: "shadow-[0_0_15px_rgba(34,197,94,0.1)]",
    },
  }[color];

  return (
    <div
      className={`w-12 h-12 lg:w-14 lg:h-14 shrink-0 rounded-2xl bg-[#0a0a0a] border border-[#2a2a2a] flex items-center justify-center mb-5 lg:mb-6 ${colorConfig.shadow} relative overflow-hidden transition-all duration-500 ${colorConfig.border} ${className}`}
    >
      <div
        className={`absolute inset-0 ${colorConfig.bg} opacity-20 group-hover:opacity-100 transition-opacity duration-500 animate-pulse`}
      />
      <Icon
        className={`w-6 h-6 lg:w-7 lg:h-7 ${colorConfig.text} relative z-10 transition-transform duration-500 group-hover:scale-110`}
      />
    </div>
  );
};

export const About = () => (
  <section
    id="about"
    className="py-24 bg-[#0a0a0a] border-y border-[#1a1a1a] relative overflow-hidden"
  >
    <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#ccff00]/5 rounded-full blur-[120px] pointer-events-none" />
    <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10 max-w-7xl">
      <div className="mx-auto text-center mb-16 lg:mb-24">
        <FadeIn>
          <Badge variant="neon" className="mb-6">
            WHY US OVER EVERYONE ELSE?
          </Badge>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            You don't need another agency. <br className="hidden md:block" />
            <span className="text-[#ccff00]">You need the last one.</span>
          </h2>
          <p className="text-xl text-zinc-300 leading-relaxed mx-auto">
            Every AI agency sells the dream. We ship the infrastructure. While
            others hand you a slide deck and a 12-week timeline, we deploy
            production systems into your stack within days — with flat pricing,
            full IP ownership, and a kill switch if the ROI doesn't materialize.
            That's not a pitch. That's how we operate.
          </p>
        </FadeIn>
      </div>

      {/* Bento Box Grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 mx-auto">
        {/* Main Feature - Capabilities (Large) */}
        <FadeIn
          delay={0.1}
          className="md:col-span-6 lg:col-span-8 md:row-span-2"
        >
          <SpotlightCard className="h-full group flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#1a1a1a] via-[#050505] to-[#ccff00]/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#ccff00]/10 via-transparent to-transparent opacity-50 z-0" />

            <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 text-left">
              <div>
                <div className="flex items-start justify-between">
                  <UniformIcon icon={Workflow} color="lime" />
                  <div className="inline-flex mt-1 items-center gap-2 px-3 py-1.5 rounded-full border border-[#ccff00]/20 bg-[#ccff00]/10 text-[10px] text-[#ccff00] font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(204,255,0,0.1)]">
                    <Cpu className="w-3 h-3" /> FULLY AUTONOMOUS
                  </div>
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-3 lg:mb-4 font-heading tracking-tight">
                  We Replace Entire Departments — Not Add to Your Headcount
                </h3>
                <p className="text-zinc-400 leading-relaxed text-sm lg:text-base max-w-2xl mb-6">
                  Other agencies give you a chatbot and call it AI. We deploy
                  autonomous agent swarms that eliminate $8K–$15K/month in labor
                  costs from day one — handling research, outreach, support, and
                  ops without a single new hire.
                </p>

                <div className="space-y-4 max-w-2xl mb-4">
                  {[
                    {
                      title: "70% Tier-1 Ticket Deflection",
                      desc: "Real support cost reduction — not just a demo chatbot.",
                    },
                    {
                      title: "5X Outbound Reply Rates",
                      desc: "AI-personalized sequences human reps can't match at scale.",
                    },
                    {
                      title: "24/7 Availability",
                      desc: "The AI agent provides 24/7 automated support to handle customer inquiries.",
                    },
                    {
                      title: "Multilingual Support",
                      desc: "The AI agent is capable of detecting and conversing in over 100 languages",
                    },
                    {
                      title: "Voice Capabilities",
                      desc: "Integration with ElevenLabs enables voice interactions in 29+ languages.",
                    },
                    {
                      title: "Intent Classification",
                      desc: "The AI systematically classifies user intents and escalates when needed.",
                    },
                    {
                      title: "Human in the Loop (HITL)",
                      desc: "You approve high-stakes actions. The AI handles everything else.",
                    },
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CircleCheckBig className="w-4.5 h-4.5 text-[#ccff00] shrink-0 mt-[2.35px]" />
                      <span className="text-zinc-300 text-sm leading-relaxed">
                        <strong className="text-white font-semibold">
                          {point.title}:
                        </strong>{" "}
                        {point.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 lg:gap-3 mt-4">
                {[
                  "Supports 100+ Languages",
                  "RAG Knowledge Base",
                  "Intent Classification & Escalation",
                  "Voice Capabilities",
                ].map((tag, i) => (
                  <Badge
                    key={i}
                    variant="secondary"
                    className="bg-[#1a1a1a]/80 backdrop-blur-sm text-xs text-zinc-300 border-[#2a2a2a] px-3 py-1 font-medium hover:bg-[#ccff00]/10 hover:border-[#ccff00]/30 hover:text-[#ccff00] transition-colors"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Uptime SLA */}
        <FadeIn
          delay={0.2}
          className="md:col-span-3 lg:col-span-4 md:row-span-1"
        >
          <SpotlightCard className="h-full group overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl z-0 group-hover:bg-blue-500/20 transition-colors duration-500" />

            <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 text-left">
              <div className="flex items-start justify-between">
                <UniformIcon icon={ShieldCheck} color="blue" />
                <div className="inline-flex mt-1 items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-[10px] text-blue-400 font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(59,130,246,0.1)]">
                  <Globe className="w-3 h-3" /> MULTI-REGION
                </div>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 tracking-tight font-heading">
                Uptime SLA
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Your revenue systems don't sleep. Neither does our
                infrastructure. Every deployment is edge-distributed and
                monitored 24/7.
              </p>
              <div className="text-4xl mt-4 lg:text-5xl font-bold text-white tracking-tighter leading-none">
                <AnimatedCounter value={99} suffix=".99%" />
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Speed (Square) */}
        <FadeIn
          delay={0.3}
          className="md:col-span-3 lg:col-span-4 md:row-span-1"
        >
          <SpotlightCard className="h-full group overflow-hidden">
            <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl z-0 group-hover:bg-orange-500/20 transition-colors duration-500" />

            <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 text-left">
              <div className="flex items-start justify-between">
                <UniformIcon icon={Zap} color="orange" />
                <div className="inline-flex mt-1 items-center gap-2 px-3 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/10 text-[10px] text-orange-400 font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(249,115,22,0.1)]">
                  <Cpu className="w-3 h-3" /> EDGE INFERENCE
                </div>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 tracking-tight font-heading">
                Speed That Converts
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Every 100ms of latency costs you 1% in conversions. We build on
                the edge so your AI responds before your competitor's page
                loads.
              </p>
              <div className="text-4xl lg:text-5xl font-bold text-white tracking-tighter mt-4 leading-none flex items-baseline gap-1">
                &lt;
                <AnimatedCounter value={50} />
                <span className="text-xl lg:text-2xl text-zinc-500 font-medium">
                  ms
                </span>
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Tech Stack (Wide) */}
        <FadeIn
          delay={0.4}
          className="md:col-span-6 lg:col-span-6 md:row-span-1"
        >
          <SpotlightCard className="h-full group overflow-hidden">
            <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 text-left">
              <div className="flex items-start justify-between">
                <UniformIcon icon={Code2} color="purple" />
                <div className="inline-flex mt-1 items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/10 text-[10px] text-purple-400 font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(168,85,247,0.1)]">
                  <Database className="w-3 h-3" /> PRODUCTION READY
                </div>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 tracking-tight font-heading">
                The Stack That Ships Revenue
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
                Not a "modern stack for the sake of it." Every layer is chosen
                because it directly compounds your speed-to-market.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-auto relative z-10">
                {[
                  {
                    name: "Next.js App Router",
                    label: "Frontend",
                    icon: <Globe className="w-4 h-4 text-zinc-400" />,
                  },
                  {
                    name: "PostgreSQL & pgvector",
                    label: "Database",
                    icon: <Database className="w-4 h-4 text-purple-400" />,
                  },
                ].map((tech, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-1 w-full p-3 rounded-lg bg-[#0a0a0a] border border-[#2a2a2a] group-hover:border-[#3a3a3a] transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span>{tech.icon}</span>
                      <span className="text-sm font-semibold text-zinc-200">
                        {tech.name}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-500 pl-6 uppercase tracking-wider font-semibold">
                      {tech.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Security (Wide) */}
        <FadeIn
          delay={0.5}
          className="md:col-span-6 lg:col-span-6 md:row-span-1"
        >
          <SpotlightCard className="h-full group overflow-hidden">
            <div className="absolute inset-0 bg-[#050505] opacity-50 z-0" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl z-0 group-hover:bg-green-500/10 transition-colors duration-500" />

            <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 text-left">
              <div className="flex items-start justify-between">
                <UniformIcon icon={ShieldCheck} color="green" />
                <div className="inline-flex mt-1 items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/20 bg-green-500/10 text-[10px] text-green-400 font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(34,197,94,0.1)]">
                  <Lock className="w-3 h-3" /> Enterprise Ready
                </div>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 tracking-tight font-heading">
                Your Data. Your Models. Your IP.
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6 max-w-md">
                Zero data leakage. Your training data never touches public
                models. SOC2 and GDPR-ready architecture with AES-256
                encryption.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-auto relative z-10">
                {[
                  {
                    name: "Edge Computing",
                    label: "Infrastructure",
                    icon: <Cpu className="w-4 h-4 text-[#ccff00]" />,
                  },
                  {
                    name: "Enterprise Auth",
                    label: "Security",
                    icon: <Lock className="w-4 h-4 text-blue-400" />,
                  },
                ].map((tech, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-1 w-full p-3 rounded-lg bg-[#0a0a0a] border border-[#2a2a2a] group-hover:border-[#3a3a3a] transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span>{tech.icon}</span>
                      <span className="text-sm font-semibold text-zinc-200">
                        {tech.name}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-500 pl-6 uppercase tracking-wider font-semibold">
                      {tech.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>
      </div>
    </div>
  </section>
);
