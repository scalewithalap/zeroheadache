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
    <header className="sticky top-0 z-[90] bg-transparent px-4 py-4">
      <div className="mx-auto grid h-14 w-full max-w-[calc(100vw-2rem)] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-full border border-white/80 bg-white/86 px-4 shadow-[0_16px_50px_rgba(52,47,103,.12)] backdrop-blur-2xl lg:max-w-7xl lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="interactive-lift flex min-w-0 items-center gap-2"
          aria-label="Scale with Alap home"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-black text-white shado-glow-primary">
            S
          </span>
          <span className="font-heading text-sm font-semibold tracking-tight text-foreground">
            Scale with Alap
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full text-md font-medium text--muted lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-pill rounded-full px-3 py-2 hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <div className="group relative">
            <button
              className="nav-pill cursor-pointer flex items-center gap-1 rounded-full px-3 py-2 hover:bg-secondary hover:text-foreground focus-visible:bg-secondary focus-visible:text-foreground"
              aria-haspopup="true"
            >
              Systems
              <ChevronDown className="size-3.5 transition-transform duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-1/2 top-full z-50 w-[720px] -translate-x-1/2 pt-4 opacity-0 transition-all duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] translate-y-2 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="rounded-[1.7rem] border border-border bg-white p-3 shadow-[0_24px_70px_rgba(52,47,103,.18)]">
                <div className="mb-2 flex items-center justify-between rounded-2xl bg-[color:var(--surface-muted)] px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      Productized AI systems
                    </div>
                    <div className="mt-0.5 text-xs text--muted">
                      Fixed setup, monthly optimization, clear time to value.
                    </div>
                  </div>
                  <Sparkles className="size-4 text-primary" />
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {services.slice(0, 8).map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="interactive-lift rounded-2xl border border-transparent p-3 hover:border-border hover:bg-[color:var(--surface-muted)] focus-visible:border-border focus-visible:bg-[color:var(--surface-muted)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-sm font-semibold text-foreground">
                          {service.shortName}
                        </div>
                        <div className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-primary">
                          {service.tier}
                        </div>
                      </div>
                      <div className="mt-1 text-xs text--muted">
                        {service.setup} setup / {service.timeToValue}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center justify-end gap-2">
          <div className="hidden sm:block">
            <Button size="sm" className="bg-[#070720]" asChild>
              <Link href="https://cal.com/scalewithalap/discovery">
                Book call <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
          <details className="group fixed right-8 top-6 z-[70] shrink-0 lg:hidden">
            <summary
              className="interactive-lift flex size-9 cursor-pointer list-none items-center justify-center rounded-full bg-[#070720] text-white [&::-webkit-details-marker]:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-4" />
            </summary>
            <div className="animate-menu-panel absolute right-0 top-12 max-h-[calc(100dvh-6rem)] w-[min(88vw,390px)] overflow-y-auto rounded-[1.6rem] border border-border bg-white p-3 shadow-[0_24px_70px_rgba(52,47,103,.18)]">
              <div className="rounded-2xl bg-[color:var(--surface-muted)] p-4">
                <div className="font-heading text-lg font-semibold text-foreground">
                  Scale with Alap
                </div>
                <p className="mt-2 text-sm leading-6 text--muted">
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
                    className="nav-pill rounded-2xl px-4 py-3 text-sm font-medium text--muted hover:bg-[color:var(--surface-muted)] hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button className="mt-3 w-full bg-[#070720]" asChild>
                <Link href="https://cal.com/scalewithalap/discovery">
                  Book a strategy call <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
