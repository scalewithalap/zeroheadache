"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Plus,
  Minus,
  CheckCircle2,
  Zap,
  BookOpen,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { IndustryItem, industries } from "@/lib/industries";
import { homeFaqs } from "@/lib/faqs";
import { TechStack } from "@/components/ui/TechStack";

// ─────────────────────────────────────────────────────────────────────────────
// Gradient color helpers — extract the primary accent from Tailwind gradient
// ─────────────────────────────────────────────────────────────────────────────
interface ColorAccent {
  ring: string;
  bg: string;
  text: string;
  bgSubtle: string;
  border: string;
  hoverBg: string;
  sidebarActive: string;
}

const gradientColorMap: Record<string, ColorAccent> = {
  teal: {
    ring: "ring-teal-400/30",
    bg: "bg-teal-500",
    text: "text-teal-600",
    bgSubtle: "bg-teal-50/70",
    border: "border-teal-200/60",
    hoverBg: "hover:bg-teal-50/40",
    sidebarActive: "bg-teal-50/50 border-teal-200/80 text-teal-700",
  },
  indigo: {
    ring: "ring-indigo-400/30",
    bg: "bg-indigo-500",
    text: "text-indigo-600",
    bgSubtle: "bg-indigo-50/70",
    border: "border-indigo-200/60",
    hoverBg: "hover:bg-indigo-50/40",
    sidebarActive: "bg-indigo-50/50 border-indigo-200/80 text-indigo-700",
  },
  purple: {
    ring: "ring-purple-400/30",
    bg: "bg-purple-500",
    text: "text-purple-600",
    bgSubtle: "bg-purple-50/70",
    border: "border-purple-200/60",
    hoverBg: "hover:bg-purple-50/40",
    sidebarActive: "bg-purple-50/50 border-purple-200/80 text-purple-700",
  },
  sky: {
    ring: "ring-sky-400/30",
    bg: "bg-sky-500",
    text: "text-sky-600",
    bgSubtle: "bg-sky-50/70",
    border: "border-sky-200/60",
    hoverBg: "hover:bg-sky-50/40",
    sidebarActive: "bg-sky-50/50 border-sky-200/80 text-sky-700",
  },
  rose: {
    ring: "ring-rose-400/30",
    bg: "bg-rose-500",
    text: "text-rose-600",
    bgSubtle: "bg-rose-50/70",
    border: "border-rose-200/60",
    hoverBg: "hover:bg-rose-50/40",
    sidebarActive: "bg-rose-50/50 border-rose-200/80 text-rose-700",
  },
  blue: {
    ring: "ring-blue-400/30",
    bg: "bg-blue-500",
    text: "text-blue-600",
    bgSubtle: "bg-blue-50/70",
    border: "border-blue-200/60",
    hoverBg: "hover:bg-blue-50/40",
    sidebarActive: "bg-blue-50/50 border-blue-200/80 text-blue-700",
  },
  cyan: {
    ring: "ring-cyan-400/30",
    bg: "bg-cyan-500",
    text: "text-cyan-600",
    bgSubtle: "bg-cyan-50/70",
    border: "border-cyan-200/60",
    hoverBg: "hover:bg-cyan-50/40",
    sidebarActive: "bg-cyan-50/50 border-cyan-200/80 text-cyan-700",
  },
  fuchsia: {
    ring: "ring-fuchsia-400/30",
    bg: "bg-fuchsia-500",
    text: "text-fuchsia-600",
    bgSubtle: "bg-fuchsia-50/70",
    border: "border-fuchsia-200/60",
    hoverBg: "hover:bg-fuchsia-50/40",
    sidebarActive: "bg-fuchsia-50/50 border-fuchsia-200/80 text-fuchsia-700",
  },
  pink: {
    ring: "ring-pink-400/30",
    bg: "bg-pink-500",
    text: "text-pink-600",
    bgSubtle: "bg-pink-50/70",
    border: "border-pink-200/60",
    hoverBg: "hover:bg-pink-50/40",
    sidebarActive: "bg-pink-50/50 border-pink-200/80 text-pink-700",
  },
  emerald: {
    ring: "ring-emerald-400/30",
    bg: "bg-emerald-500",
    text: "text-emerald-600",
    bgSubtle: "bg-emerald-50/70",
    border: "border-emerald-200/60",
    hoverBg: "hover:bg-emerald-50/40",
    sidebarActive: "bg-emerald-50/50 border-emerald-200/80 text-emerald-700",
  },
};

