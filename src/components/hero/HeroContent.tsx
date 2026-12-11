"use client";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, MousePointer2, Orbit } from "lucide-react";
import { useStadium } from "@/store/stadiumStore";
import { scrollToId } from "@/hooks/useSmoothScroll";
import { STANDS, VENUE, gbp } from "@/data/stadium";

const LINES = ["YOUR GAME.", "YOUR SEAT.", "YOUR EXPERIENCE."];
const ease = [0.22, 1, 0.36, 1] as const;

export function HeroContent() {
  const exploring = useStadium((s) => s.exploring);
  const explore = useStadium((s) => s.explore);
  const minPrice = Math.min(...STANDS.map((s) => s.priceFrom));

  return (
    <AnimatePresence>
      {!exploring && (
        <motion.div
          key="hero"
          exit={{ opacity: 0, x: -40, transition: { duration: 0.4, ease } }}
          className="pointer-events-auto w-full max-w-[560px]"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease }}
            className="label flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_#00c8ff]" />
            {VENUE.name} · London · T20 Nights
          </motion.p>
          <h1 className="mt-5 font-display text-[40px] font-bold leading-[0.95] tracking-[-0.02em] sm:text-6xl xl:text-[84px]">
            {LINES.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 1 ? "bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent" : ""}`}
                  initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.35 + i * 0.12, ease }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.85, ease }}
            className="mt-5 max-w-[460px] text-[15px] leading-relaxed text-white/75 sm:text-lg"
          >
            Step inside the stadium before you even arrive. Explore every angle, discover your perfect view and experience the game differently.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1, ease }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <button className="btn btn-primary !min-h-[52px] !px-6" onClick={() => explore()}>
              <Orbit className="h-4 w-4" />Explore Stadium
            </button>
            <button className="btn btn-ghost !min-h-[52px] !px-6" onClick={() => scrollToId("matches")}>
              Discover Matches<ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
          <motion.dl
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.25 }}
            className="mt-10 hidden gap-8 border-t border-white/10 pt-5 sm:flex"
          >
            {[["Stands", "4"], ["Capacity", VENUE.capacity.toLocaleString("en-GB")], ["Seats from", gbp(minPrice)]].map(([k, v]) => (
              <div key={k}><dt className="label">{k}</dt><dd className="mt-1 font-display text-xl font-semibold">{v}</dd></div>
            ))}
          </motion.dl>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
            className="mt-5 hidden items-center gap-2 text-xs text-muted [@media(hover:hover)_and_(min-width:768px)]:flex"
          >
            <MousePointer2 className="h-3.5 w-3.5 text-accent" />Hover a stand to see prices · drag to look around · demo data
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
