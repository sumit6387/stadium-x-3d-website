"use client";
import { motion } from "motion/react";
import { Orbit } from "lucide-react";
import { useStadium } from "@/store/stadiumStore";

export function FinalCTA() {
  const explore = useStadium((s) => s.explore);
  return (
    <section id="cta" data-view="wide" aria-labelledby="cta-title"
      className="pointer-events-auto relative flex min-h-[88svh] items-center justify-center overflow-hidden px-5 py-28 text-center">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_55%,rgba(5,8,18,0.5),rgba(5,8,18,0.88))]" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg/70 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg2 to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-4xl"
      >
        <p className="label">Ashbourne Park · London</p>
        <h2 id="cta-title" className="mt-5 font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-[88px] [text-shadow:0_4px_40px_rgba(0,0,0,0.6)]">
          THE BEST SEAT IS <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text text-transparent">WAITING</span> FOR YOU.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-lg text-white/80">Step into a new dimension of stadium experiences.</p>
        <button className="btn btn-primary mt-10 !min-h-[56px] !px-8 !text-[15px] !tracking-[0.08em]" onClick={() => explore()}>
          <Orbit className="h-5 w-5" />EXPLORE THE STADIUM
        </button>
      </motion.div>
    </section>
  );
}
