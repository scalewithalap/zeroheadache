import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  CtaBand,
  DecisionGuide,
  PricingMatrix,
  SectionHeading,
  ServiceGrid,
  TierOverview,
} from "@/components/marketing/marketing-blocks";
import { services, tiers } from "@/lib/scale-data";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Solutions | Scale with Alap",
  description:
    "Explore the full Scale with Alap service stack: front-door offers, growth systems, and enterprise logic.",
};

export default function SolutionsPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <div className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
              Solutions
            </div>
            <h1 className="font-heading text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Ten fixed-scope AI systems. One clear entry point for your bottleneck.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
              The service stack is organized by sales friction, ticket size, ICP
              clarity, and operational maturity. Start with the bottleneck that
              is easiest to name and fastest to measure.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/recommendation">
                  Get a system recommendation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#service-matrix">View pricing matrix</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <TierOverview />
      </section>

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <SectionHeading
              label="Buyer pain mapping"
              title="Route buyers by what they say in discovery."
              description="This page should help high-intent prospects self-identify the right first system before they ever book a call."
            />
            <DecisionGuide />
          </div>
        </div>
      </section>

      <section id="service-matrix" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          label="Service matrix"
          title="Every offer has a commercial boundary."
          description="Setup fees cover discovery, architecture, configuration, implementation, integration, launch, initial QA, validation, and handoff assets. Retainers cover monitoring, maintenance, tuning, issue resolution, and reporting cadence."
          align="center"
        />
        <div className="mt-12">
          <PricingMatrix />
        </div>
      </section>

      {tiers.map((tier) => (
        <section key={tier.name} className="border-t border-[color:var(--border)]">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <SectionHeading
              label={`${tier.name} / ${tier.label}`}
              title={tier.description}
              description={`${tier.range}. Typical time to value: ${tier.time}.`}
            />
            <div className="mt-10">
              <ServiceGrid tier={tier.name as "Tier 1" | "Tier 2" | "Tier 3"} />
            </div>
          </div>
        </section>
      ))}

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            label="Expansion logic"
            title="The first system should create the next buying conversation."
            align="center"
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {[
              ["Revenue capture", "Speed to Lead", "Follow-Up & Nurture", "Signal-Based SDR"],
              ["Database leverage", "Database Reactivation", "Follow-Up & Nurture", "Revenue Retention OS"],
              ["Operational leverage", "Document Processing", "Internal AI Ops Copilot", "Agentic Ops System"],
            ].map(([path, first, second, third]) => (
              <div key={path} className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
                <h3 className="font-heading text-xl font-semibold text-white">{path}</h3>
                <div className="mt-5 space-y-3 text-sm text-[color:var(--muted)]">
                  {[first, second, third].map((item, index) => {
                    const service = services.find((entry) => entry.shortName === item || entry.name === item);
                    return (
                      <div key={item} className="flex items-center gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/[0.06] font-mono text-xs text-[color:var(--primary)]">
                          {index + 1}
                        </span>
                        {service ? (
                          <Link href={`/services/${service.slug}`} className="hover:text-white">
                            {item}
                          </Link>
                        ) : (
                          <span>{item}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
