"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  MessageSquare,
  Globe,
  MessageCircle,
  Mail,
  Share2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import CurvedLoop from "../components/ui/CurvedLoop";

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
  const [hoveredCrm, setHoveredCrm] = useState<string | null>(null);
  const [syncCount, setSyncCount] = useState(8429);

  useEffect(() => {
    const interval = setInterval(() => {
      setSyncCount((prev) => prev + Math.floor(Math.random() * 2) + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const channels: Channel[] = [
    {
      name: "Phone/voice",
      icon: <Phone className="w-6 h-6 text-brand" />,
      description:
        "Answered in a warm, natural assistant voice in under 60 seconds.",
      demoMessage: "[Incoming Call]'Need emergency plumbing repair.'",
      demoReply: "'I can schedule our plumber for 2 PM today. Does that work?'",
      accent: "bg-brand/10 border-brand/20",
    },
    {
      name: "SMS/text",
      icon: <MessageSquare className="w-6 h-6 text-accent" />,
      description:
        "Instant text messages qualifying and scheduling leads in seconds.",
      demoMessage: "'How much for a new furnace installation?'",
      demoReply:
        "'I'd love to help. Do you own the property? I can book an estimator.'",
      accent: "bg-accent/10 border-accent/20",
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
      icon: <Globe className="w-6 h-6 text-accent-2" />,
      description:
        "Auto-follow up via text/email within seconds of submission.",
      demoMessage: "[Form Sent]'Requesting roof inspection.'",
      demoReply:
        "'Thanks! I texted you to pick a time. Click here to confirm: cal.com'",
      accent: "bg-accent-2/10 border-accent-2/20",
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
      demoMessage: "[Ad Lead]'Requesting custom deck estimate.'",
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
      demoMessage: "[IG Ad Lead]'Need kitchen remodel pricing.'",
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

  const integrations = [
    {
      name: "HubSpot",
      type: "CRM",
      color: "#FF7A59",
      bgLight: "rgba(255, 122, 89, 0.06)",
      borderLight: "rgba(255, 122, 89, 0.15)",
      description:
        "Direct contact sync, custom fields mapping & timeline events.",
      stats: "Synced in < 2 sec",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8 fill-current"
          style={{ color: "#FF7A59" }}
        >
          <path d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z" />
        </svg>
      ),
    },
    {
      name: "Salesforce",
      type: "CRM",
      color: "#00A1E0",
      bgLight: "rgba(0, 161, 224, 0.06)",
      borderLight: "rgba(0, 161, 224, 0.15)",
      description:
        "Enterprise leads, task logging, and full pipeline attribution.",
      stats: "OAuth 2.0 Connected",
      icon: (
        <svg
          viewBox="0 0 256 180"
          className="w-10 h-7"
          style={{ color: "#00A1E0" }}
        >
          <path
            d="M106.553203,159.610976 C114.801129,168.204994 126.284107,173.534815 138.983873,173.534815 C155.865892,173.534815 170.594851,164.121105 178.438396,150.146262 C185.254593,153.191874 192.799405,154.885905 200.737669,154.885905 C231.186506,154.885905 255.871995,129.985475 255.871995,99.2706935 C255.871995,68.5522694 231.186506,43.651839 200.737669,43.651839 C197.021731,43.651839 193.389583,44.0234329 189.877657,44.7338328 C182.970383,32.4129469 169.807947,24.0885163 154.700107,24.0885163 C148.375726,24.0885163 142.393793,25.5493901 137.067615,28.1469039 C130.065621,11.6765534 113.751923,0.127999726 94.7387049,0.127999726 C74.9385822,0.127999726 58.0638501,12.6565411 51.5864595,30.2271008 C48.7557888,29.6259931 45.8231119,29.3126885 42.8139304,29.3126885 C19.23958,29.3126885 0.127998772,48.6209959 0.127998772,72.4430755 C0.127998772,88.4070383 8.71473094,102.34545 21.4727861,109.802829 C18.8461277,115.846693 17.3852539,122.517167 17.3852539,129.53009 C17.3852539,156.926028 39.6262381,179.134225 67.0586069,179.134225 C83.1646497,179.134225 97.4782987,171.476477 106.553203,159.610976"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      name: "Zoho CRM",
      type: "CRM",
      color: "#F4B223",
      bgLight: "rgba(244, 178, 35, 0.06)",
      borderLight: "rgba(244, 178, 35, 0.15)",
      description:
        "Qualify leads, create contacts, and map multi-currency deal values.",
      stats: "Real-time Webhook Sync",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6">
          <rect x="2" y="2" width="9" height="9" fill="#E2231A" rx="1.5" />
          <rect x="13" y="2" width="9" height="9" fill="#007CC3" rx="1.5" />
          <rect x="2" y="13" width="9" height="9" fill="#F4B223" rx="1.5" />
          <rect x="13" y="13" width="9" height="9" fill="#009E49" rx="1.5" />
        </svg>
      ),
    },
    {
      name: "Pipedrive",
      type: "CRM",
      color: "#00A343",
      bgLight: "rgba(0, 163, 67, 0.06)",
      borderLight: "rgba(0, 163, 67, 0.15)",
      description:
        "Direct funnel stage pushing, scheduler integrations & activity scheduling.",
      stats: "REST API Live Sync",
      icon: (
        <svg
          viewBox="0 20 80 100"
          className="w-5 h-6 fill-current"
          style={{ color: "#00A343" }}
        >
          <path d="M44.137599,23.6490765 C33.8495827,23.6490765 27.8999812,28.2657157 25.0297111,31.4550794 C24.6886111,28.7074166 22.8762226,25.1423714 15.8027202,25.1423714 L0.442216706,25.1423714 L0.442216706,41.2196565 L6.73763387,41.2196565 C7.8033749,41.2196565 8.14604679,41.5591846 8.14604679,42.6233537 L8.14604679,116.035306 L26.4554149,116.035306 L26.4554149,88.4816559 C26.4554149,87.7381522 26.4412679,87.0433771 26.4224052,86.4209089 C29.2816721,89.0475361 34.7439878,92.6644537 43.2762036,92.6644537 C61.1721648,92.6644537 73.6844046,78.4781516 73.6844046,58.1599089 C73.6844046,37.5194288 61.8040643,23.6490765 44.137599,23.6490765 M40.4185087,76.7160636 C30.56119,76.7160636 26.0828771,67.2784394 26.0828771,58.5340185 C26.0828771,44.7611234 33.6153712,39.8521127 40.6621515,39.8521127 C49.3059715,39.8521127 55.1188186,47.3044405 55.1188186,58.4051236 C55.1188186,71.0635492 47.7293664,76.7160636 40.4185087,76.7160636" />
        </svg>
      ),
    },
    {
      name: "GoHighLevel",
      type: "CRM",
      color: "#1565D8",
      bgLight: "rgba(21, 101, 216, 0.06)",
      borderLight: "rgba(21, 101, 216, 0.15)",
      description:
        "Instant sub-account creation, custom snapshot loading & workflow triggers.",
      stats: "Sub-account Automation Active",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 fill-current"
          style={{ color: "#1565D8" }}
        >
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      name: "Dynamics 365",
      type: "CRM",
      color: "#0078D4",
      bgLight: "rgba(0, 120, 212, 0.06)",
      borderLight: "rgba(0, 120, 212, 0.15)",
      description:
        "Direct contact sync with Microsoft Dataverse, lead scoring & tracking.",
      stats: "Dataverse Secure Connection",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 fill-current"
          style={{ color: "#0078D4" }}
        >
          <path d="M4.59 7.41l4.94 3.54L4.59 24zm0-7.41v6.36l9.53 5.29 4.59-3.52zm0 24l14.82-8.47v-6.7Z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-bg border-b border-border relative overflow-hidden">
      <CurvedLoop
        marqueeText="SCALE ON AUTOPILOT ✦ NEVER MISS A LEAD ✦ AI AGENTS WORK 24/7 ✦ "
        speed={1.2}
        curveAmount={100}
        interactive={false}
        className="text-brand font-sans text-[2.8rem] md:text-[4rem] tracking-tight"
      />

      <div className="pb-24 mx-auto max-w-7xl px-2 w-full relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-main mb-6 leading-tight">
            We answer customers{" "}
            <span className="italic text-brand">wherever they reach you</span> —
            and log every lead in your CRM.
          </h2>
          <p className="text-base md:text-lg text-muted font-medium leading-relaxed">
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
              className="relative p-8 rounded-2xl border border-border bg-surface transition-all duration-300 hover:shadow-lg flex flex-col justify-between min-h-[220px] overflow-hidden cursor-pointer"
            >
              {/* Channel Header */}
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`p-3 rounded-xl border border-transparent ${channel.accent}`}
                >
                  {channel.icon}
                </div>
                <span className="text-sm uppercase font-sans tracking-wider text-muted px-2 py-0.5 bg-surface-2 rounded-md border border-border">
                  Channel {idx + 1 < 10 ? "0" : ""}
                  {idx + 1}
                </span>
              </div>

              {/* Channel Meta */}
              <div>
                <h3 className="text-lg font-semibold text-main mb-2">
                  {channel.name}
                </h3>
                <p className="text-sm text-muted leading-relaxed font-medium">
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
                    <div className="text-sm uppercase font-sans tracking-wider opacity-75 mb-2">
                      Live Qualify Flow
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm font-semibold opacity-85">
                          Customer:
                        </div>
                        <div className="text-sm font-medium">
                          {channel.demoMessage}
                        </div>
                      </div>
                      <div className="border-t border-white/20 pt-2">
                        <div className="text-sm font-semibold text-accent">
                          AI Agent:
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
        <div className="border-t border-border pt-16">
          <style>{`
            @keyframes syncDash {
              from { stroke-dashoffset: 24; }
              to { stroke-dashoffset: 0; }
            }
            .animate-sync-dash {
              stroke-dasharray: 6, 6;
              animation: syncDash 1.2s linear infinite;
            }
          `}</style>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left text column */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand/10 text-brand border border-brand/20 w-fit mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                Live CRM Synchronization
              </span>
              <h3 className="text-3xl md:text-4xl font-serif text-main leading-tight mb-4">
                Qualify leads, book appointments & <br />
                <span className="italic text-gradient">
                  sync instantly to your CRM.
                </span>
              </h3>
              <p className="text-sm md:text-base text-muted font-medium leading-relaxed mb-6">
                Scale with Alap connects directly to your sales pipeline. When a
                lead is captured, it is qualified in real-time according to your
                exact rules and instantly logged in your CRM.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-main">
                  <span className="text-brand">✦</span> Zero duplicates,
                  automated data cleaning
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-main">
                  <span className="text-brand">✦</span> Native and secure OAuth
                  connections
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-main">
                  <span className="text-brand">✦</span> Push qualified leads &
                  booking metadata
                </div>
              </div>
            </div>

            {/* Right diagram column */}
            <div className="lg:col-span-7 flex items-center justify-center relative w-full overflow-hidden">
              {/* DESKTOP INTERACTIVE SYNAPSE DIAGRAM (lg only) */}
              <div className="hidden lg:block relative w-[680px] h-[360px] mx-auto select-none">
                {/* SVG Synapse Lines */}
                <svg
                  className="w-full h-full absolute inset-0 z-0 pointer-events-none"
                  viewBox="0 0 680 360"
                >
                  {/* Left Column connectors */}
                  {/* HubSpot -> Hub (row 1 left: y=60, x=150 to hub: x=340, y=180) */}
                  <path
                    d="M 150 60 C 230 60, 260 180, 340 180"
                    fill="none"
                    stroke={
                      hoveredCrm === "HubSpot" ? "#FF7A59" : "var(--border)"
                    }
                    strokeWidth={hoveredCrm === "HubSpot" ? 3 : 1.5}
                    className="transition-all duration-300"
                    opacity={hoveredCrm && hoveredCrm !== "HubSpot" ? 0.3 : 1}
                  />
                  {hoveredCrm === "HubSpot" && (
                    <path
                      d="M 150 60 C 230 60, 260 180, 340 180"
                      fill="none"
                      stroke="#FF7A59"
                      strokeWidth={3}
                      className="animate-sync-dash"
                    />
                  )}

                  {/* Salesforce -> Hub (row 2 left: y=180, x=150 to hub: x=340, y=180) */}
                  <path
                    d="M 150 180 L 340 180"
                    fill="none"
                    stroke={
                      hoveredCrm === "Salesforce" ? "#00A1E0" : "var(--border)"
                    }
                    strokeWidth={hoveredCrm === "Salesforce" ? 3 : 1.5}
                    className="transition-all duration-300"
                    opacity={
                      hoveredCrm && hoveredCrm !== "Salesforce" ? 0.3 : 1
                    }
                  />
                  {hoveredCrm === "Salesforce" && (
                    <path
                      d="M 150 180 L 340 180"
                      fill="none"
                      stroke="#00A1E0"
                      strokeWidth={3}
                      className="animate-sync-dash"
                    />
                  )}

                  {/* Zoho CRM -> Hub (row 3 left: y=300, x=150 to hub: x=340, y=180) */}
                  <path
                    d="M 150 300 C 230 300, 260 180, 340 180"
                    fill="none"
                    stroke={
                      hoveredCrm === "Zoho CRM" ? "#F4B223" : "var(--border)"
                    }
                    strokeWidth={hoveredCrm === "Zoho CRM" ? 3 : 1.5}
                    className="transition-all duration-300"
                    opacity={hoveredCrm && hoveredCrm !== "Zoho CRM" ? 0.3 : 1}
                  />
                  {hoveredCrm === "Zoho CRM" && (
                    <path
                      d="M 150 300 C 230 300, 260 180, 340 180"
                      fill="none"
                      stroke="#F4B223"
                      strokeWidth={3}
                      className="animate-sync-dash"
                    />
                  )}

                  {/* Right Column connectors */}
                  {/* Pipedrive -> Hub (row 1 right: y=60, x=530 to hub: x=340, y=180) */}
                  <path
                    d="M 530 60 C 450 60, 420 180, 340 180"
                    fill="none"
                    stroke={
                      hoveredCrm === "Pipedrive" ? "#00A343" : "var(--border)"
                    }
                    strokeWidth={hoveredCrm === "Pipedrive" ? 3 : 1.5}
                    className="transition-all duration-300"
                    opacity={hoveredCrm && hoveredCrm !== "Pipedrive" ? 0.3 : 1}
                  />
                  {hoveredCrm === "Pipedrive" && (
                    <path
                      d="M 530 60 C 450 60, 420 180, 340 180"
                      fill="none"
                      stroke="#00A343"
                      strokeWidth={3}
                      className="animate-sync-dash"
                    />
                  )}

                  {/* GoHighLevel -> Hub (row 2 right: y=180, x=530 to hub: x=340, y=180) */}
                  <path
                    d="M 530 180 L 340 180"
                    fill="none"
                    stroke={
                      hoveredCrm === "GoHighLevel" ? "#1565D8" : "var(--border)"
                    }
                    strokeWidth={hoveredCrm === "GoHighLevel" ? 3 : 1.5}
                    className="transition-all duration-300"
                    opacity={
                      hoveredCrm && hoveredCrm !== "GoHighLevel" ? 0.3 : 1
                    }
                  />
                  {hoveredCrm === "GoHighLevel" && (
                    <path
                      d="M 530 180 L 340 180"
                      fill="none"
                      stroke="#1565D8"
                      strokeWidth={3}
                      className="animate-sync-dash"
                    />
                  )}

                  {/* Dynamics 365 -> Hub (row 3 right: y=300, x=530 to hub: x=340, y=180) */}
                  <path
                    d="M 530 300 C 450 300, 420 180, 340 180"
                    fill="none"
                    stroke={
                      hoveredCrm === "Dynamics 365"
                        ? "#0078D4"
                        : "var(--border)"
                    }
                    strokeWidth={hoveredCrm === "Dynamics 365" ? 3 : 1.5}
                    className="transition-all duration-300"
                    opacity={
                      hoveredCrm && hoveredCrm !== "Dynamics 365" ? 0.3 : 1
                    }
                  />
                  {hoveredCrm === "Dynamics 365" && (
                    <path
                      d="M 530 300 C 450 300, 420 180, 340 180"
                      fill="none"
                      stroke="#0078D4"
                      strokeWidth={3}
                      className="animate-sync-dash"
                    />
                  )}
                </svg>

                {/* Left Column CRM Cards */}
                <div className="absolute left-0 top-0 h-full flex flex-col justify-between w-[150px] py-4">
                  {integrations.slice(0, 3).map((crm) => (
                    <div
                      key={crm.name}
                      onMouseEnter={() => setHoveredCrm(crm.name)}
                      onMouseLeave={() => setHoveredCrm(null)}
                      style={{
                        borderColor:
                          hoveredCrm === crm.name ? crm.color : "var(--border)",
                        boxShadow:
                          hoveredCrm === crm.name
                            ? `0 0 16px ${crm.color}20`
                            : "",
                        backgroundColor:
                          hoveredCrm === crm.name
                            ? crm.bgLight
                            : "rgba(255, 255, 255, 0.4)",
                      }}
                      className="p-3.5 rounded-xl border bg-surface/50 flex items-center gap-3 transition-all duration-300 cursor-pointer w-full hover:-translate-y-0.5"
                    >
                      <div className="shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                        {crm.icon}
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-semibold text-main tracking-tight leading-tight">
                          {crm.name}
                        </div>
                        <div className="text-[9px] uppercase font-sans text-brand font-semibold opacity-70 mt-0.5 leading-none">
                          {crm.type}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Center Pulse Gateway Node */}
                <div
                  style={{
                    boxShadow: hoveredCrm
                      ? `0 0 25px ${integrations.find((i) => i.name === hoveredCrm)?.color}25`
                      : "0 0 20px rgba(4, 0, 255, 0.12)",
                    borderColor: hoveredCrm
                      ? integrations.find((i) => i.name === hoveredCrm)?.color
                      : "var(--brand)",
                  }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] rounded-full border bg-surface/90 flex flex-col items-center justify-center p-4 text-center z-10 transition-all duration-500 shadow-sm"
                >
                  {hoveredCrm ? (
                    <div className="flex flex-col items-center justify-center animate-fade-in">
                      <span className="text-[9px] font-sans font-bold uppercase text-brand tracking-widest mb-1 leading-none">
                        Active Connection
                      </span>
                      <span className="text-sm font-semibold text-main mb-1">
                        {hoveredCrm}
                      </span>
                      <span className="text-[10px] text-muted font-medium leading-snug px-1">
                        {integrations.find((i) => i.name === hoveredCrm)?.stats}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-[9px] font-sans font-bold uppercase text-success tracking-widest mb-1.5 flex items-center gap-1.5 leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse inline-block" />
                        Gateway Live
                      </span>
                      <span className="text-xl font-bold tracking-tight text-main leading-none">
                        {syncCount.toLocaleString()}
                      </span>
                      <span className="text-[9px] font-sans uppercase tracking-widest text-muted mt-1 leading-none">
                        Synced Today
                      </span>
                    </div>
                  )}
                </div>

                {/* Right Column CRM Cards */}
                <div className="absolute right-0 top-0 h-full flex flex-col justify-between w-[150px] py-4">
                  {integrations.slice(3, 6).map((crm) => (
                    <div
                      key={crm.name}
                      onMouseEnter={() => setHoveredCrm(crm.name)}
                      onMouseLeave={() => setHoveredCrm(null)}
                      style={{
                        borderColor:
                          hoveredCrm === crm.name ? crm.color : "var(--border)",
                        boxShadow:
                          hoveredCrm === crm.name
                            ? `0 0 16px ${crm.color}20`
                            : "",
                        backgroundColor:
                          hoveredCrm === crm.name
                            ? crm.bgLight
                            : "rgba(255, 255, 255, 0.4)",
                      }}
                      className="p-3.5 rounded-xl border bg-surface/50 flex items-center gap-3 transition-all duration-300 cursor-pointer w-full hover:-translate-y-0.5"
                    >
                      <div className="shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                        {crm.icon}
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-semibold text-main tracking-tight leading-tight">
                          {crm.name}
                        </div>
                        <div className="text-[9px] uppercase font-sans text-brand font-semibold opacity-70 mt-0.5 leading-none">
                          {crm.type}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* MOBILE RESPONSIVE LAYOUT (lg:hidden fallback) */}
              <div className="lg:hidden w-full flex flex-col gap-6">
                {/* Mobile Active Header */}
                <div className="p-4 rounded-xl border border-border bg-surface-2/30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse inline-block" />
                    <span className="text-xs uppercase font-sans font-bold tracking-wider text-muted">
                      Live Sync Engine Active
                    </span>
                  </div>
                  <span className="text-sm font-bold text-main font-mono">
                    {syncCount.toLocaleString()} Synced
                  </span>
                </div>

                {/* Mobile Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {integrations.map((crm) => (
                    <div
                      key={crm.name}
                      style={{
                        borderColor: crm.borderLight,
                        boxShadow: `0 2px 8px rgba(0,0,0,0.02)`,
                      }}
                      className="p-5 rounded-2xl border bg-surface flex flex-col justify-between gap-4"
                    >
                      <div className="flex justify-between items-start">
                        <div className="p-2.5 rounded-xl bg-surface-2/40 border border-border/50">
                          {crm.icon}
                        </div>
                        <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand bg-brand/5 px-2 py-0.5 rounded border border-brand/10">
                          {crm.stats}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-main mb-1">
                          {crm.name}
                        </h4>
                        <p className="text-xs text-muted leading-relaxed font-medium">
                          {crm.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-muted mt-12 italic border-t border-border/50 pt-6">
            *We log every contact in your CRM. Your customers experience instant
            answers, while your database remains clean and structured.
          </div>
        </div>
      </div>
    </section>
  );
}
