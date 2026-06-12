import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-[90] bg-[#05031b]/80 px-4 py-4 backdrop-blur-xl border-b border-white/10">
      <div className="mx-auto flex h-14 w-full items-center justify-between gap-3 lg:max-w-7xl">
        <Link
          href="/"
          className="interactive-lift flex min-w-0 items-center gap-2"
          aria-label="Scale with Alap home"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-black">
            S
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight text-white">
            Scale with Alap
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-white/70 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-4">
          <div className="hidden sm:flex items-center gap-4">
            <Link href="/contact" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
              Book a Call
            </Link>
            <Button size="sm" className="bg-white text-black hover:bg-neutral-200 rounded-full font-bold px-6" asChild>
              <Link href="/get-started">
                Get Started
              </Link>
            </Button>
          </div>
          <details className="group fixed right-6 top-6 z-[70] shrink-0 lg:hidden">
            <summary
              className="interactive-lift flex size-10 cursor-pointer list-none items-center justify-center rounded-full bg-white text-black [&::-webkit-details-marker]:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </summary>
            <div className="animate-menu-panel absolute right-0 top-14 w-[min(88vw,300px)] rounded-[1.6rem] border border-neutral-800 bg-neutral-900 p-3 shadow-2xl">
              <div className="mt-2 grid gap-1">
                {[
                  ...navItems,
                  { label: "Book a Call", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl px-4 py-3 text-sm font-medium text-white/70 hover:bg-neutral-800 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button className="mt-3 w-full bg-white text-black font-bold rounded-xl py-6" asChild>
                <Link href="/get-started">
                  Get Started <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
