/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "motion/react";

interface CrmPartner {
  name: string;
  logo: string;
  color: string;
}

export default function CrmPartnersSection() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [hoveredCrm, setHoveredCrm] = useState<string | null>(null);

  const partners: CrmPartner[] = [
    { name: "HubSpot", logo: "/logos/hubspot.svg", color: "#FF7A59" },
    { name: "Zoho CRM", logo: "/logos/zoho.svg", color: "#F4B223" },
    {
      name: "ServiceTitan",
      logo: "/logos/servicetitan.webp",
      color: "#0073D1",
    },
    {
      name: "Service Fusion",
      logo: "/logos/servicefusion.webp",
      color: "#FF5722",
    },
    {
      name: "Google Sheets",
      logo: "/logos/googlesheets.svg",
      color: "#000000",
    },
    { name: "GoHighLevel", logo: "/logos/highlevel.svg", color: "#1565D8" },
    { name: "Jobber", logo: "/logos/jobber.webp", color: "#4E9D2D" },
    {
      name: "Housecall Pro",
      logo: "/logos/housecallpro.webp",
      color: "#0078D4",
    },
    { name: "Salesforce", logo: "/logos/salesforce.svg", color: "#00A1E0" },
    { name: "JobNimbus", logo: "/logos/jobnimbus.svg", color: "#1B4965" },
    {
      name: "Follow Up Boss",
      logo: "/logos/followupboss.svg",
      color: "#0A84FF",
    },
    { name: "Dynamics 365", logo: "/logos/dynamics365.svg", color: "#0078D4" },
    { name: "Pipedrive", logo: "/logos/pipedrive.svg", color: "#00A343" },
    { name: "Nutshell", logo: "/logos/nutshell.svg", color: "#F68B1F" },
    { name: "Close", logo: "/logos/close.svg", color: "#4A90E2" },
    { name: "Attio", logo: "/logos/attio.svg", color: "#000000" },
    { name: "AccuLynx", logo: "/logos/acculynx.svg", color: "#01569B" },
    { name: "Kommo", logo: "/logos/kommo.svg", color: "#313942" },
    { name: "Affinity", logo: "/logos/affinity.svg", color: "#111111" },
    { name: "Folk", logo: "/logos/folk.svg", color: "#000000" },
    { name: "noCRM.io", logo: "/logos/nocrm.svg", color: "#0F4C81" },
    { name: "NetHunt CRM", logo: "/logos/nethunt.svg", color: "#2E5BFF" },
    { name: "Zoho Bigin", logo: "/logos/bigin.svg", color: "#00A389" },
    { name: "Salesflare", logo: "/logos/salesflare.svg", color: "#4A6EAA" },
    { name: "Salesmate", logo: "/logos/salesmate.svg", color: "#0F2E52" },

    { name: "ServiceM8", logo: "/logos/servicem8.svg", color: "#00A4E4" },

    { name: "Pipeline CRM", logo: "/logos/pipelinecrm.svg", color: "#00BFFF" },
    { name: "Blackbaud", logo: "/logos/blackbaud.svg", color: "#00828A" },
    { name: "Capsule CRM", logo: "/logos/capsule.svg", color: "#3B3B98" },
    { name: "RepairShopr", logo: "/logos/repairshopr.svg", color: "#F77F00" },
    { name: "AgencyZoom", logo: "/logos/agencyzoom.svg", color: "#0D47A1" },
    { name: "Fireberry", logo: "/logos/fireberry.svg", color: "#E63946" },
    { name: "EspoCRM", logo: "/logos/espocrm.svg", color: "#4A525D" },
    { name: "Zixflow", logo: "/logos/zixflow.svg", color: "#5C677D" },
    { name: "ForceManager", logo: "/logos/forcemanager.svg", color: "#457B9D" },
    {
      name: "CentralStation",
      logo: "/logos/centralstationcrm.svg",
      color: "#3A5A40",
    },
    { name: "Clientary", logo: "/logos/clientary.svg", color: "#2E294E" },
    { name: "Firmao", logo: "/logos/firmao.svg", color: "#1D3557" },
  ];

  return (
    <section
      ref={containerRef}
      id="crms"
      className="relative py-12 md:py-18 overflow-hidden bg-bg w-full px-2 md:px-0"
    >
      {/* Header */}
      <div className="text-center mb-4 md:mb-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.1 }}
          className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
        >
          <div className="h-px w-8 bg-brand/30" />
          <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
            <span className="hidden md:block">
              Zero-Friction Integration with 35+ CRMs
            </span>
            <span className="inline md:hidden">Integrates with 35+ CRMs</span>
          </p>
          <div className="h-px w-8 bg-brand/30" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.15 }}
          className="italic text-4xl sm:text-5xl md:text-6xl text-main mb-2.5 md:mb-3.5 leading-9.5 md:leading-none ml-2 tracking-[-0.5]"
        >
          Your Existing CRM.{" "}
          <span className="text-gradient-underline">Synced in Seconds.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.2 }}
          className="text-base md:text-lg text-muted max-w-5xl mx-auto leading-tight md:leading-snug font-medium md:px-12"
        >
          Every lead your AI qualifies lands in your CRM the moment it books. No
          manual entry, no new software to learn, no second dashboard to check.
          The booked job shows up where your team already works.
        </motion.p>
      </div>

      {/* Flat CRM Grid */}
      <div className="relative z-10 max-w-7xl mx-auto mb-6 md:mb-12 px-1 md:px-2">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-2.5 md:gap-4"
        >
          {partners.map((partner) => (
            <motion.div
              key={partner.name}
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0 },
              }}
              onMouseEnter={() => setHoveredCrm(partner.name)}
              onMouseLeave={() => setHoveredCrm(null)}
              className="group relative"
            >
              <div
                className="relative md:p-4 rounded-2xl border bg-surface/80 backdrop-blur-xs transition-all duration-300 flex flex-col items-center justify-center h-24 md:h-28 cursor-pointer select-none overflow-hidden"
                style={{
                  borderColor:
                    hoveredCrm === partner.name
                      ? partner.color
                      : "var(--border)",
                  boxShadow:
                    hoveredCrm === partner.name
                      ? `0 12px 24px -8px ${partner.color}25`
                      : "none",
                }}
              >
                {/* Micro glow element on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${partner.color}08 0%, transparent 70%)`,
                  }}
                />

                {/* Logo Image */}
                <div className="relative h-8 w-8 md:h-12 md:w-24 flex items-center justify-center mb-2.5 mt-0.5">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    width={48}
                    height={48}
                    className={`object-contain max-h-full w-auto transition-all duration-300 ${
                      partner.name === "GoHighLevel"
                        ? "scale-[1.25] group-hover:scale-[1.35]"
                        : "group-hover:scale-105"
                    }`}
                  />
                </div>

                {/* Partner Name */}
                <span
                  className="wrap-break-word text-xs md:text-sm text-center font-semibold leading-tight tracking-wide transition-colors duration-300 overflow-hidden"
                  style={{
                    color:
                      hoveredCrm === partner.name
                        ? partner.color
                        : "var(--text-muted)",
                  }}
                >
                  {partner.name}
                </span>

                {/* Underline indicator */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                  style={{ backgroundColor: partner.color }}
                />
              </div>
            </motion.div>
          ))}
          {/* Coming Soon Card */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0 },
            }}
            className="group relative w-full"
          >
            <div className="relative p-4 rounded-2xl border border-dashed border-border bg-surface/50 transition-all duration-300 flex flex-col items-center justify-center h-24 md:h-28 cursor-default select-none overflow-hidden hover:border-brand hover:bg-surface/80">
              <div className="relative h-5 md:h-8 w-24 flex items-center justify-center mb-2 mt-1.5">
                <span className="text-4xl md:text-5xl font-light text-muted group-hover:text-brand transition-all duration-300">
                  +
                </span>
              </div>
              <span className="text-xs md:text-sm text-center font-semibold leading-tight tracking-wide text-muted group-hover:text-brand transition-colors duration-300">
                More Coming Soon...
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Google Sheets Highlight Card */}
      <div className="relative z-10 max-w-3xl mx-auto px-1 md:px-2">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative p-4 md:p-6 rounded-3xl border border-success-dark/20 bg-success-dark/3 hover:bg-success-dark/5 transition-colors duration-300 flex flex-col sm:flex-row items-center gap-2.5 md:gap-5 text-center sm:text-left overflow-hidden group"
        >
          {/* Animated decorative pulse */}
          <div className="absolute -right-16 -top-16 w-32 h-32 bg-success-dark/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

          {/* Google Sheets Icon Container */}
          <div className="relative shrink-0 w-14 h-14 md:w-16 md:h-16 flex items-center justify-center bg-white rounded-xl shadow-md border border-success-dark/10 transition-transform duration-300">
            <img
              src="/logos/googlesheets.svg"
              alt="Google Sheets"
              width={40}
              height={40}
              className="object-contain group-hover:scale-105 w-8 h-8 md:w-10 md:h-10"
            />
          </div>

          <div className="flex-1 w-full">
            <h3 className="text-2xl md:text-3xl font-bold text-brand mb-2.5 md:mb-1 leading-7.5 md:leading-snug">
              No real CRM yet? No problem. <br className="inline md:hidden" />
              <span className="underline underline-offset-2 decoration-accent decoration-[1.75px]">
                We've got you covered.
              </span>
              🤝
            </h3>
            <p className="text-sm md:text-base text-muted font-medium leading-tight md:leading-snug">
              Every plan includes Google Sheets as a free fallback. Your
              bookings land in a Sheets file from day one, and we wire up a real
              CRM whenever you are ready.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
