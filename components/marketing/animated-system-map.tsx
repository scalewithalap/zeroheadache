"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BellRing,
  Database,
  FileCheck2,
  GitBranch,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";

const nodes = [
  {
    label: "Signal",
    detail: "lead, ticket, call, document, churn event",
    icon: BellRing,
    x: "8%",
    y: "22%",
  },
  {
    label: "AI logic",
    detail: "qualify, classify, extract, score",
    icon: GitBranch,
    x: "38%",
    y: "15%",
  },
  {
    label: "Human gate",
    detail: "approval, escalation, exception review",
    icon: ShieldCheck,
    x: "66%",
    y: "31%",
  },
  {
    label: "System update",
    detail: "CRM, helpdesk, billing, calendar, dashboard",
    icon: Database,
    x: "30%",
    y: "65%",
  },
  {
    label: "Action",
    detail: "response, booking, routing, playbook",
    icon: MessageSquareText,
    x: "70%",
    y: "68%",
  },
] as const;

export function AnimatedSystemMap() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reduceMotion) return;

      const paths = gsap.utils.toArray<SVGPathElement>(".system-path");
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const timeline = gsap.timeline({ repeat: -1, repeatDelay: 1.8 });
      timeline
        .to(".system-path", {
          strokeDashoffset: 0,
          stagger: 0.2,
          duration: 1.1,
          ease: "power2.out",
        })
        .to(
          ".pulse-dot",
          {
            scale: 1.4,
            opacity: 0.35,
            stagger: 0.12,
            duration: 0.6,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut",
          },
          "-=0.8",
        )
        .to(".system-path", {
          strokeDashoffset: (_, target) => target.getTotalLength(),
          stagger: 0.14,
          duration: 0.8,
          ease: "power2.in",
        });
    },
    { scope: rootRef, dependencies: [reduceMotion] },
  );

  return (
    <div
      ref={rootRef}
      className="relative min-h-[430px] overflow-hidden rounded-lg border border-[color:var(--border)] bg-[linear-gradient(135deg,rgba(255,255,255,.06),rgba(255,255,255,.02))] p-5 shadow-2xl"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(215,255,69,.12),transparent_28%),radial-gradient(circle_at_78%_70%,rgba(97,215,232,.12),transparent_26%)]" />
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:44px_44px]" />

      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 text-xs text-[color:var(--muted)]">
        <span className="font-mono uppercase tracking-[0.22em]">API-native system map</span>
        <span className="font-mono text-[color:var(--primary)]">scope locked</span>
      </div>

      <svg
        className="absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 900 520"
        aria-hidden="true"
      >
        <path
          className="system-path"
          d="M142 139 C257 99 303 96 408 119 C498 139 553 154 640 196"
          fill="none"
          stroke="rgba(215,255,69,.55)"
          strokeWidth="2"
        />
        <path
          className="system-path"
          d="M408 119 C363 230 314 287 292 352"
          fill="none"
          stroke="rgba(97,215,232,.55)"
          strokeWidth="2"
        />
        <path
          className="system-path"
          d="M640 196 C681 278 692 318 704 354"
          fill="none"
          stroke="rgba(215,255,69,.45)"
          strokeWidth="2"
        />
        <path
          className="system-path"
          d="M292 352 C419 410 572 408 704 354"
          fill="none"
          stroke="rgba(200,164,93,.55)"
          strokeWidth="2"
        />
      </svg>

      {nodes.map((node, index) => {
        const Icon = node.icon;

        return (
          <motion.div
            key={node.label}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.12, duration: 0.45 }}
            className="absolute z-10 w-[210px] rounded-md border border-white/10 bg-[#0f1113]/90 p-4 shadow-xl backdrop-blur"
            style={{ left: node.x, top: node.y }}
          >
            <div className="flex items-start gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[color:var(--primary)]/25 bg-[color:var(--primary)]/10 text-[color:var(--primary)]">
                <span className="pulse-dot absolute inset-0 rounded-md bg-[color:var(--primary)]" />
                <Icon className="relative z-10 h-5 w-5" />
              </div>
              <div>
                <div className="font-heading text-sm font-semibold text-[color:var(--foreground)]">
                  {node.label}
                </div>
                <p className="mt-1 text-xs leading-5 text-[color:var(--muted)]">
                  {node.detail}
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}

      <div className="absolute bottom-5 left-5 right-5 z-10 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-3">
        {[
          ["Deployment", "3 days to 6 weeks"],
          ["Scope", "fixed boundary"],
          ["Retainer", "monitor, tune, report"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-md bg-black/25 px-3 py-2">
            <div className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--muted)]">
              {label}
            </div>
            <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-white">
              {value}
              <ArrowRight className="h-3.5 w-3.5 text-[color:var(--primary)]" />
            </div>
          </div>
        ))}
      </div>

      <FileCheck2 className="absolute right-6 top-20 z-10 h-5 w-5 text-[color:var(--accent-gold)]" />
    </div>
  );
}
