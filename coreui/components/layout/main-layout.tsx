// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/layout/main-layout.tsx
// THIS CONTROLS THE DASHBOARD SHELL LAYOUT
//
// Structure:
//   <AppShell>
//     ├── <Sidebar />       (left panel)
//     └── <main>
//           ├── <Navbar />  (top bar)
//           └── content     (page content)
//   </AppShell>
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Sidebar, SidebarProvider } from "./sidebar";
import { Navbar } from "./navbar";

interface AppShellProps {
  children: React.ReactNode;
  navbarTitle?: string;
  navbarSubtitle?: string;
  navbarActions?: React.ReactNode;
}

export const AppShell = ({
  children,
  navbarTitle,
  navbarSubtitle,
  navbarActions,
}: AppShellProps) => {
  return (
    <SidebarProvider>
      <div className="flex h-screen overflow-hidden bg-canvas">
        {/* Sidebar */}
        <Sidebar />

        {/* Main content area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top navbar */}
          <Navbar
            title={navbarTitle}
            subtitle={navbarSubtitle}
            actions={navbarActions}
          />

          {/* Scrollable page content */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-6 min-h-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

// ── CONTENT GRID HELPERS ──────────────────────────────
/**
 * 12-column grid for dashboard layouts.
 * Usage: <ContentGrid>
 *   <GridCol span={8}>Main</GridCol>
 *   <GridCol span={4}>Sidebar</GridCol>
 * </ContentGrid>
 */
export const ContentGrid = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "grid grid-cols-12 gap-5",
      className
    )}
  >
    {children}
  </div>
);

const colSpanMap: Record<number, string> = {
  1:  "col-span-1",
  2:  "col-span-2",
  3:  "col-span-3",
  4:  "col-span-4",
  5:  "col-span-5",
  6:  "col-span-6",
  7:  "col-span-7",
  8:  "col-span-8",
  9:  "col-span-9",
  10: "col-span-10",
  11: "col-span-11",
  12: "col-span-12",
};

export const GridCol = ({
  children,
  span = 12,
  className,
}: {
  children: React.ReactNode;
  span?: number;
  className?: string;
}) => (
  <div className={cn(colSpanMap[span] ?? "col-span-12", className)}>
    {children}
  </div>
);

// ── SECTION WRAPPER ───────────────────────────────────
/**
 * Visual grouping section for dashboard content.
 */
export const Section = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <section className={cn("space-y-5", className)}>
    {children}
  </section>
);
