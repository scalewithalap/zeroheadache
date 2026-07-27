"use client";

import { memo, useState, useEffect } from "react";
import {
  OpenAI,
  Claude,
  Gemini,
  Notion,
  Meta,
  Grok,
  GoogleCloud,
  Aws,
} from "@lobehub/icons";
import LogoLoop, { LogoItem } from "./ui-logo-marquee";

const iconClass = "h-full w-auto shrink-0 object-contain pointer-events-none";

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
  { name: "Jobber", src: "/logos/jobber.webp" },
  { name: "JobNimbus", src: "/logos/jobnimbus.svg" },
  { name: "Kommo", src: "/logos/kommo.svg" },
  { name: "Messenger", src: "/logos/messenger.svg" },
  { name: "NetHunt CRM", src: "/logos/nethunt.svg" },
  { name: "noCRM.io", src: "/logos/nocrm.svg" },
  { name: "Nutshell", src: "/logos/nutshell.svg" },
  { name: "Outlook", src: "/logos/outlook.svg" },
  { name: "Pipedrive", src: "/logos/pipedrive.svg" },
  { name: "Pipeline CRM", src: "/logos/pipelinecrm.svg" },
  { name: "RepairShopr", src: "/logos/repairshopr.svg" },
  { name: "Salesflare", src: "/logos/salesflare.svg" },
  { name: "Salesforce", src: "/logos/salesforce.svg" },
  { name: "Salesmate", src: "/logos/salesmate.svg" },
  { name: "Service Fusion", src: "/logos/servicefusion.webp" },
  { name: "ServiceM8", src: "/logos/servicem8.svg" },
  { name: "ServiceTitan", src: "/logos/servicetitan.webp" },
  { name: "WhatsApp", src: "/logos/whatsapp.svg" },
  { name: "Zixflow", src: "/logos/zixflow.svg" },
  { name: "Zoho Bigin", src: "/logos/bigin.svg" },
  { name: "Zoho CRM", src: "/logos/zoho.svg" },
];

const partnerLogoItems: LogoItem[] = PARTNER_LOGOS.map((logo) => ({
  src: logo.src,
  alt: logo.name,
  title: logo.name,
}));

const iconItems: LogoItem[] = [
  { node: <Claude.Color size={34} className={iconClass} />, title: "Claude" },
  { node: <OpenAI size={34} className={iconClass} />, title: "OpenAI" },
  { node: <Gemini.Color size={34} className={iconClass} />, title: "Gemini" },
  { node: <Grok size={34} className={iconClass} />, title: "Grok" },
  { node: <Meta.Color size={34} className={iconClass} />, title: "Meta" },
  { node: <Notion size={34} className={iconClass} />, title: "Notion" },
  { node: <Aws.Color size={34} className={iconClass} />, title: "AWS" },
  {
    node: <GoogleCloud.Color size={34} className={iconClass} />,
    title: "Google Cloud",
  },
];

const ALL_MARQUEE_LOGOS: LogoItem[] = [...partnerLogoItems, ...iconItems];

interface LogoMarqueeProps {
  className?: string;
  speed?: number;
  pauseOnHover?: boolean;
  gap?: number;
  mobileGap?: number;
}

export const LogoMarquee = memo(function LogoMarquee({
  className,
  speed = 80,
  pauseOnHover = true,
  gap = 64,
  mobileGap = 42,
}: LogoMarqueeProps) {
  const [responsiveGap, setResponsiveGap] = useState<number>(mobileGap);

  useEffect(() => {
    const updateGap = () => {
      if (window.innerWidth < 640) {
        setResponsiveGap(mobileGap);
      } else if (window.innerWidth < 1024) {
        setResponsiveGap(Math.round((mobileGap + gap) / 2));
      } else {
        setResponsiveGap(gap);
      }
    };

    updateGap();
    window.addEventListener("resize", updateGap);
    return () => window.removeEventListener("resize", updateGap);
  }, [gap, mobileGap]);

  return (
    <div
      className={`w-screen relative left-1/2 -translate-x-1/2 overflow-x-hidden flex flex-col items-center justify-center ${className || "md:py-4 py-2"}`}
    >
      <div
        className="w-full overflow-hidden flex flex-col items-center justify-center"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <LogoLoop
          logos={ALL_MARQUEE_LOGOS}
          speed={speed}
          direction="left"
          gap={responsiveGap}
          width="100%"
          pauseOnHover={pauseOnHover}
          ariaLabel="Integrations and AI partner logos"
        />
      </div>
    </div>
  );
});

export default LogoMarquee;
