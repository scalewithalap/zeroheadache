"use client";

import React, { useState } from "react";
import {
  Phone,
  MessageSquare,
  Globe,
  MessageCircle,
  Mail,
  Share2,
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
      name: "Phone/voice",
      icon: <Phone className="w-6 h-6 text-brand" />,
      description:
        "Answered in a warm, natural assistant voice in under 60 seconds.",
      demoMessage: "[Incoming Call] 'Need emergency plumbing repair.'",
      demoReply: "'I can schedule our plumber for 2 PM today. Does that work?'",
      accent: "bg-brand/10 border-brand/20",
    },
    {
      name: "SMS/text",
      icon: <MessageSquare className="w-6 h-6 text-accent-ember" />,
      description:
        "Instant text messages qualifying and scheduling leads in seconds.",
      demoMessage: "'How much for a new furnace installation?'",
      demoReply:
        "'I'd love to help. Do you own the property? I can book an estimator.'",
      accent: "bg-accent-ember/10 border-accent-ember/20",
    },
    {
      name: "Email",
      icon: <Mail className="w-6 h-6 text-yellow-500" />,
      description:
        "Scan incoming emails and respond with appointment links immediately.",
      demoMessage: "'Requesting quote on hot water heater.'",
      demoReply:
        "'I'd love to get you a quote. Tap this link to choose a site visit.'",
      accent: "bg-yellow-500/10 border-yellow-500/20",
    },
    {
      name: "Website AI Chat",
      icon: <MessageCircle className="w-6 h-6 text-emerald-500" />,
      description:
        "Engage website visitors immediately before they bounce to competitors.",
      demoMessage: "'Do you offer teeth cleaning slots on Saturdays?'",
      demoReply:
        "'Yes! We have two open slots this Saturday. Shall I reserve one?'",
      accent: "bg-emerald-500/10 border-emerald-500/20",
    },
    {
      name: "Website contact form",
      icon: <Globe className="w-6 h-6 text-accent-lilac" />,
      description:
        "Auto-follow up via text/email within seconds of submission.",
      demoMessage: "[Form Sent] 'Requesting roof inspection.'",
      demoReply:
        "'Thanks! I texted you to pick a time. Click here to confirm: cal.com'",
      accent: "bg-accent-lilac/10 border-accent-lilac/20",
    },
    {
      name: "Facebook Leads Form",
      icon: (
        <svg className="w-6 h-6 text-blue-600 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      description:
        "Capture leads from Facebook ads and instantly trigger qualify workflows.",
      demoMessage: "[Ad Lead] 'Requesting custom deck estimate.'",
      demoReply:
        "'Thanks for your interest! Let's book your deck consult. Texting link...'",
      accent: "bg-blue-600/10 border-blue-600/20",
    },
    {
      name: "Instagram Lead Form",
      icon: (
        <svg className="w-6 h-6 text-pink-600 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
      description:
        "Synchronize Instagram ad leads to qualify and book automatically.",
      demoMessage: "[IG Ad Lead] 'Need kitchen remodel pricing.'",
      demoReply:
        "'Awesome! We'd love to chat. Can you confirm your phone number?'",
      accent: "bg-pink-600/10 border-pink-600/20",
    },
    {
      name: "Messenger DMs",
      icon: (
        <svg className="w-6 h-6 text-blue-500 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.3 2.246.464 3.443.464 6.627 0 12-4.975 12-11.111C24 4.974 18.627 0 12 0zm1.293 14.192l-3.07-3.27-5.99 3.27 6.58-6.98 3.07 3.27 5.99-3.27-6.58 6.98z" />
        </svg>
      ),
      description:
        "Instantly handle chats from Facebook pages and Click-to-Messenger ads.",
      demoMessage: "'Hi, do you have any appointments left this week?'",
      demoReply:
        "'Yes, we have openings on Thursday. Tap here to lock in your time.'",
      accent: "bg-blue-500/10 border-blue-500/20",
    },
    {
      name: "Instagram DMs",
      icon: <Share2 className="w-6 h-6 text-pink-500" />,
      description:
        "Turn social media DMs and comments into booked calendar entries.",
      demoMessage: "'Saw your portfolio! Do you do cabinet refinishing?'",
      demoReply: "'Yes! I can book a virtual consultation. What's your email?'",
      accent: "bg-pink-500/10 border-pink-500/20",
    },
    {
      name: "WhatsApp DMs",
      icon: (
        <svg
          className="w-6 h-6 text-[#25D366] fill-current"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
      description:
        "Direct messaging for international or mobile-first customer demographics.",
      demoMessage: "'Hi, I need to schedule teeth cleaning.'",
      demoReply: "'We have openings tomorrow. Do you have insurance?'",
      accent: "bg-[#25D366]/10 border-[#25D366]/20",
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
      <div className="mx-auto max-w-7xl px-2 w-full relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-text-main mb-6 leading-tight">
            We answer customers{" "}
            <span className="italic text-brand">wherever they reach you</span> —
            and log every lead in your CRM.
          </h2>
          <p className="text-base md:text-lg text-text-muted font-medium leading-relaxed">
            From phone calls to social media DMs, Scale with Alap operates
            across 10 channels simultaneously. Every lead is answered, qualified
            according to your exact rules, and scheduled in under 60 seconds.
          </p>
          <div className="mt-4 text-sm font-semibold text-brand tracking-wider uppercase">
            SUPPORTED IN 75+ LANGUAGES · SINGLE SHOP TO MULTI-LOCATION GROUPS
          </div>
        </div>

        {/* 10 Channels Grid */}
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
                <span className="text-xs uppercase font-sans tracking-wider text-text-muted px-2 py-0.5 bg-surface-2 dark:bg-bg rounded-md border border-border-color">
                  Channel {idx + 1 < 10 ? "0" : ""}
                  {idx + 1}
                </span>
              </div>

              {/* Channel Meta */}
              <div>
                <h3 className="text-lg font-semibold text-text-main mb-2">
                  {channel.name}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed font-medium">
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
                    <div className="text-xs uppercase font-sans tracking-wider opacity-75 mb-2">
                      Live Qualify Flow
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-xs font-semibold opacity-85">
                          Customer:
                        </div>
                        <div className="text-sm font-medium">
                          {channel.demoMessage}
                        </div>
                      </div>
                      <div className="border-t border-white/20 pt-2">
                        <div className="text-xs font-semibold text-accent-ember">
                          Alap AI:
                        </div>
                        <div className="text-sm font-medium italic">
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
          <div className="text-center text-sm font-sans uppercase tracking-widest text-text-muted mb-8">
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
                <div className="text-xs uppercase font-sans text-brand mt-1">
                  {logo.type}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center text-sm text-text-muted mt-6 italic">
            *We log every contact in your CRM. Your customers experience instant
            answers, while your database remains clean.
          </div>
        </div>
      </div>
    </section>
  );
}
