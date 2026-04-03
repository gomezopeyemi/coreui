// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// components/ui/toast.tsx
//
// USAGE:
//   const { toast } = useToast()
//   toast({ title: "Saved!", variant: "success" })
//   toast({ title: "Error", description: "Try again.", variant: "danger" })
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from "lucide-react";
import { cn, generateId } from "@/lib/utils";
import type { Toast as ToastType } from "@/lib/types";

// ── TOAST CONTEXT ─────────────────────────────────────
interface ToastContextValue {
  toasts: ToastType[];
  toast: (opts: Omit<ToastType, "id">) => void;
  dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue>({
  toasts: [],
  toast: () => {},
  dismiss: () => {},
});

export const useToast = () => React.useContext(ToastContext);

// ── PROVIDER ──────────────────────────────────────────
export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = React.useState<ToastType[]>([]);

  const toast = React.useCallback((opts: Omit<ToastType, "id">) => {
    const id = generateId("toast");
    const duration = opts.duration ?? 4000;

    setToasts((prev) => [...prev, { ...opts, id }]);

    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss }}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
};

// ── ICONS PER VARIANT ─────────────────────────────────
const variantIcon = {
  default: <Info className="h-4 w-4 text-ink-secondary" />,
  success: <CheckCircle2 className="h-4 w-4 text-success" />,
  warning: <AlertTriangle className="h-4 w-4 text-warning" />,
  danger:  <AlertCircle className="h-4 w-4 text-danger" />,
};

const variantBorder = {
  default: "border-border-subtle",
  success: "border-green-200",
  warning: "border-amber-200",
  danger:  "border-red-200",
};

// ── SINGLE TOAST ──────────────────────────────────────
const ToastItem = ({
  toast,
  onDismiss,
}: {
  toast: ToastType;
  onDismiss: () => void;
}) => (
  <div
    role="alert"
    aria-live="assertive"
    className={cn(
      "pointer-events-auto flex items-start gap-3",
      "w-full max-w-sm bg-surface rounded-xl shadow-lg",
      "border px-4 py-3.5",
      "animate-fade-in",
      variantBorder[toast.variant ?? "default"]
    )}
  >
    {/* Icon */}
    <div className="mt-0.5 shrink-0">
      {variantIcon[toast.variant ?? "default"]}
    </div>

    {/* Content */}
    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-ink-primary leading-tight">
        {toast.title}
      </p>
      {toast.description && (
        <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">
          {toast.description}
        </p>
      )}
    </div>

    {/* Dismiss */}
    <button
      onClick={onDismiss}
      className="shrink-0 p-0.5 rounded-md text-ink-tertiary hover:text-ink-primary hover:bg-surface-raised transition-colors"
      aria-label="Dismiss"
    >
      <X className="h-3.5 w-3.5" />
    </button>
  </div>
);

// ── TOAST VIEWPORT ────────────────────────────────────
const ToastViewport = ({
  toasts,
  onDismiss,
}: {
  toasts: ToastType[];
  onDismiss: (id: string) => void;
}) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none"
      aria-label="Notifications"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={() => onDismiss(t.id)} />
      ))}
    </div>
  );
};
