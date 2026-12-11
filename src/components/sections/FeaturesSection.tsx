"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";

const FEATURES: { title: string; body: string; art: ReactNode }[] = [
  {
    title: "Explore in 3D",
    body: "Experience every corner of the stadium in an immersive environment.",
    art: (
      <svg viewBox="0 0 160 110" className="h-full w-full" aria-hidden>
        <g className="origin-center animate-[spin_24s_linear_infinite]" style={{ transformBox: "fill-box" }}>
          <ellipse cx="80" cy="55" rx="66" ry="22" fill="none" stroke="#00C8FF" strokeOpacity=".5" strokeDasharray="3 5" />
        </g>
        <ellipse cx="80" cy="58" rx="48" ry="17" fill="#0e2a44" stroke="#247BFF" strokeOpacity=".7" />
        <ellipse cx="80" cy="54" rx="48" ry="17" fill="#11365a" stroke="#00C8FF" strokeOpacity=".9" />
        <ellipse cx="80" cy="54" rx="28" ry="9" fill="#1f7a34" />
        <rect x="78.5" y="50" width="3" height="8" fill="#cbb98a" />
        <circle cx="146" cy="55" r="3.5" fill="#00C8FF" className="animate-pulse" />
      </svg>
    ),
  },
  {
    title: "Find Your Perfect View",
    body: "Explore seating areas and discover the best perspective.",
    art: (
      <svg viewBox="0 0 160 110" className="h-full w-full" aria-hidden>
        {Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, c) => (
          <rect key={`${r}-${c}`} x={26 + c * 12 + r * 2} y={22 + r * 13} width="9" height="8" rx="2"
            fill={r === 2 && c === 4 ? "#00C8FF" : "#1d6f9e"} opacity={r === 2 && c === 4 ? 1 : 0.55 + r * 0.08} />
        )))}
        <path d="M82 52 L80 104" stroke="#00C8FF" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="80" cy="104" r="3" fill="#00C8FF" />
      </svg>
    ),
  },
  {
    title: "Experience Every Moment",
    body: "Discover a completely new way to experience live sports.",
    art: (
      <svg viewBox="0 0 160 110" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bfe6ff" stopOpacity=".5" /><stop offset="1" stopColor="#bfe6ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[34, 126].map((x) => (
          <g key={x}>
            <path d={`M${x - 7} 18 L${x + 7} 18 L${x > 80 ? 60 : 100} 100 L${x > 80 ? 30 : 70} 100 Z`} fill="url(#beam)" className="animate-pulse" />
            <rect x={x - 9} y="10" width="18" height="9" rx="2" fill="#e8f4ff" />
            <rect x={x - 1} y="19" width="2" height="81" fill="#2a3550" />
          </g>
        ))}
        <rect x="20" y="98" width="120" height="4" rx="2" fill="#1f7a34" />
      </svg>
    ),
  },
];

export function FeaturesSection() {
  return (
    <section id="features" data-view="pitch" aria-labelledby="features-title" className="pointer-events-auto relative px-5 py-28 md:px-10 md:py-36">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg/60 via-bg/55 to-bg/50" />
      <div className="relative mx-auto max-w-7xl">
        <p className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Stadium experience</p>
        <h2 id="features-title" className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight md:text-6xl">SEE IT BEFORE YOU SIT IN IT</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, rotateX: 4, rotateY: i === 0 ? 4 : i === 2 ? -4 : 0 }}
              style={{ transformPerspective: 900 }}
              className="group rounded-2xl border border-white/8 bg-[rgba(11,18,32,0.82)] p-6 backdrop-blur-md transition-[border-color,box-shadow] hover:border-accent/50 hover:shadow-[0_20px_60px_-20px_rgba(0,200,255,0.35)]"
            >
              <div className="relative h-40 overflow-hidden rounded-xl border border-white/5 bg-[radial-gradient(80%_80%_at_50%_30%,rgba(0,200,255,0.12),transparent)]">
                {f.art}
              </div>
              <p className="label mt-6">0{i + 1}</p>
              <h3 className="mt-2 font-display text-2xl font-bold">{f.title}</h3>
              <p className="mt-2 text-white/70">{f.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
