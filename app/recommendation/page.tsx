import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Gauge,
  GitBranch,
  Sparkles,
} from "lucide-react";
import {
  CtaBand,
  DecisionGuide,
  PricingMatrix,
  SectionHeading,
} from "@/components/marketing/marketing-blocks";
import { Button } from "@/components/ui/button";
import { pageImages } from "@/lib/page-visuals";

export const metadata = {
  title: "System Recommendation | Scale with Alap",
  description:
    "Find the best-fit Scale with Alap AI automation system based on your current bottleneck.",
};

const routingSignals = [
  ["Volume", "Monthly leads, tickets, documents, calls, or accounts at risk"],
  ["Leak", "Where time, revenue, response speed, or handoff quality breaks"],
  ["Stack", "CRM, helpdesk, calendar, voice, inbox, billing, or internal tools"],
  ["Urgency", "How quickly the first installed system needs to prove movement"],
];

const formFields = [
  "Name",
  "Work email",
  "Company",
  "Role",
  "Company type",
  "Service interest",
  "Monthly volume",
  "Current tools",
  "Urgency",
  "Bottleneck",
];

export default function RecommendationPage() {
  return (
    <main>
      <section className="relative overflow-hidden px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2.2rem] border border-border bg-white/[0.82] p-4 shadow-[var(--shadow-elevated)] backdrop-blur-xl lg:grid-cols-[0.92fr_1.08fr] lg:p-6">
          <div className="flex min-h-[620px] flex-col justify-between rounded-[1.7rem] bg-[#070720] p-7 text-white sm:p-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                <GitBranch className="size-4 text-primary" />
                Recommendation flow
              </div>
              <h1 className="mt-8 max-w-2xl font-heading text-5xl font-semibold tracking-tight sm:text-6xl">
                Find the first system your business should install.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">
                Use the recommendation page as a high-intent diagnostic, not a
                generic inquiry form. It should translate the buyer's leak into
                one clear system, one backup option, and the first commercial
                proof point for the call.
              </p>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {routingSignals.map(([title, detail], index) => (
                <div
                  key={title}
                  className="rounded-[1.2rem] border border-white/10 bg-white/[0.06] p-4"
                >
                  <div className="font-mono text-xs text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h2 className="mt-5 font-heading text-xl font-semibold">
                    {title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-white/58">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[1.7rem] bg-[linear-gradient(135deg,#f5f1ff_0%,#eef6f6_46%,#ffffff_100%)] p-5 lg:p-7">
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative grid h-full gap-5 lg:grid-rows-[auto_1fr_auto]">
              <div className="grid gap-4 sm:grid-cols-[1fr_.78fr]">
                <div className="overflow-hidden rounded-[1.35rem] bg-white shadow-sm">
                  <div className="relative h-48">
                    <Image
                      src={pageImages.recommendation}
                      alt="Team reviewing a system recommendation workflow"
                      fill
                      priority
                      sizes="(min-width: 1024px) 35vw, 100vw"
                      className="pointer-events-none object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text--muted">
                      Current bottleneck
                    </div>
                    <p className="mt-3 font-heading text-2xl font-semibold leading-tight">
                      Leads, calls, tickets, and CRM value left idle.
                    </p>
                  </div>
                </div>
                <div className="rounded-[1.35rem] bg-[color:var(--accent-gold)] p-5">
                  <Gauge className="size-5 text-[#070720]" />
                  <div className="mt-8 font-heading text-5xl font-semibold tracking-[-0.06em]">
                    12K+
                  </div>
                  <p className="mt-3 text-sm font-medium leading-6 text-[#3b3310]">
                    contacts, calls, tickets, and workflows ready for a tighter
                    operating layer.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 lg:grid-cols-[.86fr_1.14fr]">
                <div className="rounded-[1.35rem] bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold text--muted">
                      Intake quality
                    </div>
                    <ClipboardList className="size-5 text-primary" />
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {formFields.map((field) => (
                      <span
                        key={field}
                        className="rounded-full bg-[color:var(--surface-muted)] px-3 py-2 text-xs font-semibold text-foreground"
                      >
                        {field}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[1.35rem] bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <Sparkles className="size-4" />
                    Recommended output
                  </div>
                  <div className="mt-5 space-y-4">
                    {[
                      "One primary system with setup, retainer, and expected time to value.",
                      "One backup option if the buyer's real bottleneck is adjacent.",
                      "One case-study proof angle matched to their industry.",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex gap-3 rounded-2xl bg-[color:var(--surface-muted)] p-3 text-sm leading-6 text--muted"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[1.35rem] bg-[#070720] p-5 text-white">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white/54">
                      Next action
                    </div>
                    <div className="mt-1 font-heading text-2xl font-semibold">
                      Route the buyer to a strategy call with context.
                    </div>
                  </div>
                  <Button size="lg" asChild>
                    <Link href="https://cal.com/scalewithalap/discovery">
                      Book call <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              label="Quick routing"
              title="Choose the sentence that sounds most expensive right now."
              description="The buyer should feel like the page understands the cost of the leak before it asks for a call."
            />
          </div>
          <DecisionGuide />
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-border bg-white p-5 shadow-sm lg:p-8">
          <SectionHeading
            label="All options"
            title="Compare the systems before the call."
            description="The recommendation experience should narrow the list, but serious buyers still need a visible commercial boundary."
            align="center"
          />
          <div className="mt-10">
            <PricingMatrix />
          </div>
        </div>
      </section>

      <CtaBand
        title="Turn the form into a recommendation engine."
        description="The right conversion path should make a qualified buyer feel diagnosed before the first call starts."
      />
    </main>
  );
}
