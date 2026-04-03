// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// app/dashboard/page.tsx — Main dashboard overview
//
// THIS PAGE IS DRIVEN BY /config/dashboard-config.ts
// Modify that file to change what appears here.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import { Plus, Download } from "lucide-react";
import { AppShell } from "@/components/layout/main-layout";
import { PageHeader } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { DashboardRenderer } from "@/components/dashboard/dashboard-renderer";
import { dashboardConfig } from "@/config/dashboard-config";

export default function DashboardPage() {
  const now = new Date();
  const timeGreeting =
    now.getHours() < 12
      ? "Good morning"
      : now.getHours() < 17
      ? "Good afternoon"
      : "Good evening";

  return (
    <AppShell
      navbarTitle="CoreUI"
      navbarSubtitle="Build smarter dashboards."
      navbarActions={
        <Button
          size="sm"
          leftIcon={<Plus className="h-3.5 w-3.5" />}
        >
          New report
        </Button>
      }
    >
      <div className="space-y-6 max-w-[1400px]">
        <PageHeader
          title={`${timeGreeting}, Gomez 👋`}
          description={`Here's what's happening across your workspace. Last updated ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`}
          actions={
            <>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Download className="h-3.5 w-3.5" />}
              >
                Export
              </Button>
              <Button size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />}>
                Add widget
              </Button>
            </>
          }
        />

        {/*
          THIS CONTROLS DASHBOARD LAYOUT
          The DashboardRenderer reads the config from dashboard-config.ts
          and renders each section automatically.
          To add/remove/reorder sections, edit the config file.
        */}
        <DashboardRenderer config={dashboardConfig} />
      </div>
    </AppShell>
  );
}
