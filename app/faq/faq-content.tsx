"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  HelpCircle,
  CircleDollarSign,
  Rocket,
  Database,
  AudioLines,
  ShieldCheck,
  Globe,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion } from "motion/react";
import { faqSections } from "@/lib/faqs";
import { FaqAccordion } from "@/components/faq";
import Link from "next/link";
import Image from "next/image";
import TestimonialsSection from "@/components/testimonials";

// Helper to render the section icon dynamically
function SectionIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "HelpCircle":
      return <HelpCircle className={className} />;
    case "CircleDollarSign":
      return <CircleDollarSign className={className} />;
    case "Rocket":
      return <Rocket className={className} />;
    case "Database":
      return <Database className={className} />;
    case "AudioLines":
      return <AudioLines className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "Globe":
      return <Globe className={className} />;
    default:
      return <HelpCircle className={className} />;
  }
}

export default function FaqContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.6;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    // 1. Hash change detection / direct landing sync
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        const matchIdx = faqSections.findIndex((s) => s.slug === hash);
        if (matchIdx !== -1) {
          setActiveIdx(matchIdx);
          if (scrollRef.current) {
            const activeTab = scrollRef.current.children[
              matchIdx
            ] as HTMLElement;
            if (activeTab) {
              activeTab.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "center",
              });
            }
          }
        }
      }
    };

    // Run on initial mount
    const timeoutId = setTimeout(handleHashChange, 150);

    window.addEventListener("hashchange", handleHashChange);

    // 2. IntersectionObserver to update active tab on scroll
    if (searchQuery !== "") {
      return () => {
        clearTimeout(timeoutId);
        window.removeEventListener("hashchange", handleHashChange);
      };
    }

    const observerOptions = {
      root: null, // viewport
      rootMargin: "-120px 0px -60% 0px", // triggers when section is near top of viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      // Find the first entry that is intersecting
      const visibleEntry = entries.find((entry) => entry.isIntersecting);
      if (visibleEntry) {
        const id = visibleEntry.target.id;
        const matchIdx = faqSections.findIndex((s) => s.slug === id);
        if (matchIdx !== -1) {
          setActiveIdx(matchIdx);
          // Scroll tab into view
          if (scrollRef.current) {
            const activeTab = scrollRef.current.children[
              matchIdx
            ] as HTMLElement;
            if (activeTab) {
              activeTab.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "center",
              });
            }
          }
        }
      }
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    // Observe each section
    faqSections.forEach((section) => {
      const el = document.getElementById(section.slug);
      if (el) observer.observe(el);
    });

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("hashchange", handleHashChange);
      observer.disconnect();
    };
  }, [searchQuery]);

  // Filter FAQs based on search query
  const filteredSections = faqSections
    .map((section) => {
      const filteredFaqs = section.faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      return { ...section, faqs: filteredFaqs };
    })
    .filter((section) => section.faqs.length > 0);

  // Generate full FAQ page schema.org JSON-LD
  const allFaqs = faqSections.flatMap((s) => s.faqs);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://zeroheadache.co/faq/#schema",
    mainEntity: allFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const handleScrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: string,
  ) => {
    e.preventDefault();
    const element = document.getElementById(slug);
    if (element) {
      const offset = 100; // Account for sticky header + nav pills
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="flex-1 flex flex-col w-full relative bg-bg pt-16 md:pt-22">
      {/* Inject JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-3/30 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-2/20 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-accent-3/15 filter blur-[150px] animate-glow-3" />
      </div>

      <div className="mx-auto max-w-7xl w-full z-10 py-12 flex-1 relative">
        {/* Header / Hero */}
        <div className="text-center mx-auto mb-8 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Help Center & FAQs
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-5xl md:text-7xl font-serif text-main mb-2 md:mb-4 leading-none ml-3.25"
          >
            We Answer Instantly.{" "}
            <span className="text-gradient-underline">
              You Book the Revenue.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-lg md:text-xl text-main font-medium mx-auto max-w-7xl md:px-6"
          >
            Got questions? Find answers to the most common ones regarding how
            Zero Headache operates. This section covers system setup, the
            automated lead-booking process, CRM integrations, account billing,
            etc.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left py-6 md:py-8"
          >
            {/* Operator avatars */}
            <div className="flex -space-x-3 overflow-hidden">
              {[
                {
                  src: "/testimonials/david.webp",
                  label: "Sipho Mahlangu, roofing, Johannesburg",
                },
                {
                  src: "/testimonials/james.webp",
                  label: "Hamish Caldwell, auto repair, Manchester",
                },
                {
                  src: "/testimonials/alex.webp",
                  label: "Sander de Vries, dental practices, Amsterdam",
                },
                {
                  src: "/testimonials/chloe.webp",
                  label: "Camille Laurent, med spas, Paris",
                },
                {
                  src: "/testimonials/nina.webp",
                  label: "Lucía Vargas, cleaning services, Madrid",
                },
              ].map((avatar) => (
                <Image
                  key={avatar.src}
                  src={avatar.src}
                  alt={avatar.label}
                  title={avatar.label}
                  width={48}
                  height={48}
                  className="inline-block h-12 w-12 rounded-full border-brand/30 border-2 object-cover"
                />
              ))}
            </div>
            {/* Trust line */}
            <div className="flex flex-col items-center sm:items-start gap-1">
              <p className="text-base font-sans font-bold text-main leading-tight">
                100+ Operators have stopped missing leads.
              </p>
              <p className="text-sm font-sans font-medium text-muted leading-tight">
                HVAC, roofing, dental, law firms, med spas, and more.
              </p>
            </div>
          </motion.div>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative max-w-xl mx-auto"
          >
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-muted">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Search by topic, CRM, pricing or setup..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-surface/80 border border-border rounded-full text-base text-main placeholder-muted focus:outline-hidden focus:border-brand shadow-xs hover:border-border/80 focus:shadow-md transition-all duration-200"
            />
          </motion.div>
        </div>

        {/* Section Navigation Sticky Bar */}
        {searchQuery === "" && (
          <div className="sticky top-20 z-30 py-2 mb-8 backdrop-blur-lg border-y border-border/70">
            <div className="relative mx-auto px-12">
              {/* Left Arrow Button */}
              <button
                onClick={() => scroll("left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>

              {/* Tab Container */}
              <div
                ref={scrollRef}
                className="flex items-center gap-2 overflow-x-auto cursor-pointer py-1 scrollbar-none snap-x snap-mandatory scroll-smooth w-full"
              >
                {faqSections.map((section, idx) => (
                  <Link
                    key={section.slug}
                    href={`#${section.slug}`}
                    onClick={(e) => {
                      setActiveIdx(idx);
                      handleScrollToSection(e, section.slug);
                      scrollRef.current?.children[idx]?.scrollIntoView({
                        behavior: "smooth",
                        block: "nearest",
                        inline: "center",
                      });
                    }}
                    className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border cursor-pointer snap-start flex items-center gap-1.5 ${
                      activeIdx === idx
                        ? "bg-brand text-white border-brand shadow-sm"
                        : "bg-surface border-border text-muted hover:text-main hover:bg-bg"
                    }`}
                  >
                    <SectionIcon
                      name={section.icon}
                      className={`w-3.5 h-3.5 ${
                        activeIdx === idx ? "text-white" : "text-brand"
                      }`}
                    />
                    {section.name}
                  </Link>
                ))}
              </div>

              {/* Right Arrow Button */}
              <button
                onClick={() => scroll("right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full border border-border bg-surface hover:bg-bg text-main shadow-xs transition-all cursor-pointer flex items-center justify-center size-8"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        )}

        {/* FAQ Content Area */}
        <div className="max-w-5xl mx-auto space-y-16 pb-24">
          {filteredSections.length > 0 ? (
            filteredSections.map((section, sidx) => (
              <motion.section
                key={section.slug}
                id={section.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: sidx * 0.05 }}
                className="scroll-mt-36"
              >
                {/* Section Title */}
                <div className="flex items-center gap-3.5 mb-6 border-b border-border/60 pb-3">
                  <div className="p-2 rounded-xl bg-brand/5 text-brand border border-brand/10">
                    <SectionIcon name={section.icon} className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-serif text-main font-bold">
                    {section.name}
                  </h2>
                </div>

                {/* Section FAQs Accordion */}
                <FaqAccordion faqs={section.faqs} />
              </motion.section>
            ))
          ) : (
            <div className="text-center py-20 border border-dashed border-border rounded-2xl bg-surface">
              <HelpCircle className="w-10 h-10 text-red-600 mx-auto mb-2" />
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-red-600 mb-1.5">
                No matches found!
              </h3>
              <p className="text-md text-muted max-w-md mx-auto">
                We couldn't find any FAQs matching {searchQuery}. Try searching
                for keywords like "CRM", "pricing", "setup", or "SLA".
              </p>
            </div>
          )}
        </div>
      </div>

      <TestimonialsSection className="bg-surface" />
    </main>
  );
}
