"use client";

import React, { useState, useRef } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  Sparkles,
  Form,
  User,
  Bot,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import CurvedLoop from "../components/ui/CurvedLoop";
import Image from "next/image";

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
  const sectionRef = useRef<HTMLDivElement>(null);

  const channels: Channel[] = [
    {
      name: "Phone/Voice",
      icon: <Phone className="w-6 h-6 text-brand" />,
      description:
        "Answered in a warm, natural assistant voice in under 60 seconds.",
      demoMessage: "Hey, my kitchen pipe just burst — can someone come today?",
      demoReply:
        "Yep! I've got a plumber free at 2 PM. Want me to lock that in?",
      accent: "bg-brand/10 border-brand/20",
    },
    {
      name: "SMS/Text",
      icon: <MessageCircle className="w-6 h-6 text-accent" />,
      description:
        "Instant text messages qualifying and scheduling leads in seconds.",
      demoMessage: "How much for a new furnace?",
      demoReply:
        "Great question! Do you own the home? I can book a free estimate for you.",
      accent: "bg-accent/10 border-accent/20",
    },
    {
      name: "Email",
      icon: <Mail className="w-6 h-6 text-yellow-500" />,
      description:
        "Scan incoming emails and respond with appointment links immediately.",
      demoMessage: "Hi, I need a quote on a hot water heater replacement.",
      demoReply:
        "Thanks for reaching out! Here's a link to pick a site visit time 👇",
      accent: "bg-yellow-500/10 border-yellow-500/20",
    },
    {
      name: "AI Chatbot on Website",
      icon: <Sparkles className="w-6 h-6 text-emerald-500" />,
      description:
        "Engage website visitors immediately before they bounce to competitors.",
      demoMessage: "Do you guys do Saturday cleanings?",
      demoReply:
        "We do! Two slots open this Saturday. Want me to grab one for you?",
      accent: "bg-emerald-500/10 border-emerald-500/20",
    },
    {
      name: "Contact Form on Website",
      icon: <Form className="w-6 h-6 text-accent-2" />,
      description:
        "Auto-follow up via text/email within seconds of submission.",
      demoMessage: "I'd like a roof inspection please.",
      demoReply:
        "Got it! Just texted you a link to pick a time — takes 10 seconds.",
      accent: "bg-accent-2/10 border-accent-2/20",
    },
    {
      name: "Facebook Leads Form",
      icon: (
        <div className="relative w-6 h-6 flex items-center justify-center">
          <Image
            src="/logos/facebook.svg"
            alt="Facebook"
            fill
            className="object-contain"
          />
        </div>
      ),
      description:
        "Capture leads from Facebook ads and instantly trigger qualify workflows.",
      demoMessage: "Saw your ad — how much for a custom deck?",
      demoReply:
        "Love the interest! Let me text you a link to book a free consult 🔨",
      accent: "bg-blue-600/10 border-blue-600/20",
    },
    {
      name: "Messenger DMs",
      icon: (
        <div className="relative w-6 h-6 flex items-center justify-center">
          <Image
            src="/logos/messenger.svg"
            alt="Messenger"
            fill
            className="object-contain"
          />
        </div>
      ),
      description:
        "Instantly handle chats from Facebook pages and Click-to-Messenger ads.",
      demoMessage: "Hey! Any openings left this week?",
      demoReply: "Thursday's wide open! Tap here to grab your spot 📅",
      accent: "bg-blue-500/10 border-blue-500/20",
    },
    {
      name: "Instagram Lead Form",
      icon: (
        <div className="relative w-6 h-6 flex items-center justify-center">
          <Image
            src="/logos/instagram.svg"
            alt="Instagram"
            fill
            className="object-contain"
          />
        </div>
      ),
      description:
        "Synchronize Instagram ad leads to qualify and book automatically.",
      demoMessage: "Hey, what's the ballpark for a kitchen remodel?",
      demoReply:
        "Great timing! Can I grab your number? I'll text you a quote link.",
      accent: "bg-pink-600/10 border-pink-600/20",
    },
    {
      name: "Instagram DMs",
      icon: (
        <div className="relative w-6 h-6 flex items-center justify-center">
          <Image
            src="/logos/instagram.svg"
            alt="Instagram"
            fill
            className="object-contain"
          />
        </div>
      ),
      description:
        "Turn social media DMs and comments into booked calendar entries.",
      demoMessage: "Love your work! Do you do cabinet refinishing?",
      demoReply:
        "Thanks! Yes we do 🙌 Want me to set up a quick virtual consult?",
      accent: "bg-pink-500/10 border-pink-500/20",
    },
    {
      name: "WhatsApp DMs",
      icon: (
        <div className="relative w-6 h-6 flex items-center justify-center">
          <Image
            src="/logos/whatsapp.svg"
            alt="WhatsApp"
            fill
            className="object-contain"
          />
        </div>
      ),
      description:
        "Direct messaging for international or mobile-first customer demographics.",
      demoMessage: "Hi! I need to book a teeth cleaning.",
      demoReply:
        "Tomorrow works! Do you have insurance? I'll get you set up either way.",
      accent: "bg-[#25D366]/10 border-[#25D366]/20",
    },
  ];

  return (
    <section
      className="bg-bg border-b border-border relative overflow-hidden"
      ref={sectionRef}
    >
      <CurvedLoop
        marqueeText="SCALE ON AUTOPILOT ✦ NEVER MISS A LEAD ✦ AI AGENTS WORK 24/7 ✦ "
        speed={1.2}
        curveAmount={100}
        interactive={false}
        className="text-brand font-sans text-[2.8rem] md:text-[4rem] tracking-tight"
      />

      <div className="pb-24 mx-auto max-w-7xl px-2 w-full relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
              Omnichannel Coverage
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </div>
          <h2 className="italic text-4xl md:text-6xl font-serif text-main mb-2 leading-tight">
            Every lead.
            <span className="text-gradient"> Answered in seconds.</span>
          </h2>
          <p className="text-base md:text-lg text-muted leading-normal font-medium mx-auto px-4">
            We cover every channel where customers reach you—phone calls, texts,
            social DMs, Meta ads, Google ads, and more. Every lead is answered,
            qualified, and booked automatically.
          </p>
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
              </div>

              {/* Channel Meta */}
              <div>
                <h3 className="text-2xl font-bold text-brand mb-2">
                  {channel.name}
                </h3>
                <p className="text-md text-muted leading-tight font-medium">
                  {channel.description}
                </p>
              </div>

              {/* Hover Chat-Bubble Overlay */}
              <AnimatePresence>
                {activeHover === idx && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 bg-black/70 backdrop-blur-md rounded-2xl p-5 flex flex-col justify-center gap-3"
                  >
                    {/* Customer bubble — left-aligned */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15, duration: 0.25 }}
                      className="flex items-start gap-2 max-w-[90%]"
                    >
                      <div className="shrink-0 w-6 h-6 rounded-full bg-white/15 flex items-center justify-center">
                        <User className="w-3.5 h-3.5 text-white/70" />
                      </div>
                      <div className="bg-white/15 rounded-2xl rounded-tl-sm px-3.5 py-2">
                        <p className="text-[13px] text-white/90 leading-snug">
                          {channel.demoMessage}
                        </p>
                      </div>
                    </motion.div>

                    {/* AI bubble — right-aligned */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.35, duration: 0.25 }}
                      className="flex items-start gap-2 max-w-[90%] self-end flex-row-reverse"
                    >
                      <div className="shrink-0 w-6 h-6 rounded-full bg-brand/60 flex items-center justify-center">
                        <Bot className="w-3.5 h-3.5 text-white" />
                      </div>
                      <div className="bg-brand/50 rounded-2xl rounded-tr-sm px-3.5 py-2">
                        <p className="text-[13px] text-white leading-snug">
                          {channel.demoReply}
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
