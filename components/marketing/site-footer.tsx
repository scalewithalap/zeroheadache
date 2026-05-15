import Link from "next/link";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/scale-data";

const frontDoor = services
  .filter((service) => service.tier === "Tier 1")
  .slice(0, 4);
const growth = services
  .filter((service) => service.tier === "Tier 2")
  .slice(0, 3);
const enterprise = services.filter((service) => service.tier === "Tier 3");

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="nav-pill inline-flex text-sm leading-6 text-white/58 hover:text-white"
    >
      {children}
    </Link>
  );
}

function ServiceLinks({
  title,
  list,
}: {
  title: string;
  list: typeof services;
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
        {title}
      </h3>
      <ul className="mt-5 flex flex-col gap-3">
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
    <footer className="bg-[#05031b] px-4 pb-10 pt-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link
              href="/"
              className="interactive-lift inline-flex items-center gap-3"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-primary text-sm font-black text-white shado-glow-primary">
                S
              </span>
              <span>
                <span className="block font-heading text-2xl font-semibold tracking-[-0.04em]">
                  Scale with Alap
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-white/48">
                  Premium AI-native implementation
                </span>
              </span>
            </Link>

            <p className="mt-7 max-w-md text-sm leading-7 text-white/58">
              Fixed-scope AI systems for revenue capture, support automation,
              operations, outbound, and retention. Python-first. API-native.
              Commercially accountable.
            </p>

            <div className="mt-7 flex flex-col gap-3 text-sm text-white/58">
              <Link
                href="mailto:alap@scalewithalap.com"
                className="nav-pill inline-flex items-center gap-2 hover:text-white"
              >
                <Mail className="size-4 text-[color:var(--accent)]" />
                alap@scalewithalap.com
              </Link>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4 text-[color:var(--accent)]" />
                Not a dev shop. Not a chatbot vendor.
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                className="bg-white text-[#05031b] hover:bg-white"
                asChild
              >
                <Link href="https://cal.com/scalewithalap/discovery">
                  Book call <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="border-white/15 bg-white/5 text-white hover:bg-white/10"
                asChild
              >
                <Link href="/recommendation">Get recommendation</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Pages
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                <li>
                  <FooterLink href="/solutions">Solutions</FooterLink>
                </li>
                <li>
                  <FooterLink href="/industries">Industries</FooterLink>
                </li>
                <li>
                  <FooterLink href="/recommendation">Recommendation</FooterLink>
                </li>
                <li>
                  <FooterLink href="/about">About</FooterLink>
                </li>
              </ul>
            </div>
            <ServiceLinks title="Front door" list={frontDoor} />
            <ServiceLinks title="Growth" list={growth} />
            <ServiceLinks title="Enterprise" list={enterprise} />
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-white/10 pt-8 text-xs text-white/42 sm:grid-cols-[1fr_auto] sm:items-center">
          <p>
            Copyright {new Date().getFullYear()} Scale with Alap. All rights
            reserved.
          </p>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <span>Scope locked</span>
            <span>Measured launches</span>
            <span>Monthly optimization</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
