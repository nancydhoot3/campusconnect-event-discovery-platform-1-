"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryBar, { type CategoryFilter } from "@/components/CategoryBar";
import FeaturedEvents from "@/components/FeaturedEvents";
import ExploreSection, { type SortMode } from "@/components/ExploreSection";
import ClubsSection from "@/components/ClubsSection";
import ClubModal from "@/components/ClubModal";
import EventModal from "@/components/EventModal";
import FresherSection from "@/components/FresherSection";
import MyActivities from "@/components/MyActivities";
import Footer from "@/components/Footer";
import Toasts, { type ToastItem } from "@/components/Toasts";
import { EVENTS, CLUBS, type CampusEvent, type Club } from "@/data/campus";

const STORAGE_KEYS = {
  interested: "campusconnect:interested",
  registered: "campusconnect:registered",
  clubs: "campusconnect:clubs",
};

function readStored(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [sort, setSort] = useState<SortMode>("upcoming");
  const [interested, setInterested] = useState<string[]>([]);
  const [registered, setRegistered] = useState<string[]>([]);
  const [joined, setJoined] = useState<string[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<CampusEvent | null>(null);
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const toastId = useRef(0);

  /* Load persisted state once on mount */
  useEffect(() => {
    setInterested(readStored(STORAGE_KEYS.interested));
    setRegistered(readStored(STORAGE_KEYS.registered));
    setJoined(readStored(STORAGE_KEYS.clubs));
    setHydrated(true);
  }, []);

  /* Persist changes */
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.interested, JSON.stringify(interested));
    } catch {
      /* storage unavailable — demo still works in-memory */
    }
  }, [interested, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.registered, JSON.stringify(registered));
    } catch {
      /* ignore */
    }
  }, [registered, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.clubs, JSON.stringify(joined));
    } catch {
      /* ignore */
    }
  }, [joined, hydrated]);

  const pushToast = useCallback((title: string, message: string, kind: ToastItem["kind"]) => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev.slice(-2), { id, title, message, kind }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /* ---------- Actions ---------- */

  const toggleInterested = useCallback(
    (id: string) => {
      const event = EVENTS.find((e) => e.id === id);
      setInterested((prev) => {
        const exists = prev.includes(id);
        if (!exists && event) {
          pushToast("Added to Interested", `“${event.title}” is saved in My Activities.`, "heart");
        }
        return exists ? prev.filter((v) => v !== id) : [...prev, id];
      });
    },
    [pushToast]
  );

  const register = useCallback(
    (id: string) => {
      const event = EVENTS.find((e) => e.id === id);
      setRegistered((prev) => {
        if (prev.includes(id)) return prev;
        if (event) {
          pushToast(
            "Demo registration confirmed",
            `Your spot for “${event.title}” is saved on this device. In the real launch, your college portal would confirm instantly.`,
            "success"
          );
        }
        return [...prev, id];
      });
      setInterested((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    [pushToast]
  );

  const toggleClub = useCallback(
    (id: string) => {
      const club = CLUBS.find((c) => c.id === id);
      setJoined((prev) => {
        const exists = prev.includes(id);
        if (!exists && club) {
          pushToast("Welcome to the club!", `You joined ${club.name}. Weekly meetups are in My Activities.`, "sparkle");
        }
        return exists ? prev.filter((v) => v !== id) : [...prev, id];
      });
    },
    [pushToast]
  );

  const unregister = useCallback(
    (id: string) => {
      const event = EVENTS.find((e) => e.id === id);
      setRegistered((prev) => prev.filter((v) => v !== id));
      if (event) pushToast("Registration removed", `“${event.title}” was removed from your registrations.`, "info");
    },
    [pushToast]
  );

  const uninterest = useCallback(
    (id: string) => {
      const event = EVENTS.find((e) => e.id === id);
      setInterested((prev) => prev.filter((v) => v !== id));
      if (event) pushToast("Removed from Interested", `“${event.title}” was removed from your saved events.`, "info");
    },
    [pushToast]
  );

  const leaveClub = useCallback(
    (id: string) => {
      const club = CLUBS.find((c) => c.id === id);
      setJoined((prev) => prev.filter((v) => v !== id));
      if (club) pushToast("Left the club", `You left ${club.name}. You can rejoin anytime.`, "info");
    },
    [pushToast]
  );

  /* ---------- Search / filter / sort ---------- */

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = EVENTS.filter((event) => {
      if (category !== "All" && event.category !== category) return false;
      if (!q) return true;
      const haystack = [
        event.title,
        event.club,
        event.category,
        event.venue,
        event.short,
        ...event.tags,
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
    return [...list].sort((a, b) =>
      sort === "popular" ? b.interested - a.interested : a.ts - b.ts
    );
  }, [query, category, sort]);

  const scrollToExplore = useCallback(() => {
    document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleHeroSearch = useCallback(
    (q: string) => {
      setQuery(q);
      scrollToExplore();
      if (q) {
        const matches = EVENTS.filter((e) =>
          [e.title, e.club, e.category, ...e.tags].join(" ").toLowerCase().includes(q.toLowerCase())
        ).length;
        pushToast(
          "Search applied",
          matches > 0
            ? `Found ${matches} event${matches === 1 ? "" : "s"} matching “${q}”.`
            : `No events matched “${q}” — try another keyword.`,
          "sparkle"
        );
      }
    },
    [pushToast, scrollToExplore]
  );

  const handleCategory = useCallback(
    (cat: CategoryFilter) => {
      setCategory(cat);
      scrollToExplore();
    },
    [scrollToExplore]
  );

  const handleNavbarSearch = useCallback(() => {
    scrollToExplore();
    window.setTimeout(() => {
      document.getElementById("explore-search")?.focus({ preventScroll: true });
    }, 500);
  }, [scrollToExplore]);

  const resetFilters = useCallback(() => {
    setQuery("");
    setCategory("All");
    setSort("upcoming");
  }, []);

  const openEvent = useCallback((id: string) => {
    const event = EVENTS.find((e) => e.id === id);
    if (event) setSelectedEvent(event);
  }, []);

  const activityCount = registered.length + interested.length + joined.length;

  return (
    <div className="min-h-screen">
      <Navbar activityCount={activityCount} onSearchClick={handleNavbarSearch} />

      <main>
        <Hero onSearch={handleHeroSearch} onOpenEvent={openEvent} />

        <CategoryBar active={category} onSelect={handleCategory} />

        <FeaturedEvents onOpen={openEvent} />

        <ExploreSection
          query={query}
          onQueryChange={setQuery}
          sort={sort}
          onSortChange={setSort}
          events={filteredEvents}
          totalCount={EVENTS.length}
          interested={interested}
          registered={registered}
          onToggleInterested={toggleInterested}
          onRegister={register}
          onOpen={openEvent}
          onReset={resetFilters}
        />

        <ClubsSection joined={joined} onToggleJoin={toggleClub} onOpen={setSelectedClub} />

        <FresherSection />

        <MyActivities
          registered={registered}
          interested={interested}
          joined={joined}
          onUnregister={unregister}
          onUninterest={uninterest}
          onLeaveClub={leaveClub}
          onOpenEvent={openEvent}
          onOpenClub={setSelectedClub}
        />
      </main>

      <Footer />

      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          isInterested={interested.includes(selectedEvent.id)}
          isRegistered={registered.includes(selectedEvent.id)}
          onClose={() => setSelectedEvent(null)}
          onToggleInterested={toggleInterested}
          onRegister={register}
        />
      )}

      {selectedClub && (
        <ClubModal
          club={selectedClub}
          isJoined={joined.includes(selectedClub.id)}
          onClose={() => setSelectedClub(null)}
          onToggleJoin={toggleClub}
        />
      )}

      <Toasts toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
