import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Terminal, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/landing/animations";

export const AgentNative = () => (
  <section className="py-24 bg-[#050505] relative overflow-hidden">
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10 max-w-7xl">
      <div className="max-w-6xl mx-auto text-center mb-16 lg:mb-24">
        <FadeIn>
          <Badge variant="neon" className="mb-6">
            OUR PRODUCTION STACK. NOW YOURS.
          </Badge>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Stop building boilerplate. <br className="hidden md:block" />
            <span className="text-[#ccff00]">Start shipping product.</span>
          </h2>
          <p className="text-xl text-zinc-300 leading-relaxed mx-auto">
            Every application we deploy for clients runs on AgentNative — 8,800+
            lines of production Next.js infrastructure you'd otherwise spend 6
            weeks and $50K building from scratch. Auth, payments, AI chat, RAG
            pipelines, multi-tenancy — done. Starting at only $247.
          </p>
        </FadeIn>
      </div>
      <div className="flex flex-col lg:flex-row gap-16 items-center max-w-6xl mx-auto">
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
