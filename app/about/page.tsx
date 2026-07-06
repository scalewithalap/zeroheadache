import React from "react";
import Image from "next/image";
import {
  Mail,
  ArrowRight,
  CheckCircle2,
  Lock,
  UserCheck,
  Database,
  ShieldCheck,
  HardDrive,
  RefreshCw,
  AlertCircle,
  Code2,
  Award,
  Globe,
} from "lucide-react";

export const metadata = {
  title: "About Zero Headache — Founder Story & Security",
  description:
    "Learn about the mission, founder, and security protocols behind Zero Headache — built by operators to recover missed lead revenue securely.",
};

export default function AboutPage() {
  const securityPoints = [
    {
      title: "Encryption in Transit & at Rest",
      description:
        "All client and end-customer communications, configuration records, and API calls are encrypted using industry-standard TLS 1.3 in transit and AES-256 at rest.",
      icon: <Lock className="w-5 h-5" />,
    },
    {
      title: "Strict Access Controls",
      description:
        "We enforce the principle of least privilege. Internal access to client logs, call records, and configurations is heavily restricted, logged, and requires Multi-Factor Authentication.",
      icon: <UserCheck className="w-5 h-5" />,
    },
    {
      title: "Flexible Data Residency",
      description:
        "For clients with strict data localization or compliance mandates (such as GDPR/EU), database hosting can be region-pinned to preferred cloud locations. Integration layers can also be self-hosted.",
      icon: <Database className="w-5 h-5" />,
    },
    {
      title: "Vetted Sub-processors Only",
      description:
        "We partner exclusively with cloud and telecom providers holding recognized industry credentials (e.g., SOC 2 Type II, ISO 27001). See our subprocessors page for details.",
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      title: "Full Data Ownership",
      description:
        "You own your configurations, CRM sync history, and customer lead data. Export or request permanent deletion of your data at any time.",
      icon: <HardDrive className="w-5 h-5" />,
    },
    {
      title: "Resilient Retries & Failover",
      description:
        "Our pipeline uses asynchronous background queues with automated retry mechanisms to ensure that temporary third-party service hiccups never result in a dropped lead or failed CRM sync.",
      icon: <RefreshCw className="w-5 h-5" />,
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
                <span className="text-main">Our Story & Mission</span>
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
              We're operators, not a software company that <br />
              <span className="italic text-gradient">hands you a login.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted leading-relaxed mb-6 font-medium mx-auto">
              Zero Headache was built by operators to fix the single most
              expensive, most ignored leak in local service: leads that ring
              through to no one.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto mb-6 mx-auto">
              <a
                href="#story-section"
                className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-full hover:bg-brand/90 transition-all duration-200 shadow-md hover:shadow-lg group text-base text-center cursor-pointer"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Trust Strip: About Page Grid */}
            <div className="w-full border-t border-border pt-8 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start text-center">
                {/* Stat 1 */}
                <div className="flex flex-col items-center space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <div className="p-1 bg-brand/10 text-brand rounded-md">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-sans font-bold uppercase tracking-wider text-brand">
                      6+ Years
                    </span>
                  </div>
                  <p className="text-md text-muted font-medium max-w-xs">
                    Building robust, production-grade LLM and semantic search
                    architecture.
                  </p>
                </div>

                {/* Stat 2 */}
                <div className="flex flex-col items-center space-y-1.5 md:border-l border-border pt-6 md:pt-0 md:px-8">
                  <div className="flex items-center gap-1.5 justify-center">
                    <div className="p-1 bg-accent/10 text-accent rounded-md">
                      <Award className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-sans font-bold uppercase tracking-wider text-accent">
                      Founding 500
                    </span>
                  </div>
                  <p className="text-md text-muted font-medium max-w-xs">
                    Recognized among top AI engineers in Hyperagent's cohort
                    (June 2026).
                  </p>
                </div>

                {/* Stat 3 */}
                <div className="flex flex-col items-center space-y-1.5 md:border-l border-border pt-6 md:pt-0 md:px-8">
                  <div className="flex items-center gap-1.5 justify-center">
                    <div className="p-1 bg-accent-2/10 text-accent-2 rounded-md">
                      <Globe className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-sans font-bold uppercase tracking-wider text-accent-2">
                      100% US-Based
                    </span>
                  </div>
                  <p className="text-md text-muted font-medium max-w-xs">
                    Designed, managed, and monitored entirely out of California.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section
        id="story-section"
        className="relative z-10 py-9 md:py-18 border-t border-border/50 max-w-7xl mx-auto px-4 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 bg-brand/5 px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-widest text-brand border border-brand/10">
              Founder Background
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-main leading-tight">
              Six years of operating experience turned into automation.
            </h2>

            <div className="prose text-base md:text-lg text-muted space-y-5 leading-relaxed font-medium">
              <p>
                Zero Headache was founded by <strong>Alap Putatunda</strong>.
                Before this, Alap ran an operating business for six years and
                exited it — and felt firsthand what a missed call actually
                costs.
              </p>
              <p>
                He has since built AI systems, custom automations, and
                full-stack software for businesses, and started Zero Headache to
                fix the single most expensive, most ignored leak in local
                service: <strong>leads that ring through to no one</strong>.
              </p>
              <p>
                Our belief is simple: you already pay marketing and advertising
                fees to make the phone ring. The highest-ROI thing we can do is
                make sure <strong>every single ring</strong> gets answered,
                qualified, booked, and logged — 24/7 — and tie our pricing
                directly to that outcome. If your calendar isn't filling, we
                haven't done our job.
              </p>
            </div>

            {/* Core Values / Stance */}
            <div className="space-y-4 pt-6 border-t border-border">
              <h3 className="text-2xl font-serif font-bold text-main">
                What We Build For:
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium text-muted">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  24/7/365 Persistent Coverage
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  Direct CRM Integration
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  Outcome-aligned Subscriptions
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  Strict 60-Second SLAs
                </li>
              </ul>
            </div>
          </div>

          {/* Right Profile Column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="bg-surface/50 backdrop-blur-md border border-border/80 rounded-3xl p-6 shadow-xs relative overflow-hidden hover:border-brand/35 hover:shadow-md transition-all duration-300">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6 bg-surface-2">
                <Image
                  src="/alap.webp"
                  alt="Alap Putatunda"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-serif font-bold text-main">
                  Alap Putatunda
                </h3>
                <p className="text-sm font-sans uppercase tracking-widest text-brand font-semibold">
                  Founder, Zero Headache
                </p>
                <p className="text-xs text-muted font-medium mt-1">
                  Based in Remote (India) · Open to relocation & roles
                </p>
              </div>

              <div className="border-t border-border mt-6 pt-6 space-y-4">
                <a
                  href="mailto:contact@zeroheadache.co"
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-2 transition-colors border border-transparent hover:border-border text-sm font-medium text-muted hover:text-main"
                >
                  <span>Contact via Email</span>
                  <Mail className="w-4 h-4 text-brand" />
                </a>
                <a
                  href="/me"
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-2 transition-colors border border-transparent hover:border-border text-sm font-medium text-muted hover:text-main"
                >
                  <span>View Engineering Portfolio</span>
                  <ArrowRight className="w-4 h-4 text-brand" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security, Trust & Data Protection Section */}
      <section className="relative z-10 py-9 md:py-18 border-t border-border/50 max-w-7xl mx-auto px-4 w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 bg-brand/5 px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-widest text-brand border border-brand/10">
            Enterprise Grade Security
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-main mt-4 leading-tight">
            Your customers' trust is the product. <br />
            <span className="italic text-brand text-gradient-underline">
              We treat it that way.
            </span>
          </h2>
          <p className="text-base md:text-lg text-muted mt-4 font-medium leading-snug max-w-2xl mx-auto">
            We design and audit our AI-native lead booking system to protect
            client configurations and respect consumer privacy defaults.
          </p>
        </div>

        {/* Cards Grid - Mix: simple white cards for standard points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-16">
          {securityPoints.map((point, i) => (
            <div
              key={i}
              className="p-6 bg-surface border border-border/70 rounded-3xl shadow-xs flex flex-col justify-between text-left hover:border-brand/35 hover:shadow-sm transition-all duration-300"
            >
              <div>
                <div className="bg-brand/5 p-3 rounded-2xl shrink-0 w-fit mb-4 text-brand">
                  {point.icon}
                </div>
                <h3 className="text-lg font-serif font-bold text-main mb-2">
                  {point.title}
                </h3>
                <p className="text-xs md:text-sm text-muted leading-relaxed font-medium">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Responsible Disclosure section - Key highlight styled as Glassmorphic card */}
        <div className="p-8 bg-surface/40 backdrop-blur-md border border-border/80 rounded-3xl max-w-3xl mx-auto text-left flex flex-col md:flex-row items-start md:items-center gap-6 hover:border-brand/35 transition-all duration-300">
          <div className="bg-accent/10 p-4 rounded-full shrink-0 text-accent">
            <AlertCircle className="w-8 h-8 text-accent animate-pulse" />
          </div>
          <div className="space-y-3">
            <h3 className="text-2xl font-serif font-bold text-main">
              Responsible Disclosure
            </h3>
            <p className="text-sm md:text-base text-muted leading-relaxed font-medium">
              We welcome reports from security researchers. If you identify a
              potential security issue in our platform, please report it
              privately to <strong>contact@zeroheadache.co</strong>. We will
              acknowledge receipt within 24 hours.
            </p>
            <div className="flex items-center gap-2 pt-1.5 text-brand hover:text-accent transition-colors font-semibold text-sm">
              <Mail className="w-4 h-4" />
              <a
                href="mailto:contact@zeroheadache.co"
                className="hover:underline"
              >
                Report a vulnerability
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
