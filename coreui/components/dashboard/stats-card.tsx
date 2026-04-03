// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/dashboard/stats-card.tsx
// Renders a single KPI/stat metric card.
// Data comes from dashboard-config.ts → StatsSection
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import {
  TrendingUp, TrendingDown, DollarSign, Users, Clock,
  BarChart2, UserPlus, UserMinus, Star, ArrowUpRight, ArrowDownRight,
} from "lucide-react";
import { cn, formatCurrency, formatNumber, formatPercent, trendColor } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { StatItem } from "@/lib/types";

// ── ICON MAP ──────────────────────────────────────────
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  DollarSign, Users, Clock, BarChart2, TrendingUp,
  UserPlus, UserMinus, Star,
};

// ── COLOR STYLES ──────────────────────────────────────
const colorMap: Record<string, { icon: string; bg: string }> = {
  blue:   { icon: "text-accent",    bg: "bg-accent-50" },
  green:  { icon: "text-success",   bg: "bg-success-light" },
  orange: { icon: "text-warning",   bg: "bg-warning-light" },
  purple: { icon: "text-purple-600", bg: "bg-purple-50" },
  red:    { icon: "text-danger",    bg: "bg-danger-light" },
};

// ── FORMAT VALUE ──────────────────────────────────────
function formatValue(value: number | string, format: StatItem["format"]): string {
  if (format === "raw" || typeof value === "string") return String(value);
  if (format === "currency") return formatCurrency(value as number);
  if (format === "percent") return formatPercent(value as number, false) + "%";
  if (format === "number") return formatNumber(value as number);
  return String(value);
}

// ── STATS CARD ────────────────────────────────────────
export const StatsCard = ({ item }: { item: StatItem }) => {
  const IconComponent = item.icon ? iconMap[item.icon] : null;
  const colors = colorMap[item.color ?? "blue"] ?? colorMap.blue;
  const trend = trendColor(item.change ?? 0);
  const isPositive = (item.change ?? 0) > 0;
  const isNegative = (item.change ?? 0) < 0;

  return (
    <Card className="animate-fade-in">
      <CardContent className="pt-5">
        <div className="flex items-start justify-between">
          {/* Left: label + value */}
          <div className="space-y-2 flex-1 min-w-0">
            <p className="text-xs font-medium text-ink-tertiary uppercase tracking-wider">
              {item.label}
            </p>
            <p className="text-2xl font-bold text-ink-primary tracking-tight leading-none">
              {formatValue(item.value, item.format)}
            </p>

            {/* Change indicator */}
            {item.change !== undefined && (
              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-md",
                    trend.bg, trend.text
                  )}
                >
                  {isPositive && <ArrowUpRight className="h-3 w-3" />}
                  {isNegative && <ArrowDownRight className="h-3 w-3" />}
                  {Math.abs(item.change).toFixed(1)}%
                </span>
                {item.changePeriod && (
                  <span className="text-xs text-ink-tertiary">{item.changePeriod}</span>
                )}
              </div>
            )}
          </div>

          {/* Right: icon */}
          {IconComponent && (
            <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ml-3", colors.bg)}>
              <IconComponent className={cn("h-5 w-5", colors.icon)} />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// ── STATS GRID ────────────────────────────────────────
export const StatsGrid = ({
  items,
  columns = 4,
}: {
  items: StatItem[];
  columns?: number;
}) => {
  const colMap: Record<number, string> = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={cn("grid gap-4", colMap[columns] ?? "grid-cols-4")}>
      {items.map((item) => (
        <StatsCard key={item.id} item={item} />
      ))}
    </div>
  );
};

// ── QUICK STAT ROW (compact version) ─────────────────
export const QuickStatRow = ({
  label,
  value,
  change,
  icon: iconName,
}: {
  label: string;
  value: string;
  change: number;
  icon?: string;
}) => {
  const IconComponent = iconName ? iconMap[iconName] : null;
  const isPositive = change > 0;
  const isNegative = change < 0;

  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border-subtle last:border-0">
      <div className="flex items-center gap-2.5 min-w-0">
        {IconComponent && (
          <div className="h-7 w-7 rounded-lg bg-surface-raised flex items-center justify-center shrink-0">
            <IconComponent className="h-3.5 w-3.5 text-ink-secondary" />
          </div>
        )}
        <span className="text-sm text-ink-secondary truncate">{label}</span>
      </div>
      <div className="flex items-center gap-2 shrink-0 ml-2">
        <span className="text-sm font-semibold text-ink-primary">{value}</span>
        <span
          className={cn(
            "text-xs font-medium",
            isPositive && "text-success",
            isNegative && "text-danger",
            !isPositive && !isNegative && "text-ink-tertiary"
          )}
        >
          {isPositive && "+"}
          {change.toFixed(1)}%
        </span>
      </div>
    </div>
  );
};
