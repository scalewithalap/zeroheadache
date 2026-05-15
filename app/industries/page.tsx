import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Crosshair, Users } from "lucide-react";
import {
  CaseStudyCard,
  CtaBand,
  ProofGrid,
  SectionHeading,
} from "@/components/marketing/marketing-blocks";
import { Button } from "@/components/ui/button";
import { caseStudies, industries, services } from "@/lib/scale-data";
import { industryImages, pageImages } from "@/lib/page-visuals";

export const metadata = {
  title: "Industries | Scale with Alap",
  description:
    "Industry-specific AI automation use cases, matched case studies, suggested services, and decision-maker messaging.",
};

export default function IndustriesPage() {
  return (
    <main>
      <section className="px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-[2.2rem] border border-border bg-white p-7 shadow-sm sm:p-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Building2 className="size-4" />
              Industry field guide
            </div>
            <h1 className="mt-7 max-w-4xl font-heading text-5xl font-semibold tracking-tight sm:text-6xl">
              AI systems mapped to the bottlenecks each market already feels.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text--muted">
              Each industry angle leads with the operational pain the buyer can
              recognize immediately: slow intake, missed calls, dormant
              databases, repeat tickets, document drag, manual outbound,
              delivery overhead, or churn signals that arrive too late.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="https://cal.com/scalewithalap/discovery">
                  Map my bottleneck <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/solutions">Compare systems</Link>
              </Button>
            </div>
          </div>

          <div className="relative min-h-[460px] overflow-hidden rounded-[2.2rem] border border-border shadow-[var(--shadow-elevated)]">
            <Image
              src={pageImages.industries}
              alt="Operators collaborating in a modern industry workspace"
              fill
              priority
              sizes="(min-width: 1024px) 36vw, 100vw"
              className="pointer-events-none object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070720]/75 via-[#070720]/[0.08] to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-[1.4rem] border border-white/10 bg-white/[0.12] p-5 text-white backdrop-blur-xl">
              <div className="text-sm font-semibold text-white/62">
                Routing rule
              </div>
              <p className="mt-2 font-heading text-2xl font-semibold leading-tight">
                Context first. Service pitch second. Proof matched to the
                buyer's operating reality.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[.68fr_1.32fr]">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              label="Industry routing"
              title="The buyer should see their workflow before they see a system."
              description="These panels vary the page rhythm with real images, market-specific proof, and suggested systems mapped to the buyer's context."
            />
          </div>

          <div className="grid gap-5">
            {industries.map((industry, index) => (
              <article
                key={industry.slug}
                className="interactive-lift grid overflow-hidden rounded-[1.8rem] border border-border bg-white shadow-sm md:grid-cols-[.9fr_1.1fr]"
              >
                <div
                  className={
                    index % 2 === 1
                      ? "relative min-h-[260px] md:order-2"
                      : "relative min-h-[260px]"
                  }
                >
                  <Image
                    src={industryImages[industry.slug]}
                    alt={`${industry.name} operating environment`}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="pointer-events-none object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070720]/62 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
                    {industry.name}
                  </div>
                </div>

                <div className="p-6 lg:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                        <Crosshair className="size-4" />
                        Market leak
                      </div>
                      <h2 className="mt-3 font-heading text-3xl font-semibold">
                        {industry.name}
                      </h2>
                    </div>
                    <Users className="size-5 shrink-0 text-primary" />
                  </div>

                  <p className="mt-5 text-base leading-7 text--muted">
                    {industry.pain}
                  </p>

                  <div className="mt-6 rounded-[1.25rem] bg-[color:var(--surface-muted)] p-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text--muted">
                      Decision makers
                    </div>
                    <p className="mt-2 text-sm font-medium text-foreground">
                      {industry.decisionMakers}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text--muted">
                      Suggested systems
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {industry.recommendedServices.map((name) => {
                        const service = services.find(
                          (entry) => entry.name === name,
                        );
                        return service ? (
                          <Link
                            key={name}
                            href={`/services/${service.slug}`}
                            className="rounded-full border border-border bg-white px-3 py-2 text-xs font-semibold text-primary shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40"
                          >
                            {service.shortName}
                          </Link>
                        ) : null;
                      })}
                    </div>
                  </div>

                  <p className="mt-6 border-t border-border pt-5 text-sm leading-6 text--muted">
                    {industry.proof}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#070720] p-6 text-white shadow-[var(--shadow-elevated)] lg:p-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Matched case studies
            </div>
            <h2 className="mt-5 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              Proof assets should match the prospect's market and stage.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/62">
              Use the relevant case-study angle in outreach, service pages,
              proposals, and discovery call preparation.
            </p>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {caseStudies.slice(0, 4).map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          label="Proof library"
          title="Every core service has two industry proof angles."
          align="center"
        />
        <div className="mt-12">
          <ProofGrid
            slugs={caseStudies.map((study) => study.slug).slice(4, 10)}
          />
        </div>
      </section>

      <CtaBand
        title="Use the proof that matches your buyer."
        description="The fastest path to trust is an industry-specific bottleneck, a clear installed system, and a measurable commercial impact story."
      />
    </main>
  );
}
