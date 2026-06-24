"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Phone,
  Calendar,
  ArrowUpRight,
  Zap,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  OpenAI,
  Anthropic,
  Gemini,
  DeepSeek,
  ElevenLabs,
} from "@lobehub/icons";

interface ChatMessage {
  sender: "user" | "ai" | "system";
  text: string;
  delay: number;
}

interface Scenario {
  channel: string;
  icon: React.ReactNode;
  industry: string;
  value: string;
  messages: ChatMessage[];
}

const scenarios: Scenario[] = [
  {
    channel: "SMS / Text",
    icon: <MessageSquare className="w-4 h-4 text-accent-ember" />,
    industry: "HVAC & Plumbing",
    value: "$450 Value",
    messages: [
      {
        sender: "user",
        text: "Hey, my AC stopped blowing cold air. Can someone come out today?",
        delay: 800,
      },
      {
        sender: "ai",
        text: "Oh no, we can definitely help with that. Are you the homeowner at this address?",
        delay: 1800,
      },
      {
        sender: "user",
        text: "Yes, I am. Located in North End.",
        delay: 1000,
      },
      {
        sender: "ai",
        text: "Great. I have an opening at 2:00 PM today with our lead technician. Does that work?",
        delay: 1800,
      },
      { sender: "user", text: "Yes, that works perfect.", delay: 900 },
      {
        sender: "system",
        text: "✓ Appointment Booked! Pushing to CRM & dispatched.",
        delay: 1200,
      },
    ],
  },
  {
    channel: "Web Chat",
    icon: <Zap className="w-4 h-4 text-brand" />,
    industry: "Dental & Ortho",
    value: "$800 Value",
    messages: [
      {
        sender: "user",
        text: "Do you have any emergency dental slots tomorrow? Woke up in severe pain.",
        delay: 800,
      },
      {
        sender: "ai",
        text: "So sorry to hear that. Do you have dental insurance or will this be self-pay?",
        delay: 1800,
      },
      { sender: "user", text: "I have Delta Dental.", delay: 1000 },
      {
        sender: "ai",
        text: "Perfect. I have a 9:30 AM emergency slot open tomorrow. Shall I lock that in for you?",
        delay: 2000,
      },
      { sender: "user", text: "Yes please, booking it now.", delay: 900 },
      {
        sender: "system",
        text: "✓ Emergency Slot Reserved! Synced to Dentrix.",
        delay: 1200,
      },
    ],
  },
  {
    channel: "Yelp Inbound",
    icon: <ArrowUpRight className="w-4 h-4 text-accent-lilac" />,
    industry: "Roofing & Exteriors",
    value: "$3,800 Value",
    messages: [
      {
        sender: "user",
        text: "Need an estimate on a roof patch. A tree branch made a hole in my shingles.",
        delay: 800,
      },
      {
        sender: "ai",
        text: "That is urgent. Do you own the property, and is it a shingle or metal roof?",
        delay: 2000,
      },
      {
        sender: "user",
        text: "Yes I own it, standard shingles.",
        delay: 1000,
      },
      {
        sender: "ai",
        text: "Got it. I can get an inspector there at 4:30 PM today to assess and seal it. What is your best number?",
        delay: 2200,
      },
      { sender: "user", text: "555-0199. Thanks!", delay: 900 },
      {
        sender: "system",
        text: "✓ Lead Qualified & Calendar Booked! Synced to CRM.",
        delay: 1200,
      },
    ],
  },
];

