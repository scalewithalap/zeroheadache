"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FOUNDING_MODE_DEACTIVE } from "@/lib/feature-flags";
import Link from "next/link";

interface TrustLineProps {
  className?: string;
  delay?: number;
  align?: "center" | "left";
}

export function TrustLine({
  className = "",
  delay = 0.25,
  align = "center",
}: TrustLineProps) {
  const avatars = [
    {
      src: "/testimonials/sipho.webp",
      label: "Sipho Mahlangu, roofer, Johannesburg",
    },
    {
      src: "/testimonials/hamish.webp",
      label: "Hamish Caldwell, auto repair, Manchester",
    },
    {
      src: "/testimonials/sander.webp",
      label: "Sander de Vries, garage door repair, Amsterdam",
    },
    {
      src: "/testimonials/camille.webp",
      label: "Camille Laurent, solar installation, Paris",
    },
    {
      src: "/testimonials/lucia.webp",
      label: "Lucía Vargas, commercial cleaning, Madrid",
    },
  ];

  {
    /* Conditional: TrustLine (real customers) vs Founding Offer pill */
  }
  return FOUNDING_MODE_DEACTIVE ? (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`flex ${
        align === "left"
          ? "flex-row items-center justify-start text-left"
          : "flex-col sm:flex-row items-center justify-center text-center sm:text-left"
      } gap-1.5 md:gap-3 ${className}`}
    >
      {/* Operator avatars */}
      <div className="flex -space-x-3 overflow-hidden">
        {avatars.map((avatar) => (
          <Image
            key={avatar.src}
            src={avatar.src}
            alt={avatar.label}
            title={avatar.label}
            width={48}
            height={48}
            className="inline-block h-11 w-11 md:h-12 md:w-12 rounded-full border-brand/30 border-2 object-cover"
          />
        ))}
      </div>
      {/* Trust line */}
      <div
        className={`flex flex-col ${
          align === "left" ? "items-start" : "items-center sm:items-start"
        } gap-px md:gap-0.75`}
      >
        <p className="text-sm md:text-lg font-sans font-semibold text-main leading-tight">
          Trusted by{" "}
          <span className="text-brand underline decoration-1 underline-offset-2">
            120+ Operators
          </span>
        </p>
        <p className="text-sm md:text-base font-sans font-medium text-main/85 leading-tight">
          AI Front Desk for Service Businesses.
        </p>
      </div>
    </motion.div>
  ) : (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`flex ${
        align === "left"
          ? "items-center justify-start text-left"
          : "items-center justify-center text-center"
      } ${className}`}
    >
      <Link href={"#founding-offer"} className="max-w-full group">
        <div className="inline-flex items-center gap-2 mx-3 sm:gap-2.5 px-3.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-accent/5 border border-accent/20 hover:border-accent/40 hover:bg-accent/10 transition-all duration-200 max-w-full">
          <span className="relative sm:flex h-2 sm:h-2.5 w-2 sm:w-2.5 shrink-0 hidden">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent/60" />
            <span className="relative inline-flex rounded-full h-2 sm:h-2.5 w-2 sm:w-2.5 bg-accent" />
          </span>
          <p className="text-sm sm:text-base font-semibold text-main flex flex-row sm:items-center gap-1.5 text-center leading-tight sm:leading-normal">
            <span className="inline">
              50% Off Setup Fees & Monthly Rates for the First 10 Businesses
              <span className="sm:hidden inline"> • Limited spots</span>
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Limited spots</span>
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
