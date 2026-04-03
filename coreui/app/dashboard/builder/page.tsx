// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// app/dashboard/builder/page.tsx
// The visual dashboard builder — shows the JSON config
// and a live preview of what it renders.
//
// Users can edit the JSON → see changes reflected live.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import { Play, Copy, Check, RotateCcw, Code2, Eye, Layers } from "lucide-react";
import { AppShell } from "@/components/layout/main-layout";
import { PageHeader } from "@/components/layout/navbar";
import { Card, CardContent, CardHeaderRow, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StatsGrid } from "@/components/dashboard/stats-card";
import { CoreAreaChart } from "@/components/dashboard/chart";
import { DataTable } from "@/components/ui/table";
import { dashboardConfig } from "@/config/dashboard-config";
import { cn } from "@/lib/utils";
import type { DashboardConfig } from "@/lib/types";

// ── STARTER JSON (simplified for the builder) ─────────
const STARTER_JSON: DashboardConfig = {
  id: "my-dashboard",
  title: "My Dashboard",
  sections: [
    {
      id: "stats",
      type: "stats",
      columns: 3,
      items: [
        {
          id: "revenue",
          label: "Revenue",
          value: 48200,
          format: "currency",
          change: 8.4,
          icon: "DollarSign",
          color: "blue",
          changePeriod: "vs last month",
        },
        {
          id: "users",
          label: "Users",
          value: 3120,
          format: "number",
          change: 12.1,
          icon: "Users",
          color: "green",
          changePeriod: "vs last month",
        },
        {
          id: "conversion",
          label: "Conversion",
          value: 4.2,
          format: "percent",
          change: -0.8,
          icon: "TrendingUp",
          color: "orange",
          changePeriod: "vs last month",
        },
      ],
    },
    {
      id: "transactions-table",
      type: "table",
      title: "Recent Orders",
      columns: [
        { key: "id",       label: "Order ID" },
        { key: "customer", label: "Customer" },
        { key: "amount",   label: "Amount",  format: "currency", align: "right" },
        { key: "status",   label: "Status",  type: "badge" },
      ],
      data: [
        { id: "ORD-001", customer: "Acme Corp",   amount: 1200, status: "success" },
        { id: "ORD-002", customer: "Globex Inc",  amount: 3400, status: "pending" },
        { id: "ORD-003", customer: "Initech Ltd", amount: 890,  status: "failed"  },
      ],
    },
  ],
};

// ── WIDGET PALETTE ────────────────────────────────────
const WIDGET_PALETTE = [
  { type: "stats",       label: "Stats Row",   icon: "📊", description: "KPI metric cards" },
  { type: "chart",       label: "Area Chart",  icon: "📈", description: "Revenue / trend line" },
  { type: "table",       label: "Data Table",  icon: "📋", description: "Sortable data grid" },
  { type: "quick-stats", label: "Quick Stats", icon: "⚡", description: "Compact stat list" },
];

// ── LIVE PREVIEW ──────────────────────────────────────
const LivePreview = ({ config }: { config: DashboardConfig }) => {
  const statsSection = config.sections.find((s) => s.type === "stats") as any;
  const tableSection = config.sections.find((s) => s.type === "table") as any;

  return (
    <div className="space-y-5">
      {statsSection && (
        <StatsGrid items={statsSection.items ?? []} columns={statsSection.columns ?? 3} />
      )}

      {tableSection && (
        <Card>
          <CardHeaderRow>
            <CardTitle>{tableSection.title ?? "Table"}</CardTitle>
          </CardHeaderRow>
          <DataTable
            columns={tableSection.columns ?? []}
            data={tableSection.data ?? []}
            sortable
          />
        </Card>
      )}

      {config.sections.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center bg-dot-pattern rounded-2xl border border-dashed border-border-default">
          <Layers className="h-10 w-10 text-ink-tertiary mb-3" />
          <p className="text-sm font-medium text-ink-secondary">No sections yet</p>
          <p className="text-xs text-ink-tertiary mt-1">
            Add sections from the left panel or edit the JSON.
          </p>
        </div>
      )}
    </div>
  );
};

// ── JSON EDITOR ───────────────────────────────────────
const JsonEditor = ({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  error: string | null;
}) => (
  <div className="flex flex-col h-full">
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-border-subtle bg-surface-raised rounded-t-xl">
      <div className="flex items-center gap-2">
        <Code2 className="h-3.5 w-3.5 text-ink-tertiary" />
        <span className="text-xs font-medium text-ink-secondary">dashboard-config.json</span>
      </div>
      {error ? (
        <Badge variant="danger" className="text-[10px]">Invalid JSON</Badge>
      ) : (
        <Badge variant="success" className="text-[10px]">Valid</Badge>
      )}
    </div>
    <textarea
      className={cn(
        "flex-1 w-full font-mono text-xs p-4 bg-ink-primary text-green-300",
        "border-0 outline-none resize-none rounded-b-xl leading-relaxed",
        "min-h-[420px]",
        error && "ring-2 ring-danger ring-inset"
      )}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      spellCheck={false}
    />
    {error && (
      <p className="text-xs text-danger px-3 py-2">{error}</p>
    )}
  </div>
);