export default function Hero() {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState<ChatMessage[]>([]);

  // Logic to simulate chat writing
  useEffect(() => {
    setVisibleMessages([]);
    let messageIndex = 0;
    const currentScenarioData = scenarios[currentScenario];
    let timeoutId: NodeJS.Timeout;

    const showNextMessage = () => {
      if (messageIndex < currentScenarioData.messages.length) {
        const nextMessage = currentScenarioData.messages[messageIndex];
        timeoutId = setTimeout(() => {
          setVisibleMessages((prev) => [...prev, nextMessage]);
          messageIndex++;
          setActiveStep(Math.min(messageIndex, 4));
          showNextMessage();
        }, nextMessage.delay);
      } else {
        // Wait and reset/go to next scenario
        timeoutId = setTimeout(() => {
          setCurrentScenario((prev) => (prev + 1) % scenarios.length);
        }, 5000);
      }
    };

    // Start typing
    showNextMessage();

    return () => clearTimeout(timeoutId);
  }, [currentScenario]);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-bg">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full bg-accent-mist/40 dark:bg-accent-mist/10 filter blur-[120px] animate-glow-1" />
        <div className="absolute top-[20%] right-[-30%] w-[85%] h-[85%] rounded-full bg-accent-lilac/30 dark:bg-accent-lilac/10 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-20%] left-[10%] w-[60%] h-[60%] rounded-full bg-accent-ember/20 dark:bg-accent-ember/5 filter blur-[100px] animate-glow-3" />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] dark:opacity-[0.07]" />
      </div>

      <div className="mx-auto max-w-7xl px-2 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Typography & Conversion Copy */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 border border-border-color bg-surface/60 dark:bg-surface-2/60 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-semibold text-text-muted mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-success-green animate-pulse" />
            24/7 AI-Native Lead Capture · Qualify · Book
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-text-main leading-[1.08] tracking-tight mb-6">
            You didn't build your business to{" "}
            <span className="italic text-brand font-normal">
              babysit a phone.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-xl mb-8 font-medium">
            Every missed call, unread DM, and after-hours inquiry is a job your
            competitor just booked. Scale with Alap answers, qualifies, and
            books every lead across 10 channels — 24/7/365 — then drops it
            straight into your CRM.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-6">
            <a
              href="https://cal.com/scalewithalap/30-min-discovery-call"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
            >
              Book a 30-min call
              <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center border border-border-color bg-surface/40 hover:bg-surface-2/80 dark:bg-surface-2/40 dark:hover:bg-surface-2/80 backdrop-blur-xs text-text-main font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base text-center cursor-pointer"
            >
              Start your plan
            </a>
          </div>

          {/* Trust Strip: SLA + Testimonial + AI Logos */}
          <div className="w-full border-t border-border-color/80 pt-6 mt-2 space-y-4">
            {/* Row 1: SLA Badge + Testimonial Card */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              {/* SLA Badge */}
              <div className="inline-flex items-center gap-1.5 bg-success-green/10 border border-success-green/20 text-success-green px-3 py-1.5 rounded-full text-sm font-semibold shrink-0">
                <Zap className="w-3.5 h-3.5" />
                60s SLA · or next month free
              </div>

              {/* Testimonial Mini-Card */}
              <div className="flex items-center gap-3 bg-surface dark:bg-surface-2 border border-border-color rounded-xl px-4 py-2.5">
                <p className="text-sm text-text-main leading-snug font-medium italic">
                  "We recovered $18K in our first 60 days."
                </p>
                <div className="flex flex-col items-end shrink-0">
                  <span className="text-xs text-text-muted">
                    — Mike R., HVAC Owner
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-xs text-yellow-500">★★★★★</span>
                    <span className="text-xs font-bold text-success-green bg-success-green/10 px-1.5 py-0.5 rounded">
                      $18K recovered
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: AI Logos Bar */}
            <div className="flex items-center gap-3 text-text-muted">
              <span className="text-xs uppercase tracking-wider font-sans font-semibold shrink-0">
                Powered by
              </span>
              <div className="flex items-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
                <OpenAI className="h-5 w-auto" />
                <Anthropic className="h-5 w-auto" />
                <Gemini className="h-5 w-auto" />
                <DeepSeek className="h-5 w-auto" />
                <ElevenLabs className="h-5 w-auto" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Mock Lead Simulator */}
        <div className="lg:col-span-5 w-full flex justify-center items-center">
          <div className="relative w-full max-w-md bg-surface dark:bg-surface-2 border border-border-color rounded-[32px] shadow-2xl p-4 overflow-hidden">
            {/* Top Bar of Mobile Device Mockup */}
            <div className="flex justify-between items-center px-4 pb-4 border-b border-border-color">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="text-xs font-sans text-text-muted bg-surface-2 dark:bg-bg px-2.5 py-0.5 rounded-full flex items-center gap-1.5 border border-border-color">
                <span className="w-1.5 h-1.5 rounded-full bg-success-green animate-ping" />
                live-capture-agent.js
              </div>
            </div>

            {/* Simulated Window Info */}
            <div className="py-3 px-2 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-brand/10 rounded-lg">
                  {scenarios[currentScenario].icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-main">
                    {scenarios[currentScenario].channel}
                  </div>
                  <div className="text-xs text-text-muted">
                    {scenarios[currentScenario].industry}
                  </div>
                </div>
              </div>
              <div className="text-sm font-semibold text-success-green bg-success-green/10 px-2.5 py-1 rounded-full">
                {scenarios[currentScenario].value}
              </div>
            </div>

            {/* Chat Body */}
            <div className="h-[290px] overflow-y-auto px-2 py-3 bg-surface-2/40 dark:bg-bg/40 rounded-2xl flex flex-col gap-3 scrollbar-none">
              <AnimatePresence>
                {visibleMessages.map((msg, i) => {
                  if (msg.sender === "user") {
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className="self-end max-w-[85%] bg-surface-2 dark:bg-surface border border-border-color rounded-2xl rounded-tr-none px-4 py-2.5 text-sm text-text-main shadow-xs"
                      >
                        {msg.text}
                      </motion.div>
                    );
                  } else if (msg.sender === "ai") {
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className="self-start max-w-[85%] bg-brand text-white rounded-2xl rounded-tl-none px-4 py-2.5 text-sm font-medium shadow-md"
                      >
                        {msg.text}
                      </motion.div>
                    );
                  } else {
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="self-center w-full max-w-[90%] bg-success-green/10 border border-success-green/20 text-success-green rounded-xl py-2 px-3 text-xs font-sans flex items-center gap-2 mt-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{msg.text}</span>
                      </motion.div>
                    );
                  }
                })}
              </AnimatePresence>
            </div>

            {/* Simulated Live Action Indicators */}
            <div className="mt-4 pt-3 border-t border-border-color grid grid-cols-3 gap-2 text-center">
              <div
                className={`p-2 rounded-xl border transition-all duration-300 ${activeStep >= 1 ? "bg-brand/10 border-brand/20 text-brand" : "bg-transparent border-border-color/40 text-text-muted"}`}
              >
                <Phone className="w-4 h-4 mx-auto mb-1" />
                <div className="text-[10px] font-semibold">1. Capture</div>
              </div>
              <div
                className={`p-2 rounded-xl border transition-all duration-300 ${activeStep >= 2 ? "bg-brand/10 border-brand/20 text-brand" : "bg-transparent border-border-color/40 text-text-muted"}`}
              >
                <MessageSquare className="w-4 h-4 mx-auto mb-1" />
                <div className="text-[10px] font-semibold">2. Qualify</div>
              </div>
              <div
                className={`p-2 rounded-xl border transition-all duration-300 ${activeStep >= 4 ? "bg-brand/10 border-brand/20 text-brand" : "bg-transparent border-border-color/40 text-text-muted"}`}
              >
                <Calendar className="w-4 h-4 mx-auto mb-1" />
                <div className="text-[10px] font-semibold">3. Book</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
