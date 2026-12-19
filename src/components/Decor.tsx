import { cn } from "@/lib/cn";

/** Small four-point sparkle star */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cn("h-5 w-5", className)} aria-hidden="true">
      <path d="M12 0c.9 6.6 2.4 9.9 12 12-9.6 2.1-11.1 5.4-12 12-.9-6.6-2.4-9.9-12-12C9.6 9.9 11.1 6.6 12 0z" />
    </svg>
  );
}

/** Event ticket sticker */
export function TicketSticker({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "sticker-shadow relative w-36 rounded-xl border-2 border-dashed border-royal/40 bg-white px-3 py-2.5",
        className
      )}
      aria-hidden="true"
    >
      <div className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-ivory" />
      <div className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-ivory" />
      <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-royal">Admit One</p>
      <p className="font-hand text-xl leading-none text-navy">Cultural Night</p>
      <div className="mt-1.5 flex items-end justify-between">
        <p className="text-[9px] font-bold text-navy/60">22 JAN · 5:30 PM</p>
        <div className="flex h-4 items-end gap-[2px]">
          {[3, 1, 2, 1, 3, 2, 1, 3].map((w, i) => (
            <span key={i} className="bg-navy/70" style={{ width: w, height: 14 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Campus ID card sticker */
export function IdCardSticker({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "sticker-shadow w-32 overflow-hidden rounded-xl bg-gradient-to-br from-royal to-grape text-white",
        className
      )}
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 bg-white/15 px-2.5 py-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-butter" />
        <p className="text-[8px] font-extrabold uppercase tracking-[0.16em]">Campus ID</p>
      </div>
      <div className="flex items-center gap-2 px-2.5 py-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/25 text-[11px] font-extrabold">
          AS
        </div>
        <div>
          <p className="text-[10px] font-bold leading-tight">Aarav Sharma</p>
          <p className="text-[8px] text-white/70">B.Tech CSE · 2029</p>
        </div>
      </div>
      <div className="mx-2.5 mb-2.5 flex h-3 items-end gap-[2px]">
        {[2, 1, 3, 1, 2, 3, 1, 2, 1, 3, 2, 1].map((w, i) => (
          <span key={i} className="bg-white/80" style={{ width: w, height: 12 }} />
        ))}
      </div>
    </div>
  );
}

/** Concert wristband sticker */
export function Wristband({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "sticker-shadow flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400 px-3 py-1.5",
        className
      )}
      aria-hidden="true"
    >
      <span className="h-2 w-2 rounded-full bg-white/80" />
      <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-white">VIP · All Access</p>
      <span className="h-2 w-2 rounded-full bg-white/80" />
    </div>
  );
}

/** Sticky note with handwritten text */
export function StickyNote({
  text,
  className,
  tone = "butter",
}: {
  text: string;
  className?: string;
  tone?: "butter" | "blush" | "peach" | "mint";
}) {
  const tones: Record<string, string> = {
    butter: "bg-butter text-navy",
    blush: "bg-blush text-navy",
    peach: "bg-peach text-navy",
    mint: "bg-mint text-navy",
  };
  return (
    <div
      className={cn(
        "sticker-shadow relative w-28 rounded-sm p-2.5 pt-3",
        tones[tone],
        className
      )}
      aria-hidden="true"
    >
      <span className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-2 rounded-[2px] bg-white/50 backdrop-blur-[1px]" />
      <p className="font-hand text-lg leading-tight">{text}</p>
    </div>
  );
}

/** Rotated tape strip */
export function TapeStrip({ className }: { className?: string }) {
  return (
    <span
      className={cn("pointer-events-none absolute h-5 w-20 rounded-[2px] bg-white/45 backdrop-blur-[1px]", className)}
      aria-hidden="true"
    />
  );
}

/** Starburst badge */
export function StarBurst({
  text,
  className,
  tone = "bg-apricot",
}: {
  text: string;
  className?: string;
  tone?: string;
}) {
  return (
    <div className={cn("relative flex h-20 w-20 items-center justify-center", className)} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <path
          d="M50 2 L58 18 L76 10 L76 28 L94 26 L86 42 L100 50 L86 58 L94 74 L76 72 L76 90 L58 82 L50 98 L42 82 L24 90 L24 72 L6 74 L14 58 L0 50 L14 42 L6 26 L24 28 L24 10 L42 18 Z"
          className={cn("fill-current", tone)}
        />
      </svg>
      <p className="relative z-10 max-w-[64px] text-center text-[10px] font-extrabold uppercase leading-tight text-white">
        {text}
      </p>
    </div>
  );
}
