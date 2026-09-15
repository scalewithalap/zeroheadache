"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { TestimonialMarquee } from "../shared/testimonials-marquee";
import { LogoMarquee } from "../shared/logo-marquee";
import { TrustLine } from "../shared/trust-line";
import { SHOW_TESTIMONIALS } from "@/lib/feature-flags";
import {
  Calendar,
  CalendarClock,
  PhoneIncoming,
  ShieldCheck,
} from "lucide-react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loadVideo, setLoadVideo] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    // Defer loading heavy background video until after critical resources & paint
    const timer = setTimeout(() => {
      if (typeof window !== "undefined") {
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(() => setLoadVideo(true));
        } else {
          setLoadVideo(true);
        }
      }
    });

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loadVideo && videoRef.current) {
      videoRef.current.playbackRate = 1.25;
    }
  }, [loadVideo]);

  return (
    <section className="relative min-h-screen flex flex-col items-center overflow-hidden bg-bg select-none w-full">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full bg-accent-3/40 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[20%] right-[-30%] w-[85%] h-[85%] rounded-full bg-accent-2/30 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-20%] left-[0%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[150px] animate-glow-3" />
      </div>

      <div className="relative mx-auto px-2 md:px-0 w-full z-10 flex flex-col items-center justify-center pt-20.5 pb-8 md:pt-28 md:pb-12 min-h-fit md:min-h-screen">
        {/* Background Video (Deferred & Smooth Fade-In) */}
        {loadVideo && (
          <div
            className={`absolute inset-0 z-0 w-full h-full pointer-events-none transition-opacity duration-1000 ease-out ${
              isVideoReady ? "opacity-25" : "opacity-0"
            }`}
          >
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover min-h-screen"
              muted
              playsInline
              autoPlay
              loop
              preload="auto"
              onPlaying={() => setIsVideoReady(true)}
              onLoadedData={() => setIsVideoReady(true)}
              aria-hidden="true"
            >
              <source
                src="https://videos.pexels.com/video-files/8347698/8347698-sd_960_540_25fps.mp4"
                type="video/mp4"
              />
              <track
                kind="captions"
                src="data:text/vtt,WEBVTT"
                label="No speech"
                default
              />
            </video>
          </div>
        )}

        {/* Typography & Conversion Copy */}
        <div className="relative z-10 w-full flex flex-col items-center text-center max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              type: "spring",
              bounce: 0.4,
            }}
            className="text-muted flex items-center mb-8 max-w-fit mx-auto"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 23 37"
              className="size-12 stroke-1 -mr-2 md:size-15 shrink-0"
            >
              <path
                fill="#35353a"
                d="M17.047 36.286c4.22 1.634 5.936.086 5.936-.891-1.495-.126-5.067-.331-5.936.891M11.69 34.95a5.485 5.485 0 0 0 7.083-.497c-1.44-.4-5.372-.874-7.083.497m7.139-3.176c-.16 2.033 1.922 3.176 4.17 3.341-.41-2.045-2.509-2.958-4.17-3.341M14.798 29.9c-.238.869.089 3.228 3.323 4.164-.139-1.593-.986-3.667-3.323-4.164m-6.413 2.365a5.005 5.005 0 0 0 6.385.571c-1.296-.668-4.408-1.57-6.385-.571m3.417-4.706c-.443.856-.537 3.295 2.326 4.763.166-1.57-.465-4.255-2.326-4.763m-7.083.948a4.4 4.4 0 0 0 2.657 2.217 4.24 4.24 0 0 0 3.39-.44c-1.805-1.697-4.685-2.348-6.047-1.777m4.28-4.547c-1.284 2.24.073 4.798 1.485 5.849.628-2.082.052-4.351-1.484-5.849zm-6.662-.097c-.155 3.479 3.478 3.29 5.184 3.313-.537-.731-3.522-3.381-5.184-3.313m4.48-3.25c-.675.743-1.688 3.599.555 5.929.703-1.685.857-4.272-.555-5.929M.433 19.071c-.116 2.81 2.249 4.232 4.53 4.21-.686-1.354-2.52-3.964-4.53-4.21m4.785-1.936c-1.512.89-1.34 3.764-.448 5.26 1.002-1.393 1.75-3.124.448-5.26M.333 14.502c-.748 2.559 1.45 4.29 2.769 4.438-.338-1.222-.781-3.387-2.77-4.438zm4.607-.851c-1.667.835-2.457 2.832-1.833 4.632 1.163-.937 2.564-2.919 1.833-4.632M.255 10.555c-1.03 3.113 1.335 4.13 2.215 4.38-.105-1.324-.947-3.963-2.215-4.38m4.619-.817c-.676.195-2.603 1.777-2.254 4.61 1.268-.714 2.808-2.074 2.254-4.61m-3.921-3.9c-1.152 3.826.77 5.397 1.401 5.71-.1-1.21-.222-4.037-1.401-5.71m4.264.096c-1.207.337-2.73 2.553-2.658 4.684 1.196-.548 2.985-2.827 2.658-4.684M4.857 0C2.055 2.896 1.662 5.18 2.481 7.996 3.75 6.854 4.763 3.427 4.857 0"
              />
            </svg>
            <h3 className="text-3xl leading-tight text-main font-semibold  font-serif italic hidden sm:block">
              <span>Stop Losing Jobs & Turn Them into Revenue.</span>
              <br />
              <span className="font-bold">
                We Answer, Qualify, and Book — 24/7.
              </span>
            </h3>
            <h3 className="text-2xl leading-tight text-main font-semibold md:text-3xl font-serif italic sm:hidden">
              <span>We Answer, Qualify & Book </span>
              <br />
              <span className="font-bold">Every Lead — 24/7.</span>
            </h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 23 37"
              className="size-12 stroke-1 -ml-2 md:size-15 shrink-0"
            >
              <path
                fill="#35353a"
                d="M5.953 36.286c-4.22 1.634-5.936.086-5.936-.891 1.495-.126 5.067-.331 5.936.891m5.356-1.336a5.485 5.485 0 0 1-7.083-.497c1.44-.4 5.372-.874 7.083.497M4.17 31.774c.16 2.033-1.922 3.176-4.17 3.341.41-2.045 2.509-2.958 4.17-3.341M8.202 29.9c.238.869-.089 3.228-3.323 4.164.139-1.593.986-3.667 3.323-4.164m6.413 2.365a5.005 5.005 0 0 1-6.385.571c1.296-.668 4.408-1.57 6.385-.571m-3.417-4.706c.443.856.537 3.295-2.326 4.763-.166-1.57.465-4.255 2.326-4.763m7.083.948a4.39 4.39 0 0 1-2.657 2.217 4.24 4.24 0 0 1-3.39-.44c1.805-1.697 4.685-2.348 6.047-1.777m-4.28-4.547c1.284 2.24-.073 4.798-1.485 5.849-.628-2.082-.051-4.351 1.485-5.849m6.662-.097c.155 3.479-3.478 3.29-5.184 3.313.537-.731 3.522-3.381 5.184-3.313m-4.48-3.25c.675.743 1.688 3.599-.555 5.929-.703-1.685-.857-4.272.555-5.929m6.385-1.542c.116 2.81-2.249 4.232-4.53 4.21.686-1.354 2.52-3.964 4.53-4.21m-4.785-1.936c1.512.89 1.34 3.764.448 5.26-1.002-1.393-1.75-3.124-.448-5.26m4.884-2.633c.748 2.559-1.45 4.29-2.769 4.438.338-1.222.78-3.387 2.769-4.438m-4.607-.851c1.667.835 2.457 2.832 1.833 4.632-1.163-.937-2.564-2.919-1.833-4.632m4.685-3.096c1.03 3.113-1.335 4.13-2.215 4.38.105-1.324.947-3.963 2.215-4.38m-4.619-.817c.676.195 2.603 1.777 2.254 4.61-1.268-.714-2.808-2.074-2.254-4.61m3.921-3.9c1.152 3.826-.77 5.397-1.401 5.71-.1-1.21-.222-4.037 1.401-5.71m-4.264.096c1.207.337 2.73 2.553 2.658 4.684-1.196-.548-2.985-2.827-2.658-4.684M18.143 0c2.802 2.896 3.195 5.18 2.376 7.996C19.25 6.854 18.237 3.427 18.143 0"
              />
            </svg>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.2,
              type: "spring",
              bounce: 0.3,
            }}
            className="text-5xl sm:text-6xl md:text-8xl font-serif text-main leading-12.5 md:leading-24.5 tracking-tight md:tracking-[-3.5px] mb-3 md:mb-6 italic"
          >
            <span className="text-[54px] sm:text-[length:inherit]">
              You Didn't Build Your Business to
            </span>
            <br className="hidden sm:inline" />
            <span className="inline sm:hidden"> </span>
            <span className="text-gradient md:text-[108px]">
              Babysit Your Phone.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
              type: "spring",
              bounce: 0.3,
            }}
            className="text-base sm:text-lg md:text-2xl text-main font-medium mx-auto max-w-6xl leading-tight md:leading-snug md:px-6"
          >
            <span className="block sm:hidden">
              Fully managed AI Agent for local service businesses that answers
              every lead, qualifies it, and books an appointment straight into
              your calendar & CRM, 24/7.
            </span>
            <span className="hidden sm:inline">
              Fully managed AI Agent for local service businesses that responds
              to every call, text, DM & form, 24/7. It qualifies leads and books
              appointments straight into your calendar & CRM. You & your team
              focus on the jobs, we keep your schedule full.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              type: "spring",
              bounce: 0.5,
            }}
            className="w-full flex flex-col items-center justify-center"
          >
            {/* Conditional: TrustLine (real customers) vs Founding Offer pill */}
            {SHOW_TESTIMONIALS ? (
              <TrustLine className="py-7" />
            ) : (
              <div className="py-4 md:pb-6 md:pt-4.25 flex items-center justify-center">
                <div className="inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-accent/5 border border-accent/20">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent/60" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-main flex items-center gap-1.5">
                    <span>$0 Setup Fee for Founding Customers</span>
                    <span>•</span>
                    <span>Limited spots</span>
                  </p>
                </div>
              </div>
            )}

            {/* Hero Pill CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 md:gap-3.5 md:max-w-xl px-4">
              <Link
                href="/book-a-call"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-base sm:text-lg md:text-xl px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl border-2 border-brand transition-all duration-300 shadow-md hover:shadow-lg hover:border-accent hover:bg-accent hover:-translate-y-0.5 group cursor-pointer text-center"
              >
                <span className="mt-px">Talk to the Founder</span>
                <CalendarClock
                  size={18}
                  className="sm:w-5 sm:h-5"
                  strokeWidth={2.5}
                />
              </Link>

              <Link
                href="/try-our-ai"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-surface border-2 border-brand hover:border-accent hover:text-accent text-brand font-semibold text-base sm:text-lg md:text-xl px-5 py-2.25 sm:px-6 sm:py-2.75 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group cursor-pointer text-center"
              >
                <PhoneIncoming
                  size={18}
                  className="sm:w-5 sm:h-5"
                  strokeWidth={2.5}
                />
                <span className="mt-px">Try Our AI</span>
              </Link>
            </div>
            <div className="hidden md:flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-md text-main font-sans mt-2.5">
              <span className="flex items-center gap-1 font-medium text-muted">
                <ShieldCheck className="w-3.5 h-3.5 text-brand shrink-0" />
                Responds to every lead in &lt;60s
              </span>
              <span className="hidden sm:inline text-black/50">•</span>
              <span className="flex items-center gap-1 font-medium text-muted">
                <Calendar className="w-3.5 h-3.5 text-brand shrink-0" />
                Live in &lt;7 Business Days
              </span>
            </div>
          </motion.div>
        </div>
        {/* Seamless Transition Gradient to Next Section */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-linear-to-t from-surface to-transparent pointer-events-none z-0" />
        <LogoMarquee className="pt-8 md:pt-10 relative z-10" />
      </div>

      {/* Conditional: Testimonial Marquee (real) vs Founding Customer Strip */}
      {SHOW_TESTIMONIALS ? (
        <TestimonialMarquee className="pb-8 md:pb-2 bg-surface relative z-10" />
      ) : null}
    </section>
  );
}
