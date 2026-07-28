"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

export default function TeamSection({ className }: { className?: string }) {
  return (
    <section
      className={`relative z-10 w-full px-2 md:px-0 ${
        className || "bg-surface py-12 md:py-18"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-4 md:mb-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.1 }}
            className="flex items-center justify-center gap-3 mb-2.5 md:mb-4"
          >
            <div className="h-px w-8 bg-brand/30" />
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-widest text-brand">
              The Brains Behind
              <span className="hidden md:inline"> Zero Headache</span>
            </p>
            <div className="h-px w-8 bg-brand/30" />
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.15 }}
            className="italic text-4xl sm:text-5xl md:text-6xl text-main mb-2.5 md:mb-3.5 leading-9.5 md:leading-none ml-2 tracking-[-0.5]"
          >
            Meet the Team that{" "}
            <span className="text-gradient-underline">
              Makes the Magic Happens.
            </span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-6xl md:px-10"
          >
            <span className="block md:hidden">
              Our founders combine years of building global AI systems with
              hands-on business operations and legal compliance.
            </span>
            <span className="hidden md:inline">
              Zero Headache is backed by a team dedicated to your business. Our
              founders bring deep experience in building global AI systems,
              running operations smoothly, and keeping deployments compliant
              with strict regulations.
            </span>
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* Member 1: Alap Putatunda */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-surface border border-border rounded-3xl p-6 flex flex-col justify-between hover:border-brand/40 transition-colors shadow-sm group"
          >
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-border shrink-0 shadow-xs">
                  <Image
                    src="/alap.webp"
                    alt="Alap Putatunda"
                    fill
                    sizes="(max-width: 640px) 80px, 96px"
                    className="object-cover object-[center_10%] group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-main">
                    Alap Putatunda
                  </h3>
                  <p className="text-sm md:text-base text-muted font-medium">
                    Co-founder and CEO
                  </p>
                </div>
              </div>

              <p className="md:leading-snug text-muted leading-tight font-medium text-base md:text-lg mb-4">
                Ran a pharmaceutical company for six years, then stepped back
                from running it day to day and spent years building AI systems,
                automations, and websites for clients. He writes the telephony
                routing, the AI pipelines, and the booking infrastructure behind
                every deployment.
              </p>
            </div>

            <div className="pt-5 border-t border-border flex flex-col md:flex-row items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-muted font-sans font-medium">
                Personal Portfolio
              </span>
              <Link
                href="https://scalewithalap.com/"
                target="_blank"
                className="inline-flex items-center gap-1.5 text-brand hover:text-accent font-sans font-semibold text-base transition-colors"
              >
                scalewithalap.com
                <ExternalLink className="w-4 h-4" strokeWidth={2.25} />
              </Link>
            </div>
          </motion.div>

          {/* Member 2: Sayani Pal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-surface border border-border rounded-3xl p-6 flex flex-col justify-between hover:border-brand/40 transition-colors shadow-sm group"
          >
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-border shrink-0 shadow-xs">
                  <Image
                    src="/sayani.webp"
                    alt="Adv. Sayani Pal"
                    fill
                    sizes="(max-width: 640px) 80px, 96px"
                    className="object-cover object-[center_10%] group-hover:scale-110 scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-main">
                    Adv. Sayani Pal
                  </h3>
                  <p className="text-sm md:text-base text-muted font-medium">
                    Co-founder and COO
                  </p>
                </div>
              </div>

              <p className="text-muted leading-tight md:leading-snug font-medium text-base md:text-lg mb-4">
                A practicing advocate who handles civil and commercial
                litigation in West Bengal, and oversees legal compliance and
                operations for Zero Headache. She drafted our BAA agreements
                (HIPAA), consent policies, and DPDP/GDPR positions, and reviews
                every deployment in healthcare, law, and other regulated fields
                before it goes live.
              </p>
            </div>

            <div className="pt-5 border-t border-border flex flex-col md:flex-row items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-muted font-sans font-medium">
                Legal and compliance
              </span>
              <Link
                href="mailto:legal@zeroheadache.co"
                className="inline-flex items-center gap-1.5 text-brand hover:text-accent font-sans font-semibold text-base transition-colors"
              >
                legal@zeroheadache.co
                <ExternalLink className="w-4 h-4" strokeWidth={2.25} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
