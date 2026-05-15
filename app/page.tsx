import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  DatabaseZap,
  Gauge,
  Headphones,
  LineChart,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import {
  AutomationHealthChart,
  BusinessLiftPanel,
  HeroSignalChart,
  MonthlyLiftChart,
} from "@/components/marketing/performance-charts";
import { Reveal } from "@/components/marketing/reveal";
import { WorkTabs } from "@/components/marketing/work-tabs";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { services, tiers } from "@/lib/scale-data";

const logos = ["hubspot", "stripe", "shopify", "intercom", "notion", "zendesk"];

const heroOperatorImage =
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1100&q=84";

const systemWorkspaceImage =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=84";

const ctaOperatorImage =
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=84";

const serviceDetails: Record<string, string> = {
  "speed-to-lead-system":
    "Connects forms, inboxes, calendars, CRM ownership, and first-touch SMS/email so high-intent prospects get routed before buying intent cools.",
  "database-reactivation-engine":
    "Segments dormant contacts, writes context-aware outreach, classifies replies, and moves interested buyers back into a clean pipeline motion.",
  "follow-up-nurture-sequences":
    "Builds the missing middle between first interest and sales readiness with behavior-aware touchpoints, opt-outs, and CRM stage movement.",
  "global-support-ai-desk":
    "Deflects repetitive tickets with approved knowledge, multilingual responses, escalation rules, and reporting your human support team can trust.",
  "ai-front-desk-booking-agent":
    "Answers calls, qualifies intent, handles common questions, books appointments, and logs structured summaries when the front desk is busy.",
  "document-processing-automation":
    "Turns one repeat document flow into structured data with extraction, validation, exceptions, audit trails, and output into the system of record.",
};

const serviceIcons = [
  Gauge,
  DatabaseZap,
  MessageCircle,
  Headphones,
  PhoneCall,
  Workflow,
];

const values = [
  [
    "01",
    "Commercial clarity",
    "Every build is tied to response time, recovered revenue, retained accounts, or hours removed.",
  ],
  [
    "02",
    "Scope discipline",
    "Fixed boundaries protect quality and stop AI work from becoming vague platform theatre.",
  ],
  [
    "03",
    "API-native craft",
    "Python-first systems with real integrations, logs, retries, handoff notes, and operational controls.",
  ],
  [
    "04",
    "Measured launch",
    "Each engagement ships with QA, reporting baselines, and a monthly optimization path.",
  ],
];

function SectionTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-sm leading-6 text--muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function LandingPage() {
  const featuredServices = services.slice(0, 6);

  return (
    <main className="overflow-hidden text-foreground">
      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto text-center">
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-4 py-2 text-xs font-semibold text-primary shadow-sm">
              <Sparkles className="size-4" />
              Premium AI implementation systems
            </div>
            <h1 className="mx-auto text-balance font-heading text-[2.9rem] font-semibold leading-[0.95] tracking-[-0.045em] text-[#070720] text-4xl md:text-6xl lg:text-8xl">
              Grow your business with AI systems that sell, support, and scale.
            </h1>
            <p className="mx-auto mt-6 text-balance text-base leading-7 text--muted max-w-7xl sm:text-lg">
              Scale with Alap installs fixed-scope, API-native automation for
              revenue capture, support, operations, outbound, and retention.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <MagneticButton>
                <Button
                  size="lg"
                  className="group relative overflow-hidden bg-[#070720] transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-black/10 active:scale-95"
                  asChild
                >
                  <Link href="https://cal.com/scalewithalap/discovery">
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                    <span className="relative flex items-center">
                      Book a strategy call{" "}
                      <ArrowRight className="ml-2 size-4" />
                    </span>
                  </Link>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button
                  size="lg"
                  variant="outline"
                  className="group relative overflow-hidden border-border bg-white text-foreground transition-all duration-300 hover:scale-105 hover:bg-[color:var(--surface-muted)] hover:shadow-xl hover:shadow-black/5 active:scale-95"
                  asChild
                >
                  <Link href="/recommendation">
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-black/[0.03] to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                    <span className="relative">Get Recommendation</span>
                  </Link>
                </Button>
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="relative mx-auto mt-12 w-full max-w-[calc(100vw-2rem)] rounded-[2.5rem] lg:max-w-7xl"
          >
            <div className="grid min-h-[430px] min-w-0 gap-4 overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/72 p-4 shadow-[0_28px_90px_rgba(52,47,103,.16)] backdrop-blur-xl md:grid-cols-[1fr_1.15fr_.72fr]">
              <div className="relative min-w-0 overflow-hidden rounded-[1.8rem] bg-white p-5 shadow-sm sm:flex sm:flex-col sm:justify-between">
                <div className="pointer-events-none absolute -right-14 top-24 size-32 rounded-full border border-dashed border-primary/28" />
                <div>
                  <div className="text-xs font-semibold text--muted">
                    Most expensive leak
                  </div>
                  <h2 className="mt-3 max-w-[12rem] font-heading text-2xl font-semibold tracking-[-0.04em]">
                    Leads, calls, tickets, and CRM value left idle.
                  </h2>
                </div>
                <div className="relative mt-8">
                  <div className="rounded-2xl bg-[color:var(--surface-muted)] p-3">
                    <div className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text--muted">
                      Leak route
                      <LineChart className="size-3.5 text-primary" />
                    </div>
                    {["New lead", "No owner", "No follow-up"].map((item) => (
                      <div
                        key={item}
                        className="mb-2 flex items-center justify-between rounded-full bg-white px-3 py-2 text-xs font-semibold last:mb-0"
                      >
                        {item}
                        <span className="size-2 rounded-full bg-primary" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex -space-x-2">
                    {["A", "S", "R", "K"].map((name) => (
                      <span
                        key={name}
                        className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-secondary text-xs font-bold text-primary"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative min-h-[330px] min-w-0 overflow-hidden rounded-[1.8rem] bg-gradient-to-br from-[#9177ff] via-[#c57cff] to-[#f2d9ff] sm:min-h-[420px]">
                <Image
                  src={heroOperatorImage}
                  alt="Consulting team reviewing an AI implementation workflow"
                  fill
                  priority
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="pointer-events-none object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070720]/28 via-transparent to-white/8" />
                <div className="absolute left-5 top-5 rounded-2xl bg-white/88 px-4 py-3 shadow-[0_16px_40px_rgba(52,47,103,.14)]">
                  <div className="text-xs font-semibold text--muted">
                    Response velocity
                  </div>
                  <div className="mt-1 font-heading text-2xl font-semibold">
                    60 sec
                  </div>
                </div>
                <div className="absolute bottom-5 right-4 w-[min(13rem,calc(100%-2rem))] rounded-2xl bg-white/92 p-4 shadow-[0_16px_40px_rgba(52,47,103,.14)] sm:right-5 sm:w-52">
                  <div className="mb-3 flex items-center justify-between text-xs font-semibold text--muted">
                    Pipeline signal{" "}
                    <LineChart className="size-4 text-primary" />
                  </div>
                  <HeroSignalChart />
                </div>
              </div>

              <div className="grid min-w-0 gap-4">
                <div className="overflow-hidden rounded-[1.8rem] bg-[#fff47d] p-5">
                  <div className="text-xs font-semibold text-[#5b5700]">
                    Protected upside
                  </div>
                  <div className="mt-4 font-heading text-4xl font-semibold tracking-[-0.05em]">
                    12K+
                  </div>
                  <p className="mt-3 text-sm leading-5 text-[#615b05]">
                    contacts, tickets, calls, or workflows brought back into
                    motion.
                  </p>
                </div>
                <div className="overflow-hidden rounded-[1.8rem] bg-[#070720] p-5 text-white">
                  <div className="text-xs font-semibold text-white/58">
                    System stack
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-2 text-xs">
                    {["CRM", "Voice", "Support", "Ops"].map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white/10 px-3 py-2 text-center"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mx-auto mt-12 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-5 opacity-60">
            {logos.map((logo) => (
              <Image
                key={logo}
                src={`/logos/${logo}.svg`}
                alt={`${logo} logo`}
                width={92}
                height={28}
                className="h-6 w-auto grayscale"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Data-driven implementation
            </div>
            <h2 className="max-w-xl font-heading text-4xl font-semibold tracking-[-0.045em] text-[#070720] sm:text-5xl">
              We blend operational clarity and AI-native engineering to create
              measurable results.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text--muted">
              No vague consulting decks. No generic chatbot layer. Each system
              starts from a business bottleneck, then ships with integrations,
              QA, reporting, and monthly tuning.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm font-medium">
              {[
                "Scope locked",
                "API-native",
                "Python-first",
                "Measured launch",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white px-4 py-2 shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative min-h-[380px] rounded-[2rem] bg-[#c8c2ff] p-4 shadow-[0_26px_80px_rgba(52,47,103,.14)]">
              <div className="grid h-full min-h-[350px] gap-4 rounded-[1.5rem] bg-white p-5 sm:grid-cols-[1fr_.9fr]">
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                      <Bot className="size-6" />
                    </div>
                    <h3 className="mt-6 font-heading text-3xl font-semibold tracking-[-0.04em]">
                      System recommendation mapped to your bottleneck.
                    </h3>
                  </div>
                  <div className="grid gap-3 text-sm">
                    {[
                      "Revenue leak identified",
                      "Provider stack mapped",
                      "First system selected",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-full bg-[color:var(--surface-muted)] px-4 py-3"
                      >
                        <Check className="size-4 text-primary" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-[#f7f3ff] to-[#eef6f6] p-4">
                  <Image
                    src={systemWorkspaceImage}
                    alt="Team using dashboards to monitor operating performance"
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="pointer-events-none object-cover opacity-20"
                  />
                  <div className="relative rounded-2xl bg-white/92 p-4 shadow-sm backdrop-blur-md">
                    <div className="mb-3 flex items-center justify-between text-sm font-semibold">
                      Monthly impact{" "}
                      <BarChart3 className="size-4 text-primary" />
                    </div>
                    <MonthlyLiftChart />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#070720] p-4 text-white">
                    <div className="text-xs text-white/56">
                      Projected first KPI
                    </div>
                    <div className="mt-2 font-heading text-2xl font-semibold">
                      30-40% lift
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
          {[
            ["39,000+", "contacts, calls, and tickets that can be routed"],
            ["180M+", "potential ARR and pipeline surfaces protected"],
            ["5.00", "critical workflows mapped before code starts"],
          ].map(([value, label], index) => (
            <Reveal key={value} delay={index * 0.04}>
              <div className="interactive-lift rounded-[1.4rem] border border-border bg-white p-5 shadow-sm">
                <div className="font-heading text-3xl font-semibold tracking-[-0.05em]">
                  {value}
                </div>
                <p className="mt-3 text-sm text--muted">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle
          title="We deliver powerful systems, tailored for excellence every time."
          description="Start with the bottleneck your buyer can understand in one meeting. Expand only after the first system is live, stable, and measured."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) => {
            const Icon = serviceIcons[index] ?? Sparkles;

            return (
              <Reveal key={service.slug} delay={index * 0.035}>
                <Link
                  href={`/services/${service.slug}`}
                  className="interactive-lift group block h-full rounded-[1.45rem] border border-border bg-white p-5 shadow-sm hover:border-primary/40"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span className="rounded-full bg-[color:var(--surface-muted)] px-3 py-1 text-xs font-semibold text--muted">
                      {service.tier}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold tracking-[-0.035em]">
                    {service.shortName}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-6 text--muted">
                    {service.promise}
                  </p>
                  <p className="mt-3 min-h-[96px] text-sm leading-6 text--muted">
                    {serviceDetails[service.slug] ?? service.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.kpis.slice(0, 2).map((kpi) => (
                      <span
                        key={kpi}
                        className="rounded-full bg-[color:var(--surface-muted)] px-3 py-1 text-[11px] font-semibold text--muted"
                      >
                        {kpi}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm font-semibold text-primary">
                    Learn more{" "}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle
          title="Choose the right plan for your business"
          description="Transparent enough to buy. Scoped enough to protect delivery quality."
        />
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 lg:grid-cols-3">
          {tiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 0.05}>
              <div
                className={
                  index === 1
                    ? "interactive-lift conversion-zone h-full rounded-[1.6rem] p-6 text-white"
                    : "interactive-lift h-full rounded-[1.6rem] border border-border bg-white p-6 shadow-sm"
                }
              >
                <div className={index === 1 ? "text-white/72" : "text--muted"}>
                  {tier.name}
                </div>
                <h3 className="mt-3 font-heading text-3xl font-semibold tracking-[-0.045em]">
                  {tier.range}
                </h3>
                <p
                  className={
                    index === 1
                      ? "mt-4 text-sm leading-6 text-white/76"
                      : "mt-4 text-sm leading-6 text--muted"
                  }
                >
                  {tier.description}
                </p>
                <Button
                  className={
                    index === 1
                      ? "mt-6 w-full bg-white text-primary hover:bg-white"
                      : "mt-6 w-full bg-primary"
                  }
                  asChild
                >
                  <Link href="/recommendation">Start here</Link>
                </Button>
                <div className="mt-6 grid gap-3 text-sm">
                  {[
                    "Fixed setup",
                    tier.time,
                    "Monthly optimization",
                    "Launch QA",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Check className="size-4" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title="The work we do and the people we help." />
          <WorkTabs />
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-white via-[#f4f0ff] to-[#dfe9ff] p-6 shadow-[0_22px_70px_rgba(52,47,103,.12)] lg:grid-cols-[.78fr_1.22fr] lg:p-10">
          <div className="flex flex-col justify-between rounded-[1.5rem] bg-white/66 p-6">
            <div>
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Operating cockpit
              </div>
              <h2 className="font-heading text-4xl font-semibold tracking-[-0.045em]">
                Manage and grow your business with one implemented system at a
                time.
              </h2>
              <p className="mt-5 text-base leading-7 text--muted">
                Every implementation ships with a baseline, live health checks,
                and the KPI movement needed for monthly tuning decisions.
              </p>
            </div>
            <div className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
              {[
                "CRM + inbox routing",
                "Support deflection",
                "Call booking",
                "Workflow automation",
                "Revenue recovery",
                "Retention signals",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check className="size-4 text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-[.78fr_1fr]">
            <AutomationHealthChart />
            <BusinessLiftPanel />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <SectionTitle title="Our core values" />
        <div className="mx-auto mt-10 grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-4">
          {values.map(([number, title, description]) => (
            <div
              key={title}
              className="interactive-lift rounded-[1.4rem] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between text-xs font-semibold text--muted">
                {number}
                <ShieldCheck className="size-4 text-primary" />
              </div>
              <h3 className="mt-8 font-heading text-lg font-semibold">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text--muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="conversion-zone mx-auto grid max-w-7xl rounded-[2rem] p-8 text-white lg:grid-cols-[1fr_.82fr] lg:p-12">
          <div className="relative z-10 flex flex-col justify-center">
            <h2 className="max-w-lg font-heading text-4xl font-semibold leading-[0.96] tracking-[-0.05em] sm:text-5xl">
              Ready to run your business better with us?
            </h2>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MagneticButton>
                <Button
                  className="group relative overflow-hidden bg-white text-primary transition-all duration-300 hover:scale-105 hover:bg-white active:scale-95"
                  asChild
                >
                  <Link href="https://cal.com/scalewithalap/discovery">
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-primary/10 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                    <span className="relative flex items-center">
                      Book a call <ArrowRight className="ml-2 size-4" />
                    </span>
                  </Link>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button
                  variant="outline"
                  className="group relative overflow-hidden border-white/35 bg-white/10 text-white transition-all duration-300 hover:scale-105 hover:bg-white/15 active:scale-95"
                  asChild
                >
                  <Link href="/recommendation">
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                    <span className="relative">Get Recommendation</span>
                  </Link>
                </Button>
              </MagneticButton>
            </div>
          </div>
          <div className="relative -mb-16 hidden min-h-[360px] overflow-hidden rounded-t-[7rem] lg:block">
            <Image
              src={ctaOperatorImage}
              alt="Executive team planning an AI implementation rollout"
              fill
              sizes="34vw"
              className="pointer-events-none object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070720]/20 to-transparent" />
          </div>
        </div>
      </section>
    </main>
  );
}
