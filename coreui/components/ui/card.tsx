// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/ui/card.tsx
// Flexible Card component with composable sub-components.
//
// USAGE:
//   <Card>
//     <CardHeader>
//       <CardTitle>Revenue</CardTitle>
//       <CardDescription>Monthly totals</CardDescription>
//     </CardHeader>
//     <CardContent>Content here</CardContent>
//     <CardFooter>Footer actions</CardFooter>
//   </Card>
//
//   <Card hover padding="lg" bordered={false}>
//     ...
//   </Card>
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import * as React from "react";
import { cn } from "@/lib/utils";

// ── CARD ROOT ─────────────────────────────────────────
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Enable hover lift effect */
  hover?: boolean;
  /** Remove border */
  bordered?: boolean;
  /** Internal padding size */
  padding?: "none" | "sm" | "md" | "lg";
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      hover = false,
      bordered = true,
      padding = "none",
      children,
      ...props
    },
    ref
  ) => {
    const paddingMap = {
      none: "",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    };

    return (
      <div
        ref={ref}
        className={cn(
          // Base card styles
          "bg-surface rounded-xl",
          // Shadow
          "shadow-card",
          // Border
          bordered && "border border-border-subtle",
          // Hover effect
          hover && "transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5 cursor-pointer",
          // Padding
          paddingMap[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

// ── CARD HEADER ────────────────────────────────────────
const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex flex-col gap-1 px-6 py-5 border-b border-border-subtle",
      className
    )}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

// ── CARD HEADER ROW (title + action side by side) ─────
const CardHeaderRow = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center justify-between px-6 py-4 border-b border-border-subtle",
      className
    )}
    {...props}
  />
));
CardHeaderRow.displayName = "CardHeaderRow";

// ── CARD TITLE ────────────────────────────────────────
const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-base font-semibold text-ink-primary leading-tight tracking-tight",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

// ── CARD DESCRIPTION ──────────────────────────────────
const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-ink-secondary mt-0.5", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

// ── CARD CONTENT ──────────────────────────────────────
const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("px-6 py-5", className)}
    {...props}
  />
));
CardContent.displayName = "CardContent";

// ── CARD FOOTER ───────────────────────────────────────
const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center px-6 py-4 border-t border-border-subtle gap-2",
      className
    )}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

// ── CARD SKELETON (loading state) ─────────────────────
const CardSkeleton = ({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) => (
  <Card className={className}>
    <CardContent>
      <div className="space-y-3">
        <div className="skeleton h-4 w-1/3 rounded" />
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className="skeleton h-3 rounded"
            style={{ width: `${75 + Math.random() * 25}%` }}
          />
        ))}
      </div>
    </CardContent>
  </Card>
);

export {
  Card,
  CardHeader,
  CardHeaderRow,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardSkeleton,
};