// ── PAGE ──────────────────────────────────────────────
export default function BuilderPage() {
  const [jsonStr, setJsonStr]         = React.useState(() => JSON.stringify(STARTER_JSON, null, 2));
  const [liveConfig, setLiveConfig]   = React.useState<DashboardConfig>(STARTER_JSON);
  const [jsonError, setJsonError]     = React.useState<string | null>(null);
  const [copied, setCopied]           = React.useState(false);
  const [activeTab, setActiveTab]     = React.useState("editor");

  // Parse JSON on change
  const handleJsonChange = (str: string) => {
    setJsonStr(str);
    try {
      const parsed = JSON.parse(str);
      setLiveConfig(parsed);
      setJsonError(null);
    } catch (e: any) {
      setJsonError(e.message ?? "Invalid JSON");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonStr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    const str = JSON.stringify(STARTER_JSON, null, 2);
    setJsonStr(str);
    setLiveConfig(STARTER_JSON);
    setJsonError(null);
  };

  const loadFullDashboard = () => {
    const str = JSON.stringify(dashboardConfig, null, 2);
    setJsonStr(str);
    setLiveConfig(dashboardConfig);
    setJsonError(null);
  };

  return (
    <AppShell navbarTitle="Builder" navbarSubtitle="Visual dashboard builder">
      <div className="max-w-full space-y-5">
        <PageHeader
          title="Dashboard Builder"
          description="Edit the JSON config and see your dashboard update in real time."
          breadcrumb={[{ label: "Dashboard" }, { label: "Builder" }]}
          actions={
            <>
              <Button variant="outline" size="sm" onClick={loadFullDashboard}>
                Load full demo
              </Button>
              <Button
                variant="outline"
                size="sm"
                leftIcon={copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                onClick={handleCopy}
              >
                {copied ? "Copied!" : "Copy JSON"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={handleReset}
              >
                Reset
              </Button>
            </>
          }
        />

        {/* ── HOW IT WORKS BANNER ───────────────────── */}
        <div className="flex items-start gap-3 bg-accent-50 border border-accent-100 rounded-xl px-4 py-3">
          <Code2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-accent">JSON-driven dashboard</p>
            <p className="text-xs text-accent/80 mt-0.5">
              The entire dashboard layout is defined by the JSON config below.
              Edit the JSON → watch the preview update instantly.
              Copy the config and paste it into{" "}
              <code className="bg-accent-100 px-1 rounded text-accent-700">
                config/dashboard-config.ts
              </code>{" "}
              to make it permanent.
            </p>
          </div>
        </div>

        {/* ── WIDGET PALETTE ────────────────────────── */}
        <div>
          <p className="text-xs font-semibold text-ink-tertiary uppercase tracking-wider mb-2">
            Available widgets
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {WIDGET_PALETTE.map((w) => (
              <Card key={w.type} hover padding="sm" className="cursor-pointer">
                <CardContent className="p-3">
                  <div className="text-xl mb-1.5">{w.icon}</div>
                  <p className="text-xs font-semibold text-ink-primary">{w.label}</p>
                  <p className="text-[11px] text-ink-tertiary mt-0.5">{w.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* ── SPLIT: JSON + PREVIEW ─────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {/* JSON Editor */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-ink-primary">Config JSON</p>
              <span className="text-xs text-ink-tertiary">
                {jsonStr.split("\n").length} lines
              </span>
            </div>
            <JsonEditor
              value={jsonStr}
              onChange={handleJsonChange}
              error={jsonError}
            />
          </div>

          {/* Live preview */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-ink-primary">Live Preview</p>
                <span className="flex h-2 w-2">
                  <span className={cn(
                    "relative inline-flex rounded-full h-2 w-2",
                    jsonError ? "bg-danger" : "bg-success"
                  )} />
                </span>
              </div>
              <Badge variant={jsonError ? "danger" : "success"} dot>
                {jsonError ? "Parse error" : "Rendering live"}
              </Badge>
            </div>

            <div className="border border-border-subtle rounded-xl bg-canvas p-4 min-h-[420px] overflow-y-auto">
              {jsonError ? (
                <div className="flex flex-col items-center justify-center h-64 gap-2">
                  <p className="text-sm font-medium text-danger">JSON parse error</p>
                  <p className="text-xs text-ink-tertiary text-center max-w-xs">{jsonError}</p>
                </div>
              ) : (
                <LivePreview config={liveConfig} />
              )}
            </div>
          </div>
        </div>

        {/* ── EXPORT SNIPPET ────────────────────────── */}
        <Card>
          <CardHeaderRow>
            <CardTitle>Export your config</CardTitle>
            <Button size="sm" leftIcon={<Copy className="h-3.5 w-3.5" />} onClick={handleCopy}>
              {copied ? "Copied!" : "Copy config"}
            </Button>
          </CardHeaderRow>
          <CardContent>
            <p className="text-sm text-ink-secondary mb-3">
              Paste this into <code>config/dashboard-config.ts</code> to make your dashboard permanent.
            </p>
            <pre className="code-block text-xs overflow-x-auto max-h-48">
              {`// config/dashboard-config.ts\nexport const dashboardConfig = ${jsonStr.slice(0, 400)}...`}
            </pre>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
