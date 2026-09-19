"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Menu,
  X,
  Mail,
  HelpCircle,
  Sparkles,
  Wind,
  Zap,
  Bug,
  Sun,
  Droplets,
  GitFork,
  ShieldCheck,
  UsersRound,
  BotMessageSquare,
  PhoneIncoming,
  Send,
  Building2,
  Factory,
  FolderKanban,
  DollarSign,
  BookOpen,
  Warehouse,
  Trash2,
  Wrench,
  Hammer,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { industries } from "@/lib/industries";

type DropdownItem = {
  name: string;
  href: string;
  icon?: React.ReactNode;
  subtitle?: string;
};

type NavLink = {
  name: string;
  href: string;
  icon?: React.ReactNode;
  dropdown?: DropdownItem[];
};

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverDarkSection, setIsOverDarkSection] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Use IntersectionObserver to detect dark sections without forced reflows
    if (typeof IntersectionObserver !== "undefined") {
      const darkElements = document.querySelectorAll(
        ".bg-zinc-950, .bg-zinc-900, footer, [class*='bg-[#0b0b12]'], #channels",
      );

      const intersectingMap = new Map<Element, boolean>();

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            intersectingMap.set(entry.target, entry.isIntersecting);
          });
          const anyDark = Array.from(intersectingMap.values()).some(Boolean);
          setIsOverDarkSection(anyDark);
        },
        {
          // Header height is 80px: check if element intersects the top 80px of viewport
          rootMargin: "0px 0px -90% 0px",
          threshold: 0,
        },
      );

      darkElements.forEach((el) => observer.observe(el));

      return () => {
        window.removeEventListener("scroll", handleScroll);
        observer.disconnect();
      };
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const industryIcons: Record<string, React.ReactNode> = {
    realtors: <Building2 className="w-5 h-5 shrink-0" />,
    "auto-repair": <Wrench className="w-5 h-5 shrink-0" />,
    "commercial-cleaning": <Sparkles className="w-5 h-5 shrink-0" />,
    electrical: <Zap className="w-5 h-5 shrink-0" />,
    plumbing: <Droplets className="w-5 h-5 shrink-0" />,
    hvac: <Wind className="w-5 h-5 shrink-0" />,
    "home-renovation": <Hammer className="w-5 h-5 shrink-0" />,
    roofers: <ShieldCheck className="w-5 h-5 shrink-0" />,
    "pest-control": <Bug className="w-5 h-5 shrink-0" />,
    "junk-removal": <Trash2 className="w-5 h-5 shrink-0" />,
    solar: <Sun className="w-5 h-5 shrink-0" />,
    "garage-door-repair": <Warehouse className="w-5 h-5 shrink-0" />,
  };

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.includes("#")) {
      const [targetPath, hash] = href.split("#");
      const currentPath = window.location.pathname;

      if (currentPath === targetPath || (targetPath === "" && hash)) {
        e.preventDefault();
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          window.history.pushState(null, "", href);
        }
      }
    }
  };

  const navLinks: NavLink[] = [
    {
      name: "Solutions",
      href: "/solutions",
      icon: <Zap className="w-4 h-4 shrink-0" strokeWidth={2.5} />,
      dropdown: [
        {
          name: "Speed-to-Lead",
          href: "/solutions#speed-to-lead",
          icon: <BotMessageSquare className="w-5 h-5 shrink-0" />,
          subtitle: "Responds to every lead, 24/7",
        },
        {
          name: "AI Receptionist",
          href: "/solutions#receptionist",
          icon: <PhoneIncoming className="w-5 h-5 shrink-0" />,
          subtitle: "Answer, qualify & book, 24/7",
        },
        {
          name: "Outbound Campaigns",
          href: "/solutions#outbound",
          icon: <Send className="w-5 h-5 shrink-0" />,
          subtitle: "Recover dead leads, 24/7",
        },
      ],
    },
    {
      name: "Industries",
      href: "/industries",
      icon: <Factory className="w-4 h-4 shrink-0" strokeWidth={2.5} />,
      dropdown: industries.map((ind) => ({
        name: ind.name,
        href: `/industries/${ind.id}`,
        icon: industryIcons[ind.id],
        subtitle: ind.subtitle,
      })),
    },
    {
      name: "Resources",
      href: "#",
      icon: <BookOpen className="w-4 h-4 shrink-0" strokeWidth={2.5} />,
      dropdown: [
        ...(() => {
          const SHOW_CASE_STUDIES_LINK = false;
          return SHOW_CASE_STUDIES_LINK
            ? [
                {
                  name: "Case Studies",
                  href: "/case-studies",
                  icon: <FolderKanban className="w-5 h-5 shrink-0" />,
                  subtitle: "Real business results",
                },
              ]
            : [];
        })(),
        {
          name: "Integrations",
          href: "/integrations",
          icon: <GitFork className="w-5 h-5 shrink-0" />,
          subtitle: "CRMs & Channels",
        },
        {
          name: "Talk to Our AI",
          href: "/try-our-ai",
          icon: <BotMessageSquare className="w-5 h-5 shrink-0" />,
          subtitle: "Experience Zeha AI",
        },
        {
          name: "Contact Us",
          href: "/contact",
          icon: <Mail className="w-5 h-5 shrink-0" />,
          subtitle: "Get in touch with us",
        },
        {
          name: "About Us",
          href: "/about",
          icon: <UsersRound className="w-5 h-5 shrink-0" />,
          subtitle: "Our story & mission",
        },
      ],
    },
    {
      name: "Pricing",
      href: "/pricing",
      icon: <DollarSign className="w-4 h-4 shrink-0" strokeWidth={2.5} />,
    },
    {
      name: "FAQs",
      href: "/faq",
      icon: <HelpCircle className="w-4 h-4 shrink-0" strokeWidth={2.5} />,
    },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 border-b right-0 z-50 transition-all duration-300 ${
          isMobileMenuOpen || isOverDarkSection
            ? "bg-surface shadow-sm border-transparent py-2.5 md:py-3"
            : isScrolled
              ? "bg-surface/30 shadow-sm backdrop-blur-lg border-transparent py-2.5 md:py-3"
              : "bg-transparent border-border/80 backdrop-blur-md py-3 md:py-3.5"
        }`}
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between px-2 md:px-0 relative">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.webp"
              alt="Zero Headache Logo"
              width={250}
              height={100}
              className={`w-auto object-contain ${isScrolled ? "h-8 sm:h-9 md:h-10" : "h-7.5 sm:h-8.5 md:h-10.5"} transition-all duration-300`}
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
                      className="relative flex items-center gap-1.25 text-lg font-medium text-main hover:text-brand transition-colors duration-200 cursor-pointer group/nav py-0.5"
                    >
                      {link.icon && <span>{link.icon}</span>}
                      <span>{link.name}</span>
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand translate-y-1 opacity-0 group-hover/dropdown:translate-y-0 group-hover/dropdown:opacity-100 transition-all duration-300 pointer-events-none" />
                    </Link>
                    {/* Dropdown Menu Panel */}
                    <div
                      className={`absolute top-[calc(100%-5px)] ${
                        link.name === "Industries"
                          ? "left-60 -translate-x-1/2"
                          : "left-1/2 -translate-x-1/2"
                      } mt-2 bg-surface border border-border/60 rounded-2xl shadow-xl opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-250 z-50 transform origin-top scale-95 group-hover/dropdown:scale-100 ${
                        link.name === "Resources"
                          ? "w-64 p-2 flex flex-col gap-0.5"
                          : link.name === "Solutions"
                            ? "w-72 p-2 flex flex-col gap-0.5"
                            : "w-max max-w-[90vw] p-3.5 grid grid-cols-3 gap-x-3 gap-y-0.5"
                      }`}
                    >
                      {link.dropdown.map((subLink) => (
                        <Link
                          key={subLink.name}
                          href={subLink.href}
                          onClick={(e) => handleSmoothScroll(e, subLink.href)}
                          className={`group flex ${
                            subLink.subtitle
                              ? "items-start gap-3.5 py-2.5"
                              : "items-center gap-3 py-2"
                          } px-3.5 rounded-xl hover:bg-brand/5 text-base font-semibold text-main hover:text-brand transition-colors duration-150`}
                        >
                          <div
                            className={`w-10 h-10 rounded-lg bg-brand/5 flex items-center justify-center text-brand group-hover:text-white shrink-0 group-hover:bg-brand transition-all duration-200 ${
                              subLink.subtitle ? "mt-0.5" : ""
                            }`}
                          >
                            {subLink.icon}
                          </div>
                          <div className="flex flex-col items-start justify-center h-full">
                            <span>{subLink.name}</span>
                            {subLink.subtitle && (
                              <span className="text-xs font-normal text-muted line-clamp-1 group-hover:text-main/90 transition-colors leading-none">
                                {subLink.subtitle}
                              </span>
                            )}
                          </div>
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
                  className="relative flex items-center gap-0.75 text-lg font-medium text-main hover:text-brand transition-colors duration-200 group/nav py-0.5"
                >
                  {link.icon && <span>{link.icon}</span>}
                  <span>{link.name}</span>
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand translate-y-1 opacity-0 group-hover/nav:translate-y-0 group-hover/nav:opacity-100 transition-all duration-300 pointer-events-none" />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/try-our-ai"
              className="hidden items-center justify-center gap-1.5 bg-transparent text-brand hover:bg-brand hover:text-white font-semibold text-base px-4 py-1.5 rounded-xl border-2 border-brand transition-all duration-200 shadow-sm cursor-pointer"
            >
              <PhoneIncoming className="w-4 h-4 mt-0.5" />
              Try Our AI
            </Link>
            {/* CTA */}
            <Link
              href="/book-a-call"
              className="inline-flex items-center justify-center gap-1.5 bg-brand text-white font-semibold text-base px-4 py-1.5 rounded-xl hover:bg-transparent hover:text-brand border-2 border-brand transition-all duration-200 shadow-md group cursor-pointer"
            >
              Book a Call
              <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Menu Actions */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="cursor-pointer text-main block md:hidden"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-12 z-40 bg-surface border-t border-border/60 p-5 sm:p-8 md:hidden flex flex-col justify-between overflow-y-auto sleek-scrollbar pb-8"
          >
            <div className="flex flex-row items-center gap-2.5 sm:gap-3.5 w-full pb-2">
              <Link
                href="/book-a-call"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 flex items-center justify-center gap-1.5 bg-brand text-white border-2 border-brand py-2.25 px-2.75 rounded-xl font-semibold text-md sm:text-lg whitespace-nowrap"
              >
                Book a Call
                <ArrowRight className="w-4.5 h-4.5" strokeWidth={2.5} />
              </Link>
              <Link
                href="/try-our-ai"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 flex items-center justify-center gap-1.5 border-2 border-brand text-brand py-2.25 px-2.75 rounded-xl font-semibold text-md sm:text-lg whitespace-nowrap"
              >
                <PhoneIncoming className="w-4 h-4" strokeWidth={2.5} />
                Try our AI
              </Link>
            </div>
            <nav className="flex flex-col -mt-1">
              {navLinks.map((link, idx) => {
                const isLast = idx === navLinks.length - 1;
                return (
                  <React.Fragment key={link.name}>
                    {link.dropdown ? (
                      <div
                        className={`flex flex-col gap-3 ${isLast ? "" : "border-b border-border"} pb-1`}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="text-lg font-bold text-main pt-4"
                        >
                          {link.name}
                        </Link>
                        <div className="flex flex-col gap-3.5 pl-4 pb-4">
                          {link.dropdown.map((subLink) => (
                            <Link
                              key={subLink.name}
                              href={subLink.href}
                              onClick={(e) => {
                                setIsMobileMenuOpen(false);
                                handleSmoothScroll(e, subLink.href);
                              }}
                              className="flex items-center gap-3 text-sm font-semibold text-muted hover:text-brand transition-colors duration-150"
                            >
                              {subLink.icon}
                              <div className="flex flex-col">
                                <span className="leading-tight">
                                  {subLink.name}
                                </span>
                                {subLink.subtitle && (
                                  <span className="text-xs font-medium text-muted/80 line-clamp-1 leading-tight">
                                    {subLink.subtitle}
                                  </span>
                                )}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`text-lg font-semibold text-main flex items-center gap-1 ${isLast ? "py-3" : "border-b border-border py-3"}`}
                      >
                        {link.icon && (
                          <span className="text-main">{link.icon}</span>
                        )}
                        <span>{link.name}</span>
                      </Link>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
