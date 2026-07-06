import React from "react";
import Image from "next/image";
import {
  Brain,
  Cpu,
  Layers,
  Database,
  ShieldCheck,
  ArrowUpRight,
  Download,
  Award,
  GraduationCap,
  ArrowRight,
  Terminal,
} from "lucide-react";

export const metadata = {
  title: "Alap Putatunda — Founding AI Engineer & Full-Stack AI Developer",
  description:
    "Founding AI Engineer with 6+ years shipping production AI — RAG, multi-agent systems, voice AI, and the billing & observability that keep them reliable at scale. Founder of Zero Headache.",
};

export default function MePage() {
  const capabilities = [
    {
      title: "AI-Native Development & Agent Orchestration",
      description:
        "Building and shipping production systems by directing AI coding agents (Claude Code, Antigravity, Cursor, Codex, Kiro, TRAE, Windsurf, Copilot). Agent context engineering (AGENTS.md, CLAUDE.md, SKILL.md, workflows, rules, knowledge graphs), MCP servers & custom tooling, multi-agent/sub-agent orchestration, and spec- and test-driven agent loops with automated code review, testing & CI. Deploying and operating autonomous personal agents (Hermes, OpenClaw).",
      icon: <Brain className="w-6 h-6 text-brand" />,
    },
    {
      title: "Generative AI & LLM Systems",
      description:
        "RAG pipelines, semantic search & knowledge retrieval, autonomous & multi-agent workflows, multi-provider LLM orchestration (OpenAI, Claude, Gemini, DeepSeek, NVIDIA NIM, Ollama, OpenRouter), prompt engineering & templating, token metering with cost & latency optimization, and Voice AI (Vapi, Deepgram, ElevenLabs, Retell).",
      icon: <Cpu className="w-6 h-6 text-brand" />,
    },
    {
      title: "Full-Stack Product Engineering",
      description:
        "Next.js (15/16), React 19, Tailwind CSS v4, shadcn/ui & Radix, SSE streaming UIs, ReactFlow, i18n, and accessible, production-grade UX.",
      icon: <Layers className="w-6 h-6 text-brand" />,
    },
    {
      title: "Backend, APIs & Metered Billing",
      description:
        "REST API design, webhooks, microservices & service-oriented architecture, event-driven systems and background jobs (Trigger.dev, Inngest, self-hosted n8n), and usage-based / metered billing (Stripe, Polar, Creem, Lemon Squeezy, Dodo). TypeScript & Node.js primary; Python for AI/ML integration.",
      icon: <Terminal className="w-6 h-6 text-brand" />,
    },
    {
      title: "Data, Cloud & Reliability",
      description:
        "pgvector on Supabase/PostgreSQL in production, embeddings & semantic indexing, PostgreSQL with Row-Level Security, Prisma & Drizzle, Upstash Redis. Vercel, CI/CD (GitHub Actions), system design, and performance/latency/throughput tuning. AWS/GCP working knowledge.",
      icon: <Database className="w-6 h-6 text-brand" />,
    },
    {
      title: "Observability & Quality",
      description:
        "LLM observability, application monitoring (Sentry), product analytics (PostHog), automated testing (Vitest, Playwright E2E), and security to the OWASP Top 10.",
      icon: <ShieldCheck className="w-6 h-6 text-brand" />,
    },
  ];

  const works = [
    {
      title: "Zero Headache — Flagship: 24/7 Omnichannel AI Lead Platform",
      status: "Building",
      description:
        "An AI-native service company: a 24/7 AI platform that captures, qualifies, and books leads across 9 channels — directly aligned with Y Combinator's Summer 2026 Request for Startups call to build AI-Native Service Companies.",
      highlights: [
        "Architected multi-LLM voice + text agents (Vapi, Deepgram, ElevenLabs + Claude Opus/Sonnet) with cost- and latency-aware model selection.",
        "RAG and retrieval over PostgreSQL + pgvector on Supabase with Row-Level Security and region pinning; event-driven background workflows on Trigger.dev; usage-based metered billing.",
        "Instrumented with error monitoring (Sentry) and tuned for low latency, reliability, and per-interaction cost; designed an internal fleet of 8 specialized AI agents targeting 90%+ operational automation.",
      ],
      stack:
        "Next.js · Supabase/pgvector · Vapi · Deepgram · ElevenLabs · Claude · Trigger.dev · Sentry",
      link: "https://zeroheadache.co",
    },
    {
      title: "Vibe44 — AI-Native Next.js SaaS Starter Kit",
      status: "Product · Live",
      description:
        "A production-grade starter kit: provider-agnostic LLM adapters, vector search, SSE token streaming, prompt templates and token metering — on a 32-table Postgres schema with RLS and a universal payment adapter.",
      highlights: [
        "Hardened with 900 unit tests, 9 Playwright E2E suites, and OWASP Top 10 compliance.",
        "Provides structured caching, modular code-generation, and zero-config deployment options.",
      ],
      stack:
        "Next.js · Supabase/PostgreSQL · Tailwind CSS · React 19 · Vitest · Playwright",
      link: "https://vibe44.com",
    },
    {
      title: "OpenUI — Open-Source AI UI Design Platform",
      status: "Open Source · MIT",
      description:
        "Local-first, provider-agnostic platform for designing and prototyping production UIs — the open-source alternative to Google Stitch. Generate interfaces with any LLM provider; no cloud DB, auth, or subscriptions.",
      highlights: [
        "Enables instant prototyping and code exports directly from LLM-generated UI structures.",
        "Designed to work entirely in local environments with local models or serverless API keys.",
      ],
      stack: "Next.js 16 · React 19 · Prisma 7 · Tailwind v4 · GitHub",
      link: "https://github.com/zeroheadache/openui",
    },
    {
      title: "Make Me Sound — AI Communication Copilot",
      status: "Under heavy development",
      description:
        "Translates raw drafts into 105 tone variations via an engineered prompt matrix. Built a parallel multi-stream AI engine achieving sub-400ms generation with OpenRouter models, Upstash Redis rate-limiting, Lemon Squeezy billing, and Supabase RLS.",
      highlights: [
        "Expanding into a cross-platform ecosystem: a Tauri v2 (Rust) desktop floating toolbox with auto-paste.",
        "Cross-platform support: WXT browser extension, React Native mobile apps, and a native mobile keyboard extension.",
      ],
      stack:
        "Next.js 16 · React 19 · Tailwind v4 · Vercel AI SDK · OpenRouter · Supabase · Upstash Redis · Tauri v2",
      link: "https://makemesound.xyz",
    },
    {
      title: "Freecom AI — Open-Source AI-Agents eCommerce",
      status: "In development",
      description:
        "An AI-agents-powered eCommerce platform for single-vendor digital-download stores. Open-core: a self-hosted Store Manager Agent plus a premium cloud swarm (SEO, content, marketing, analytics, support agents) with human-in-the-loop controls.",
      highlights: [
        "To be open-sourced at first release.",
        "Integrates multiple specialized agents targeting automated storefront maintenance.",
      ],
      stack: "Next.js 16 · Supabase · Trigger.dev · Composio",
      link: "#",
    },
    {
      title: "Soothly AI — Multi-Agent SaaS Platform",
      status: "In development",
      description:
        "A multi-agent SaaS platform with visual agent flows (ReactFlow), multi-provider LLMs (Anthropic, OpenAI, Gemini), background/agent workflows, and metered billing.",
      highlights: [
        "Features visual agent orchestration built directly on top of ReactFlow.",
        "Combines Trigger.dev workflows with Polar metered billing endpoints.",
      ],
      stack:
        "Next.js 16 · React 19 · Supabase · Trigger.dev · Composio · Inngest · Upstash Redis · Polar",
      link: "#",
    },
  ];

  return (
    <main className="flex-1 flex flex-col w-full relative bg-bg overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-bg">
        {/* Background Gradients & Grid */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full bg-accent-3/40 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[20%] right-[-30%] w-[85%] h-[85%] rounded-full bg-accent-2/30 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-20%] left-[0%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto px-2 w-full z-10 flex flex-col items-center justify-center gap-16 py-12">
          <div className="w-full flex flex-col items-center text-center max-w-6xl">
            <div className="text-muted flex items-center animate-fade-in-up mb-14 max-w-fit mx-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 23 37"
                className="-mr-2 size-10 stroke-1 md:-mr-3 md:size-13"
              >
                <path
                  fill="#B6B7BA"
                  d="M17.047 36.286c4.22 1.634 5.936.086 5.936-.891-1.495-.126-5.067-.331-5.936.891M11.69 34.95a5.485 5.485 0 0 0 7.083-.497c-1.44-.4-5.372-.874-7.083.497m7.139-3.176c-.16 2.033 1.922 3.176 4.17 3.341-.41-2.045-2.509-2.958-4.17-3.341M14.798 29.9c-.238.869.089 3.228 3.323 4.164-.139-1.593-.986-3.667-3.323-4.164m-6.413 2.365a5.005 5.005 0 0 0 6.385.571c-1.296-.668-4.408-1.57-6.385-.571m3.417-4.706c-.443.856-.537 3.295 2.326 4.763.166-1.57-.465-4.255-2.326-4.763m-7.083.948a4.4 4.4 0 0 0 2.657 2.217 4.24 4.24 0 0 0 3.39-.44c-1.805-1.697-4.685-2.348-6.047-1.777m4.28-4.547c-1.284 2.24.073 4.798 1.485 5.849.628-2.082.052-4.351-1.484-5.849zm-6.662-.097c-.155 3.479 3.478 3.29 5.184 3.313-.537-.731-3.522-3.381-5.184-3.313m4.48-3.25c-.675.743-1.688 3.599.555 5.929.703-1.685.857-4.272-.555-5.929M.433 19.071c-.116 2.81 2.249 4.232 4.53 4.21-.686-1.354-2.52-3.964-4.53-4.21m4.785-1.936c-1.512.89-1.34 3.764-.448 5.26 1.002-1.393 1.75-3.124.448-5.26M.333 14.502c-.748 2.559 1.45 4.29 2.769 4.438-.338-1.222-.781-3.387-2.77-4.438zm4.607-.851c-1.667.835-2.457 2.832-1.833 4.632 1.163-.937 2.564-2.919 1.833-4.632M.255 10.555c-1.03 3.113 1.335 4.13 2.215 4.38-.105-1.324-.947-3.963-2.215-4.38m4.619-.817c-.676.195-2.603 1.777-2.254 4.61 1.268-.714 2.808-2.074 2.254-4.61m-3.921-3.9c-1.152 3.826.77 5.397 1.401 5.71-.1-1.21-.222-4.037-1.401-5.71m4.264.096c-1.207.337-2.73 2.553-2.658 4.684 1.196-.548 2.985-2.827 2.658-4.684M4.857 0C2.055 2.896 1.662 5.18 2.481 7.996 3.75 6.854 4.763 3.427 4.857 0"
                />
              </svg>
              <h3 className="text-sm leading-tight font-semibold md:text-3xl font-serif">
                <span className="text-main">Founding AI Engineer</span>
                <br />
                <span className="hidden md:inline text-main text-sm">
                  Full-Stack AI Developer
                </span>
              </h3>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 23 37"
                className="-ml-2 size-10 stroke-1 md:-mr-3 md:size-13"
              >
                <path
                  fill="#B6B7BA"
                  d="M5.953 36.286c-4.22 1.634-5.936.086-5.936-.891 1.495-.126 5.067-.331 5.936.891m5.356-1.336a5.485 5.485 0 0 1-7.083-.497c1.44-.4 5.372-.874 7.083.497M4.17 31.774c.16 2.033-1.922 3.176-4.17 3.341.41-2.045 2.509-2.958 4.17-3.341M8.202 29.9c.238.869-.089 3.228-3.323 4.164.139-1.593.986-3.667 3.323-4.164m6.413 2.365a5.005 5.005 0 0 1-6.385.571c1.296-.668 4.408-1.57 6.385-.571m-3.417-4.706c.443.856.537 3.295-2.326 4.763-.166-1.57.465-4.255 2.326-4.763m7.083.948a4.39 4.39 0 0 1-2.657 2.217 4.24 4.24 0 0 1-3.39-.44c1.805-1.697 4.685-2.348 6.047-1.777m-4.28-4.547c1.284 2.24-.073 4.798-1.485 5.849-.628-2.082-.051-4.351 1.485-5.849m6.662-.097c.155 3.479-3.478 3.29-5.184 3.313.537-.731 3.522-3.381 5.184-3.313m-4.48-3.25c.675.743 1.688 3.599-.555 5.929-.703-1.685-.857-4.272.555-5.929m6.385-1.542c.116 2.81-2.249 4.232-4.53 4.21.686-1.354 2.52-3.964 4.53-4.21m-4.785-1.936c1.512.89 1.34 3.764.448 5.26-1.002-1.393-1.75-3.124-.448-5.26m4.884-2.633c.748 2.559-1.45 4.29-2.769 4.438.338-1.222.78-3.387 2.769-4.438m-4.607-.851c1.667.835 2.457 2.832 1.833 4.632-1.163-.937-2.564-2.919-1.833-4.632m4.685-3.096c1.03 3.113-1.335 4.13-2.215 4.38.105-1.324.947-3.963 2.215-4.38m-4.619-.817c.676.195 2.603 1.777 2.254 4.61-1.268-.714-2.808-2.074-2.254-4.61m3.921-3.9c1.152 3.826-.77 5.397-1.401 5.71-.1-1.21-.222-4.037 1.401-5.71m-4.264.096c1.207.337 2.73 2.553 2.658 4.684-1.196-.548-2.985-2.827-2.658-4.684M18.143 0c2.802 2.896 3.195 5.18 2.376 7.996C19.25 6.854 18.237 3.427 18.143 0"
                />
              </svg>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-main leading-[1.08] tracking-tight mb-6">
              I take AI products from an <br />
              <span className="italic text-gradient">empty repo</span> to
              deployed, monitored production.
            </h1>

            <p className="text-lg md:text-xl text-muted leading-relaxed mb-6 font-medium mx-auto">
              6+ years turning complex, ambiguous problems into reliable
              software — RAG and semantic search over vector stores,
              multi-provider LLM orchestration, autonomous multi-agent systems,
              voice AI, and the backend, billing, and observability that keep
              them fast and cost-efficient at scale.
            </p>

            {/* Proof line */}
            <div className="p-4 bg-surface border border-border rounded-2xl max-w-3xl mx-auto mb-10 flex flex-col sm:flex-row items-center justify-center gap-3 shadow-xs hover:border-brand/35 transition-all duration-300">
              <span className="inline-block bg-accent/10 text-accent text-xs font-semibold px-2.5 py-0.5 rounded-md uppercase font-sans">
                Founding 500
              </span>
              <span className="text-sm font-medium text-main text-left">
                Founder of <strong>Zero Headache</strong> (the AI-native venture
                behind Vibe44 & OpenUI) · Selected to Hyperagent's{" "}
                <strong>"Founding 500"</strong> (June 2026).
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mb-6 mx-auto">
              <a
                href="/book-a-call"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
              >
                Book a Call
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-1.5 border border-border bg-surface/50 hover:bg-surface-2 text-main font-semibold px-8 py-4 rounded-full transition-all duration-200 cursor-pointer shadow-xs text-base"
              >
                See Selected Work
              </a>
              <a
                href="mailto:contact@zeroheadache.co?subject=CV Request"
                className="inline-flex items-center justify-center gap-1.5 border border-border bg-surface/50 hover:bg-surface-2 text-main font-semibold px-8 py-4 rounded-full transition-all duration-200 cursor-pointer shadow-xs text-base"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </div>

            {/* Availability strip */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/5 border border-success/10 text-success text-xs font-semibold uppercase tracking-wider mt-4">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              Open to senior / founding AI engineering roles & select
              engagements
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="relative z-10 border-y border-border bg-surface/30 backdrop-blur-xs py-8 overflow-hidden w-full">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap items-center justify-around gap-8 text-center text-sm md:text-base font-semibold text-muted">
          <div>
            <span className="text-main block text-lg font-serif">
              The Founding 500
            </span>
            Hyperagent Selected
          </div>
          <div className="hidden sm:block border-l border-border h-8" />
          <div>
            <span className="text-main block text-lg font-serif">$20,000+</span>
            Platform Credits
          </div>
          <div className="hidden sm:block border-l border-border h-8" />
          <div>
            <span className="text-main block text-lg font-serif">6+ Years</span>
            Concept → Production
          </div>
          <div className="hidden sm:block border-l border-border h-8" />
          <div>
            <span className="text-main block text-lg font-serif">
              5+ Shipped
            </span>
            AI Products Shipped
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        className="relative z-10 py-20 max-w-5xl mx-auto px-4 w-full"
        id="about"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-6 text-left">
            <span className="text-xs font-sans uppercase tracking-widest text-brand bg-brand/10 px-2.5 py-1 rounded-md w-fit">
              About Alap
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-main leading-tight">
              I build and ship production AI —{" "}
              <span className="italic text-brand font-semibold">
                end to end.
              </span>
            </h2>
            <p className="text-base text-muted leading-relaxed font-medium">
              I'm Alap Putatunda, a Founding AI Engineer and full-stack
              developer. Over 6+ years I've gone from freelance full-stack work,
              to co-founding and running technology for a registered company, to
              founding an AI-native venture — and the through-line never
              changed: take the hard, ambiguous problem and get it all the way
              to deployed, monitored, customer-ready software.
            </p>
            <p className="text-base text-muted leading-relaxed font-medium">
              I'm fluent across the modern AI stack — RAG pipelines and semantic
              search, multi-provider LLM orchestration, autonomous multi-agent
              systems, and voice AI — and I care just as much about the
              unglamorous parts that decide whether a product survives real
              users: latency, reliability, cost-per-interaction, billing, and
              observability. I work <strong>AI-native</strong>, architecting and
              directing AI coding agents to ship quality fast across unfamiliar
              stacks, with high ownership from first commit to production
              monitoring.
            </p>
            <p className="text-base text-muted leading-relaxed font-medium">
              If you're a company, you get a founder-level engineer who treats
              your roadmap like equity. If you're a client, you get someone who
              ships the whole thing — not a prototype that stalls at 80%.
            </p>
          </div>
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] aspect-square rounded-3xl overflow-hidden border border-border shadow-md bg-surface-2">
              <Image
                src="/alap.webp"
                alt="Alap Putatunda"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES SECTION */}
      <section
        className="relative z-10 py-20 border-t border-border bg-surface-2/20 w-full"
        id="capabilities"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-sans uppercase tracking-widest text-brand bg-brand/10 px-2.5 py-1 rounded-md">
              Capabilities
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-main mt-4 leading-tight">
              What I Deliver
            </h2>
            <p className="text-base text-muted mt-3 font-medium">
              Comprehensive technical execution from high-level agent design to
              hard infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {capabilities.map((cap, i) => (
              <div
                key={i}
                className="p-6 bg-surface border border-border rounded-2xl flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="mb-4 bg-brand/5 w-12 h-12 rounded-xl flex items-center justify-center">
                    {cap.icon}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-main mb-3 text-left">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed font-medium text-left">
                    {cap.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK SECTION */}
      <section
        className="relative z-10 py-20 border-t border-border w-full"
        id="work"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-sans uppercase tracking-widest text-brand bg-brand/10 px-2.5 py-1 rounded-md">
              Selected Work
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-main mt-4 leading-tight">
              AI Products Shipped & In Flight
            </h2>
            <p className="text-base text-muted mt-3 font-medium">
              Built under Zero Headache, my AI-native venture. Live walkthroughs
              available on request.
            </p>
          </div>

          <div className="space-y-12">
            {works.map((work, i) => (
              <div
                key={i}
                className="p-8 bg-surface/40 backdrop-blur-md border border-border/80 rounded-3xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden group hover:border-brand/35 hover:shadow-md transition-all duration-300"
              >
                <div className="lg:col-span-8 space-y-4 text-left">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-serif font-bold text-main">
                      {work.title}
                    </h3>
                    <span className="inline-block bg-brand/10 text-brand text-xs font-bold px-2.5 py-0.5 rounded-full font-sans">
                      {work.status}
                    </span>
                  </div>

                  <p className="text-sm md:text-base text-muted leading-relaxed font-medium">
                    {work.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-xs font-sans uppercase tracking-wider text-main font-semibold">
                      Key Achievements:
                    </h4>
                    <ul className="space-y-1.5 text-sm text-muted">
                      {work.highlights.map((highlight, k) => (
                        <li key={k} className="flex items-start gap-2">
                          <span className="text-brand shrink-0 mt-1">•</span>
                          <span className="font-medium">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border flex flex-wrap gap-1.5 items-center">
                    <span className="text-xs font-sans uppercase tracking-wider text-muted font-semibold mr-1">
                      Stack:
                    </span>
                    {work.stack.split("·").map((tech, t) => (
                      <span
                        key={t}
                        className="bg-surface-2 border border-border text-xs px-2.5 py-0.5 rounded-md text-main font-medium"
                      >
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 h-full flex flex-col justify-between items-stretch gap-4 pt-4 lg:pt-0 lg:border-l lg:border-border lg:pl-8">
                  <div className="bg-surface-2 p-4 rounded-xl border border-border space-y-2">
                    <span className="text-xs font-semibold text-muted uppercase tracking-wider block">
                      Repository Owner
                    </span>
                    <span className="text-sm font-bold text-main block">
                      Zero Headache
                    </span>
                  </div>
                  {work.link !== "#" && (
                    <a
                      href={work.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-brand text-white font-semibold text-sm py-3 px-4 rounded-xl transition-all duration-200 cursor-pointer hover:bg-brand/90"
                    >
                      Visit Project
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE TIMELINE SECTION */}
      <section
        className="relative z-10 py-20 border-t border-border bg-surface-2/10 w-full"
        id="experience"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-sans uppercase tracking-widest text-brand bg-brand/10 px-2.5 py-1 rounded-md">
              Experience & Timeline
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-main mt-4 leading-tight">
              Professional Journey
            </h2>
          </div>

          <div className="max-w-3xl mx-auto relative border-l border-border pl-6 space-y-12 text-left">
            {/* Exp Item 1 */}
            <div className="relative">
              <div className="absolute left-[-31px] top-1.5 w-4 h-4 rounded-full bg-brand border-4 border-surface" />
              <span className="text-xs font-semibold text-brand uppercase tracking-wider block mb-1">
                May 2026 – Present
              </span>
              <h3 className="text-xl font-serif font-bold text-main">
                Founder & AI Engineer — Zero Headache (AI-Native Venture)
              </h3>
              <ul className="mt-3 space-y-2 text-sm md:text-base text-muted font-medium">
                <li className="flex items-start gap-2">
                  <span className="text-brand mt-1">•</span>
                  <span>
                    Founded an AI-native venture that builds and ships a
                    portfolio of production AI products end to end (Vibe44,
                    OpenUI, Make Me Sound, Freecom AI, Soothly AI).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand mt-1">•</span>
                  <span>
                    Building a flagship 24/7 omnichannel AI lead-capture,
                    qualification & booking platform across 9 channels — a
                    scalable, AI-agents-run platform.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand mt-1">•</span>
                  <span>
                    Architected multi-LLM voice + text agents with
                    cost/latency-aware model selection; RAG over Supabase +
                    pgvector with RLS; event-driven workflows on Trigger.dev;
                    metered billing; Sentry observability; 8-agent internal
                    fleet.
                  </span>
                </li>
              </ul>
            </div>

            {/* Exp Item 2 */}
            <div className="relative">
              <div className="absolute left-[-31px] top-1.5 w-4 h-4 rounded-full bg-border border-4 border-surface" />
              <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">
                May 2019 – Present
              </span>
              <h3 className="text-xl font-serif font-bold text-main">
                Co-founder, CTO & Shareholder — Pharmison Valentes Pharma Pvt.
                Ltd. (Kolkata)
              </h3>
              <ul className="mt-3 space-y-2 text-sm md:text-base text-muted font-medium">
                <li className="flex items-start gap-2">
                  <span className="text-brand mt-1">•</span>
                  <span>
                    Co-founded a registered pharmaceutical company in India and
                    led all technology end to end — company website, internal
                    tooling and systems, and digital operations.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand mt-1">•</span>
                  <span>
                    From 2023, introduced AI-driven automation into operations,
                    laying the groundwork for the production AI engineering that
                    followed.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand mt-1">•</span>
                  <span>
                    Now hold a non-executive Director & Shareholder position
                    with no active operational role.
                  </span>
                </li>
              </ul>
            </div>

            {/* Exp Item 3 */}
            <div className="relative">
              <div className="absolute left-[-31px] top-1.5 w-4 h-4 rounded-full bg-border border-4 border-surface" />
              <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">
                2017 – 2025
              </span>
              <h3 className="text-xl font-serif font-bold text-main">
                Independent Web & App Developer — Freelancer
              </h3>
              <ul className="mt-3 space-y-2 text-sm md:text-base text-muted font-medium">
                <li className="flex items-start gap-2">
                  <span className="text-brand mt-1">•</span>
                  <span>
                    Built websites, web and app projects, AI systems and
                    automations for clients — establishing hands-on full-stack
                    engineering foundations.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW I WORK SECTION */}
      <section className="relative z-10 py-20 border-t border-border w-full bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-sans uppercase tracking-widest text-brand bg-brand/10 px-2.5 py-1 rounded-md">
              Philosophy
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-main mt-4 leading-tight">
              How I Work — Why Teams Bet on Me
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            <div className="p-6 bg-surface-2/40 border border-border rounded-2xl text-left">
              <h3 className="text-lg font-serif font-bold text-main mb-2">
                Empty repo → production, monitored
              </h3>
              <p className="text-sm text-muted leading-relaxed font-medium">
                I don't stop at a demo. I take ownership through deployment,
                observability, security audits, and latency / cost tuning.
              </p>
            </div>
            <div className="p-6 bg-surface-2/40 border border-border rounded-2xl text-left">
              <h3 className="text-lg font-serif font-bold text-main mb-2">
                Any stack, fast
              </h3>
              <p className="text-sm text-muted leading-relaxed font-medium">
                I architect and direct AI coding agents to productionize across
                unfamiliar stacks without sacrificing quality or system
                standards.
              </p>
            </div>
            <div className="p-6 bg-surface-2/40 border border-border rounded-2xl text-left">
              <h3 className="text-lg font-serif font-bold text-main mb-2">
                Reliability is the feature
              </h3>
              <p className="text-sm text-muted leading-relaxed font-medium">
                Latency, cost-per-interaction, RLS, OWASP Top 10, automated
                tests, and error monitoring are defaults, not afterthoughts.
              </p>
            </div>
            <div className="p-6 bg-surface-2/40 border border-border rounded-2xl text-left">
              <h3 className="text-lg font-serif font-bold text-main mb-2">
                Founder-level ownership
              </h3>
              <p className="text-sm text-muted leading-relaxed font-medium">
                Six years of building my own companies means I think about real
                business outcomes and user trust, not just code tickets.
              </p>
            </div>
            <div className="p-6 bg-surface-2/40 border border-border rounded-2xl text-left">
              <h3 className="text-lg font-serif font-bold text-main mb-2">
                Remote-native
              </h3>
              <p className="text-sm text-muted leading-relaxed font-medium">
                Extremely comfortable working async across time zones; open to
                remote roles or visa-sponsored relocation globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RECOGNITION & EDUCATION */}
      <section
        className="relative z-10 py-20 border-t border-border bg-surface-2/20 w-full"
        id="recognition"
      >
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
          {/* Recognition */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-brand" />
              <h2 className="text-2xl font-serif font-bold text-main">
                Recognition
              </h2>
            </div>
            <div className="p-6 bg-surface border border-border/70 rounded-2xl shadow-xs hover:border-brand/35 hover:shadow-sm transition-all duration-300">
              <span className="text-xs font-semibold text-brand uppercase tracking-wider block mb-1">
                June 2026
              </span>
              <h3 className="text-lg font-serif font-bold text-main mb-2">
                "The Founding 500" — Hyperagent
              </h3>
              <p className="text-sm text-muted leading-relaxed font-medium mb-4">
                Selected as a Founding 500 member and awarded USD 20,000 in
                platform credits for demonstrating advanced orchestration of AI
                agent teams.
              </p>
              <a
                href="https://hyperagent.com/s/6YBNB4VIO26vErBhadK36w"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-brand font-bold uppercase hover:underline"
              >
                Verify credentials
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-brand" />
              <h2 className="text-2xl font-serif font-bold text-main">
                Education
              </h2>
            </div>
            <div className="p-6 bg-surface border border-border rounded-2xl shadow-xs space-y-4">
              <div>
                <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-0.5">
                  2018–2020
                </span>
                <h4 className="text-md font-serif font-bold text-main">
                  Bachelor of Computer Applications (BCA)
                </h4>
                <p className="text-xs text-muted font-medium mt-1">
                  JIS College of Engineering, Kalyani (Discontinued in second
                  year to build full-time)
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-0.5">
                  Krishnagar Collegiate School
                </span>
                <h4 className="text-md font-serif font-bold text-main">
                  Higher Secondary (Science) — 2018
                </h4>
                <p className="text-xs text-muted font-medium mt-0.5">
                  Result: 77.40%
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-0.5">
                  Krishnagar Collegiate School
                </span>
                <h4 className="text-md font-serif font-bold text-main">
                  Secondary — 2016
                </h4>
                <p className="text-xs text-muted font-medium mt-0.5">
                  Result: 89.43%
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        className="relative z-10 py-20 border-t border-border w-full cta-gradient"
        id="contact"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-xs font-sans uppercase tracking-widest text-brand bg-brand/10 px-2.5 py-1 rounded-md">
            Contact
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-main mt-4 mb-6 leading-tight">
            Two Ways to Work with Me
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mt-12 mb-12">
            <div className="p-8 bg-surface border border-border/70 rounded-3xl space-y-4 shadow-sm hover:border-brand/35 transition-all duration-300">
              <h3 className="text-xl font-serif font-bold text-main">
                Hiring for a full-time / founding AI role?
              </h3>
              <p className="text-sm text-muted leading-relaxed font-medium">
                You'd get production AI experience and founder-level ownership
                from day one. Open to senior & founding AI engineering roles —
                remote, or relocation with visa sponsorship.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/book-a-call"
                  className="inline-flex items-center gap-1.5 bg-brand text-white text-xs font-bold px-4 py-2.5 rounded-full hover:bg-brand/90 transition-colors cursor-pointer"
                >
                  Book a Call
                </a>
                <a
                  href="mailto:contact@zeroheadache.co?subject=CV Request"
                  className="inline-flex items-center gap-1.5 border border-border text-xs text-main font-bold px-4 py-2.5 rounded-full hover:bg-surface-2 transition-colors cursor-pointer"
                >
                  Download CV
                </a>
              </div>
            </div>

            <div className="p-8 bg-surface border border-border/70 rounded-3xl space-y-4 shadow-sm hover:border-brand/35 transition-all duration-300">
              <h3 className="text-xl font-serif font-bold text-main">
                Want to build an AI product?
              </h3>
              <p className="text-sm text-muted leading-relaxed font-medium">
                I take it from concept to shipped — agents, RAG, voice, billing,
                and the reliability to back it. Get in touch to schedule a
                project scoping call.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/book-a-call"
                  className="inline-flex items-center gap-1.5 bg-brand text-white text-xs font-bold px-4 py-2.5 rounded-full hover:bg-brand/90 cursor-pointer"
                >
                  Book a Call
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center gap-1.5 border border-border text-xs text-main font-bold px-4 py-2.5 rounded-full hover:bg-surface-2 cursor-pointer"
                >
                  See Selected Work
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-md text-muted font-medium">
              Reach me directly:{" "}
              <a
                href="mailto:contact@zeroheadache.co"
                className="text-brand font-bold underline hover:text-accent"
              >
                contact@zeroheadache.co
              </a>
            </p>
            <div className="flex justify-center gap-4 text-xs font-semibold text-muted">
              <a
                href="https://linkedin.com/in/zeroheadache"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand"
              >
                LinkedIn
              </a>
              <span>•</span>
              <a
                href="https://github.com/zeroheadache"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand"
              >
                GitHub
              </a>
              <span>•</span>
              <a
                href="https://vibe44.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand"
              >
                Vibe44
              </a>
            </div>
            <p className="text-xs text-muted mt-2 font-medium">
              Based: Remote (India) · Open to relocation with visa sponsorship ·
              Live product walkthroughs and references on request.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
