// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// lib/utils.ts — Shared utility functions
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn() — Merge Tailwind classes safely, handling conflicts.
 * Usage: cn("px-4 py-2", isActive && "bg-accent", className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format a number with K/M/B suffixes.
 * formatNumber(1500) → "1.5K"
 */
export function formatNumber(value: number): string {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toString();
}

/**
 * Format currency values.
 * formatCurrency(12500) → "$12,500"
 */
export function formatCurrency(
  value: number,
  currency = "USD",
  locale = "en-US"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format a percentage with + or - prefix.
 * formatPercent(5.3) → "+5.3%"
 */
export function formatPercent(value: number, showSign = true): string {
  const sign = showSign && value > 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}%`;
}

/**
 * Format a date string into a readable format.
 * formatDate("2024-01-15") → "Jan 15, 2024"
 */
export function formatDate(dateStr: string, options?: Intl.DateTimeFormatOptions): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...options,
  });
}

/**
 * Truncate a string to a max length with ellipsis.
 * truncate("Hello World", 5) → "Hello..."
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return `${str.slice(0, maxLength)}...`;
}

/**
 * Generate a random ID (for demo/key purposes).
 * generateId() → "coreui-a3f9b2"
 */
export function generateId(prefix = "coreui"): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Sleep for a given number of milliseconds (useful for animations).
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Compute trend color classes based on a numeric change.
 * Used in stats cards.
 */
export function trendColor(change: number): { text: string; bg: string } {
  if (change > 0) return { text: "text-success", bg: "bg-success/10" };
  if (change < 0) return { text: "text-danger", bg: "bg-danger/10" };
  return { text: "text-ink-secondary", bg: "bg-surface-raised" };
}

/**
 * Deep clone a plain object (for config manipulation).
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}
