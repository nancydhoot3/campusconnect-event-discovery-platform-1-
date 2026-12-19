"use client";

import { useState } from "react";
import {
  Ticket,
  Heart,
  Users,
  CalendarDays,
  MapPin,
  X,
  Compass,
  PartyPopper,
  BookmarkCheck,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { EVENTS, CLUBS, type CampusEvent, type Club } from "@/data/campus";
import { Sparkle } from "./Decor";

type Tab = "registered" | "interested" | "clubs";

const TABS: { id: Tab; label: string; icon: typeof Ticket }[] = [
  { id: "registered", label: "Registered Events", icon: Ticket },
  { id: "interested", label: "Interested Events", icon: Heart },
  { id: "clubs", label: "Joined Clubs", icon: Users },
];

export default function MyActivities({
  registered,
  interested,
  joined,
  onUnregister,
  onUninterest,
  onLeaveClub,
  onOpenEvent,
  onOpenClub,
}: {
  registered: string[];
  interested: string[];
  joined: string[];
  onUnregister: (id: string) => void;
  onUninterest: (id: string) => void;
  onLeaveClub: (id: string) => void;
  onOpenEvent: (id: string) => void;
  onOpenClub: (club: Club) => void;
}) {
  const [tab, setTab] = useState<Tab>("registered");

  const registeredEvents = EVENTS.filter((e) => registered.includes(e.id));
  const interestedEvents = EVENTS.filter((e) => interested.includes(e.id));
  const joinedClubs = CLUBS.filter((c) => joined.includes(c.id));

  const counts: Record<Tab, number> = {
    registered: registeredEvents.length,
    interested: interestedEvents.length,
    clubs: joinedClubs.length,
  };

  const emptyCopy: Record<Tab, { title: string; text: string; cta: string; href: string }> = {
    registered: {
      title: "No registrations yet",
      text: "When you register for an event, your ticket will wait for you right here.",
      cta: "Find your first event",
      href: "#explore",
    },
    interested: {
      title: "Nothing saved yet",
      text: "Tap the heart on any event you like and it will be saved here for later.",
      cta: "Browse events",
      href: "#explore",
    },
    clubs: {
      title: "No clubs joined yet",
      text: "Join a club and you will find your people — and your weekly meetups — here.",
      cta: "Discover clubs",
      href: "#clubs",
    },
  };

  const renderEventRow = (event: CampusEvent, kind: "registered" | "interested") => (
    <li
      key={event.id}
      className="flex items-center gap-3 rounded-2xl border border-royal/10 bg-white p-3 transition hover:border-royal/25"
    >
      <button
        type="button"
        onClick={() => onOpenEvent(event.id)}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
        aria-label={`View details for ${event.title}`}
      >
        <img
          src={event.image}
          alt=""
          loading="lazy"
          className="h-14 w-14 shrink-0 rounded-xl object-cover"
        />
        <span className="min-w-0">
          <span className="block truncate text-sm font-extrabold text-navy">{event.title}</span>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] font-bold text-navy/55">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {event.dateLabel}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {event.venue}
            </span>
          </span>
        </span>
      </button>
      <button
        type="button"
        onClick={() => (kind === "registered" ? onUnregister(event.id) : onUninterest(event.id))}
        aria-label={`Remove ${event.title} from ${kind === "registered" ? "registrations" : "interested events"}`}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-navy/40 transition hover:bg-rose-50 hover:text-rose-500"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </li>
  );

  return (
    <section id="my-activities" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-20 sm:px-6 lg:px-8" aria-label="My activities">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-hand text-2xl text-apricot">Your campus journey</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">My Activities</h2>
        </div>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-navy/50">
          <Sparkle className="h-4 w-4 text-royal/50" aria-hidden="true" />
          Saved on this device — your picks survive a page refresh.
        </p>
      </div>

      {/* Profile strip */}
      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-[2rem] border border-royal/10 bg-white p-5 card-shadow">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-royal to-grape text-lg font-extrabold text-white">
          AS
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-base font-extrabold text-navy">Aarav Sharma</p>
          <p className="text-xs font-bold text-navy/50">B.Tech Computer Science · Class of 2029 · Demo student profile</p>
        </div>
        <div className="flex gap-5 text-center">
          <div>
            <p className="text-xl font-extrabold text-royal">{registeredEvents.length}</p>
            <p className="text-[10px] font-extrabold uppercase tracking-wide text-navy/45">Registered</p>
          </div>
          <div>
            <p className="text-xl font-extrabold text-rose-500">{interestedEvents.length}</p>
            <p className="text-[10px] font-extrabold uppercase tracking-wide text-navy/45">Interested</p>
          </div>
          <div>
            <p className="text-xl font-extrabold text-emerald-600">{joinedClubs.length}</p>
            <p className="text-[10px] font-extrabold uppercase tracking-wide text-navy/45">Clubs</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto" role="tablist" aria-label="Activity categories">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full border-2 px-4 py-2.5 text-sm font-extrabold transition",
              tab === t.id
                ? "border-royal bg-royal text-white shadow-lg shadow-royal/25"
                : "border-royal/10 bg-white text-navy/70 hover:border-royal/30"
            )}
          >
            <t.icon className="h-4 w-4" aria-hidden="true" />
            {t.label}
            <span
              className={cn(
                "flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px]",
                tab === t.id ? "bg-white/25 text-white" : "bg-violet-soft text-royal"
              )}
            >
              {counts[t.id]}
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mt-6">
        {counts[tab] === 0 ? (
          <div className="flex flex-col items-center rounded-[2rem] border-2 border-dashed border-royal/20 bg-white/60 px-6 py-14 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-soft text-royal">
              {tab === "clubs" ? (
                <Users className="h-8 w-8" aria-hidden="true" />
              ) : tab === "interested" ? (
                <BookmarkCheck className="h-8 w-8" aria-hidden="true" />
              ) : (
                <PartyPopper className="h-8 w-8" aria-hidden="true" />
              )}
            </span>
            <h3 className="mt-4 text-lg font-extrabold text-navy">{emptyCopy[tab].title}</h3>
            <p className="mt-1 max-w-sm text-sm font-medium text-navy/55">{emptyCopy[tab].text}</p>
            <a
              href={emptyCopy[tab].href}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-royal px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-royal/25 transition hover:bg-royal-deep"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              {emptyCopy[tab].cta}
            </a>
          </div>
        ) : tab === "clubs" ? (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {joinedClubs.map((club) => (
              <li
                key={club.id}
                className="flex items-center gap-3 rounded-2xl border border-royal/10 bg-white p-3 transition hover:border-royal/25"
              >
                <button
                  type="button"
                  onClick={() => onOpenClub(club)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  aria-label={`View details for ${club.name}`}
                >
                  <img src={club.image} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-extrabold text-navy">{club.name}</span>
                    <span className="mt-0.5 block text-[11px] font-bold text-navy/55">{club.meets}</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onLeaveClub(club.id)}
                  aria-label={`Leave ${club.name}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-navy/40 transition hover:bg-rose-50 hover:text-rose-500"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(tab === "registered" ? registeredEvents : interestedEvents).map((event) => renderEventRow(event, tab))}
          </ul>
        )}
      </div>
    </section>
  );
}
