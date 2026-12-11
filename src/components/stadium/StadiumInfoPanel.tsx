"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, Info, MapPin, Users, Landmark } from "lucide-react";
import { VENUE, gbp } from "@/data/stadium";
import { useStadium } from "@/store/stadiumStore";
import { StadiumPlan } from "@/components/ui/Icons";

export function StadiumInfoPanel() {
  const selected = useStadium((s) => s.selectedStand);
  const selectStand = useStadium((s) => s.selectStand);
  const [open, setOpen] = useState(() => innerWidth >= 768);

  return (
    <motion.aside
      aria-label="Stadium information"
      initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
      className="glass fixed right-4 top-24 z-30 w-[min(340px,calc(100vw-2rem))] rounded-2xl md:right-6 md:top-28"
    >
      <button
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left md:cursor-default"
        aria-expanded={open} onClick={() => setOpen((o) => !o)}
      >
        <span>
          <span className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Venue</span>
          <span className="mt-1 block font-display text-xl font-bold tracking-wide">{VENUE.name}</span>
        </span>
        <ChevronDown className={`h-5 w-5 text-muted transition-transform md:hidden ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`${open ? "block" : "hidden"} px-5 pb-5 md:block`}>
        <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-3">
          <StadiumPlan className="h-16 w-20 shrink-0" highlight={selected} />
          <dl className="grid gap-1.5 text-[13px]">
            <div className="flex items-center gap-2 text-white/90"><MapPin className="h-3.5 w-3.5 text-accent" /><dt className="sr-only">Location</dt><dd>{VENUE.location}</dd></div>
            <div className="flex items-center gap-2 text-white/90"><Users className="h-3.5 w-3.5 text-accent" /><dt className="sr-only">Capacity</dt><dd>{VENUE.capacity.toLocaleString("en-GB")} seats</dd></div>
            <div className="flex items-center gap-2 text-white/90"><Landmark className="h-3.5 w-3.5 text-accent" /><dt className="sr-only">Type</dt><dd>{VENUE.type}</dd></div>
          </dl>
        </div>
        <p className="label mt-5 mb-2">Seating categories</p>
        <ul className="divide-y divide-white/5 text-sm">
          {VENUE.categories.map((c) => (
            <li key={c.name} className="flex items-baseline justify-between gap-3 py-2">
              <span><span className="font-medium">{c.name}</span><span className="block text-xs text-muted">{c.note}</span></span>
              <span className="whitespace-nowrap text-xs text-muted">from <span className="font-display text-sm font-semibold text-white">{gbp(c.from)}</span></span>
            </li>
          ))}
        </ul>
        <p className="label mt-4 mb-2">Stands</p>
        <div className="grid grid-cols-4 gap-1.5">
          {(["north", "east", "south", "west"] as const).map((id) => (
            <button key={id} data-stand={id} onClick={() => selectStand(id)}
              className={`min-h-[40px] rounded-lg border text-xs font-semibold capitalize transition-colors ${selected === id ? "border-accent bg-accent/15 text-white" : "border-white/10 text-white/80 hover:border-accent/60"}`}>
              {id}
            </button>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-[11px] text-muted"><Info className="h-3 w-3" />Demo data — fictional venue, prices and availability.</p>
      </div>
    </motion.aside>
  );
}
