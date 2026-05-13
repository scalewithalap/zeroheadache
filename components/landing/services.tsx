"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Archive,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  FileText,
  MessageSquare,
  Phone,
  ShieldCheck,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { FadeIn, SpotlightCard } from "@/components/landing/animations";

type ServiceCategory = "Front Door" | "Growth Systems" | "Enterprise Logic";

const categories: ServiceCategory[] = [
  "Front Door",
  "Growth Systems",
  "Enterprise Logic",
];

const services = [
  {
    category: "Front Door",
    title: "Speed to Lead System",
    subtitle: "First response in under 60 seconds.",
    roi: "First response in under 60 seconds. Capture, qualify, route, respond, and log every inbound lead before a competitor calls first.",
    deliverables: [
      "Lead source integration and real-time trigger path",
      "AI qualification, routing, SMS/email response, and CRM logging",
      "Baseline reporting for response time and lead handling",
    ],
    setup: "$3,500",
    retainer: "$750/mo",
    ttv: "3-5 days",
    icon: Zap,
  },
  {
    category: "Front Door",
    title: "Database Reactivation Engine",
    subtitle: "New revenue from contacts you already own.",
    roi: "Turn dormant CRM contacts into active pipeline without new acquisition spend.",
    deliverables: [
      "CRM audit, segmentation, and campaign cohort selection",
      "AI-personalized email or SMS reactivation sequences",
      "Reply classification, pipeline re-entry, and reporting dashboard",
    ],
    setup: "$4,500",
    retainer: "$1,000/mo",
    ttv: "5-7 days",
    icon: Archive,
  },
  {
    category: "Front Door",
    title: "Follow-Up & Nurture Sequences",
    subtitle: "Automate the touches most teams skip.",
    roi: "Automate the 5-10 touchpoints most teams never send consistently.",
    deliverables: [
      "Sequence architecture for one lead segment",
      "Behavioral branching for opens, clicks, replies, and bookings",
      "CRM stage mapping, opt-out handling, and performance baseline",
    ],
    setup: "$3,500",
    retainer: "$750/mo",
    ttv: "5-7 days",
    icon: MessageSquare,
  },
  {
    category: "Front Door",
    title: "Global Support AI Desk",
    subtitle: "Instant answers with human handoff.",
    roi: "Answer repeat support questions in 100+ languages with human handoff when needed.",
    deliverables: [
      "Knowledge source audit and top-intent mapping",
      "Helpdesk or live-chat integration with fallback handling",
      "Escalation routing, multilingual behavior, and deflection analytics",
    ],
    setup: "$4,500",
    retainer: "$750/mo",
    ttv: "5-7 days",
    icon: ShieldCheck,
  },
  {
    category: "Front Door",
    title: "AI Front Desk & Booking Agent",
    subtitle: "24/7 inbound coverage without missed calls.",
    roi: "Answer calls, qualify callers, book appointments, and log structured summaries 24/7.",
    deliverables: [
      "AI voice receptionist with up to 3 major call flows",
      "Calendar booking, routing, and after-hours handling",
      "CRM summaries, call QA, and escalation rules",
    ],
    setup: "$6,000",
    retainer: "$1,000/mo",
    ttv: "7-10 days",
    icon: Phone,
  },
  {
    category: "Growth Systems",
    title: "Document Processing Automation",
    subtitle: "Documents in. Structured data out.",
    roi: "Documents in. Structured data out. Manual entry removed from one defined workflow.",
    deliverables: [
      "Document intake from email, upload, or drive sync",
      "AI extraction for up to 10 fields with validation rules",
      "Exception queue, output integration, and audit trail",
    ],
    setup: "$5,500",
    retainer: "$1,000/mo",
    ttv: "1-2 weeks",
    icon: FileText,
  },
  {
    category: "Growth Systems",
    title: "Signal-Based AI SDR Engine",
    subtitle: "Outbound triggered by real buying signals.",
    roi: "Outbound triggered by real buying signals, not generic cold-email volume.",
    deliverables: [
      "ICP, offer, and trigger-event framework",
      "Signal research and AI-personalized outreach logic",
      "Reply classification, CRM routing, and optimization loop",
    ],
    setup: "$6,500",
    retainer: "$1,500/mo",
    ttv: "10-14 days",
    icon: Users,
  },
  {
    category: "Growth Systems",
    title: "Internal AI Ops Copilot",
    subtitle: "Your private internal execution layer.",
    roi: "A private internal execution layer connected to the tools and knowledge your team already uses.",
    deliverables: [
      "Private workspace with up to 4 agent roles",
      "Knowledge connections across up to 5 internal tools",
      "Permissions, SOPs, admin handoff, and onboarding session",
    ],
    setup: "$7,500",
    retainer: "$1,200/mo",
    ttv: "1-2 weeks",
    icon: Cpu,
  },
  {
    category: "Enterprise Logic",
    title: "Agentic Ops System",
    subtitle: "One workflow. One bottleneck. Fixed.",
    roi: "One named workflow bottleneck mapped, automated, monitored, and handed off.",
    deliverables: [
      "Workflow diagnosis, state machine, and failure-mode map",
      "Multi-agent orchestration with human approval checkpoints",
      "Control dashboard, observability, runbook, and launch support",
    ],
    setup: "$15,000",
    retainer: "$2,000/mo",
    ttv: "3-6 weeks",
    icon: Workflow,
  },
  {
    category: "Enterprise Logic",
    title: "Revenue Retention OS",
    subtitle: "Spot churn risk before it becomes visible.",
    roi: "Spot churn risk 30/60/90 days early and trigger the right CS intervention before revenue is lost.",
    deliverables: [
      "Billing, usage, and support data ingestion",
      "Transparent risk scoring and account health dashboard",
      "Intervention triggers, retention playbooks, and monthly review",
    ],
    setup: "$15,000",
    retainer: "$2,500/mo",
    ttv: "4-6 weeks",
    icon: TrendingUp,
  },
] satisfies Array<{
  category: ServiceCategory;
  title: string;
  subtitle: string;
  roi: string;
  deliverables: string[];
  setup: string;
  retainer: string;
  ttv: string;
  icon: React.ComponentType<{ className?: string }>;
}>;

