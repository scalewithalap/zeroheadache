import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  CtaBand,
  ProcessRail,
  ScopeList,
  SectionHeading,
} from "@/components/marketing/marketing-blocks";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About | Scale with Alap",
  description:
    "Scale with Alap is a premium AI-native implementation partner for fixed-scope, API-native automation systems.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <div className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
              About Scale with Alap
            </div>
            <h1 className="font-heading text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Built for businesses that need AI in production, not AI in a slide deck.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
              Scale with Alap is a premium AI-native implementation partner. We
              install fixed-scope automation systems where revenue, response
              speed, support load, documents, operations, outbound, and retention
              risk create measurable drag.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="https://cal.com/scalewithalap/discovery">
                  Book a strategy call <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/solutions">View systems</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            label="Ethos"
            title="The work is measured by business leverage."
            description="The brand should sound like an operator who knows that AI only matters when it changes a workflow, a cost line, a response window, a pipeline number, or a retention risk."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Fixed scope", "Every engagement has a defined service boundary, launch target, and handoff path."],
              ["Fast deployment", "Tier 1 systems can begin producing value in days, not quarters."],
              ["API-native control", "Logic, state, logs, retries, exceptions, and human gates live in code."],
              ["Monthly optimization", "Retainers keep systems monitored, tuned, and aligned with business outcomes."],
            ].map(([title, detail]) => (
              <div key={title} className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
                <CheckCircle2 className="h-5 w-5 text-[color:var(--primary)]" />
                <h2 className="mt-5 font-heading text-xl font-semibold text-white">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            label="Differentiation"
            title="What Scale with Alap is not."
            description="The positioning needs to disqualify low-fit buyers quickly and make the right buyer feel like the commercial model is already clear."
            align="center"
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-4">
            {[
              ["Not a consultant", "No deck-only recommendations or vague transformation roadmaps."],
              ["Not a dev shop", "No open-ended custom build sold by hours and scope creep."],
              ["Not a chatbot vendor", "No surface-level bot positioned as business infrastructure."],
              ["Not a no-code agency", "No Zapier, Make, or n8n as the main orchestration layer."],
            ].map(([title, detail]) => (
              <div key={title} className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
                <h3 className="font-heading text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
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

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            label="Delivery"
            title="A systemized path from bottleneck to live automation."
            align="center"
          />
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
