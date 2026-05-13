import Link from "next/link";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Database,
  FileText,
  Headphones,
  PhoneCall,
  Radar,
  Route,
  Sparkles,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  caseStudies,
  decisionGuide,
  getCaseStudy,
  services,
  servicesByTier,
  tiers,
  type CaseStudy,
  type Service,
  type ServiceTier,
} from "@/lib/scale-data";
import { Reveal } from "@/components/marketing/reveal";

const iconMap: Record<string, LucideIcon> = {
  "speed-to-lead-system": Clock,
  "database-reactivation-engine": Database,
  "follow-up-nurture-sequences": Route,
  "global-support-ai-desk": Headphones,
  "ai-front-desk-booking-agent": PhoneCall,
  "document-processing-automation": FileText,
  "signal-based-ai-sdr-engine": Radar,
  "internal-ai-ops-copilot": Brain,
  "agentic-ops-system": Workflow,
  "revenue-retention-os": TrendingUp,
} satisfies Record<string, typeof Clock>;

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
}: {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {label ? (
        <div className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
          {label}
        </div>
      ) : null}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-[color:var(--foreground)] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-7 text-[color:var(--muted)] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function MetricStrip() {
  const metrics = [
    ["3-5 days", "fastest time to value"],
    ["$3.5K-$15K", "fixed setup range"],
    ["10 systems", "productized offers"],
    ["API-native", "Python-first delivery"],
  ];

  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-[color:var(--border)] bg-[color:var(--border)] sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map(([value, label]) => (
        <div key={label} className="bg-[color:var(--surface)] p-5">
          <div className="font-heading text-2xl font-semibold text-white">{value}</div>
          <div className="mt-1 text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.slug];

  return (
    <Card className="group h-full rounded-lg border-[color:var(--border)] bg-[color:var(--surface)] transition hover:border-[color:var(--primary)]/45">
      <CardHeader className="p-5">
        <div className="mb-5 flex items-center justify-between gap-4">
          <Badge variant="outline" className="border-white/10 bg-white/[0.03] text-xs text-[color:var(--muted)]">
            {service.tierLabel}
          </Badge>
          <span className="flex h-10 w-10 items-center justify-center rounded-md border border-[color:var(--primary)]/20 bg-[color:var(--primary)]/10 text-[color:var(--primary)]">
            <Icon className="h-5 w-5" />
          </span>
        </div>
        <CardTitle className="text-xl leading-tight text-white">{service.name}</CardTitle>
        <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">{service.promise}</p>
      </CardHeader>
      <CardContent className="p-5 pt-0">
        <div className="grid grid-cols-3 gap-2 border-y border-white/10 py-4 text-xs">
          <div>
            <div className="text-[color:var(--muted)]">Setup</div>
            <div className="mt-1 font-semibold text-white">{service.setup}</div>
          </div>
          <div>
            <div className="text-[color:var(--muted)]">Retainer</div>
            <div className="mt-1 font-semibold text-white">{service.retainer}</div>
          </div>
          <div>
            <div className="text-[color:var(--muted)]">Value</div>
            <div className="mt-1 font-semibold text-white">{service.timeToValue}</div>
          </div>
        </div>
        <p className="mt-4 min-h-[72px] text-sm leading-6 text-[color:var(--muted)]">
          {service.summary}
        </p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--primary)]"
        >
          View system <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </CardContent>
    </Card>
  );
}

export function TierOverview() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {tiers.map((tier) => (
        <Reveal key={tier.name}>
          <div className="h-full rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.22em] text-[color:var(--primary)]">
                  {tier.name}
                </div>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-white">
                  {tier.label}
                </h3>
              </div>
              <Sparkles className="h-5 w-5 text-[color:var(--accent-gold)]" />
            </div>
            <p className="text-sm leading-6 text-[color:var(--muted)]">{tier.description}</p>
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-sm">
              <div>
                <div className="text-[color:var(--muted)]">Commercial entry</div>
                <div className="mt-1 font-semibold text-white">{tier.range}</div>
              </div>
              <div>
                <div className="text-[color:var(--muted)]">Time to value</div>
                <div className="mt-1 font-semibold text-white">{tier.time}</div>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function DecisionGuide() {
  return (
    <div className="overflow-hidden rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)]">
      {decisionGuide.map(([signal, service], index) => {
        const matchedService = services.find((item) => item.name === service);

        return (
          <Link
            key={signal}
            href={matchedService ? `/services/${matchedService.slug}` : "/solutions"}
            className="grid gap-3 border-b border-white/10 p-4 transition last:border-b-0 hover:bg-white/[0.04] sm:grid-cols-[1fr_auto]"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/[0.05] font-mono text-xs text-[color:var(--primary)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="text-sm font-medium text-white">{signal}</div>
                <div className="mt-1 text-xs text-[color:var(--muted)]">Recommended entry system</div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 text-sm font-semibold text-[color:var(--primary)] sm:justify-end">
              {service}
              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function PricingMatrix({ tier }: { tier?: ServiceTier }) {
  const rows = tier ? servicesByTier(tier) : services;

  return (
    <div className="overflow-hidden rounded-lg border border-[color:var(--border)]">
      <div className="hidden grid-cols-[1.5fr_.8fr_.8fr_.8fr_.8fr] gap-4 bg-white/[0.04] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)] md:grid">
        <span>System</span>
        <span>Tier</span>
        <span>Setup</span>
        <span>Retainer</span>
        <span>Value</span>
      </div>
      {rows.map((service) => (
        <Link
          key={service.slug}
          href={`/services/${service.slug}`}
          className="grid gap-3 border-t border-[color:var(--border)] bg-[color:var(--surface)] px-5 py-4 transition hover:bg-white/[0.04] md:grid-cols-[1.5fr_.8fr_.8fr_.8fr_.8fr]"
        >
          <div>
            <div className="font-heading font-semibold text-white">{service.name}</div>
            <div className="mt-1 text-sm text-[color:var(--muted)]">{service.promise}</div>
          </div>
          <div className="text-sm text-[color:var(--muted)]">{service.tierLabel}</div>
          <div className="text-sm font-semibold text-white">{service.setup}</div>
          <div className="text-sm font-semibold text-white">{service.retainer}</div>
          <div className="text-sm text-[color:var(--primary)]">{service.timeToValue}</div>
        </Link>
      ))}
    </div>
  );
}

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <div className="h-full rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--primary)]">
            {study.industry}
          </div>
          <h3 className="mt-3 font-heading text-xl font-semibold leading-tight text-white">
            {study.title}
          </h3>
        </div>
        <div className="rounded-md border border-[color:var(--primary)]/20 bg-[color:var(--primary)]/10 px-3 py-2 text-right">
          <div className="text-xs text-[color:var(--muted)]">Proof angle</div>
          <div className="mt-1 whitespace-nowrap font-heading text-sm font-semibold text-[color:var(--primary)]">
            {study.metric}
          </div>
        </div>
      </div>
      <div className="mt-6 space-y-4 text-sm leading-6 text-[color:var(--muted)]">
        <p><span className="font-semibold text-white">Before:</span> {study.problem}</p>
        <p><span className="font-semibold text-white">System:</span> {study.system}</p>
        <p><span className="font-semibold text-white">Impact:</span> {study.impact}</p>
      </div>
    </div>
  );
}

export function ProofGrid({ slugs }: { slugs?: string[] }) {
  const studies = slugs
    ? slugs.map((slug) => getCaseStudy(slug)).filter((study): study is CaseStudy => Boolean(study))
    : caseStudies.slice(0, 6);

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {studies.map((study, index) => (
        <Reveal key={study.slug} delay={index * 0.04}>
          <CaseStudyCard study={study} />
        </Reveal>
      ))}
    </div>
  );
}

export function ProcessRail() {
  const steps = [
    ["Diagnose", "Identify the bottleneck, commercial cost, systems involved, and success metric."],
    ["Scope lock", "Define fixed deliverables, integrations, boundaries, usage costs, and change-order rules."],
    ["Build", "Implement Python-first, API-native logic with retries, logs, secrets, and provider adapters."],
    ["Launch", "QA with real scenarios, hand off admin notes, and set the reporting baseline."],
    ["Optimize", "Monitor, tune prompts/workflows, fix issues, and review performance monthly."],
  ];

  return (
    <div className="grid gap-3 lg:grid-cols-5">
      {steps.map(([title, detail], index) => (
        <div key={title} className="relative rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="font-mono text-xs text-[color:var(--primary)]">
            {String(index + 1).padStart(2, "0")}
          </div>
          <h3 className="mt-5 font-heading text-lg font-semibold text-white">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">{detail}</p>
        </div>
      ))}
    </div>
  );
}

export function ScopeList({ title, items, variant = "check" }: { title: string; items: string[]; variant?: "check" | "plain" }) {
  return (
    <div className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
      <h3 className="font-heading text-xl font-semibold text-white">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-[color:var(--muted)]">
            {variant === "check" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--primary)]" />
            ) : (
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent-gold)]" />
            )}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CtaBand({
  title = "Map the bottleneck. Install the system. Measure the result.",
  description = "Bring one revenue leak or operational bottleneck. Leave with the system recommendation, implementation path, and commercial scope.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-lg border border-[color:var(--primary)]/20 bg-[linear-gradient(135deg,rgba(215,255,69,.16),rgba(97,215,232,.08),rgba(255,255,255,.03))] p-8 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[color:var(--muted)]">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button size="lg" asChild>
              <Link href="https://cal.com/scalewithalap/discovery">
                Book a strategy call <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/recommendation">Get a system recommendation</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqBlock() {
  const faqs = [
    [
      "Are usage costs included?",
      "No. Model, messaging, voice, CRM, helpdesk, OCR, hosting, enrichment, and analytics costs are client-owned unless explicitly scoped.",
    ],
    [
      "Do you use Zapier, Make, or n8n?",
      "Not as the orchestration layer. Scale with Alap is Python-first and API-native. Third-party tools are connected as providers, not used as the system brain.",
    ],
    [
      "What does the monthly retainer cover?",
      "Monitoring, issue resolution, prompt and workflow tuning, light optimization, reporting cadence, and scoped system improvements.",
    ],
    [
      "What happens if we need more integrations?",
      "The signed Scope Lock Document defines the provider stack. Any provider outside that scope becomes a change order.",
    ],
  ];

  return (
    <div className="divide-y divide-[color:var(--border)] overflow-hidden rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)]">
      {faqs.map(([question, answer]) => (
        <details key={question} className="group p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-semibold text-white">
            {question}
            <span className="text-[color:var(--primary)] transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-[color:var(--muted)]">
            {answer}
          </p>
        </details>
      ))}
    </div>
  );
}

export function ServiceGrid({ tier }: { tier?: ServiceTier }) {
  const list = tier ? servicesByTier(tier) : services;

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {list.map((service, index) => (
        <Reveal key={service.slug} delay={index * 0.035}>
          <ServiceCard service={service} />
        </Reveal>
      ))}
    </div>
  );
}
