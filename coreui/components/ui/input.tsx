// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/ui/input.tsx
//
// USAGE:
//   <Input label="Email" placeholder="you@example.com" />
//   <Input error="Invalid email" type="email" />
//   <Input leftAddon={<Search />} placeholder="Search..." />
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label displayed above the input */
  label?: string;
  /** Helper text below the input */
  hint?: string;
  /** Error message — turns border red */
  error?: string;
  /** Icon or element rendered on the left inside the input */
  leftAddon?: React.ReactNode;
  /** Icon or element rendered on the right inside the input */
  rightAddon?: React.ReactNode;
  /** Optional wrapper className */
  wrapperClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      wrapperClassName,
      label,
      hint,
      error,
      leftAddon,
      rightAddon,
      id,
      type = "text",
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? React.useId();
    const hasError = Boolean(error);

    return (
      <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "text-sm font-medium text-ink-primary",
              disabled && "opacity-50"
            )}
          >
            {label}
          </label>
        )}

        {/* Input wrapper */}
        <div className="relative flex items-center">
          {/* Left addon */}
          {leftAddon && (
            <span className="absolute left-3 flex items-center text-ink-tertiary pointer-events-none">
              {leftAddon}
            </span>
          )}

          {/* Input element */}
          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={
              error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
            }
            className={cn(
              // Base styles
              "w-full h-9 rounded-lg text-sm font-sans",
              "bg-surface border text-ink-primary",
              "placeholder:text-ink-tertiary",
              "transition-all duration-150",
              // Focus
              "outline-none focus:ring-2 focus:ring-accent focus:ring-offset-0 focus:border-accent",
              // Default border
              !hasError && "border-border-default",
              // Error border
              hasError && "border-danger focus:ring-danger",
              // Disabled
              "disabled:bg-surface-raised disabled:cursor-not-allowed disabled:opacity-60",
              // Padding adjustments for addons
              leftAddon ? "pl-9" : "pl-3",
              rightAddon ? "pr-9" : "pr-3",
              className
            )}
            {...props}
          />

          {/* Right addon */}
          {rightAddon && (
            <span className="absolute right-3 flex items-center text-ink-tertiary">
              {rightAddon}
            </span>
          )}
        </div>

        {/* Error or hint */}
        {error ? (
          <p id={`${inputId}-error`} className="text-xs text-danger">
            {error}
          </p>
        ) : hint ? (
          <p id={`${inputId}-hint`} className="text-xs text-ink-tertiary">
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";

// ── TEXTAREA ──────────────────────────────────────────
export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  wrapperClassName?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, wrapperClassName, label, hint, error, id, ...props }, ref) => {
    const inputId = id ?? React.useId();
    const hasError = Boolean(error);

    return (
      <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-ink-primary">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            "w-full rounded-lg text-sm px-3 py-2.5 font-sans resize-y min-h-[80px]",
            "bg-surface border text-ink-primary",
            "placeholder:text-ink-tertiary",
            "transition-all duration-150",
            "outline-none focus:ring-2 focus:ring-accent focus:border-accent",
            hasError ? "border-danger" : "border-border-default",
            className
          )}
          aria-invalid={hasError}
          {...props}
        />
        {error && <p className="text-xs text-danger">{error}</p>}
        {hint && !error && <p className="text-xs text-ink-tertiary">{hint}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { Input, Textarea };
