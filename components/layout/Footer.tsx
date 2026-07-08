"use client";

import React from "react";
import {
  ShieldCheck,
  Mail,
  Clock,
  Zap,
  Database,
  Calendar,
  CircleDollarSign,
} from "lucide-react";
import { LogoMarquee } from "../shared/logo-marquee";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://zeroheadache.co/pricing",
        name: "Zero Headache",
        serviceType: "Managed Lead Capture, Qualification, and Booking Service",
        provider: {
          "@type": "Organization",
          name: "Zero Headache",
          url: "https://zeroheadache.co",
          logo: "https://zeroheadache.co/logo.webp",
        },
        description:
          "AI-native managed service that answers, qualifies, and books every inbound lead across 10 channels 24/7/365, then syncs each booking to your CRM.",
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: "997",
          highPrice: "2997",
          priceValuedType: "Monthly Subscription",
        },
        areaServed: ["US", "GB", "EU", "AU", "NZ", "AE", "IN", "JP", "SG"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Service Plans",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Launch Plan",
              },
              price: "997.00",
              priceCurrency: "USD",
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Scale Plan",
              },
              price: "1997.00",
              priceCurrency: "USD",
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Growth Plan",
              },
              price: "2997.00",
              priceCurrency: "USD",
            },
          ],
        },
      },
    ],
  };

  return (
    <>
      {/* Inject JSON-LD to Head */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      {/* FINAL CTA SECTION */}
      <section className="cta-gradient pt-18 pb-10 text-main relative overflow-hidden text-center border-t border-border/80">
        {/* Background animation blobs */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-80">
          <div className="absolute opacity-70 top-[10%] left-[25%] w-[350px] h-[350px] rounded-full bg-accent/15 filter blur-3xl animate-glow-1" />
          <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] rounded-full bg-accent-2/10 filter blur-3xl animate-glow-3" />
        </div>

        <div className="mx-auto max-w-5xl px-2 relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-brand/5 px-3.5 py-1 rounded-full text-sm font-sans uppercase tracking-widest text-brand mb-6">
            <Zap className="w-3.5 h-3.5 fill-brand/20" />
            Scale On Autopilot
          </span>

          <div className="relative max-w-3xl mx-auto mb-2">
            <h2 className="italic text-5xl md:text-6xl lg:text-7xl font-serif text-main leading-none tracking-tight mb-6">
              Get Fully Booked
              <br />
              <span className="text-gradient">With Zero Headache.</span>
            </h2>
          </div>

          <p className="text-lg md:text-xl font-medium max-w-2xl mx-auto mb-6 text-muted">
            Secure your lead pipeline 24/7/365. Stop sending callers to
            voicemail. Start locking in high-value bookings automatically.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto mb-8">
            <a
              href="/book-a-call"
              className="w-full sm:w-auto inline-flex items-center hover:scale-105 justify-center gap-1.5 bg-brand text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-md group cursor-pointer"
            >
              <Clock className="w-4 h-4" />
              Book a Call
            </a>
            <a
              href="/pricing"
              className="w-full gap-1.5 sm:w-auto inline-flex items-center hover:scale-105 justify-center border border-border bg-surface/50 hover:bg-surface-2 text-main font-semibold px-8 py-4 rounded-full transition-all duration-200 cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              Get Started Now
            </a>
          </div>

          {/* Trust points footer */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-md text-muted font-sans mt-8 border-t border-border pt-6">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-brand" />
              &lt;60s Response SLA
            </span>
            <span className="text-black/50">•</span>
            <span className="flex items-center gap-1.5">
              <CircleDollarSign className="w-3.5 h-3.5 text-brand" />
              Outcome-Based Pricing
            </span>
            <span className="text-black/50">•</span>
            <span className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-brand" />
              Direct CRM Synchronization
            </span>
            <span className="text-black/50">•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand" />
              Live in Days
            </span>
          </div>
        </div>

        <LogoMarquee className="pt-16" />
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0b0b12] text-zinc-100 border-t border-white/10 pt-16 pb-8 relative z-10">
        <div className="mx-auto max-w-7xl px-2">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mb-12">
            {/* Column 1: Brand Wordmark */}
            <div className="md:col-span-4 space-y-2">
              <Link href="#" className="flex items-center">
                <Image
                  src="/logo-light.webp"
                  alt="Zero Headache Logo"
                  width={140}
                  height={42}
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </Link>
              <p className="text-md text-white/70 leading-relaxed font-medium max-w-sm">
                Every inbound lead — answered, qualified, and booked while you
                sleep. Please note: we capture your leads, we don't generate
                them.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <a
                  href="https://x.com/scalewithalap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
                  aria-label="X (formerly Twitter)"
                >
                  <span
                    className="w-4 h-4 bg-current cursor-pointer"
                    style={{
                      maskImage: "url(https://cdn.simpleicons.org/x)",
                      maskRepeat: "no-repeat",
                      maskPosition: "center",
                      maskSize: "contain",
                      WebkitMaskImage: "url(https://cdn.simpleicons.org/x)",
                      WebkitMaskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      WebkitMaskSize: "contain",
                    }}
                  />
                </a>
                <a
                  href="https://www.linkedin.com/in/scalewithalap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
                  aria-label="LinkedIn"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
                    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/scalewithalap/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
                  aria-label="GitHub"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/scalewithalap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
                  aria-label="Instagram"
                >
                  <span
                    className="w-4 h-4 bg-current cursor-pointer"
                    style={{
                      maskImage: "url(https://cdn.simpleicons.org/instagram)",
                      maskRepeat: "no-repeat",
                      maskPosition: "center",
                      maskSize: "contain",
                      WebkitMaskImage:
                        "url(https://cdn.simpleicons.org/instagram)",
                      WebkitMaskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      WebkitMaskSize: "contain",
                    }}
                  />
                </a>
                <a
                  href="https://www.youtube.com/@scalewithalap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
                  aria-label="YouTube"
                >
                  <span
                    className="w-4 h-4 bg-current cursor-pointer"
                    style={{
                      maskImage: "url(https://cdn.simpleicons.org/youtube)",
                      maskRepeat: "no-repeat",
                      maskPosition: "center",
                      maskSize: "contain",
                      WebkitMaskImage:
                        "url(https://cdn.simpleicons.org/youtube)",
                      WebkitMaskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      WebkitMaskSize: "contain",
                    }}
                  />
                </a>
                <a
                  href="https://www.threads.com/@scalewithalap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
                  aria-label="Threads"
                >
                  <span
                    className="w-4 h-4 bg-current cursor-pointer"
                    style={{
                      maskImage: "url(https://cdn.simpleicons.org/threads)",
                      maskRepeat: "no-repeat",
                      maskPosition: "center",
                      maskSize: "contain",
                      WebkitMaskImage:
                        "url(https://cdn.simpleicons.org/threads)",
                      WebkitMaskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      WebkitMaskSize: "contain",
                    }}
                  />
                </a>
              </div>
            </div>

            {/* Column 2: Nav links */}
            <div className="md:col-span-4 grid grid-cols-2 gap-4 pl-4">
              <div>
                <div className="underline underline-offset-2 text-md font-sans uppercase tracking-wider text-white/90 mb-4">
                  Product
                </div>
                <ul className="space-y-2 text-md font-medium text-white/70">
                  <li>
                    <a
                      href="#how-it-works"
                      className="hover:text-accent transition-colors"
                    >
                      How it Works
                    </a>
                  </li>
                  <li>
                    <a
                      href="#roi-calculator"
                      className="hover:text-accent transition-colors"
                    >
                      ROI Calculator
                    </a>
                  </li>
                  <li>
                    <a
                      href="#industries"
                      className="hover:text-accent transition-colors"
                    >
                      Industries
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pricing"
                      className="hover:text-accent transition-colors"
                    >
                      Pricing
                    </a>
                  </li>
                </ul>
              </div>
              <div className="pl-4">
                <div className="underline underline-offset-2 text-md font-sans uppercase tracking-wider text-white/90 mb-4">
                  Company
                </div>
                <ul className="space-y-2 text-md font-medium text-white/70">
                  <li>
                    <a
                      href="#faq"
                      className="hover:text-accent transition-colors"
                    >
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      className="hover:text-accent transition-colors"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="/security"
                      className="hover:text-accent transition-colors"
                    >
                      Security & Data
                    </a>
                  </li>
                  <li>
                    <a
                      href="/case-studies"
                      className="hover:text-accent transition-colors"
                    >
                      Case Studies
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Column 3: Legal */}
            <div className="md:col-span-4 pl-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="underline underline-offset-2 text-md font-sans uppercase tracking-wider text-white/90 mb-4">
                    Policies
                  </div>
                  <ul className="space-y-2 text-md font-medium text-white/70">
                    <li className="hover:text-accent transition-colors">
                      <a href="/legal/privacy-policy">Privacy Policy</a>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <a href="/legal/terms-of-service">Terms of Service</a>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <a href="/legal/refund-policy">Refund Policy</a>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <a href="/legal/cookie-policy">Cookie Policy</a>
                    </li>
                  </ul>
                </div>
                <div>
                  <div className="underline underline-offset-2 text-md font-sans uppercase tracking-wider text-white/90 mb-4">
                    Legal
                  </div>
                  <ul className="space-y-2 text-md font-medium text-white/70">
                    <li className="hover:text-accent transition-colors">
                      <a href="/legal/subprocessors">Sub-processors</a>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <a href="/legal/acceptable-use">Acceptable Use</a>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <a href="/legal/dpa">Data Processing (DPA)</a>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <a href="/legal/sla-terms">SLA Guarantee</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom copyright */}
          <div className="border-t flex justify-center sm:justify-between items-center border-white/10 pt-8 text-center sm:text-left text-md text-white/70 font-medium">
            <div>
              Copyright © {new Date().getFullYear()} Zero Headache. All rights
              reserved.
            </div>
            <div className="flex items-center gap-1.5 hover:text-accent transition-colors cursor-pointer">
              <Mail className="w-4 h-4" />
              <a href="mailto:contact@zeroheadache.co" className="">
                contact@zeroheadache.co
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
