import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  BadgeDollarSign,
  Headphones,
  Scale,
  ShieldCheck,
  Target,
} from "lucide-react";
import { FadeIn, AnimatedCounter } from "@/components/landing/animations";

const proofModels = [
  {
    title: "Legal Speed to Lead",
    metric: "22-28%",
    body: "Response time reduced from 7-24 hours to under 60 seconds; projected 22-28% more retained cases from the same ad spend.",
    icon: Scale,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    title: "Dental Reactivation",
    metric: "$50.8K",
    body: "100 reactivated patients can represent roughly $50,800 in recovered revenue from a $4,500 setup.",
    icon: BadgeDollarSign,
    color: "text-[#ccff00]",
    bg: "bg-[#ccff00]/10",
  },
  {
    title: "Support AI Desk",
    metric: "60-75%",
    body: "60-75% repeat-ticket deflection target for high-volume support teams.",
    icon: Headphones,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Signal-Based SDR",
    metric: "6-12%",
    body: "6-12% positive reply benchmark versus 1-2% generic cold outbound.",
    icon: Target,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    title: "Revenue Retention OS",
    metric: "$180K",
    body: "SaaS model shows $180K ARR protected annually at $6M ARR and 10% gross churn.",
    icon: ShieldCheck,
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
];

export const Proof = () => (
  <section
    id="proof"
    className="py-24 bg-[#0a0a0a] border-y border-[#1a1a1a]"
  >
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="max-w-6xl mx-auto text-center mb-16 lg:mb-24">
        <FadeIn>
          <Badge variant="neon" className="mb-6">
            ROI MODELS FROM THE OFFER LIBRARY
          </Badge>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            The business case is built before{" "}
            <span className="text-[#ccff00]">the system ships.</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 mx-auto font-normal leading-relaxed max-w-5xl">
            These models come from the Scale with Alap service library and
            case-study bank. They are used to set targets, not to make
            unsupported guarantees.
          </p>
        </FadeIn>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5 mb-16">
        {proofModels.map((model, idx) => {
          const Icon = model.icon;

          return (
            <FadeIn key={model.title} delay={idx * 0.08}>
              <Card className="h-full bg-[#050505] border-[#1a1a1a] rounded-xl overflow-hidden">
                <CardHeader>
                  <div
                    className={`w-12 h-12 rounded-lg ${model.bg} flex items-center justify-center mb-4`}
                  >
                    <Icon className={`w-6 h-6 ${model.color}`} />
                  </div>
                  <CardTitle className="text-lg font-heading text-white leading-tight">
                    {model.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className={`font-heading font-bold text-3xl mb-4 ${model.color}`}
                  >
                    {model.metric}
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {model.body}
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn delay={0.4}>
        <div className="max-w-4xl mx-auto border-t border-[#1a1a1a] pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-white mb-1">
                <AnimatedCounter value={10} />
              </div>
              <div className="text-xs text-zinc-500 font-heading">
                Productized Systems
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-1">
                <AnimatedCounter value={3500} prefix="$" />
              </div>
              <div className="text-xs text-zinc-500">Lowest Setup</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-1">
                <AnimatedCounter value={2500} prefix="$" />
                <span className="text-sm text-zinc-500">/mo</span>
              </div>
              <div className="text-xs text-zinc-500">Highest Retainer</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-1">
                <AnimatedCounter value={3} suffix=" days" />
              </div>
              <div className="text-xs text-zinc-500">Fastest TTV</div>
            </div>
          </div>

          <div className="flex justify-center mt-10">
            <Button variant="outline" className="border-[#2a2a2a]" asChild>
              <Link href="#services">
                Compare the Systems <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
);
