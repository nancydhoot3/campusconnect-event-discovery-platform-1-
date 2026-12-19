"use client";

import { CheckCircle2, Heart, Sparkles, Info, X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ToastItem {
  id: number;
  title: string;
  message: string;
  kind: "success" | "heart" | "sparkle" | "info";
}

const ICONS = {
  success: CheckCircle2,
  heart: Heart,
  sparkle: Sparkles,
  info: Info,
};

const TONES: Record<ToastItem["kind"], string> = {
  success: "bg-emerald-500",
  heart: "bg-rose-500",
  sparkle: "bg-royal",
  info: "bg-navy",
};

export default function Toasts({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}) {
  return (
    <div
      className="pointer-events-none fixed bottom-4 left-1/2 z-[70] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4 sm:left-auto sm:right-6 sm:translate-x-0 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon = ICONS[toast.kind];
        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex animate-toast-in items-start gap-3 rounded-2xl bg-navy p-3.5 text-white shadow-2xl shadow-navy/40"
            role="status"
          >
            <span className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full", TONES[toast.kind])}>
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold leading-tight">{toast.title}</p>
              <p className="mt-0.5 text-xs leading-snug text-white/70">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-full p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
