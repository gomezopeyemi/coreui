// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// app/page.tsx — CoreUI marketing landing page
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import * as React from "react";
import Link from "next/link";
import {
  LayoutDashboard, Package, Code2, ArrowRight,
  Zap, Layers, Shield, CheckCircle2,
} from "lucide-react";

// Feature list
const FEATURES = [
  {
    icon: Layers,
    title: "JSON-driven layouts",
    description:
      "Define your entire dashboard in a single config file. Change layouts without touching component code.",
  },
  {
    icon: Package,
    title: "30+ UI Components",
    description:
      "Buttons, cards, tables, modals, tabs, toasts — every component is typed, accessible, and ready to copy.",
  },
  {
    icon: Code2,
    title: "Export-ready code",
    description:
      "Every component is structured for easy copying. Clean, production-grade code you can ship immediately.",
  },
  {
    icon: Zap,
    title: "Built on Next.js 14",
    description:
      "App Router, TypeScript, Tailwind CSS, shadcn/ui, and Recharts — the modern stack you already know.",
  },
  {
    icon: Shield,
    title: "Fully typed",
    description:
      "End-to-end TypeScript. Every prop, config key, and API surface is typed with JSDoc comments.",
  },
  {
    icon: LayoutDashboard,
    title: "Visual builder",
    description:
      "Edit JSON and watch your dashboard update live. No drag-and-drop lock-in, just clean config.",
  },
];

// Stack badges
const STACK = ["Next.js 14", "TypeScript", "Tailwind CSS", "Recharts", "Radix UI", "Framer Motion"];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas font-sans">
      {/* ── NAVBAR ──────────────────────────────────── */}
      <nav className="sticky top-0 z-50 border-b border-border-subtle glass">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-accent flex items-center justify-center">
              <LayoutDashboard className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-ink-primary tracking-tight">CoreUI</span>
          </div>

          {/* Nav links */}
          <div className="hidden sm:flex items-center gap-6">
            {["Components", "Builder", "Docs"].map((link) => (
              <Link
                key={link}
                href={link === "Docs" ? "#" : `/dashboard/${link.toLowerCase()}`}
                className="text-sm text-ink-secondary hover:text-ink-primary transition-colors"
              >
                {link}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-accent text-white text-sm font-medium px-4 h-8 rounded-lg hover:bg-accent-600 transition-colors"
          >
            Open dashboard
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-accent-50 text-accent text-xs font-semibold px-3 py-1.5 rounded-full border border-accent-100 mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Now with live JSON builder
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl font-bold text-ink-primary tracking-tight leading-tight text-balance mb-5">
          Build smarter dashboards.
          <br />
          <span className="text-accent">Ship faster.</span>
        </h1>

        <p className="text-lg text-ink-secondary max-w-xl mx-auto mb-10 leading-relaxed">
          CoreUI is a dashboard builder, UI kit, and code export system.
          Define layouts in JSON. Copy production-ready components. Launch in days, not weeks.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-accent text-white text-sm font-semibold px-6 h-11 rounded-xl hover:bg-accent-600 transition-all shadow-sm active:scale-95"
          >
            View dashboard demo
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard/components"
            className="inline-flex items-center gap-2 text-ink-primary text-sm font-medium px-6 h-11 rounded-xl border border-border-default hover:bg-surface-raised transition-all active:scale-95"
          >
            <Package className="h-4 w-4" />
            Browse components
          </Link>
        </div>

        {/* Stack pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-12">
          {STACK.map((tech) => (
            <span
              key={tech}
              className="text-xs text-ink-secondary bg-surface border border-border-subtle px-3 py-1 rounded-full shadow-xs"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* ── PREVIEW WINDOW ──────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 mb-20">
        <div className="rounded-2xl border border-border-subtle shadow-xl overflow-hidden bg-surface">
          {/* Window chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border-subtle bg-surface-raised">
            <div className="flex gap-1.5">
              {["#FC5753", "#FDBC40", "#33C748"].map((c) => (
                <div key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />
              ))}
            </div>
            <div className="flex-1 mx-4">
              <div className="h-5 bg-canvas rounded-md flex items-center px-3">
                <span className="text-[10px] text-ink-tertiary">coreui.dev/dashboard</span>
              </div>
            </div>
          </div>

          {/* Mock dashboard */}
          <div className="p-5 bg-canvas">
            {/* Stat cards */}
            <div className="grid grid-cols-4 gap-3 mb-4">
              {[
                { label: "Revenue",     value: "$128K", change: "+12%", color: "bg-accent-50" },
                { label: "Users",       value: "8,432", change: "+8%",  color: "bg-green-50" },
                { label: "Conversion",  value: "3.68%", change: "-0.4%",color: "bg-amber-50" },
                { label: "Avg Session", value: "4m 32s",change: "+6%",  color: "bg-purple-50" },
              ].map((s) => (
                <div key={s.label} className="bg-surface rounded-xl border border-border-subtle p-4">
                  <p className="text-[10px] text-ink-tertiary font-medium uppercase tracking-wider">{s.label}</p>
                  <p className="text-lg font-bold text-ink-primary mt-1">{s.value}</p>
                  <div className={`inline-flex items-center text-[10px] font-medium mt-1 px-1.5 py-0.5 rounded ${s.color}`}>
                    {s.change}
                  </div>
                </div>
              ))}
            </div>

            {/* Chart placeholder */}
            <div className="bg-surface rounded-xl border border-border-subtle p-4 h-32 flex items-center justify-center">
              <div className="w-full h-full flex items-end gap-1 px-4">
                {[40, 55, 35, 60, 75, 65, 80, 70, 90, 85, 95, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm"
                    style={{
                      height: `${h}%`,
                      background: `rgba(37, 99, 235, ${0.15 + (i / 12) * 0.7})`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-ink-primary tracking-tight">
            Everything you need to ship a dashboard
          </h2>
          <p className="text-ink-secondary mt-3">
            Production-grade, developer-first, and completely open.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-surface border border-border-subtle rounded-xl p-5 hover:border-accent-200 hover:shadow-card-hover transition-all duration-200 group"
              >
                <div className="h-9 w-9 rounded-lg bg-accent-50 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-105 transition-all duration-200">
                  <Icon className="h-4.5 w-4.5 text-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-sm font-semibold text-ink-primary mb-1.5">{feature.title}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="bg-accent rounded-2xl px-8 py-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-3 tracking-tight">
            Ready to build your dashboard?
          </h2>
          <p className="text-accent-200 text-sm mb-6 max-w-md mx-auto">
            Open the demo, explore the components, and copy the code directly into your project.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 bg-white text-accent text-sm font-semibold px-6 h-10 rounded-xl hover:bg-accent-50 transition-colors"
            >
              View the dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard/builder"
              className="inline-flex items-center gap-2 text-accent-200 border border-accent-400 text-sm font-medium px-6 h-10 rounded-xl hover:bg-accent-600 hover:text-white transition-colors"
            >
              Try the builder
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────── */}
      <footer className="border-t border-border-subtle py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-md bg-accent flex items-center justify-center">
              <LayoutDashboard className="h-3 w-3 text-white" />
            </div>
            <span className="text-sm font-semibold text-ink-primary">CoreUI</span>
            <span className="text-sm text-ink-tertiary">— Build smarter dashboards.</span>
          </div>
          <p className="text-xs text-ink-tertiary">
            Open source. MIT License. Built with Next.js + Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
