"use client";

import Image from "next/image";
import { motion } from "motion/react";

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

  return (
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
          <span className="text-brand underline">120+ Operators</span>
        </p>
        <p className="text-sm md:text-base font-sans font-medium text-main/85 leading-tight">
          AI Front Desk for Service Businesses.
        </p>
      </div>
    </motion.div>
  );
}
