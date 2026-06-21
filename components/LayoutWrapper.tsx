"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, AnimatePresence } from "motion/react";
import { ReactLenis } from "lenis/react";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const scrolledPastHero = window.scrollY > 500;
      const nearBottom = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 800;
      setShowStickyCTA(scrolledPastHero && !nearBottom);
    };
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
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-accent-hover z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${isScrolled ? "py-4 bg-white/70 backdrop-blur-xl border-b border-black/[0.04] shadow-[0_4px_24px_rgba(0,0,0,0.02)]" : "py-8 bg-transparent"}`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="font-serif text-2xl md:text-[1.75rem] tracking-tight text-black flex min-h-[48px] items-center transition-transform hover:opacity-80 z-50"
          >
            Scale with Alap
            <sup className="text-xs mt-1 ml-0.5 opacity-70">&reg;</sup>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-[15px] font-medium tracking-tight">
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

          <div className="flex items-center gap-4 z-50">
            <Link href="/get-started">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group rounded-full px-5 py-2.5 md:px-7 md:py-3 text-[14px] md:text-[15px] font-semibold btn-accent min-h-[40px] md:min-h-[48px] flex items-center justify-center shadow-[0_0_15px_rgba(114,28,36,0.15)]"
              >
                Get Started
              </motion.button>
            </Link>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex md:hidden flex-col justify-center items-center w-10 h-10 gap-1.5 cursor-pointer"
              aria-label="Toggle Menu"
            >
              <motion.span
                animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-6 h-0.5 bg-black block"
              />
              <motion.span
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="w-6 h-0.5 bg-black block"
              />
              <motion.span
                animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-6 h-0.5 bg-black block"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl flex flex-col justify-center px-8 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-serif tracking-tight text-center">
              <Link
                href="/how-it-works"
                onClick={() => setIsMenuOpen(false)}
                className="text-black py-4 border-b border-black/[0.05]"
              >
                How It Works
              </Link>
              <Link
                href="/pricing"
                onClick={() => setIsMenuOpen(false)}
                className="text-black py-4 border-b border-black/[0.05]"
              >
                Pricing
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMenuOpen(false)}
                className="text-black py-4 border-b border-black/[0.05]"
              >
                About
              </Link>
              <Link
                href="/faq"
                onClick={() => setIsMenuOpen(false)}
                className="text-black py-4 border-b border-black/[0.05]"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="text-black py-4"
              >
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky CTA Bar */}
      <AnimatePresence>
        {showStickyCTA && (
          <motion.div
            initial={{ y: 100, x: "-50%", opacity: 0 }}
            animate={{ y: 0, x: "-50%", opacity: 1 }}
            exit={{ y: 100, x: "-50%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-6 left-1/2 z-40 w-[calc(100%-2rem)] max-w-lg md:max-w-2xl bg-black/90 backdrop-blur-xl border border-white/10 rounded-full py-3 px-4 shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex items-center justify-between gap-4"
          >
            <span className="hidden md:block text-white/70 text-sm font-medium pl-2">
              Scale with Alap — <span className="text-[#E07A84] font-semibold">Live in days</span>
            </span>
            <div className="flex gap-2 w-full md:w-auto">
              <Link href="/contact" className="flex-1 md:flex-none">
                <button className="w-full rounded-full px-5 py-2.5 text-[14px] font-medium border border-white/20 text-white hover:bg-white/10 transition-colors min-h-[40px] flex items-center justify-center">
                  Book a Call
                </button>
              </Link>
              <Link href="/get-started" className="flex-1 md:flex-none">
                <button className="w-full rounded-full px-5 py-2.5 text-[14px] font-semibold bg-[#721C24] hover:bg-[#581419] text-white transition-colors min-h-[40px] flex items-center justify-center">
                  Get Started
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
