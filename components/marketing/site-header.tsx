import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/scale-data";

const navItems = [
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Services", href: "/solutions#service-matrix" },
  { label: "About", href: "/about" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080909]/82 backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--primary)]/40 to-transparent" />
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          aria-label="Scale with Alap home"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[color:var(--primary)]/35 bg-[color:var(--primary)] text-sm font-black text-black shadow-[0_0_28px_rgba(215,255,69,.20)]">
            S
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-base font-semibold tracking-tight text-white">
              Scale with Alap
            </span>
            <span className="hidden text-[11px] uppercase tracking-[0.18em] text-[color:var(--muted)] sm:block">
              AI implementation systems
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.055] p-1 text-sm font-medium text-[color:var(--muted)] shadow-[0_18px_60px_rgba(0,0,0,.30)] backdrop-blur-xl lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2.5 transition hover:bg-white/[0.08] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <div className="group relative">
            <button className="flex items-center gap-1 rounded-full px-4 py-2.5 transition hover:bg-white/[0.08] hover:text-white">
              All systems
              <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-1/2 top-12 w-[720px] -translate-x-1/2 rounded-2xl border border-white/[0.12] bg-[#0e1012]/95 p-3 opacity-0 shadow-2xl shadow-black/50 backdrop-blur-xl transition-all duration-200 group-hover:visible group-hover:translate-y-1 group-hover:opacity-100">
              <div className="mb-2 flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 py-3">
                <div>
                  <div className="text-sm font-semibold text-white">
                    Productized AI systems
                  </div>
                  <div className="mt-0.5 text-xs text-[color:var(--muted)]">
                    Fixed setup, monthly optimization, clear time to value.
                  </div>
                </div>
                <Sparkles className="h-4 w-4 text-[color:var(--primary)]" />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="rounded-xl border border-transparent p-3 transition hover:border-white/10 hover:bg-white/[0.055]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-sm font-semibold text-white">
                        {service.name}
                      </div>
                      <div className="shrink-0 rounded-full bg-[color:var(--primary)]/10 px-2 py-0.5 text-[10px] font-semibold text-[color:var(--primary)]">
                        {service.tier}
                      </div>
                    </div>
                    <div className="mt-1 text-xs text-[color:var(--muted)]">
                      {service.setup} setup / {service.timeToValue}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center justify-end gap-3">
          <Button
            variant="outline"
            size="sm"
            className="hidden border-white/[0.12] bg-white/[0.04] xl:inline-flex"
            asChild
          >
            <Link href="/recommendation">Get recommendation</Link>
          </Button>
          <Button size="sm" className="hidden sm:inline-flex" asChild>
            <Link href="https://cal.com/scalewithalap/discovery">
              Book call <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <details className="group relative lg:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.055] text-[color:var(--muted)] transition hover:text-white [&::-webkit-details-marker]:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </summary>
            <div className="absolute right-0 top-12 w-[min(88vw,390px)] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0e1012]/98 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl">
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-4">
                <div className="font-heading text-lg font-semibold text-white">
                  Scale with Alap
                </div>
                <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
                  Fixed-scope AI implementation systems for revenue, support,
                  operations, outbound, and retention.
                </p>
              </div>
              <div className="mt-3 grid gap-1">
                {[
                  ...navItems,
                  { label: "System recommendation", href: "/recommendation" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-[color:var(--muted)] transition hover:bg-white/[0.055] hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="mt-3 grid gap-2 border-t border-white/[0.08] pt-3">
                {services.slice(0, 5).map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="rounded-xl px-4 py-2.5 text-sm text-[color:var(--muted)] transition hover:bg-white/[0.055] hover:text-white"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
              <Button className="mt-3 w-full" asChild>
                <Link href="https://cal.com/scalewithalap/discovery">
                  Book a strategy call <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
