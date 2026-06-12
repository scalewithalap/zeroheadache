import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex text-sm leading-6 text-white/50 hover:text-white transition-colors"
    >
      {children}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#05031b] px-4 pb-10 pt-24 text-white sm:px-6 lg:px-8 border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="max-w-md">
            <Link
              href="/"
              className="interactive-lift inline-flex items-center gap-3"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-white text-lg font-black text-black">
                S
              </span>
              <span>
                <span className="block font-heading text-2xl font-semibold tracking-[-0.04em]">
                  Scale with Alap
                </span>
              </span>
            </Link>

            <p className="mt-7 text-sm leading-7 text-white/70">
              Scale with Alap is a fully-managed AI front desk for local service businesses. It answers every call, text, and message in under a second, 24/7, in 75+ languages, books appointments directly into the business's calendar — and guarantees booked appointments in the first 14 days or the setup fee back.
            </p>

            <div className="mt-7 flex flex-col gap-3 text-sm text-white/70">
              <Link
                href="mailto:hi@scalewithalap.com"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="size-4" />
                hi@scalewithalap.com
              </Link>
            </div>
            
            <div className="mt-8 flex items-center gap-4">
              <Button className="bg-white text-black hover:bg-neutral-200 rounded-full font-bold px-8" asChild>
                <Link href="/get-started">
                  Get Started
                </Link>
              </Button>
              <Button variant="outline" className="rounded-full px-8 bg-transparent border-white/20 text-white hover:bg-white/10" asChild>
                <Link href="/contact">
                  Book a Call
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-8 grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-6">
                Company
              </h3>
              <ul className="flex flex-col gap-4">
                <li><FooterLink href="/about">About</FooterLink></li>
                <li><FooterLink href="/how-it-works">How It Works</FooterLink></li>
                <li><FooterLink href="/pricing">Pricing</FooterLink></li>
                <li><FooterLink href="/faq">FAQ</FooterLink></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-6">
                Connect
              </h3>
              <ul className="flex flex-col gap-4">
                <li><FooterLink href="/contact">Book a Call</FooterLink></li>
                <li><FooterLink href="https://x.com/scalewithalap">Twitter / X</FooterLink></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col sm:flex-row justify-between items-center border-t border-white/10 pt-8 text-xs text-white/40">
          <p>
            &copy; {new Date().getFullYear()} Scale with Alap. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <span>Guaranteed ROI</span>
            <span>Fully Managed</span>
            <span>14-Day Pilot</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
