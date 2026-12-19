"use client";

import { Search, ArrowUpDown, CalendarClock, Flame, SearchX, RotateCcw } from "lucide-react";
import { cn } from "@/lib/cn";
import type { CampusEvent } from "@/data/campus";
import EventCard from "./EventCard";
import { Sparkle } from "./Decor";

export type SortMode = "upcoming" | "popular";

export default function ExploreSection({
  query,
  onQueryChange,
  sort,
  onSortChange,
  events,
  totalCount,
  interested,
  registered,
  onToggleInterested,
  onRegister,
  onOpen,
  onReset,
}: {
  query: string;
  onQueryChange: (q: string) => void;
  sort: SortMode;
  onSortChange: (s: SortMode) => void;
  events: CampusEvent[];
  totalCount: number;
  interested: string[];
  registered: string[];
  onToggleInterested: (id: string) => void;
  onRegister: (id: string) => void;
  onOpen: (id: string) => void;
  onReset: () => void;
}) {
  const isFiltered = query.trim() !== "" || events.length !== totalCount;

  return (
    <section id="explore" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-16 sm:px-6 lg:px-8" aria-label="Explore events">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-hand text-2xl text-apricot">Your next adventure</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Upcoming Events</h2>
        </div>
        <p className="text-sm font-semibold text-navy/50">
          {events.length} of {totalCount} events
        </p>
      </div>

      {/* Search + sort bar */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-royal/15 bg-white p-1.5 shadow-sm transition focus-within:border-royal/50 focus-within:ring-4 focus-within:ring-violet-soft">
          <Search className="ml-3 h-5 w-5 shrink-0 text-navy/40" aria-hidden="true" />
          <label htmlFor="explore-search" className="sr-only">
            Search events, clubs or categories
          </label>
          <input
            id="explore-search"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by event, club, category or workshop type…"
            className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-navy outline-none placeholder:text-navy/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label="Clear search"
              className="mr-1 shrink-0 rounded-full bg-violet-soft px-3 py-1.5 text-xs font-extrabold text-royal transition hover:bg-lilac"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex items-center gap-2" role="group" aria-label="Sort events">
          <ArrowUpDown className="h-4 w-4 text-navy/40" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onSortChange("upcoming")}
            aria-pressed={sort === "upcoming"}
            className={cn(
              "flex items-center gap-1.5 rounded-full border-2 px-4 py-2.5 text-xs font-extrabold transition",
              sort === "upcoming"
                ? "border-royal bg-royal text-white shadow-md shadow-royal/25"
                : "border-royal/10 bg-white text-navy/70 hover:border-royal/30"
            )}
          >
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
            Upcoming first
          </button>
          <button
            type="button"
            onClick={() => onSortChange("popular")}
            aria-pressed={sort === "popular"}
            className={cn(
              "flex items-center gap-1.5 rounded-full border-2 px-4 py-2.5 text-xs font-extrabold transition",
              sort === "popular"
                ? "border-royal bg-royal text-white shadow-md shadow-royal/25"
                : "border-royal/10 bg-white text-navy/70 hover:border-royal/30"
            )}
          >
            <Flame className="h-4 w-4" aria-hidden="true" />
            Most popular
          </button>
        </div>
      </div>

      {/* Results */}
      {events.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-[2rem] border-2 border-dashed border-royal/20 bg-white/60 px-6 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-soft text-royal">
            <SearchX className="h-8 w-8" aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-lg font-extrabold text-navy">No events found</h3>
          <p className="mt-1 max-w-sm text-sm font-medium text-navy/55">
            We couldn&apos;t find anything matching “{query}”. Try a different keyword — or clear the
            filters and browse everything happening on campus.
          </p>
          <button
            type="button"
            onClick={onReset}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-royal px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-royal/25 transition hover:bg-royal-deep"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset search & filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isInterested={interested.includes(event.id)}
              isRegistered={registered.includes(event.id)}
              onToggleInterested={onToggleInterested}
              onRegister={onRegister}
              onOpen={onOpen}
            />
          ))}
        </div>
      )}

      <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs font-semibold text-navy/45">
        <Sparkle className="h-3.5 w-3.5 text-apricot" aria-hidden="true" />
        Tap any event card to see full details, highlights and the organiser.
        <Sparkle className="h-3.5 w-3.5 text-apricot" aria-hidden="true" />
      </p>
    </section>
  );
}
