"use client";

import { useState } from "react";
import { Search, Compass, Users, CalendarDays, Sparkles, ArrowRight, TrendingUp } from "lucide-react";
import { Sparkle, TicketSticker, IdCardSticker, Wristband, StickyNote, StarBurst } from "./Decor";
import { EVENTS, CLUBS, formatCount } from "@/data/campus";

export default function Hero({
  onSearch,
  onOpenEvent,
}: {
  onSearch: (query: string) => void;
  onOpenEvent: (id: string) => void;
}) {
  const [value, setValue] = useState("");
  const featured = EVENTS.find((e) => e.id === "tech-fest") ?? EVENTS[0];
  const second = EVENTS.find((e) => e.id === "cultural-night") ?? EVENTS[1];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <section id="home" className="relative overflow-hidden scroll-mt-24">
      {/* Background decoration */}
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-lilac/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-blush/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-butter/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-16">
        {/* Copy */}
        <div className="animate-fade-up">
          <div className="inline-flex -rotate-1 items-center gap-2 rounded-full border border-royal/20 bg-white px-4 py-1.5 shadow-sm">
            <Sparkles className="h-4 w-4 text-royal" aria-hidden="true" />
            <span className="font-hand text-lg leading-none text-royal">Hey, Freshers! There&apos;s so much happening around you.</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.6rem]">
            Your Campus.
            <br />
            Your Community.
            <br />
            <span className="relative inline-block text-royal">
              Your Events.
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 220 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 9C60 3 160 3 217 8"
                  stroke="#fb923c"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base font-medium leading-relaxed text-navy/70 sm:text-lg">
            New here? Your next favourite college experience starts right here. Every club, fest,
            workshop and competition on campus — finally in one beautiful place.
          </p>

          {/* Search */}
          <form
            onSubmit={submit}
            className="mt-8 flex max-w-xl items-center gap-2 rounded-full border border-royal/15 bg-white p-1.5 shadow-lg shadow-royal/10 transition focus-within:border-royal/50 focus-within:ring-4 focus-within:ring-violet-soft"
            role="search"
          >
            <Search className="ml-3 h-5 w-5 shrink-0 text-navy/40" aria-hidden="true" />
            <label htmlFor="hero-search" className="sr-only">
              Search events, clubs or categories
            </label>
            <input
              id="hero-search"
              type="search"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Search events, clubs, workshops…"
              className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-navy outline-none placeholder:text-navy/40"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-royal px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-royal-deep active:scale-95"
            >
              Search
            </button>
          </form>
          <p className="mt-2.5 pl-2 text-xs font-semibold text-navy/45">
            Try “hackathon”, “dance”, “workshop” or a club name like “Robotics”.
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#explore"
              className="group inline-flex items-center gap-2 rounded-full bg-royal px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-royal/30 transition hover:-translate-y-0.5 hover:bg-royal-deep"
            >
              <Compass className="h-4.5 w-4.5" aria-hidden="true" />
              Explore Events
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#clubs"
              className="inline-flex items-center gap-2 rounded-full border-2 border-royal/25 bg-white px-6 py-3.5 text-sm font-extrabold text-royal transition hover:-translate-y-0.5 hover:border-royal hover:bg-violet-soft"
            >
              <Users className="h-4.5 w-4.5" aria-hidden="true" />
              Discover Clubs
            </a>
          </div>

          {/* Stats */}
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="sr-only">Events this semester</dt>
              <dd className="text-2xl font-extrabold text-navy">{EVENTS.length}+</dd>
              <dd className="text-xs font-bold uppercase tracking-wide text-navy/50">Events this semester</dd>
            </div>
            <div>
              <dt className="sr-only">Student clubs</dt>
              <dd className="text-2xl font-extrabold text-navy">{CLUBS.length}</dd>
              <dd className="text-xs font-bold uppercase tracking-wide text-navy/50">Student clubs</dd>
            </div>
            <div>
              <dt className="sr-only">Students already exploring</dt>
              <dd className="text-2xl font-extrabold text-navy">12k+</dd>
              <dd className="text-xs font-bold uppercase tracking-wide text-navy/50">Students exploring</dd>
            </div>
          </dl>
        </div>

        {/* Poster collage */}
        <div className="relative mx-auto w-full max-w-lg animate-fade-up lg:max-w-none" style={{ animationDelay: "0.15s" }}>
          <div className="relative">
            {/* Main poster */}
            <button
              type="button"
              onClick={() => onOpenEvent(featured.id)}
              className="group relative block w-full overflow-hidden rounded-[2rem] border-4 border-white text-left shadow-2xl shadow-royal/30 transition duration-300 hover:-translate-y-1.5 hover:rotate-[-0.5deg]"
              aria-label={`View details for ${featured.title}`}
            >
              <img
                src={featured.image}
                alt={featured.imageAlt}
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-apricot px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white shadow">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                Trending on Campus
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="font-hand text-2xl text-butter">Featured event</p>
                <h2 className="text-xl font-extrabold leading-tight text-white sm:text-2xl">{featured.title}</h2>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-white/80">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {featured.dateLabel}
                  </span>
                  <span>{featured.venue}</span>
                </p>
              </div>
            </button>

            {/* Second mini poster */}
            <button
              type="button"
              onClick={() => onOpenEvent(second.id)}
              className="group absolute -bottom-8 -left-3 w-40 overflow-hidden rounded-3xl border-4 border-white text-left shadow-xl shadow-royal/25 transition duration-300 hover:-translate-y-1 sm:-left-8 sm:w-48"
              aria-label={`View details for ${second.title}`}
            >
              <img
                src={second.image}
                alt={second.imageAlt}
                className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
              <p className="absolute bottom-2.5 left-3 right-3 text-xs font-extrabold leading-tight text-white">
                {second.title}
              </p>
            </button>

            {/* Stickers */}
            <div className="absolute -right-2 -top-6 rotate-6 animate-float sm:-right-6" aria-hidden="true">
              <TicketSticker />
            </div>
            <div className="absolute -left-2 top-8 -rotate-6 animate-float-slow sm:-left-10" aria-hidden="true">
              <IdCardSticker />
            </div>
            <div className="absolute -bottom-6 right-6 rotate-3 animate-float" style={{ animationDelay: "1.2s" }} aria-hidden="true">
              <Wristband />
            </div>
            <div className="absolute -top-8 left-1/4 -rotate-3 animate-wiggle" aria-hidden="true">
              <StickyNote text="Don't miss out!" tone="butter" />
            </div>
            <StarBurst text="Limited Seats!" className="absolute -right-4 bottom-16 rotate-12 animate-float-slow sm:-right-8" tone="text-apricot" />
            <Sparkle className="absolute -top-4 right-1/3 h-6 w-6 animate-float text-royal/60" />
            <Sparkle className="absolute bottom-24 -left-4 h-4 w-4 animate-float-slow text-apricot" />
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="relative border-y border-royal/10 bg-white/70 py-3 backdrop-blur" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 pr-10">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex items-center gap-10">
              {[
                "Tech Fest 2027",
                "Cultural Night",
                "Design Week",
                "Sports Mania",
                "Code Sprint Hackathon",
                "AI Workshop",
                "Battle of Bands",
                "Photo Walk",
              ].map((label) => (
                <span key={`${dup}-${label}`} className="flex items-center gap-10 text-xs font-extrabold uppercase tracking-[0.2em] text-royal/60">
                  {label}
                  <Sparkle className="h-3.5 w-3.5 text-apricot" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
