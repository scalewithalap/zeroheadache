"use client";

import React from "react";
import Image from "next/image";
import { TrendingUp, Zap, ExternalLink } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";

interface FounderNoteProps {
  className?: string;
}

export default function FounderNote({
  className = "bg-bg",
}: FounderNoteProps = {}) {
  return (
    <section
      className={`py-12 md:py-18 relative overflow-hidden w-full px-2 md:px-0 ${className}`}
      id="founder-note"
    >
      <section className="mx-auto max-w-7xl">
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
              A Message From the Founder.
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
            Missed Leads Are Costing You{" "}
            <span className="text-gradient-underline">Thousands.</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.2 }}
            className="text-base md:text-lg leading-tight text-muted md:leading-snug font-medium mx-auto max-w-5xl md:px-6"
          >
            You shouldn't lose money just because you couldn't get to the phone.
            We built Zero Headache to turn those missed calls into booked jobs.
          </motion.p>
        </div>

        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-surface border border-border rounded-3xl sm:rounded-4xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch"
          >
            {/* Text Half */}
            <div className="p-5 sm:p-8 md:p-10 md:col-span-7 flex flex-col justify-center text-left relative">
              {/* Relative quote block with overlapping background quotation mark */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="relative mb-4 sm:mb-6 flex items-start gap-0.75"
              >
                <span className="text-7xl md:text-[8.5rem] mt-px font-serif text-accent select-none pointer-events-none leading-none">
                  “
                </span>
                <blockquote className="relative z-10 text-xl md:text-4xl font-serif text-main leading-tight md:leading-snug italic font-medium">
                  I kept watching local businesses lose booked jobs for one
                  reason. The phone rang while they were down in a crawl space,
                  up in a bucket truck, or in an exam room. When a customer
                  calls, they need an answer in that moment, not a callback in
                  an hour. We built Zero Headache to be that answer.
                </blockquote>
              </motion.div>

              <motion.ul
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="text-base md:text-lg text-muted font-medium leading-tight md:leading-snug mb-5 sm:mb-8 space-y-2 sm:space-y-3 list-disc pl-5 sm:pl-5.5 marker:text-brand/80 marker:text-lg sm:marker:text-xl"
              >
                <li>
                  We build, deploy, and actively manage the AI front desk for
                  your business.
                </li>
                <li>
                  After learning your business, it books appointments into your
                  calendar & CRM, 24/7.
                </li>
                <li>
                  You handle the jobs & your business. We handle the incoming
                  leads.
                </li>
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="flex flex-row items-center justify-between gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-border w-full"
              >
                <div className="flex flex-col items-start justify-center gap-0">
                  <div className="font-serif italic text-lg sm:text-2xl md:text-3xl text-main font-semibold leading-normal">
                    Alap Putatunda
                  </div>
                  <div className="text-[11px] md:text-base uppercase tracking-wider text-muted font-sans font-medium -ml-0.5 leading-none">
                    Co-Founder & CEO
                  </div>
                </div>
                <div className="flex flex-col items-end justify-center gap-0.75 md:gap-1.75 pt-2 md:pt-3.5 md:mt-0.5">
                  <div className="text-[11px] md:text-xs uppercase tracking-wider text-muted font-sans font-medium leading-none">
                    Know More About Me 👇
                  </div>
                  <Link
                    href="https://scalewithalap.com/"
                    target="_blank"
                    className="inline-flex items-center gap-1 text-base sm:text-lg text-brand font-sans font-bold hover:text-accent leading-none"
                  >
                    scalewithalap.com
                    <ExternalLink
                      strokeWidth={2.75}
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Image Half */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="md:col-span-5 relative w-full h-80 md:h-full min-h-80 md:min-h-100"
            >
              <Image
                src="/alap.webp"
                alt="Alap Putatunda"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-[center_10%]"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Stat Callouts Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4 md:mt-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex items-start md:items-center gap-1.5 bg-brand/5 border border-brand/15 text-brand px-4 py-2.5 rounded-xl w-full sm:w-auto"
          >
            <TrendingUp className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0 mt-0.75 md:mt-0" />
            <span className="text-sm md:text-base font-semibold font-sans">
              AI front-desk agents have recovered approximately{" "}
              <span className="underline underline-offset-4 decoration-1">
                $42K+ annually
              </span>{" "}
              for service businesses like yours.
            </span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="flex items-center gap-1.5 bg-accent/5 border border-accent/15 text-accent px-4 py-2.5 rounded-xl w-full sm:w-auto"
          >
            <Zap className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
            <span className="text-sm md:text-base font-semibold font-sans">
              Answers every call in{" "}
              <span className="underline underline-offset-2 decoration-1">
                under 10 seconds
              </span>
              .
            </span>
          </motion.div>
        </div>
      </section>
    </section>
  );
}
