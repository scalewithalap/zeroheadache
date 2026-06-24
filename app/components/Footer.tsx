"use client";

import React from "react";
import { ArrowRight, ShieldCheck, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://scalewithalap.com/#service",
        name: "Scale with Alap",
        serviceType: "Managed Lead Capture, Qualification, and Booking Service",
        provider: {
          "@type": "Organization",
          name: "Scale with Alap",
          url: "https://scalewithalap.com",
          logo: "https://scalewithalap.com/alap.webp",
        },
        description:
          "AI-native managed service that answers, qualifies, and books every inbound lead across 9 channels 24/7/365, then syncs each booking to your CRM.",
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: "997",
          highPrice: "2997",
          priceValuedType: "Monthly Subscription",
        },
        areaServed: "US",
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
      {
        "@type": "FAQPage",
        "@id": "https://scalewithalap.com/#faq-schema",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is this a robotic or artificial-sounding voice?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Scale with Alap uses warm, natural, human-like voice synthesis and chat models. Most callers have no idea they are speaking to an AI.",
            },
          },
          {
            "@type": "Question",
            name: "Will this replace my existing office team?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Absolutely not. Our system is designed to back up your team, not replace them. We catch overflow calls and answer after-hours queries.",
            },
          },
          {
            "@type": "Question",
            name: "Does it work with my specific CRM?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, we support automatic direct synchronization with major CRMs including ServiceTitan, Jobber, Dentrix, HubSpot, and Salesforce.",
            },
          },
        ],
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
      <section className="py-24 bg-brand text-white relative overflow-hidden text-center">
        {/* Background animation blobs */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full bg-accent-ember/30 filter blur-3xl animate-glow-1" />
          <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] rounded-full bg-accent-2/20 filter blur-3xl animate-glow-3" />
        </div>

        <div className="mx-auto max-w-4xl px-4 md:px-8 relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-white/15 px-3.5 py-1 rounded-full text-xs font-sans uppercase tracking-widest text-accent-2 mb-6">
            Get Started Today
          </span>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.08] mb-6 max-w-3xl mx-auto">
            Fill your calendar.
            <br />
            <span className="italic text-accent-2">Don't add headcount.</span>
          </h2>

          <p className="text-base md:text-lg opacity-85 leading-relaxed font-light max-w-xl mx-auto mb-10">
            Secure your lead pipeline 24/7/365. Stop sending callers to
            voicemail. Start locking in high-value bookings automatically.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-8">
            <a
              href="https://cal.com/scalewithalap/30-min-discovery-call"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-brand font-semibold px-8 py-4 rounded-full hover:bg-opacity-95 transition-all duration-200 shadow-md group cursor-pointer"
            >
              Book a 30-min call
              <ArrowRight className="w-5 h-5 text-brand transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center border border-white/20 bg-white/5 hover:bg-white/15 transition-all duration-200 text-white font-semibold px-8 py-4 rounded-full cursor-pointer"
            >
              Start your plan
            </a>
          </div>

          {/* Trust points footer */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-accent-3/80 font-sans mt-8 border-t border-white/10 pt-6">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-accent-2" /> 60s Answer SLA
            </span>
            <span>•</span>
            <span>Outcome-Based Pricing</span>
            <span>•</span>
            <span>Direct CRM Synchronization</span>
            <span>•</span>
            <span>Live in Days</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-bg text-text-main border-t border-border-color py-16 relative z-10">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mb-12">
            {/* Column 1: Brand Wordmark */}
            <div className="md:col-span-5 space-y-4">
              <a
                href="#"
                className="flex items-center gap-1 text-2xl font-serif tracking-tight text-text-main"
              >
                <span className="font-bold">Scale</span>
                <span className="text-text-muted">with</span>
                <span className="font-serif italic text-brand font-bold">
                  Alap
                </span>
              </a>
              <p className="text-xs text-text-muted leading-relaxed font-light max-w-sm">
                24/7 AI-native managed service answering, qualifying, and
                booking every inbound lead across 9 channels, synced directly to
                your CRM.
              </p>
              <div className="text-[11px] text-text-muted/80 bg-surface-2 dark:bg-surface border border-border-color rounded-lg p-3 italic leading-normal">
                "We are not a marketing, ads, SEO, or lead-generation service."
              </div>
            </div>

            {/* Column 2: Nav links */}
            <div className="md:col-span-4 grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-sans uppercase tracking-wider text-text-muted mb-4">
                  Product
                </div>
                <ul className="space-y-2 text-xs font-medium text-text-muted">
                  <li>
                    <a
                      href="#how-it-works"
                      className="hover:text-brand transition-colors"
                    >
                      How it Works
                    </a>
                  </li>
                  <li>
                    <a
                      href="#roi-calculator"
                      className="hover:text-brand transition-colors"
                    >
                      ROI Calculator
                    </a>
                  </li>
                  <li>
                    <a
                      href="#industries"
                      className="hover:text-brand transition-colors"
                    >
                      Industries
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pricing"
                      className="hover:text-brand transition-colors"
                    >
                      Pricing Options
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <div className="text-xs font-sans uppercase tracking-wider text-text-muted mb-4">
                  Trust
                </div>
                <ul className="space-y-2 text-xs font-medium text-text-muted">
                  <li>
                    <a
                      href="#faq"
                      className="hover:text-brand transition-colors"
                    >
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a
                      href="#comparison"
                      className="hover:text-brand transition-colors"
                    >
                      Comparison Matrix
                    </a>
                  </li>
                  <li>
                    <a
                      href="#founder-note"
                      className="hover:text-brand transition-colors"
                    >
                      Founder Note
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Column 3: Contact & DMs */}
            <div className="md:col-span-3 space-y-4">
              <div className="text-xs font-sans uppercase tracking-wider text-text-muted mb-4">
                Connect
              </div>
              <ul className="space-y-3 text-xs font-medium text-text-muted">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-brand" />
                  <a
                    href="mailto:hi@scalewithalap.com"
                    className="hover:text-brand transition-colors"
                  >
                    hi@scalewithalap.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-brand" />
                  <a
                    href="https://instagram.com/scalewithalap"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand transition-colors"
                  >
                    @scalewithalap
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom copyright and legal */}
          <div className="border-t border-border-color pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-text-muted font-light">
            <div>
              © {new Date().getFullYear()} Scale with Alap. All rights reserved.
            </div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-brand">
                Terms of Service
              </a>
              <a href="#" className="hover:text-brand">
                SLA Agreement
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
