// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// app/dashboard/analytics/page.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import { TrendingUp, Users, MousePointerClick, Clock } from "lucide-react";
import { AppShell } from "@/components/layout/main-layout";
import { PageHeader } from "@/components/layout/navbar";
import { Card, CardContent, CardHeaderRow, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CoreAreaChart, CoreBarChart } from "@/components/dashboard/chart";
import { StatsGrid } from "@/components/dashboard/stats-card";
import { DataTable } from "@/components/ui/table";

const MONTHLY_DATA = [
  { month: "Jan", sessions: 12000, users: 3200, bounceRate: 42 },
  { month: "Feb", sessions: 14500, users: 3800, bounceRate: 38 },
  { month: "Mar", sessions: 18000, users: 4100, bounceRate: 35 },
  { month: "Apr", sessions: 16000, users: 3900, bounceRate: 41 },
  { month: "May", sessions: 22000, users: 4800, bounceRate: 33 },
  { month: "Jun", sessions: 24000, users: 5200, bounceRate: 31 },
  { month: "Jul", sessions: 23000, users: 5100, bounceRate: 32 },
  { month: "Aug", sessions: 28000, users: 6300, bounceRate: 29 },
  { month: "Sep", sessions: 26500, users: 6100, bounceRate: 30 },
  { month: "Oct", sessions: 31000, users: 7200, bounceRate: 27 },
  { month: "Nov", sessions: 34000, users: 7900, bounceRate: 26 },
  { month: "Dec", sessions: 38000, users: 8432, bounceRate: 24 },
];

const TOP_PAGES_COLS = [
  { key: "page",     label: "Page" },
  { key: "views",    label: "Views",    format: "number" as const, align: "right" as const },
  { key: "sessions", label: "Sessions", format: "number" as const, align: "right" as const },
  { key: "bounce",   label: "Bounce %", format: "percent" as const, align: "right" as const },
];

const TOP_PAGES_DATA = [
  { page: "/dashboard",          views: 18400, sessions: 12300, bounce: 22 },
  { page: "/dashboard/analytics",views: 9200,  sessions: 6800,  bounce: 31 },
  { page: "/dashboard/builder",  views: 7100,  sessions: 5400,  bounce: 28 },
  { page: "/dashboard/components",views: 5800, sessions: 4100,  bounce: 35 },
  { page: "/login",              views: 4200,  sessions: 4200,  bounce: 18 },
];

const ANALYTICS_STATS = [
  { id: "sessions",    label: "Total Sessions",  value: 287000, format: "number" as const, change: 18.2, icon: "Users",      color: "blue" as const, changePeriod: "vs last month" },
  { id: "engagement",  label: "Avg Engagement",  value: "4m 12s",format: "raw",  change: 6.7,  icon: "Clock",      color: "green" as const, changePeriod: "vs last month" },
  { id: "ctr",         label: "Click-through",   value: 8.4,    format: "percent" as const, change: 2.1,  icon: "TrendingUp", color: "orange" as const, changePeriod: "vs last month" },
  { id: "new_users",   label: "New Users",       value: 12840,  format: "number" as const, change: 14.5, icon: "UserPlus",   color: "purple" as const, changePeriod: "vs last month" },
];

export default function AnalyticsPage() {
  return (
    <AppShell navbarTitle="Analytics" navbarSubtitle="Traffic and engagement insights">
      <div className="space-y-6">
        <PageHeader
          title="Analytics"
          description="Deep dive into user behavior and traffic patterns."
          breadcrumb={[{ label: "Dashboard" }, { label: "Analytics" }]}
          actions={
            <Button variant="outline" size="sm">
              Export report
            </Button>
          }
        />

        {/* Stats row */}
        <StatsGrid items={ANALYTICS_STATS} columns={4} />

        {/* Main chart */}
        <Card>
          <CardHeaderRow>
            <div>
              <CardTitle>Traffic Overview</CardTitle>
              <CardDescription>Sessions and unique users over the past 12 months</CardDescription>
            </div>
            <Tabs defaultValue="sessions">
              <TabsList>
                <TabsTrigger value="sessions">Sessions</TabsTrigger>
                <TabsTrigger value="users">Users</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeaderRow>
          <CardContent>
            <CoreAreaChart
              data={MONTHLY_DATA}
              xKey="month"
              series={[
                { key: "sessions", label: "Sessions", color: "#2563EB" },
                { key: "users",    label: "Users",    color: "#8B5CF6" },
              ]}
              height={260}
              formatValue={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)}
            />
          </CardContent>
        </Card>

        {/* Bottom row: Bar chart + top pages */}
        <div className="grid grid-cols-12 gap-5">
          {/* Bounce rate chart */}
          <div className="col-span-12 lg:col-span-5">
            <Card className="h-full">
              <CardHeaderRow>
                <div>
                  <CardTitle>Bounce Rate</CardTitle>
                  <CardDescription>Monthly trend (lower is better)</CardDescription>
                </div>
              </CardHeaderRow>
              <CardContent>
                <CoreBarChart
                  data={MONTHLY_DATA}
                  xKey="month"
                  series={[{ key: "bounceRate", label: "Bounce %", color: "#F59E0B" }]}
                  height={220}
                  formatValue={(v) => `${v}%`}
                />
              </CardContent>
            </Card>
          </div>

          {/* Top pages */}
          <div className="col-span-12 lg:col-span-7">
            <Card>
              <CardHeaderRow>
                <div>
                  <CardTitle>Top Pages</CardTitle>
                  <CardDescription>Most visited pages this month</CardDescription>
                </div>
              </CardHeaderRow>
              <DataTable
                columns={TOP_PAGES_COLS}
                data={TOP_PAGES_DATA}
                sortable
              />
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
