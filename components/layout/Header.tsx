"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Mail,
  FileText,
  HelpCircle,
  Heart,
  Sparkles,
  Home,
  Wind,
  Zap,
  Bug,
  Sun,
  Shield,
  Droplets,
  Scale,
  Phone,
  MessageSquare,
  MessageCircle,
  GitFork,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";

import Image from "next/image";
import { industries } from "@/lib/industries";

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

  const industryIcons: Record<string, React.ReactNode> = {
    "weight-loss-wellness-clinics": <Heart className="w-4 h-4 shrink-0" />,
    "medspas-aesthetics-centers": <Sparkles className="w-4 h-4 shrink-0" />,
    "elderly-care-in-home-services": <Home className="w-4 h-4 shrink-0" />,
    "hvac-repairing-services": <Wind className="w-4 h-4 shrink-0" />,
    "electricians-electrical-services": <Zap className="w-4 h-4 shrink-0" />,
    "pest-termite-control-services": <Bug className="w-4 h-4 shrink-0" />,
    "solar-panel-installation-services": <Sun className="w-4 h-4 shrink-0" />,
    "roofing-exteriors-services": <Shield className="w-4 h-4 shrink-0" />,
    "plumbing-cleaning-services": <Droplets className="w-4 h-4 shrink-0" />,
    "law-firms-legal-practices": <Scale className="w-4 h-4 shrink-0" />,
  };

  const navLinks = [
    {
      name: "Industries",
      href: "/#industries",
      dropdown: industries.map((ind) => ({
        name: ind.name,
        href: `/industries/${ind.id}`,
        icon: industryIcons[ind.id] || <Home className="w-4 h-4 shrink-0" />,
      })),
    },
    {
      name: "Channels",
      href: "/#channels",
      dropdown: [
        {
          name: "Phone / Voice Call",
          href: "/channels/phone-voice",
          icon: <Phone className="w-4 h-4 shrink-0" />,
        },
        {
          name: "SMS / Text Message",
          href: "/channels/sms-text",
          icon: <MessageSquare className="w-4 h-4 shrink-0" />,
        },
        {
          name: "Email Auto-Capture",
          href: "/channels/email",
          icon: <Mail className="w-4 h-4 shrink-0" />,
        },
        {
          name: "Web Chat / AI Chatbot",
          href: "/channels/ai-chatbot",
          icon: <MessageCircle className="w-4 h-4 shrink-0" />,
        },
        {
          name: "Contact Forms",
          href: "/channels/contact-form",
          icon: <FileText className="w-4 h-4 shrink-0" />,
        },
        {
          name: "Facebook Leads Form",
          href: "/channels/facebook-leads",
          icon: (
            <Image
              src="/logos/facebook.svg"
              width={16}
              height={16}
              alt="Facebook"
              className="w-4 h-4 object-contain shrink-0"
            />
          ),
        },
        {
          name: "Messenger DMs",
          href: "/channels/messenger-dms",
          icon: (
            <Image
              src="/logos/messenger.svg"
              width={16}
              height={16}
              alt="Messenger"
              className="w-4 h-4 object-contain shrink-0"
            />
          ),
        },
        {
          name: "Instagram Leads Form",
          href: "/channels/instagram-leads",
          icon: (
            <Image
              src="/logos/instagram.svg"
              width={16}
              height={16}
              alt="Instagram"
              className="w-4 h-4 object-contain shrink-0"
            />
          ),
        },
        {
          name: "Instagram DMs",
          href: "/channels/instagram-dms",
          icon: (
            <Image
              src="/logos/instagram.svg"
              width={16}
              height={16}
              alt="Instagram"
              className="w-4 h-4 object-contain shrink-0"
            />
          ),
        },
        {
          name: "WhatsApp DMs",
          href: "/channels/whatsapp-dms",
          icon: (
            <Image
              src="/logos/whatsapp.svg"
              width={16}
              height={16}
              alt="WhatsApp"
              className="w-4 h-4 object-contain shrink-0"
            />
          ),
        },
      ],
    },
    { name: "Pricing", href: "/pricing" },
    { name: "About Us", href: "/about" },
    {
      name: "Resources",
      href: "#",
      dropdown: [
        {
          name: "Integrations",
          href: "/#integrations",
          icon: <GitFork className="w-4 h-4 shrink-0" />,
        },
        {
          name: "Case Studies",
          href: "/case-studies",
          icon: <FileText className="w-4 h-4 shrink-0" />,
        },
        {
          name: "Contact Us",
          href: "/contact",
          icon: <Mail className="w-4 h-4 shrink-0" />,
        },
        {
          name: "FAQs",
          href: "/faq",
          icon: <HelpCircle className="w-4 h-4 shrink-0" />,
        },
      ],
    },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "py-1.25"
            : "py-1 border-b border-border/50 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl rounded-full transition-all duration-300 flex items-center justify-between py-3 border ${
            isScrolled
              ? "bg-surface pl-4 pr-2.5 md:pl-6 md:pr-3.5 shadow-xl border-border/50"
              : "bg-transparent border-transparent"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.webp"
              alt="Zero Headache Logo"
              width={250}
              height={100}
              className={`w-auto object-contain transition-all duration-300 ${
                isScrolled ? "h-7 sm:h-8 md:h-9" : "h-8 sm:h-10 md:h-12"
              }`}
              priority
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              if (link.dropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative group/dropdown py-1.5"
                  >
                    <Link
                      href={link.href}
                      className="relative font-serif flex items-center gap-1 text-2xl font-medium text-main hover:text-brand transition-colors duration-200 cursor-pointer group/nav py-0.5"
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="mt-0.5 w-4 h-4 transition-transform duration-200 group-hover/dropdown:rotate-180 text-muted group-hover/dropdown:text-brand" />
                      <span className="absolute bottom-0 left-0 w-[calc(100%-20px)] h-[2px] bg-brand translate-y-1 opacity-0 group-hover/dropdown:translate-y-0 group-hover/dropdown:opacity-100 transition-all duration-300 pointer-events-none" />
                    </Link>
                    {/* Dropdown Menu Panel */}
                    <div
                      className={`absolute top-[calc(100%-5px)] -left-0.5 mt-2 bg-surface border border-border/60 rounded-2xl shadow-xl opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-250 z-50 transform origin-top scale-95 group-hover/dropdown:scale-100 ${
                        link.name === "Resources"
                          ? "w-48 p-2 flex flex-col gap-0.5"
                          : "w-max max-w-[90vw] p-3.5 grid grid-cols-2 gap-x-6 gap-y-0.5"
                      }`}
                    >
                      {link.dropdown.map((subLink) => (
                        <Link
                          key={subLink.name}
                          href={subLink.href}
                          className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl hover:bg-brand/5 text-base font-semibold text-main hover:text-brand transition-colors duration-150"
                        >
                          {subLink.icon}
                          <span>{subLink.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative font-serif text-2xl font-medium text-main hover:text-brand transition-colors duration-200 group/nav py-0.5"
                >
                  <span>{link.name}</span>
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand translate-y-1 opacity-0 group-hover/nav:translate-y-0 group-hover/nav:opacity-100 transition-all duration-300 pointer-events-none" />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:block">
            {/* CTA */}
            <Link
              href="/book-a-call"
              className="inline-flex items-center justify-center gap-1.5 bg-brand text-white font-semibold text-lg px-6 py-1.75 rounded-full hover:bg-transparent hover:text-brand border-2 border-brand transition-all duration-200 shadow-md group cursor-pointer"
            >
              Book a Call
              <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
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
                <React.Fragment key={link.name}>
                  {link.dropdown ? (
                    <div className="flex flex-col gap-2.5 border-b border-border/50 pb-2.5">
                      <span className="text-lg font-bold text-main">
                        {link.name}
                      </span>
                      <div className="flex flex-col gap-3 pl-4">
                        {link.dropdown.map((subLink) => (
                          <Link
                            key={subLink.name}
                            href={subLink.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-2.5 text-base font-semibold text-muted hover:text-brand transition-colors duration-150"
                          >
                            {subLink.icon}
                            <span>{subLink.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-lg font-medium text-main border-b border-border/50 pb-2"
                    >
                      {link.name}
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </nav>
            <div className="flex flex-col gap-3 pt-2">
              <Link
                href="/pricing"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center border border-border/50 text-main py-3 rounded-full font-semibold text-base"
              >
                Get Started
              </Link>
              <Link
                href="/book-a-call"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-brand text-white py-3 rounded-full font-semibold text-base"
              >
                Book a Call
                <ArrowRight className="w-4.5 h-4.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
