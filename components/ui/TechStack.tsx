"use client";

import { memo } from "react";
import { motion } from "motion/react";
import {
  ElevenLabs,
  OpenAI,
  Claude,
  Gemini,
  DeepSeek,
  OpenRouter,
  HermesAgent,
  Notion,
  Meta,
  LangChain,
  Grok,
  GoogleCloud,
  Aws,
} from "@lobehub/icons";
import Image from "next/image";

const iconClass =
  "h-5 w-auto shrink-0 sm:h-6 md:h-9 object-contain pointer-events-none";

const logoWrapperClass =
  "flex items-center justify-center px-5 sm:px-6 md:px-8 transition-all duration-300";

const PARTNER_LOGOS = [
  { name: "AccuLynx", src: "/logos/acculynx.svg" },
  { name: "Affinity", src: "/logos/affinity.svg" },
  { name: "AgencyZoom", src: "/logos/agencyzoom.svg" },
  { name: "Attio", src: "/logos/attio.svg" },
  { name: "Blackbaud", src: "/logos/blackbaud.svg" },
  { name: "Capsule CRM", src: "/logos/capsule.svg" },
  { name: "CentralStationCRM", src: "/logos/centralstationcrm.svg" },
  { name: "Clientary", src: "/logos/clientary.svg" },
  { name: "Close", src: "/logos/close.svg" },
  { name: "Composio", src: "/logos/composio.svg" },
  { name: "Deepgram", src: "/logos/deepgram.svg" },
  { name: "Dynamics 365", src: "/logos/dynamics365.svg" },
  { name: "EspoCRM", src: "/logos/espocrm.svg" },
  { name: "Facebook", src: "/logos/facebook.svg" },
  { name: "Fireberry", src: "/logos/fireberry.svg" },
  { name: "Firmao", src: "/logos/firmao.svg" },
  { name: "Folk", src: "/logos/folk.svg" },
  { name: "Follow Up Boss", src: "/logos/followupboss.svg" },
  { name: "ForceManager", src: "/logos/forcemanager.svg" },
  { name: "Google Sheets", src: "/logos/googlesheets.svg" },
  { name: "GoHighLevel", src: "/logos/highlevel.svg" },
  { name: "HubSpot", src: "/logos/hubspot.svg" },
  { name: "Instagram", src: "/logos/instagram.svg" },
  { name: "JobNimbus", src: "/logos/jobnimbus.svg" },
  { name: "Kommo", src: "/logos/kommo.svg" },
  { name: "Messenger", src: "/logos/messenger.svg" },
  { name: "NetHunt CRM", src: "/logos/nethunt.svg" },
  { name: "noCRM.io", src: "/logos/nocrm.svg" },
  { name: "Nutshell", src: "/logos/nutshell.svg" },
  { name: "Outlook", src: "/logos/outlook.svg" },
  { name: "Pipedrive", src: "/logos/pipedrive.svg" },
  { name: "Pipeline CRM", src: "/logos/pipelinecrm.svg" },
  { name: "PostHog", src: "/logos/posthog.svg" },
  { name: "RepairShopr", src: "/logos/repairshopr.svg" },
  { name: "Resend", src: "/logos/resend.svg" },
  { name: "Retell AI", src: "/logos/retellai.svg" },
  { name: "Salesflare", src: "/logos/salesflare.svg" },
  { name: "Salesforce", src: "/logos/salesforce.svg" },
  { name: "Salesmate", src: "/logos/salesmate.svg" },
  { name: "Sentry", src: "/logos/sentry.svg" },
  { name: "Supabase", src: "/logos/supabase.svg" },
  { name: "Twilio", src: "/logos/twilio.svg" },
  { name: "Vapi", src: "/logos/vapi.svg" },
  { name: "WhatsApp", src: "/logos/whatsapp.svg" },
  { name: "Zixflow", src: "/logos/zixflow.svg" },
  { name: "Zoho Bigin", src: "/logos/bigin.svg" },
  { name: "Zoho CRM", src: "/logos/zoho.svg" },
];

function LogoSet() {
  return (
    <>
      {/* LobeHub LLMs & Utilities */}
      <div className={logoWrapperClass}>
        <Claude.Color size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <OpenAI size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <Gemini.Color size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <DeepSeek.Color size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <ElevenLabs size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <Grok size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <OpenRouter size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <Meta.Color size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <Notion size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <LangChain.Color size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <HermesAgent size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <Aws.Color size={32} className={iconClass} />
      </div>
      <div className={logoWrapperClass}>
        <GoogleCloud.Color size={32} className={iconClass} />
      </div>

      {/* Other Partner Integrations */}
      {PARTNER_LOGOS.map((logo) => (
        <div key={logo.name} className={logoWrapperClass}>
          <Image
            width={100}
            height={100}
            src={logo.src}
            alt={logo.name}
            className={iconClass}
          />
        </div>
      ))}
    </>
  );
}

export const TechStack = memo(function TechStack() {
  return (
    <div className="w-full flex flex-col items-center justify-center pb-6 md:pb-12 pt-2 md:pt-4">
      {/* Editorial eyebrow with subtle visual pulses */}
      <div className="flex items-center justify-center gap-3 mb-12">
        <span className="w-1.5 h-1.5 rounded-full bg-brand/40 animate-pulse" />
        <p className="text-lg uppercase tracking-wide text-muted/90 font-sans font-bold select-none">
          We have partnered with the best to serve you better
        </p>
        <span className="w-1.5 h-1.5 rounded-full bg-accent/40 animate-pulse" />
      </div>

      {/* Structured horizontal band with soft top and bottom borders */}
      <div className="w-full">
        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: "-50%" }}
            transition={{
              ease: "linear",
              duration: 50,
              repeat: Infinity,
            }}
            className="flex w-max items-center"
          >
            {/* Double copies for seamless infinite loop */}
            <div className="flex items-center">
              <LogoSet />
            </div>
            <div className="flex items-center">
              <LogoSet />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
});
