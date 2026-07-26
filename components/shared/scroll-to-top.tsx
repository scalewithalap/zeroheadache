"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;

      if (totalScroll > 0) {
        setScrollProgress(currentScroll / totalScroll);
      }

      if (currentScroll > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on mount to handle pre-scrolled cases
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - scrollProgress * circumference;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-4 md:bottom-8 md:right-6 z-50 p-2.5 rounded-full bg-surface/90 border border-border backdrop-blur-md shadow-lg flex items-center justify-center cursor-pointer transition-all duration-300 transform group ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-4 scale-75 pointer-events-none"
      }`}
    >
      {/* SVG progress circle wrapper */}
      <svg className="w-11 h-11 transform -rotate-90 absolute">
        <circle
          cx="22"
          cy="22"
          r={radius}
          className="stroke-border/20 fill-none"
          strokeWidth="2"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          className="stroke-brand group-hover:stroke-accent fill-none transition-all duration-100"
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>

      <div className="w-6 h-6 flex items-center justify-center relative z-10 text-brand group-hover:text-accent transition-colors duration-200">
        <ArrowUp className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
      </div>
    </button>
  );
}
