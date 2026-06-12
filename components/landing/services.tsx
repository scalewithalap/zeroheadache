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
  FileText,
  Phone,
  Workflow,
  Zap,
} from "lucide-react";
import { FadeIn, SpotlightCard } from "@/components/landing/animations";

type ServiceCategory = "Front-Office" | "Back-Office" | "Full-Stack";

const categories: ServiceCategory[] = [
  "Front-Office",
  "Back-Office",
  "Full-Stack",
];

const services = [
  {
    category: "Front-Office",
    title: "Revenue Capture System",
    subtitle: "Stop lead leakage instantly.",
    roi: "Every lead responded to in under 60 seconds. Qualify, route, and follow up with every inbound opportunity automatically.",
    deliverables: [
      "Instant SMS/Email response and qualification logic",
      "Multi-day follow-up sequences (Day 0-7)",
      "Dormant lead reactivation campaigns for old CRM data",
    ],
    setup: "$5,000",
    retainer: "$1,000/mo",
    ttv: "3-5 days",
    icon: Zap,
  },
  {
    category: "Front-Office",
    title: "24/7 Reception & Booking System",
    subtitle: "Every call answered and booked.",
    roi: "An AI front desk that answers calls, handles FAQs, books appointments, and recovers missed calls 24/7.",
    deliverables: [
      "AI Voice Receptionist with FAQ and objection handling",
      "Calendar integration and automated booking workflows",
      "Missed-call text-back and appointment reminders",
    ],
    setup: "$7,500",
    retainer: "$1,500/mo",
    ttv: "7-10 days",
    icon: Phone,
  },
  {
    category: "Front-Office",
    title: "Retention & Growth System",
    subtitle: "Past customers on autopilot.",
    roi: "Turns your existing database into repeat revenue with automated reviews, referrals, and rebooking reminders.",
    deliverables: [
      "Automated review and referral request workflows",
      "Rebooking reminders and lapsed customer reactivation",
      "Sentiment-based routing and staff escalation rules",
    ],
    setup: "$5,000",
    retainer: "$1,000/mo",
    ttv: "5-7 days",
    icon: Archive,
  },
  {
    category: "Back-Office",
    title: "Admin & Document Automation",
    subtitle: "Documents in. Clean data out.",
    roi: "Eliminate manual data entry by extracting data from forms, invoices, and paperwork into your systems.",
    deliverables: [
      "Document extraction pipeline with validation rules",
      "Exception handling workflow and human review queue",
      "CRM/ERP integration and automated filing",
    ],
    setup: "$10,000",
    retainer: "$2,000/mo",
    ttv: "10-14 days",
    icon: FileText,
  },
  {
    category: "Full-Stack",
    title: "Complete AI Business System",
    subtitle: "The full front-to-back AI rollout.",
    roi: "The premium full-stack implementation covering both revenue capture and operational automation.",
    deliverables: [
      "Full installation of all 4 Core AI Systems",
      "Unified reporting dashboard and cross-system logic",
      "Priority support and monthly executive ROI reviews",
    ],
    setup: "$25,000",
    retainer: "$5,000/mo",
    ttv: "4-6 weeks",
    icon: Workflow,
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
  const [activeTab, setActiveTab] =
    React.useState<ServiceCategory>("Front-Office");
  const activeServices = services.filter(
    (service) => service.category === activeTab,
  );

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
