import type { Match, Team } from "@/types/stadium";

// Fictional teams and fixtures (demo data).
const KESTRELS: Team = { name: "Ashbourne Kestrels", short: "ASK", colors: ["#00c8ff", "#0b2a4a"] };
const TITANS: Team = { name: "Thames Titans", short: "THT", colors: ["#ff6b4a", "#3a0f12"] };
const FALCONS: Team = { name: "Northern Falcons", short: "NFC", colors: ["#c7ff4a", "#1f2a0c"] };
const HAWKS: Team = { name: "Harbour Hawks", short: "HBH", colors: ["#ffc94a", "#2e2208"] };

export const MATCHES: Match[] = [
  { id: "m1", home: KESTRELS, away: TITANS, date: "Fri 14 May 2027", time: "19:30", format: "T20 · Night match", priceFrom: 38 },
  { id: "m2", home: KESTRELS, away: FALCONS, date: "Sun 23 May 2027", time: "14:00", format: "T20 · Day match", priceFrom: 32 },
  { id: "m3", home: KESTRELS, away: HAWKS, date: "Sat 5 Jun 2027", time: "18:45", format: "T20 · Final group game", priceFrom: 45 },
];
