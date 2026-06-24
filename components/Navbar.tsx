"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "../app/providers/ThemeProvider";
import { Sun, Moon, ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "How it Works", href: "#how-it-works" },
    { name: "ROI Calculator", href: "#roi-calculator" },
    { name: "Industries", href: "#industries" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "py-3 px-4 md:px-8" : "py-6 px-4 md:px-8"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl rounded-full transition-all duration-300 flex items-center justify-between px-6 py-3 border ${
            isScrolled
              ? "bg-surface/80 dark:bg-surface-2/80 backdrop-blur-md shadow-lg border-border-color"
              : "bg-transparent border-transparent"
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-1 text-2xl font-serif tracking-tight text-text-main group"
          >
            <span className="font-bold">Scale</span>
            <span className="text-text-muted">with</span>
            <span className="font-serif italic text-brand font-bold transition-all duration-300 group-hover:text-accent-ember">
              Alap
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-text-muted hover:text-text-main transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border-color bg-surface hover:bg-surface-2 transition-colors duration-200 cursor-pointer text-text-main"
              aria-label="Toggle visual theme"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4 text-text-main" />
              ) : (
                <Sun className="w-4 h-4 text-text-main" />
              )}
            </button>

            {/* CTAs */}
            <a
              href="#pricing"
              className="text-sm font-semibold text-text-main hover:text-brand transition-colors duration-200 px-3 py-2 cursor-pointer"
            >
              Start Plan
            </a>
            <a
              href="https://cal.com/scalewithalap/30-min-discovery-call"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-sm group cursor-pointer"
            >
              Book a 30-min call
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border-color bg-surface dark:bg-surface-2 cursor-pointer text-text-main"
              aria-label="Toggle visual theme"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full border border-border-color bg-surface dark:bg-surface-2 cursor-pointer text-text-main"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[76px] left-4 right-4 z-40 bg-surface dark:bg-surface-2 border border-border-color rounded-2xl shadow-xl p-6 md:hidden flex flex-col gap-6"
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-text-main border-b border-border-color pb-2"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3 pt-2">
              <a
                href="#pricing"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center border border-border-color text-text-main py-3 rounded-full font-semibold text-base"
              >
                Start Plan
              </a>
              <a
                href="https://cal.com/scalewithalap/30-min-discovery-call"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-brand text-white py-3 rounded-full font-semibold text-base"
              >
                Book a 30-min call
                <ArrowRight className="w-4.5 h-4.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
