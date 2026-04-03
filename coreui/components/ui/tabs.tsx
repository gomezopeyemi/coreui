// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/ui/tabs.tsx
//
// USAGE:
//   <Tabs defaultValue="overview">
//     <TabsList>
//       <TabsTrigger value="overview">Overview</TabsTrigger>
//       <TabsTrigger value="analytics">Analytics</TabsTrigger>
//     </TabsList>
//     <TabsContent value="overview">...</TabsContent>
//     <TabsContent value="analytics">...</TabsContent>
//   </Tabs>
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

// ── TABS LIST ─────────────────────────────────────────
const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> & {
    variant?: "default" | "pills" | "underline";
  }
>(({ className, variant = "default", ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex items-center",
      variant === "default" && [
        "h-9 bg-surface-raised rounded-lg p-1 gap-0.5",
      ],
      variant === "pills" && [
        "gap-1",
      ],
      variant === "underline" && [
        "border-b border-border-subtle gap-0 w-full",
      ],
      className
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

// ── TABS TRIGGER ──────────────────────────────────────
const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> & {
    variant?: "default" | "pills" | "underline";
  }
>(({ className, variant = "default", ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center gap-2 text-sm font-medium",
      "transition-all duration-150 outline-none whitespace-nowrap",
      "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1",
      "disabled:opacity-50 disabled:cursor-not-allowed",

      variant === "default" && [
        "h-7 px-3 rounded-md text-ink-secondary",
        "hover:text-ink-primary",
        "data-[state=active]:bg-surface data-[state=active]:text-ink-primary data-[state=active]:shadow-xs",
      ],

      variant === "pills" && [
        "h-8 px-3 rounded-lg text-ink-secondary",
        "hover:bg-surface-raised hover:text-ink-primary",
        "data-[state=active]:bg-accent data-[state=active]:text-white",
      ],

      variant === "underline" && [
        "h-9 px-4 text-ink-secondary border-b-2 border-transparent -mb-px rounded-none",
        "hover:text-ink-primary hover:border-border-default",
        "data-[state=active]:text-accent data-[state=active]:border-accent",
      ],
      className
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

// ── TABS CONTENT ──────────────────────────────────────
const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-4 outline-none",
      "data-[state=active]:animate-fade-in",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
