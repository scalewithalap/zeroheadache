"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface IndustryItem {
  id: string;
  name: string;
  image: string;
  tagline: string;
  questions: string[];
  integration: string;
  outcome: string;
  solutionStatement: string;
}

export default function IndustryCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);

  const industries: IndustryItem[] = [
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
      solutionStatement:
        "Late-night inquiries on social media are the highest intent, yet they get missed the most. We solve this by deploying an AI agent that automatically engages prospects 24/7, answering pricing queries, qualifying their treatment interests, and booking them directly into Mindbody or Boulevard before they click away.",
    },
    {
      id: "home-healthcare",
      name: "Home Healthcare",
      image:
        "https://images.pexels.com/photos/7173200/pexels-photo-7173200.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Instantly qualify patient needs and match them with available care providers.",
      questions: [
        "What type of in-home care is required?",
        "Is this for a senior, post-surgery, or specialized care?",
        "Are you looking for part-time or 24/7 assistance?",
      ],
      integration: "ClearCare / AxisCare",
      outcome:
        "Schedules initial assessments and matches patients with appropriate caregivers.",
      solutionStatement:
        "When families seek home care, speed and empathy are everything. SWA ensures that every inbound message or call is handled instantly, capturing patient requirements (care types, schedules, urgency) and scheduling assessments directly to ClearCare or AxisCare, keeping you ahead of competitors.",
    },
    {
      id: "ev-charger",
      name: "EV Charger Installation",
      image:
        "https://images.pexels.com/photos/19129598/pexels-photo-19129598.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Capture the surging demand for residential and commercial EV charging setups.",
      questions: [
        "Is this for a residential home or a commercial property?",
        "Do you already have the EV charger equipment?",
        "What is the make and model of your electric vehicle?",
      ],
      integration: "ServiceTitan / Housecall Pro",
      outcome:
        "Dispatches electricians for site evaluations and installation quotes.",
      solutionStatement:
        "Residential installation leads are highly time-sensitive. We solve the follow-up bottleneck by instantly qualifying the home ownership, panel specs, and charger availability, then scheduling site visits directly on your calendar, allowing your electricians to focus on jobs, not dispatching.",
    },
    {
      id: "pest-control",
      name: "Pest Control",
      image:
        "https://images.pexels.com/photos/6319808/pexels-photo-6319808.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Respond immediately to pest emergencies and secure recurring service plans.",
      questions: [
        "What type of pest issue are you experiencing?",
        "Is this a residential or commercial property?",
        "Do you need a one-time treatment or a recurring plan?",
      ],
      integration: "PestPac / GorillaDesk",
      outcome:
        "Books emergency treatments and schedules routine property inspections.",
      solutionStatement:
        "Pest infestations are active emergencies. If you don't respond in minutes, the homeowner calls someone else. SWA captures wasp, rodent, or termite queries instantly, qualifies the location/urgency, and books an inspection in PestPac, locking in recurring service contracts 24/7.",
    },
    {
      id: "hvac",
      name: "HVAC Services",
      image:
        "https://images.pexels.com/photos/32497161/pexels-photo-32497161.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Lock in high-value emergency repairs and system installs immediately.",
      questions: [
        "Are you experiencing an active loss of heat or cooling?",
        "Do you own the property where service is requested?",
        "What is the age and brand of the current system?",
      ],
      integration: "ServiceTitan / Housecall Pro",
      outcome:
        "Dispatches emergency technicians and schedules maintenance calls on open routes.",
      solutionStatement:
        "No heat or cooling in peak seasons is an emergency. We immediately capture these urgent service calls, screen for homeowner status and system type, and route emergency dispatches straight to ServiceTitan or Housecall Pro, filling open technician routes without front-desk delays.",
    },
    {
      id: "solar",
      name: "Solar Installation",
      image:
        "https://images.pexels.com/photos/9875679/pexels-photo-9875679.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Qualify high-ticket solar leads before they shop around with competitors.",
      questions: [
        "Do you own the home you are inquiring about?",
        "What is your average monthly electricity bill?",
        "Is your roof heavily shaded by trees?",
      ],
      integration: "HubSpot / Aurora",
      outcome:
        "Schedules free site evaluations and syncs lead data for proposal generation.",
      solutionStatement:
        "Solar leads are expensive to acquire and require extensive qualification (home ownership, shade, electricity bills). SWA filters out non-qualifying prospects instantly by running through these checks, booking qualified consultations on HubSpot so your sales reps only speak to high-intent homeowners.",
    },
    {
      id: "electrical",
      name: "Electrical Services",
      image:
        "https://images.pexels.com/photos/2228580/pexels-photo-2228580.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Book emergency electrical repairs and high-value residential upgrades 24/7.",
      questions: [
        "Are you experiencing a complete power outage or a specific issue?",
        "Is this a residential or commercial property?",
        "Do you own the property?",
      ],
      integration: "ServiceTitan / Jobber",
      outcome:
        "Dispatches licensed electricians for urgent repairs or home upgrades.",
      solutionStatement:
        "Power outages and panel upgrades can't wait for business hours. We solve the phone babysitting problem by instantly answering emergency calls and panel inquiries, qualifying the scope of work and property details, and booking the job into Jobber.",
    },
    {
      id: "roofing",
      name: "Roofing & Exteriors",
      image:
        "https://images.pexels.com/photos/15964928/pexels-photo-15964928.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Capture storms, leaks, and roof inspections before competitors answer.",
      questions: [
        "Is there active interior water damage or leaking?",
        "What is the roof material (shingle, metal, tile)?",
        "Have you filed an insurance claim yet?",
      ],
      integration: "AccuLynx / Jobber",
      outcome:
        "Schedules inspectors for free evaluations and tags insurance emergencies.",
      solutionStatement:
        "Storm leaks require rapid response to secure insurance cases before competitors do. SWA instantly responds to storm damage leads, qualifies the damage extent and insurance status, and schedules inspectors via AccuLynx to lock in high-ticket roof replacements.",
    },
    {
      id: "plumbing",
      name: "Plumbing Services",
      image:
        "https://images.pexels.com/photos/2581698/pexels-photo-2581698.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tagline:
        "Turn after-hours pipe bursts and leaks into instantly dispatched jobs.",
      questions: [
        "Are you dealing with an active water leak or flood?",
        "Is this a residential or commercial property?",
        "Is the issue localized to one room or the entire property?",
      ],
      integration: "ServiceTitan / Housecall Pro",
      outcome:
        "Dispatches emergency plumbers and schedules non-urgent maintenance.",
      solutionStatement:
        "A burst pipe or backed-up sewer line is a high-ticket emergency. We handle late-night plumbing crises instantly, guide callers through water shut-off instructions to limit damage, qualify the job, and dispatch emergency plumbers immediately in Housecall Pro.",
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
      solutionStatement:
        "Legal leads (especially personal injury) are won by the firm that answers first. We solve the intake bottleneck by qualifying case details, accident timelines, and checking for existing counsel 24/7, sending qualified cases straight to Clio for immediate consultation.",
    },
  ];

  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="py-24 bg-surface border-y border-border"
      id="industries"
    >
      <div className="mx-auto max-w-7xl px-2 w-full">
        {/* Header */}
        <div className="text-center mb-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Built For Local Service Leaders
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="italic text-4xl md:text-5xl lg:text-6xl mb-2 font-serif text-main leading-tight"
          >
            Tailored qualification rules{" "}
            <span className="text-gradient">for your specific industry</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-muted max-w-4xl mx-auto leading-snug font-medium px-6"
          >
            We configure specialized agent scripts mapping to your operating
            vertical. If you run a local-service business with a{" "}
            <span className="font-semibold text-main">
              $100+ average service value
            </span>
            , Scale with Alap is engineered for you.
          </motion.p>
        </div>

        {/* Horizontal Tabs Selector Wrapper */}
        <div className="relative max-w-7xl mx-auto mb-6">
          {/* Tab Container */}
          <div
            ref={scrollRef}
            className="flex items-center gap-2 overflow-x-auto cursor-pointer pb-4 sleek-scrollbar snap-x snap-mandatory scroll-smooth w-full"
          >
            {industries.map((ind, idx) => (
              <button
                key={ind.id}
                onClick={() => {
                  setActiveIdx(idx);
                  scrollRef.current?.children[idx]?.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "center",
                  });
                }}
                className={`shrink-0 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-200 border cursor-pointer snap-start ${
                  activeIdx === idx
                    ? "bg-brand text-white border-brand shadow-sm"
                    : "bg-surface border-border text-muted hover:text-main hover:bg-surface-2"
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>
        </div>

        {/* Detailed Showcase Card */}
        <div className="max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-surface-2 border border-border rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 h-full animate-fade-in-up"
            >
              {/* Image side (md:col-span-6) */}
              <div className="relative min-h-[350px] md:min-h-full w-full bg-surface-3 md:col-span-6">
                <Image
                  src={industries[activeIdx].image}
                  alt={industries[activeIdx].name}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent md:bg-linear-to-r md:from-transparent md:to-black/30" />
                <div className="absolute bottom-6 left-6 md:hidden">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand bg-brand/10 backdrop-blur-md px-2.5 py-1 rounded-md border border-brand/20">
                    Playbook Specs
                  </span>
                  <h3 className="text-2xl font-serif text-white font-semibold mt-1">
                    {industries[activeIdx].name}
                  </h3>
                </div>
              </div>

              {/* Details side (md:col-span-6) */}
              <div className="p-8 md:p-12 flex flex-col justify-between h-full md:col-span-6">
                <div>
                  <span className="hidden md:inline-block text-[10px] font-sans font-bold uppercase tracking-wider text-brand bg-brand/10 px-2.5 py-1 rounded-md border border-brand/20 mb-4 animate-fade-in-up">
                    Playbook Specs
                  </span>
                  <h3 className="hidden md:block text-3xl font-serif text-main mb-3 animate-fade-in-up">
                    {industries[activeIdx].name}
                  </h3>
                  <p className="text-base text-main leading-relaxed font-semibold mb-6 animate-fade-in-up">
                    {industries[activeIdx].tagline}
                  </p>

                  {/* How We Solve Your Lead Capture Problem */}
                  <div className="space-y-2 mb-6 animate-fade-in-up">
                    <div className="text-[11px] font-sans font-bold uppercase tracking-widest text-brand">
                      How We Solve Your Lead Capture
                    </div>
                    <p className="text-sm text-muted leading-relaxed font-medium">
                      {industries[activeIdx].solutionStatement}
                    </p>
                  </div>

                  {/* Checklists */}
                  <div className="space-y-3 animate-fade-in-up">
                    <div className="text-[11px] font-sans font-bold uppercase tracking-widest text-muted">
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

                {/* Outcome Footer */}
                <div className="border-t border-border pt-6 mt-8 animate-fade-in-up">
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
    </section>
  );
}
