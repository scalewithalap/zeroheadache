"use client";

import React from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  Mail,
  Zap,
  Calendar,
  CircleDollarSign,
  CalendarClock,
  DollarSign,
} from "lucide-react";
import { LogoMarquee } from "../shared/logo-marquee";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <>
      {/* FINAL CTA SECTION */}
      <section className="cta-gradient pt-12 pb-8 md:pt-18 md:pb-6 text-main relative overflow-hidden text-center w-full px-2 md:px-0">
        {/* Background animation blobs */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-80">
          <div className="absolute opacity-70 top-[10%] left-[25%] w-87.5 h-87.5 rounded-full bg-accent/15 filter blur-3xl animate-glow-1" />
          <div className="absolute bottom-[10%] right-[20%] w-100 h-100 rounded-full bg-accent-2/10 filter blur-3xl animate-glow-3" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15, delayChildren: 0.1 },
            },
          }}
          className="mx-auto max-w-full md:max-w-5xl relative z-10"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.95 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { type: "spring", stiffness: 300, damping: 25 },
              },
            }}
          >
            <span className="inline-flex items-center gap-1.5 bg-brand/5 px-3 sm:px-3.5 py-1 rounded-full text-xs md:text-sm font-sans font-medium uppercase tracking-wider md:tracking-widest text-brand mb-4 sm:mb-6 text-center">
              <Zap className="w-3.5 h-3.5 fill-brand/20 shrink-0" />
              Fully managed: we build it, we tune it.
              <span className="hidden md:inline"> You do not touch it.</span>
            </span>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.95 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { type: "spring", stiffness: 300, damping: 25 },
              },
            }}
            className="relative max-w-full md:max-w-3xl mx-auto mb-0.5 md:mb-1.5"
          >
            <h2 className="italic text-[42px] md:text-8xl font-serif text-main leading-14 md:leading-24 tracking-tight">
              Get Fully Booked with
              <br />
              <span className="text-gradient text-[60px] md:text-9xl">
                Zero Headache.
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 25 },
              },
            }}
            className="text-sm sm:text-lg md:text-xl font-medium max-w-full md:max-w-3xl mx-auto mb-4 md:mb-6 text-muted leading-tight md:leading-snug"
          >
            Local service businesses lose an average of 40% inbound leads to
            missed calls and slow replies. We deploy a custom AI agent that
            responds to every lead, qualifies it, and books the appointment
            straight onto your calendar & CRM, 24/7.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 25 },
              },
            }}
            className="flex flex-row items-center justify-center gap-2.5 sm:gap-4 max-w-xl mx-auto mb-6 sm:mb-8 w-full"
          >
            <Link
              href="/book-a-call"
              className="flex-1 sm:flex-initial inline-flex items-center hover:scale-105 justify-center gap-1.5 bg-brand text-white font-semibold px-3.5 sm:px-6 py-2.5 rounded-xl transition-all duration-200 shadow-md group cursor-pointer text-base md:text-lg whitespace-nowrap"
            >
              Book a Call
              <CalendarClock className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
            </Link>
            <Link
              href="/pricing"
              className="flex-1 sm:flex-initial gap-1.25 inline-flex items-center hover:scale-105 justify-center border border-border bg-surface hover:bg-bg text-main text-base md:text-lg font-semibold px-3.5 sm:px-6 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group whitespace-nowrap"
            >
              <DollarSign className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
              Explore Pricing
            </Link>
          </motion.div>

          {/* Trust points footer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.25 }}
            className="hidden md:flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-6 gap-y-2 text-xs sm:text-md text-main font-sans mt-6 sm:mt-8 border-t border-border pt-4 sm:pt-6 px-2 sm:px-0"
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-brand shrink-0" />
              Picks up every call in &lt;10s
            </span>
            <span className="hidden sm:inline text-black/50">•</span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-brand shrink-0" />
              Outbound follow-ups included
            </span>
            <span className="hidden sm:inline text-black/50">•</span>
            <span className="flex items-center gap-1.5">
              <CircleDollarSign className="w-3.5 h-3.5 text-brand shrink-0" />
              Zero Surprise Fees
            </span>
            <span className="hidden sm:inline text-black/50">•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand shrink-0" />
              Live in &lt;7 Business Days
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.25, delay: 0.3 }}
        >
          <LogoMarquee className="pt-3 md:pt-13" />
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0b0b12] pt-12 pb-7.5 md:pt-16 md:pb-8 relative z-10 px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.2 },
            },
          }}
          className="mx-auto max-w-7xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 items-start mb-8 md:mb-12">
            {/* Column 1: Brand Wordmark */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { type: "spring", stiffness: 300, damping: 25 },
                },
              }}
              className="sm:col-span-2 md:col-span-4 space-y-3 md:items-start items-center flex flex-col"
            >
              <Link href="/" className="flex items-center">
                <Image
                  src="/logo-light.webp"
                  alt="Zero Headache Logo"
                  width={140}
                  height={42}
                  className="h-10 md:h-12 w-auto object-contain"
                />
              </Link>
              <p className="text-sm sm:text-base text-white/85 leading-snug md:leading-normal font-medium md:text-start md:max-w-sm text-center max-w-full">
                A fully managed AI that answers every inbound lead in &lt;10
                seconds, qualifies it & books the appointment into your
                calendar, 24/7.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-0.5 md:mt-1">
                <Link
                  href="https://x.com/scalewithalap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white/5 border border-zinc-700 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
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
                </Link>
                <Link
                  href="https://www.linkedin.com/in/scalewithalap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white/5 border border-zinc-700 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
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
                </Link>
                <Link
                  href="https://github.com/scalewithalap/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white/5 border border-zinc-700 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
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
                </Link>
                <Link
                  href="https://www.instagram.com/scalewithalap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white/5 border border-zinc-700 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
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
                </Link>
                <Link
                  href="https://www.youtube.com/@scalewithalap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white/5 border border-zinc-700 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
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
                </Link>
                <Link
                  href="https://www.threads.com/@scalewithalap"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white/5 border border-zinc-700 hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-accent"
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
                </Link>
              </div>
            </motion.div>

            {/* Column 2: Nav links */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { type: "spring", stiffness: 300, damping: 25 },
                },
              }}
              className="sm:col-span-1 md:col-span-4 grid grid-cols-2 gap-4 md:pl-4"
            >
              <div>
                <div className="underline underline-offset-2 text-sm sm:text-md font-sans uppercase tracking-wider text-white/90 mb-3 sm:mb-4">
                  Product
                </div>
                <ul className="space-y-2 text-sm sm:text-md font-medium text-white/70">
                  <li>
                    <Link
                      href="/pricing"
                      className="hover:text-accent transition-colors"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/industries"
                      className="hover:text-accent transition-colors"
                    >
                      Industries
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/integrations"
                      className="hover:text-accent transition-colors"
                    >
                      Integrations
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/case-studies"
                      className="hover:text-accent transition-colors"
                    >
                      Case Studies
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <div className="underline underline-offset-2 text-sm sm:text-md font-sans uppercase tracking-wider text-white/90 mb-3 sm:mb-4">
                  Company
                </div>
                <ul className="space-y-2 text-sm sm:text-md font-medium text-white/70">
                  <li>
                    <Link
                      href="/faq"
                      className="hover:text-accent transition-colors"
                    >
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/llm-info"
                      className="hover:text-accent transition-colors"
                    >
                      LLM Info
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="hover:text-accent transition-colors"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="hover:text-accent transition-colors"
                    >
                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Column 3: Legal */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { type: "spring", stiffness: 300, damping: 25 },
                },
              }}
              className="sm:col-span-1 md:col-span-4 md:pl-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="underline underline-offset-2 text-sm sm:text-md font-sans uppercase tracking-wider text-white/90 mb-3 sm:mb-4">
                    Policies
                  </div>
                  <ul className="space-y-2 text-sm sm:text-md font-medium text-white/70">
                    <li className="hover:text-accent transition-colors">
                      <Link href="/legal/terms-of-service">
                        Terms of Service
                      </Link>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <Link href="/legal/privacy-policy">Privacy Policy</Link>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <Link href="/legal/refund-policy">Refund Policy</Link>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <Link href="/legal/cookie-policy">Cookie Policy</Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <div className="underline underline-offset-2 text-sm sm:text-md font-sans uppercase tracking-wider text-white/90 mb-3 sm:mb-4">
                    Legal
                  </div>
                  <ul className="space-y-2 text-sm sm:text-md font-medium text-white/70">
                    <li className="hover:text-accent transition-colors">
                      <Link href="/legal/sla-terms">SLA Guarantee</Link>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <Link href="/legal/hipaa">HIPAA Compliance</Link>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <Link href="/legal/acceptable-use">Acceptable Use</Link>
                    </li>
                    <li className="hover:text-accent transition-colors">
                      <Link href="/legal/dpa">Data Processing</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom copyright */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 25 },
              },
            }}
            className="border-t flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-3 sm:gap-4 border-zinc-700 pt-7 sm:pt-8 text-center sm:text-left text-md sm:text-lg text-white/70 font-medium"
          >
            <p className="leading-tight md:leading-snug">
              Copyright © {new Date().getFullYear()} Zero Headache. All rights
              reserved.
            </p>
            <div className="hidden md:flex items-center gap-1.5 hover:text-accent transition-colors cursor-pointer">
              <Mail className="w-4 h-4" />
              <Link href="mailto:contact@zeroheadache.co" className="">
                contact@zeroheadache.co
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </footer>
    </>
  );
}
