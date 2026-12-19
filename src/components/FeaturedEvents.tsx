"use client";

import { CalendarDays, MapPin, Users, ArrowUpRight, Flame, Star, Clock3 } from "lucide-react";
import { cn } from "@/lib/cn";
import { EVENTS, formatCount } from "@/data/campus";
import { Sparkle, TapeStrip } from "./Decor";

const BADGE_STYLES: Record<string, string> = {
  Trending: "bg-apricot text-white",
  Featured: "bg-royal text-white",
  "Coming Soon": "bg-sky-500 text-white",
  "Freshers' Favourite": "bg-pink-500 text-white",
};

function BadgeIcon({ badge }: { badge?: string }) {
  if (badge === "Trending") return <Flame className="h-3 w-3" aria-hidden="true" />;
  if (badge === "Coming Soon") return <Clock3 className="h-3 w-3" aria-hidden="true" />;
  return <Star className="h-3 w-3" aria-hidden="true" />;
}

export default function FeaturedEvents({ onOpen }: { onOpen: (id: string) => void }) {
  const featured = EVENTS.filter((e) => e.featured);
  const [main, ...rest] = featured;

  return (
    <section aria-label="Featured campus events" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-hand text-2xl text-apricot">Don&apos;t miss out!</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Featured Campus Events
          </h2>
        </div>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-navy/50">
          <Sparkle className="h-4 w-4 text-royal/50" aria-hidden="true" />
          The posters everyone on campus is talking about.
        </p>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {/* Main poster */}
        <button
          type="button"
          onClick={() => onOpen(main.id)}
          className="group relative min-h-[380px] overflow-hidden rounded-[2rem] border-4 border-white text-left shadow-xl shadow-royal/20 transition duration-300 hover:-translate-y-1.5 lg:min-h-full"
          aria-label={`View details for ${main.title}`}
        >
          <img
            src={main.image}
            alt={main.imageAlt}
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
          <TapeStrip className="-top-1 left-10 -rotate-6" />
          <span
            className={cn(
              "absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide shadow",
              BADGE_STYLES[main.badge ?? "Featured"]
            )}
          >
            <BadgeIcon badge={main.badge} />
            {main.badge}
          </span>
          <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition group-hover:bg-white group-hover:text-royal">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
            <p className="font-hand text-2xl text-butter">{main.club}</p>
            <h3 className="mt-1 text-2xl font-extrabold leading-tight text-white sm:text-3xl">{main.title}</h3>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-bold text-white/85">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {main.dateLabel} · {main.timeLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {main.venue}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4" aria-hidden="true" />
                {formatCount(main.interested)} interested
              </span>
            </div>
          </div>
        </button>

        {/* Secondary posters */}
        <div className="grid gap-5 sm:grid-cols-2">
          {rest.map((event) => (
            <button
              key={event.id}
              type="button"
              onClick={() => onOpen(event.id)}
              className="group relative min-h-[240px] overflow-hidden rounded-[1.75rem] border-4 border-white text-left shadow-lg shadow-royal/15 transition duration-300 hover:-translate-y-1.5"
              aria-label={`View details for ${event.title}`}
            >
              <img
                src={event.image}
                alt={event.imageAlt}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
              <span
                className={cn(
                  "absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide shadow",
                  BADGE_STYLES[event.badge ?? "Featured"]
                )}
              >
                <BadgeIcon badge={event.badge} />
                {event.badge}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="text-base font-extrabold leading-tight text-white">{event.title}</h3>
                <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-bold text-white/85">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {event.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {event.venue}
                  </span>
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
