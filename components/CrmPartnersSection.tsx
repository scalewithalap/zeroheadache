"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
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
    { name: "Salesforce", logo: "/logos/salesforce.svg", color: "#00A1E0" },
    { name: "Zoho CRM", logo: "/logos/zoho.svg", color: "#F4B223" },
    { name: "GoHighLevel", logo: "/logos/highlevel.svg", color: "#1565D8" },
    { name: "Pipedrive", logo: "/logos/pipedrive.svg", color: "#00A343" },
    { name: "Dynamics 365", logo: "/logos/dynamics365.svg", color: "#0078D4" },
    { name: "Close", logo: "/logos/close.svg", color: "#4A90E2" },
    { name: "Nutshell", logo: "/logos/nutshell.svg", color: "#F68B1F" },
    { name: "Kommo", logo: "/logos/kommo.svg", color: "#313942" },
    { name: "EspoCRM", logo: "/logos/espocrm.svg", color: "#4A525D" },
    { name: "Salesflare", logo: "/logos/salesflare.svg", color: "#4A6EAA" },
    { name: "Salesmate", logo: "/logos/salesmate.svg", color: "#0F2E52" },
    { name: "AccuLynx", logo: "/logos/acculynx.svg", color: "#01569B" },
    { name: "Affinity", logo: "/logos/affinity.svg", color: "#111111" },
    { name: "AgencyZoom", logo: "/logos/agencyzoom.svg", color: "#0D47A1" },
    { name: "Blackbaud", logo: "/logos/blackbaud.svg", color: "#00828A" },
    {
      name: "CentralStation CRM",
      logo: "/logos/centralstationcrm.svg",
      color: "#3A5A40",
    },
    { name: "Clientary", logo: "/logos/clientary.svg", color: "#2E294E" },
    { name: "Fireberry", logo: "/logos/fireberry.svg", color: "#E63946" },
    { name: "Firmao", logo: "/logos/firmao.svg", color: "#1D3557" },
    { name: "Folk", logo: "/logos/folk.svg", color: "#000000" },
    { name: "ForceManager", logo: "/logos/forcemanager.svg", color: "#457B9D" },
    { name: "HelloLeads", logo: "/logos/helloleads.svg", color: "#1A936F" },
    { name: "JobNimbus", logo: "/logos/jobnimbus.svg", color: "#1B4965" },
    { name: "Parma", logo: "/logos/parma.svg", color: "#6200EE" },
    { name: "RepairShopr", logo: "/logos/repairshopr.svg", color: "#F77F00" },
    { name: "Zixflow", logo: "/logos/zixflow.svg", color: "#5C677D" },
  ];

  return (
    <section
      ref={containerRef}
      className="relative pt-24 pb-16 overflow-hidden bg-bg"
    >
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full bg-accent-3/40 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[20%] right-[-30%] w-[85%] h-[85%] rounded-full bg-accent-2/30 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-20%] left-[0%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[150px] animate-glow-3" />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
      </div>
      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-px w-8 bg-brand/30" />
          <p className="text-sm font-sans font-medium uppercase tracking-widest text-brand">
            Works With Your Tools
          </p>
          <div className="h-px w-8 bg-brand/30" />
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="italic text-4xl md:text-5xl lg:text-6xl font-serif text-main leading-tight"
        >
          Your CRM, <span className="text-gradient">Our AI. Integrated.</span>
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base md:text-lg text-muted max-w-3xl mx-auto px-4 leading-relaxed font-medium"
        >
          Every lead our AI captures and qualifies syncs straight into the CRM
          you already use. No setup headaches, no switching tools — it just
          connects.
        </motion.p>
      </div>

      {/* Flat CRM Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 mb-12">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.03,
              },
            },
          }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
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
                className="relative p-5 rounded-xl border bg-surface/80 backdrop-blur-xs transition-all duration-300 flex flex-col items-center justify-center h-28 cursor-pointer select-none overflow-hidden"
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
                <div className="relative h-12 w-28 flex items-center justify-center mb-2">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={100}
                    height={40}
                    className="object-contain max-h-full w-auto transition-all duration-300 group-hover:scale-105"
                    style={{
                      filter:
                        hoveredCrm === partner.name
                          ? "none"
                          : "grayscale(100%) opacity(60%)",
                    }}
                  />
                </div>

                {/* Partner Name */}
                <span
                  className="text-xs font-semibold tracking-wide transition-colors duration-300"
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
                  className="absolute bottom-0 left-0 right-0 h-[2px] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                  style={{ backgroundColor: partner.color }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Google Sheets Highlight Card */}
      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 transition-colors duration-300 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left overflow-hidden group"
        >
          {/* Animated decorative pulse */}
          <div className="absolute -right-16 -top-16 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

          {/* Google Sheets Icon Container */}
          <div className="relative shrink-0 w-16 h-16 flex items-center justify-center bg-white rounded-xl shadow-md border border-emerald-500/10 transition-transform duration-300 group-hover:scale-110">
            <Image
              src="/logos/googlesheets.svg"
              alt="Google Sheets"
              width={40}
              height={40}
              className="object-contain"
            />
          </div>

          <div className="flex-1">
            <h4 className="text-xl font-bold text-brand mb-1">
              No CRM? No problem. We've got you covered.🤝
            </h4>
            <p className="text-md text-muted font-medium">
              We provide Google Sheets as a free fallback CRM with every single
              plan.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
