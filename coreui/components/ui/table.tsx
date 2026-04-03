// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/ui/table.tsx
//
// USAGE:
//   <Table columns={columns} data={data} />
//   <Table columns={columns} data={data} striped sortable />
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { cn, formatCurrency, formatDate, formatPercent } from "@/lib/utils";
import { StatusBadge } from "./badge";
import type { TableColumn } from "@/lib/types";

// ── PRIMITIVE TABLE COMPONENTS ────────────────────────
const TableRoot = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-x-auto">
    <table
      ref={ref}
      className={cn("w-full caption-bottom text-sm border-collapse", className)}
      {...props}
    />
  </div>
));
TableRoot.displayName = "Table";

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead
    ref={ref}
    className={cn("border-b border-border-subtle", className)}
    {...props}
  />
));
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody ref={ref} className={cn("", className)} {...props} />
));
TableBody.displayName = "TableBody";

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b border-border-subtle last:border-0",
      "hover:bg-surface-raised/60 transition-colors duration-100",
      className
    )}
    {...props}
  />
));
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-10 px-4 text-left align-middle font-medium text-ink-tertiary text-xs uppercase tracking-wider whitespace-nowrap",
      className
    )}
    {...props}
  />
));
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn("px-4 py-3 align-middle text-ink-primary", className)}
    {...props}
  />
));
TableCell.displayName = "TableCell";

// ── SMART DATA TABLE ──────────────────────────────────
interface DataTableProps {
  columns: TableColumn[];
  data: Record<string, unknown>[];
  sortable?: boolean;
  striped?: boolean;
  className?: string;
  emptyMessage?: string;
}

type SortDirection = "asc" | "desc" | null;

function formatCellValue(
  value: unknown,
  format?: TableColumn["format"]
): React.ReactNode {
  if (value === null || value === undefined) return "—";

  switch (format) {
    case "currency":
      return formatCurrency(Number(value));
    case "date":
      return formatDate(String(value));
    case "percent":
      return formatPercent(Number(value));
    case "number":
      return Number(value).toLocaleString();
    default:
      return String(value);
  }
}

const DataTable = ({
  columns,
  data,
  sortable = false,
  striped = false,
  className,
  emptyMessage = "No data available",
}: DataTableProps) => {
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortDir, setSortDir] = React.useState<SortDirection>(null);

  const handleSort = (key: string) => {
    if (!sortable) return;
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : d === "desc" ? null : "asc"));
      if (sortDir === "desc") setSortKey(null);
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortKey || !sortDir) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      const mult = sortDir === "asc" ? 1 : -1;
      if (typeof aVal === "number" && typeof bVal === "number") {
        return (aVal - bVal) * mult;
      }
      return String(aVal).localeCompare(String(bVal)) * mult;
    });
  }, [data, sortKey, sortDir]);

  return (
    <TableRoot className={className}>
      <TableHeader>
        <tr>
          {columns.map((col) => (
            <TableHead
              key={col.key}
              style={{ width: col.width, textAlign: col.align ?? "left" }}
              onClick={() => sortable && handleSort(col.key)}
              className={cn(sortable && "cursor-pointer select-none group")}
            >
              <span className="inline-flex items-center gap-1.5">
                {col.label}
                {sortable && (
                  <span className="text-ink-tertiary opacity-0 group-hover:opacity-100 transition-opacity">
                    {sortKey === col.key && sortDir === "asc" ? (
                      <ArrowUp className="h-3 w-3" />
                    ) : sortKey === col.key && sortDir === "desc" ? (
                      <ArrowDown className="h-3 w-3" />
                    ) : (
                      <ArrowUpDown className="h-3 w-3" />
                    )}
                  </span>
                )}
              </span>
            </TableHead>
          ))}
        </tr>
      </TableHeader>

      <TableBody>
        {sortedData.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className="text-center py-12 text-ink-tertiary"
            >
              {emptyMessage}
            </TableCell>
          </TableRow>
        ) : (
          sortedData.map((row, rowIdx) => (
            <TableRow
              key={rowIdx}
              className={cn(
                striped && rowIdx % 2 === 0 && "bg-surface-raised/30"
              )}
            >
              {columns.map((col) => {
                const cellValue = row[col.key];
                return (
                  <TableCell
                    key={col.key}
                    style={{ textAlign: col.align ?? "left" }}
                  >
                    {col.type === "badge" ? (
                      <StatusBadge status={String(cellValue)} />
                    ) : (
                      <span
                        className={cn(
                          col.key === "id" && "font-mono text-xs text-ink-secondary"
                        )}
                      >
                        {formatCellValue(cellValue, col.format)}
                      </span>
                    )}
                  </TableCell>
                );
              })}
            </TableRow>
          ))
        )}
      </TableBody>
    </TableRoot>
  );
};

export {
  TableRoot as Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  DataTable,
};
