"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence, useInView } from "motion/react";

interface IndustryItem {
  id: string;
  name: string;
  image: string;
  tagline: string;
  questions: string[];
  integration: string;
  outcome: string;
}

export default function IndustryCarousel() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });
  const [activeIdx, setActiveIdx] = useState(0);

  const industries: IndustryItem[] = [
    {
      id: "hvac",
      name: "HVAC & Plumbing",
      image:
        "https://images.pexels.com/photos/32497161/pexels-photo-32497161.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Lock in high-value emergency repairs and system installs immediately.",
      questions: [
        "Are you experiencing an active leak or loss of heat/cooling?",
        "Do you own the property where service is requested?",
        "What is the age and brand of the current system?",
      ],
      integration: "Housecall Pro / ServiceTitan",
      outcome:
        "Dispatches emergency technicians and schedules maintenance calls on open routes.",
    },
    {
      id: "roofing",
      name: "Roofing & Contractors",
      image:
        "https://images.pexels.com/photos/15964928/pexels-photo-15964928.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Capture storms, leaks, and roof inspections before competitors answer.",
      questions: [
        "Is there active interior water damage or leaking?",
        "What is the roof material (shingle, metal, tile)?",
        "Have you filed an insurance claim yet?",
      ],
      integration: "Jobber / HubSpot",
      outcome:
        "Schedules inspectors for free evaluations and tags insurance emergencies.",
    },
    {
      id: "dental",
      name: "Dental & Orthodontics",
      image:
        "https://images.pexels.com/photos/5622241/pexels-photo-5622241.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline: "Book emergency patient slots and cosmetic consultations 24/7.",
      questions: [
        "Are you experiencing severe pain, swelling, or bleeding?",
        "Do you have private dental insurance (e.g. Delta)?",
        "When was your last dental cleaning?",
      ],
      integration: "Dentrix / Open Dental",
      outcome:
        "Instantly books dental cleanings or forwards clinical emergencies.",
    },
    {
      id: "medspa",
      name: "Med Spas & Aesthetics",
      image:
        "https://images.pexels.com/photos/7446664/pexels-photo-7446664.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Convert late-night social media scrolls into high-ticket bookings.",
      questions: [
        "Which treatment are you interested in (botox, filler, laser)?",
        "Are you a new patient or returning?",
        "Do you want to book a consultation first?",
      ],
      integration: "Mindbody / Boulevard",
      outcome:
        "Fills consultation calendars and collects contact info for treatment plans.",
    },
    {
      id: "law",
      name: "Law Firms",
      image:
        "https://images.pexels.com/photos/8112231/pexels-photo-8112231.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline: "Qualify personal injury, family, or immigration case leads.",
      questions: [
        "When did the incident occur and in what county?",
        "Have you already retained legal counsel for this case?",
        "Is there an active court date scheduled?",
      ],
      integration: "Clio / Filevine",
      outcome:
        "Secures consultation appointments and logs initial intakes securely.",
    },
    {
      id: "salon",
      name: "Salons & Spas",
      image:
        "https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Handle high-frequency booking requests without front desk bottlenecks.",
      questions: [
        "Which stylist or service level do you request?",
        "Do you require coloring, styling, or treatments?",
      ],
      integration: "Boulevard / Fresha",
      outcome: "Books styling slots and syncs client records with history.",
    },
    {
      id: "gyms",
      name: "Gyms & Fitness",
      image:
        "https://images.pexels.com/photos/2247179/pexels-photo-2247179.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline: "Convert class inquiries and membership leads instantly.",
      questions: [
        "Have you visited our location before?",
        "Are you interested in group classes or personal training?",
      ],
      integration: "Mindbody / Zen Planner",
      outcome: "Registers visitors for free trial passes or trial classes.",
    },
  ];

  return (
    <section
      className="py-24 bg-surface border-y border-border"
      id="industries"
    >
      <div className="mx-auto max-w-7xl px-2 w-full">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Built For Local Service Leaders
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="italic text-4xl md:text-6xl font-serif text-main mb-2 leading-tight"
          >
            Tailored qualification rules <span className="text-gradient">for your specific industry</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-muted leading-normal font-medium mx-auto"
          >
            We configure specialized agent scripts mapping to your operating vertical. If you run a local-service business with a <span className="font-semibold text-main">$100+ average service value</span>, Scale with Alap is engineered for you.
          </motion.p>
        </div>

        {/* Dynamic Selector & Detail Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Button list selector */}
          <div className="lg:col-span-4 flex flex-col justify-start gap-2 border-r border-border/40 pr-0 lg:pr-8">
            {industries.map((ind, idx) => (
              <button
                key={ind.id}
                onClick={() => setActiveIdx(idx)}
                className={`w-full text-left px-5 py-4 rounded-xl font-semibold transition-all duration-200 border cursor-pointer ${
                  activeIdx === idx
                    ? "bg-brand text-white border-brand shadow-sm"
                    : "bg-transparent text-muted hover:text-main border-transparent hover:bg-surface-2"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span>{ind.name}</span>
                  {activeIdx === idx && (
                    <ArrowRight className="w-4 h-4 text-white" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Right: Detailed Showcase Card */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-surface-2 border border-border rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 h-full"
              >
                {/* Photo half */}
                <div className="relative min-h-[300px] md:min-h-full w-full bg-surface-2">
                  <Image
                    src={industries[activeIdx].image}
                    alt={industries[activeIdx].name}
                    fill
                    sizes="(max-w-768px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent md:bg-linear-to-r md:from-transparent md:to-black/10" />
                </div>

                {/* Detail half */}
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-sm font-sans uppercase tracking-widest text-brand bg-brand/10 px-2.5 py-1 rounded-md">
                      Industry Playbook
                    </span>
                    <h3 className="text-3xl font-serif text-main mt-4 mb-2">
                      {industries[activeIdx].name}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed font-medium mb-6">
                      {industries[activeIdx].tagline}
                    </p>

                    {/* Checklists */}
                    <div className="space-y-3 mb-6">
                      <div className="text-sm font-sans uppercase tracking-wider text-muted">
                        Approved Qualification Checks
                      </div>
                      <div className="space-y-2">
                        {industries[activeIdx].questions.map((q, qidx) => (
                          <div
                            key={qidx}
                            className="flex items-start gap-2 text-sm font-medium text-main leading-relaxed"
                          >
                            <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                            <span>{q}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions & Integration footer */}
                  <div className="border-t border-border/80 pt-6">
                    <div className="flex justify-between items-center text-sm font-sans text-muted mb-2">
                      <span>Preferred Integration:</span>
                      <span className="text-brand font-semibold">
                        {industries[activeIdx].integration}
                      </span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed font-medium">
                      <span className="font-semibold text-main">Outcome:</span>{" "}
                      {industries[activeIdx].outcome}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
