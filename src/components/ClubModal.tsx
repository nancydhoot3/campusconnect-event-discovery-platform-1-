"use client";

import { useEffect, useRef } from "react";
import { X, Users, CalendarClock, Sparkles, CheckCircle2, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatCount, type Club } from "@/data/campus";
import { TapeStrip } from "./Decor";

export default function ClubModal({
  club,
  isJoined,
  onClose,
  onToggleJoin,
}: {
  club: Club;
  isJoined: boolean;
  onClose: () => void;
  onToggleJoin: (id: string) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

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
      aria-label={`Details for ${club.name}`}
    >
      <button
        type="button"
        aria-label="Close club details"
        onClick={onClose}
        className="absolute inset-0 animate-overlay-in bg-navy/60 backdrop-blur-sm"
      />
      <div className="relative max-h-[92vh] w-full max-w-xl animate-modal-in overflow-y-auto rounded-t-[2rem] bg-white shadow-2xl sm:rounded-[2rem]">
        <div className="relative">
          <img src={club.image} alt={club.imageAlt} className="aspect-[16/7] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-navy/20" />
          <TapeStrip className="-top-1 left-1/2 -translate-x-1/2 -rotate-2" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg backdrop-blur transition hover:rotate-90 hover:bg-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            <span
              className={cn(
                "inline-block rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white shadow",
                club.accent
              )}
            >
              {club.category}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">{club.name}</h2>
            <p className="font-hand text-xl text-butter">{club.tagline}</p>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-soft px-3 py-1.5 text-xs font-extrabold text-royal">
              <Users className="h-4 w-4" aria-hidden="true" />
              {formatCount(club.members)} members
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-soft px-3 py-1.5 text-xs font-extrabold text-royal">
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
              {club.meets}
            </span>
          </div>

          <p className="mt-4 text-sm font-medium leading-relaxed text-navy/75">{club.description}</p>

          <h3 className="mt-6 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-navy">
            <Sparkles className="h-4 w-4 text-apricot" aria-hidden="true" />
            What the club does
          </h3>
          <ul className="mt-3 space-y-2">
            {club.activities.map((activity) => (
              <li
                key={activity}
                className="flex items-start gap-2.5 rounded-xl bg-ivory p-3 text-sm font-bold text-navy/80"
              >
                <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", club.accent)} aria-hidden="true" />
                {activity}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => onToggleJoin(club.id)}
            aria-pressed={isJoined}
            className={cn(
              "mt-6 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-extrabold transition active:scale-95",
              isJoined
                ? "bg-emerald-500 text-white"
                : "bg-royal text-white shadow-lg shadow-royal/30 hover:bg-royal-deep"
            )}
          >
            {isJoined ? (
              <>
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                You&apos;re a member — tap to leave
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" aria-hidden="true" />
                Join {club.name}
              </>
            )}
          </button>
          <p className="mt-3 text-center text-[11px] font-semibold text-navy/45">
            Demo mode — joining is saved on this device only.
          </p>
        </div>
      </div>
    </div>
  );
}
