"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  CheckCircle2,
  Terminal,
  Zap,
  Clock,
  PhoneMissed,
  TrendingUp,
  ShieldCheck,
  Code2,
  Database,
  Lock,
  Globe,
  MessageSquare,
  Phone,
  Users,
  Workflow,
  Cpu,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  Paintbrush,
  MonitorSmartphone,
} from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// --- Components ---

const FadeIn = ({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom-=100",
            toggleActions: "play none none none",
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

const LogoMarquee = () => {
  const logos = [
    "Zendesk",
    "Salesforce",
    "Stripe",
    "HubSpot",
    "Intercom",
    "Shopify",
    "Slack",
    "Notion",
  ];

  return (
    <div className="w-full overflow-hidden bg-[#050505] border-y border-[#1a1a1a] py-8 relative flex">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex whitespace-nowrap items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
      >
        {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
          <div
            key={i}
            className="mx-12 text-2xl font-bold text-zinc-800 uppercase tracking-widest"
          >
            {logo}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const SpotlightCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const divRef = React.useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = React.useState(false);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = React.useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || isFocused) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => {
    setIsFocused(true);
    setOpacity(1);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setOpacity(0);
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-xl border border-[#1a1a1a] bg-[#050505] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl z-0">
        <div
          className="absolute -inset-px opacity-0 transition duration-300"
          style={{
            opacity,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(204,255,0,.1), transparent 40%)`,
          }}
        />
      </div>
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};

const AnimatedCounter = ({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = React.useState(false);

  useGSAP(
    () => {
      if (!ref.current || hasAnimated) return;

      ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom-=100",
        onEnter: () => {
          setHasAnimated(true);
          const obj = { val: 0 };
          gsap.to(obj, {
            val: value,
            duration: 2,
            ease: "power3.out",
            onUpdate: function () {
              if (ref.current) {
                ref.current.innerHTML = `${prefix}${obj.val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
              }
            },
          });
        },
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
};

const Navbar = () => (
  <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#1a1a1a] bg-[#050505]/80 backdrop-blur-md">
    <div className="container mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#ccff00] rounded-sm flex items-center justify-center text-black font-bold">
          S
        </div>
        <span className="font-semibold text-white tracking-tight">
          Scale with Alap
        </span>
      </div>
      <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
        <Link href="#services" className="hover:text-white transition-colors">
          Services
        </Link>
        <Link
          href="https://scalewithalap.com/agentnative"
          className="hover:text-white transition-colors"
        >
          AgentNative
        </Link>
        <Link href="#proof" className="hover:text-white transition-colors">
          Case Studies
        </Link>
        <Link href="#about" className="hover:text-white transition-colors">
          About
        </Link>
        <Link
          href="https://scalewithalap.com/call"
          className="hover:text-white transition-colors"
        >
          Book a Call
        </Link>
      </nav>
      <div className="flex items-center gap-4">
        <Button variant="default" size="sm" asChild>
          <Link href="#services">
            Get Started <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </div>
    </div>
  </header>
);

const AnimatedHeading = () => {
  const words1 = "You Don't Have a Tech Problem.".split(" ");
  const words2 = "You Have a Revenue Leak.".split(" ");

  return (
    <div className="mb-6">
      <h1 className="font-heading font-bold tracking-tighter leading-[1.1] mb-2 md:mb-4">
        <span className="text-[#ccff00] text-5xl md:text-7xl drop-shadow-[0_0_15px_rgba(204,255,0,0.5)]">
          {words1.map((word, i) => (
            <motion.span
              key={`w1-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="inline-block mr-3 md:mr-4"
            >
              {word}
            </motion.span>
          ))}
        </span>
      </h1>
      <h2 className="font-sans font-bold tracking-tight text-4xl md:text-6xl text-zinc-300">
        {words2.map((word, i) => (
          <motion.span
            key={`w2-${i}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: words1.length * 0.1 + i * 0.08,
              ease: "easeOut",
            }}
            className="inline-block mr-2 md:mr-3"
          >
            {word}
          </motion.span>
        ))}
      </h2>
    </div>
  );
};

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
    {/* Animated Gradient Background */}
    <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#050505] via-[#1a1a1a] to-[#ccff00]/20 bg-[length:200%_200%] animate-fluid pointer-events-none" />

    <Scene />
    {/* Background Glows */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ccff00]/5 rounded-full blur-[120px] pointer-events-none z-0" />

    <div className="container mx-auto px-4 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1a1a1a] bg-[#0a0a0a] text-xs text-zinc-400 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse" />
            Every unautomated workflow is profit walking out the door. The
            average business reclaims $162K/yr after deploying with us.
          </div>
        </FadeIn>

        <AnimatedHeading />

        <FadeIn delay={0.4}>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto font-normal leading-relaxed">
            Other agencies sell you a proposal. We sell you a deployed system.
            Fixed price. Production-grade. Live in your stack within days —
            cutting costs, capturing leads, and compounding revenue while your
            competitors are still scheduling discovery calls.
          </p>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="w-full sm:w-auto text-base">
              Calculate Your Revenue Leak{" "}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base"
            >
              Talk to the Founder — Not a Sales Rep{" "}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.6}>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-zinc-500 font-medium mb-16">
            <div className="flex items-center gap-2">
              <span className="text-[#ccff00]">
                <AnimatedCounter value={162} prefix="$" suffix="K" />
              </span>{" "}
              AVG REVENUE RECOVERED/YEAR
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-zinc-800" />
            <div className="flex items-center gap-2">
              <span className="text-[#ccff00]">
                <AnimatedCounter value={70} suffix="%" />
              </span>{" "}
              SUPPORT COST REDUCTION
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-zinc-800" />
            <div className="flex items-center gap-2">
              <span className="text-[#ccff00]">
                <AnimatedCounter value={5} suffix=" days" />
              </span>{" "}
              FROM PAYMENT TO PRODUCTION
            </div>
          </div>
        </FadeIn>

        {/* Video Proof Block */}
        <FadeIn delay={0.7}>
          <div className="max-w-4xl mx-auto text-left rounded-xl overflow-hidden border border-[#1a1a1a] bg-[#050505] shadow-2xl relative aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/gyvQ8hoMlIg?autoplay=1&mute=1&loop=1&playlist=gyvQ8hoMlIg"
              title="Scale with Alap AI System Demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>
        </FadeIn>

        <FadeIn delay={0.8}>
          <div className="mt-12 text-sm text-zinc-500">
            Trusted by founders who measure ROI, not meetings booked.
          </div>
        </FadeIn>
      </div>
    </div>
  </section>
);

