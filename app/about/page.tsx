import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import {
  CtaBand,
  ProcessRail,
  ScopeList,
} from "@/components/marketing/marketing-blocks";
import { Button } from "@/components/ui/button";
import { pageImages } from "@/lib/page-visuals";

export const metadata = {
  title: "About | Scale with Alap",
  description:
    "Scale with Alap is a premium AI-native implementation partner for fixed-scope, API-native automation systems.",
};

const principles = [
  [
    "Fixed scope",
    "Every engagement has a defined service boundary, launch target, and handoff path.",
  ],
  [
    "Fast deployment",
    "Tier 1 systems can begin producing value in days, not quarters.",
  ],
  [
    "API-native control",
    "Logic, state, logs, retries, exceptions, and human gates live in code.",
  ],
  [
    "Monthly optimization",
    "Retainers keep systems monitored, tuned, and aligned with business outcomes.",
  ],
];

const notThis = [
  ["Not a consultant", "No deck-only recommendations or vague transformation roadmaps."],
  ["Not a dev shop", "No open-ended custom build sold by hours and scope creep."],
  ["Not a chatbot vendor", "No surface-level bot positioned as business infrastructure."],
  ["Not a no-code agency", "No Zapier, Make, or n8n as the main orchestration layer."],
];

export default function AboutPage() {
  return (
    <main>
      <section className="px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] border border-border bg-white shadow-[var(--shadow-elevated)]">
          <div className="grid lg:grid-cols-[1.05fr_.95fr]">
            <div className="p-7 sm:p-10 lg:p-12">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                <Sparkles className="size-4" />
                About Scale with Alap
              </div>
              <h1 className="mt-7 max-w-4xl font-heading text-5xl font-semibold tracking-tight sm:text-6xl">
                Built for businesses that need AI in production, not AI in a
                slide deck.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text--muted">
                Scale with Alap is a premium AI-native implementation partner.
                We install fixed-scope automation systems where revenue,
                response speed, support load, documents, operations, outbound,
                and retention risk create measurable drag.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="https://cal.com/scalewithalap/discovery">
                    Book a strategy call <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/solutions">View systems</Link>
                </Button>
              </div>
            </div>

            <div className="relative min-h-[520px]">
              <Image
                src={pageImages.about}
                alt="Implementation team reviewing AI automation workflows"
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="pointer-events-none object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070720]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-[1.4rem] border border-white/10 bg-white/[0.12] p-5 text-white backdrop-blur-xl">
                <div className="text-sm font-semibold text-white/62">
                  Operating belief
                </div>
                <p className="mt-2 font-heading text-2xl font-semibold leading-tight">
                  AI only matters when it changes a workflow, a cost line, a
                  response window, a pipeline number, or a retention risk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Ethos
            </div>
            <h2 className="mt-5 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              The work is measured by business leverage.
            </h2>
            <p className="mt-5 text-lg leading-8 text--muted">
              The brand voice is operator-led: clear enough for an owner,
              specific enough for an ops lead, and commercially bounded enough
              for a serious buyer to trust the first call.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map(([title, detail]) => (
              <div
                key={title}
                className="interactive-lift rounded-[1.5rem] border border-border bg-white p-6 shadow-sm"
              >
                <CheckCircle2 className="size-5 text-primary" />
                <h3 className="mt-5 font-heading text-2xl font-semibold">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text--muted">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#070720] p-6 text-white shadow-[var(--shadow-elevated)] lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr]">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Differentiation
              </div>
              <h2 className="mt-5 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
                What Scale with Alap is not.
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/62">
                The positioning should disqualify low-fit buyers quickly and
                make the right buyer feel like the commercial model is already
                clear.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {notThis.map(([title, detail]) => (
                <div
                  key={title}
                  className="rounded-[1.4rem] border border-white/10 bg-white/[0.06] p-5"
                >
                  <h3 className="font-heading text-xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <ScopeList
            title="Python-first/API-native philosophy"
            items={[
              "Standardized Python templates with service-specific run scripts",
              "Client-specific YAML config files",
              "Environment variables or secret-manager credentials",
              "Typed or generic API adapters for CRM, SMS, email, LLM, voice, helpdesk, calendar, OCR, billing, analytics, enrichment, and dashboard providers",
              "Logging, retries, exception handling, human review gates, and audit trail output",
            ]}
          />
          <ScopeList
            title="Premium fixed-scope model"
            items={[
              "Signed scope defines selected provider stack",
              "Third-party usage costs stay client-owned unless scoped",
              "Provider additions outside the scope become change orders",
              "No unlimited integrations or hidden transformation commitments",
              "Retainers cover monitoring, tuning, issue resolution, and reporting cadence",
            ]}
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-border bg-white p-6 shadow-sm lg:p-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Delivery
            </div>
            <h2 className="mt-5 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              A systemized path from bottleneck to live automation.
            </h2>
          </div>
          <div className="mt-12">
            <ProcessRail />
          </div>
        </div>
      </section>

      <CtaBand
        title="Bring the bottleneck. We will map the system."
        description="If the issue is revenue leakage, manual workload, missed response windows, broken handoffs, or late churn detection, the first call should identify the right fixed-scope entry point."
      />
    </main>
  );
}
