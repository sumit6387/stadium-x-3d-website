import { MATCHES } from "@/data/matches";
import { MatchCard } from "./MatchCard";

export function MatchSection() {
  return (
    <section id="matches" data-view="top" aria-labelledby="matches-title"
      className="pointer-events-auto relative px-5 py-28 md:px-10 md:py-36">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg via-bg/55 to-bg/45" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Fixtures · demo data</p>
            <h2 id="matches-title" className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl">UPCOMING MATCHES</h2>
          </div>
          <p className="max-w-sm text-white/70">Pick a fixture, then explore every stand before you choose where to sit.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MATCHES.map((m, i) => <MatchCard key={m.id} match={m} index={i} />)}
        </div>
      </div>
    </section>
  );
}
