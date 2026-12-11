"use client";
import { motion } from "motion/react";
import { Armchair, ChevronLeft, ChevronRight, Eye, ScanEye, X } from "lucide-react";
import { STANDS, gbp, standById } from "@/data/stadium";
import { useStadium } from "@/store/stadiumStore";
import type { StandId } from "@/types/stadium";

export function StandPanel({ id }: { id: StandId }) {
  const s = standById(id);
  const go = useStadium((st) => st.go);
  const seatView = useStadium((st) => st.seatView);
  const toggleSeatView = useStadium((st) => st.toggleSeatView);
  const i = STANDS.findIndex((x) => x.id === id);
  const step = (d: number) => go(STANDS[(i + d + STANDS.length) % STANDS.length].id);
  const pct = Math.round((s.available / s.capacity) * 100);

  return (
    <motion.section
      aria-label={`${s.name} details`} aria-live="polite"
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="glass fixed inset-x-3 bottom-[84px] z-30 rounded-2xl p-4 md:p-5 md:inset-x-auto md:bottom-28 md:left-6 md:w-[380px]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="label">{s.tiers}</p>
          <h2 className="mt-1 font-display text-3xl font-bold uppercase leading-none tracking-tight md:text-5xl">
            {s.id}<span className="text-accent">.</span>
          </h2>
          <p className="mt-1 text-sm text-white/80">{s.name} · {s.alias}</p>
        </div>
        <button onClick={() => go("interior")} aria-label="Close stand details"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white/70 hover:border-accent hover:text-white">
          <X className="h-4 w-4" />
        </button>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-2 md:mt-5 md:gap-3">
        <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
          <dt className="label">Tickets from</dt>
          <dd className="mt-1 font-display text-xl md:text-2xl font-semibold">{gbp(s.priceFrom)}</dd>
        </div>
        <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
          <dt className="label">Available</dt>
          <dd className="mt-1 font-display text-xl md:text-2xl font-semibold">{s.available.toLocaleString("en-GB")}</dd>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden>
            <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </dl>

      <p className="mt-4 hidden gap-2 text-sm leading-relaxed text-white/85 md:flex"><Eye className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{s.view}</p>

      <div className="mt-3 flex items-center gap-4 text-[11px] text-muted md:mt-4">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#3fe0ff]" />Available</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#0c2236] ring-1 ring-white/15" />Sold</span>
        <span className="ml-auto">Demo data · booking not available</span>
      </div>

      <button className="btn btn-primary mt-4 w-full" onClick={toggleSeatView} aria-pressed={seatView}>
        {seatView ? <><ScanEye className="h-4 w-4" />Show seat availability</> : <><Armchair className="h-4 w-4" />View from this stand</>}
      </button>
      <div className="mt-2 hidden gap-2 md:flex">
        <button className="btn btn-ghost flex-1" onClick={() => step(-1)}><ChevronLeft className="h-4 w-4" />{STANDS[(i + 3) % 4].name}</button>
        <button className="btn btn-ghost flex-1" onClick={() => step(1)}>{STANDS[(i + 1) % 4].name}<ChevronRight className="h-4 w-4" /></button>
      </div>
    </motion.section>
  );
}
