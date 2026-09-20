"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FileText,
  ShieldCheck,
  Scale,
  Cookie,
  Brain,
  Undo2,
  ChevronDown,
} from "lucide-react";

export const legalLinks = [
  { name: "Privacy Policy", href: "/legal/privacy-policy", icon: ShieldCheck },
  { name: "Terms of Service", href: "/legal/terms-of-service", icon: Scale },
  { name: "Cookie Policy", href: "/legal/cookie-policy", icon: Cookie },
  {
    name: "Data Processing Agreement",
    href: "/legal/dpa",
    icon: FileText,
  },
  {
    name: "Refund & Billing Policy",
    href: "/legal/refund-policy",
    icon: Undo2,
  },
  {
    name: "AI Disclosure Statement",
    href: "/legal/ai-disclosure",
    icon: Brain,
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
      <div className="md:hidden w-full relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full flex items-center justify-between bg-surface border border-border px-5 py-4 rounded-2xl font-semibold text-main shadow-xs"
          aria-expanded={isDropdownOpen}
          aria-label="Toggle legal pages navigation"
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
          <div className="absolute top-16 left-0 right-0 z-50 bg-surface border border-border rounded-2xl shadow-xl p-3 flex flex-col gap-1 max-h-90 overflow-y-auto mt-2">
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
      <aside className="hidden md:block md:col-span-4 sticky top-28 bg-surface border border-border p-4 rounded-3xl shadow-xs space-y-2 h-fit">
        <nav className="flex flex-col gap-1">
          {legalLinks.map((link) => {
            const LinkIcon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-medium text-sm transition-colors ${
                  pathname === link.href
                    ? "bg-brand/5 text-brand font-semibold border-l-4 border-brand pl-4"
                    : "text-muted hover:bg-brand/5 hover:text-main"
                }`}
              >
                <LinkIcon
                  className={`w-4.5 h-4.5 ${pathname === link.href ? "text-brand" : "text-muted"}`}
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
