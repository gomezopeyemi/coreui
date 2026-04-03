// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/layout/navbar.tsx
// THIS CONTROLS THE DASHBOARD TOP HEADER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import { Search, Bell, Plus, ChevronDown, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface NavbarProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
}

export const Navbar = ({
  title,
  subtitle,
  actions,
  className,
}: NavbarProps) => {
  return (
    <header
      className={cn(
        "h-14 flex items-center justify-between",
        "px-6 border-b border-border-subtle bg-surface",
        "sticky top-0 z-20",
        className
      )}
    >
      {/* ── LEFT: Title ─────────────────────────────── */}
      <div className="flex flex-col justify-center min-w-0">
        {title && (
          <h1 className="text-[15px] font-semibold text-ink-primary leading-tight tracking-tight truncate">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="text-xs text-ink-tertiary leading-tight">{subtitle}</p>
        )}
      </div>

      {/* ── RIGHT: Actions ──────────────────────────── */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Search */}
        <div className="hidden sm:block relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-tertiary pointer-events-none" />
          <input
            type="search"
            placeholder="Search..."
            className={cn(
              "h-8 w-48 lg:w-60 pl-8 pr-3 rounded-lg text-sm",
              "bg-surface-raised border border-border-subtle",
              "text-ink-primary placeholder:text-ink-tertiary",
              "outline-none focus:ring-2 focus:ring-accent focus:border-transparent focus:bg-surface",
              "transition-all duration-150"
            )}
          />
        </div>

        {/* Notification bell */}
        <NotificationBell />

        {/* Divider */}
        <div className="h-5 w-px bg-border-subtle" />

        {/* User menu */}
        <UserMenu />

        {/* Custom actions slot */}
        {actions}
      </div>
    </header>
  );
};

// ── NOTIFICATION BELL ─────────────────────────────────
const NotificationBell = () => {
  const [hasNew] = React.useState(true);
  return (
    <button
      className={cn(
        "relative h-8 w-8 rounded-lg flex items-center justify-center",
        "text-ink-secondary hover:text-ink-primary hover:bg-surface-raised",
        "transition-colors duration-150"
      )}
      aria-label="Notifications"
    >
      <Bell className="h-4 w-4" />
      {hasNew && (
        <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-accent border-2 border-surface" />
      )}
    </button>
  );
};

// ── USER MENU ─────────────────────────────────────────
const UserMenu = () => {
  return (
    <button
      className={cn(
        "flex items-center gap-2 px-2 h-8 rounded-lg",
        "hover:bg-surface-raised transition-colors duration-150"
      )}
    >
      {/* Avatar */}
      <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center shrink-0">
        <span className="text-[10px] font-bold text-white">G</span>
      </div>
      <div className="hidden sm:flex flex-col items-start">
        <span className="text-xs font-medium text-ink-primary leading-none">Gomez</span>
      </div>
      <ChevronDown className="h-3 w-3 text-ink-tertiary hidden sm:block" />
    </button>
  );
};

// ── PAGE HEADER ───────────────────────────────────────
/**
 * Full-width page header with title, description, and action buttons.
 * Place this below the Navbar, at the top of page content.
 */
interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  breadcrumb?: Array<{ label: string; href?: string }>;
  className?: string;
}

export const PageHeader = ({
  title,
  description,
  actions,
  breadcrumb,
  className,
}: PageHeaderProps) => (
  <div className={cn("flex items-start justify-between gap-4 mb-6", className)}>
    <div className="space-y-1">
      {/* Breadcrumb */}
      {breadcrumb && breadcrumb.length > 0 && (
        <nav className="flex items-center gap-1.5 text-xs text-ink-tertiary mb-1">
          {breadcrumb.map((crumb, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span>/</span>}
              <span className={cn(i === breadcrumb.length - 1 && "text-ink-secondary")}>
                {crumb.label}
              </span>
            </React.Fragment>
          ))}
        </nav>
      )}
      <h1 className="text-2xl font-bold text-ink-primary tracking-tight">
        {title}
      </h1>
      {description && (
        <p className="text-sm text-ink-secondary">{description}</p>
      )}
    </div>
    {actions && (
      <div className="flex items-center gap-2 shrink-0">{actions}</div>
    )}
  </div>
);
