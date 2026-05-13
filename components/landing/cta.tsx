import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Rocket, CalendarDays, ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/landing/animations";

export const CTA = () => (
  <section id="contact" className="py-24 relative overflow-hidden bg-[#ccff00]">
    <div className="absolute inset-0 opacity-10">
      <div
        className="h-full w-full"
        style={{
          backgroundImage:
            "linear-gradient(#000 1.5px, transparent 1.5px), linear-gradient(90deg, #000 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>

    <div className="container mx-auto px-4 relative z-10 max-w-7xl">
      <div className="mx-auto">
        <Card className="bg-[#050505] border-none shadow-2xl overflow-hidden rounded-xl">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <FadeIn>
                <Rocket className="w-14 h-14 mb-4 text-[#ccff00]" />
                <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
                  Know the bottleneck?{" "}
                  <span className="text-[#ccff00]">Let's scope the system.</span>
                </h2>
                <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                  Bring the workflow, revenue leak, or customer lifecycle
                  problem. You will leave with the right offer, the likely price
                  range, the timeline, and the first KPI we would measure.
                </p>

                <div className="space-y-4 mb-8">
                  {[
                    "Fixed scope, deliverables, exclusions, and timeline.",
                    "Setup fee and optional retainer range made clear upfront.",
                    "A direct fit check with Alap before any proposal is sent.",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-zinc-300">
                      <CheckCircle2 className="w-5 h-5 text-[#ccff00] shrink-0" />
                      <span className="font-heading">{item}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            <div className="bg-[#111] p-8 md:p-12 lg:p-16 flex flex-col justify-center border-l border-[#222]">
              <FadeIn delay={0.2}>
                <div className="space-y-6">
                  <Button
                    size="lg"
                    className="w-full bg-[#ccff00] text-black hover:bg-[#b3e600] font-bold text-base md:text-lg h-auto min-h-14 px-5 py-4 whitespace-normal"
                    asChild
                  >
                    <Link href="https://cal.com/scalewithalap/discovery">
                      <CalendarDays className="w-5 h-5 mr-2 shrink-0" /> Book a
                      30-Minute Discovery Call
                    </Link>
                  </Button>

                  <p className="text-center text-sm text-zinc-400 leading-relaxed">
                    You speak with Alap directly. If the problem does not map to
                    a fixed-scope system, you will be told that before a
                    proposal is sent.
                  </p>

                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-[#333] hover:bg-[#222] text-white font-semibold text-base h-auto min-h-12 px-5 py-3 whitespace-normal"
                    asChild
                  >
                    <Link href="#services">
                      Review the Service Stack{" "}
                      <ArrowRight className="w-5 h-5 ml-2 shrink-0" />
                    </Link>
                  </Button>
                </div>
              </FadeIn>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </section>
);
