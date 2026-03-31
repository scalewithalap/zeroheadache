"use client";

import { motion } from "motion/react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, ShieldCheck, Clock } from "lucide-react";
import { FadeIn, AnimatedCounter } from "@/components/landing/animations";
import { Badge } from "../ui/badge";
import { LogoMarquee } from "@/components/landing/logo-marquee";

const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });
const MagicRings = dynamic(() => import("@/components/MagicRings"), {
  ssr: false,
});

const AnimatedHeading = () => {
  const words1 = "Every Un-automated Workflow is".split(" ");
  const words2 = "Raw Profits Walking Out the Door!".split(" ");

  return (
    <div className="mb-4 flex flex-col items-center justify-center">
      <h2 className="font-heading font-bold tracking-tight text-4xl md:text-6xl text-white mb-2 md:mb-4">
        {words1.map((word, i) => (
          <motion.span
            key={`w1-${i}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: i * 0.08,
              ease: "easeOut",
            }}
            className="inline-block mr-2 md:mr-3"
          >
            {word}
          </motion.span>
        ))}
      </h2>
      <h1 className="font-heading font-bold tracking-tighter leading-[1.1] mb-2 md:mb-4">
        <span className="text-[#ccff00] text-4xl md:text-6xl drop-shadow-[0_0_15px_rgba(204,255,0,0.5)]">
          {words2.map((word, i) => (
            <motion.span
              key={`w2-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: words1.length * 0.08 + i * 0.1,
              }}
              className="inline-block mr-3 md:mr-4"
            >
              {word}
            </motion.span>
          ))}
        </span>
      </h1>
    </div>
  );
};

export const Hero = () => (
  <section className="relative pt-32 pb-4 md:pt-48 overflow-hidden">
    {/* Animated Gradient Background */}
    <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#050505] via-[#1a1a1a] to-[#ccff00]/20 bg-[length:200%_200%] animate-fluid pointer-events-none" />

    {/* Magic Rings */}
    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-full h-[700px] z-0 pointer-events-none overflow-hidden flex justify-center">
      <div className="w-full h-full opacity-60">
        <MagicRings
          color="#ccff00"
          colorTwo="#42fcff"
          ringCount={8}
          speed={1}
          attenuation={15}
          lineThickness={1.5}
          baseRadius={0.35}
          radiusStep={0.1}
          scaleRate={0.1}
          opacity={0.75}
          ringGap={1.5}
        />
      </div>
    </div>

    <Scene />

    {/* Background Glows */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ccff00]/5 rounded-full blur-[120px] pointer-events-none z-0" />

    <div className="container mx-auto px-4 relative z-10 max-w-7xl">
      <div className="mx-auto text-center">
        <FadeIn>
          <Badge variant="neon" className="px-4 py-2 text-sm font-medium mb-8">
            Most Businesses Fail at AI Implementation — not Intention.
          </Badge>
        </FadeIn>

        <AnimatedHeading />

        <FadeIn delay={0.05}>
          <p className="text-lg md:text-xl text-zinc-300 mb-10 mx-auto font-normal leading-relaxed">
            Other agencies sell you a proposal. We sell you a deployed system.
            Fixed price. Production-grade. Live in your stack within days —
            cutting costs, capturing leads, and compounding revenue while your
            competitors are still scheduling discovery calls.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link href="/services">
              <Button size="lg" className="w-full sm:w-auto">
                Deploy Your AI System <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-base"
              >
                Talk to the Founder — Not a Sales Rep{" "}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </FadeIn>

        {/* Video Proof Block */}
        <FadeIn delay={0.15}>
          <div className="max-w-5xl mx-auto text-left rounded-xl overflow-hidden border border-[#1a1a1a] bg-[#050505] shadow-2xl relative aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/gyvQ8hoMlIg?autoplay=1&mute=1&loop=1&playlist=gyvQ8hoMlIg"
              title="Scale with Alap Introduction Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            {/* Stat 1 */}
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md shadow-sm hover:bg-white/10 hover:border-[#ccff00]/30 transition-all duration-300 hover:-translate-y-1 cursor-default group">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#ccff00]/10 text-[#ccff00] group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-300 font-heading font-medium tracking-wide">
                <span className="text-white font-bold text-base">
                  <AnimatedCounter value={162} prefix="$" suffix="K+" />
                </span>
                <span>Avg. Revenue Recovered</span>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md shadow-sm hover:bg-white/10 hover:border-[#ccff00]/30 transition-all duration-300 hover:-translate-y-1 cursor-default group">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#ccff00]/10 text-[#ccff00] group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-300 font-heading font-medium tracking-wide">
                <span className="text-white font-bold text-base">
                  <AnimatedCounter value={70} suffix="%" />
                </span>
                <span>Automation Rate</span>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md shadow-sm hover:bg-white/10 hover:border-[#ccff00]/30 transition-all duration-300 hover:-translate-y-1 cursor-default group">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#ccff00]/10 text-[#ccff00] group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-300 font-heading font-medium tracking-wide">
                <span className="text-white font-bold text-base">
                  <AnimatedCounter value={5} suffix="" />
                </span>
                <span>Days to Production</span>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.25}>
          <div className="mt-18 text-lg font-heading font-medium text-zinc-300 mb-2">
            Trusted by founders who measure ROI, not meetings booked.
          </div>
          <LogoMarquee />
        </FadeIn>
      </div>
    </div>
  </section>
);
