"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { LineChart } from "lucide-react";
import { caseStudies } from "@/lib/scale-data";
import { cn } from "@/lib/utils";

const tabGroups = [
  {
    label: "Revenue",
    slugs: [
      "speed-to-lead-legal",
      "speed-to-lead-med-spas",
      "reactivation-dental",
    ],
  },
  {
    label: "Support",
    slugs: ["support-ecommerce", "support-saas", "front-desk-clinics"],
  },
  {
    label: "Operations",
    slugs: ["documents-accounting", "documents-property", "copilot-agencies"],
  },
  {
    label: "Outbound",
    slugs: ["sdr-recruiting", "sdr-saas", "reactivation-insurance"],
  },
  {
    label: "Retention",
    slugs: ["retention-saas", "retention-edtech", "nurture-coaching"],
  },
  {
    label: "Front desk",
    slugs: ["front-desk-clinics", "front-desk-hvac", "speed-to-lead-med-spas"],
  },
];

const industryImages: Record<string, string> = {
  "Legal Practices":
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=82",
  "Med Spas & Aesthetics":
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=82",
  "Dental Practices":
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=82",
  "Insurance Agencies":
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=82",
  "Real Estate Teams":
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=82",
  "Coaching & Consulting":
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=82",
  "E-Commerce":
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=82",
  "B2B SaaS":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=82",
  "Medical Clinics":
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=82",
  "HVAC & Home Services":
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=82",
  "Accounting Firms":
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=82",
  "Property Management":
    "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=82",
  "Recruiting Firms":
    "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=900&q=82",
  Agencies:
    "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=82",
  "Professional Services":
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=82",
  "Enterprise Agencies":
    "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=900&q=82",
  "Fintech Platforms":
    "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=900&q=82",
  "SaaS Series A+":
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=82",
  EdTech:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=82",
};

export function WorkTabs() {
  const [active, setActive] = useState(tabGroups[0].label);
  const activeGroup =
    tabGroups.find((group) => group.label === active) ?? tabGroups[0];
  const studies = useMemo(
    () =>
      activeGroup.slugs
        .map((slug) => caseStudies.find((study) => study.slug === slug))
        .filter((study): study is NonNullable<typeof study> => Boolean(study)),
    [activeGroup],
  );

  return (
    <>
      <div
        className="mt-8 flex flex-wrap justify-center gap-2"
        role="tablist"
        aria-label="Case study category"
      >
        {tabGroups.map((group) => (
          <button
            key={group.label}
            type="button"
            role="tab"
            aria-selected={active === group.label}
            onClick={() => setActive(group.label)}
            className={cn(
              "magnetic-cta rounded-full border px-4 py-2 text-sm font-semibold outline-none transition-[background-color,border-color,color,box-shadow]",
              active === group.label
                ? "border-primary bg-primary text-white shado-glow-primary"
                : "border-border bg-white text--muted hover:border-primary/40 hover:text-foreground",
            )}
          >
            {group.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {studies.map((study) => (
          <article
            key={study.slug}
            className="interactive-lift h-full rounded-[1.5rem] bg-white p-4 shadow-sm"
          >
            <div className="relative mb-5 flex h-52 items-center overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-[#ece8ff] via-white to-[#cfefff] p-4">
              <Image
                src={industryImages[study.industry] ?? industryImages.Agencies}
                alt={`${study.industry} work environment`}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="pointer-events-none object-cover opacity-72"
              />
              <div className="relative z-10 w-full rounded-2xl bg-white/88 p-4 shadow-sm backdrop-blur-md">
                <div className="flex items-center justify-between text-xs font-semibold text--muted">
                  {study.industry}
                  <LineChart className="size-4 text-primary" />
                </div>
                <div className="mt-6 font-heading text-3xl font-semibold tracking-[-0.05em] text-primary">
                  {study.metric}
                </div>
              </div>
            </div>
            <h3 className="font-heading text-xl font-semibold tracking-[-0.035em]">
              {study.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text--muted">{study.impact}</p>
          </article>
        ))}
      </div>
    </>
  );
}
