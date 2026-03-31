import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Rocket, Mail, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/landing/animations";

export const CTA = () => (
  <section id="contact" className="py-24 relative overflow-hidden bg-[#ccff00]">
    {/* Background Pattern */}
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
        <Card className="bg-[#050505] border-none shadow-2xl overflow-hidden rounded-3xl">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <FadeIn>
                <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
                  <Rocket className="w-15 h-15 mb-2 text-[#ccff00]" />
                  Let's build your{" "}
                  <span className="text-[#ccff00]">AI Infra.</span>
                </h2>
                <p className="text-lg text-zinc-400 mb-8">
                  Stop theoretical discussions. Start shipping production
                  systems that drop costs and open new revenue channels.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-zinc-300">
                    <CheckCircleIcon className="w-5 h-5 text-[#ccff00]" />
                    <span className="font-heading">Fixed upfront pricing. No surprises.</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-300">
                    <CheckCircleIcon className="w-5 h-5 text-[#ccff00]" />
                    <span className="font-heading">Live in your stack within days.</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-300">
                    <CheckCircleIcon className="w-5 h-5 text-[#ccff00]" />
                    <span className="font-heading">Full IP and source code ownership.</span>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="bg-[#111] p-8 md:p-12 lg:p-16 flex flex-col justify-center border-l border-[#222]">
              <FadeIn delay={0.2}>
                <div className="space-y-6">
                  <Button
                    size="lg"
                    className="w-full bg-[#ccff00] text-black hover:bg-[#b3e600] font-bold text-lg h-14"
                    asChild
                  >
                    <Link href="mailto:alap@scalewithalap.com">
                      <Mail className="w-5 h-5 mr-2" /> Email Alap Directly
                    </Link>
                  </Button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-[#333]"></div>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-[#111] px-2 text-zinc-500 font-heading font-semibold tracking-wider">
                        Or book a technical session
                      </span>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-[#333] hover:bg-[#222] text-white font-semibold text-lg h-14"
                    asChild
                  >
                    <Link href="https://cal.com/scalewithalap/discovery">
                      Schedule 30-Min Architecture Call{" "}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>

                  <p className="text-center text-xs text-zinc-500 mt-4 leading-relaxed font-heading">
                    This is a technical discussion. You will speak with
                    engineering leadership, not a sales rep.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </section>
);

const CheckCircleIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
      clipRule="evenodd"
    />
  </svg>
);
