import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/landing/animations";

export const HowItWorks = () => (
  <section className="py-24 bg-[#0a0a0a] border-y border-[#1a1a1a]">
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="max-w-6xl mx-auto text-center mb-16 lg:mb-24">
        <FadeIn>
          <Badge variant="neon" className="mb-6">
            FROM PAYMENT TO PRODUCTION IN DAYS
          </Badge>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            No gatekeepers. No sales theater. <br className="hidden md:block" />
            <span className="text-[#ccff00]">Here's the exact playbook.</span>
          </h2>
        </FadeIn>
      </div>

      <div className="mx-auto relative">
        {/* Connecting Line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#ccff00]/0 via-[#ccff00]/20 to-[#ccff00]/0 -translate-x-1/2" />

        <div className="space-y-12">
          {[
            {
              step: "01",
              title: "Choose your system. Pay upfront.",
              desc: 'Select the service that matches your biggest cost leak. Complete payment and fill a 5-minute brief. No sales call. No pitch deck. No "let\'s align stakeholders." You pay, we start.',
            },
            {
              step: "02",
              title: "We audit your stack in 48 hours.",
              desc: "Within 48 hours, we review your brief and run a focused architecture session — mapping your tools, workflows, edge cases, and success criteria before writing a single line of code.",
            },
            {
              step: "03",
              title: "Built, tested, and live in your environment.",
              desc: "The system is engineered, integrated into your existing stack, stress-tested against real production data, and deployed. You're only consulted when a decision needs your domain expertise.",
            },
            {
              step: "04",
              title: "Full ownership. Zero dependency.",
              desc: "You receive the live system, complete documentation, video walkthrough, and 30 days of direct async support. No lock-in. No recurring dependency. The code, the infrastructure, the IP — it's all yours.",
            },
          ].map((item, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div
                className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="flex-1 w-full">
                  <Card className="bg-[#050505] border-[#1a1a1a] relative overflow-hidden group">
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
