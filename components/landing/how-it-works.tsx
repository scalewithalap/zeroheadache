import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/landing/animations";

export const HowItWorks = () => (
  <section className="py-24 bg-[#0a0a0a] border-y border-[#1a1a1a]">
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="max-w-6xl mx-auto text-center mb-16 lg:mb-24">
        <FadeIn>
          <Badge variant="neon" className="mb-6">
            DELIVERY PROCESS
          </Badge>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            How every <span className="text-[#ccff00]">engagement works.</span>
          </h2>
          <p className="text-xl text-zinc-300 leading-relaxed mx-auto max-w-4xl">
            No ambiguous consulting loop. The problem, scope, exclusions,
            timeline, investment, and first KPI are defined before delivery
            starts.
          </p>
        </FadeIn>
      </div>

      <div className="mx-auto relative">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#ccff00]/0 via-[#ccff00]/20 to-[#ccff00]/0 -translate-x-1/2" />

        <div className="space-y-12">
          {[
            {
              step: "01",
              title: "Discovery call",
              desc: "We identify the revenue leak, fit the right system, and disqualify cleanly if the problem is not specific enough.",
            },
            {
              step: "02",
              title: "Written proposal within 48 hours",
              desc: "Scope, deliverables, exclusions, timeline, price, usage costs, and KPIs are locked in writing.",
            },
            {
              step: "03",
              title: "Kickoff after deposit",
              desc: "Access, field maps, provider stack, success criteria, and scope lock are confirmed before implementation starts.",
            },
            {
              step: "04",
              title: "Build, QA, and go-live",
              desc: "The system is tested with real data, failure paths, handoff docs, and baseline reporting.",
            },
            {
              step: "05",
              title: "Optional retainer",
              desc: "Monitoring, tuning, issue resolution, prompt/workflow updates, and monthly KPI review.",
            },
          ].map((item, idx) => (
            <FadeIn key={item.step} delay={idx * 0.1}>
              <div
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1 w-full">
                  <Card className="bg-[#050505] border-[#1a1a1a] relative overflow-hidden group rounded-xl">
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#1a1a1a] group-hover:bg-[#ccff00] transition-colors" />
                    <CardContent className="p-8">
                      <div className="text-5xl font-bold text-[#1a1a1a] mb-4 font-heading">
                        {item.step}
                      </div>
                      <h3 className="font-heading text-xl font-bold text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-zinc-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </CardContent>
                  </Card>
                </div>
                <div className="hidden md:flex w-12 h-12 rounded-full bg-[#0a0a0a] border border-[#ccff00]/30 items-center justify-center z-10 text-[#ccff00] font-bold font-heading shadow-[0_0_15px_rgba(204,255,0,0.2)]">
                  {idx + 1}
                </div>
                <div className="flex-1 hidden md:block" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  </section>
);
