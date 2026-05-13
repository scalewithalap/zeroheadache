import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { AnimatedSystemMap } from "@/components/marketing/animated-system-map";
import {
  CtaBand,
  DecisionGuide,
  FaqBlock,
  MetricStrip,
  PricingMatrix,
  ProcessRail,
  ProofGrid,
  SectionHeading,
  ServiceGrid,
  TierOverview,
} from "@/components/marketing/marketing-blocks";
import { Reveal } from "@/components/marketing/reveal";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-[color:var(--border)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(215,255,69,.16),transparent_26%),radial-gradient(circle_at_82%_24%,rgba(97,215,232,.10),transparent_24%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:56px_56px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8 lg:py-28">
          <Reveal className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[color:var(--border)] bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
              <ShieldCheck className="h-4 w-4 text-[color:var(--primary)]" />
              Premium AI-native implementation partner
            </div>
            <h1 className="font-heading text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              AI automation systems for the bottlenecks costing you revenue.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
              Scale with Alap installs API-native AI systems that respond faster,
              recover pipeline, reduce manual work, and create measurable
              operating leverage. Fixed scope. Fast deployment. Commercially
              accountable outcomes.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="https://cal.com/scalewithalap/discovery">
                  Book a strategy call <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/recommendation">See which automation fits</Link>
              </Button>
            </div>
            <div className="mt-8 grid max-w-2xl gap-3 text-sm text-[color:var(--muted)] sm:grid-cols-3">
              {["Not consulting decks", "Not chatbot theater", "Not no-code orchestration"].map(
                (item) => (
                  <div key={item} className="rounded-md border border-[color:var(--border)] bg-black/20 px-3 py-2">
                    {item}
                  </div>
                ),
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <AnimatedSystemMap />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <MetricStrip />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            label="Outcome-led systems"
            title="What gets installed is tied to a business number."
            description="Every offer starts with a concrete bottleneck: slow response, dormant contacts, missed calls, repeated tickets, document drag, manual outbound, fragmented internal work, broken handoffs, or late churn detection."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Revenue recovered", "Reactivate contacts, capture inbound faster, and keep warm prospects moving."],
              ["Response time reduced", "Automate first touch, support answers, caller intake, and escalation routing."],
              ["Manual hours eliminated", "Move recurring document, research, routing, and coordination work into governed systems."],
              ["Risk surfaced earlier", "Detect churn, exceptions, and workflow delays before they become visible losses."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
                <h3 className="font-heading text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="Service architecture"
              title="Three entry points. Ten fixed-scope systems."
              description="Start with the highest-friction business problem, then expand once the first system is live, stable, and measured."
              align="center"
            />
          </Reveal>
          <div className="mt-12">
            <TierOverview />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <SectionHeading
            label="Decision guide"
            title="Which system do you need?"
            description="The site should route buyers by their own language, not by vague AI categories. Each problem statement maps to one recommended first system."
          />
          <DecisionGuide />
        </div>
      </section>

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            label="Fixed-scope offers"
            title="Start with a system your buyer can understand in one meeting."
            description="These are not open-ended builds. Each service preserves explicit pricing, time to value, deliverables, scope boundaries, exclusions, retainers, add-ons, KPIs, and upsell paths."
            align="center"
          />
          <div className="mt-12">
            <ServiceGrid />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          label="Matched proof"
          title="Case-study proof matched to the buyer's industry."
          description="Generic AI proof does not convert. The proof system ties each service to a concrete industry bottleneck, operational contrast, and projected ROI angle."
          align="center"
        />
        <div className="mt-12">
          <ProofGrid />
        </div>
      </section>

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            label="Implementation model"
            title="A premium fixed-scope delivery path."
            description="Clients buy a scoped outcome, not an unlimited automation wishlist. The monthly retainer keeps the system monitored, tuned, and commercially useful."
            align="center"
          />
          <div className="mt-12">
            <ProcessRail />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          label="Pricing preview"
          title="Transparent enough to buy. Scoped enough to protect delivery."
          description="Setup fees cover discovery, architecture, implementation, integration, QA, launch, and handoff. Retainers cover monitoring, tuning, issue resolution, and reporting cadence."
          align="center"
        />
        <div className="mt-12">
          <PricingMatrix />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          label="FAQ"
          title="The commercial model is deliberately explicit."
          align="center"
        />
        <div className="mt-10">
          <FaqBlock />
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
