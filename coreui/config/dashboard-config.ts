// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// config/dashboard-config.ts
// YOU CAN MODIFY THIS JSON TO UPDATE THE DASHBOARD UI
//
// This config file drives the entire dashboard layout.
// Add, remove, or reorder sections to change what appears.
// Each section can contain: "stats", "chart", "table", "custom"
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import type { DashboardConfig } from "@/lib/types";

/**
 * The main dashboard configuration.
 * This is the source of truth for layout and content.
 *
 * Structure:
 * - id: unique identifier for the dashboard
 * - title: shown in the page header
 * - sections: array of layout sections rendered top-to-bottom
 */
export const dashboardConfig: DashboardConfig = {
  id: "main-dashboard",
  title: "Overview",
  description: "Real-time metrics and performance insights",

  // ── SECTIONS ─────────────────────────────────────────
  // Each section renders a distinct visual block.
  // Reorder these objects to change the layout.
  sections: [
    // ── STATS ROW ──────────────────────────────────────
    {
      id: "stats-row",
      type: "stats",
      title: "Key Metrics",
      columns: 4, // renders as a 4-column grid

      // ADD NEW STAT CARDS HERE:
      items: [
        {
          id: "total-revenue",
          label: "Total Revenue",
          value: 128450,
          format: "currency",
          change: 12.5,
          changePeriod: "vs last month",
          icon: "DollarSign",
          color: "blue",
        },
        {
          id: "active-users",
          label: "Active Users",
          value: 8_432,
          format: "number",
          change: 8.1,
          changePeriod: "vs last month",
          icon: "Users",
          color: "green",
        },
        {
          id: "conversion-rate",
          label: "Conversion Rate",
          value: 3.68,
          format: "percent",
          change: -0.4,
          changePeriod: "vs last month",
          icon: "TrendingUp",
          color: "orange",
        },
        {
          id: "avg-session",
          label: "Avg. Session",
          value: "4m 32s",
          format: "raw",
          change: 6.2,
          changePeriod: "vs last month",
          icon: "Clock",
          color: "purple",
        },
      ],
    },

    // ── CHART + MINI STATS ROW ──────────────────────────
    {
      id: "revenue-chart",
      type: "chart",
      title: "Revenue Overview",
      subtitle: "Monthly revenue for the last 12 months",
      chartType: "area",
      span: 8, // takes 8/12 columns
      dataKey: "revenue",
      data: [
        { month: "Jan", revenue: 42000, users: 3200 },
        { month: "Feb", revenue: 38000, users: 3800 },
        { month: "Mar", revenue: 55000, users: 4100 },
        { month: "Apr", revenue: 47000, users: 3900 },
        { month: "May", revenue: 63000, users: 4800 },
        { month: "Jun", revenue: 71000, users: 5200 },
        { month: "Jul", revenue: 68000, users: 5100 },
        { month: "Aug", revenue: 82000, users: 6300 },
        { month: "Sep", revenue: 79000, users: 6100 },
        { month: "Oct", revenue: 95000, users: 7200 },
        { month: "Nov", revenue: 108000, users: 7900 },
        { month: "Dec", revenue: 128450, users: 8432 },
      ],
    },

    // ── SIDE STATS ──────────────────────────────────────
    {
      id: "quick-stats",
      type: "quick-stats",
      title: "Quick Stats",
      span: 4,
      items: [
        { label: "New Signups", value: "1,284", change: 14.2, icon: "UserPlus" },
        { label: "Churn Rate", value: "2.1%", change: -0.3, icon: "UserMinus" },
        { label: "MRR", value: "$42,150", change: 9.8, icon: "BarChart2" },
        { label: "NPS Score", value: "72", change: 4.0, icon: "Star" },
      ],
    },

    // ── DATA TABLE ──────────────────────────────────────
    {
      id: "recent-transactions",
      type: "table",
      title: "Recent Transactions",
      subtitle: "Latest payment activity across all accounts",

      // Define table columns here:
      columns: [
        { key: "id", label: "Transaction ID", width: "140px" },
        { key: "customer", label: "Customer" },
        { key: "amount", label: "Amount", format: "currency", align: "right" },
        { key: "status", label: "Status", type: "badge" },
        { key: "date", label: "Date", format: "date", align: "right" },
      ],

      // Table row data:
      data: [
        { id: "TXN-001", customer: "Acme Corp", amount: 4500, status: "success", date: "2024-12-15" },
        { id: "TXN-002", customer: "Globex Inc", amount: 1200, status: "pending", date: "2024-12-15" },
        { id: "TXN-003", customer: "Initech Ltd", amount: 8900, status: "success", date: "2024-12-14" },
        { id: "TXN-004", customer: "Umbrella Co", amount: 3300, status: "failed", date: "2024-12-14" },
        { id: "TXN-005", customer: "Waystar Corp", amount: 15000, status: "success", date: "2024-12-13" },
        { id: "TXN-006", customer: "Dunder Mifflin", amount: 720, status: "pending", date: "2024-12-13" },
        { id: "TXN-007", customer: "Pied Piper", amount: 5500, status: "success", date: "2024-12-12" },
      ],
    },
  ],
};

// ── SIDEBAR NAV CONFIG ──────────────────────────────────
// ADD NEW NAVIGATION ITEMS HERE
export const sidebarConfig = {
  logo: {
    name: "CoreUI",
    tagline: "Build smarter dashboards.",
    icon: "LayoutDashboard",
  },
  nav: [
    {
      group: "Main",
      items: [
        { id: "overview",    label: "Overview",    icon: "LayoutDashboard", href: "/dashboard" },
        { id: "analytics",   label: "Analytics",   icon: "BarChart2",       href: "/dashboard/analytics" },
        { id: "components",  label: "Components",  icon: "Package",         href: "/dashboard/components" },
        { id: "builder",     label: "Builder",     icon: "Layers",          href: "/dashboard/builder" },
      ],
    },
    {
      group: "Account",
      items: [
        { id: "settings",    label: "Settings",    icon: "Settings",        href: "/dashboard/settings" },
        { id: "team",        label: "Team",        icon: "Users",           href: "/dashboard/team" },
        { id: "billing",     label: "Billing",     icon: "CreditCard",      href: "/dashboard/billing" },
      ],
    },
  ],
  footer: [
    { id: "docs",     label: "Documentation", icon: "BookOpen",    href: "#" },
    { id: "support",  label: "Support",        icon: "LifeBuoy",    href: "#" },
  ],
};

// ── THEME CONFIG ────────────────────────────────────────
// Controls colors referenced across the UI
// EDIT THIS FILE TO CHANGE THEME ACCENT COLOR
export const themeConfig = {
  accent: "blue" as "blue" | "purple" | "green",
  radius: "lg" as "sm" | "md" | "lg" | "xl",
  density: "comfortable" as "compact" | "comfortable" | "spacious",
};
