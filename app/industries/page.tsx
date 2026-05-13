import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import {
  CaseStudyCard,
  CtaBand,
  ProofGrid,
  SectionHeading,
} from "@/components/marketing/marketing-blocks";
import { Button } from "@/components/ui/button";
import { caseStudies, industries, services } from "@/lib/scale-data";

export const metadata = {
  title: "Industries | Scale with Alap",
  description:
    "Industry-specific AI automation use cases, matched case studies, suggested services, and decision-maker messaging.",
};

export default function IndustriesPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <div className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
              Industries
            </div>
            <h1 className="font-heading text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              AI systems mapped to the bottlenecks your industry already feels.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
              Each industry page angle should lead with the operational pain the
              buyer recognizes: slow intake, missed calls, dormant databases,
              repetitive tickets, document drag, manual outbound, delivery
              overhead, or late churn detection.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="https://cal.com/scalewithalap/discovery">
                  Map my bottleneck <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/solutions">Compare systems</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          label="Industry routing"
          title="Use the buyer's context before the service pitch."
          description="The right page should feel like Scale with Alap understands the workflow economics of the industry, then recommends the system with the shortest path to measurable value."
          align="center"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry) => (
            <div key={industry.slug} className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[color:var(--primary)]/10 text-[color:var(--primary)]">
                  <Users className="h-5 w-5" />
                </span>
                <h2 className="font-heading text-xl font-semibold text-white">{industry.name}</h2>
              </div>
              <p className="text-sm leading-6 text-[color:var(--muted)]">{industry.pain}</p>
              <div className="mt-5 rounded-md bg-black/20 p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">
                  Decision makers
                </div>
                <p className="mt-2 text-sm text-white">{industry.decisionMakers}</p>
              </div>
              <div className="mt-5">
                <div className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">
                  Suggested systems
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {industry.recommendedServices.map((name) => {
                    const service = services.find((entry) => entry.name === name);
                    return service ? (
                      <Link
                        key={name}
                        href={`/services/${service.slug}`}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[color:var(--primary)] transition hover:border-[color:var(--primary)]/40"
                      >
                        {service.shortName}
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
              <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-6 text-[color:var(--muted)]">
                {industry.proof}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            label="Matched case studies"
            title="Proof assets should match the prospect's industry and stage."
            description="Use the relevant case-study angle in outreach, service pages, proposals, and discovery call preparation."
            align="center"
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {caseStudies.slice(0, 4).map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          label="Proof library"
          title="Every core service has two industry proof angles."
          align="center"
        />
        <div className="mt-12">
          <ProofGrid slugs={caseStudies.map((study) => study.slug).slice(4, 10)} />
        </div>
      </section>

      <CtaBand
        title="Use the proof that matches your buyer."
        description="The fastest path to trust is an industry-specific bottleneck, a clear installed system, and a measurable commercial impact story."
      />
    </main>
  );
}
