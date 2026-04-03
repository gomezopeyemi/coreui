// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/ui/button.tsx
// Reusable Button component with full variant support.
//
// USAGE:
//   <Button>Click me</Button>
//   <Button variant="outline" size="sm">Small</Button>
//   <Button variant="danger" isLoading>Deleting...</Button>
//   <Button leftIcon={<Plus />}>Add Item</Button>
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

// ── BUTTON VARIANTS ───────────────────────────────────
// ADD NEW VARIANTS HERE (e.g., "warning", "info")
const buttonVariants = cva(
  // Base styles shared across all variants
  [
    "inline-flex items-center justify-center gap-2",
    "font-medium whitespace-nowrap select-none",
    "rounded-lg border transition-all duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
    "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
    "active:scale-[0.97]",
  ],
  {
    variants: {
      variant: {
        // Primary — filled accent
        default:
          "bg-accent text-white border-accent hover:bg-accent-600 shadow-sm",

        // Secondary — subtle fill
        secondary:
          "bg-surface-raised text-ink-primary border-border-default hover:bg-border-subtle hover:border-border-default",

        // Outline — bordered, transparent
        outline:
          "bg-transparent text-ink-primary border-border-default hover:bg-surface-raised",

        // Ghost — no border, hover fill
        ghost:
          "bg-transparent text-ink-secondary border-transparent hover:bg-surface-raised hover:text-ink-primary",

        // Danger — red destructive action
        danger:
          "bg-danger text-white border-danger hover:bg-red-700 shadow-sm",

        // Link — no chrome, text-only
        link:
          "bg-transparent text-accent border-transparent hover:underline underline-offset-4 p-0 h-auto",
      },
      size: {
        xs:  "h-7  px-2.5 text-xs",
        sm:  "h-8  px-3   text-sm",
        md:  "h-9  px-4   text-sm",
        lg:  "h-10 px-5   text-base",
        xl:  "h-12 px-6   text-base",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

// ── PROPS ─────────────────────────────────────────────
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render as a different element (e.g., Link) */
  asChild?: boolean;
  /** Show a loading spinner and disable interaction */
  isLoading?: boolean;
  /** Loading label (screen reader) */
  loadingText?: string;
  /** Icon rendered before the label */
  leftIcon?: React.ReactNode;
  /** Icon rendered after the label */
  rightIcon?: React.ReactNode;
}

// ── COMPONENT ─────────────────────────────────────────
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      isLoading = false,
      loadingText,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        {...props}
      >
        {/* Loading spinner */}
        {isLoading && (
          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden />
        )}

        {/* Left icon (hidden while loading) */}
        {!isLoading && leftIcon && (
          <span className="shrink-0" aria-hidden>
            {leftIcon}
          </span>
        )}

        {/* Label */}
        {isLoading && loadingText ? loadingText : children}

        {/* Right icon (hidden while loading) */}
        {!isLoading && rightIcon && (
          <span className="shrink-0" aria-hidden>
            {rightIcon}
          </span>
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
