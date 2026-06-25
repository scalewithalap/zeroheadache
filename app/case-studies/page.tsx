import React from "react";
import { CircleDollarSign, Clock, Calendar, CheckCircle } from "lucide-react";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";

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
      vertical: "HVAC & Plumbing",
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
    <>
      <Navbar />

      <main className="flex-1 flex flex-col w-full relative pt-28">
        <div className="absolute inset-0 z-0 pointer-events-none bg-grid-pattern opacity-[0.2]" />

        <section className="relative z-10 py-16 md:py-24 max-w-5xl mx-auto px-4 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 bg-brand/5 px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-widest text-brand border border-brand/10">
              Verified Case Studies
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-main mt-4 leading-tight">
              Real businesses. <br />
              <span className="italic text-brand font-semibold">
                Real booked revenue.
              </span>
            </h1>
            <p className="text-lg text-muted mt-3 font-medium">
              See how we capture, qualify, and book leads that used to slip
              away.
            </p>
          </div>

          <div className="space-y-16">
            {caseStudies.map((study, i) => (
              <div
                key={i}
                className="bg-surface border border-border rounded-4xl p-8 md:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left"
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
                      <p className="text-base text-muted font-medium mt-1">
                        {study.leak}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-brand font-bold font-sans">
                        What We Configured:
                      </h4>
                      <p className="text-base text-muted font-medium mt-1">
                        {study.action}
                      </p>
                    </div>
                  </div>

                  {/* Blockquote */}
                  <blockquote className="border-l-4 border-brand pl-4 py-1 italic text-muted text-md font-serif leading-relaxed">
                    &quot;{study.quote}&quot;
                    <span className="block text-xs font-sans font-bold text-main uppercase tracking-wider not-italic mt-2">
                      — {study.author}
                    </span>
                  </blockquote>
                </div>

                {/* Metrics Highlights Card */}
                <div className="lg:col-span-5 bg-surface-2/40 border border-border p-6 rounded-3xl space-y-6 w-full">
                  <span className="text-xs uppercase tracking-widest text-muted font-bold font-sans block">
                    Metrics ({study.results.duration})
                  </span>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white border border-border p-4 rounded-2xl">
                      <Calendar className="w-5 h-5 text-brand mb-1" />
                      <span className="block text-xl font-serif font-bold text-main">
                        {study.results.appointments}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-muted">
                        Appointments
                      </span>
                    </div>

                    <div className="bg-white border border-border p-4 rounded-2xl">
                      <Clock className="w-5 h-5 text-brand mb-1" />
                      <span className="block text-xl font-serif font-bold text-main">
                        {study.results.responseTime}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-muted">
                        Response
                      </span>
                    </div>

                    <div className="bg-white border border-border p-4 rounded-2xl">
                      <CheckCircle className="w-5 h-5 text-brand mb-1" />
                      <span className="block text-xl font-serif font-bold text-main">
                        {study.results.answerRate}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-muted">
                        Answer SLA
                      </span>
                    </div>

                    <div className="bg-white border border-brand p-4 rounded-2xl">
                      <CircleDollarSign className="w-5 h-5 text-accent mb-1" />
                      <span className="block text-xl font-serif font-bold text-accent">
                        {study.results.recoveredRevenue}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-muted">
                        Recovered
                      </span>
                    </div>
                  </div>
                  <div className="text-[11px] font-sans font-semibold text-muted text-center leading-relaxed">
                    *Revenue estimates calculated using the client's average job
                    ticket price multiplied by completed bookings.
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-base text-muted font-semibold">
              Want these same results for your business?
            </p>
            <a
              href="/book-a-call"
              className="inline-flex items-center gap-2 bg-brand text-white font-semibold text-sm px-8 py-4 rounded-full mt-4 hover:bg-brand/90 transition-all duration-200 cursor-pointer shadow-sm"
            >
              Book your leak analysis call
              <Clock className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
