"use client";

import { useState, useRef, useEffect } from "react";
import { PhoneIncoming } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { TestimonialMarquee } from "../shared/testimonials-marquee";
import { LogoMarquee } from "../shared/logo-marquee";

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.25;
    }
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center overflow-hidden bg-bg select-none w-full">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full bg-accent-3/40 filter blur-[150px] animate-glow-1" />
        <div className="absolute top-[20%] right-[-30%] w-[85%] h-[85%] rounded-full bg-accent-2/30 filter blur-[150px] animate-glow-2" />
        <div className="absolute bottom-[-20%] left-[0%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[150px] animate-glow-3" />
      </div>

      <div className="relative mx-auto px-2 w-full z-10 flex flex-col items-center justify-center pt-15 pb-5 md:pt-30 md:pb-10 min-h-screen">
        {/* Background Video (Constrained to this content block only) */}
        <div className="absolute inset-0 z-0 w-full h-full pointer-events-none opacity-30">
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover min-h-screen"
            muted
            playsInline
            autoPlay
            loop
            preload="metadata"
          >
            <source
              src="https://videos.pexels.com/video-files/8347698/8347698-sd_960_540_25fps.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        {/* Typography & Conversion Copy */}
        <div className="relative z-10 w-full flex flex-col items-center text-center max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              type: "spring",
              bounce: 0.4,
            }}
            className="text-muted flex items-center mb-12 max-w-fit mx-auto"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 23 37"
              className="-mr-2 size-12 stroke-1 md:-mr-3 md:size-15"
            >
              <path
                fill="#35353a"
                d="M17.047 36.286c4.22 1.634 5.936.086 5.936-.891-1.495-.126-5.067-.331-5.936.891M11.69 34.95a5.485 5.485 0 0 0 7.083-.497c-1.44-.4-5.372-.874-7.083.497m7.139-3.176c-.16 2.033 1.922 3.176 4.17 3.341-.41-2.045-2.509-2.958-4.17-3.341M14.798 29.9c-.238.869.089 3.228 3.323 4.164-.139-1.593-.986-3.667-3.323-4.164m-6.413 2.365a5.005 5.005 0 0 0 6.385.571c-1.296-.668-4.408-1.57-6.385-.571m3.417-4.706c-.443.856-.537 3.295 2.326 4.763.166-1.57-.465-4.255-2.326-4.763m-7.083.948a4.4 4.4 0 0 0 2.657 2.217 4.24 4.24 0 0 0 3.39-.44c-1.805-1.697-4.685-2.348-6.047-1.777m4.28-4.547c-1.284 2.24.073 4.798 1.485 5.849.628-2.082.052-4.351-1.484-5.849zm-6.662-.097c-.155 3.479 3.478 3.29 5.184 3.313-.537-.731-3.522-3.381-5.184-3.313m4.48-3.25c-.675.743-1.688 3.599.555 5.929.703-1.685.857-4.272-.555-5.929M.433 19.071c-.116 2.81 2.249 4.232 4.53 4.21-.686-1.354-2.52-3.964-4.53-4.21m4.785-1.936c-1.512.89-1.34 3.764-.448 5.26 1.002-1.393 1.75-3.124.448-5.26M.333 14.502c-.748 2.559 1.45 4.29 2.769 4.438-.338-1.222-.781-3.387-2.77-4.438zm4.607-.851c-1.667.835-2.457 2.832-1.833 4.632 1.163-.937 2.564-2.919 1.833-4.632M.255 10.555c-1.03 3.113 1.335 4.13 2.215 4.38-.105-1.324-.947-3.963-2.215-4.38m4.619-.817c-.676.195-2.603 1.777-2.254 4.61 1.268-.714 2.808-2.074 2.254-4.61m-3.921-3.9c-1.152 3.826.77 5.397 1.401 5.71-.1-1.21-.222-4.037-1.401-5.71m4.264.096c-1.207.337-2.73 2.553-2.658 4.684 1.196-.548 2.985-2.827 2.658-4.684M4.857 0C2.055 2.896 1.662 5.18 2.481 7.996 3.75 6.854 4.763 3.427 4.857 0"
              />
            </svg>
            <h3 className="text-sm leading-tight text-main font-semibold md:text-3xl font-serif italic">
              <span>Stop Losing Jobs & Turn Them into Revenue.</span>
              <br />
              <span className="font-bold">
                We Answer, Qualify, and Book — 24/7.
              </span>
            </h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 23 37"
              className="-ml-2 size-12 stroke-1 md:-mr-3 md:size-15"
            >
              <path
                fill="#35353a"
                d="M5.953 36.286c-4.22 1.634-5.936.086-5.936-.891 1.495-.126 5.067-.331 5.936.891m5.356-1.336a5.485 5.485 0 0 1-7.083-.497c1.44-.4 5.372-.874 7.083.497M4.17 31.774c.16 2.033-1.922 3.176-4.17 3.341.41-2.045 2.509-2.958 4.17-3.341M8.202 29.9c.238.869-.089 3.228-3.323 4.164.139-1.593.986-3.667 3.323-4.164m6.413 2.365a5.005 5.005 0 0 1-6.385.571c1.296-.668 4.408-1.57 6.385-.571m-3.417-4.706c.443.856.537 3.295-2.326 4.763-.166-1.57.465-4.255 2.326-4.763m7.083.948a4.39 4.39 0 0 1-2.657 2.217 4.24 4.24 0 0 1-3.39-.44c1.805-1.697 4.685-2.348 6.047-1.777m-4.28-4.547c1.284 2.24-.073 4.798-1.485 5.849-.628-2.082-.051-4.351 1.485-5.849m6.662-.097c.155 3.479-3.478 3.29-5.184 3.313.537-.731 3.522-3.381 5.184-3.313m-4.48-3.25c.675.743 1.688 3.599-.555 5.929-.703-1.685-.857-4.272.555-5.929m6.385-1.542c.116 2.81-2.249 4.232-4.53 4.21.686-1.354 2.52-3.964 4.53-4.21m-4.785-1.936c1.512.89 1.34 3.764.448 5.26-1.002-1.393-1.75-3.124-.448-5.26m4.884-2.633c.748 2.559-1.45 4.29-2.769 4.438.338-1.222.78-3.387 2.769-4.438m-4.607-.851c1.667.835 2.457 2.832 1.833 4.632-1.163-.937-2.564-2.919-1.833-4.632m4.685-3.096c1.03 3.113-1.335 4.13-2.215 4.38.105-1.324.947-3.963 2.215-4.38m-4.619-.817c.676.195 2.603 1.777 2.254 4.61-1.268-.714-2.808-2.074-2.254-4.61m3.921-3.9c1.152 3.826-.77 5.397-1.401 5.71-.1-1.21-.222-4.037 1.401-5.71m-4.264.096c1.207.337 2.73 2.553 2.658 4.684-1.196-.548-2.985-2.827-2.658-4.684M18.143 0c2.802 2.896 3.195 5.18 2.376 7.996C19.25 6.854 18.237 3.427 18.143 0"
              />
            </svg>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)", scale: 0.95 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.2,
              type: "spring",
              bounce: 0.3,
            }}
            className="text-5xl sm:text-6xl md:text-8xl font-serif text-main leading-none tracking-tight mb-3 md:mb-6 italic"
          >
            You Didn't Build Your Business to{" "}
            <span className="text-gradient">Babysit Your Phone.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 1,
              delay: 0.2,
              type: "spring",
              bounce: 0.3,
            }}
            className="text-lg md:text-xl text-main mb-3 md:mb-6 font-medium mx-auto max-w-5xl"
          >
            That missed call at 8 PM? Your competitor answered it. Our AI picks
            up in under 10 seconds, qualifies the lead, and books the
            appointment straight into your calendar and CRM. It works on every
            channel, day and night. You stay on the job. The schedule stays
            full.
          </motion.p>

          {/* Hero Pill CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              type: "spring",
              bounce: 0.5,
            }}
            className="w-full flex flex-col items-center justify-center mb-8"
          >
            <motion.a
              href="tel:+14244607084"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97, y: 1 }}
              className="relative flex items-center gap-4 sm:gap-6 bg-linear-to-br from-[#12121a] to-[#050508] border border-white/5 rounded-full p-2.5 sm:p-3 pr-8 sm:pr-12 shadow-[0_20px_40px_-10px_rgba(4,0,225,0.3),0_4px_12px_rgba(0,0,0,0.5)] overflow-hidden group w-auto max-w-full cursor-pointer"
            >
              {/* Inner highlight for a premium 3D glass effect */}
              <div className="absolute inset-0 rounded-full border-t border-white/10 pointer-events-none" />

              {/* Subtle hover glow sweeping across */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-brand/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                <div className="absolute inset-0 rounded-full ring-1 ring-accent-2/30 shadow-[inset_0_0_20px_rgba(179,163,255,0.1)]" />
              </div>

              {/* Organic Glowing Icon Container */}
              <div className="relative flex items-center justify-center w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full shrink-0">
                {/* Complex mesh glow */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute top-0 -left-2 w-10 h-10 bg-brand/80 rounded-full mix-blend-screen blur-[10px]" />
                  <div className="absolute bottom-0 -right-2 w-10 h-10 bg-accent-2/80 rounded-full mix-blend-screen blur-[10px]" />
                  <div className="absolute top-2 right-0 w-8 h-8 bg-accent/60 rounded-full mix-blend-screen blur-sm" />
                </motion.div>

                {/* Active hover pulse */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-brand/40 blur-[15px]"
                  animate={{
                    scale: isHovered ? [1, 1.4, 1] : 1,
                    opacity: isHovered ? [0.5, 0.8, 0.5] : 0,
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Inner sleek button housing the icon */}
                <div className="relative z-10 flex items-center justify-center w-12 h-12 sm:w-[52px] sm:h-[52px] bg-linear-to-b from-[#1a1b26] to-[#0d0e15] border border-white/10 rounded-full shadow-[inset_0_2px_4px_rgba(255,255,255,0.1),0_4px_10px_rgba(0,0,0,0.5)] group-hover:border-accent-2/30 transition-colors duration-300">
                  <PhoneIncoming className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-accent-2 transition-colors duration-300" />
                </div>
              </div>

              {/* Typography */}
              <div className="flex flex-col py-1 justify-center items-start">
                <span className="text-lg md:text-xl font-sans font-semibold text-white mb-1">
                  Hear it Answer Your Call
                </span>
                <span className="text-2xl sm:text-3xl md:text-[38px] font-serif font-bold text-accent leading-none group-hover:from-white group-hover:to-accent-2/80 transition-all duration-300">
                  +1 (424) 460 7084
                </span>
              </div>
            </motion.a>

            {/* Disclaimer Text */}
            <p className="mt-3.25 text-[10px] sm:text-xs text-main/85 max-w-md text-center font-medium leading-snug">
              Call from your mobile. It picks up in &lt;10 seconds. If you would
              not let it answer your phones, neither would we. Judge the voice
              and the latency for yourself.
            </p>

            {/* Secondary Action */}
            <p className="mt-6 md:mt-8 text-base sm:text-lg text-main font-medium leading-snug">
              Like what you hear? Let's see if it fits your business.
              <br />
              Book a{" "}
              <Link
                href="/book-a-call"
                className="underline decoration-muted decoration-1 hover:decoration-brand hover:text-brand transition-colors duration-200 underline-offset-4"
              >
                30-minute intake call.
              </Link>
            </p>
          </motion.div>
        </div>
        {/* Seamless Transition Gradient to Next Section */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-linear-to-t from-surface to-transparent pointer-events-none z-0" />
        <LogoMarquee className="pt-4 relative z-10" />
      </div>

      <TestimonialMarquee className="pt-2 pb-4 md:pb-4 bg-surface" />
    </section>
  );
}
