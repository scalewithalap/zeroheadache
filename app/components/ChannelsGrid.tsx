"use client";

import React, { useState } from "react";
import {
  Phone,
  MessageSquare,
  Globe,
  MessageCircle,
  Mail,
  MapPin,
  Share2,
  Shield,
  Heart,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Channel {
  name: string;
  icon: React.ReactNode;
  description: string;
  demoMessage: string;
  demoReply: string;
  accent: string;
}

export default function ChannelsGrid() {
  const [activeHover, setActiveHover] = useState<number | null>(null);

  const channels: Channel[] = [
    {
      name: "Phone",
      icon: <Phone className="w-6 h-6 text-brand" />,
      description:
        "Answered in a warm, natural assistant voice in under 60 seconds.",
      demoMessage: "[Incoming Call] 'Need emergency plumbing repair.'",
      demoReply: "'I can schedule our plumber for 2 PM today. Does that work?'",
      accent: "bg-brand/10 border-brand/20",
    },
    {
      name: "SMS / Text",
      icon: <MessageSquare className="w-6 h-6 text-accent-ember" />,
      description:
        "Instant text messages qualifying and scheduling leads in seconds.",
      demoMessage: "'How much for a new furnace installation?'",
      demoReply:
        "'I'd love to help. Do you own the property? I can book an estimator.'",
      accent: "bg-accent-ember/10 border-accent-ember/20",
    },
    {
      name: "Web Form",
      icon: <Globe className="w-6 h-6 text-accent-lilac" />,
      description:
        "Auto-follow up via text/email within seconds of submission.",
      demoMessage: "[Form Sent] 'Requesting roof inspection.'",
      demoReply:
        "'Thanks! I texted you to pick a time. Click here to confirm: cal.com'",
      accent: "bg-accent-lilac/10 border-accent-lilac/20",
    },
    {
      name: "Web Chat",
      icon: <MessageCircle className="w-6 h-6 text-emerald-500" />,
      description:
        "Engage website visitors immediately before they bounce to competitors.",
      demoMessage: "'Do you offer teeth cleaning slots on Saturdays?'",
      demoReply:
        "'Yes! We have two open slots this Saturday. Shall I reserve one?'",
      accent: "bg-emerald-500/10 border-emerald-500/20",
    },
    {
      name: "WhatsApp",
      icon: (
        <svg
          className="w-6 h-6 text-[#25D366] fill-current"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
      description:
        "Direct chat for international or mobile-first customer demographics.",
      demoMessage: "'Need to schedule teeth cleaning.'",
      demoReply: "'We have openings tomorrow. Do you own insurance?'",
      accent: "bg-[#25D366]/10 border-[#25D366]/20",
    },
    {
      name: "Social DMs (IG & FB)",
      icon: <Share2 className="w-6 h-6 text-pink-500" />,
      description:
        "Turn social media attention into booked calendar entries automatically.",
      demoMessage: "'Do you do kitchen cabinet refinishing?'",
      demoReply:
        "'Yes, we do! I can book a virtual consultation. What's your email?'",
      accent: "bg-pink-500/10 border-pink-500/20",
    },
    {
      name: "Google Business",
      icon: <MapPin className="w-6 h-6 text-blue-500" />,
      description:
        "Answer chat queries straight from your local search map listing.",
      demoMessage: "'Are you open for walk-ins right now?'",
      demoReply:
        "'We are busy, but I can book a guaranteed slot in 30 mins. Yes?'",
      accent: "bg-blue-500/10 border-blue-500/20",
    },
    {
      name: "Email Inquiries",
      icon: <Mail className="w-6 h-6 text-yellow-500" />,
      description:
        "Scan incoming emails and respond with appointment links immediately.",
      demoMessage: "'Requesting quote on hot water heater.'",
      demoReply:
        "'I'd love to get you a quote. Tap this link to choose a site visit.'",
      accent: "bg-yellow-500/10 border-yellow-500/20",
    },
    {
      name: "Directories (Yelp, Thumbtack, Angi)",
      icon: <Shield className="w-6 h-6 text-red-500" />,
      description:
        "Capture and book leads directly inside directory messaging portals.",
      demoMessage: "'Need drywall patching quote.'",
      demoReply:
        "'We do drywall patching! What is the size of the repair needed?'",
      accent: "bg-red-500/10 border-red-500/20",
    },
  ];

  // Simulated logos
  const integrations = [
    { name: "ServiceTitan", type: "CRM" },
    { name: "Dentrix", type: "CRM" },
    { name: "Housecall Pro", type: "CRM" },
    { name: "Jobber", type: "CRM" },
    { name: "HubSpot", type: "CRM" },
    { name: "Salesforce", type: "CRM" },
  ];

  return (
    <section className="py-24 bg-surface dark:bg-bg border-y border-border-color relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-text-main mb-6 leading-tight">
            We answer customers{" "}
            <span className="italic text-brand">wherever they reach you</span> —
            and log every lead in your CRM.
          </h2>
          <p className="text-base md:text-lg text-text-muted font-light leading-relaxed">
            From phone calls to social media DMs, Scale with Alap operates
            across 9 channels simultaneously. Every lead is answered, qualified
            according to your exact rules, and scheduled in under 60 seconds.
          </p>
          <div className="mt-4 text-xs font-semibold text-brand tracking-wider uppercase">
            SUPPORTED IN 75+ LANGUAGES · SINGLE SHOP TO MULTI-LOCATION GROUPS
          </div>
        </div>

        {/* 9 Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {channels.map((channel, idx) => (
            <div
              key={channel.name}
              onMouseEnter={() => setActiveHover(idx)}
              onMouseLeave={() => setActiveHover(null)}
              className="relative p-8 rounded-2xl border border-border-color bg-surface dark:bg-surface-2 transition-all duration-300 hover:shadow-lg flex flex-col justify-between min-h-[220px] overflow-hidden cursor-pointer"
            >
              {/* Channel Header */}
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`p-3 rounded-xl border border-transparent ${channel.accent}`}
                >
                  {channel.icon}
                </div>
                <span className="text-[10px] uppercase font-sans tracking-wider text-text-muted px-2 py-0.5 bg-surface-2 dark:bg-bg rounded-md border border-border-color">
                  Channel 0{idx + 1}
                </span>
              </div>

              {/* Channel Meta */}
              <div>
                <h3 className="text-lg font-semibold text-text-main mb-2">
                  {channel.name}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed font-light">
                  {channel.description}
                </p>
              </div>

              {/* Hover Simulation Overlay */}
              <AnimatePresence>
                {activeHover === idx && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute inset-0 bg-brand/95 text-white p-6 flex flex-col justify-center rounded-2xl"
                  >
                    <div className="text-[9px] uppercase font-sans tracking-wider opacity-75 mb-2">
                      Live Qualify Flow
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-[10px] font-semibold opacity-85">
                          Customer:
                        </div>
                        <div className="text-xs font-light">
                          {channel.demoMessage}
                        </div>
                      </div>
                      <div className="border-t border-white/20 pt-2">
                        <div className="text-[10px] font-semibold text-accent-ember">
                          Alap AI:
                        </div>
                        <div className="text-xs font-light italic">
                          {channel.demoReply}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* CRM Integrations / Trust Bar */}
        <div className="border-t border-border-color pt-12">
          <div className="text-center text-xs font-sans uppercase tracking-widest text-text-muted mb-8">
            INTEGRATED SECURELY WITH YOUR WORKFLOW AND CRM
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center">
            {integrations.map((logo) => (
              <div
                key={logo.name}
                className="px-6 py-4 rounded-xl border border-border-color bg-surface-2/40 dark:bg-surface-2/20 flex flex-col items-center justify-center w-full max-w-[160px] text-center"
              >
                <div className="text-sm font-semibold text-text-main tracking-tight">
                  {logo.name}
                </div>
                <div className="text-[9px] uppercase font-sans text-brand mt-1">
                  {logo.type}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center text-xs text-text-muted mt-6 italic">
            *We log every contact in your CRM. Your customers experience instant
            answers, while your database remains clean.
          </div>
        </div>
      </div>
    </section>
  );
}