// Industry configuration mappings
const industryAccents: Record<
  string,
  { gradient: string; accentKey: string; icon: React.ReactNode }
> = {
  "weight-loss-wellness-clinics": {
    gradient: "from-emerald-900/95 via-emerald-900/60 to-emerald-500/20",
    accentKey: "emerald",
    icon: <Sparkles className="w-5 h-5" />,
  },
  "medspas-aesthetics-centers": {
    gradient: "from-rose-900/95 via-rose-900/60 to-rose-500/20",
    accentKey: "rose",
    icon: <Sparkles className="w-5 h-5" />,
  },
  "elderly-care-in-home-services": {
    gradient: "from-sky-900/95 via-sky-900/60 to-sky-500/20",
    accentKey: "sky",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  "hvac-repairing-services": {
    gradient: "from-teal-900/95 via-teal-900/60 to-teal-500/20",
    accentKey: "teal",
    icon: <Zap className="w-5 h-5" />,
  },
  "electricians-electrical-services": {
    gradient: "from-indigo-900/95 via-indigo-900/60 to-indigo-500/20",
    accentKey: "indigo",
    icon: <Zap className="w-5 h-5" />,
  },
  "pest-termite-control-services": {
    gradient: "from-purple-900/95 via-purple-900/60 to-purple-500/20",
    accentKey: "purple",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  "solar-panel-installation-services": {
    gradient: "from-emerald-900/95 via-emerald-900/60 to-emerald-500/20",
    accentKey: "emerald",
    icon: <Zap className="w-5 h-5" />,
  },
  "roofing-exteriors-services": {
    gradient: "from-sky-900/95 via-sky-900/60 to-sky-500/20",
    accentKey: "sky",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  "plumbing-cleaning-services": {
    gradient: "from-blue-900/95 via-blue-900/60 to-blue-500/20",
    accentKey: "blue",
    icon: <Zap className="w-5 h-5" />,
  },
  "law-firms-legal-practices": {
    gradient: "from-indigo-900/95 via-indigo-900/60 to-indigo-500/20",
    accentKey: "indigo",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
};

const industryUseCases: Record<string, { title: string; story: string }> = {
  "weight-loss-wellness-clinics": {
    title: "6:30 PM — Instagram lead form submitted for Semaglutide",
    story:
      "A prospective patient sees a GLP-1 program ad while scrolling social media. They submit an inquiry expecting a response tomorrow. Our AI contacts them via SMS within 30 seconds, qualifies their treatment history, confirms they live in your medical license area, and schedules their intake consultation for tomorrow morning. Your team starts the day with confirmed appointments on the calendar.",
  },
  "medspas-aesthetics-centers": {
    title: "10:15 PM — DM inquiry about Botox pricing",
    story:
      "A visitor sends a late-night DM asking for Botox pricing. Instead of waiting for your staff to open in the morning, our AI instantly replies, conversationally qualifies the customer as a new patient, answers their initial treatment queries, and secures a booking directly in your scheduling system.",
  },
  "elderly-care-in-home-services": {
    title: "2:30 AM — Urgent call after hospital discharge",
    story:
      "A family realizes they need immediate home care after an unexpected discharge. They call your agency. Our AI answers on the first ring with genuine warmth, confirms the care level needed, and schedules tomorrow morning's home care assessment. The family rests easy knowing care is arranged.",
  },
  "hvac-repairing-services": {
    title: "8:00 PM — Heating failure emergency call",
    story:
      "A homeowner's heat goes out on a freezing Sunday evening. They dial your number. The AI answers immediately, identifies the urgent breakdown, qualifies the property owner, and slots the diagnostic call to your on-call technician's dispatch queue — securing a high-value emergency dispatch.",
  },
  "electricians-electrical-services": {
    title: "11:00 PM — Tripped panel in commercial building",
    story:
      "A commercial facility manager calls with a tripped main breaker panel. Our AI qualifies the call as a commercial property emergency, records key system specifications, and schedules the dispatch. The job is locked in before your competitors have even checked their voicemail.",
  },
  "pest-termite-control-services": {
    title: "1:00 PM — Landlord spots active termite activity",
    story:
      "A landlord submits a web inquiry. The AI text follow-up triggers in seconds, qualifying the scope of the termite issue and scheduling a site inspection. Before scheduling, it mentions your seasonal home defense plans, paving the way for recurring protection contract revenue.",
  },
  "solar-panel-installation-services": {
    title: "3:30 PM — Homeowner solar eligibility check",
    story:
      "A lead fills out a Facebook form. The AI instantly messages them to qualify home ownership, average electric bill size, and shade conditions. Only pre-qualified homeowners are booked onto your sales reps' schedules, ensuring zero wasted drive times.",
  },
  "roofing-exteriors-services": {
    title: "5:00 PM — Storm damage roof leak inquiry",
    story:
      "After a massive storm, a homeowner emails about a leak. Our AI replies in seconds, confirms active water damage, checks if they've filed an insurance claim, and schedules an inspector to visit the house. Your crew is on the roof before competitors respond.",
  },
  "plumbing-cleaning-services": {
    title: "6:00 AM — Frantic call about burst pipe flooding",
    story:
      "A burst pipe is flooding a basement. The homeowner calls. Our AI picks up, guides them step-by-step to shut off the main water valve to prevent damage, and simultaneously dispatches the next open technician to resolve the emergency.",
  },
  "law-firms-legal-practices": {
    title: "9:15 PM — Personal injury lead calls down Google listings",
    story:
      "An accident victim calls your firm after-hours. Instead of going to voicemail, our AI answers, performs an initial conflict check, qualifies the matter type, and books their intake consultation. The lead stops calling other firms.",
  },
};

interface IndustryMeta {
  headlinePrefix: string;
  headlineHighlight: string;
  shortName: string;
  subtitle: string;
}

const industryMetadata: Record<string, IndustryMeta> = {
  "weight-loss-wellness-clinics": {
    headlinePrefix:
      "Every GLP-1 inquiry you miss is a $3,000+ patient your competitor books.",
    headlineHighlight: "We answer them all.",
    shortName: "Weight-Loss & Wellness",
    subtitle:
      "Semaglutide demand doesn't stop at 5 PM. Our AI qualifies patient eligibility, treatment history, and insurance status — then books the intake consultation before they check another clinic.",
  },
  "medspas-aesthetics-centers": {
    headlinePrefix: "That 10 PM DM asking about Botox pricing?",
    headlineHighlight: "It's tomorrow's $1,200 appointment.",
    shortName: "Med Spa",
    subtitle:
      "Your highest-intent aesthetic leads come after-hours. Our AI responds in seconds, qualifies the treatment interest, and books the consultation — so your team opens to a packed schedule.",
  },
  "elderly-care-in-home-services": {
    headlinePrefix:
      "Families choosing home care call every agency on the page.",
    headlineHighlight: "The first one to answer wins.",
    shortName: "Elderly Care",
    subtitle:
      "Hospital discharges don't wait for business hours. Our AI answers with genuine warmth at 2 AM, qualifies the care level, and books the in-home assessment — before the family calls the next agency.",
  },
  "hvac-repairing-services": {
    headlinePrefix: "No heat in January. No AC in July.",
    headlineHighlight: "Your phone should never go to voicemail.",
    shortName: "HVAC",
    subtitle:
      "Emergency HVAC calls are worth $450–$2,500. Our AI picks up on the first ring, confirms it's a real emergency, checks homeownership, and dispatches the job — even at 2 AM on a Sunday.",
  },
  "electricians-electrical-services": {
    headlinePrefix: "A tripped panel at midnight. A rewiring quote by morning.",
    headlineHighlight: "Both booked before your competitor wakes up.",
    shortName: "Electrical",
    subtitle:
      "Electrical leads span emergencies and six-figure commercial projects. Our AI qualifies both — confirming property type, panel specs, and urgency — then books the right slot on your calendar.",
  },
  "pest-termite-control-services": {
    headlinePrefix: "Nobody waits on a pest emergency.",
    headlineHighlight: "They call the next name on Google in 90 seconds.",
    shortName: "Pest Control",
    subtitle:
      "Our AI agent answers instantly, qualifies the infestation type and urgency, books the same-day inspection, and quietly offers the recurring protection plan that turns one panic call into years of contract revenue.",
  },
  "solar-panel-installation-services": {
    headlinePrefix: "Half your solar leads are renters or shaded roofs.",
    headlineHighlight: "Stop wasting your reps' drive time.",
    shortName: "Solar",
    subtitle:
      "Solar leads cost $50–$200 each. Our AI runs every inquiry through your exact criteria — homeownership, electric bill, roof shade — so your sales reps only drive to homes worth the trip.",
  },
  "roofing-exteriors-services": {
    headlinePrefix: "After a storm, homeowners call five roofers in one hour.",
    headlineHighlight: "The one who inspects first wins the claim.",
    shortName: "Roofing",
    subtitle:
      "Our AI agent answers every storm-damage call instantly, confirms active leaking and insurance status, and books the inspection — so your crew is on the roof before competitors return the voicemail.",
  },
  "plumbing-cleaning-services": {
    headlinePrefix: "A burst pipe floods $10,000 in damage per hour.",
    headlineHighlight:
      "Our AI picks up and talks them through the shut-off valve.",
    shortName: "Plumbing",
    subtitle:
      "While guiding the homeowner through stopping the damage, our AI agent simultaneously qualifies the severity and dispatches the nearest open technician — a booked emergency visit before you've even woken up.",
  },
  "law-firms-legal-practices": {
    headlinePrefix: "The accident victim calling at 9 PM stops dialing",
    headlineHighlight: "the moment someone picks up.",
    shortName: "Legal",
    subtitle:
      "In personal injury and family law, the firm that answers first gets the case. Our AI agent qualifies the matter type, checks for existing representation, and books the intake consultation — 24/7.",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Animated section wrapper
// ─────────────────────────────────────────────────────────────────────────────
function AnimatedSection({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FAQ Accordion
// ─────────────────────────────────────────────────────────────────────────────
function IndustryFaqAccordion({
  faqs,
  accent,
}: {
  faqs: { question: string; answer: string }[];
  accent: ColorAccent;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className="border border-border rounded-2xl bg-surface overflow-hidden transition-all duration-200 shadow-xs"
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full flex justify-between items-center p-5 text-left cursor-pointer group"
              aria-expanded={isOpen}
            >
              <span className="text-base md:text-lg font-semibold text-main group-hover:text-brand transition-colors duration-200">
                {faq.question}
              </span>
              <div
                className={`p-1.5 rounded-full shrink-0 ml-4 transition-colors duration-200 ${isOpen ? `${accent.bg} text-white` : "bg-surface-2 border border-border text-main"}`}
              >
                {isOpen ? (
                  <Minus className="w-3.5 h-3.5" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
              </div>
            </button>

            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.2 }}
                className="px-5 pb-5 text-sm md:text-base text-muted leading-relaxed font-medium border-t border-border/60 pt-4"
              >
                {faq.answer}
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Page Content
// ─────────────────────────────────────────────────────────────────────────────
export default function IndustryPageContent({
  industry,
}: {
  industry: IndustryItem;
}) {
  const config = industryAccents[industry.id] || {
    gradient: "from-teal-900/95 via-teal-900/60 to-teal-500/20",
    accentKey: "teal",
    icon: <Sparkles className="w-5 h-5" />,
  };

  const accent = gradientColorMap[config.accentKey] || gradientColorMap.teal;
  const useCase = industryUseCases[industry.id] || {
    title: `Real-world ${industry.name} scenario`,
    story: industry.solutionStatement,
  };

  const meta = (industryMetadata[industry.id] as IndustryMeta) || {
    headlinePrefix: `Every missed lead is revenue your competitor books.`,
    headlineHighlight: `We answer them all for ${industry.name}.`,
    shortName: industry.name,
    subtitle: `Our AI agent answers every inbound lead across calls, texts, DMs, and web forms — qualifies them against your custom business rules — and books confirmed appointments directly onto your calendar. 24/7/365.`,
  };

  const otherIndustries = industries.filter((ind) => ind.id !== industry.id);

  return (
    <main className="flex-1 flex flex-col w-full relative pt-36 bg-bg min-h-screen">
      {/* Ambient Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[130px] animate-glow-1" />
        <div className="absolute top-[30%] right-[-20%] w-[60%] h-[60%] rounded-full bg-accent-2/15 filter blur-[130px] animate-glow-2" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
        {/* Header Intro Section */}
        <div className="text-center mb-12 relative max-w-5xl mx-auto flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif italic text-main tracking-tight leading-[1.15] max-w-5xl mx-auto"
          >
            {meta.headlinePrefix}{" "}
            <span className="text-gradient-underline">
              {meta.headlineHighlight}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-lg md:text-xl text-muted leading-relaxed font-medium max-w-5xl mx-auto mt-6"
          >
            {meta.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 mb-4"
          >
            <Link
              href="/contact"
              className={`inline-flex items-center justify-center gap-2 ${accent.bg} text-white font-sans font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] uppercase text-sm tracking-wider`}
            >
              BOOK A DEMO
            </Link>
          </motion.div>
        </div>

        {/* Featured Hero Card */}
        <section className="mb-16">
          <div className="relative w-full aspect-video mx-auto rounded-3xl overflow-hidden border border-border shadow-md">
            <Image
              src={industry.image}
              alt={industry.name}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover animate-fade-in"
            />
            {/* Gradient Overlays */}
            <div
              className={`absolute inset-0 bg-linear-to-t ${config.gradient} mix-blend-multiply opacity-50`}
            />
            <div
              className={`absolute inset-0 bg-linear-to-t ${config.gradient} opacity-25`}
            />

            {/* Floating Badge */}
            <div className="absolute bottom-6 left-6 z-10 flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-2xl shadow-sm text-white">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center border border-white/15">
                {config.icon}
              </div>
              <span className="text-sm font-semibold tracking-wide uppercase">
                {industry.name}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* TechStack Component full width */}
      <div className="w-full border-y border-border/40 bg-surface-2/20 py-8 mb-16">
        <TechStack />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-24">
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-8 space-y-16">
            {/* Overview & Objective */}
            <AnimatedSection>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`p-2 rounded-lg ${accent.bgSubtle} ${accent.text}`}
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <h2 className="text-2xl md:text-3xl font-serif text-main">
                  Overview & Core Objective
                </h2>
              </div>
              <div className="prose text-base md:text-lg text-muted space-y-5 leading-relaxed font-medium bg-surface p-6 md:p-8 rounded-3xl border border-border shadow-xs">
                <p>{industry.solutionStatement}</p>
                <div className="flex items-center gap-4 mt-6 pt-6 border-t border-border">
                  <div className="flex -space-x-3">
                    {/* Fake avatars for social proof */}
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full border-2 border-surface bg-surface-2 overflow-hidden relative"
                      >
                        <Image
                          src={`https://i.pravatar.cc/100?img=${i + 10}`}
                          alt="User"
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-main font-semibold">
                    Trusted by 100+{" "}
                    <span className={accent.text}>{industry.name}</span>{" "}
                    leaders.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* How We Automate (Timeline) */}
            <AnimatedSection>
              <div className="mb-8">
                <h3 className="text-2xl md:text-3xl font-serif text-main mb-2">
                  The <span className={accent.text}>Automation</span> Workflow
                </h3>
                <p className="text-sm md:text-base text-muted font-medium">
                  A persistent, intelligent lead response system designed to
                  convert prospects instantly, eliminating administrative
                  bottleneck and lost revenue.
                </p>
              </div>

              <div className="relative pl-6 md:pl-8 border-l-2 border-border/50 space-y-12">
                {[
                  {
                    step: "01",
                    title: "Instant Inbound Ingestion",
                    description:
                      "Customers reach out via calls, SMS, web chat, or forms. Our AI monitors every channel 24/7/365, engaging within 60 seconds. Zero missed opportunities.",
                    icon: <Zap className="w-4 h-4" />,
                  },
                  {
                    step: "02",
                    title: "Smart Conversational Qualification",
                    description:
                      "The AI conducts a natural, human-like exchange to qualify intent, service area, and criteria based strictly on your custom business rules.",
                    icon: <ShieldCheck className="w-4 h-4" />,
                  },
                  {
                    step: "03",
                    title: "Direct Calendar & CRM Booking",
                    description:
                      "Pre-qualified leads are booked directly onto your dispatch calendar. Full transcripts and details sync instantly to your CRM. You just wake up to booked jobs.",
                    icon: <CheckCircle2 className="w-4 h-4" />,
                  },
                ].map((step, idx) => (
                  <div key={idx} className="relative group">
                    <div
                      className={`absolute left-[calc(-1.5rem-9px)] md:left-[calc(-2rem-9px)] top-1 w-5 h-5 rounded-full border-4 border-bg bg-white shadow-xs ${accent.bg} transition-transform duration-300 group-hover:scale-125`}
                    />
                    <div className="space-y-3 bg-surface p-6 rounded-2xl border border-border hover:border-brand/30 transition-all duration-300 shadow-xs group-hover:shadow-md">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg ${accent.bgSubtle} ${accent.text}`}
                        >
                          {step.icon}
                        </div>
                        <h4 className="text-lg md:text-xl font-semibold text-main">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-sm md:text-base text-muted leading-relaxed font-medium pl-11">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Approved Qualification Criteria */}
            <AnimatedSection>
              <div className="mb-8">
                <h3 className="text-2xl md:text-3xl font-serif text-main mb-2">
                  Precision <span className={accent.text}>Qualification</span>
                </h3>
                <p className="text-sm md:text-base text-muted font-medium">
                  We pre-train the AI with strict guardrails to ask these exact
                  questions, ensuring you only spend time on high-intent,
                  qualified leads.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {industry.questions.map((question, idx) => (
                  <div
                    key={idx}
                    className="flex gap-4 p-5 md:p-6 rounded-2xl bg-surface border border-border shadow-xs hover:border-brand/30 transition-all duration-300 group"
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${accent.bgSubtle} ${accent.text} shrink-0 group-hover:scale-110 transition-transform`}
                    >
                      0{idx + 1}
                    </div>
                    <div className="flex items-center">
                      <p className="text-base md:text-lg text-main leading-snug font-medium italic">
                        "{question}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Real World Scenario */}
            <AnimatedSection>
              <div
                className={`relative overflow-hidden bg-linear-to-br from-surface to-surface-2 border border-border p-8 md:p-10 rounded-3xl shadow-md space-y-6`}
              >
                {/* Decorative background accent */}
                <div
                  className={`absolute -right-20 -top-20 w-64 h-64 rounded-full ${accent.bg} opacity-5 blur-[80px] pointer-events-none`}
                />

                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${accent.bgSubtle} ${accent.text}`}
                  >
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-sm uppercase font-bold tracking-widest ${accent.text}`}
                  >
                    Real-World Impact
                  </span>
                </div>
                <h4 className="text-xl md:text-3xl font-serif italic text-main">
                  &ldquo;{useCase.title}&rdquo;
                </h4>
                <p className="text-sm md:text-base text-muted leading-relaxed font-medium">
                  {useCase.story}
                </p>
              </div>
            </AnimatedSection>

            {/* FAQs Section */}
            <AnimatedSection>
              <div className="mb-8">
                <h3 className="text-2xl md:text-3xl font-serif text-main mb-2">
                  Frequently Asked Questions
                </h3>
                <p className="text-sm md:text-base text-muted font-medium">
                  Everything you need to know about scaling your {industry.name}{" "}
                  business with AI.
                </p>
              </div>
              <IndustryFaqAccordion faqs={homeFaqs} accent={accent} />
            </AnimatedSection>

            {/* CTA Section */}
            <AnimatedSection>
              <div
                className={`bg-linear-to-br from-surface to-surface-2 border border-border rounded-3xl p-8 md:p-12 text-center shadow-lg relative overflow-hidden`}
              >
                <div
                  className={`absolute inset-0 bg-linear-to-b ${config.gradient} opacity-10 pointer-events-none`}
                />
                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                  <h3 className="text-3xl md:text-4xl font-serif text-main">
                    Ready to dominate the{" "}
                    <span className={accent.text}>{industry.name}</span> market?
                  </h3>
                  <p className="text-lg text-muted font-medium">
                    Stop losing leads to competitors. Deploy a custom AI agent
                    that books appointments 24/7/365.
                  </p>
                  <div className="pt-4 flex items-center justify-center gap-4 flex-wrap">
                    <Link
                      href="/pricing"
                      className={`px-8 py-4 rounded-full font-semibold text-white shadow-md transition-all hover:shadow-xl hover:scale-105 ${accent.bg}`}
                    >
                      View Pricing & Plans
                    </Link>
                    <Link
                      href="/contact"
                      className="px-8 py-4 rounded-full font-semibold text-main bg-surface border border-border shadow-xs transition-all hover:bg-surface-2"
                    >
                      Book a Demo
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column (Sidebar) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Other Industries List */}
            <div className="bg-surface border border-border rounded-3xl p-6 shadow-xs space-y-6">
              <div>
                <h3 className="text-xl font-serif text-main">
                  Other Industries
                </h3>
                <p className="text-xs text-muted font-medium mt-1">
                  Explore integrations across other business verticals.
                </p>
              </div>

              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1 scrollbar-thin">
                {otherIndustries.map((ind) => {
                  const itemConfig = industryAccents[ind.id] || {
                    gradient: "",
                    accentKey: "teal",
                    icon: <Sparkles className="w-4 h-4" />,
                  };
                  const itemAccent = gradientColorMap[itemConfig.accentKey];

                  return (
                    <Link
                      key={ind.id}
                      href={`/industries/${ind.id}`}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-bg border border-border hover:border-brand/35 hover:bg-surface-2/40 transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8.5 h-8.5 rounded-xl bg-white border border-border flex items-center justify-center transition-colors group-hover:${itemAccent.bgSubtle} group-hover:${itemAccent.border}`}
                        >
                          <span className="text-muted group-hover:text-main">
                            {itemConfig.icon}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-main group-hover:text-brand transition-colors">
                          {ind.name}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted/60 group-hover:text-brand transition-all duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* SLA Trust / Guarantee Card */}
            <div className="bg-linear-to-br from-surface to-surface-2 border border-border rounded-3xl p-6 shadow-xs space-y-5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-main font-sans">
                  The Alap Guarantee
                </h4>
              </div>
              <ul className="space-y-3.5 text-xs md:text-sm font-medium text-muted">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  24/7/365 Persistent Coverage
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  Under 60-Second SLA Response
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  Direct Auto-Sync to 27+ CRMs
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  Outcome-aligned Subscriptions
                </li>
              </ul>
              <div className="border-t border-border pt-4 mt-2">
                <p className="text-[11px] text-muted/80 leading-normal font-sans">
                  We don't charge for software configuration. We only succeed
                  when qualified leads are confirmed on your calendar.
                </p>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div
              className={`bg-surface border border-border rounded-3xl p-6 shadow-xs text-center space-y-4`}
            >
              <h4 className="text-lg font-serif text-main">Ready to start?</h4>
              <p className="text-sm text-muted font-medium">
                Get a custom AI agent built for your {industry.name} business.
              </p>
              <Link
                href="/pricing"
                className={`block w-full py-3 rounded-xl font-semibold text-white shadow-sm transition-all hover:shadow-md ${accent.bg}`}
              >
                See Pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
