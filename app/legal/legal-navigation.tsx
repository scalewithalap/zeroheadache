"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FileText,
  ShieldCheck,
  Scale,
  Database,
  Cookie,
  UserCheck,
  Brain,
  Video,
  MessageSquare,
  HelpCircle,
  Undo2,
  ChevronDown,
} from "lucide-react";

const legalLinks = [
  { name: "Privacy Policy", href: "/legal/privacy-policy", icon: ShieldCheck },
  { name: "Terms of Service", href: "/legal/terms-of-service", icon: Scale },
  { name: "Data Processing Agreement", href: "/legal/dpa", icon: FileText },
  { name: "Sub-processor List", href: "/legal/subprocessors", icon: Database },
  { name: "Cookie Policy", href: "/legal/cookie-policy", icon: Cookie },
  {
    name: "Acceptable Use Policy",
    href: "/legal/acceptable-use",
    icon: UserCheck,
  },
  {
    name: "AI Disclosure Statement",
    href: "/legal/ai-disclosure",
    icon: Brain,
  },
  {
    name: "Call Recording & Consent",
    href: "/legal/call-recording",
    icon: Video,
  },
  {
    name: "SMS / Messaging Terms",
    href: "/legal/sms-terms",
    icon: MessageSquare,
  },
  { name: "SLA / Guarantee Terms", href: "/legal/sla-terms", icon: HelpCircle },
  {
    name: "Refund & Billing Policy",
    href: "/legal/refund-policy",
    icon: Undo2,
  },
];

export default function LegalNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const activeLink =
    legalLinks.find((link) => link.href === pathname) || legalLinks[0];

  const handleSelectPage = (href: string) => {
    router.push(href);
    setIsDropdownOpen(false);
  };

  const ActiveIcon = activeLink.icon;

  return (
    <>
      {/* MOBILE NAVIGATION DROPDOWN */}
      <div className="lg:hidden w-full relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full flex items-center justify-between bg-surface border border-border px-5 py-4 rounded-2xl font-semibold text-main shadow-xs"
        >
          <span className="flex items-center gap-3">
            <ActiveIcon className="w-5 h-5 text-brand" />
            {activeLink.name}
          </span>
          <ChevronDown
            className={`w-5 h-5 text-muted transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isDropdownOpen && (
          <div className="absolute top-[64px] left-0 right-0 z-50 bg-surface border border-border rounded-2xl shadow-xl p-3 flex flex-col gap-1 max-h-[360px] overflow-y-auto mt-2">
            {legalLinks.map((link) => {
              const LinkIcon = link.icon;
              return (
                <button
                  key={link.name}
                  onClick={() => handleSelectPage(link.href)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-left text-sm transition-colors cursor-pointer ${
                    pathname === link.href
                      ? "bg-brand/5 text-brand font-semibold"
                      : "text-muted hover:bg-surface-2 hover:text-main"
                  }`}
                >
                  <LinkIcon
                    className={`w-4 h-4 ${pathname === link.href ? "text-brand" : "text-muted"}`}
                  />
                  {link.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* DESKTOP SIDEBAR NAVIGATION */}
      <aside className="hidden lg:block lg:col-span-4 sticky top-28 bg-surface border border-border p-6 rounded-3xl shadow-xs space-y-2">
        <div className="text-sm font-sans uppercase tracking-widest text-brand bg-brand/5 border border-brand/10 px-3 py-1.5 rounded-lg w-fit mb-6 font-bold">
          Compliance Center
        </div>
        <nav className="flex flex-col gap-1">
          {legalLinks.map((link) => {
            const LinkIcon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors ${
                  pathname === link.href
                    ? "bg-brand/5 text-brand font-semibold border-l-4 border-brand pl-3"
                    : "text-muted hover:bg-surface-2 hover:text-main"
                }`}
              >
                <LinkIcon
                  className={`w-4 h-4 ${pathname === link.href ? "text-brand" : "text-muted"}`}
                />
                {link.name}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
