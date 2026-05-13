import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Mail,
  Map,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/scale-data";

const frontDoor = services.filter((service) => service.tier === "Tier 1");
const growth = services.filter((service) => service.tier === "Tier 2");
const enterprise = services.filter((service) => service.tier === "Tier 3");

const footerMetrics: Array<{ icon: LucideIcon; value: string; label: string }> = [
  {
    icon: Clock,
    value: "3-5 days",
    label: "fastest front-door time to value",
  },
  {
    icon: ShieldCheck,
    value: "Fixed scope",
    label: "clear boundary before implementation",
  },
  {
    icon: Map,
    value: "10 systems",
    label: "revenue, support, ops, outbound, retention",
  },
];

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-sm leading-6 text-[color:var(--muted)] transition hover:text-white"
    >
      {children}
    </Link>
  );
}

function ServiceLinks({ title, list }: { title: string; list: typeof services }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {list.map((service) => (
          <li key={service.slug}>
            <FooterLink href={`/services/${service.slug}`}>
              {service.shortName}
            </FooterLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#070808]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(215,255,69,.12),transparent_28%),radial-gradient(circle_at_84%_28%,rgba(97,215,232,.10),transparent_24%)]" />
      <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:56px_56px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[color:var(--primary)]/20 bg-[linear-gradient(135deg,rgba(255,255,255,.07),rgba(255,255,255,.025))] p-6 shadow-2xl shadow-black/30 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.055] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
                <Sparkles className="h-4 w-4 text-[color:var(--primary)]" />
                Ready for implementation
              </div>
              <h2 className="max-w-3xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Install the AI system behind your highest-cost bottleneck.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[color:var(--muted)]">
                Bring the current tools, monthly volume, urgency, and revenue or
                operations leak. The first conversation should identify the
                best-fit system, scope boundary, proof angle, and next step.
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

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {footerMetrics.map(({ icon: Icon, value, label }) => (
              <div
                key={value}
                className="rounded-2xl border border-white/[0.08] bg-black/20 p-4"
              >
                <Icon className="h-5 w-5 text-[color:var(--primary)]" />
                <div className="mt-4 font-heading text-xl font-semibold text-white">
                  {value}
                </div>
                <div className="mt-1 text-sm text-[color:var(--muted)]">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--primary)] text-sm font-black text-black shadow-[0_0_28px_rgba(215,255,69,.20)]">
                S
              </span>
              <span>
                <span className="block font-heading text-xl font-semibold text-white">
                  Scale with Alap
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">
                  Premium AI-native agency
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-7 text-[color:var(--muted)]">
              Scale with Alap builds API-native AI automation systems that
              remove operational bottlenecks, recover revenue, accelerate
              response times, and create measurable business leverage.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm text-[color:var(--muted)]">
              <Link
                href="mailto:alap@scalewithalap.com"
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-[color:var(--primary)]" />
                alap@scalewithalap.com
              </Link>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[color:var(--primary)]" />
                Python-first. API-native. Fixed-scope.
              </span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
                Start here
              </h3>
              <ul className="mt-5 space-y-3">
                <li><FooterLink href="/solutions">Solutions</FooterLink></li>
                <li><FooterLink href="/industries">Industries</FooterLink></li>
                <li><FooterLink href="/recommendation">System recommendation</FooterLink></li>
                <li><FooterLink href="/about">About</FooterLink></li>
                <li><FooterLink href="https://cal.com/scalewithalap/discovery">Book strategy call</FooterLink></li>
              </ul>
            </div>
            <ServiceLinks title="Front door" list={frontDoor} />
            <ServiceLinks title="Growth systems" list={growth} />
            <ServiceLinks title="Enterprise logic" list={enterprise} />
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-white/[0.08] pt-8 text-xs text-[color:var(--muted)] sm:grid-cols-[1fr_auto] sm:items-center">
          <p>
            Copyright {new Date().getFullYear()} Scale with Alap. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <span>Not a dev shop.</span>
            <span>Not a chatbot vendor.</span>
            <span>Not a no-code automation agency.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
