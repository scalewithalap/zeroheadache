"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

export default function TeamSection({ className }: { className?: string }) {
  return (
    <section
      className={`relative z-10 w-full ${
        className || "bg-surface py-12 md:py-18"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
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
              The People Behind Zero Headache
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
            className="text-sm sm:text-base md:text-lg text-muted leading-snug font-medium mx-auto max-w-5xl md:px-6"
          >
            Zero Headache has an entire team dedicated to supporting you and
            your business. One of our founder has experience in building AI
            systems for clients across the globe, and has experience running
            businesses smoothly. The other founder is a lawyer who has
            experience keeping businesses compliant with latest regulations.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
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
                    Co-founder and AI Engineer
                  </p>
                </div>
              </div>

              <p className="text-muted leading-relaxed font-medium text-base sm:text-lg mb-4">
                Ran a pharmaceutical company for six years and exited, then
                spent years building AI systems, automations, and websites for
                clients. He writes the telephony routing, the AI pipelines, and
                the booking infrastructure behind every deployment. When you
                call our AI CSR, you are calling something he built.
              </p>
            </div>

            <div className="pt-5 border-t border-border flex items-center justify-between">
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
                    Co-founder and Legal Counsel
                  </p>
                </div>
              </div>

              <p className="text-muted leading-relaxed font-medium text-base sm:text-lg mb-4">
                An advocate who drafted the HIPAA business associate agreements,
                the call-recording consent policy, and the DPDP and GDPR
                positions on this site. She reviews every client deployment in a
                regulated vertical before it goes live, and she is the grievance
                officer named in the privacy policy.
              </p>
            </div>

            <div className="pt-5 border-t border-border flex items-center justify-between">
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