const SimpleTooltip = ({
  children,
  content,
  align = "center",
}: {
  children: React.ReactNode;
  content: React.ReactNode;
  align?: "left" | "center" | "right";
}) => {
  const getAlignClass = () => {
    switch (align) {
      case "left":
        return "left-0";
      case "right":
        return "right-0";
      case "center":
      default:
        return "left-1/2 -translate-x-1/2";
    }
  };

  const getArrowClass = () => {
    switch (align) {
      case "left":
        return "left-6";
      case "right":
        return "right-6";
      case "center":
      default:
        return "left-1/2 -translate-x-1/2";
    }
  };

  return (
    <div className="group relative inline-block cursor-help">
      {children}
      <div
        className={`absolute bottom-full mb-2 hidden group-hover:block w-max max-w-xs p-3 bg-zinc-800 text-zinc-200 text-xs rounded-lg shadow-xl z-50 border border-zinc-700 ${getAlignClass()}`}
      >
        {content}
        <div
          className={`absolute top-full border-4 border-transparent border-t-zinc-800 ${getArrowClass()}`}
        />
      </div>
    </div>
  );
};

const ROICalculator = () => {
  const [tickets, setTickets] = React.useState(500);
  const [leads, setLeads] = React.useState(200);
  const [engHours, setEngHours] = React.useState(80);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="mt-16 border-t border-[#2a2a2a] pt-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h3 className="font-heading text-3xl font-bold text-white mb-4">
            The Cost of Waiting
          </h3>
          <p className="text-zinc-400">
            Every month you delay AI adoption, your competitors compound their
            advantage. Calculate exactly how much you&apos;re leaving on the table.
          </p>
        </div>
        <div className="h-[400px] bg-[#0a0a0a] rounded-3xl border border-[#1a1a1a] animate-pulse" />
      </div>
    );
  }

  const costOfInaction =
    tickets * 13.50 * 12 + leads * 0.62 * 150 * 12 + engHours * 125 * 12;

  const costWithAlap =
    tickets * 1.84 * 12 + leads * 0.05 * 150 * 12 + engHours * 0.15 * 125 * 12;

  const savings = costOfInaction - costWithAlap;

  return (
    <div className="mt-16 border-t border-[#2a2a2a] pt-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h3 className="font-heading text-3xl font-bold text-white mb-4">
          Your 12-Month Revenue Leak
        </h3>
        <p className="text-zinc-400">
          Drag the sliders. See the number. That&apos;s not a projection —
          it&apos;s what you&apos;re already losing. Every month you wait, this
          number compounds.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8 bg-[#0a0a0a] rounded-3xl border border-[#1a1a1a] p-6 md:p-10 relative overflow-hidden shadow-2xl">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ccff00]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Sliders Section */}
        <div className="lg:col-span-3 space-y-8 relative z-10">
          {/* Slider 1 */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="text-sm font-semibold text-white">Monthly Support Tickets</label>
                <p className="text-xs text-zinc-500 mt-1">Every ticket costs $13.50. AI resolves it for $1.84.</p>
              </div>
              <span className="text-[#ccff00] font-mono text-lg">{tickets.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="100"
              max="10000"
              step="100"
              value={tickets}
              onChange={(e) => setTickets(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ccff00]"
            />
          </div>

          {/* Slider 2 */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="text-sm font-semibold text-white">Monthly Sales Calls / Leads</label>
                <p className="text-xs text-zinc-500 mt-1">62% of unanswered leads call your competitor next.</p>
              </div>
              <span className="text-[#ccff00] font-mono text-lg">{leads.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="50"
              max="5000"
              step="50"
              value={leads}
              onChange={(e) => setLeads(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ccff00]"
            />
          </div>

          {/* Slider 3 */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="text-sm font-semibold text-white">Engineering Hrs (Non-Product)</label>
                <p className="text-xs text-zinc-500 mt-1">Your engineers cost $125/hr. Keep them focused on product.</p>
              </div>
              <span className="text-[#ccff00] font-mono text-lg">{engHours}h</span>
            </div>
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={engHours}
              onChange={(e) => setEngHours(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#ccff00]"
            />
          </div>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-2 bg-[#111] rounded-2xl p-6 md:p-8 border border-[#2a2a2a] flex flex-col justify-center relative z-10">
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-[#2a2a2a] pb-4">
              <span className="text-zinc-400">Cost of Inaction (1yr)</span>
              <span className="text-red-400 font-mono text-xl">${Math.round(costOfInaction).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center border-b border-[#2a2a2a] pb-4">
              <span className="text-zinc-400">Cost with Scale with Alap</span>
              <span className="text-zinc-300 font-mono text-xl">${Math.round(costWithAlap).toLocaleString()}</span>
            </div>
            <div className="pt-2">
              <span className="text-zinc-400 text-sm block mb-2">Your Annual Savings</span>
              <div className="text-4xl md:text-5xl font-bold text-[#ccff00] font-mono tracking-tight">
                ${Math.round(savings).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Differentiators & CTA */}
      <div className="mt-12 flex flex-col items-center relative z-10">
        <div className="grid md:grid-cols-3 gap-4 mb-8 w-full max-w-4xl">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#111] border border-[#2a2a2a]">
            <Zap className="w-5 h-5 text-[#ccff00] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white block">5-Day Deployment</div>
              <div className="text-xs text-zinc-500 mt-1 block">Not 12-week SOWs.</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#111] border border-[#2a2a2a]">
            <ShieldCheck className="w-5 h-5 text-[#ccff00] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white block">You Own Everything</div>
              <div className="text-xs text-zinc-500 mt-1 block">No vendor lock-in. Full code handoff.</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#111] border border-[#2a2a2a]">
            <Lock className="w-5 h-5 text-[#ccff00] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white block">Fixed Price & Scope</div>
              <div className="text-xs text-zinc-500 mt-1 block">No discovery calls. No surprise invoices.</div>
            </div>
          </div>
        </div>

        <Button size="lg" className="w-full sm:w-auto h-12 text-base px-8 relative z-20" asChild>
          <Link href="#contact">
            Talk to Alap — Get a Custom ROI Estimate <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

const Problems = () => (
  <section className="py-24 bg-[#0a0a0a] border-y border-[#1a1a1a]">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <FadeIn>
          <Badge variant="outline" className="mb-6">
            THE BLEED YOU&apos;RE IGNORING
          </Badge>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Every month without automation, your margin shrinks. Here&apos;s the
            math.
          </h2>
          <p className="text-xl text-zinc-400">
            These aren&apos;t hypothetical losses. They&apos;re line items
            hiding in your P&L right now.
          </p>
        </FadeIn>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        <FadeIn delay={0.1}>
          <SpotlightCard className="h-full">
            <Card className="h-full bg-transparent border-none">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-red-500/10 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-red-500 animate-float" />
                </div>
                <CardTitle className="text-xl">
                  Your Support Team Is a 7× Cost Multiplier
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-400 text-sm mb-6">
                  The industry benchmark for agent-assisted contacts is $13.50
                  per interaction. AI-native platforms resolve the same
                  conversations for $1.84 — in under 3 minutes, at a 65%
                  first-contact resolution rate.
                </p>
                <div className="p-4 rounded-lg bg-[#1a1a1a]/50 border border-[#2a2a2a]">
                  <SimpleTooltip
                    align="left"
                    content={
                      <>
                        Calculated as: 1,000 tickets × ($13.50 human cost -
                        $1.84 AI cost) × 12 months = $139,920. Additional $22K
                        saved in management overhead.
                      </>
                    }
                  >
                    <div className="text-2xl font-bold text-[#ccff00] mb-1 border-b border-dashed border-[#ccff00]/50 inline-block">
                      <AnimatedCounter value={162} prefix="$" suffix="K/yr" />
                    </div>
                  </SimpleTooltip>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mt-1">
                    Recoverable cost on 1k tickets/mo
                  </div>
                </div>
              </CardContent>
            </Card>
          </SpotlightCard>
        </FadeIn>

        <FadeIn delay={0.2}>
          <SpotlightCard className="h-full">
            <Card className="h-full bg-transparent border-none">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center mb-4">
                  <PhoneMissed className="w-6 h-6 text-orange-500 animate-float" />
                </div>
                <CardTitle className="text-xl">
                  Missed Calls Don&apos;t Leave Voicemails. They Call Your Competitor.
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-400 text-sm mb-6">
                  When your phone rings out, 62% of callers don&apos;t leave a
                  voicemail — they dial the next listing. Five unanswered calls
                  per week bleeds up to $24,000 in annual revenue. You&apos;re
                  dark during highest-intent windows.
                </p>
                <div className="p-4 rounded-lg bg-[#1a1a1a]/50 border border-[#2a2a2a]">
                  <SimpleTooltip
                    align="center"
                    content={
                      <>
                        Calculated as: 5 missed calls/week × 52 weeks × 62%
                        drop-off × $150 average customer lifetime value =
                        $24,180.
                      </>
                    }
                  >
                    <div className="text-2xl font-bold text-orange-400 mb-1 border-b border-dashed border-orange-400/50 inline-block">
                      <AnimatedCounter value={24} prefix="$" suffix="K/yr" />
                    </div>
                  </SimpleTooltip>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mt-1">
                    Revenue lost to 5 missed calls/wk
                  </div>
                </div>
              </CardContent>
            </Card>
          </SpotlightCard>
        </FadeIn>

        <FadeIn delay={0.3}>
          <SpotlightCard className="h-full">
            <Card className="h-full bg-transparent border-none">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-blue-500 animate-float" />
                </div>
                <CardTitle className="text-xl">
                  If You&apos;re Not First, You&apos;re Invisible
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-zinc-400 text-sm mb-6">
                  Contacting a lead within 5 minutes makes them 9× more likely
                  to convert. Yet 55% of companies take over 5 days to reply. By
                  the time your reps finish researching, AI-driven competitors
                  have sent the first email.
                </p>
                <div className="p-4 rounded-lg bg-[#1a1a1a]/50 border border-[#2a2a2a]">
                  <SimpleTooltip
                    align="right"
                    content={
                      <>
                        Based on the Lead Response Management Study. Leads
                        called within 5 minutes are 100x more likely to be
                        reached and 9x more likely to convert.
                      </>
                    }
                  >
                    <div className="text-2xl font-bold text-blue-400 mb-1 border-b border-dashed border-blue-400/50 inline-block">
                      <AnimatedCounter value={9} suffix="×" />
                    </div>
                  </SimpleTooltip>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mt-1">
                    More conversions with 5-min response
                  </div>
                </div>
              </CardContent>
            </Card>
          </SpotlightCard>
        </FadeIn>
      </div>

      <FadeIn delay={0.4}>
        <ROICalculator />
      </FadeIn>
    </div>
  </section>
);

const Services = () => {
  const [activeTab, setActiveTab] = React.useState("Customer Support");

  const categories = [
    "Customer Support",
    "Sales & Revenue",
    "Operations",
    "Design & Build",
  ];

  const services = [
    {
      category: "Customer Support",
      title: "Multilingual AI Support Agent",
      subtitle: "100+ Languages, Zero Wait Time",
      roi: "Every human-handled support ticket costs 7× more than an AI resolution. This agent deflects 70%+ of tier-1 volume across 100+ languages — instantly, accurately, and without adding headcount.",
      deliverables: [
        "Custom-trained LLM agent on your docs, FAQs, and SOPs",
        "Live in your existing helpdesk from day one (Zendesk, Intercom, etc.)",
        "Smart escalation routing with full translated conversation context",
      ],
      setup: "$3,500",
      retainer: "$600/mo",
      ttv: "5–7 business days",
      icon: <MessageSquare className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_01]",
      colSpan: "lg:col-span-3",
    },
    {
      category: "Customer Support",
      title: "24/7 AI Receptionist",
      subtitle: "Every Call Answered, Every Lead Captured",
      roi: "Unanswered calls are your most expensive leak. This system picks up every inbound call, 24/7, in your brand's voice, qualifying leads and booking appointments.",
      deliverables: [
        "Custom AI voice receptionist trained on your brand voice and scripts",
        "Automatic CRM logging after every call with summaries and sentiment",
        "Intelligent call routing and appointment booking",
      ],
      setup: "$5,500",
      retainer: "$1,000/mo",
      ttv: "7–10 business days",
      icon: <Phone className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_02]",
      colSpan: "lg:col-span-2",
    },
    {
      category: "Sales & Revenue",
      title: "AI-Powered Outbound SDR",
      subtitle: "5× Reply Rates, Zero Manual Research",
      roi: "Most reps abandon outreach after a single follow-up. This system automates the research, writes hyper-personalized sequences, and keeps following up until the prospect responds.",
      deliverables: [
        "AI research agent per lead (company news, LinkedIn signals, funding)",
        "Hyper-personalized multi-touch sequences drafted against research",
        "Automated reply classification and CRM routing",
      ],
      setup: "$5,500",
      retainer: "$1,000/mo",
      ttv: "1–2 weeks",
      icon: <Users className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_04]",
      colSpan: "lg:col-span-2",
    },
    {
      category: "Sales & Revenue",
      title: "AI Churn Prediction & Defense",
      subtitle: "Stop Revenue Leaks Before They Happen",
      roi: "By the time a cancellation arrives, the customer has been mentally gone for 4–6 weeks. This system spots the signal and intervenes before the invoice stops.",
      deliverables: [
        "Churn prediction model trained on your own usage and billing data",
        "Live risk dashboard with 30/60/90-day churn probability",
        "Automated intervention triggers and retention playbook execution",
      ],
      setup: "$12,000",
      retainer: "$2,000/mo",
      ttv: "3–4 weeks",
      icon: <ShieldCheck className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_05]",
      colSpan: "lg:col-span-3",
    },
    {
      category: "Operations",
      title: "Agentic AI Workflow Automation",
      subtitle: "Replace Tribal Knowledge with Systems",
      roi: "When the one person who understands a critical workflow leaves, rebuilding costs $60K–$90K. This replaces institutional memory with production infrastructure.",
      deliverables: [
        "2-hour architecture session mapping edge cases and failure modes",
        "Multi-agent system with human override dashboard (Langfuse)",
        "Complete documentation, runbook, and 30 days async support",
      ],
      setup: "$12,000",
      retainer: "$1,500/mo",
      ttv: "3–5 weeks",
      icon: <Workflow className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_03]",
      colSpan: "lg:col-span-3",
    },
    {
      category: "Operations",
      title: "Personalized OpenClaw",
      subtitle: "Your AI Operations Co-Pilot",
      roi: "You know exactly which tasks should be automated. OpenClaw closes the implementation gap in days, not quarters, connecting your existing stack.",
      deliverables: [
        "OpenClaw configured to your exact workflows (alerts, summaries, approvals)",
        "Connected to your existing stack (Notion, Slack, CRM, Workspace)",
        "Admin handoff session and operating SOP for independent extension",
      ],
      setup: "$3,500",
      retainer: "$500/mo",
      ttv: "1–3 weeks",
      icon: <Cpu className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_06]",
      colSpan: "lg:col-span-2",
    },
    {
      category: "Design & Build",
      title: "Conversion-First UI/UX Design",
      subtitle: "12 Pages, Every Breakpoint, Full System",
      roi: "A website converting at 1% instead of 3% on 10k visitors costs 200 missed leads/mo — a revenue leak with a documented fix.",
      deliverables: [
        "12 screens designed across 3 breakpoints (mobile, tablet, desktop)",
        "Full design system (tokens, typography, component library)",
        "Conversion architecture rationale per layout decision",
      ],
      setup: "$2,500",
      retainer: "$500/mo",
      ttv: "7–10 business days",
      icon: <Paintbrush className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_07]",
      colSpan: "lg:col-span-2",
    },
    {
      category: "Design & Build",
      title: "Production-Grade Web & Apps",
      subtitle: "AI-Ready, CWV 90+, Yours Outright",
      roi: "Every second of load time above 3s costs 40% of audience. Average agency sites score 42 and break on mobile. Ours guarantee 90+.",
      deliverables: [
        "Built on Next.js 15 App Router + TypeScript, CI/CD pipeline",
        "AI-ready architecture baked in for future agents/automation",
        "Live deployment, SEO baseline, tracking, and source code handoff",
      ],
      setup: "From $3,500",
      retainer: "$500/mo",
      ttv: "2–4 weeks",
      icon: <MonitorSmartphone className="w-6 h-6" />,
      link: "[PAYMENT_LINK_SERVICE_08]",
      colSpan: "lg:col-span-3",
    },
  ];

  const activeServices = services.filter((s) => s.category === activeTab);

  return (
    <section id="services" className="py-24 bg-[#050505] overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <FadeIn>
            <Badge variant="outline" className="mb-6">
              PRODUCTION SYSTEMS. NOT PROPOSALS.
            </Badge>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Pick the system. Pay. It&apos;s live within days.
            </h2>
            <p className="text-xl text-zinc-400">
              No SOW negotiations. No discovery calls. No &quot;let&apos;s circle
              back.&quot; Every system below is proven in production, priced
              upfront, and deployed directly into your stack. You buy — we build.
            </p>
          </FadeIn>
        </div>

        {/* Custom Tabs Navigation */}
        <FadeIn delay={0.2} className="mb-12 relative z-20">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${
                  activeTab === category
                    ? "bg-[#ccff00] text-black border-[#ccff00] shadow-[0_0_20px_rgba(204,255,0,0.3)]"
                    : "bg-[#111] text-zinc-400 border-[#2a2a2a] hover:border-[#444] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {activeServices.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.4, delay: idx * 0.1, ease: "easeOut" }}
                className="flex"
              >
                <SpotlightCard className="h-full w-full">
                  <Card className="group relative h-full flex flex-col bg-[#0a0a0a] border border-[#1a1a1a] hover:border-[#ccff00]/50 transition-all duration-500 overflow-hidden rounded-3xl p-2 md:p-3">
                    <div className="absolute inset-0 z-0 bg-gradient-to-br from-transparent to-[#ccff00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    
                    <div className="relative z-10 flex flex-col h-full bg-[#111] rounded-2xl p-6 md:p-8 border border-[#1a1a1a]">
                      <CardHeader className="p-0 mb-6">
                        <div className="flex items-center justify-between mb-4">
                          <Badge
                            variant="secondary"
                            className="bg-[#1a1a1a] text-zinc-300 border-[#2a2a2a]"
                          >
                            {service.category}
                          </Badge>
                          <div className="w-12 h-12 rounded-xl bg-[#ccff00]/10 flex items-center justify-center text-[#ccff00] transition-transform duration-500 group-hover:rotate-12">
                            {service.icon}
                          </div>
                        </div>
                        <CardTitle className="text-2xl font-heading font-bold text-white mb-2 leading-tight">
                          {service.title}
                        </CardTitle>
                        <CardDescription className="text-[#ccff00] font-medium text-base">
                          {service.subtitle}
                        </CardDescription>
                      </CardHeader>
                      
                      <CardContent className="p-0 flex-grow">
                        <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                          {service.roi}
                        </p>
                        
                        <div className="bg-[#050505] rounded-xl p-5 border border-[#1a1a1a] space-y-4 mb-8">
                          <div className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Deliverables</div>
                          {service.deliverables.map((item, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3 text-sm text-zinc-300"
                            >
                              <div className="w-5 h-5 rounded-full bg-[#1a1a1a] flex items-center justify-center shrink-0 mt-0.5 border border-[#2a2a2a]">
                                <CheckCircle2 className="w-3 h-3 text-[#ccff00]" />
                              </div>
                              <span className="leading-snug">{item}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                      
                      <CardFooter className="p-0 flex flex-col gap-6 mt-auto">
                        <div className="flex items-end justify-between w-full pb-6 border-b border-[#2a2a2a]">
                          <div>
                            <div className="text-sm text-zinc-500 font-medium mb-1">Setup</div>
                            <div className="text-2xl font-mono text-white font-bold tracking-tight">{service.setup}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-zinc-500 font-medium mb-1">Retainer</div>
                            <div className="text-lg font-mono text-white tracking-tight">{service.retainer}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-zinc-400 font-medium pb-2">
                          <Clock className="w-4 h-4 text-zinc-500" /> Time to Value: <span className="text-white">{service.ttv}</span>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                          <Button className="w-full bg-[#ccff00] text-black hover:bg-[#b3e600] font-semibold text-sm h-11" asChild>
                            <Link href="#contact">
                              Get This Service <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                          </Button>
                          <Button variant="outline" className="w-full border-[#2a2a2a] hover:bg-[#1a1a1a] text-zinc-300 text-sm h-11" asChild>
                            <Link href="#contact">
                              Talk to Alap
                            </Link>
                          </Button>
                        </div>
                      </CardFooter>
                    </div>
                  </Card>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => (
  <section className="py-24 bg-[#0a0a0a] border-y border-[#1a1a1a]">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <FadeIn>
          <Badge variant="outline" className="mb-6">
            FROM PAYMENT TO PRODUCTION IN DAYS
          </Badge>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white tracking-tight">
            No gatekeepers. No sales theater. Here&apos;s the exact playbook.
          </h2>
        </FadeIn>
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Connecting Line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#ccff00]/0 via-[#ccff00]/20 to-[#ccff00]/0 -translate-x-1/2" />

        <div className="space-y-12">
          {[
            {
              step: "01",
              title: "Choose your system. Pay upfront.",
              desc: "Select the service that matches your biggest cost leak. Complete payment and fill a 5-minute brief. No sales call. No pitch deck. No \"let's align stakeholders.\" You pay, we start.",
            },
            {
              step: "02",
              title: "We audit your stack in 48 hours.",
              desc: "Within 48 hours, we review your brief and run a focused architecture session — mapping your tools, workflows, edge cases, and success criteria before writing a single line of code.",
            },
            {
              step: "03",
              title: "Built, tested, and live in your environment.",
              desc: "The system is engineered, integrated into your existing stack, stress-tested against real production data, and deployed. You're only consulted when a decision needs your domain expertise.",
            },
            {
              step: "04",
              title: "Full ownership. Zero dependency.",
              desc: "You receive the live system, complete documentation, video walkthrough, and 30 days of direct async support. No lock-in. No recurring dependency. The code, the infrastructure, the IP — it's all yours.",
            },
          ].map((item, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div
                className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="flex-1 w-full">
                  <Card className="bg-[#050505] border-[#1a1a1a] relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#1a1a1a] group-hover:bg-[#ccff00] transition-colors" />
                    <CardContent className="p-8">
                      <div className="text-5xl font-bold text-[#1a1a1a] mb-4 font-heading">
                        {item.step}
                      </div>
                      <h3 className="font-heading text-xl font-bold text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-zinc-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </CardContent>
                  </Card>
                </div>
                <div className="hidden md:flex w-12 h-12 rounded-full bg-[#0a0a0a] border border-[#ccff00]/30 items-center justify-center z-10 text-[#ccff00] font-bold shadow-[0_0_15px_rgba(204,255,0,0.2)]">
                  {idx + 1}
                </div>
                <div className="flex-1 hidden md:block" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const AgentNative = () => (
  <section className="py-24 bg-[#050505] relative overflow-hidden">
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <FadeIn>
          <Badge variant="neon" className="mb-6">
            OUR PRODUCTION STACK. NOW YOURS.
          </Badge>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Stop building boilerplate. Start shipping product.
          </h2>
          <p className="text-xl text-zinc-400 leading-relaxed">
            Every system we deploy for clients runs on AgentNative — 8,800+
            lines of production Next.js infrastructure you&apos;d otherwise spend 6
            weeks and $50K building from scratch. Auth, payments, AI chat, RAG
            pipelines, multi-tenancy — done. Starting at $247.
          </p>
        </FadeIn>
      </div>
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="flex-1">
          <FadeIn>
            <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6 mb-8">
              <div className="text-3xl font-bold text-white mb-2">
                8,800+{" "}
                <span className="text-lg text-zinc-500 font-normal">
                  lines of production infrastructure.
                </span>
              </div>
              <div className="text-xl text-[#ccff00]">
                One-time payment from $247.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" asChild>
                <Link href="https://scalewithalap.com/agentnative">
                  Get AgentNative — From $247{" "}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-zinc-500 text-center lg:text-left">
              Starter $247 · Growth $667 · Agency $1,087
            </p>
            <p className="text-xs text-zinc-600 font-semibold uppercase tracking-wider mt-2 text-center lg:text-left">
              ONE-TIME PAYMENT · NO SUBSCRIPTIONS · UNLIMITED PROJECTS
            </p>
          </FadeIn>
        </div>

        <div className="flex-1 w-full">
          <FadeIn delay={0.2}>
            <div className="rounded-xl overflow-hidden border border-[#1a1a1a] bg-[#0a0a0a] shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a1a1a] bg-[#050505]">
                <Terminal className="w-4 h-4 text-zinc-500" />
                <span className="text-xs text-zinc-500 font-sans">
                  agentnative.config.ts
                </span>
              </div>
              <div className="p-6 font-sans text-sm text-zinc-300 leading-relaxed overflow-x-auto">
                <div className="flex items-start gap-2 mb-4">
                  <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white">
                      Universal Payment Adapter
                    </span>
                    <br />
                    <span className="text-zinc-500">
                      5 providers (Stripe, Polar, Lemon Squeezy, Dodo, Creem) —
                      swap with 1 env var
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2 mb-4">
                  <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white">
                      Gemini AI chat + pgvector RAG pipeline
                    </span>
                    <br />
                    <span className="text-zinc-500">
                      Full LLM chat, 3072-dim embeddings, credit deduction,
                      guest access
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2 mb-4">
                  <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white">ElevenLabs TTS/STT voice</span>
                    <br />
                    <span className="text-zinc-500">
                      29+ languages, streaming audio
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2 mb-4">
                  <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white">.agent/ architecture</span>
                    <br />
                    <span className="text-zinc-500">
                      3 SKILL.md + 14 workflow playbooks. Token surface ~800.
                      Near-zero AI coding errors.
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2 mb-4">
                  <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white">Multi-tenancy RBAC</span>
                    <br />
                    <span className="text-zinc-500">
                      30 tables, all row-level security enforced
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2 mb-4">
                  <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white">
                      OWASP Top 10 (2025) compliance
                    </span>
                    <br />
                    <span className="text-zinc-500">
                      published audit PDF, zero critical vulnerabilities
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2 mb-4">
                  <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-500">
                      514 unit tests + 9 end-to-end Playwright suites
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-500">
                      White-label in 5 minutes via lib/config.ts
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const testimonials = [
    {
      quote:
        "We handled 1,200 support tickets a month with a team of four. Six weeks after Scale with Alap deployed the AI agent, 65% of those tickets resolved without a human touching them. Support costs dropped from $16,200/mo to under $6,000/mo. My team now spends their time on expansion revenue instead of answering the same 20 questions.",
      author: "Sarah, CEO, E-commerce Brand",
      tags: "MULTILINGUAL AI SUPPORT AGENT · $10K/MO COST REDUCTION",
    },
    {
      quote:
        "Our SDR team was spending 4 hours a day on prospect research before every outreach. After the AI outbound system went live, reply rates jumped from 1.8% to 9.2% — a 5× improvement. We didn't add headcount. We didn't change the pitch. The AI gave every rep real-time intel on every prospect. It paid for itself on the second closed deal.",
      author: "Marcus, Head of Sales, B2B SaaS",
      tags: "AI OUTBOUND SDR SYSTEM · 5× REPLY RATE · $0 ADDITIONAL HEADCOUNT",
    },
    {
      quote:
        "We scoped 10–12 weeks of engineering time to build the workflow automation in-house. Scale with Alap shipped it in 4 weeks. Production-grade architecture — Langfuse observability, human override dashboard, runbook documented day one. Those 10 engineering weeks went back to the product roadmap. The ROI was immediate and compounding.",
      author: "James, CTO, Series A SaaS",
      tags: "AGENTIC WORKFLOW AUTOMATION · 10 ENGINEERING WEEKS RECOVERED",
    },
  ];

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const [direction, setDirection] = React.useState(0);

  const next = React.useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = () => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const goTo = (idx: number) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  React.useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <section
      id="proof"
      className="py-24 bg-[#0a0a0a] border-y border-[#1a1a1a]"
    >
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <Badge variant="outline" className="mb-6">
              CLIENT RESULTS. NOT CASE STUDIES.
            </Badge>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white tracking-tight">
              Real revenue impact. Verified by the founders who paid for it.
            </h2>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <div
            className="max-w-4xl mx-auto relative mb-16"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative rounded-2xl border border-[#1a1a1a] bg-[#050505] min-h-[350px] md:min-h-[300px] overflow-hidden">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 w-full p-8 md:p-12 flex flex-col justify-center"
                >
                  <div className="text-[#ccff00] text-4xl font-heading mb-6">
                    &quot;
                  </div>
                  <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed mb-8">
                    {testimonials[currentIndex].quote}
                  </p>
                  <div>
                    <div className="font-semibold text-white text-lg mb-1">
                      {testimonials[currentIndex].author}
                    </div>
                    <div className="text-xs text-[#ccff00] uppercase tracking-wider font-semibold leading-relaxed">
                      {testimonials[currentIndex].tags}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                className="w-12 h-12 rounded-full border-[#ccff00]/30 bg-[#050505] hover:bg-[#ccff00] hover:text-black text-[#ccff00] transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <div className="flex gap-3">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goTo(idx)}
                    className={`h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? "bg-[#ccff00] w-8" : "bg-zinc-700 hover:bg-zinc-500 w-3"}`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={next}
                className="w-12 h-12 rounded-full border-[#ccff00]/30 bg-[#050505] hover:bg-[#ccff00] hover:text-black text-[#ccff00] transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="max-w-4xl mx-auto border-t border-[#1a1a1a] pt-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={6} />
                </div>
                <div className="text-xs text-zinc-500">Active Services</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={7000} prefix="$" />
                </div>
                <div className="text-xs text-zinc-500">Avg. Setup Fee</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={1100} prefix="$" />
                  <span className="text-sm text-zinc-500">/mo</span>
                </div>
                <div className="text-xs text-zinc-500">Avg. Retainer</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={5} suffix=" days" />
                </div>
                <div className="text-xs text-zinc-500">Fastest TTV</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  <AnimatedCounter value={85} suffix="%" />
                </div>
                <div className="text-xs text-zinc-500">Automation Ratio*</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">
                  $20,200
                </div>
                <div className="text-xs text-zinc-500">Avg. 12-Mo LTV</div>
              </div>
            </div>
            <div className="text-center mt-6 text-xs text-zinc-600">
              * industry benchmark for deployed agentic workflows
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-32 bg-[#050505] relative overflow-hidden">
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ccff00]/5 rounded-full blur-[120px] pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10 text-center">
      <FadeIn>
        <Badge variant="outline" className="mb-6">
          THE DECISION ISN&apos;T IF. IT&apos;S HOW FAST.
        </Badge>
        <h2 className="font-heading text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight max-w-4xl mx-auto">
          Every week you wait, your competitors compound their lead.
        </h2>
        <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          The ROI isn&apos;t theoretical. The systems are proven. The pricing is
          transparent. The only variable left is whether you deploy this month
          or hand another quarter of margin to the competition.
        </p>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ccff00]/30 bg-[#ccff00]/10 text-sm text-[#ccff00] mb-12">
          <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse" />
          Accepting 3 new engagements this quarter
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="#services">
              See All Production Systems <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="https://scalewithalap.com/call">
              Talk to the Founder — Get Your ROI Number{" "}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </FadeIn>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#050505] border-t border-[#1a1a1a] pt-20 pb-10">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 bg-[#ccff00] rounded-sm flex items-center justify-center text-black font-bold text-xs">
              S
            </div>
            <span className="font-semibold text-white tracking-tight">
              Scale with Alap
            </span>
          </div>
          <p className="text-sm text-zinc-500 leading-relaxed mb-4">
            Alap Putatunda · AI-Native Agency · Built in public. Deployed in
            production.
          </p>
          <a
            href="mailto:alap@scalewithalap.com"
            className="text-sm text-zinc-400 hover:text-white transition-colors block mb-2"
          >
            alap@scalewithalap.com
          </a>
          <a
            href="https://scalewithalap.com/call"
            className="text-sm text-[#ccff00] hover:underline"
          >
            Book a Call →
          </a>
        </div>

        <div>
          <h4 className="font-heading text-white font-semibold mb-6">
            Services
          </h4>
          <ul className="space-y-3 text-sm text-zinc-500">
            <li>
              <Link
                href="#services"
                className="hover:text-white transition-colors"
              >
                Multilingual AI Support Agent
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="hover:text-white transition-colors"
              >
                24/7 AI Receptionist
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="hover:text-white transition-colors"
              >
                End-to-End Agentic AI Workflow
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="hover:text-white transition-colors"
              >
                Personalized OpenClaw
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="hover:text-white transition-colors"
              >
                AI-Powered Outbound SDR
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="hover:text-white transition-colors"
              >
                AI Churn Prediction
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="text-[#ccff00] hover:underline mt-2 block"
              >
                See All Services →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-white font-semibold mb-6">
            Products
          </h4>
          <ul className="space-y-3 text-sm text-zinc-500">
            <li>
              <Link
                href="https://scalewithalap.com/agentnative"
                className="hover:text-white transition-colors"
              >
                AgentNative
              </Link>
            </li>
            <li className="text-xs text-zinc-600">
              Next.js AI Boilerplate · From $247
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-white font-semibold mb-6">
            Connect
          </h4>
          <ul className="space-y-3 text-sm text-zinc-500">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                X/Twitter
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                YouTube
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                GitHub
              </a>
            </li>
            <li className="text-xs text-zinc-600 mt-4">
              Building in public @scalewithalap
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#1a1a1a] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-zinc-600">
          © 2026 Scale with Alap. All rights reserved. · Privacy Policy · Terms
          of Service
        </div>
        <div className="text-sm text-zinc-500 italic">
          &quot;Your competitors aren&apos;t smarter. They&apos;ve just
          automated what you&apos;re still doing by hand.&quot;
        </div>
      </div>
    </div>
  </footer>
);

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-[#ccff00] text-black shadow-lg hover:bg-[#b3e600] hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#ccff00] focus:ring-offset-2 focus:ring-offset-[#050505]"
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};

const About = () => (
  <section
    id="about"
    className="py-24 bg-[#0a0a0a] border-y border-[#1a1a1a] relative overflow-hidden"
  >
    <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#ccff00]/5 rounded-full blur-[120px] pointer-events-none" />
    <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <FadeIn>
          <Badge variant="outline" className="mb-6">
            OPERATING PRINCIPLE
          </Badge>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white tracking-tight mb-6">
            We engineer leverage. Not overhead.
          </h2>
          <p className="text-xl text-zinc-400 leading-relaxed">
            Scale with Alap doesn&apos;t sell hours. We sell production-grade
            assets that turn operational bottlenecks into silent, scalable
            engines. We exist to give founders the technical infrastructure
            needed to uncap growth.
          </p>
        </FadeIn>
      </div>

      {/* Bento Box Grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 auto-rows-[280px] md:auto-rows-[300px] max-w-6xl mx-auto">
        {/* Main Feature - Capabilities (Large) */}
        <FadeIn
          delay={0.1}
          className="md:col-span-6 lg:col-span-8 md:row-span-2"
        >
          <SpotlightCard className="h-full group">
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#1a1a1a] via-[#050505] to-[#ccff00]/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex flex-col h-full p-8 lg:p-12 overflow-hidden justify-between">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#ccff00]/10 via-transparent to-transparent opacity-50" />
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#0a0a0a] border border-[#2a2a2a] flex items-center justify-center mb-8 shadow-[0_0_15px_rgba(204,255,0,0.1)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-[#ccff00]/10 animate-pulse" />
                  <Workflow className="w-7 h-7 text-[#ccff00] relative z-10" />
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 font-heading tracking-tight">
                  Autonomous Agentic Swarms
                </h3>
                <p className="text-zinc-400 leading-relaxed text-lg max-w-xl">
                  We deploy multi-agent systems that execute complex, multi-step
                  workflows. They research, reason, trigger webhooks, query
                  databases, and update your CRM autonomously without human
                  intervention.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 lg:gap-3 mt-8">
                {[
                  "Task Planning",
                  "Self-Correction",
                  "Tool Use",
                  "Vector Memory",
                  "RAG Pipelines",
                ].map((tag, i) => (
                  <Badge
                    key={i}
                    variant="secondary"
                    className="bg-[#1a1a1a]/80 backdrop-blur-sm text-zinc-300 border-[#2a2a2a] px-3 py-1 font-medium hover:bg-[#ccff00]/10 hover:border-[#ccff00]/30 hover:text-[#ccff00] transition-colors"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Uptime (Tall/Square) */}
        <FadeIn
          delay={0.2}
          className="md:col-span-3 lg:col-span-4 md:row-span-1"
        >
          <SpotlightCard className="h-full group">
            <div className="relative z-10 flex flex-col h-full p-8 justify-center items-center text-center overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl z-0 group-hover:bg-blue-500/20 transition-colors duration-500" />
              <ShieldCheck className="w-10 h-10 text-blue-400 mb-6 relative z-10 animate-float" />
              <div className="text-5xl font-bold text-white mb-2 relative z-10 tracking-tighter">
                <AnimatedCounter value={99} suffix=".99%" />
              </div>
              <div className="text-sm text-zinc-500 uppercase tracking-widest font-semibold relative z-10 mt-1 hover:text-blue-400 transition-colors cursor-default">
                Uptime SLA
              </div>
              <p className="text-sm text-zinc-400 mt-4 relative z-10">
                High availability infrastructure deployed on global edge
                networks.
              </p>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Speed (Square) */}
        <FadeIn
          delay={0.3}
          className="md:col-span-3 lg:col-span-4 md:row-span-1"
        >
          <SpotlightCard className="h-full group">
            <div className="relative z-10 flex flex-col h-full p-8 justify-between overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl z-0 group-hover:bg-orange-500/20 transition-colors duration-500" />
              <div>
                <Zap className="w-10 h-10 text-orange-400 mb-6 relative z-10" />
                <h3 className="text-2xl font-bold text-white mb-2 relative z-10 tracking-tight">
                  Global Edge Speed
                </h3>
                <p className="text-zinc-400 relative z-10">
                  Instant interactions. Your users never wait.
                </p>
              </div>
              <div className="text-5xl font-bold text-white relative z-10 tracking-tighter mt-4">
                &lt;50<span className="text-2xl text-zinc-500">ms</span>
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Tech Stack (Wide) */}
        <FadeIn
          delay={0.4}
          className="md:col-span-6 lg:col-span-6 md:row-span-1"
        >
          <SpotlightCard className="h-full group">
            <div className="relative z-10 flex flex-col h-full p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    Modern Tech Stack
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-sm">
                    Built on the identical technologies powering the world's
                    most valuable tech companies.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                  <Code2 className="w-6 h-6 text-purple-400" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-auto relative z-10">
                {[
                  {
                    name: "Next.js App Router",
                    label: "Frontend",
                    icon: <Globe className="w-4 h-4 text-zinc-400" />,
                  },
                  {
                    name: "PostgreSQL & pgvector",
                    label: "Database",
                    icon: <Database className="w-4 h-4 text-purple-400" />,
                  },
                  {
                    name: "Edge Computing",
                    label: "Infrastructure",
                    icon: <Cpu className="w-4 h-4 text-[#ccff00]" />,
                  },
                  {
                    name: "Enterprise Auth",
                    label: "Security",
                    icon: <Lock className="w-4 h-4 text-blue-400" />,
                  },
                ].map((tech, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-1.5 p-3 rounded-lg bg-[#0a0a0a] border border-[#2a2a2a] group-hover:border-[#3a3a3a] transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span>{tech.icon}</span>
                      <span className="text-sm font-semibold text-zinc-200">
                        {tech.name}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-500 pl-6 uppercase tracking-wider font-semibold">
                      {tech.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Security (Wide) */}
        <FadeIn
          delay={0.5}
          className="md:col-span-6 lg:col-span-6 md:row-span-1"
        >
          <SpotlightCard className="h-full overflow-hidden group">
            <div className="absolute inset-0 bg-[#050505] opacity-50 z-0" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl z-0 group-hover:bg-green-500/10 transition-colors duration-500" />
            <div className="relative z-10 flex flex-col md:flex-row h-full p-8 items-center gap-8">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/20 bg-green-500/10 text-[10px] text-green-400 mb-5 font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(34,197,94,0.1)]">
                  <Lock className="w-3 h-3" /> Enterprise Ready
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                  SOC2 & GDPR Compliant
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Your data never trains public base models. We use strict RBAC,
                  end-to-end encryption at rest (AES-256) and in transit, with
                  dedicated VPC options.
                </p>
              </div>
              <div className="shrink-0 relative w-24 h-24 flex items-center justify-center bg-[#0a0a0a] rounded-full border border-[#2a2a2a] group-hover:border-green-500/30 transition-colors duration-500 shadow-xl">
                <div className="absolute inset-0 rounded-full border border-green-500/20 animate-ping opacity-20" />
                <ShieldCheck className="w-10 h-10 text-green-500 relative z-10" />
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>
      </div>
    </div>
  </section>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-50 selection:bg-[#ccff00] selection:text-black font-sans">
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <Problems />
        <Services />
        <HowItWorks />
        <AgentNative />
        <Testimonials />
        <About />
        <CTA />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
