"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Mail,
  Sparkles,
  Form,
  ArrowLeft,
  Plus,
  Minus,
  CheckCircle2,
  Zap,
  BookOpen,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { channelPages, type ChannelPageData } from "@/lib/channels";

// ─────────────────────────────────────────────────────────────────────────────
// Icon resolver: maps iconName from channel data to a React element
// ─────────────────────────────────────────────────────────────────────────────
const lucideIcons: Record<string, React.ReactNode> = {
  Phone: <Phone className="w-5 h-5" />,
  MessageCircle: <MessageCircle className="w-5 h-5" />,
  Mail: <Mail className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  Form: <Form className="w-5 h-5" />,
};

function ChannelIcon({
  iconName,
  className,
}: {
  iconName: string;
  className?: string;
}) {
  if (iconName.startsWith("/")) {
    return (
      <div
        className={`relative flex items-center justify-center ${className || "w-5 h-5"}`}
      >
        <Image
          src={iconName}
          alt=""
          fill
          className="object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
          aria-hidden
        />
      </div>
    );
  }
  return <>{lucideIcons[iconName] || <Zap className="w-5 h-5" />}</>;
}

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

function extractAccent(gradient: string): ColorAccent {
  const match = gradient.match(/from-(\w+)-/);
  const key = match?.[1] || "brand";
  return gradientColorMap[key] || gradientColorMap.teal;
}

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
// FAQ Accordion (inline, channel-specific)
// ─────────────────────────────────────────────────────────────────────────────
function ChannelFaqAccordion({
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
// Main page content
// ─────────────────────────────────────────────────────────────────────────────
export default function ChannelPageContent({
  channel,
}: {
  channel: ChannelPageData;
}) {
  const accent = extractAccent(channel.gradient);

  // Filter other channels for the sidebar list
  const otherChannels = Object.values(channelPages).filter(
    (c) => c.slug !== channel.slug,
  );

  return (
    <main className="flex-1 flex flex-col w-full relative pt-36 bg-bg min-h-screen">
      {/* Background Grid Pattern & Ambient Glows (matching Landing Page) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[130px] animate-glow-1" />
        <div className="absolute top-[30%] right-[-20%] w-[60%] h-[60%] rounded-full bg-accent-2/15 filter blur-[130px] animate-glow-2" />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.15]" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4">
        {/* ── BREADCRUMB / BACK LINK ─────────────────────────────────────── */}
        <div className="mb-8">
          <Link
            href="/#channels"
            className="inline-flex items-center gap-2 text-muted hover:text-brand text-xs font-semibold uppercase tracking-widest transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>
        </div>

        {/* ── HEADER INTRO SECTION ────────────────────────────────────────── */}
        <section className="text-left mb-10 max-w-4xl">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-widest border ${accent.sidebarActive}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            {channel.eyebrow} CHANNEL
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-main leading-[1.1] mt-4 mb-6">
            {channel.name}
          </h1>
          <p className="text-lg md:text-xl text-muted font-medium leading-relaxed">
            {channel.tagline}
          </p>
        </section>

        {/* ── FEATURED HERO IMAGE CARD ─────────────────────────────────────── */}
        <section className="mb-16">
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-border shadow-md">
            <Image
              src={channel.bgImage}
              alt={channel.name}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
            {/* Blend overlays */}
            <div
              className={`absolute inset-0 bg-linear-to-t ${channel.gradient} mix-blend-multiply opacity-80`}
            />
            <div
              className={`absolute inset-0 bg-linear-to-t ${channel.gradient} opacity-45`}
            />

            {/* Float Badge */}
            <div className="absolute bottom-6 left-6 z-10 flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-2xl shadow-sm text-white">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center border border-white/15">
                <ChannelIcon
                  iconName={channel.iconName}
                  className="w-4.5 h-4.5 text-white"
                />
              </div>
              <span className="text-sm font-semibold tracking-wide uppercase">
                Active channel integration
              </span>
            </div>
          </div>
        </section>

        {/* ── TWO-COLUMN GRID LAYOUT ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-24">
          {/* ── LEFT COLUMN: MAIN CONTENT ─────────────────────────────────── */}
          <div className="lg:col-span-8 space-y-16">
            {/* Detailed Intro Section */}
            <AnimatedSection>
              <h2 className="text-2xl md:text-3xl font-serif text-main mb-4">
                Overview &amp; Core Objective
              </h2>
              <div className="prose text-base md:text-lg text-muted space-y-5 leading-relaxed font-medium">
                <p>{channel.description}</p>
              </div>
            </AnimatedSection>

            {/* How It Works (Vertical Timeline Style) */}
            <AnimatedSection>
              <div className="mb-8">
                <h3 className="text-2xl md:text-3xl font-serif text-main mb-2">
                  How We Automate This Channel
                </h3>
                <p className="text-sm md:text-base text-muted font-medium">
                  A seamless lead routing and qualification workflow that keeps
                  your schedule busy without your intervention.
                </p>
              </div>

              <div className="relative pl-6 border-l border-border space-y-12">
                {channel.howItWorks.map((step, idx) => (
                  <div key={idx} className="relative group">
                    {/* Node Dot Indicator */}
                    <div
                      className={`absolute left-[-35px] top-1 w-4.5 h-4.5 rounded-full border-4 border-bg bg-white shadow-xs ${accent.bg} transition-transform duration-300 group-hover:scale-125`}
                    />

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-serif italic font-semibold text-lg ${accent.text}`}
                        >
                          Step {step.step}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <h4 className="text-lg font-semibold text-main">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-sm md:text-base text-muted leading-relaxed font-medium">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Feature Checklist/Grid */}
            <AnimatedSection>
              <div className="mb-8">
                <h3 className="text-2xl md:text-3xl font-serif text-main mb-2">
                  Core Channel Capabilities
                </h3>
                <p className="text-sm md:text-base text-muted font-medium">
                  Built-in fail-safes and advanced AI traits to secure every
                  possible booking.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {channel.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3.5 p-4 rounded-2xl bg-surface border border-border shadow-xs hover:border-brand/20 transition-all duration-300"
                  >
                    <div
                      className={`p-2 rounded-xl ${accent.bgSubtle} ${accent.border} border shrink-0 h-fit`}
                    >
                      <CheckCircle2 className={`w-4 h-4 ${accent.text}`} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm md:text-base font-semibold text-main leading-snug">
                        {feature.title}
                      </h4>
                      <p className="text-xs md:text-sm text-muted leading-normal font-medium">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Styled Scenario Block (Quote box with thick accent border left) */}
            <AnimatedSection>
              <div
                className={`border-l-4 border-l-(--brand) ${accent.bgSubtle} ${accent.border} border-y border-r p-6 md:p-8 rounded-r-3xl rounded-l-md shadow-xs space-y-4`}
              >
                <div className="flex items-center gap-2">
                  <BookOpen className={`w-5 h-5 ${accent.text}`} />
                  <span className="text-xs uppercase font-bold tracking-widest text-muted">
                    REAL WORLD USE-CASE SCENARIO
                  </span>
                </div>
                <h4 className="text-lg md:text-xl font-serif italic text-main">
                  &ldquo;{channel.useCase.title}&rdquo;
                </h4>
                <p className="text-sm md:text-base text-muted leading-relaxed font-medium">
                  {channel.useCase.story}
                </p>
              </div>
            </AnimatedSection>

            {/* FAQs Accordion */}
            <AnimatedSection>
              <div className="mb-8">
                <h3 className="text-2xl md:text-3xl font-serif text-main mb-2">
                  FAQ &amp; Details
                </h3>
                <p className="text-sm md:text-base text-muted font-medium">
                  Everything you need to know about setting up and running{" "}
                  {channel.name}.
                </p>
              </div>
              <ChannelFaqAccordion faqs={channel.faqs} accent={accent} />
            </AnimatedSection>
          </div>

          {/* ── RIGHT COLUMN: STICKY SIDEBAR ───────────────────────────────── */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Other Services / Channels Card */}
            <div className="bg-surface border border-border rounded-3xl p-6 shadow-xs space-y-6">
              <div>
                <h3 className="text-xl font-serif text-main">Other Channels</h3>
                <p className="text-xs text-muted font-medium mt-1">
                  Explore integrations across all 10 available customer
                  touchpoints.
                </p>
              </div>

              <div className="space-y-3">
                {otherChannels.map((c) => {
                  const itemAccent = extractAccent(c.gradient);
                  return (
                    <Link
                      key={c.slug}
                      href={`/channels/${c.slug}`}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-bg border border-border hover:border-brand/35 hover:bg-surface-2/40 transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8.5 h-8.5 rounded-xl bg-white border border-border flex items-center justify-center transition-colors group-hover:${itemAccent.bgSubtle} group-hover:${itemAccent.border}`}
                        >
                          <ChannelIcon
                            iconName={c.iconName}
                            className="w-4 h-4 text-muted group-hover:text-main"
                          />
                        </div>
                        <span className="text-sm font-semibold text-main group-hover:text-brand transition-colors">
                          {c.name}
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
          </div>
        </div>
      </div>
    </main>
  );
}
