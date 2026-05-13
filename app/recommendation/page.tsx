import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  CtaBand,
  DecisionGuide,
  PricingMatrix,
  SectionHeading,
} from "@/components/marketing/marketing-blocks";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "System Recommendation | Scale with Alap",
  description:
    "Find the best-fit Scale with Alap AI automation system based on your current bottleneck.",
};

export default function RecommendationPage() {
  return (
    <main>
      <section className="border-b border-[color:var(--border)]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <div className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
              System recommendation
            </div>
            <h1 className="font-heading text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Find the fixed-scope AI system that fits your bottleneck.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
              This page is designed as the conversion flow behind “See Which
              Automation Fits.” The interactive build should capture the same
              fields as the lead form and route the buyer to one recommended
              first offer.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <SectionHeading
            label="Quick routing"
            title="Choose the statement closest to your current revenue or operations leak."
            description="In a later interactive version, this should become a short quiz with service interest, company type, volume, current systems, and urgency fields."
          />
          <DecisionGuide />
        </div>
      </section>

      <section className="border-y border-[color:var(--border)] bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            label="Lead form strategy"
            title="Ask only what is needed to qualify the first call."
            align="center"
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <div className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
              <h2 className="font-heading text-xl font-semibold text-white">Short form fields</h2>
              <ul className="mt-5 grid gap-3 text-sm text-[color:var(--muted)] sm:grid-cols-2">
                {[
                  "Name",
                  "Work email",
                  "Company",
                  "Role",
                  "Company type",
                  "Service interest",
                  "Monthly lead/ticket/document volume",
                  "Current systems/tools",
                  "Urgency level",
                  "Bottleneck description",
                ].map((field) => (
                  <li key={field} className="rounded-md border border-white/10 bg-black/20 px-3 py-2">
                    {field}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
              <h2 className="font-heading text-xl font-semibold text-white">Recommended output</h2>
              <div className="mt-5 space-y-4 text-sm leading-6 text-[color:var(--muted)]">
                <p>
                  Return one primary system, one backup option, expected time to
                  value, setup and retainer, and the case-study proof angle that
                  matches the buyer's industry.
                </p>
                <p>
                  The post-submit CTA should be “Book a Strategy Call” with the
                  recommended service prefilled in the inquiry context.
                </p>
              </div>
              <Button className="mt-6" asChild>
                <Link href="https://cal.com/scalewithalap/discovery">
                  Book a strategy call <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          label="All options"
          title="Compare the systems before the call."
          align="center"
        />
        <div className="mt-12">
          <PricingMatrix />
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
