// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/dashboard/chart.tsx
// Recharts-powered chart components for dashboard use.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { cn, formatCurrency, formatNumber } from "@/lib/utils";

// ── CUSTOM TOOLTIP ────────────────────────────────────
const CustomTooltip = ({
  active,
  payload,
  label,
  formatValue,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
  formatValue?: (v: number) => string;
}) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="bg-surface border border-border-subtle rounded-xl shadow-lg p-3 min-w-[140px]">
      <p className="text-xs font-medium text-ink-tertiary mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: entry.color }}
            />
            <span className="text-xs text-ink-secondary capitalize">
              {entry.name}
            </span>
          </div>
          <span className="text-xs font-semibold text-ink-primary">
            {formatValue ? formatValue(entry.value) : formatNumber(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

// ── SHARED AXIS CONFIG ────────────────────────────────
const axisProps = {
  tick: { fill: "#9AA1B2", fontSize: 11, fontFamily: "Outfit, sans-serif" },
  axisLine: { stroke: "#E8EAF0" },
  tickLine: false,
};

// ── AREA CHART ────────────────────────────────────────
interface AreaChartProps {
  data: Record<string, string | number>[];
  xKey: string;
  series: Array<{ key: string; label?: string; color?: string }>;
  height?: number;
  formatValue?: (v: number) => string;
  className?: string;
}

export const CoreAreaChart = ({
  data,
  xKey,
  series,
  height = 240,
  formatValue,
  className,
}: AreaChartProps) => {
  const colors = ["#2563EB", "#8B5CF6", "#10B981", "#F59E0B"];

  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
          <defs>
            {series.map((s, i) => {
              const color = s.color ?? colors[i % colors.length];
              return (
                <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.15} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              );
            })}
          </defs>

          <CartesianGrid
            strokeDasharray="0"
            stroke="#E8EAF0"
            vertical={false}
          />
          <XAxis dataKey={xKey} {...axisProps} dy={8} />
          <YAxis
            {...axisProps}
            tickFormatter={(v) => formatValue ? formatValue(v) : formatNumber(v)}
          />
          <Tooltip
            content={<CustomTooltip formatValue={formatValue} />}
            cursor={{ stroke: "#E8EAF0", strokeWidth: 1 }}
          />

          {series.map((s, i) => {
            const color = s.color ?? colors[i % colors.length];
            return (
              <Area
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label ?? s.key}
                stroke={color}
                strokeWidth={2}
                fill={`url(#grad-${s.key})`}
                dot={false}
                activeDot={{ r: 4, fill: color, strokeWidth: 0 }}
              />
            );
          })}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// ── BAR CHART ─────────────────────────────────────────
interface BarChartProps {
  data: Record<string, string | number>[];
  xKey: string;
  series: Array<{ key: string; label?: string; color?: string }>;
  height?: number;
  formatValue?: (v: number) => string;
  className?: string;
}

export const CoreBarChart = ({
  data,
  xKey,
  series,
  height = 240,
  formatValue,
  className,
}: BarChartProps) => {
  const colors = ["#2563EB", "#8B5CF6", "#10B981"];

  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }} barGap={2}>
          <CartesianGrid strokeDasharray="0" stroke="#E8EAF0" vertical={false} />
          <XAxis dataKey={xKey} {...axisProps} dy={8} />
          <YAxis
            {...axisProps}
            tickFormatter={(v) => formatValue ? formatValue(v) : formatNumber(v)}
          />
          <Tooltip
            content={<CustomTooltip formatValue={formatValue} />}
            cursor={{ fill: "rgba(0,0,0,0.03)" }}
          />
          {series.map((s, i) => {
            const color = s.color ?? colors[i % colors.length];
            return (
              <Bar
                key={s.key}
                dataKey={s.key}
                name={s.label ?? s.key}
                fill={color}
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
            );
          })}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// ── SPARKLINE (mini chart, no axes) ──────────────────
export const Sparkline = ({
  data,
  dataKey,
  color = "#2563EB",
  height = 40,
  positive = true,
}: {
  data: Record<string, number>[];
  dataKey: string;
  color?: string;
  height?: number;
  positive?: boolean;
}) => (
  <div style={{ height, width: "100%" }}>
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={1.5}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

// ── CHART TOGGLE BUTTONS ──────────────────────────────
export const ChartTypeToggle = ({
  value,
  onChange,
}: {
  value: "area" | "bar";
  onChange: (v: "area" | "bar") => void;
}) => (
  <div className="flex items-center gap-1 bg-surface-raised rounded-lg p-1">
    {(["area", "bar"] as const).map((type) => (
      <button
        key={type}
        onClick={() => onChange(type)}
        className={cn(
          "px-3 py-1 text-xs font-medium rounded-md capitalize transition-all",
          value === type
            ? "bg-surface text-ink-primary shadow-xs"
            : "text-ink-tertiary hover:text-ink-secondary"
        )}
      >
        {type}
      </button>
    ))}
  </div>
);
