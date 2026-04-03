// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/ui/badge.tsx
//
// USAGE:
//   <Badge>Default</Badge>
//   <Badge variant="success">Active</Badge>
//   <Badge variant="danger" dot>Failed</Badge>
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { Status } from "@/lib/types";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:  "bg-surface-raised  text-ink-secondary border border-border-subtle",
        primary:  "bg-accent-50       text-accent-700     border border-accent-100",
        success:  "bg-success-light   text-success        border border-green-200",
        warning:  "bg-warning-light   text-warning        border border-amber-200",
        danger:   "bg-danger-light    text-danger         border border-red-200",
        info:     "bg-accent-50       text-accent-600     border border-accent-100",
        pending:  "bg-amber-50        text-amber-700      border border-amber-200",
        failed:   "bg-danger-light    text-danger         border border-red-200",
        neutral:  "bg-surface-raised  text-ink-tertiary   border border-border-subtle",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Show a dot indicator */
  dot?: boolean;
}

// Map status strings to badge variants
export const statusVariantMap: Record<string, BadgeProps["variant"]> = {
  success:  "success",
  active:   "success",
  warning:  "warning",
  danger:   "danger",
  error:    "danger",
  failed:   "failed",
  info:     "info",
  pending:  "pending",
  draft:    "neutral",
  inactive: "neutral",
  neutral:  "neutral",
};

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, dot = false, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "success"  && "bg-success",
            variant === "danger"   && "bg-danger",
            variant === "warning"  && "bg-warning",
            variant === "pending"  && "bg-amber-500",
            variant === "failed"   && "bg-danger",
            !variant || variant === "default" && "bg-ink-tertiary"
          )}
        />
      )}
      {children}
    </span>
  )
);
Badge.displayName = "Badge";

/**
 * StatusBadge — renders a badge for a known status string.
 * Usage: <StatusBadge status="success" />
 */
export const StatusBadge = ({
  status,
  dot = true,
  className,
}: {
  status: string;
  dot?: boolean;
  className?: string;
}) => {
  const variant = statusVariantMap[status.toLowerCase()] ?? "neutral";
  return (
    <Badge variant={variant} dot={dot} className={className}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
};

export { Badge, badgeVariants };
