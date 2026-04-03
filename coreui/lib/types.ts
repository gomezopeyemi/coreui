// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// lib/types.ts — Shared TypeScript types for CoreUI
// ADD NEW TYPES HERE as the system grows
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ── COMPONENT PROPS ──────────────────────────────────

export type Size = "xs" | "sm" | "md" | "lg" | "xl";
export type Variant = "default" | "primary" | "secondary" | "ghost" | "danger" | "outline";
export type Status = "success" | "warning" | "danger" | "info" | "neutral" | "pending" | "failed";
export type Align = "left" | "center" | "right";
export type ColorToken = "blue" | "purple" | "green" | "orange" | "red" | "gray";

// ── DASHBOARD CONFIG TYPES ────────────────────────────

export interface StatItem {
  id: string;
  label: string;
  value: number | string;
  format: "currency" | "number" | "percent" | "raw";
  change?: number;
  changePeriod?: string;
  icon?: string;
  color?: ColorToken;
}

export interface QuickStatItem {
  label: string;
  value: string;
  change: number;
  icon?: string;
}

export interface TableColumn {
  key: string;
  label: string;
  width?: string;
  format?: "currency" | "date" | "percent" | "number" | "raw";
  type?: "badge" | "text" | "avatar";
  align?: Align;
}

export interface ChartDataPoint {
  [key: string]: string | number;
}

export type SectionType =
  | "stats"
  | "chart"
  | "table"
  | "quick-stats"
  | "custom";

export interface BaseSection {
  id: string;
  type: SectionType;
  title?: string;
  subtitle?: string;
  span?: number; // grid column span (out of 12)
}

export interface StatsSection extends BaseSection {
  type: "stats";
  columns: number;
  items: StatItem[];
}

export interface ChartSection extends BaseSection {
  type: "chart";
  chartType: "area" | "bar" | "line" | "pie";
  dataKey: string;
  data: ChartDataPoint[];
}

export interface TableSection extends BaseSection {
  type: "table";
  columns: TableColumn[];
  data: Record<string, unknown>[];
}

export interface QuickStatsSection extends BaseSection {
  type: "quick-stats";
  items: QuickStatItem[];
}

export type DashboardSection =
  | StatsSection
  | ChartSection
  | TableSection
  | QuickStatsSection;

export interface DashboardConfig {
  id: string;
  title: string;
  description?: string;
  sections: DashboardSection[];
}

// ── NAV / SIDEBAR TYPES ───────────────────────────────

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: string | number;
  children?: NavItem[];
}

export interface NavGroup {
  group: string;
  items: NavItem[];
}

export interface SidebarConfig {
  logo: {
    name: string;
    tagline?: string;
    icon: string;
  };
  nav: NavGroup[];
  footer?: NavItem[];
}

// ── COMPONENT SHOWCASE TYPES ──────────────────────────

export interface ComponentDemo {
  id: string;
  name: string;
  description: string;
  category: "primitives" | "layout" | "data" | "feedback";
  code: string;
}

// ── BUILDER TYPES ─────────────────────────────────────

export interface BuilderWidget {
  id: string;
  type: "stat-card" | "chart" | "table" | "text" | "divider";
  position: { x: number; y: number; w: number; h: number };
  props: Record<string, unknown>;
}

export interface BuilderLayout {
  id: string;
  name: string;
  widgets: BuilderWidget[];
  createdAt: string;
  updatedAt: string;
}

// ── TOAST / NOTIFICATION TYPES ────────────────────────

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant: "default" | "success" | "warning" | "danger";
  duration?: number;
}
