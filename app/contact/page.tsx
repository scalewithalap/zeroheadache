import React from "react";
import { Mail, Calendar, ArrowRight, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact Scale with Alap — Let's Book a Strategy Call",
  description:
    "Get in touch with Scale with Alap. Book a strategy session, email us, or find our client support desk.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 flex flex-col w-full relative pt-28">
        <div className="absolute inset-0 z-0 pointer-events-none bg-grid-pattern opacity-[0.2]" />

        <section className="relative z-10 py-16 md:py-24 max-w-4xl mx-auto px-4 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 bg-brand/5 px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-widest text-brand border border-brand/10">
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-main mt-4 leading-tight">
              Let's get your calendar full.
            </h1>
            <p className="text-lg text-muted mt-3 font-medium">
              Choose the fastest route to get started or reach our support team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-12 text-left">
            {/* Book a call card */}
            <div className="bg-surface border border-brand p-8 rounded-3xl shadow-sm flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-brand/5 group-hover:scale-110 transition-transform duration-300" />
              <div className="space-y-4 relative z-10">
                <div className="bg-brand/10 p-3.5 rounded-2xl w-fit">
                  <Calendar className="w-6 h-6 text-brand" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-main">
                  Book a 30-min Call
                </h3>
                <p className="text-sm text-muted leading-relaxed font-medium">
                  The fastest way to see if we are a fit. We'll map where your
                  leads are leaking and show you exactly what we'd capture — no
                  pressure, no fluff.
                </p>
                <ul className="text-xs space-y-1.5 text-muted font-medium">
                  <li className="flex items-center gap-1.5">
                    ✓ See your missed-lead math
                  </li>
                  <li className="flex items-center gap-1.5">
                    ✓ Get custom plan & pricing
                  </li>
                  <li className="flex items-center gap-1.5">
                    ✓ Walk away with value either way
                  </li>
                </ul>
              </div>
              <div className="pt-6 relative z-10">
                <a
                  href="/book-a-call"
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-brand/90 transition-all duration-200 cursor-pointer shadow-xs"
                >
                  Schedule strategy session
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Email & Support card */}
            <div className="bg-surface border border-border p-8 rounded-3xl shadow-xs flex flex-col justify-between text-left">
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="bg-surface-2 p-3 rounded-2xl w-fit">
                    <Mail className="w-6 h-6 text-main" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-main">
                    Email Conversations
                  </h3>
                  <p className="text-sm text-muted leading-relaxed font-medium">
                    Have questions about custom integrations, region pinning, or
                    white-labeling? Drop us an email and we'll respond in one
                    business day.
                  </p>
                  <a
                    href="mailto:hi@scalewithalap.com"
                    className="inline-block text-lg font-bold text-brand underline hover:text-accent font-mono"
                  >
                    hi@scalewithalap.com
                  </a>
                </div>

                <div className="border-t border-border pt-6 space-y-2">
                  <span className="text-xs uppercase tracking-wider text-muted font-semibold font-sans">
                    Existing Clients Support
                  </span>
                  <p className="text-xs text-muted font-medium">
                    Need support adjusting your AI agent prompts, scripts, or
                    routing rules? Email our support desk:
                  </p>
                  <a
                    href="mailto:hi@scalewithalap.com?subject=Support Request"
                    className="inline-block text-sm font-bold text-main hover:text-brand font-mono"
                  >
                    hi@scalewithalap.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social connections */}
          <div className="p-6 bg-surface-2/40 border border-border rounded-2xl text-center max-w-xl mx-auto">
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">
              Find Us Online:
            </span>
            <div className="flex justify-center gap-6 mt-3 text-sm font-bold text-muted">
              <a
                href="https://x.com/scalewithalap"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand transition-colors"
              >
                Twitter / X
              </a>
              <span>•</span>
              <a
                href="https://linkedin.com/in/scalewithalap"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand transition-colors"
              >
                LinkedIn
              </a>
              <span>•</span>
              <a
                href="https://github.com/scalewithalap"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand transition-colors"
              >
                GitHub
              </a>
            </div>
            <p className="text-xs text-muted mt-4 font-medium flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-success" />
              We typically reply within 24 business hours. Our own AI ensures
              your mail is logged.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
