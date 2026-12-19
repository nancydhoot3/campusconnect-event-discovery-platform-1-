"use client";

import { useEffect, useRef } from "react";
import {
  X,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  Heart,
  Ticket,
  CheckCircle2,
  BadgeCheck,
  Sparkles,
  Info,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { formatCount, type CampusEvent } from "@/data/campus";
import { STATUS_STYLES } from "./EventCard";
import { TapeStrip } from "./Decor";

export default function EventModal({
  event,
  isInterested,
  isRegistered,
  onClose,
  onToggleInterested,
  onRegister,
}: {
  event: CampusEvent;
  isInterested: boolean;
  isRegistered: boolean;
  onClose: () => void;
  onToggleInterested: (id: string) => void;
  onRegister: (id: string) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const closed = event.status === "Registration Closed";
  const count = event.interested + (isInterested ? 1 : 0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${event.title}`}
    >
      <button
        type="button"
        aria-label="Close event details"
        onClick={onClose}
        className="absolute inset-0 animate-overlay-in bg-navy/60 backdrop-blur-sm"
      />
      <div className="relative max-h-[92vh] w-full max-w-2xl animate-modal-in overflow-y-auto rounded-t-[2rem] bg-white shadow-2xl sm:rounded-[2rem]">
        {/* Poster header */}
        <div className="relative">
          <img src={event.image} alt={event.imageAlt} className="aspect-[16/8] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/20" />
          <TapeStrip className="-top-1 left-1/2 -translate-x-1/2 rotate-2" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg backdrop-blur transition hover:rotate-90 hover:bg-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <span
            className={cn(
              "absolute left-4 top-4 rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide shadow",
              STATUS_STYLES[event.status]
            )}
          >
            {event.status}
          </span>
          <div className="absolute bottom-4 left-5 right-5">
            <p className="font-hand text-2xl text-butter">{event.category} · {event.club}</p>
            <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">{event.title}</h2>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          {/* Quick facts */}
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: CalendarDays, label: "Date", value: event.dateLabel },
              { icon: Clock3, label: "Time", value: event.timeLabel },
              { icon: MapPin, label: "Venue", value: event.venue },
              { icon: Users, label: "Interested", value: `${formatCount(count)} students` },
            ].map((fact) => (
              <div key={fact.label} className="rounded-2xl bg-violet-soft/60 p-3">
                <dt className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wide text-royal">
                  <fact.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {fact.label}
                </dt>
                <dd className="mt-1 text-xs font-extrabold leading-snug text-navy">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 text-sm font-medium leading-relaxed text-navy/75">{event.description}</p>

          {/* Highlights */}
          <h3 className="mt-6 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-navy">
            <Sparkles className="h-4 w-4 text-apricot" aria-hidden="true" />
            What&apos;s in store
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {event.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 rounded-xl bg-ivory p-3 text-xs font-bold text-navy/80">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          {/* Eligibility + organiser */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-royal/10 p-4">
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-royal">Eligibility</p>
              <p className="mt-1 text-sm font-bold text-navy">{event.eligibility}</p>
            </div>
            <div className="rounded-2xl border border-royal/10 p-4">
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-royal">Organiser</p>
              <p className="mt-1 text-sm font-bold text-navy">{event.club}</p>
              <p className="text-xs font-semibold text-navy/50">{event.seats}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => onToggleInterested(event.id)}
              aria-pressed={isInterested}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-full border-2 px-5 py-3.5 text-sm font-extrabold transition active:scale-95",
                isInterested
                  ? "border-rose-200 bg-rose-50 text-rose-600"
                  : "border-royal/20 bg-white text-navy hover:border-rose-300 hover:text-rose-500"
              )}
            >
              <Heart className={cn("h-5 w-5", isInterested && "fill-rose-500 text-rose-500")} aria-hidden="true" />
              {isInterested ? "You're Interested" : "Mark Interested"}
            </button>
            {isRegistered ? (
              <span className="flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3.5 text-sm font-extrabold text-white">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                Registered — see you there!
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onRegister(event.id)}
                disabled={closed}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-extrabold transition active:scale-95",
                  closed
                    ? "cursor-not-allowed bg-navy/10 text-navy/40"
                    : "bg-royal text-white shadow-lg shadow-royal/30 hover:bg-royal-deep"
                )}
              >
                <Ticket className="h-5 w-5" aria-hidden="true" />
                {closed ? "Registration Closed" : "Register Now"}
              </button>
            )}
          </div>

          <p className="mt-4 flex items-start gap-2 rounded-xl bg-butter/60 p-3 text-[11px] font-semibold leading-relaxed text-navy/60">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-apricot" aria-hidden="true" />
            Demo mode: this registration is saved on your device only. In the real CampusConnect launch,
            it would confirm instantly with your college portal.
          </p>
        </div>
      </div>
    </div>
  );
}
