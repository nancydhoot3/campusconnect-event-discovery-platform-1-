"use client";

import { Users, CheckCircle2, Plus, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { CLUBS, formatCount, type Club } from "@/data/campus";
import { Sparkle } from "./Decor";

export default function ClubsSection({
  joined,
  onToggleJoin,
  onOpen,
}: {
  joined: string[];
  onToggleJoin: (id: string) => void;
  onOpen: (club: Club) => void;
}) {
  return (
    <section id="clubs" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-20 sm:px-6 lg:px-8" aria-label="Student clubs">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-hand text-2xl text-apricot">Find your people</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Join Your Club
          </h2>
        </div>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-navy/50">
          <Sparkle className="h-4 w-4 text-royal/50" aria-hidden="true" />
          {CLUBS.length} clubs · every interest covered · join in one tap
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CLUBS.map((club) => {
          const isJoined = joined.includes(club.id);
          return (
            <article
              key={club.id}
              className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-royal/10 bg-white card-shadow transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-royal/15"
            >
              <button
                type="button"
                onClick={() => onOpen(club)}
                className="relative block text-left"
                aria-label={`View details for ${club.name}`}
              >
                <img
                  src={club.image}
                  alt={club.imageAlt}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
                <span
                  className={cn(
                    "absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white shadow",
                    club.accent
                  )}
                >
                  {club.category}
                </span>
                <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition group-hover:bg-white group-hover:text-royal">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <button type="button" onClick={() => onOpen(club)} className="text-left">
                  <h3 className="text-lg font-extrabold text-navy transition group-hover:text-royal">{club.name}</h3>
                </button>
                <p className="mt-1 line-clamp-2 text-sm font-medium leading-relaxed text-navy/60">{club.tagline}</p>

                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-navy/60">
                  <Users className="h-4 w-4 text-royal/60" aria-hidden="true" />
                  {formatCount(club.members)} members
                </p>

                <div className="mt-auto pt-4">
                  {isJoined ? (
                    <button
                      type="button"
                      onClick={() => onToggleJoin(club.id)}
                      aria-pressed="true"
                      className="flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-white transition active:scale-95"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Joined — tap to leave
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggleJoin(club.id)}
                      aria-pressed="false"
                      className="flex w-full items-center justify-center gap-1.5 rounded-full bg-royal px-4 py-2.5 text-xs font-extrabold text-white shadow-md shadow-royal/25 transition hover:bg-royal-deep active:scale-95"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Join Club
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
