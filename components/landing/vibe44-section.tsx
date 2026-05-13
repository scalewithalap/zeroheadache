import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Terminal, ArrowRight, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/landing/animations";

export const Vibe44 = () => (
  <section className="py-24 bg-[#050505] relative overflow-hidden">
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10 max-w-7xl">
      <div className="max-w-6xl mx-auto text-center mb-16 lg:mb-24">
        <FadeIn>
          <Badge variant="neon" className="mb-6">
            DELIVERY STANDARD
          </Badge>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Built on production patterns,{" "}
            <span className="text-[#ccff00]">not demos.</span>
          </h2>
          <p className="text-xl text-zinc-300 leading-relaxed mx-auto max-w-5xl">
            The same standards behind Vibe44 and Scale with Alap delivery apply
            here: reusable architecture, documented handoff, clean
            configuration, observability, and systems clients can actually
            operate after launch.
          </p>
        </FadeIn>
      </div>
      <div className="flex flex-col lg:flex-row gap-16 items-center max-w-6xl mx-auto">
        <div className="flex-1">
          <FadeIn>
            <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6 mb-8">
              <div className="text-3xl font-bold text-white mb-2">
                Production-grade habits.{" "}
                <span className="text-lg text-zinc-500 font-heading font-normal">
                  Reused across agency delivery.
                </span>
              </div>
              <div className="text-xl text-[#ccff00]">
                Scope, config, logs, QA, handoff.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" asChild>
                <Link href="https://cal.com/scalewithalap/discovery">
                  Scope Your AI System <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="https://vibe44.com">
                  View Vibe44 <ExternalLink className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-zinc-500 text-center lg:text-left">
              Vibe44 remains a supporting proof point, not the primary agency
              conversion path.
            </p>
          </FadeIn>
        </div>

        <div className="flex-1 w-full">
          <FadeIn delay={0.2}>
            <div className="rounded-xl overflow-hidden border border-[#1a1a1a] bg-[#0a0a0a] shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a1a1a] bg-[#050505]">
                <Terminal className="w-4 h-4 text-zinc-500" />
                <span className="text-xs text-zinc-500 font-heading">
                  delivery-standard.yaml
                </span>
              </div>
              <div className="p-6 font-heading text-sm text-zinc-300 leading-relaxed overflow-x-auto">
                {[
                  {
                    title: "Scope lock before build",
                    desc: "Service, provider stack, fields, credentials, success criteria, and exclusions are confirmed in writing.",
                  },
                  {
                    title: "Configuration-first delivery",
                    desc: "Client-specific providers, prompts, thresholds, routing rules, and owner lists stay explicit.",
                  },
                  {
                    title: "Real-data QA",
                    desc: "Every system is tested against live-like data, missing fields, bad inputs, retries, and fallback paths.",
                  },
                  {
                    title: "Human review gates",
                    desc: "Outbound, document exceptions, escalations, and high-stakes agent actions keep approval where needed.",
                  },
                  {
                    title: "Operational handoff",
                    desc: "Runbook, dashboard or logs, escalation path, usage costs, and monitoring route are delivered at go-live.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-2 mb-4">
                    <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-white">{item.title}</span>
                      <br />
                      <span className="text-zinc-500">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  </section>
);
