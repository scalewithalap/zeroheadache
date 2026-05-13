"use client";

import { Badge } from "@/components/ui/badge";
import {
  CircleCheckBig,
  Code2,
  Database,
  Lock,
  Route,
  ShieldCheck,
  Workflow,
  Zap,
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
      className={`w-12 h-12 lg:w-14 lg:h-14 shrink-0 rounded-xl bg-[#0a0a0a] border border-[#2a2a2a] flex items-center justify-center mb-5 lg:mb-6 ${colorConfig.shadow} relative overflow-hidden transition-all duration-500 ${colorConfig.border} ${className}`}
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
            POSITIONING
          </Badge>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Not a dev shop. Not a chatbot vendor.{" "}
            <span className="text-[#ccff00]">Not a consultant.</span>
          </h2>
          <p className="text-xl text-zinc-300 leading-relaxed mx-auto max-w-5xl">
            Scale with Alap is a productized AI implementation firm. Every
            offer has a fixed business outcome, fixed implementation boundary,
            realistic deployment timeline, and optional monthly optimization
            layer.
          </p>
        </FadeIn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 mx-auto">
        <FadeIn
          delay={0.1}
          className="md:col-span-6 lg:col-span-8 md:row-span-2"
        >
          <SpotlightCard className="h-full group flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#1a1a1a] via-[#050505] to-[#ccff00]/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 text-left">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <UniformIcon icon={Workflow} color="lime" />
                  <div className="inline-flex mt-1 items-center gap-2 px-3 py-1.5 rounded-full border border-[#ccff00]/20 bg-[#ccff00]/10 text-[10px] text-[#ccff00] font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(204,255,0,0.1)]">
                    <Route className="w-3 h-3" /> API-NATIVE
                  </div>
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-3 lg:mb-4 font-heading tracking-tight">
                  The system logic is built for production control.
                </h3>
                <p className="text-zinc-400 leading-relaxed text-sm lg:text-base max-w-3xl mb-6">
                  Clients use familiar tools like HubSpot, Twilio, Zendesk,
                  Stripe, Notion, Slack, Google Workspace, Vapi, and OpenRouter,
                  but the operating logic is built API-native with
                  production-grade control over state, logging, retries, and
                  handoff.
                </p>

                <div className="space-y-4 max-w-3xl mb-4">
                  {[
                    {
                      title: "Fixed scope",
                      desc: "What is included and excluded is written down before delivery starts.",
                    },
                    {
                      title: "Measured outcome",
                      desc: "Each engagement launches with a KPI baseline and review path.",
                    },
                    {
                      title: "Human review where it matters",
                      desc: "Outbound, documents, escalations, and consequential actions keep approval gates when needed.",
                    },
                    {
                      title: "Clean handoff",
                      desc: "Runbooks, provider lists, owners, monitoring paths, and escalation routes ship with the system.",
                    },
                  ].map((point) => (
                    <div key={point.title} className="flex items-start gap-2.5">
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
            </div>
          </SpotlightCard>
        </FadeIn>

        <FadeIn
          delay={0.2}
          className="md:col-span-3 lg:col-span-4 md:row-span-1"
        >
          <SpotlightCard className="h-full group overflow-hidden">
            <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 text-left">
              <UniformIcon icon={Zap} color="orange" />
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 tracking-tight font-heading">
                Fast Time to Value
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Tier 1 systems are scoped for the fastest visible lift: response,
                reactivation, follow-up, support, or booking.
              </p>
              <div className="text-4xl mt-4 lg:text-5xl font-bold text-white tracking-tighter leading-none">
                <AnimatedCounter value={3} />-<AnimatedCounter value={10} />
                <span className="text-xl lg:text-2xl text-zinc-500 font-medium ml-1">
                  days
                </span>
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        <FadeIn
          delay={0.3}
          className="md:col-span-3 lg:col-span-4 md:row-span-1"
        >
          <SpotlightCard className="h-full group overflow-hidden">
            <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 text-left">
              <UniformIcon icon={ShieldCheck} color="blue" />
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 tracking-tight font-heading">
                Scope Discipline
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Every proposal states the service, deliverables, exclusions,
                timeline, usage costs, and the success KPI before signing.
              </p>
              <div className="text-4xl mt-4 lg:text-5xl font-bold text-white tracking-tighter leading-none">
                <AnimatedCounter value={10} />
                <span className="text-xl lg:text-2xl text-zinc-500 font-medium ml-1">
                  offers
                </span>
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        <FadeIn
          delay={0.4}
          className="md:col-span-6 lg:col-span-6 md:row-span-1"
        >
          <SpotlightCard className="h-full group overflow-hidden">
            <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 text-left">
              <UniformIcon icon={Code2} color="purple" />
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 tracking-tight font-heading">
                Built Around Existing Tools
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6 max-w-md">
                The implementation connects to the client stack where it already
                lives: CRM, messaging, helpdesk, calendar, billing, analytics,
                knowledge base, and documents.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-auto relative z-10">
                {[
                  {
                    name: "CRM + Messaging",
                    label: "HubSpot, GHL, Twilio, SendGrid",
                  },
                  {
                    name: "Knowledge + Support",
                    label: "Notion, Drive, Zendesk, Intercom",
                  },
                ].map((tech) => (
                  <div
                    key={tech.name}
                    className="flex flex-col gap-1 w-full p-3 rounded-lg bg-[#0a0a0a] border border-[#2a2a2a] group-hover:border-[#3a3a3a] transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-purple-400" />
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

        <FadeIn
          delay={0.5}
          className="md:col-span-6 lg:col-span-6 md:row-span-1"
        >
          <SpotlightCard className="h-full group overflow-hidden">
            <div className="relative z-10 flex flex-col h-full p-6 lg:p-8 text-left">
              <UniformIcon icon={Lock} color="green" />
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 tracking-tight font-heading">
                Ownership and Handoff
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6 max-w-md">
                Clients leave with the operating context needed to understand
                what was built, how it runs, where it logs, and who owns each
                connected account.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-auto relative z-10">
                {[
                  {
                    name: "Runbook",
                    label: "Top tasks, fallback paths, escalation",
                  },
                  {
                    name: "Reporting",
                    label: "Baseline KPI plus retainer review path",
                  },
                ].map((tech) => (
                  <div
                    key={tech.name}
                    className="flex flex-col gap-1 w-full p-3 rounded-lg bg-[#0a0a0a] border border-[#2a2a2a] group-hover:border-[#3a3a3a] transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-green-400" />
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
