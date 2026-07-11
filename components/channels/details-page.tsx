"use client";

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Mail,
  Sparkles,
  Form,
  Plus,
  Minus,
  Star,
  CalendarClock,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { type ChannelPageData, type ChannelWorkflowStep } from "@/lib/channels";
import TestimonialsSection from "../testimonials";
import { LogoMarquee } from "../shared/logo-marquee";

// ─────────────────────────────────────────────────────────────────────────────
// Icon resolver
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
          className="object-contain"
          aria-hidden
        />
      </div>
    );
  }
  return <>{lucideIcons[iconName] || <Zap className="w-5 h-5" />}</>;
}

// ─────────────────────────────────────────────────────────────────────────────
// FAQ Accordion
// ─────────────────────────────────────────────────────────────────────────────
function ChannelFaqAccordion({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <div className="space-y-4 max-w-3xl mx-auto w-full">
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
                className={`p-1.5 rounded-full shrink-0 ml-4 transition-colors duration-200 ${isOpen ? "bg-brand text-white" : "bg-surface-2 border border-border text-main"}`}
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
// Product UI Mockups
// ─────────────────────────────────────────────────────────────────────────────

function IncomingLeadCard({ channel }: { channel: ChannelPageData }) {
  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm p-6 w-full max-w-md mx-auto transform transition-transform hover:scale-[1.02]">
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand">
            <ChannelIcon
              iconName={channel.iconName}
              className="w-5 h-5 text-brand"
            />
          </div>
          <div>
            <div className="text-sm font-semibold text-main">
              New Incoming Request
            </div>
            <div className="text-xs text-muted font-medium">
              Just now via {channel.name}
            </div>
          </div>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-success/10 text-success text-xs font-bold uppercase tracking-wider">
          Action Required
        </div>
      </div>
      <div className="space-y-3">
        <div className="h-2 bg-surface-2 rounded-full w-3/4"></div>
        <div className="h-2 bg-surface-2 rounded-full w-1/2"></div>
      </div>
      <div className="mt-6 pt-4 border-t border-border/50 flex gap-3">
        <div className="h-8 bg-brand rounded-lg w-full flex items-center justify-center text-white text-xs font-semibold shadow-xs">
          Intercept Lead
        </div>
      </div>
    </div>
  );
}

function QualificationChat() {
  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm p-6 w-full max-w-md mx-auto transform transition-transform hover:scale-[1.02] flex flex-col gap-4">
      <div className="flex gap-3">
        <div className="w-8 h-8 shrink-0 rounded-full bg-brand flex items-center justify-center">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div className="bg-surface-2 p-3.5 rounded-2xl rounded-tl-none border border-border/50 text-sm text-main font-medium">
          Thanks for reaching out! Is there active water damage right now, or is
          it just a slow leak?
        </div>
      </div>
      <div className="flex gap-3 flex-row-reverse">
        <div className="w-8 h-8 shrink-0 rounded-full bg-border flex items-center justify-center overflow-hidden">
          <Image
            src="https://i.pravatar.cc/100?img=15"
            alt="User"
            width={32}
            height={32}
          />
        </div>
        <div className="bg-brand p-3.5 rounded-2xl rounded-tr-none text-sm text-white font-medium shadow-xs">
          Just a slow leak from the ceiling above the living room.
        </div>
      </div>
      <div className="flex gap-3">
        <div className="w-8 h-8 shrink-0 rounded-full bg-brand flex items-center justify-center">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div className="bg-surface-2 p-3.5 rounded-2xl rounded-tl-none border border-border/50 text-sm text-main font-medium flex items-center gap-2">
          <div className="flex space-x-1">
            <div className="w-1.5 h-1.5 bg-brand/50 rounded-full animate-bounce"></div>
            <div
              className="w-1.5 h-1.5 bg-brand/50 rounded-full animate-bounce"
              style={{ animationDelay: "0.1s" }}
            ></div>
            <div
              className="w-1.5 h-1.5 bg-brand/50 rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarBooking() {
  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm p-6 w-full max-w-md mx-auto transform transition-transform hover:scale-[1.02]">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-semibold text-main">Select a time</h4>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-brand bg-brand/10 px-2 py-1 rounded-md">
          <CalendarClock className="w-3.5 h-3.5" /> Tomorrow
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {["8:00 AM", "9:30 AM", "10:00 AM", "1:00 PM"].map((time, i) => (
          <div
            key={i}
            className={`py-3 text-center rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
              i === 2
                ? "bg-brand border-brand text-white shadow-md ring-2 ring-brand/20 ring-offset-1"
                : "bg-surface-2 border-border text-main hover:border-brand/40 hover:bg-surface"
            }`}
          >
            {time}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border/50 flex items-center gap-2 text-sm text-muted font-medium">
        <CheckCircle2 className="w-4 h-4 text-success" /> Time slot secured
        instantly
      </div>
    </div>
  );
}

function CrmSyncCard() {
  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm p-0 w-full max-w-md mx-auto overflow-hidden transform transition-transform hover:scale-[1.02]">
      <div className="bg-surface-2 px-5 py-3 border-b border-border flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand animate-pulse"></div>
          <span className="text-xs font-bold uppercase tracking-wider text-muted">
            Auto-sync active
          </span>
        </div>
        <span className="text-xs font-semibold text-main">ServiceTitan</span>
      </div>
      <div className="p-5 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-xs text-muted font-medium uppercase tracking-wider mb-1">
              Job Type
            </div>
            <div className="text-sm font-semibold text-main">
              Diagnostic / Leak Repair
            </div>
          </div>
          <div className="px-2 py-1 bg-surface-2 rounded text-xs font-semibold text-muted border border-border">
            Waiting Dispatch
          </div>
        </div>
        <div className="flex justify-between items-start pt-3 border-t border-border/50">
          <div>
            <div className="text-xs text-muted font-medium uppercase tracking-wider mb-1">
              Customer
            </div>
            <div className="text-sm font-semibold text-main">
              Johnson Residence
            </div>
          </div>
        </div>
        <div className="flex justify-between items-start pt-3 border-t border-border/50">
          <div>
            <div className="text-xs text-muted font-medium uppercase tracking-wider mb-1">
              Scheduled
            </div>
            <div className="text-sm font-semibold text-brand">
              Tomorrow, 10:00 AM
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Workflow Section Band
// ─────────────────────────────────────────────────────────────────────────────
function WorkflowBand({
  step,
  index,
  channel,
}: {
  step: ChannelWorkflowStep;
  index: number;
  channel: ChannelPageData;
}) {
  const isEven = index % 2 === 0;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const renderMockup = () => {
    switch (index) {
      case 0:
        return <IncomingLeadCard channel={channel} />;
      case 1:
        return <QualificationChat />;
      case 2:
        return <CalendarBooking />;
      case 3:
        return <CrmSyncCard />;
      default:
        return null;
    }
  };

  return (
    <div
      ref={ref}
      className={`py-20 md:py-32 w-full ${isEven ? "bg-bg" : "bg-surface-2 border-y border-border"}`}
    >
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div
          className={`flex flex-col gap-12 lg:gap-24 items-center ${
            isEven ? "lg:flex-row" : "lg:flex-row-reverse"
          }`}
        >
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? -30 : 30 }}
            animate={
              isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: isEven ? -30 : 30 }
            }
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-1 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-bold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
              Step 0{index + 1} • {step.label}
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-main leading-tight">
              {step.heading}
            </h2>
            <p className="text-lg md:text-xl text-muted font-medium leading-relaxed max-w-xl">
              {step.description}
            </p>
          </motion.div>

          {/* Visual Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }
            }
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex-1 w-full"
          >
            <div className="relative w-full max-w-lg mx-auto aspect-4/3 rounded-3xl bg-surface border border-border shadow-md flex items-center justify-center p-6 overflow-hidden">
              {/* Decorative background grid/gradient */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-brand/5 via-surface to-surface"></div>

              <div className="relative z-10 w-full">{renderMockup()}</div>
            </div>
          </motion.div>
        </div>
      </div>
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
  return (
    <main className="overflow-hidden flex flex-col w-full relative pt-36 bg-bg min-h-screen">
      {/* Hero Section */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-4 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-brand/30" />
            <div className="flex items-center gap-2">
              <ChannelIcon
                iconName={channel.iconName}
                className="w-4 h-4 text-brand"
              />
              <p className="text-sm font-sans font-bold uppercase tracking-widest text-brand">
                {channel.eyebrow}
              </p>
            </div>
            <div className="h-px w-8 bg-brand/30" />
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-serif text-main mb-8 leading-[1.1] tracking-tight">
            {channel.headline}
          </h1>

          <p className="text-lg md:text-xl text-muted font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
            {channel.subheadline}
          </p>

          <Link
            href="/book-a-call"
            className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-full border-2 border-brand transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-lg cursor-pointer"
          >
            Book a Call
            <CalendarClock className="w-5 h-5 ml-1" />
          </Link>

          {/* Trust Bar */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
            <div className="flex -space-x-3 overflow-hidden">
              {[
                "/testimonials/alex.webp",
                "/testimonials/chloe.webp",
                "/testimonials/david.webp",
                "/testimonials/james.webp",
                "/testimonials/nina.webp",
              ].map((src, idx) => (
                <Image
                  key={src}
                  src={src}
                  alt={`Client Avatar ${idx + 1}`}
                  width={40}
                  height={40}
                  className="inline-block h-10 w-10 rounded-full border-surface border-2 object-cover"
                />
              ))}
            </div>
            <div className="flex flex-col items-center sm:items-start gap-0.5">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                  />
                ))}
                <span className="text-sm font-bold text-main ml-1.5">
                  Rated 5.0
                </span>
              </div>
              <p className="text-xs font-semibold text-muted">
                by the fastest growing founders.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Logo Marquee */}
      <section className="border-y border-border bg-surface-2/50 py-10 mb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-muted">
            Seamless integrations
          </p>
        </div>
        <LogoMarquee />
      </section>

      {/* Workflow Bands */}
      <section className="flex flex-col w-full">
        {channel.workflowSteps.map((step, idx) => (
          <WorkflowBand key={idx} step={step} index={idx} channel={channel} />
        ))}
      </section>

      {/* FAQ Section */}
      <section className="py-24 w-full bg-bg">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-serif text-main mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted font-medium">
              Everything you need to know about {channel.name} automation.
            </p>
          </div>
          <ChannelFaqAccordion faqs={channel.faqs} />
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection className="bg-surface border-t border-border" />
    </main>
  );
}
