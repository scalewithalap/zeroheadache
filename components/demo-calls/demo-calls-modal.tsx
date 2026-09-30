"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { demoCallsData } from "@/lib/demo-calls";
import { stopAllDemoAudio } from "@/lib/use-audio-player";
import GradientOrb from "./gradient-orb";

interface DemoCallsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialIndustryId?: string;
}

const callContexts: Record<string, { inbound: string; outbound: string }> = {
  "foundation-repair": {
    inbound: "Homeowner calls about expanding cracks in basement wall",
    outbound: "AI follows up to confirm structural inspection window",
  },
  "basement-waterproofing": {
    inbound: "Homeowner reports active water seepage after heavy storm",
    outbound: "AI confirms priority drainage crew dispatch time",
  },
  "packers-movers": {
    inbound: "Customer requests estimate for 3-bedroom relocation",
    outbound: "AI confirms specialty items and books on-site quote",
  },
  "tree-services": {
    inbound: "Downed limb blocking driveway after severe windstorm",
    outbound: "AI routes emergency crew and confirms arrival window",
  },
  "garage-door-repair": {
    inbound: "Broken torsion spring with vehicle trapped inside",
    outbound: "AI dispatches urgent repair tech within minutes",
  },
  "pool-services": {
    inbound: "Homeowner inquires about green pool water and pump triage",
    outbound: "AI confirms technician diagnostic route slot",
  },
};

export default function DemoCallsModal({
  isOpen,
  onClose,
  initialIndustryId,
}: DemoCallsModalProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync initial industry if provided
  useEffect(() => {
    if (initialIndustryId) {
      const idx = demoCallsData.findIndex(
        (item) => item.industryId === initialIndustryId,
      );
      if (idx !== -1) {
        setActiveTab(idx);
      }
    }
  }, [initialIndustryId]);

  // Handle body & Lenis scroll lock & escape key
  useEffect(() => {
    if (!isOpen) return;

    // Freeze background scrolling
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // Pause Lenis smooth scrolling so the background page is completely frozen
    const win = window as unknown as {
      __lenis?: { stop: () => void; start: () => void };
    };
    win.__lenis?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stopAllDemoAudio();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      win.__lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
      stopAllDemoAudio();
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    stopAllDemoAudio();
    onClose();
  };

  const handleTabChange = (idx: number) => {
    if (idx === activeTab) return;
    stopAllDemoAudio();
    setActiveTab(idx);
    scrollRef.current?.children[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  const scrollTabs = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.6;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const activeData = demoCallsData[activeTab];
  const contexts = callContexts[activeData.industryId] || {
    inbound: "Customer inquiry and qualification call",
    outbound: "Smart dispatch follow-up and booking confirmation",
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center p-2 sm:p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-calls-title"
          data-lenis-prevent
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          {/* Modal Container — Covers almost the full screen, centered horizontally and vertically */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-[96vw] lg:max-w-6xl xl:max-w-7xl max-h-[92vh] md:max-h-[90vh] bg-surface text-main rounded-2xl sm:rounded-3xl border border-border shadow-2xl overflow-hidden z-10 flex flex-col my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative px-5 pt-6 pb-4 sm:px-8 sm:pt-7 flex items-start justify-between border-b border-border bg-surface shrink-0">
              <div>
                <h3
                  id="demo-calls-title"
                  className="text-2xl sm:text-3xl md:text-5xl font-serif italic text-main tracking-tight"
                >
                  Listen to <span className="text-gradient">Demo Calls</span>
                </h3>
                <p className="text-sm sm:text-base text-muted mt-1 font-normal">
                  Hear how our AI front desk talks to customers, collects job
                  details, and books appointments directly on your calendar.
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={handleClose}
                aria-label="Close dialog"
                className="p-2 sm:p-2.5 rounded-full border border-border bg-surface hover:bg-surface-2 text-muted hover:text-main shadow-2xs transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Horizontal Tabs Bar — Centered on desktop so all 6 industries show at once */}
            <div className="relative px-3 sm:px-6 md:px-8 py-3 border-b border-border bg-surface-2/40 shrink-0">
              {/* Left Arrow Button (visible on smaller screens when tabs scroll) */}
              <button
                onClick={() => scrollTabs("left")}
                className="flex xl:hidden absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 z-10 size-7 md:size-8 rounded-full bg-surface border border-border text-muted hover:text-main shadow-xs items-center justify-center cursor-pointer transition-colors"
                aria-label="Scroll tabs left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Tabs Scroll Area — Centered on wider screens so all 6 industries are immediately visible */}
              <div
                ref={scrollRef}
                className="flex items-center justify-start xl:justify-center gap-2 sm:gap-2.5 overflow-x-auto scrollbar-none py-1 px-8 xl:px-0 scroll-smooth snap-x snap-mandatory"
              >
                {demoCallsData.map((item, idx) => {
                  const isActive = activeTab === idx;
                  return (
                    <button
                      key={item.industryId}
                      onClick={() => handleTabChange(idx)}
                      className={`shrink-0 px-3.5 py-1.5 md:px-4 md:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border cursor-pointer snap-start ${
                        isActive
                          ? "bg-brand text-white border-brand shadow-xs"
                          : "bg-surface border-border text-muted hover:text-main hover:bg-surface-2/60"
                      }`}
                    >
                      {item.industryName}
                    </button>
                  );
                })}
              </div>

              {/* Right Arrow Button (visible on smaller screens) */}
              <button
                onClick={() => scrollTabs("right")}
                className="flex xl:hidden absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 z-10 size-7 md:size-8 rounded-full bg-surface border border-border text-muted hover:text-main shadow-xs items-center justify-center cursor-pointer transition-colors"
                aria-label="Scroll tabs right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Tab Content: Orbs Area — Flex-1 and centered vertically & horizontally */}
            <div className="bg-bg/50 px-4 py-4 sm:px-6 sm:py-6 overflow-y-auto flex-1 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeData.industryId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8 max-w-3xl lg:max-w-4xl w-full mx-auto items-stretch"
                >
                  {/* Inbound Call Orb */}
                  <GradientOrb
                    key={`${activeData.industryId}-inbound`}
                    src={`/calls/inbound/${activeData.audioSlug}.mp3`}
                    gradientColors={activeData.inboundGradient}
                    callType="inbound"
                    label="Inbound Call"
                    description={contexts.inbound}
                  />

                  {/* Outbound Call Orb */}
                  <GradientOrb
                    key={`${activeData.industryId}-outbound`}
                    src={`/calls/outbound/${activeData.audioSlug}.mp3`}
                    gradientColors={activeData.outboundGradient}
                    callType="outbound"
                    label="Outbound Call"
                    description={contexts.outbound}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Notice */}
            <div className="px-5 py-3.5 sm:px-8 sm:py-4 bg-surface border-t border-border flex flex-col sm:flex-row items-center justify-between text-sm text-muted gap-2 shrink-0">
              <span className="text-center sm:text-left font-normal text-main">
                If your average job is over $500, converting two missed calls
                into bookings covers the entire month.
              </span>
              <Link
                href="/book-a-call"
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 font-semibold text-brand hover:text-accent transition-colors cursor-pointer group"
              >
                <span>Deploy for Your Business</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
