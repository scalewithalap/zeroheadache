import * as React from "react";
import { Wrench, Mail } from "lucide-react";
import { SpotlightCard } from "@/components/landing/animations";
import { Button } from "@/components/ui/button";

export function Maintenance() {
  return (
    <div className="fixed inset-0 z-[9999] flex h-screen w-screen flex-col items-center justify-center bg-[#050505] text-foreground overflow-hidden">
      {/* Background radial gradient for premium feel */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <div className="h-[800px] w-[800px] rounded-full bg-primary/20 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-lg px-6">
        <SpotlightCard className="p-10 text-center shadow-2xl">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#1a1a1a] border border-[#2a2a2a] shadow-inner">
            <Wrench className="h-10 w-10 text-primary animate-pulse" />
          </div>

          <h1 className="mb-4 font-heading text-4xl font-bold tracking-tight text-white">
            System Upgrade
          </h1>
          <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
            We are currently optimizing our website to deliver even faster, more
            reliable performance. We'll be back online shortly.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="gap-2" asChild>
              <a href="mailto:hi@scalewithalap.com">
                <Mail className="h-4 w-4" />
                Contact Support
              </a>
            </Button>
          </div>
        </SpotlightCard>

        <div className="mt-12 text-center text-sm text-muted-foreground opacity-60">
          <p>
            &copy; {new Date().getFullYear()} Scale with Alap. All rights
            reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
