"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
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
    { name: "How it Works", href: "/#how-it-works" },
    { name: "ROI Calculator", href: "/#roi-calculator" },
    { name: "Industries", href: "/#industries" },
    { name: "Pricing", href: "/#pricing" },
    { name: "FAQ", href: "/#faq" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "py-2 px-4 md:px-8"
            : "py-1 px-4 md:px-8 border-b border-border/50"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl rounded-full transition-all duration-300 flex items-center justify-between px-6 py-3 border ${
            isScrolled
              ? "bg-surface/80 backdrop-blur-md shadow-lg border-border/50"
              : "bg-transparent border-transparent"
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-1 text-2xl font-serif tracking-tight text-main group"
          >
            <span className="font-bold">Scale</span>
            <span className="text-muted">with</span>
            <span className="font-serif italic text-brand font-bold transition-all duration-300 group-hover:text-accent">
              Alap
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted hover:text-main transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* CTAs */}
            <a
              href="/pricing"
              className="text-sm font-semibold text-main hover:text-brand transition-colors duration-200 px-3 py-2 cursor-pointer"
            >
              Get Started
            </a>
            <a
              href="/book-a-call"
              className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-sm group cursor-pointer"
            >
              Book a 30-min Call
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full border border-border/50 bg-surface cursor-pointer text-main"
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
            className="fixed top-[76px] left-4 right-4 z-40 bg-surface border border-border/50 rounded-2xl shadow-xl p-6 md:hidden flex flex-col gap-6"
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-main border-b border-border/50 pb-2"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3 pt-2">
              <a
                href="/pricing"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center border border-border/50 text-main py-3 rounded-full font-semibold text-base"
              >
                Get Started
              </a>
              <a
                href="/book-a-call"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-brand text-white py-3 rounded-full font-semibold text-base"
              >
                Book a 30-min Call
                <ArrowRight className="w-4.5 h-4.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
