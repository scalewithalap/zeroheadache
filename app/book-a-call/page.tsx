import React from "react";
import { Check, Info, ArrowRight, Star } from "lucide-react";
import CalEmbed from "@/components/shared/cal-com";
import Image from "next/image";

export const metadata = {
  title: "Book a Strategy Call — Zero Headache",
  description:
    "Schedule your 30-minute missed-lead analysis. See your math, map leaks, and get a custom plan.",
};

export default function BookCallPage() {
  return (
    <main className="flex-1 flex flex-col w-full relative bg-bg overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-bg">
        {/* Background Gradients & Grid */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-40%] left-[-20%] w-[80%] h-[80%] rounded-full bg-accent-3/40 filter blur-[150px] animate-glow-1" />
          <div className="absolute top-[20%] right-[-30%] w-[85%] h-[85%] rounded-full bg-accent-2/30 filter blur-[150px] animate-glow-2" />
          <div className="absolute bottom-[-20%] left-[0%] w-[60%] h-[60%] rounded-full bg-accent-3/20 filter blur-[150px] animate-glow-3" />
        </div>

        <div className="mx-auto px-2 w-full z-10 flex flex-col items-center justify-center gap-16 py-12">
          <div className="w-full flex flex-col items-center text-center max-w-6xl">
            <div className="text-muted flex items-center animate-fade-in-up mb-14 max-w-fit mx-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 23 37"
                className="-mr-2 size-10 stroke-1 md:-mr-3 md:size-13"
              >
                <path
                  fill="#B6B7BA"
                  d="M17.047 36.286c4.22 1.634 5.936.086 5.936-.891-1.495-.126-5.067-.331-5.936.891M11.69 34.95a5.485 5.485 0 0 0 7.083-.497c-1.44-.4-5.372-.874-7.083.497m7.139-3.176c-.16 2.033 1.922 3.176 4.17 3.341-.41-2.045-2.509-2.958-4.17-3.341M14.798 29.9c-.238.869.089 3.228 3.323 4.164-.139-1.593-.986-3.667-3.323-4.164m-6.413 2.365a5.005 5.005 0 0 0 6.385.571c-1.296-.668-4.408-1.57-6.385-.571m3.417-4.706c-.443.856-.537 3.295 2.326 4.763.166-1.57-.465-4.255-2.326-4.763m-7.083.948a4.4 4.4 0 0 0 2.657 2.217 4.24 4.24 0 0 0 3.39-.44c-1.805-1.697-4.685-2.348-6.047-1.777m4.28-4.547c-1.284 2.24.073 4.798 1.485 5.849.628-2.082.052-4.351-1.484-5.849zm-6.662-.097c-.155 3.479 3.478 3.29 5.184 3.313-.537-.731-3.522-3.381-5.184-3.313m4.48-3.25c-.675.743-1.688 3.599.555 5.929.703-1.685.857-4.272-.555-5.929M.433 19.071c-.116 2.81 2.249 4.232 4.53 4.21-.686-1.354-2.52-3.964-4.53-4.21m4.785-1.936c-1.512.89-1.34 3.764-.448 5.26 1.002-1.393 1.75-3.124.448-5.26M.333 14.502c-.748 2.559 1.45 4.29 2.769 4.438-.338-1.222-.781-3.387-2.77-4.438zm4.607-.851c-1.667.835-2.457 2.832-1.833 4.632 1.163-.937 2.564-2.919 1.833-4.632M.255 10.555c-1.03 3.113 1.335 4.13 2.215 4.38-.105-1.324-.947-3.963-2.215-4.38m4.619-.817c-.676.195-2.603 1.777-2.254 4.61 1.268-.714 2.808-2.074 2.254-4.61m-3.921-3.9c-1.152 3.826.77 5.397 1.401 5.71-.1-1.21-.222-4.037-1.401-5.71m4.264.096c-1.207.337-2.73 2.553-2.658 4.684 1.196-.548 2.985-2.827 2.658-4.684M4.857 0C2.055 2.896 1.662 5.18 2.481 7.996 3.75 6.854 4.763 3.427 4.857 0"
                />
              </svg>
              <h3 className="text-sm leading-tight font-semibold md:text-3xl font-serif">
                <span className="text-main">1-on-1 Strategy Session</span>
              </h3>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 23 37"
                className="-ml-2 size-10 stroke-1 md:-mr-3 md:size-13"
              >
                <path
                  fill="#B6B7BA"
                  d="M5.953 36.286c-4.22 1.634-5.936.086-5.936-.891 1.495-.126 5.067-.331 5.936.891m5.356-1.336a5.485 5.485 0 0 1-7.083-.497c1.44-.4 5.372-.874 7.083.497M4.17 31.774c.16 2.033-1.922 3.176-4.17 3.341.41-2.045 2.509-2.958 4.17-3.341M8.202 29.9c.238.869-.089 3.228-3.323 4.164.139-1.593.986-3.667 3.323-4.164m6.413 2.365a5.005 5.005 0 0 1-6.385.571c1.296-.668 4.408-1.57 6.385-.571m-3.417-4.706c.443.856.537 3.295-2.326 4.763-.166-1.57.465-4.255 2.326-4.763m7.083.948a4.39 4.39 0 0 1-2.657 2.217 4.24 4.24 0 0 1-3.39-.44c1.805-1.697 4.685-2.348 6.047-1.777m-4.28-4.547c1.284 2.24-.073 4.798-1.485 5.849-.628-2.082-.051-4.351 1.485-5.849m6.662-.097c.155 3.479-3.478 3.29-5.184 3.313.537-.731 3.522-3.381 5.184-3.313m-4.48-3.25c.675.743 1.688 3.599-.555 5.929-.703-1.685-.857-4.272.555-5.929m6.385-1.542c.116 2.81-2.249 4.232-4.53 4.21.686-1.354 2.52-3.964 4.53-4.21m-4.785-1.936c1.512.89 1.34 3.764.448 5.26-1.002-1.393-1.75-3.124-.448-5.26m4.884-2.633c.748 2.559-1.45 4.29-2.769 4.438.338-1.222.78-3.387 2.769-4.438m-4.607-.851c1.667.835 2.457 2.832 1.833 4.632-1.163-.937-2.564-2.919-1.833-4.632m4.685-3.096c1.03 3.113-1.335 4.13-2.215 4.38.105-1.324.947-3.963 2.215-4.38m-4.619-.817c.676.195 2.603 1.777 2.254 4.61-1.268-.714-2.808-2.074-2.254-4.61m3.921-3.9c1.152 3.826-.77 5.397-1.401 5.71-.1-1.21-.222-4.037 1.401-5.71m-4.264.096c1.207.337 2.73 2.553 2.658 4.684-1.196-.548-2.985-2.827-2.658-4.684M18.143 0c2.802 2.896 3.195 5.18 2.376 7.996C19.25 6.854 18.237 3.427 18.143 0"
                />
              </svg>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-main leading-[1.08] tracking-tight mb-6">
              Book your 30-minute <br />
              <span className="italic text-gradient">strategy call.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted leading-relaxed mb-6 font-medium mx-auto">
              We'll map where your leads are leaking and show you exactly what
              we'd capture — no pressure, no fluff.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mb-6 mx-auto">
              <a
                href="#calendar-section"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
              >
                Select a Date & Time
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Overlapping Avatars and Trust Text */}
            <div className="w-full border-t border-border pt-8 mt-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
                {/* Avatar Stack */}
                <div className="flex -space-x-3 overflow-hidden">
                  <Image
                    src="https://i.pravatar.cc/100?img=33"
                    alt="Client Avatar 1"
                    width={32}
                    height={32}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-bg object-cover"
                  />
                  <Image
                    src="https://i.pravatar.cc/100?img=12"
                    alt="Client Avatar 2"
                    width={32}
                    height={32}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-bg object-cover"
                  />
                  <Image
                    src="https://i.pravatar.cc/100?img=47"
                    alt="Client Avatar 3"
                    width={32}
                    height={32}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-bg object-cover"
                  />
                  <Image
                    src="https://i.pravatar.cc/100?img=60"
                    alt="Client Avatar 4"
                    width={32}
                    height={32}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-bg object-cover"
                  />
                  <Image
                    src="https://i.pravatar.cc/100?img=65"
                    alt="Client Avatar 5"
                    width={32}
                    height={32}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-bg object-cover"
                  />
                </div>
                {/* Trust Text & Stars */}
                <div className="flex flex-col items-center sm:items-start gap-1">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-amber-500 text-amber-500"
                      />
                    ))}
                    <span className="text-xs font-sans font-bold text-main ml-1.5">
                      5.0 Rating
                    </span>
                  </div>
                  <p className="text-sm font-sans font-semibold text-muted leading-tight">
                    Trusted by <span className="text-brand font-bold">50+</span>{" "}
                    home service businesses across the US & Canada
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid & Calendar Section */}
      <section
        id="calendar-section"
        className="relative z-10 py-9 md:py-18 border-t border-border/50 max-w-7xl mx-auto px-4 w-full space-y-16"
      >
        {/* Bullets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-surface/50 backdrop-blur-md border border-border/80 p-6 rounded-2xl flex flex-col justify-between shadow-xs hover:border-brand/35 hover:shadow-md transition-all duration-300">
            <div>
              <div className="bg-brand/10 p-2 rounded-xl w-fit mb-3 text-brand">
                <Check className="w-5 h-5 text-brand" strokeWidth={3.5} />
              </div>
              <h4 className="text-base font-sans font-bold text-main">
                See your missed-lead math
              </h4>
              <p className="text-xs text-muted font-medium mt-1 leading-normal">
                Calculate the true revenue value of calls hitting your
                voicemail.
              </p>
            </div>
          </div>

          <div className="bg-surface/50 backdrop-blur-md border border-border/80 p-6 rounded-2xl flex flex-col justify-between shadow-xs hover:border-brand/35 hover:shadow-md transition-all duration-300">
            <div>
              <div className="bg-brand/10 p-2 rounded-xl w-fit mb-3 text-brand">
                <Check className="w-5 h-5 text-brand" strokeWidth={3.5} />
              </div>
              <h4 className="text-base font-sans font-bold text-main">
                Get a custom plan & pricing
              </h4>
              <p className="text-xs text-muted font-medium mt-1 leading-normal">
                Custom layout of the channels, scripts, and CRM syncs you need.
              </p>
            </div>
          </div>

          <div className="bg-surface/50 backdrop-blur-md border border-border/80 p-6 rounded-2xl flex flex-col justify-between shadow-xs hover:border-brand/35 hover:shadow-md transition-all duration-300">
            <div>
              <div className="bg-brand/10 p-2 rounded-xl w-fit mb-3 text-brand">
                <Check className="w-5 h-5 text-brand" strokeWidth={3.5} />
              </div>
              <h4 className="text-base font-sans font-bold text-main">
                Walk away with value either way
              </h4>
              <p className="text-xs text-muted font-medium mt-1 leading-normal">
                Actionable advice on your intake funnel, whether you hire us or
                not.
              </p>
            </div>
          </div>
        </div>

        {/* Full-width Calendar Container */}
        <div className="bg-surface/60 backdrop-blur-md border border-border/85 rounded-3xl overflow-hidden shadow-lg h-[700px] w-full relative p-4">
          <CalEmbed />
        </div>

        {/* Fallback Email Notice */}
        <div className="p-4 bg-surface/50 backdrop-blur-md border border-border/80 rounded-2xl flex items-center justify-center gap-3 text-xs text-muted max-w-md mx-auto shadow-xs">
          <Info className="w-4 h-4 text-brand shrink-0 animate-pulse" />
          <span>
            Prefer email instead? Reach us directly at{" "}
            <a
              href="mailto:contact@zeroheadache.co"
              className="font-bold underline hover:text-brand transition-colors"
            >
              contact@zeroheadache.co
            </a>
            .
          </span>
        </div>
      </section>
    </main>
  );
}