export const Services = () => {
  const [activeTab, setActiveTab] = React.useState<ServiceCategory>("Front Door");
  const activeServices = services.filter((service) => service.category === activeTab);

  return (
    <section id="services" className="py-24 bg-[#050505] overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="max-w-6xl mx-auto text-center mb-16 lg:mb-24">
          <FadeIn>
            <Badge variant="neon" className="mb-6">
              FIXED-SCOPE SYSTEMS
            </Badge>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
              Pick the revenue leak.{" "}
              <span className="text-[#ccff00]">Scope the system.</span>
            </h2>
            <p className="text-xl text-zinc-300 leading-relaxed mx-auto max-w-5xl">
              Every offer has a defined outcome, fixed implementation boundary,
              realistic time to value, and optional monthly optimization layer.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} className="mb-12 relative z-20">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-6 py-3 rounded-full text-sm font-heading font-semibold transition-all duration-300 border ${
                  activeTab === category
                    ? "bg-[#ccff00] text-black border-[#ccff00] shadow-[0_0_20px_rgba(204,255,0,0.3)]"
                    : "bg-[#111] text-zinc-400 border-[#2a2a2a] hover:border-[#444] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6 mx-auto">
          <AnimatePresence mode="popLayout">
            {activeServices.map((service, idx) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 10 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.07,
                    ease: "easeOut",
                  }}
                  className="flex"
                >
                  <SpotlightCard className="h-full w-full">
                    <Card className="group relative h-full flex flex-col bg-[#0a0a0a] border border-[#1a1a1a] hover:border-[#ccff00]/50 transition-all duration-500 overflow-hidden rounded-xl p-2 md:p-3">
                      <div className="absolute inset-0 z-0 bg-gradient-to-br from-transparent to-[#ccff00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                      <div className="relative z-10 flex flex-col h-full bg-[#111] rounded-xl p-6 md:p-8 border border-[#1a1a1a]">
                        <CardHeader className="p-0 mb-6">
                          <div className="flex items-center justify-between mb-4 gap-4">
                            <Badge
                              variant="secondary"
                              className="bg-[#1a1a1a] text-zinc-300 border-[#2a2a2a]"
                            >
                              {service.category}
                            </Badge>
                            <div className="w-12 h-12 rounded-xl bg-[#ccff00]/10 flex items-center justify-center text-[#ccff00] transition-transform duration-500 group-hover:rotate-12">
                              <Icon className="w-6 h-6" />
                            </div>
                          </div>
                          <CardTitle className="text-2xl font-heading font-bold text-white mb-2 leading-tight">
                            {service.title}
                          </CardTitle>
                          <CardDescription className="text-[#ccff00] font-medium text-base">
                            {service.subtitle}
                          </CardDescription>
                        </CardHeader>

                        <CardContent className="p-0 flex-grow">
                          <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                            {service.roi}
                          </p>

                          <div className="bg-[#050505] rounded-xl p-5 border border-[#1a1a1a] space-y-4 mb-8">
                            <div className="text-xs font-heading font-bold text-zinc-500 uppercase tracking-wider mb-3">
                              What gets built
                            </div>
                            {service.deliverables.map((item) => (
                              <div
                                key={item}
                                className="flex items-start gap-3 text-sm text-zinc-300"
                              >
                                <div className="w-5 h-5 rounded-full bg-[#1a1a1a] flex items-center justify-center shrink-0 mt-0.5 border border-[#2a2a2a]">
                                  <CheckCircle2 className="w-3 h-3 text-[#ccff00]" />
                                </div>
                                <span className="leading-snug">{item}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>

                        <CardFooter className="p-0 flex flex-col gap-6 mt-auto">
                          <div className="grid grid-cols-2 gap-4 w-full pb-6 border-b border-[#2a2a2a]">
                            <div>
                              <div className="text-sm text-zinc-500 font-medium mb-1">
                                Setup
                              </div>
                              <div className="text-2xl font-heading text-white font-bold tracking-tight">
                                {service.setup}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-zinc-500 font-medium mb-1">
                                Retainer
                              </div>
                              <div className="text-lg font-heading text-white tracking-tight">
                                {service.retainer}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-sm text-zinc-400 font-heading font-medium pb-2">
                            <Clock className="w-4 h-4 text-zinc-500" /> Time to
                            Value:{" "}
                            <span className="text-white">{service.ttv}</span>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <Button
                              className="w-full bg-[#ccff00] text-black hover:bg-[#b3e600] font-semibold text-sm h-11"
                              asChild
                            >
                              <Link href="https://cal.com/scalewithalap/discovery">
                                Scope This System{" "}
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </Link>
                            </Button>
                            <Button
                              variant="outline"
                              className="w-full border-[#2a2a2a] hover:bg-[#1a1a1a] text-zinc-300 text-sm h-11"
                              asChild
                            >
                              <Link href="#contact">Talk to Alap</Link>
                            </Button>
                          </div>
                        </CardFooter>
                      </div>
                    </Card>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
