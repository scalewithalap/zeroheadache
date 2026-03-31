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
  MessageSquare,
  Phone,
  Users,
  ShieldCheck,
  Workflow,
  Cpu,
  Paintbrush,
  MonitorSmartphone,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";
import { FadeIn, SpotlightCard } from "@/components/landing/animations";

export const Services = () => {
  const [activeTab, setActiveTab] = React.useState("Customer Support");

  const categories = [
    "Customer Support",
    "Sales & Revenue",
    "Operations",
    "Design & Build",
  ];

  const services = [
    {
      category: "Customer Support",
      title: "Multilingual AI Support Agent",
      subtitle: "100+ Languages, Zero Wait Time",
      roi: "Every human-handled support ticket costs 7× more than an AI resolution. This agent deflects 70%+ of tier-1 volume across 100+ languages — instantly, accurately, and without adding headcount.",
      deliverables: [
        "Custom-trained LLM agent on your docs, FAQs, and SOPs",
        "Live in your existing helpdesk from day one (Zendesk, Intercom, etc.)",
        "Smart escalation routing with full translated conversation context",
      ],
      setup: "$3,500",
      retainer: "$600/mo",
      ttv: "5–7 business days",
      icon: <MessageSquare className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_01]",
      colSpan: "lg:col-span-3",
    },
    {
      category: "Customer Support",
      title: "24/7 AI Receptionist",
      subtitle: "Every Call Answered, Every Lead Captured",
      roi: "Unanswered calls are your most expensive leak. This system picks up every inbound call, 24/7, in your brand's voice, qualifying leads and booking appointments.",
      deliverables: [
        "Custom AI voice receptionist trained on your brand voice and scripts",
        "Automatic CRM logging after every call with summaries and sentiment",
        "Intelligent call routing and appointment booking",
      ],
      setup: "$5,500",
      retainer: "$1,000/mo",
      ttv: "7–10 business days",
      icon: <Phone className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_02]",
      colSpan: "lg:col-span-2",
    },
    {
      category: "Sales & Revenue",
      title: "AI-Powered Outbound SDR",
      subtitle: "5× Reply Rates, Zero Manual Research",
      roi: "Most reps abandon outreach after a single follow-up. This system automates the research, writes hyper-personalized sequences, and keeps following up until the prospect responds.",
      deliverables: [
        "AI research agent per lead (company news, LinkedIn signals, funding)",
        "Hyper-personalized multi-touch sequences drafted against research",
        "Automated reply classification and CRM routing",
      ],
      setup: "$5,500",
      retainer: "$1,000/mo",
      ttv: "1–2 weeks",
      icon: <Users className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_04]",
      colSpan: "lg:col-span-2",
    },
    {
      category: "Sales & Revenue",
      title: "AI Churn Prediction & Defense",
      subtitle: "Stop Revenue Leaks Before They Happen",
      roi: "By the time a cancellation arrives, the customer has been mentally gone for 4–6 weeks. This system spots the signal and intervenes before the invoice stops.",
      deliverables: [
        "Churn prediction model trained on your own usage and billing data",
        "Live risk dashboard with 30/60/90-day churn probability",
        "Automated intervention triggers and retention playbook execution",
      ],
      setup: "$12,000",
      retainer: "$2,000/mo",
      ttv: "3–4 weeks",
      icon: <ShieldCheck className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_05]",
      colSpan: "lg:col-span-3",
    },
    {
      category: "Operations",
      title: "Agentic AI Workflow Automation",
      subtitle: "Replace Tribal Knowledge with Systems",
      roi: "When the one person who understands a critical workflow leaves, rebuilding costs $60K–$90K. This replaces institutional memory with production infrastructure.",
      deliverables: [
        "2-hour architecture session mapping edge cases and failure modes",
        "Multi-agent system with human override dashboard (Langfuse)",
        "Complete documentation, runbook, and 30 days async support",
      ],
      setup: "$12,000",
      retainer: "$1,500/mo",
      ttv: "3–5 weeks",
      icon: <Workflow className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_03]",
      colSpan: "lg:col-span-3",
    },
    {
      category: "Operations",
      title: "Personalized OpenClaw",
      subtitle: "Your AI Operations Co-Pilot",
      roi: "You know exactly which tasks should be automated. OpenClaw closes the implementation gap in days, not quarters, connecting your existing stack.",
      deliverables: [
        "OpenClaw configured to your exact workflows (alerts, summaries, approvals)",
        "Connected to your existing stack (Notion, Slack, CRM, Workspace)",
        "Admin handoff session and operating SOP for independent extension",
      ],
      setup: "$3,500",
      retainer: "$500/mo",
      ttv: "1–3 weeks",
      icon: <Cpu className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_06]",
      colSpan: "lg:col-span-2",
    },
    {
      category: "Design & Build",
      title: "Conversion-First UI/UX Design",
      subtitle: "12 Pages, Every Breakpoint, Full System",
      roi: "A website converting at 1% instead of 3% on 10k visitors costs 200 missed leads/mo — a revenue leak with a documented fix.",
      deliverables: [
        "12 screens designed across 3 breakpoints (mobile, tablet, desktop)",
        "Full design system (tokens, typography, component library)",
        "Conversion architecture rationale per layout decision",
      ],
      setup: "$2,500",
      retainer: "$500/mo",
      ttv: "7–10 business days",
      icon: <Paintbrush className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_07]",
      colSpan: "lg:col-span-2",
    },
    {
      category: "Design & Build",
      title: "Production-Grade Web & Apps",
      subtitle: "AI-Ready, CWV 90+, Yours Outright",
      roi: "Every second of load time above 3s costs 40% of audience. Average agency sites score 42 and break on mobile. Ours guarantee 90+.",
      deliverables: [
        "Built on Next.js 15 App Router + TypeScript, CI/CD pipeline",
        "AI-ready architecture baked in for future agents/automation",
        "Live deployment, SEO baseline, tracking, and source code handoff",
      ],
      setup: "From $3,500",
      retainer: "$500/mo",
      ttv: "2–4 weeks",
      icon: <MonitorSmartphone className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_08]",
      colSpan: "lg:col-span-3",
    },
  ];

  const activeServices = services.filter((s) => s.category === activeTab);

  return (
    <section id="services" className="py-24 bg-[#050505] overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="max-w-6xl mx-auto text-center mb-16 lg:mb-24">
          <FadeIn>
            <Badge variant="neon" className="mb-6">
              PRODUCTION SYSTEMS. NOT PROPOSALS.
            </Badge>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
              Pick the system. Pay. <br className="hidden md:block" />
              <span className="text-[#ccff00]">It's live within days.</span>
            </h2>
            <p className="text-xl text-zinc-300 leading-relaxed mx-auto">
              No SOW negotiations. No discovery calls. No "let's circle back."
              Every system below is proven in production, priced upfront, and
              deployed directly into your stack. You buy — we build.
            </p>
          </FadeIn>
        </div>

        {/* Custom Tabs Navigation */}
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

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 gap-6 mx-auto">
          <AnimatePresence mode="popLayout">
            {activeServices.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.1,
                  ease: "easeOut",
                }}
                className="flex"
              >
                <SpotlightCard className="h-full w-full">
                  <Card className="group relative h-full flex flex-col bg-[#0a0a0a] border border-[#1a1a1a] hover:border-[#ccff00]/50 transition-all duration-500 overflow-hidden rounded-3xl p-2 md:p-3">
                    <div className="absolute inset-0 z-0 bg-gradient-to-br from-transparent to-[#ccff00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="relative z-10 flex flex-col h-full bg-[#111] rounded-2xl p-6 md:p-8 border border-[#1a1a1a]">
                      <CardHeader className="p-0 mb-6">
                        <div className="flex items-center justify-between mb-4">
                          <Badge
                            variant="secondary"
                            className="bg-[#1a1a1a] text-zinc-300 border-[#2a2a2a]"
                          >
                            {service.category}
                          </Badge>
                          <div className="w-12 h-12 rounded-xl bg-[#ccff00]/10 flex items-center justify-center text-[#ccff00] transition-transform duration-500 group-hover:rotate-12">
                            {service.icon}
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
                            Deliverables
                          </div>
                          {service.deliverables.map((item, i) => (
                            <div
                              key={i}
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
                        <div className="flex items-end justify-between w-full pb-6 border-b border-[#2a2a2a]">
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
                            <Link href="#contact">
                              Get This Service{" "}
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
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
