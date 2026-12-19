"use client";

import { useState } from "react";
import { CalendarDays, Clock3, MapPin, Users, Heart, CheckCircle2, Ticket } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatCount, type CampusEvent } from "@/data/campus";

export const STATUS_STYLES: Record<CampusEvent["status"], string> = {
  "Registration Open": "bg-emerald-500 text-white",
  "Filling Fast": "bg-apricot text-white",
  "Coming Soon": "bg-sky-500 text-white",
  "Registration Closed": "bg-navy/70 text-white",
};

export default function EventCard({
  event,
  isInterested,
  isRegistered,
  onToggleInterested,
  onRegister,
  onOpen,
}: {
  event: CampusEvent;
  isInterested: boolean;
  isRegistered: boolean;
  onToggleInterested: (id: string) => void;
  onRegister: (id: string) => void;
  onOpen: (id: string) => void;
}) {
  const [burst, setBurst] = useState(0);
  const closed = event.status === "Registration Closed";
  const count = event.interested + (isInterested ? 1 : 0);

  const handleHeart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isInterested) setBurst((b) => b + 1);
    onToggleInterested(event.id);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-royal/10 bg-white card-shadow transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-royal/15">
      {/* Image */}
      <button
        type="button"
        onClick={() => onOpen(event.id)}
        className="relative block text-left"
        aria-label={`View details for ${event.title}`}
      >
        <img
          src={event.image}
          alt={event.imageAlt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
        <span
          className={cn(
            "absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide shadow",
            STATUS_STYLES[event.status]
          )}
        >
          {event.status}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-royal backdrop-blur">
          {event.category}
        </span>
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <button type="button" onClick={() => onOpen(event.id)} className="text-left">
          <h3 className="text-lg font-extrabold leading-snug text-navy transition group-hover:text-royal">
            {event.title}
          </h3>
        </button>
        <p className="mt-1.5 line-clamp-2 text-sm font-medium leading-relaxed text-navy/60">{event.short}</p>

        <ul className="mt-4 space-y-1.5 text-xs font-bold text-navy/70">
          <li className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-royal/60" aria-hidden="true" />
            {event.dateLabel}
          </li>
          <li className="flex items-center gap-2">
            <Clock3 className="h-4 w-4 shrink-0 text-royal/60" aria-hidden="true" />
            {event.timeLabel}
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-royal/60" aria-hidden="true" />
            {event.venue}
          </li>
          <li className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-royal/60" aria-hidden="true" />
            Organised by {event.club}
          </li>
        </ul>

        <div className="mt-4 flex items-center gap-2 border-t border-dashed border-royal/15 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy/70">
            <Heart
              className={cn("h-4 w-4", isInterested ? "fill-rose-500 text-rose-500" : "text-rose-400")}
              aria-hidden="true"
            />
            {formatCount(count)} interested
          </span>
          <span className="ml-auto text-[11px] font-bold text-navy/40">{event.seats}</span>
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={handleHeart}
            aria-pressed={isInterested}
            aria-label={isInterested ? `Remove interest from ${event.title}` : `Mark interest in ${event.title}`}
            className={cn(
              "relative flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 px-3 py-2.5 text-xs font-extrabold transition active:scale-95",
              isInterested
                ? "border-rose-200 bg-rose-50 text-rose-600"
                : "border-royal/15 bg-white text-navy hover:border-rose-300 hover:text-rose-500"
            )}
          >
            <Heart
              key={burst}
              className={cn(
                "h-4 w-4",
                isInterested ? "fill-rose-500 text-rose-500" : "",
                burst > 0 && !isInterested ? "" : burst > 0 ? "animate-heart-pop" : ""
              )}
              aria-hidden="true"
            />
            {isInterested ? "Interested" : "Interested"}
          </button>

          {isRegistered ? (
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-emerald-500 px-3 py-2.5 text-xs font-extrabold text-white">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Registered
            </span>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRegister(event.id);
              }}
              disabled={closed}
              aria-label={closed ? `Registration closed for ${event.title}` : `Register for ${event.title}`}
              className={cn(
                "flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-extrabold transition active:scale-95",
                closed
                  ? "cursor-not-allowed bg-navy/10 text-navy/40"
                  : "bg-royal text-white shadow-md shadow-royal/25 hover:bg-royal-deep"
              )}
            >
              <Ticket className="h-4 w-4" aria-hidden="true" />
              {closed ? "Closed" : "Register Now"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
