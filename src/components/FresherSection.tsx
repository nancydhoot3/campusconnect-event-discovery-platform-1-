"use client";

import { useState } from "react";
import {
  Compass,
  Heart,
  PartyPopper,
  ChevronDown,
  HelpCircle,
  CalendarCheck2,
  Trophy,
  Wrench,
  Ticket,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { StickyNote, Sparkle } from "./Decor";

const GUIDES = [
  {
    icon: HelpCircle,
    question: "Not sure which club to join?",
    answer:
      "Start with what you already enjoy. Love building things? Try Coding or Robotics. Love performing? Dance and Music clubs welcome total beginners. Love capturing moments? Photography. Join 2–3 clubs in your first month — you can always leave one later. Nobody will judge you for exploring.",
  },
  {
    icon: CalendarCheck2,
    question: "How do college events work?",
    answer:
      "Most events are free and open to all students. You register here on CampusConnect, show up at the venue, and enjoy. Some big events (like Cultural Night) give wristbands at the club desk — keep an eye on the event page for details. Arrive 15 minutes early and you will always find a friendly face from the organising club.",
  },
  {
    icon: Trophy,
    question: "How do I participate in competitions?",
    answer:
      "Competitions like hackathons, dance battles and cricket leagues have team entries. Most allow first-years — in fact, many have beginner tracks. Form a team with friends from your class, or join the club's open team pool. The club will guide you through practice sessions before the big day.",
  },
  {
    icon: Wrench,
    question: "Where can I find workshops?",
    answer:
      "Filter events by the Workshops category at the top of the Explore section. Workshops are hands-on sessions (AI, UI/UX, music production and more) where you learn by doing and usually get a certificate. They are the fastest way to pick up a skill and meet seniors who know the field.",
  },
  {
    icon: Ticket,
    question: "How do I register for my first event?",
    answer:
      "Find an event you like, tap Register Now, and you are done — your spot is saved in My Activities. In this demo, registrations are saved on your device. In the real launch, you would get an instant confirmation from your college portal. No forms, no queues, no missing out.",
  },
];

const STEPS = [
  {
    icon: Compass,
    title: "Explore & Search",
    text: "Browse categories or search for anything — a club, a workshop, a competition. Everything on campus is in one place.",
  },
  {
    icon: Heart,
    title: "Mark & Register",
    text: "Tap Interested to save events you like, and Register Now to book your spot. It takes two seconds.",
  },
  {
    icon: PartyPopper,
    title: "Show Up & Belong",
    text: "Walk in, say hi to the club team, and enjoy. Your first event is where your college story begins.",
  },
];

export default function FresherSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-label="Guide for first year students" className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-royal-deep via-royal to-grape p-6 text-white sm:p-10 lg:p-12">
        {/* Decorations */}
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <Sparkle className="absolute right-8 top-8 h-6 w-6 animate-float text-butter" />
        <Sparkle className="absolute bottom-10 left-6 h-4 w-4 animate-float-slow text-blush" />
        <div className="absolute -right-3 top-24 hidden rotate-6 animate-float lg:block" aria-hidden="true">
          <StickyNote text="You got this!" tone="butter" />
        </div>

        <div className="relative grid gap-12 lg:grid-cols-2">
          {/* Left: heading + steps */}
          <div>
            <p className="font-hand text-3xl text-butter">First Year? Start Here!</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              New to Campus?
              <br />
              <span className="text-lilac">Three easy steps.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-white/75 sm:text-base">
              College can feel big and confusing at first — so many clubs, so many events, so many
              WhatsApp groups. CampusConnect puts it all in one place. Here is how to get started.
            </p>

            <ol className="mt-8 space-y-4">
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4 rounded-3xl bg-white/10 p-4 backdrop-blur transition hover:bg-white/15">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-royal">
                    <step.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="flex items-center gap-2 text-sm font-extrabold">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-apricot text-[11px] text-white">
                        {i + 1}
                      </span>
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-white/70">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <a
              href="#explore"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-royal shadow-lg transition hover:-translate-y-0.5"
            >
              Start exploring now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          {/* Right: accordion guides */}
          <div>
            <h3 className="text-lg font-extrabold">Questions every fresher asks</h3>
            <div className="mt-4 space-y-3">
              {GUIDES.map((guide, i) => {
                const isOpen = openIndex === i;
                return (
                  <div
                    key={guide.question}
                    className={cn(
                      "overflow-hidden rounded-3xl border transition",
                      isOpen ? "border-white/30 bg-white text-navy" : "border-white/15 bg-white/10 backdrop-blur"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-3 p-4 text-left"
                    >
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl",
                          isOpen ? "bg-violet-soft text-royal" : "bg-white/15 text-white"
                        )}
                      >
                        <guide.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className={cn("flex-1 text-sm font-extrabold", isOpen ? "text-navy" : "text-white")}>
                        {guide.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 transition-transform duration-300",
                          isOpen ? "rotate-180 text-royal" : "text-white/60"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={cn(
                        "grid transition-all duration-300",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-4 pb-5 pl-[4.25rem] pr-6 text-sm font-medium leading-relaxed text-navy/70">
                          {guide.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
