"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, AnimatePresence } from "motion/react";
import { ReactLenis } from "lenis/react";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <ReactLenis root>
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden h-full w-full bg-[#f8f9fc]">
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-[#e0e7ff]/60 to-[#f3e8ff]/60 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] -right-[15%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-[#dbeafe]/50 to-[#fdf4ff]/50 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[10%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-bl from-[#f0f9ff]/50 to-[#eef2ff]/50 blur-[120px]"
        />
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[60px]"></div>
      </div>

      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-black/50 to-black z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${isScrolled ? "py-4 bg-white/70 backdrop-blur-xl border-b border-black/[0.04] shadow-[0_4px_24px_rgba(0,0,0,0.02)]" : "py-8 bg-transparent"}`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
          <Link
            href="/"
            className="font-serif text-2xl md:text-[1.75rem] tracking-tight text-black flex min-h-[48px] items-center transition-transform hover:opacity-80"
          >
            Scale with Alap
            <sup className="text-xs mt-1 ml-0.5 opacity-70">&reg;</sup>
          </Link>

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 text-[15px] font-medium tracking-tight">
            <Link
              href="/how-it-works"
              className="text-[#6F6F6F] transition-colors hover:text-black py-3 px-2 -mx-2 md:py-0 md:mx-0 min-h-[48px] flex items-center"
            >
              How It Works
            </Link>
            <Link
              href="/pricing"
              className="text-[#6F6F6F] transition-colors hover:text-black py-3 px-2 -mx-2 md:py-0 md:mx-0 min-h-[48px] flex items-center"
            >
              Pricing
            </Link>
            <Link
              href="/about"
              className="text-[#6F6F6F] transition-colors hover:text-black py-3 px-2 -mx-2 md:py-0 md:mx-0 min-h-[48px] flex items-center"
            >
              About
            </Link>
            <Link
              href="/faq"
              className="text-[#6F6F6F] transition-colors hover:text-black py-3 px-2 -mx-2 md:py-0 md:mx-0 min-h-[48px] flex items-center"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              className="text-[#6F6F6F] transition-colors hover:text-black py-3 px-2 -mx-2 md:py-0 md:mx-0 min-h-[48px] flex items-center"
            >
              Contact
            </Link>
          </div>

          <Link href="/get-started" className="hidden md:flex">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group rounded-full px-7 py-3 text-[15px] font-medium bg-[#111] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_14px_rgba(0,0,0,0.1)] min-h-[48px] flex items-center justify-center transition-all hover:bg-black hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_8px_24px_rgba(0,0,0,0.15)] ring-1 ring-[#111]"
            >
              Get Started
            </motion.button>
          </Link>
        </div>
      </nav>

      <div className="relative z-10 flex flex-col min-h-screen">
        <main className="flex-grow">{children}</main>

        <footer className="relative z-10 py-24 bg-white border-t border-black/[0.04]">
          <div className="w-full max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-16 mb-20">
              <div className="md:col-span-2">
                <Link
                  href="/"
                  className="font-serif text-2xl tracking-tight text-black flex items-start mb-6"
                >
                  Scale with Alap
                  <sup className="text-xs mt-1 ml-0.5 opacity-70">&reg;</sup>
                </Link>
                <p className="text-[#6F6F6F] max-w-sm leading-relaxed text-[15px]">
                  The AI front desk for local service businesses. We close the
                  gap between a missed call and a lost job with an elegant,
                  flawless transition.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-black tracking-tight mb-6">
                  Product
                </h4>
                <ul className="space-y-4">
                  <li>
                    <Link
                      href="/how-it-works"
                      className="text-[15px] text-[#6F6F6F] hover:text-black transition-colors flex items-center min-h-[24px]"
                    >
                      How it Works
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/pricing"
                      className="text-[15px] text-[#6F6F6F] hover:text-black transition-colors flex items-center min-h-[24px]"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/faq"
                      className="text-[15px] text-[#6F6F6F] hover:text-black transition-colors flex items-center min-h-[24px]"
                    >
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-black tracking-tight mb-6">
                  Company
                </h4>
                <ul className="space-y-4">
                  <li>
                    <Link
                      href="/about"
                      className="text-[15px] text-[#6F6F6F] hover:text-black transition-colors flex items-center min-h-[24px]"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="text-[15px] text-[#6F6F6F] hover:text-black transition-colors flex items-center min-h-[24px]"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-black/[0.04]">
              <div className="text-[13px] max-w-2xl text-center md:text-left text-[#999] leading-relaxed font-light">
                Guarantees require agreed inbound lead volume. Transcripts are
                based on sample interactions.
              </div>
              <div className="flex gap-6 text-[13px] text-[#999] font-light">
                <span>
                  © {new Date().getFullYear()} Scale with Alap. All rights
                  reserved.
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </ReactLenis>
  );
}
