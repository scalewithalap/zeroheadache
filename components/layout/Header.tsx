"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Menu,
  X,
  Mail,
  HelpCircle,
  HeartPlus,
  Sparkles,
  Home,
  Wind,
  Zap,
  Bug,
  Sun,
  Droplets,
  Scale,
  GitFork,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Image from "next/image";
import { industries } from "@/lib/industries";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mounted, setMounted] = useState(false);
  const isInitialScroll = useRef(true);
  const upScrollRef = useRef<number>(0);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (isInitialScroll.current) return;
    const previous = scrollY.getPrevious() ?? 0;
    const diff = latest - previous;

    if (latest > 20) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    // Ignore huge jumps from page refresh
    if (Math.abs(diff) > 150) return;

    if (diff > 0) {
      // Scrolling down: reset accumulator and hide if past threshold
      upScrollRef.current = 0;
      if (latest > 150) {
        setIsHidden(true);
      }
    } else if (diff < 0) {
      // Scrolling up: accumulate distance
      upScrollRef.current += Math.abs(diff);

      // Reveal if accumulated > 150px or back near the top
      if (upScrollRef.current > 150 || latest <= 50) {
        setIsHidden(false);
      }
    }
  });

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      setIsScrolled(window.scrollY > 20);
    }
    const timer = setTimeout(() => {
      isInitialScroll.current = false;
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setIsHidden(false);
    if (typeof window !== "undefined") {
      setIsScrolled(window.scrollY > 20);
    } else {
      setIsScrolled(false);
    }
    upScrollRef.current = 0;
  }, [pathname]);

  const industryIcons: Record<string, React.ReactNode> = {
    "weight-loss-wellness-clinics": <HeartPlus className="w-4 h-4 shrink-0" />,
    "medspas-aesthetics-centers": <Sparkles className="w-4 h-4 shrink-0" />,
    "elderly-care-in-home-services": <Home className="w-4 h-4 shrink-0" />,
    "hvac-repairing-services": <Wind className="w-4 h-4 shrink-0" />,
    "electricians-electrical-services": <Zap className="w-4 h-4 shrink-0" />,
    "pest-termite-control-services": <Bug className="w-4 h-4 shrink-0" />,
    "solar-panel-installation-services": <Sun className="w-4 h-4 shrink-0" />,
    "roofing-exteriors-services": <ShieldCheck className="w-4 h-4 shrink-0" />,
    "plumbing-cleaning-services": <Droplets className="w-4 h-4 shrink-0" />,
    "law-firms-legal-practices": <Scale className="w-4 h-4 shrink-0" />,
  };

  const navLinks = [
    {
      name: "Solutions",
      href: "/solutions",
    },
    {
      name: "Industries",
      href: "/#industries",
      dropdown: industries.map((ind) => ({
        name: ind.name,
        href: `/industries/${ind.id}`,
        icon: industryIcons[ind.id] || <Home className="w-4 h-4 shrink-0" />,
      })),
    },
    { name: "Pricing", href: "/pricing" },
    {
      name: "Case Studies",
      href: "/case-studies",
    },
    {
      name: "Resources",
      href: "#",
      dropdown: [
        {
          name: "Integrations",
          href: "/integrations",
          icon: <GitFork className="w-4 h-4 shrink-0" />,
        },
        {
          name: "Contact Us",
          href: "/contact",
          icon: <Mail className="w-4 h-4 shrink-0" />,
        },
        {
          name: "About Us",
          href: "/about",
          icon: <UsersRound className="w-4 h-4 shrink-0" />,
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
      <motion.header
        initial="visible"
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={isHidden ? "hidden" : "visible"}
        transition={{ type: "spring", stiffness: 300, damping: 30, mass: 1 }}
        className={`fixed top-0 left-0 right-0 z-50 ${mounted ? "transition-all duration-300" : ""} ${
          isScrolled
            ? "py-1.25 backdrop-blur-md border border-transparent"
            : "py-1 border-b border-border/80 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl rounded-full flex items-center justify-between py-2 border ${mounted ? "transition-all duration-300" : ""} ${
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
                isScrolled ? "h-7 sm:h-8 md:h-9" : "h-9 sm:h-10 md:h-11"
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

                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand translate-y-1 opacity-0 group-hover/dropdown:translate-y-0 group-hover/dropdown:opacity-100 transition-all duration-300 pointer-events-none" />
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
                          className="group flex items-center gap-3 px-3.5 py-2 rounded-xl hover:bg-brand/5 text-base font-semibold text-main hover:text-brand transition-colors duration-150"
                        >
                          <div className="w-8 h-8 rounded-lg bg-brand/5 flex items-center justify-center text-brand shrink-0 group-hover:bg-brand/10 transition-all duration-200">
                            {subLink.icon}
                          </div>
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
              className={`inline-flex items-center justify-center gap-1.5 bg-brand text-white font-semibold text-lg px-6 py-1.75 ${isScrolled ? "rounded-full" : "rounded-xl"} hover:bg-transparent hover:text-brand border-2 border-brand transition-all duration-200 shadow-md group cursor-pointer`}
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
      </motion.header>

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
