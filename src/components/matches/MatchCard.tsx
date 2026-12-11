"use client";
import { motion } from "motion/react";
import { Calendar, Clock, MapPin, Orbit } from "lucide-react";
import type { Match, Team } from "@/types/stadium";
import { VENUE, gbp } from "@/data/stadium";
import { useStadium } from "@/store/stadiumStore";

export function Crest({ team, size = 56 }: { team: Team; size?: number }) {
  const id = `c-${team.short}`;
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" role="img" aria-label={`${team.name} crest`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={team.colors[0]} />
          <stop offset="1" stopColor={team.colors[1]} />
        </linearGradient>
      </defs>
      <path d="M28 3 49 10v17c0 13-9 21-21 26C16 48 7 40 7 27V10L28 3Z" fill={`url(#${id})`} stroke="rgba(255,255,255,.35)" />
      <path d="M28 9 44 14v13c0 10-7 16-16 20-9-4-16-10-16-20V14l16-5Z" fill="none" stroke="rgba(255,255,255,.25)" />
      <text x="28" y="32" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" fontFamily="system-ui" letterSpacing="1">{team.short}</text>
    </svg>
  );
}

export function MatchCard({ match, index }: { match: Match; index: number }) {
  const explore = useStadium((s) => s.explore);
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl border border-white/8 bg-[rgba(11,18,32,0.82)] p-6 backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-[0_20px_60px_-20px_rgba(0,200,255,0.35)]"
    >
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <p className="label">{match.format}</p>
      <div className="mt-6 flex items-center justify-between gap-2">
        <div className="flex w-[40%] flex-col items-center gap-2 text-center">
          <Crest team={match.home} />
          <p className="text-sm font-semibold leading-tight">{match.home.name}</p>
          <p className="text-[10px] uppercase tracking-[0.18em] text-muted">Home</p>
        </div>
        <span className="font-display text-sm font-bold text-muted">VS</span>
        <div className="flex w-[40%] flex-col items-center gap-2 text-center">
          <Crest team={match.away} />
          <p className="text-sm font-semibold leading-tight">{match.away.name}</p>
          <p className="text-[10px] uppercase tracking-[0.18em] text-muted">Away</p>
        </div>
      </div>
      <ul className="mt-6 grid gap-2 border-t border-white/8 pt-5 text-sm text-white/80">
        <li className="flex items-center gap-2.5"><Calendar className="h-4 w-4 text-accent" />{match.date}</li>
        <li className="flex items-center gap-2.5"><Clock className="h-4 w-4 text-accent" />{match.time} local time</li>
        <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-accent" />{VENUE.name}, London</li>
      </ul>
      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-xs text-muted">Tickets from<span className="block font-display text-2xl font-semibold text-white">{gbp(match.priceFrom)}</span></p>
        <button className="btn btn-ghost group-hover:border-accent/60" onClick={() => explore()}>
          <Orbit className="h-4 w-4" />Explore Stadium
        </button>
      </div>
    </motion.article>
  );
}
