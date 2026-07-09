"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Briefcase,
  TrendingUp,
  Activity,
} from "lucide-react";
import FaqAccordion from "@/components/faq/accordion";
import { homeFaqs } from "@/lib/faqs";

// Sample timeline data
const timelineData = [
  {
    year: "2018",
    title: "Operating Business",
    description: "Started our first local service business and felt firsthand what a missed call actually costs when paying for inbound marketing.",
    badge: "The Problem",
    image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    year: "2023",
    title: "AI & Automation",
    description: "Built custom AI systems and automations for regional service businesses, noticing the same universal leak: leads that ring through to no one.",
    badge: "The Insight",
    image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    year: "2024",
    title: "Zero Headache",
    description: "Founded Zero Headache to fix this exact issue. We built a system to ensure every single ring gets answered, qualified, booked, and logged — 24/7.",
    badge: "The Solution",
    image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

// Visual Journey Images
const galleryImages = [
  "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg?auto=compress&cs=tinysrgb&w=800",
];

// Team Members
const teamMembers = [
  {
    name: "Alap Putatunda",
    role: "Founder, Zero Headache",
    image: "/alap.webp",
    bgColor: "bg-purple-900/40",
  },
  {
    name: "Sarah Chen",
    role: "Head of Engineering",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600",
    bgColor: "bg-amber-700/40",
  },
  {
    name: "Marcus Johnson",
    role: "Head of Operations",
    image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=600",
    bgColor: "bg-teal-900/40",
  },
];

export default function AboutPage() {
  const [activeYear, setActiveYear] = useState("2024");
  const activeTimelineItem = timelineData.find((t) => t.year === activeYear) || timelineData[2];

  return (
    <main className="min-h-screen bg-bg relative overflow-hidden flex flex-col pt-32 pb-24">
      {/* SECTION 1: Hero with Stats Strip */}
      <section className="relative z-10 pt-10 md:pt-20 pb-16">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[400px] rounded-full bg-brand/10 filter blur-[120px] pointer-events-none" />
        
        <div className="mx-auto max-w-7xl px-4 relative z-10">
          <div className="text-center mx-auto mb-16 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
              className="flex items-center justify-center gap-3 mb-4 md:mb-6"
            >
              <div className="h-px w-8 bg-brand/30" />
              <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
                Our Story & Mission
              </p>
              <div className="h-px w-8 bg-brand/30" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.15 }}
              className="italic text-4xl sm:text-5xl md:text-7xl font-serif text-main mx-auto mb-4 leading-none tracking-tight"
            >
              We ran local service businesses. <br />
              <span className="text-gradient-underline">
                Now we fix their biggest leak.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.2 }}
              className="text-lg md:text-xl text-muted font-medium mx-auto max-w-4xl"
            >
              We built Zero Headache because we were tired of paying for leads
              that went straight to voicemail. We answer your phones the second
              they ring and put the job directly on your calendar.
            </motion.p>
          </div>

          {/* Stats Strip */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 border-y border-border/60 py-8 gap-y-8"
          >
            <div className="text-center md:border-r border-border/60 px-4">
              <div className="text-3xl md:text-4xl font-serif font-bold text-main mb-1">
                $4.2M+
              </div>
              <p className="text-sm text-muted font-medium uppercase tracking-wider">
                Recovered Revenue
              </p>
            </div>
            <div className="text-center md:border-r border-border/60 px-4">
              <div className="text-3xl md:text-4xl font-serif font-bold text-main mb-1">
                15,000+
              </div>
              <p className="text-sm text-muted font-medium uppercase tracking-wider">
                Calls Answered
              </p>
            </div>
            <div className="text-center md:border-r border-border/60 px-4">
              <div className="text-3xl md:text-4xl font-serif font-bold text-main mb-1">
                99.9%
              </div>
              <p className="text-sm text-muted font-medium uppercase tracking-wider">
                Uptime SLA
              </p>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl md:text-4xl font-serif font-bold text-main mb-1">
                6+ Yrs
              </div>
              <p className="text-sm text-muted font-medium uppercase tracking-wider">
                Operating Exp
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: Features 4-card grid */}
      <section className="relative z-10 py-16 bg-surface-2/20 border-y border-border/40">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <span className="text-brand font-semibold text-sm uppercase tracking-wider block mb-2">
              Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-main leading-tight">
              We help local service businesses grow with intelligent innovation
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-surface/50 border border-border/80 rounded-3xl p-6 text-center hover:border-brand/40 transition-all duration-300 shadow-sm flex flex-col items-center">
              <div className="bg-brand/10 w-12 h-12 rounded-xl flex items-center justify-center text-brand mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-main mb-2">Persistent Coverage</h3>
              <p className="text-sm text-muted font-medium leading-relaxed">
                24/7/365 active monitoring ensuring your inbound lines are never down.
              </p>
            </div>
            <div className="bg-surface/50 border border-border/80 rounded-3xl p-6 text-center hover:border-brand/40 transition-all duration-300 shadow-sm flex flex-col items-center">
              <div className="bg-brand/10 w-12 h-12 rounded-xl flex items-center justify-center text-brand mb-4">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-main mb-2">CRM Integration</h3>
              <p className="text-sm text-muted font-medium leading-relaxed">
                Direct syncing with your booking software and customer databases.
              </p>
            </div>
            <div className="bg-surface/50 border border-border/80 rounded-3xl p-6 text-center hover:border-brand/40 transition-all duration-300 shadow-sm flex flex-col items-center">
              <div className="bg-brand/10 w-12 h-12 rounded-xl flex items-center justify-center text-brand mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-main mb-2">Outcome Aligned</h3>
              <p className="text-sm text-muted font-medium leading-relaxed">
                Pricing directly tied to successfully booked appointments.
              </p>
            </div>
            <div className="bg-surface/50 border border-border/80 rounded-3xl p-6 text-center hover:border-brand/40 transition-all duration-300 shadow-sm flex flex-col items-center">
              <div className="bg-brand/10 w-12 h-12 rounded-xl flex items-center justify-center text-brand mb-4">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-main mb-2">Strict SLAs</h3>
              <p className="text-sm text-muted font-medium leading-relaxed">
                Our AI receptionist answers and qualifies every lead in under 60 seconds.
              </p>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 border border-border bg-surface/40 hover:bg-surface-2/80 text-main font-semibold px-8 py-3 rounded-full transition-all duration-200"
            >
              View our pricing & integrations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: Large Quote & Team Photo */}
      <section className="relative z-10 py-20 bg-surface-2/10">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-serif text-main leading-tight italic mb-8 max-w-3xl mx-auto">
            "Our greatest goal is to see local service businesses capture every dollar they deserve."
          </h2>
          <p className="text-sm font-semibold uppercase tracking-widest text-muted mb-12">
            The Zero Headache Team
          </p>
          
          <div className="relative w-full aspect-21/9 rounded-4xl overflow-hidden shadow-lg border border-border/50">
            <Image
              src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Team Meeting"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 4: Timeline Story Section */}
      <section className="relative z-10 py-24 bg-bg border-t border-border/40">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            {/* Left side timeline navigation */}
            <div className="md:col-span-3 space-y-2 relative border-l-2 border-border ml-2 md:ml-0 md:sticky md:top-32">
              <div className="mb-6 pl-6">
                <span className="text-brand font-semibold text-sm uppercase tracking-wider block mb-2">
                  Our Story
                </span>
                <h2 className="text-3xl font-serif text-main leading-tight">
                  The passion behind our solutions
                </h2>
              </div>
              
              {timelineData.map((item) => (
                <button
                  key={item.year}
                  onClick={() => setActiveYear(item.year)}
                  className={`w-full text-left pl-6 py-3 relative transition-colors ${
                    activeYear === item.year ? "text-brand font-bold" : "text-muted hover:text-main font-medium"
                  }`}
                >
                  {/* Indicator dot */}
                  <span 
                    className={`absolute left-[-5px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-colors ${
                      activeYear === item.year ? "bg-brand" : "bg-border"
                    }`}
                  />
                  <span className="text-xl font-serif">{item.year}</span>
                </button>
              ))}
            </div>

            {/* Right side content */}
            <div className="md:col-span-9">
              <motion.div
                key={activeYear}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col lg:flex-row gap-10 items-center bg-surface/30 p-8 md:p-12 rounded-4xl border border-border/60"
              >
                <div className="flex-1 space-y-6">
                  <span className="inline-flex items-center gap-1.5 bg-brand/10 px-4 py-1.5 rounded-full text-xs font-sans font-bold uppercase tracking-widest text-brand border border-brand/20">
                    {activeTimelineItem.badge}
                  </span>
                  <h3 className="text-4xl md:text-5xl font-serif text-main leading-none">
                    {activeTimelineItem.title} <br/>
                    <span className="text-brand">{activeTimelineItem.year}</span>
                  </h3>
                  <p className="text-lg text-muted font-medium leading-relaxed">
                    {activeTimelineItem.description}
                  </p>
                </div>
                <div className="flex-1 w-full">
                  <div className="relative aspect-square md:aspect-4/5 rounded-3xl overflow-hidden shadow-md border border-border/40">
                    <Image
                      src={activeTimelineItem.image}
                      alt={`${activeTimelineItem.title} in ${activeTimelineItem.year}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Visual Journey Image Gallery */}
      <section className="relative z-10 py-24 bg-surface-2/30 border-y border-border/40 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 mb-12">
          <span className="text-brand font-semibold text-sm uppercase tracking-wider block mb-2">
            Inside Look
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-main leading-tight max-w-xl">
            Visual journey through our innovation and creations
          </h2>
        </div>

        {/* Horizontal scroll container */}
        <div className="flex gap-6 overflow-x-auto pb-8 px-4 md:px-8 snap-x snap-mandatory w-full" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          {galleryImages.map((src, idx) => (
            <div key={idx} className="relative w-[300px] md:w-[400px] lg:w-[450px] aspect-4/5 shrink-0 rounded-3xl overflow-hidden snap-center border border-border/60 shadow-sm">
              <Image
                src={src}
                alt={`Gallery image ${idx + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-2 mt-4">
          {galleryImages.map((_, idx) => (
            <div key={idx} className={`h-1.5 rounded-full transition-all ${idx === 0 ? "w-8 bg-brand" : "w-2 bg-border"}`} />
          ))}
        </div>
      </section>

      {/* SECTION 6: Team Grid */}
      <section className="relative z-10 py-24 bg-bg">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 max-w-2xl">
            <span className="text-brand font-semibold text-sm uppercase tracking-wider block mb-2">
              Our People
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-main leading-tight">
              The team behind our intelligent solutions and vision
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="group relative rounded-3xl overflow-hidden aspect-4/5 shadow-sm border border-border/60">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Gradient overlay mimicking the reference */}
                <div className={`absolute inset-0 bg-linear-to-t from-bg via-transparent to-transparent opacity-90`} />
                <div className={`absolute inset-0 ${member.bgColor} mix-blend-multiply opacity-50`} />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <h3 className="font-serif text-2xl font-bold mb-1 drop-shadow-md">{member.name}</h3>
                  <p className="text-sm font-semibold uppercase tracking-wider opacity-90 drop-shadow-md">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FAQ Integration */}
      <section className="relative z-10 py-24 bg-surface-2/20 border-t border-border/40" id="faq">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-32">
              <span className="text-brand font-semibold text-sm uppercase tracking-wider block mb-2">
                FAQs
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-main leading-tight mb-4">
                Frequently asked questions
              </h2>
              <p className="text-muted font-medium mb-6">
                Can't find the answer you're looking for?
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-6 py-3 rounded-full hover:bg-brand/90 transition-all duration-200 text-sm"
              >
                Contact Us
              </Link>
            </div>
            
            <div className="lg:col-span-8">
              <div className="bg-surface/50 border border-border rounded-3xl p-6 md:p-8 shadow-sm">
                <FaqAccordion faqs={homeFaqs.slice(0, 5)} />
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
