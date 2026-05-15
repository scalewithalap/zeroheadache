import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Layers3,
  Timer,
} from "lucide-react";
import {
  CaseStudyCard,
  CtaBand,
  ScopeList,
  SectionHeading,
} from "@/components/marketing/marketing-blocks";
import { ServiceKpiChart } from "@/components/marketing/performance-charts";
import { Button } from "@/components/ui/button";
import { getCaseStudy, getService, services } from "@/lib/scale-data";
import { serviceAccent, serviceImages } from "@/lib/page-visuals";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {
      title: "Service | Scale with Alap",
    };
  }

  return {
    title: `${service.name} | Scale with Alap`,
    description: `${service.promise} Setup ${service.setup}, retainer ${service.retainer}, time to value ${service.timeToValue}.`,
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const studies = service.caseStudies
    .map((studySlug) => getCaseStudy(studySlug))
    .filter((study): study is NonNullable<typeof study> => Boolean(study));
  const imageSrc =
    serviceImages[service.slug] ?? serviceImages["speed-to-lead-system"];
  const accent =
    serviceAccent[service.name] ??
    "linear-gradient(135deg, #7c63ff 0%, #c978ff 55%, #78d7ff 100%)";

  return (
    <main>
      <section className="px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] border border-border bg-white shadow-[var(--shadow-elevated)]">
          <div className="grid lg:grid-cols-[1.03fr_.97fr]">
            <div className="relative p-7 sm:p-10 lg:p-12">
              <div
                className="absolute inset-x-0 top-0 h-2"
                style={{ background: accent }}
              />
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {service.tier} / {service.tierLabel}
                </span>
                <span className="rounded-full bg-[color:var(--surface-muted)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text--muted">
                  {service.category}
                </span>
              </div>
              <h1 className="mt-8 max-w-4xl font-heading text-5xl font-semibold tracking-tight sm:text-6xl">
                {service.name}
              </h1>
              <p className="mt-5 max-w-3xl text-2xl leading-9 text-foreground">
                {service.promise}
              </p>
              <p className="mt-5 max-w-3xl text-lg leading-8 text--muted">
                {service.summary}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="https://cal.com/scalewithalap/discovery">
                    Request this system <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/recommendation">Get a recommendation</Link>
                </Button>
              </div>
            </div>

            <div className="relative min-h-[560px] bg-[#070720] p-4">
              <Image
                src={imageSrc}
                alt={`${service.name} implementation environment`}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="pointer-events-none object-cover opacity-[.78]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070720] via-[#070720]/[0.28] to-transparent" />
              <div className="relative flex h-full flex-col justify-end">
                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  {[
                    { label: "Setup", value: service.setup, Icon: ClipboardCheck },
                    { label: "Monthly", value: service.retainer, Icon: Layers3 },
                    { label: "Launch", value: service.timeToValue, Icon: Timer },
                  ].map(({ label, value, Icon }) => (
                    <div
                      key={label}
                      className="rounded-[1.35rem] border border-white/10 bg-white/[0.12] p-4 text-white backdrop-blur-xl"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="text-xs uppercase tracking-[0.18em] text-white/58">
                          {label}
                        </div>
                        <Icon className="size-4 text-primary" />
                      </div>
                      <div className="mt-3 font-heading text-3xl font-semibold">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 rounded-[1.35rem] border border-white/10 bg-white/[0.1] p-4 text-sm leading-6 text-white/68 backdrop-blur-xl">
                  Setup includes discovery, architecture, implementation,
                  integration, launch, initial QA, validation, and handoff
                  assets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[1.7rem] border border-border bg-white p-6 shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Implementation brief
              </div>
              <h2 className="mt-4 font-heading text-3xl font-semibold">
                Scope, buyer, and fit in one view.
              </h2>
              <div className="mt-6 grid gap-3">
                {[
                  ["Category", service.category],
                  ["Setup", service.setup],
                  ["Retainer", service.retainer],
                  ["Time to value", service.timeToValue],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-[color:var(--surface-muted)] px-4 py-3 text-sm"
                  >
                    <span className="text--muted">{label}</span>
                    <span className="font-semibold text-foreground">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <div className="grid gap-5">
            <ScopeList title="Who it is for" items={service.bestFit} />
            <ScopeList title="Ideal buyers" items={service.buyers} />
            <ScopeList
              title="High-fit company types"
              items={service.companyTypes}
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-[2rem] border border-border bg-border shadow-sm lg:grid-cols-2">
          <div className="bg-white p-7 lg:p-10">
            <SectionHeading
              label="Business problem"
              title="The pain this system removes."
            />
            <p className="mt-7 text-lg leading-8 text--muted">
              {service.problem}
            </p>
          </div>
          <div className="bg-[color:var(--surface-muted)] p-7 lg:p-10">
            <SectionHeading
              label="Installed solution"
              title="What Scale with Alap installs."
            />
            <p className="mt-7 text-lg leading-8 text--muted">
              {service.solution}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          label="Process workflow"
          title="Trigger, logic, human handoff, system update, reporting."
          align="center"
        />
        <div className="mt-12 grid gap-3 lg:grid-cols-5">
          {[
            [
              "Trigger",
              "Lead, call, ticket, document, signal, workflow state, or account-risk event enters the system.",
            ],
            [
              "AI logic",
              "The system qualifies, classifies, extracts, scores, routes, drafts, or flags based on defined rules.",
            ],
            [
              "Human gate",
              "Judgment-heavy cases route to the right person with context, not raw noise.",
            ],
            [
              "System update",
              "CRM, helpdesk, calendar, billing, dashboard, or internal workspace receives structured output.",
            ],
            [
              "Report",
              "Baseline metrics, exceptions, and retainer review inputs are captured for optimization.",
            ],
          ].map(([title, detail], index) => (
            <div
              key={title}
              className="rounded-lg border border-border bg-[color:var(--surface)] p-5"
            >
              <div className="font-mono text-xs text-primary">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text--muted">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <ScopeList
              title="Standard deliverables"
              items={service.deliverables}
            />
            <ScopeList
              title="Productized scope boundary"
              items={service.scope}
            />
            <ScopeList
              title="Not included by default"
              items={service.notIncluded}
              variant="plain"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <ScopeList
            title="Monthly retainer coverage"
            items={service.retainerCoverage}
          />
          <ScopeList title="Suggested add-ons" items={service.addOns} />
        </div>
        {service.usageCosts ? (
          <div className="mt-8">
            <ScopeList
              title="Usage costs billed separately"
              items={service.usageCosts}
              variant="plain"
            />
          </div>
        ) : null}
      </section>

      <section className="border-y border-border bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
            <SectionHeading
              label="Recommended KPIs"
              title="The system should be measured against business movement."
              description="These metrics should be surfaced in reporting, discovery, and retainer reviews."
            />
            <div className="grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
              <div className="grid gap-3">
                {service.kpis.map((kpi) => (
                  <div
                    key={kpi}
                    className="flex items-start gap-3 rounded-lg border border-border bg-[color:var(--surface)] p-4 text-sm text--muted"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {kpi}
                  </div>
                ))}
              </div>
              <ServiceKpiChart title={`${service.shortName} signal`} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[1.8rem] bg-white shadow-sm lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative min-h-[320px]">
            <Image
              src={imageSrc}
              alt={`${service.name} real-world workflow`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="pointer-events-none object-cover"
            />
          </div>
          <div className="p-8 lg:p-10">
            <SectionHeading
              label="Implementation reality"
              title="Built around the tools and teams already in place."
              description="The system is scoped to one bottleneck, connected to current operating tools, and launched with enough observability to know whether the business metric is moving."
            />
            <div className="mt-8 grid gap-3">
              {service.deliverables.slice(0, 4).map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-[color:var(--surface-muted)] px-4 py-3 text-sm font-medium"
                >
                  <CheckCircle2 className="size-4 text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          label="Relevant proof"
          title="Matched case studies for this system."
          description="Use these narratives as conversion assets in the page, discovery call, and proposal context."
          align="center"
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {studies.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              label="Upsell path"
              title="What this system naturally unlocks next."
              description="The first system should create trust, data, and operational clarity for the next scoped engagement."
            />
            <div className="grid gap-3">
              {service.upsells.map((name, index) => {
                const upsell = services.find((item) => item.name === name);

                return (
                  <Link
                    key={name}
                    href={upsell ? `/services/${upsell.slug}` : "/solutions"}
                    className="flex items-center justify-between gap-4 rounded-lg border border-border bg-[color:var(--surface)] p-5 transition hover:border-primary/45"
                  >
                    <div>
                      <div className="font-mono text-xs text-primary">
                        Next {index + 1}
                      </div>
                      <div className="mt-2 font-heading text-xl font-semibold text-foreground">
                        {name}
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-primary" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          label="FAQ"
          title={`Common questions about ${service.shortName}.`}
          align="center"
        />
        <div className="mt-10 divide-y divide-border overflow-hidden rounded-lg border border-border bg-[color:var(--surface)]">
          {[
            [
              "How fast can this go live?",
              `${service.name} is scoped for time to value in ${service.timeToValue}.`,
            ],
            [
              "What does the setup fee cover?",
              "Discovery, architecture, configuration, implementation, integration, launch, QA, validation, reporting baseline, and handoff assets.",
            ],
            [
              "What is protected by the scope boundary?",
              "The signed scope defines the system, selected providers, integrations, and success criteria. Extra providers or broader transformation work become change orders.",
            ],
            [
              "What happens after launch?",
              `The ${service.retainer} retainer covers ${service.retainerCoverage.slice(0, 3).join(", ").toLowerCase()}, and monthly review cadence.`,
            ],
          ].map(([question, answer]) => (
            <details key={question} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-semibold text-foreground">
                {question}
                <span className="text-primary transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm leading-6 text--muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand
        title={`Request the ${service.name}.`}
        description="Bring your current tools, volume, bottleneck, and urgency. The first call should confirm whether this service is the right entry point or whether another system is a better fit."
      />
    </main>
  );
}
