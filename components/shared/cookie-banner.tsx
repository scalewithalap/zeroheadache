"use client";

import React, { useState, useEffect } from "react";
import { Cookie, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted or declined cookies
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      // Small delay for smooth entry after page load
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie_consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-120 z-50"
        >
          <div className="bg-surface/95 border border-border/80 rounded-2xl p-3 md:p-5 shadow-2xl backdrop-blur-xl relative overflow-hidden flex flex-col gap-1.5 md:gap-3 text-main ring-1 ring-black/5">
            {/* Ambient Background Gradient Accent */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg md:rounded-xl bg-brand/5 border border-brand/20 flex items-center justify-center text-brand shrink-0">
                  <Cookie className="w-3.5 h-3.5 md:w-4.5 md:h-4.5" />
                </div>
                <h3 className="text-2xl font-bold font-sans text-main tracking-tight">
                  Cookie Preferences
                </h3>
              </div>
              <button
                onClick={handleDecline}
                className="text-muted hover:text-main p-1 rounded-lg hover:bg-black/5 transition-colors cursor-pointer"
                aria-label="Close cookie banner"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm md:text-base text-muted font-medium leading-snug">
              We use cookies to enhance your browsing experience, analyze this
              website's traffic, and deliver personalized content. Read our{" "}
              <Link
                href="/legal/cookie-policy"
                className="text-brand font-semibold underline hover:text-accent transition-colors"
              >
                Cookie Policy
              </Link>{" "}
              for full details.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                onClick={handleAccept}
                className="flex-1 bg-brand text-white font-semibold text-sm py-2.5 px-4 rounded-xl hover:bg-brand/90 transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer text-center"
              >
                Accept all
              </button>
              <button
                onClick={handleDecline}
                className="flex-1 bg-transparent border border-border hover:border-muted text-main font-semibold text-sm py-2.5 px-4 rounded-xl hover:bg-surface-2/40 transition-all duration-200 cursor-pointer text-center"
              >
                Essential only
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
