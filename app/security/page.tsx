import React from "react";
import {
  ShieldCheck,
  Lock,
  Database,
  UserCheck,
  HardDrive,
  RefreshCw,
  AlertCircle,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Security & Data Protection — Scale with Alap",
  description:
    "Learn how we keep your customers' data and communication records secure and private.",
};

export default function SecurityPage() {
  const points = [
    {
      title: "Encryption in Transit & at Rest",
      description:
        "All client and end-customer communications, configuration records, and API calls are encrypted using industry-standard TLS 1.3 in transit and AES-256 at rest.",
      icon: <Lock className="w-5 h-5 text-brand" />,
    },
    {
      title: "Strict Access Controls",
      description:
        "We enforce the principle of least privilege. Internal access to client logs, call records, and configurations is heavily restricted, logged, and requires Multi-Factor Authentication.",
      icon: <UserCheck className="w-5 h-5 text-brand" />,
    },
    {
      title: "Flexible Data Residency & Pinned Regions",
      description:
        "For clients with strict data localization or compliance mandates (such as GDPR/EU), database hosting can be region-pinned to preferred cloud locations. Scheduling and integration layers can also be self-hosted.",
      icon: <Database className="w-5 h-5 text-brand" />,
    },
    {
      title: "Vetted Sub-processors Only",
      description:
        "We partner exclusively with cloud and telecom providers holding recognized industry credentials (e.g., SOC 2 Type II, ISO 27001). See our subprocessors page for details.",
      icon: <ShieldCheck className="w-5 h-5 text-brand" />,
    },
    {
      title: "Full Data Ownership",
      description:
        "You own your configurations, CRM sync history, and customer lead data. Export or request permanent deletion of your data at any time.",
      icon: <HardDrive className="w-5 h-5 text-brand" />,
    },
    {
      title: "Resilient Retries & Failover Systems",
      description:
        "Our pipeline uses asynchronous background queues with automated retry mechanisms to ensure that temporary third-party service hiccups never result in a dropped lead or failed CRM sync.",
      icon: <RefreshCw className="w-5 h-5 text-brand" />,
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
              Enterprise Grade Security
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-main mt-4 leading-tight">
              Your customers' trust is the product. <br />
              <span className="italic text-accent">We treat it that way.</span>
            </h1>
            <p className="text-lg text-muted mt-4 font-medium leading-relaxed">
              We design and audit our AI-native lead booking system to protect
              client configurations and respect consumer privacy defaults.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-16">
            {points.map((point, i) => (
              <div
                key={i}
                className="p-8 bg-white border border-border rounded-3xl shadow-xs flex gap-5 items-start text-left"
              >
                <div className="bg-brand/5 p-3 rounded-2xl shrink-0">
                  {point.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-bold text-main">
                    {point.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted leading-relaxed font-medium">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Responsible Disclosure section */}
          <div className="p-8 bg-surface-2 border border-border rounded-3xl max-w-3xl mx-auto text-left flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="bg-accent/5 p-4 rounded-full shrink-0">
              <AlertCircle className="w-8 h-8 text-accent" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-serif font-bold text-main">
                Responsible Disclosure
              </h3>
              <p className="text-sm md:text-base text-muted leading-relaxed font-medium">
                We welcome reports from security researchers. If you identify a
                potential security issue in our platform, please report it
                privately to <strong>hi@scalewithalap.com</strong>. We will
                acknowledge receipt within 24 hours.
              </p>
              <div className="flex items-center gap-2 pt-1.5 text-brand hover:text-accent transition-colors font-semibold text-sm">
                <Mail className="w-4 h-4" />
                <a href="mailto:hi@scalewithalap.com">Report a vulnerability</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
