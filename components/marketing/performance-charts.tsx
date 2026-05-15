"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3 } from "lucide-react";

const monthlyLiftData = [
  { month: "Jan", baseline: 34, automated: 38 },
  { month: "Feb", baseline: 36, automated: 46 },
  { month: "Mar", baseline: 35, automated: 52 },
  { month: "Apr", baseline: 37, automated: 61 },
  { month: "May", baseline: 38, automated: 70 },
  { month: "Jun", baseline: 39, automated: 78 },
];

const responseData = [
  { week: "W1", manual: 420, automated: 210 },
  { week: "W2", manual: 390, automated: 138 },
  { week: "W3", manual: 360, automated: 82 },
  { week: "W4", manual: 340, automated: 58 },
];

const throughputData = [
  { stage: "Capture", value: 46 },
  { stage: "Qualify", value: 64 },
  { stage: "Route", value: 82 },
  { stage: "Report", value: 76 },
];

const chartText = {
  primary: "#070720",
  muted: "#7b7d8f",
  grid: "rgba(95,82,160,.14)",
  purple: "#7c63ff",
  cyan: "#78d7ff",
};

function tooltipStyle() {
  return {
    background: "#ffffff",
    border: "1px solid rgba(95,82,160,.16)",
    borderRadius: "14px",
    boxShadow: "0 18px 45px rgba(52,47,103,.14)",
    color: chartText.primary,
  };
}

function useMounted() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}

function ChartFallback({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={
        dark
          ? "flex h-full items-end gap-2"
          : "flex h-full items-end gap-2 rounded-2xl bg-[color:var(--surface-muted)] p-4"
      }
    >
      {[34, 58, 46, 72, 54, 86].map((height, index) => (
        <span
          key={`${height}-${index}`}
          className={
            dark
              ? "w-full rounded-full bg-white/70"
              : "w-full rounded-full bg-primary/35"
          }
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

export function HeroSignalChart() {
  const mounted = useMounted();

  return (
    <div className="h-24 min-w-0 rounded-2xl bg-[#070720] p-3">
      {mounted ? (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={throughputData}
            margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
          >
            <Bar dataKey="value" radius={[10, 10, 10, 10]} fill="#d8dcff" />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,.06)" }}
              contentStyle={tooltipStyle()}
            />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <ChartFallback dark />
      )}
    </div>
  );
}

export function MonthlyLiftChart() {
  const mounted = useMounted();

  return (
    <div className="h-56 min-w-0">
      {mounted ? (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={monthlyLiftData}
            margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
          >
            <defs>
              <linearGradient id="liftGradient" x1="0" x2="0" y1="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={chartText.purple}
                  stopOpacity={0.34}
                />
                <stop
                  offset="95%"
                  stopColor={chartText.purple}
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={chartText.grid} vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: chartText.muted, fontSize: 12 }}
            />
            <YAxis hide domain={[20, 90]} />
            <Tooltip contentStyle={tooltipStyle()} />
            <Area
              type="monotone"
              dataKey="automated"
              stroke={chartText.purple}
              strokeWidth={3}
              fill="url(#liftGradient)"
            />
            <Line
              type="monotone"
              dataKey="baseline"
              stroke={chartText.cyan}
              strokeWidth={2}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <ChartFallback />
      )}
    </div>
  );
}

export function ResponseTimeChart() {
  const mounted = useMounted();

  return (
    <div className="h-56 min-w-0">
      {mounted ? (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={responseData}
            margin={{ top: 8, right: 10, left: -18, bottom: 0 }}
          >
            <CartesianGrid stroke={chartText.grid} vertical={false} />
            <XAxis
              dataKey="week"
              axisLine={false}
              tickLine={false}
              tick={{ fill: chartText.muted, fontSize: 12 }}
            />
            <YAxis hide domain={[0, 450]} />
            <Tooltip contentStyle={tooltipStyle()} />
            <Line
              type="monotone"
              dataKey="manual"
              stroke="#c8c1e8"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="automated"
              stroke={chartText.purple}
              strokeWidth={3}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <ChartFallback />
      )}
    </div>
  );
}

export function AutomationHealthChart() {
  return (
    <div className="rounded-[1.4rem] bg-white p-5 shadow-sm">
      <div className="text-sm font-semibold text--muted">Automation health</div>
      <div className="relative mx-auto mt-6 size-40 rounded-full bg-[conic-gradient(#7c63ff_0_78%,#ede8ff_78%_100%)] p-4 shadow-[inset_0_0_0_1px_rgba(95,82,160,.1)]">
        <div className="flex size-full flex-col items-center justify-center rounded-full bg-white">
          <span className="font-heading text-4xl font-semibold tracking-[-0.04em]">
            78%
          </span>
          <span className="mt-1 text-xs font-semibold text--muted">
            healthy flows
          </span>
        </div>
      </div>
    </div>
  );
}

export function BusinessLiftPanel() {
  return (
    <div className="rounded-[1.4rem] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between text-sm font-semibold text--muted">
        Monthly lift <BarChart3 className="size-4 text-primary" />
      </div>
      <MonthlyLiftChart />
    </div>
  );
}

export function ServiceKpiChart({ title }: { title: string }) {
  return (
    <div className="rounded-[1.5rem] border border-border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            KPI movement
          </div>
          <h3 className="mt-2 font-heading text-2xl font-semibold tracking-[-0.04em]">
            {title}
          </h3>
        </div>
        <BarChart3 className="size-5 text-primary" />
      </div>
      <div className="mt-6">
        <ResponseTimeChart />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-[color:var(--surface-muted)] p-3">
          <div className="text--muted">Manual baseline</div>
          <div className="mt-1 font-heading text-xl font-semibold">7 hrs</div>
        </div>
        <div className="rounded-2xl bg-[#070720] p-3 text-white">
          <div className="text-white/62">After install</div>
          <div className="mt-1 font-heading text-xl font-semibold">60 sec</div>
        </div>
      </div>
    </div>
  );
}
