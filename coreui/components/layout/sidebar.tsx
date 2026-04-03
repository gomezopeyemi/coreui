// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/layout/sidebar.tsx
// THIS CONTROLS THE SIDEBAR NAVIGATION LAYOUT
//
// To add navigation items: edit /config/dashboard-config.ts
// To change sidebar width: edit CSS var --sidebar-width in globals.css
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, BarChart2, Package, Layers, Settings,
  Users, CreditCard, BookOpen, LifeBuoy, ChevronLeft,
  ChevronRight, PanelLeftClose, PanelLeftOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { sidebarConfig } from "@/config/dashboard-config";
import type { NavItem } from "@/lib/types";

// ── ICON MAP ──────────────────────────────────────────
// ADD NEW ICONS HERE when you add new nav items
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, BarChart2, Package, Layers,
  Settings, Users, CreditCard, BookOpen, LifeBuoy,
};

const NavIcon = ({ name, className }: { name: string; className?: string }) => {
  const Icon = iconMap[name];
  return Icon ? <Icon className={cn("h-4 w-4 shrink-0", className)} /> : null;
};

// ── CONTEXT ───────────────────────────────────────────
interface SidebarContextValue {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

const SidebarContext = React.createContext<SidebarContextValue>({
  collapsed: false,
  setCollapsed: () => {},
});

export const useSidebar = () => React.useContext(SidebarContext);

// ── PROVIDER ──────────────────────────────────────────
export const SidebarProvider = ({ children }: { children: React.ReactNode }) => {
  const [collapsed, setCollapsed] = React.useState(false);
  return (
    <SidebarContext.Provider value={{ collapsed, setCollapsed }}>
      {children}
    </SidebarContext.Provider>
  );
};

// ── NAV LINK ──────────────────────────────────────────
const NavLink = ({
  item,
  collapsed,
}: {
  item: NavItem;
  collapsed: boolean;
}) => {
  const pathname = usePathname();
  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

  return (
    <Link
      href={item.href}
      className={cn(
        "group flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium",
        "transition-all duration-150 relative",
        // Default state
        "text-ink-secondary hover:text-ink-primary hover:bg-surface-raised",
        // Active state
        isActive && "bg-accent-50 text-accent hover:bg-accent-50 hover:text-accent",
        // Collapsed: center the icon
        collapsed && "justify-center px-2"
      )}
      title={collapsed ? item.label : undefined}
    >
      {/* Active indicator bar */}
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-accent rounded-r-full" />
      )}

      <NavIcon
        name={item.icon}
        className={cn(
          isActive ? "text-accent" : "text-ink-tertiary group-hover:text-ink-secondary",
          "transition-colors duration-150"
        )}
      />

      {!collapsed && (
        <span className="truncate">{item.label}</span>
      )}

      {!collapsed && item.badge && (
        <span className="ml-auto text-xs bg-accent text-white px-1.5 py-0.5 rounded-full font-medium">
          {item.badge}
        </span>
      )}
    </Link>
  );
};

// ── SIDEBAR ───────────────────────────────────────────
export const Sidebar = () => {
  const { collapsed, setCollapsed } = useSidebar();
  const { logo, nav, footer } = sidebarConfig;

  return (
    <aside
      className={cn(
        // Layout
        "flex flex-col h-screen",
        "bg-surface border-r border-border-subtle",
        "sidebar-transition overflow-hidden",
        // Width
        collapsed ? "w-16" : "w-60",
        // Z-index
        "z-30",
      )}
    >
      {/* ── LOGO HEADER ─────────────────────────────── */}
      <div
        className={cn(
          "flex items-center gap-3 border-b border-border-subtle",
          "h-14 px-4 shrink-0"
        )}
      >
        {/* Logo icon */}
        <div className="h-7 w-7 rounded-lg bg-accent flex items-center justify-center shrink-0">
          <LayoutDashboard className="h-4 w-4 text-white" />
        </div>

        {!collapsed && (
          <div className="min-w-0">
            <p className="font-bold text-ink-primary text-sm tracking-tight leading-none">
              {logo.name}
            </p>
            {logo.tagline && (
              <p className="text-[10px] text-ink-tertiary leading-none mt-0.5 truncate">
                {logo.tagline}
              </p>
            )}
          </div>
        )}

        {/* Collapse toggle (visible only when expanded) */}
        {!collapsed && (
          <button
            onClick={() => setCollapsed(true)}
            className="ml-auto text-ink-tertiary hover:text-ink-primary hover:bg-surface-raised p-1 rounded-md transition-colors"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* ── NAV GROUPS ──────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-5 scrollbar-thin">
        {nav.map((group) => (
          <div key={group.group}>
            {/* Group label */}
            {!collapsed && (
              <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-wider text-ink-tertiary">
                {group.group}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavLink key={item.id} item={item} collapsed={collapsed} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* ── FOOTER NAV ──────────────────────────────── */}
      {footer && footer.length > 0 && (
        <div className="border-t border-border-subtle py-3 px-2 space-y-0.5 shrink-0">
          {footer.map((item) => (
            <NavLink key={item.id} item={item} collapsed={collapsed} />
          ))}
        </div>
      )}

      {/* ── EXPAND BUTTON (when collapsed) ──────────── */}
      {collapsed && (
        <div className="border-t border-border-subtle p-2 shrink-0">
          <button
            onClick={() => setCollapsed(false)}
            className="w-full flex items-center justify-center p-2 rounded-lg text-ink-tertiary hover:text-ink-primary hover:bg-surface-raised transition-colors"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}
    </aside>
  );
};
