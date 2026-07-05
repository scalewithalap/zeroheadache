import React from "react";
import {
  CircleDollarSign,
  Clock,
  Calendar,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  PhoneCall,
  Activity,
} from "lucide-react";

export const metadata = {
  title: "Client Results & Case Studies — Scale with Alap",
  description:
    "Read case studies of real local service businesses recovering thousands in revenue using our AI booking agent.",
};

export default function ResultsPage() {
  const caseStudies = [
    {
      client: "Apex Roofing & Restoration",
      vertical: "Roofing Contractor",
      size: "12 Crew Members",
      leak: "Missing 20+ after-hours calls/week due to crew being on jobs or asleep.",
      action:
        "Connected Vapi inbound voice lines, Twilio SMS campaigns, and integrated with Jobber CRM.",
      results: {
        duration: "First 90 Days",
        appointments: "62 Booked",
        responseTime: "Under 15s avg.",
        answerRate: "99.4%",
        recoveredRevenue: "$31,000 est.",
      },
      quote:
        "Before Scale with Alap, we were burning marketing money on Google Ads only for calls to go to voicemail. Now every caller is instantly qualified and booked on the spot.",
      author: "John D., Owner",
    },
    {
      client: "Vanguard Home Services",
      vertical: "HVAC Services",
      size: "8 Dispatch Vehicles",
      leak: "High call volume in peak summer causing 15%+ dropped calls during dispatch bottlenecks.",
      action:
        "Connected live phone integration for concurrency, WhatsApp business chat flow, synced to Housecall Pro CRM.",
      results: {
        duration: "First 90 Days",
        appointments: "104 Booked",
        responseTime: "Instant",
        answerRate: "100% concurrent",
        recoveredRevenue: "$52,000 est.",
      },
      quote:
        "Our dispatchers were overwhelmed. Putting Scale with Alap on our lines was like having an infinite front-desk team that never sleeps and logs everything straight into Housecall.",
      author: "Sarah M., Operations Director",
    },
  ];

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
                <span className="text-main">Verified Case Studies</span>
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
              Real businesses. <br />
              <span className="italic text-gradient">Real booked revenue.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted leading-relaxed mb-6 font-medium mx-auto">
              See how we capture, qualify, and book leads that used to slip
              away, directly increasing top-line revenue.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mb-6 mx-auto">
              <a
                href="#results-section"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
              >
                See Client Results
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Trust Strip: 3-Column Stats Grid */}
            <div className="w-full border-t border-border pt-8 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start text-center">
                {/* Stat 1 */}
                <div className="flex flex-col items-center space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <div className="p-1 bg-brand/10 text-brand rounded-md">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-sans font-bold uppercase tracking-wider text-brand">
                      $4.2M+ Recovered
                    </span>
                  </div>
                  <p className="text-md text-muted font-medium max-w-xs">
                    In lost booked revenue captured for local service
                    businesses.
                  </p>
                </div>

                {/* Stat 2 */}
                <div className="flex flex-col items-center space-y-1.5 md:border-l border-border pt-6 md:pt-0 md:px-8">
                  <div className="flex items-center gap-1.5 justify-center">
                    <div className="p-1 bg-accent/10 text-accent rounded-md">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-sans font-bold uppercase tracking-wider text-accent">
                      15,000+ Calls
                    </span>
                  </div>
                  <p className="text-md text-muted font-medium max-w-xs">
                    Missed calls answered and qualified in under 15 seconds avg.
                  </p>
                </div>

                {/* Stat 3 */}
                <div className="flex flex-col items-center space-y-1.5 md:border-l border-border pt-6 md:pt-0 md:px-8">
                  <div className="flex items-center gap-1.5 justify-center">
                    <div className="p-1 bg-accent-2/10 text-accent-2 rounded-md">
                      <Activity className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-sans font-bold uppercase tracking-wider text-accent-2">
                      99.9% Uptime SLA
                    </span>
                  </div>
                  <p className="text-md text-muted font-medium max-w-xs">
                    Active 24/7/365 monitoring to ensure your lines are never
                    down.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies cards list */}
      <section
        id="results-section"
        className="relative z-10 py-9 md:py-18 border-t border-border/50 max-w-7xl mx-auto px-4 w-full"
      >
        {/* Case Studies cards list */}
        <div className="space-y-16">
          {caseStudies.map((study, i) => (
            <div
              key={i}
              className="bg-surface/50 backdrop-blur-md border border-border/80 rounded-4xl p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left hover:border-brand/35 hover:shadow-md transition-all duration-300"
            >
              {/* Info and narrative column */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-sans font-bold text-brand uppercase tracking-wider block mb-1">
                    {study.vertical} · {study.size}
                  </span>
                  <h3 className="text-3xl font-serif font-bold text-main">
                    {study.client}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-accent font-bold font-sans">
                      The Leak:
                    </h4>
                    <p className="text-base text-muted font-medium mt-1 leading-normal">
                      {study.leak}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-brand font-bold font-sans">
                      What We Configured:
                    </h4>
                    <p className="text-base text-muted font-medium mt-1 leading-normal">
                      {study.action}
                    </p>
                  </div>
                </div>

                {/* Blockquote - Key quote highlight styled as elegant layout */}
                <blockquote className="border-l-4 border-brand/50 pl-4 py-1.5 italic text-muted text-base font-serif leading-relaxed bg-brand/2 pr-4 rounded-r-xl">
                  &quot;{study.quote}&quot;
                  <span className="block text-xs font-sans font-bold text-main uppercase tracking-wider not-italic mt-3">
                    — {study.author}
                  </span>
                </blockquote>
              </div>

              {/* Metrics Highlights Card - styled as Glassmorphic card */}
              <div className="lg:col-span-5 bg-surface/40 backdrop-blur-md border border-border/70 p-6 rounded-3xl space-y-6 w-full hover:border-brand/35 transition-all duration-300">
                <span className="text-xs uppercase tracking-widest text-muted font-bold font-sans block">
                  Metrics ({study.results.duration})
                </span>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-surface border border-border/60 p-4 rounded-2xl hover:border-brand/30 hover:shadow-xs transition-all duration-200">
                    <Calendar className="w-5 h-5 text-brand mb-1" />
                    <span className="block text-xl font-serif font-bold text-main">
                      {study.results.appointments}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-muted">
                      Appointments
                    </span>
                  </div>

                  <div className="bg-surface border border-border/60 p-4 rounded-2xl hover:border-brand/30 hover:shadow-xs transition-all duration-200">
                    <Clock className="w-5 h-5 text-brand mb-1" />
                    <span className="block text-xl font-serif font-bold text-main">
                      {study.results.responseTime}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-muted">
                      Response
                    </span>
                  </div>

                  <div className="bg-surface border border-border/60 p-4 rounded-2xl hover:border-brand/30 hover:shadow-xs transition-all duration-200">
                    <CheckCircle className="w-5 h-5 text-brand mb-1" />
                    <span className="block text-xl font-serif font-bold text-main">
                      {study.results.answerRate}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-muted">
                      Answer SLA
                    </span>
                  </div>

                  <div className="bg-brand/5 border border-brand/20 p-4 rounded-2xl hover:border-brand/45 hover:shadow-xs transition-all duration-200">
                    <CircleDollarSign className="w-5 h-5 text-brand mb-1" />
                    <span className="block text-xl font-serif font-bold text-brand">
                      {study.results.recoveredRevenue}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-muted">
                      Recovered
                    </span>
                  </div>
                </div>
                <div className="text-[11px] font-sans font-semibold text-muted/80 text-center leading-relaxed">
                  *Revenue estimates calculated using the client's average job
                  ticket price multiplied by completed bookings.
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-base text-muted font-semibold">
            Want these same results for your business?
          </p>
          <a
            href="/book-a-call"
            className="inline-flex items-center gap-2 bg-brand text-white font-semibold text-sm px-8 py-4 rounded-full mt-4 hover:bg-brand/90 transition-all duration-200 cursor-pointer shadow-sm group"
          >
            Book your leak analysis call
            <Clock className="w-4 h-4 text-white shrink-0 group-hover:animate-spin" />
          </a>
        </div>
      </section>
    </main>
  );
}
