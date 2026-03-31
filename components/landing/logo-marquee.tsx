"use client";

import Image from "next/image";

export const LogoMarquee = () => {
  const logos = [
    { name: "Zendesk", src: "zendesk.svg" },
    { name: "Atlassian", src: "atlassian.svg" },
    { name: "Stripe", src: "stripe.svg" },
    { name: "HubSpot", src: "hubspot.svg" },
    { name: "Intercom", src: "intercom.svg" },
    { name: "Shopify", src: "shopify.svg" },
    { name: "Zoom", src: "zoom.svg" },
    { name: "Notion", src: "notion.svg" },
  ];

  return (
    <div
      className="w-full overflow-hidden py-12 relative group"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
      }}
    >
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
        `}
      </style>

      <div className="mt-1 flex w-max items-center animate-marquee group-hover:[animation-play-state:paused]">
        {[...logos, ...logos].map((logo, i) => (
          <div
            key={i}
            className="mx-12 shrink-0 transition-all duration-300 group/logo cursor-default"
          >
            <Image
              src={`/logos/${logo.src}`}
              alt={logo.name}
              width={100}
              height={100}
              unoptimized
              className="h-8 md:h-10 w-auto opacity-30 invert brightness-[0.8] contrast-[1.2] grayscale group-hover/logo:opacity-100 group-hover/logo:grayscale-0 group-hover/logo:brightness-110 transition-all duration-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
