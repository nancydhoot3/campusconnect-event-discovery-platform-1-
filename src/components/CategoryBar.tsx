"use client";

import { LayoutGrid, Cpu, Drama, Palette, Trophy, Presentation } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Category } from "@/data/campus";

export type CategoryFilter = Category | "All";

const CATEGORY_META: Record<
  CategoryFilter,
  { icon: typeof Cpu; active: string; soft: string; ring: string }
> = {
  All: {
    icon: LayoutGrid,
    active: "bg-navy text-white border-navy",
    soft: "bg-navy/5 text-navy",
    ring: "ring-navy/20",
  },
  Technology: {
    icon: Cpu,
    active: "bg-violet-600 text-white border-violet-600",
    soft: "bg-violet-100 text-violet-700",
    ring: "ring-violet-200",
  },
  Cultural: {
    icon: Drama,
    active: "bg-rose-500 text-white border-rose-500",
    soft: "bg-rose-100 text-rose-700",
    ring: "ring-rose-200",
  },
  Design: {
    icon: Palette,
    active: "bg-orange-500 text-white border-orange-500",
    soft: "bg-orange-100 text-orange-700",
    ring: "ring-orange-200",
  },
  Sports: {
    icon: Trophy,
    active: "bg-emerald-600 text-white border-emerald-600",
    soft: "bg-emerald-100 text-emerald-700",
    ring: "ring-emerald-200",
  },
  Workshops: {
    icon: Presentation,
    active: "bg-amber-500 text-white border-amber-500",
    soft: "bg-amber-100 text-amber-700",
    ring: "ring-amber-200",
  },
};

const ORDER: CategoryFilter[] = ["All", "Technology", "Cultural", "Design", "Sports", "Workshops"];

export default function CategoryBar({
  active,
  onSelect,
}: {
  active: CategoryFilter;
  onSelect: (category: CategoryFilter) => void;
}) {
  return (
    <section aria-label="Quick discovery by category" className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-hand text-2xl text-apricot">Quick discovery</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            What kind of fun are you looking for?
          </h2>
        </div>
        <p className="text-sm font-semibold text-navy/50">Tap a category to filter events instantly.</p>
      </div>

      <div className="no-scrollbar mt-6 flex gap-3 overflow-x-auto pb-2" role="tablist" aria-label="Event categories">
        {ORDER.map((cat) => {
          const meta = CATEGORY_META[cat];
          const Icon = meta.icon;
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(cat)}
              className={cn(
                "group flex shrink-0 items-center gap-2.5 rounded-2xl border-2 px-5 py-3 text-sm font-extrabold transition duration-200 hover:-translate-y-0.5",
                isActive
                  ? cn(meta.active, "shadow-lg")
                  : cn("border-royal/10 bg-white text-navy hover:border-royal/30", meta.ring)
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-xl transition",
                  isActive ? "bg-white/20 text-white" : meta.soft
                )}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              {cat === "All" ? "All Events" : cat}
            </button>
          );
        })}
      </div>
    </section>
  );
}
