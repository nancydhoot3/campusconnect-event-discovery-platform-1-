"use client";

import { useState } from "react";
import { GraduationCap, Search, Menu, X, Bookmark } from "lucide-react";
import { cn } from "@/lib/cn";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Explore Events", href: "#explore" },
  { label: "Clubs", href: "#clubs" },
  { label: "My Activities", href: "#my-activities" },
];

export default function Navbar({
  activityCount,
  onSearchClick,
}: {
  activityCount: number;
  onSearchClick: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-royal/10 bg-ivory/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        {/* Logo */}
        <a href="#home" className="flex shrink-0 items-center gap-2.5" aria-label="CampusConnect home">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-royal to-grape text-white shadow-lg shadow-royal/30">
            <GraduationCap className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="leading-none">
            <span className="block text-lg font-extrabold tracking-tight text-navy">
              Campus<span className="text-royal">Connect</span>
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-navy/50 sm:block">
              Discover · Connect · Belong
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="ml-auto hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-bold text-navy/70 transition hover:bg-violet-soft hover:text-royal"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          {/* Search */}
          <button
            type="button"
            onClick={onSearchClick}
            aria-label="Search events and clubs"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-royal/15 bg-white text-navy/70 transition hover:border-royal/40 hover:text-royal"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Profile */}
          <a
            href="#my-activities"
            className="relative flex items-center gap-2.5 rounded-full border border-royal/15 bg-white py-1.5 pl-1.5 pr-3 transition hover:border-royal/40"
            aria-label="Your student profile and activities"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-royal to-grape text-xs font-extrabold text-white">
              AS
            </span>
            <span className="hidden text-left leading-tight sm:block">
              <span className="block text-xs font-extrabold text-navy">Aarav Sharma</span>
              <span className="block text-[10px] font-semibold text-navy/50">B.Tech CSE · 2029</span>
            </span>
            {activityCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-apricot px-1 text-[10px] font-extrabold text-white shadow">
                {activityCount}
              </span>
            )}
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-royal/15 bg-white text-navy lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-royal/10 bg-ivory transition-all duration-300 lg:hidden",
          open ? "max-h-72 opacity-100" : "max-h-0 border-t-0 opacity-0"
        )}
      >
        <div className="space-y-1 px-4 py-3">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-navy/80 transition hover:bg-violet-soft hover:text-royal"
            >
              <Bookmark className="h-4 w-4 text-royal/50" aria-hidden="true" />
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
