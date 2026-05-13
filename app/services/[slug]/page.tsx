import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  CaseStudyCard,
  CtaBand,
  ScopeList,
  SectionHeading,
} from "@/components/marketing/marketing-blocks";
import { Button } from "@/components/ui/button";
import { getCaseStudy, getService, services } from "@/lib/scale-data";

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

  return (
    <main>
      <section className="border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.82fr] lg:items-end">
            <div>
              <div className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
                {service.tier} / {service.tierLabel} / {service.category}
              </div>
              <h1 className="font-heading text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                {service.name}
              </h1>
              <p className="mt-5 max-w-3xl text-2xl leading-9 text-white">
                {service.promise}
              </p>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
                {service.summary}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="https://cal.com/scalewithalap/discovery">
                    Request this system <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/recommendation">Get a recommendation</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-lg border border-[color:var(--primary)]/20 bg-[linear-gradient(135deg,rgba(215,255,69,.14),rgba(255,255,255,.03))] p-6">
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  ["Setup", service.setup],
                  ["Monthly retainer", service.retainer],
                  ["Time to value", service.timeToValue],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-md border border-white/10 bg-black/20 p-4">
                    <div className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">
                      {label}
                    </div>
                    <div className="mt-2 font-heading text-2xl font-semibold text-white">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-[color:var(--muted)]">
                Setup includes discovery, architecture, implementation,
                integration, launch, initial QA, validation, and handoff assets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <ScopeList title="Who it is for" items={service.bestFit} />
          <ScopeList title="Ideal buyers" items={service.buyers} />
          <ScopeList title="High-fit company types" items={service.companyTypes} />
        </div>
      </section>

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading label="Business problem" title="The pain this system removes." />
            <p className="mt-7 text-lg leading-8 text-[color:var(--muted)]">
              {service.problem}
            </p>
          </div>
          <div>
            <SectionHeading label="Installed solution" title="What Scale with Alap installs." />
            <p className="mt-7 text-lg leading-8 text-[color:var(--muted)]">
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
            ["Trigger", "Lead, call, ticket, document, signal, workflow state, or account-risk event enters the system."],
            ["AI logic", "The system qualifies, classifies, extracts, scores, routes, drafts, or flags based on defined rules."],
            ["Human gate", "Judgment-heavy cases route to the right person with context, not raw noise."],
            ["System update", "CRM, helpdesk, calendar, billing, dashboard, or internal workspace receives structured output."],
            ["Report", "Baseline metrics, exceptions, and retainer review inputs are captured for optimization."],
          ].map(([title, detail], index) => (
            <div key={title} className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
              <div className="font-mono text-xs text-[color:var(--primary)]">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <ScopeList title="Standard deliverables" items={service.deliverables} />
            <ScopeList title="Productized scope boundary" items={service.scope} />
            <ScopeList title="Not included by default" items={service.notIncluded} variant="plain" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <ScopeList title="Monthly retainer coverage" items={service.retainerCoverage} />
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

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              label="Recommended KPIs"
              title="The system should be measured against business movement."
              description="These metrics should be surfaced in reporting, discovery, and retainer reviews."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {service.kpis.map((kpi) => (
                <div key={kpi} className="flex items-start gap-3 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-4 text-sm text-[color:var(--muted)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--primary)]" />
                  {kpi}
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

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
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
                    className="flex items-center justify-between gap-4 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-5 transition hover:border-[color:var(--primary)]/45"
                  >
                    <div>
                      <div className="font-mono text-xs text-[color:var(--primary)]">
                        Next {index + 1}
                      </div>
                      <div className="mt-2 font-heading text-xl font-semibold text-white">
                        {name}
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-[color:var(--primary)]" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading label="FAQ" title={`Common questions about ${service.shortName}.`} align="center" />
        <div className="mt-10 divide-y divide-[color:var(--border)] overflow-hidden rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)]">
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
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-semibold text-white">
                {question}
                <span className="text-[color:var(--primary)] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm leading-6 text-[color:var(--muted)]">{answer}</p>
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
