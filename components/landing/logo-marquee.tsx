"use client";

import Image from "next/image";

export const LogoMarquee = () => {
  const logos = [
    { name: "Zendesk", slug: "zendesk" },
    { name: "Salesforce", slug: "salesforce" },
    { name: "Stripe", slug: "stripe" },
    { name: "HubSpot", slug: "hubspot" },
    { name: "Intercom", slug: "intercom" },
    { name: "Shopify", slug: "shopify" },
    { name: "Slack", slug: "slack" },
    { name: "Notion", slug: "notion" },
  ];

  return (
    <div
      className="w-full overflow-hidden py-12 relative flex group"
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

      <div className="mt-0.5 flex whitespace-nowrap items-center animate-marquee group-hover:[animation-play-state:paused]">
        {[...logos, ...logos].map((logo, i) => (
          <div
            key={i}
            className="mx-12 transition-all duration-300 group/logo cursor-default"
          >
            <Image
              src={`https://cdn.simpleicons.org/${logo.slug}/ffffff`}
              alt={logo.name}
              width={100}
              height={100}
              className="h-8 md:h-10 opacity-30 brightness-[0.8] contrast-[1.2] grayscale group-hover/logo:opacity-100 group-hover/logo:grayscale-0 group-hover/logo:brightness-110 transition-all duration-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
