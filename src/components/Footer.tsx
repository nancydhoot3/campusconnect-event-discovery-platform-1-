import { GraduationCap, Heart, Sparkles } from "lucide-react";
import { Sparkle } from "./Decor";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-royal/10 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-2.5" aria-label="CampusConnect home">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-royal to-grape text-white shadow-lg shadow-royal/30">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-navy">
                Campus<span className="text-royal">Connect</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm font-medium leading-relaxed text-navy/60">
              Discover. Connect. Participate. Belong. Every club, fest, workshop and competition on
              campus — in one beautiful place.
            </p>
            <p className="mt-4 flex items-center gap-1.5 font-hand text-xl text-royal">
              Made for students, by students
              <Heart className="h-4 w-4 fill-rose-500 text-rose-500" aria-hidden="true" />
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-navy">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm font-semibold text-navy/60">
              <li><a href="#home" className="transition hover:text-royal">Home</a></li>
              <li><a href="#explore" className="transition hover:text-royal">Explore Events</a></li>
              <li><a href="#clubs" className="transition hover:text-royal">Clubs</a></li>
              <li><a href="#my-activities" className="transition hover:text-royal">My Activities</a></li>
            </ul>
          </nav>

          <nav aria-label="Footer categories">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-navy">Categories</h3>
            <ul className="mt-3 space-y-2 text-sm font-semibold text-navy/60">
              <li><a href="#explore" className="transition hover:text-royal">Technology</a></li>
              <li><a href="#explore" className="transition hover:text-royal">Cultural</a></li>
              <li><a href="#explore" className="transition hover:text-royal">Design</a></li>
              <li><a href="#explore" className="transition hover:text-royal">Sports</a></li>
              <li><a href="#explore" className="transition hover:text-royal">Workshops</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-dashed border-royal/15 pt-6 text-xs font-semibold text-navy/45 sm:flex-row">
          <p>© 2027 CampusConnect · Demo experience — registrations are saved on your device only.</p>
          <p className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-apricot" aria-hidden="true" />
            Your next favourite college experience starts here.
            <Sparkle className="h-3 w-3 text-royal/50" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}
