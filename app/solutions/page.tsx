import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes, Compass, Layers3, Route } from "lucide-react";
import {
  CtaBand,
  DecisionGuide,
  PricingMatrix,
  SectionHeading,
  ServiceGrid,
} from "@/components/marketing/marketing-blocks";
import { services, servicesByTier, tiers, type ServiceTier } from "@/lib/scale-data";
import { pageImages } from "@/lib/page-visuals";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Solutions | Scale with Alap",
  description:
    "Explore the full Scale with Alap service stack: front-door offers, growth systems, and enterprise logic.",
};

const lanes: Array<{
  label: string;
  intent: string;
  tier: ServiceTier;
}> = [
  {
    label: "Front-door leakage",
    intent: "Speed, response, support, calls, and warm-lead conversion",
    tier: "Tier 1",
  },
  {
    label: "Growth leverage",
    intent: "Documents, signal-led outbound, and internal operating capacity",
    tier: "Tier 2",
  },
  {
    label: "Enterprise logic",
    intent: "Agentic workflows and revenue retention with stronger governance",
    tier: "Tier 3",
  },
];

const expansionPaths = [
  ["Revenue capture", "Speed to Lead", "Follow-Up & Nurture", "Signal-Based SDR"],
  [
    "Database leverage",
    "Database Reactivation",
    "Follow-Up & Nurture",
    "Revenue Retention OS",
  ],
  [
    "Operational leverage",
    "Document Processing",
    "Internal AI Ops Copilot",
    "Agentic Ops System",
  ],
];

export default function SolutionsPage() {
  return (
    <main>
      <section className="px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] border border-border bg-[#070720] shadow-[var(--shadow-elevated)]">
          <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
            <div className="relative min-h-[520px] p-7 text-white sm:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_14%,rgba(124,99,255,.36),transparent_36%),radial-gradient(circle_at_90%_72%,rgba(120,215,255,.18),transparent_32%)]" />
              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                    <Compass className="size-4 text-primary" />
                    Solutions atlas
                  </div>
                  <h1 className="mt-8 font-heading text-5xl font-semibold tracking-tight sm:text-6xl">
                    Ten AI systems arranged by commercial friction.
                  </h1>
                  <p className="mt-6 text-lg leading-8 text-white/66">
                    Start with the lane where the business is leaking money or
                    capacity. Each system has a fixed setup, retainer boundary,
                    launch window, and natural expansion path.
                  </p>
                </div>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <Button size="lg" asChild>
                    <Link href="/recommendation">
                      Get a recommendation <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="#service-matrix">View matrix</Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 sm:p-6">
              <div className="relative mb-4 h-56 overflow-hidden rounded-[1.45rem]">
                <Image
                  src={pageImages.solutions}
                  alt="Systems dashboard for AI implementation services"
                  fill
                  priority
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="pointer-events-none object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#070720]/60 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 rounded-2xl bg-white/90 p-4 shadow-sm backdrop-blur">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text--muted">
                    Stack coverage
                  </div>
                  <div className="mt-2 font-heading text-3xl font-semibold">
                    10 systems
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                {lanes.map((lane, laneIndex) => (
                  <div
                    key={lane.label}
                    className="rounded-[1.45rem] border border-border bg-[color:var(--surface-muted)] p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                          <Layers3 className="size-4" />
                          {lane.tier}
                        </div>
                        <h2 className="mt-2 font-heading text-2xl font-semibold">
                          {lane.label}
                        </h2>
                        <p className="mt-1 text-sm text--muted">
                          {lane.intent}
                        </p>
                      </div>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text--muted shadow-sm">
                        Lane {laneIndex + 1}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {servicesByTier(lane.tier).map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-foreground shadow-sm transition hover:-translate-y-0.5 hover:text-primary"
                        >
                          {service.shortName}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.74fr_1.26fr]">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              label="Buyer pain mapping"
              title="Route buyers by the words they use before discovery."
              description="This page behaves like an implementation menu, but it should never feel like a static catalogue. The lanes help buyers see the next logical system."
            />
          </div>
          <DecisionGuide />
        </div>
      </section>

      <section
        id="service-matrix"
        className="px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-border bg-white p-5 shadow-sm lg:p-8">
          <SectionHeading
            label="Service matrix"
            title="Every offer has a commercial boundary."
            description="Setup fees cover discovery, architecture, configuration, implementation, integration, launch, initial QA, validation, and handoff assets. Retainers cover monitoring, maintenance, tuning, issue resolution, and reporting cadence."
            align="center"
          />
          <div className="mt-12">
            <PricingMatrix />
          </div>
        </div>
      </section>

      {tiers.map((tier, index) => (
        <section
          key={tier.name}
          className={index === 1 ? "bg-white/[0.45]" : ""}
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-10 grid gap-6 lg:grid-cols-[.68fr_1.32fr] lg:items-end">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  <Boxes className="size-4" />
                  {tier.name} / {tier.label}
                </div>
                <h2 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
                  {tier.description}
                </h2>
              </div>
              <div className="rounded-[1.5rem] border border-border bg-white p-5 shadow-sm">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[color:var(--surface-muted)] p-4">
                    <div className="text-xs uppercase tracking-[0.16em] text--muted">
                      Commercial entry
                    </div>
                    <div className="mt-2 font-heading text-2xl font-semibold">
                      {tier.range}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#070720] p-4 text-white">
                    <div className="text-xs uppercase tracking-[0.16em] text-white/54">
                      Time to value
                    </div>
                    <div className="mt-2 font-heading text-2xl font-semibold">
                      {tier.time}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <ServiceGrid tier={tier.name as ServiceTier} />
          </div>
        </section>
      ))}

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#070720] p-6 text-white shadow-[var(--shadow-elevated)] lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                <Route className="size-4" />
                Expansion logic
              </div>
              <h2 className="mt-5 font-heading text-4xl font-semibold tracking-tight">
                The first system should create the next buying conversation.
              </h2>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {expansionPaths.map(([path, first, second, third]) => (
                <div
                  key={path}
                  className="rounded-[1.35rem] border border-white/10 bg-white/[0.06] p-5"
                >
                  <h3 className="font-heading text-xl font-semibold">{path}</h3>
                  <div className="mt-5 space-y-3 text-sm text-white/62">
                    {[first, second, third].map((item, itemIndex) => {
                      const service = services.find(
                        (entry) =>
                          entry.shortName === item || entry.name === item,
                      );
                      return (
                        <div key={item} className="flex items-center gap-3">
                          <span className="flex size-7 items-center justify-center rounded-full bg-white/10 font-mono text-xs text-primary">
                            {itemIndex + 1}
                          </span>
                          {service ? (
                            <Link
                              href={`/services/${service.slug}`}
                              className="hover:text-white"
                            >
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
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
