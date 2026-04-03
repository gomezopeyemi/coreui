// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/dashboard/dashboard-renderer.tsx
// THIS IS THE CORE ENGINE — renders a full dashboard
// from the JSON config in /config/dashboard-config.ts
//
// To change what appears on the dashboard:
//   → Edit /config/dashboard-config.ts
//   → Add a new section type and handler below
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import { Download, RefreshCw, MoreHorizontal } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { Card, CardHeaderRow, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table";
import { StatsGrid } from "./stats-card";
import { QuickStatRow } from "./stats-card";
import { CoreAreaChart, CoreBarChart, ChartTypeToggle } from "./chart";
import type {
  DashboardConfig,
  DashboardSection,
  StatsSection,
  ChartSection,
  TableSection,
  QuickStatsSection,
} from "@/lib/types";

// ── SECTION RENDERERS ─────────────────────────────────
// ADD NEW SECTION TYPES HERE — just add a case + renderer

// Stats row
const StatsRenderer = ({ section }: { section: StatsSection }) => (
  <StatsGrid items={section.items} columns={section.columns} />
);

// Revenue / area chart
const ChartRenderer = ({ section }: { section: ChartSection }) => {
  const [chartType, setChartType] = React.useState<"area" | "bar">("area");

  return (
    <Card>
      <CardHeaderRow>
        <div>
          <CardTitle>{section.title}</CardTitle>
          {section.subtitle && (
            <CardDescription>{section.subtitle}</CardDescription>
          )}
        </div>
        <div className="flex items-center gap-2">
          <ChartTypeToggle value={chartType} onChange={setChartType} />
          <Button variant="ghost" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </CardHeaderRow>
      <CardContent>
        {/* Period selector */}
        <div className="flex gap-1 mb-5">
          {["7D", "30D", "90D", "12M"].map((p) => (
            <button
              key={p}
              className={cn(
                "px-2.5 py-1 text-xs font-medium rounded-md transition-colors",
                p === "12M"
                  ? "bg-accent text-white"
                  : "text-ink-tertiary hover:text-ink-secondary hover:bg-surface-raised"
              )}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Chart */}
        {chartType === "area" ? (
          <CoreAreaChart
            data={section.data}
            xKey="month"
            series={[{ key: "revenue", label: "Revenue", color: "#2563EB" }]}
            height={220}
            formatValue={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
        ) : (
          <CoreBarChart
            data={section.data}
            xKey="month"
            series={[{ key: "revenue", label: "Revenue", color: "#2563EB" }]}
            height={220}
            formatValue={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
        )}
      </CardContent>
    </Card>
  );
};

// Quick stats sidebar panel
const QuickStatsRenderer = ({ section }: { section: QuickStatsSection }) => (
  <Card className="h-full">
    <CardHeaderRow>
      <CardTitle>{section.title}</CardTitle>
      <Button variant="ghost" size="icon">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    </CardHeaderRow>
    <CardContent className="pt-2">
      {section.items.map((item, i) => (
        <QuickStatRow
          key={i}
          label={item.label}
          value={item.value}
          change={item.change}
          icon={item.icon}
        />
      ))}
    </CardContent>
  </Card>
);

// Data table section
const TableRenderer = ({ section }: { section: TableSection }) => (
  <Card>
    <CardHeaderRow>
      <div>
        <CardTitle>{section.title}</CardTitle>
        {section.subtitle && (
          <CardDescription>{section.subtitle}</CardDescription>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" leftIcon={<Download className="h-3.5 w-3.5" />}>
          Export
        </Button>
      </div>
    </CardHeaderRow>
    <DataTable
      columns={section.columns}
      data={section.data as Record<string, unknown>[]}
      sortable
    />
  </Card>
);

// ── SECTION DISPATCH ──────────────────────────────────
const SectionRenderer = ({ section }: { section: DashboardSection }) => {
  switch (section.type) {
    case "stats":
      return <StatsRenderer section={section} />;
    case "chart":
      return <ChartRenderer section={section} />;
    case "quick-stats":
      return <QuickStatsRenderer section={section} />;
    case "table":
      return <TableRenderer section={section} />;
    default:
      return null;
  }
};

// ── LAYOUT GRID MAPPER ────────────────────────────────
// Maps sections that should sit side-by-side (chart + quick-stats)
// into a 12-col grid row. Others render full-width.

interface SectionRow {
  type: "single" | "split";
  sections: DashboardSection[];
}

function groupSections(sections: DashboardSection[]): SectionRow[] {
  const rows: SectionRow[] = [];
  let i = 0;

  while (i < sections.length) {
    const curr = sections[i];
    const next = sections[i + 1];

    // If current has span < 12 and next exists with complementary span → split row
    if (
      curr.span &&
      next?.span &&
      curr.span + next.span <= 12
    ) {
      rows.push({ type: "split", sections: [curr, next] });
      i += 2;
    } else {
      rows.push({ type: "single", sections: [curr] });
      i += 1;
    }
  }

  return rows;
}

// ── MAIN RENDERER ─────────────────────────────────────
export const DashboardRenderer = ({
  config,
}: {
  config: DashboardConfig;
}) => {
  const rows = groupSections(config.sections);

  return (
    <div className="space-y-5">
      {rows.map((row) => {
        if (row.type === "single") {
          return (
            <div key={row.sections[0].id}>
              <SectionRenderer section={row.sections[0]} />
            </div>
          );
        }

        // Split row: chart (8 cols) + quick stats (4 cols)
        const [left, right] = row.sections;
        const leftSpan = left.span ?? 8;
        const rightSpan = right.span ?? 4;

        const spanToCol: Record<number, string> = {
          3:  "col-span-3",
          4:  "col-span-4",
          5:  "col-span-5",
          6:  "col-span-6",
          7:  "col-span-7",
          8:  "col-span-8",
          9:  "col-span-9",
          12: "col-span-12",
        };

        return (
          <div key={`row-${left.id}-${right.id}`} className="grid grid-cols-12 gap-5">
            <div className={cn(spanToCol[leftSpan] ?? "col-span-8")}>
              <SectionRenderer section={left} />
            </div>
            <div className={cn(spanToCol[rightSpan] ?? "col-span-4")}>
              <SectionRenderer section={right} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
