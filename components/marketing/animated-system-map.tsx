"use client";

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
  const reduceMotion = useReducedMotion();

  return (
    <div className="trust-surface relative min-h-[430px] overflow-hidden rounded-lg p-5">
      <div className="absolute inset-0 bg-[var(--gradient-primary)]" />
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:44px_44px]" />

      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 text-xs text--muted">
        <span className="font-mono uppercase tracking-[0.22em]">
          API-native system map
        </span>
        <span className="font-mono text-primary">scope locked</span>
      </div>

      <svg
        className="absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 900 520"
        aria-hidden="true"
      >
        <path
          className="opacity-80"
          d="M142 139 C257 99 303 96 408 119 C498 139 553 154 640 196"
          fill="none"
          stroke="rgba(215,255,69,.55)"
          strokeWidth="2"
        />
        <path
          className="opacity-75"
          d="M408 119 C363 230 314 287 292 352"
          fill="none"
          stroke="rgba(97,215,232,.55)"
          strokeWidth="2"
        />
        <path
          className="opacity-70"
          d="M640 196 C681 278 692 318 704 354"
          fill="none"
          stroke="rgba(215,255,69,.45)"
          strokeWidth="2"
        />
        <path
          className="opacity-75"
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
            transition={{
              delay: 0.16 + index * 0.08,
              duration: 0.42,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="interactive-lift group absolute z-10 w-[210px] rounded-md border border-white/10 bg-[#0f1113]/90 p-4 shadow-xl backdrop-blur"
            style={{ left: node.x, top: node.y }}
          >
            <div className="flex items-start gap-3">
              <div className="relative flex size-10 shrink-0 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-primary">
                <span className="absolute inset-0 rounded-md bg-primary opacity-10 transition-[transform,opacity] duration-[var(--motion-duration-fast)] ease-[var(--motion-ease-out)] group-hover:scale-125 group-hover:opacity-20" />
                <Icon className="relative z-10 size-5" />
              </div>
              <div>
                <div className="font-heading text-sm font-semibold text-foreground">
                  {node.label}
                </div>
                <p className="mt-1 text-xs leading-5 text--muted">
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
          <div
            key={label}
            className="interactive-lift rounded-md bg-black/25 px-3 py-2"
          >
            <div className="text-[10px] uppercase tracking-[0.18em] text--muted">
              {label}
            </div>
            <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-white">
              {value}
              <ArrowRight className="size-3.5 text-primary" />
            </div>
          </div>
        ))}
      </div>

      <FileCheck2 className="absolute right-6 top-20 z-10 size-5 text-[color:var(--accent-gold)]" />
    </div>
  );
}
