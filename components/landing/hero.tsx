"use client";

import { motion } from "motion/react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Fragment } from "react";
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
  const words1 = "Stop losing revenue to".split(" ");
  const words2 = "manual workflows.".split(" ");

  return (
    <div className="mb-4 flex flex-col items-center justify-center">
      <h1 className="font-heading font-bold tracking-tight text-4xl md:text-6xl lg:text-7xl text-white mb-2 md:mb-4 leading-[1.04]">
        {words1.map((word, i) => (
          <Fragment key={`w1-${i}`}>
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: "easeOut",
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
            {i < words1.length - 1 ? " " : ""}
          </Fragment>
        ))}
        <span className="block text-[#ccff00] drop-shadow-[0_0_15px_rgba(204,255,0,0.5)]">
          {words2.map((word, i) => (
            <Fragment key={`w2-${i}`}>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: words1.length * 0.08 + i * 0.1,
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
              {i < words2.length - 1 ? " " : ""}
            </Fragment>
          ))}
        </span>
      </h1>
    </div>
  );
};

export const Hero = () => (
  <section className="relative pt-32 pb-4 md:pt-48 overflow-hidden">
    <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#050505] via-[#1a1a1a] to-[#ccff00]/20 bg-[length:200%_200%] animate-fluid pointer-events-none" />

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

    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ccff00]/5 rounded-full blur-[120px] pointer-events-none z-0" />

    <div className="container mx-auto px-4 relative z-10 max-w-7xl">
      <div className="mx-auto text-center">
        <FadeIn>
          <Badge variant="neon" className="px-5 py-2 text-sm font-medium mb-8">
            Premium AI implementation systems. Fixed scope. Live in days.
          </Badge>
        </FadeIn>

        <AnimatedHeading />

        <FadeIn delay={0.05}>
          <p className="text-lg md:text-xl text-zinc-300 mb-10 mx-auto font-normal leading-relaxed max-w-5xl">
            Scale with Alap builds API-native AI systems for businesses with a
            specific revenue leak or operational bottleneck: missed leads,
            dormant CRMs, repetitive support, manual document work, broken
            follow-up, or churn risk. You get a working system, written scope,
            measurable KPIs, and a clean handoff. No vague consulting. No
            chatbot theater.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="https://cal.com/scalewithalap/discovery">
                Book a 30-Minute Discovery Call{" "}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base"
              asChild
            >
              <Link href="#services">
                View Fixed-Scope Systems{" "}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </FadeIn>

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
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md shadow-sm hover:bg-white/10 hover:border-[#ccff00]/30 transition-all duration-300 hover:-translate-y-1 cursor-default group">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#ccff00]/10 text-[#ccff00] group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-300 font-heading font-medium tracking-wide">
                <span className="text-white font-bold text-base">
                  Under <AnimatedCounter value={60} /> sec
                </span>
                <span>Lead Response</span>
              </div>
            </div>

            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md shadow-sm hover:bg-white/10 hover:border-[#ccff00]/30 transition-all duration-300 hover:-translate-y-1 cursor-default group">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#ccff00]/10 text-[#ccff00] group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-300 font-heading font-medium tracking-wide">
                <span className="text-white font-bold text-base">
                  $3,500-$15,000
                </span>
                <span>Setup Range</span>
              </div>
            </div>

            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md shadow-sm hover:bg-white/10 hover:border-[#ccff00]/30 transition-all duration-300 hover:-translate-y-1 cursor-default group">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#ccff00]/10 text-[#ccff00] group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-300 font-heading font-medium tracking-wide">
                <span className="text-white font-bold text-base">
                  <AnimatedCounter value={3} />-<AnimatedCounter value={10} />
                </span>
                <span>Day Tier 1 TTV</span>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.25}>
          <div className="mt-18 text-lg font-heading font-medium text-zinc-300 mb-2">
            Built around tools your team already uses.
          </div>
          <LogoMarquee />
        </FadeIn>
      </div>
    </div>
  </section>
);
