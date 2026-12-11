"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogIn, Menu, Orbit, X } from "lucide-react";
import { Logo } from "@/components/ui/Icons";
import { useStadium } from "@/store/stadiumStore";
import { scrollToId } from "@/hooks/useSmoothScroll";

const LINKS = [
  { label: "Home", target: "top" },
  { label: "Matches", target: "matches" },
  { label: "Stadiums", target: "explore" },
  { label: "About", target: "features" },
];

export function Navbar() {
  const exploring = useStadium((s) => s.exploring);
  const explore = useStadium((s) => s.explore);
  const exitExplore = useStadium((s) => s.exitExplore);
  const [open, setOpen] = useState(false);

  const nav = (target: string) => {
    setOpen(false);
    if (target === "explore") return explore();
    if (exploring) exitExplore();
    requestAnimationFrame(() => scrollToId(target));
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-3 top-3 z-40 md:inset-x-6 md:top-5">
      <div className="glass mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl !bg-[rgba(8,13,26,0.55)] pl-5 pr-2.5">
        <a href="#top" onClick={(e) => { e.preventDefault(); nav("top"); }} aria-label="STADIUMX home"><Logo /></a>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <button key={l.label} onClick={() => nav(l.target)}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-white">
              {l.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button className="btn btn-primary !hidden !min-h-[40px] sm:!inline-flex" onClick={() => (exploring ? exitExplore() : explore())}>
            <Orbit className="h-4 w-4" />{exploring ? "Exit 3D view" : "Explore Stadium"}
          </button>
          <button className="btn btn-ghost !hidden !min-h-[40px] md:!inline-flex" title="Sign in (demo — not functional)">
            <LogIn className="h-4 w-4" />Sign In
          </button>
          <button className="grid h-11 w-11 place-items-center rounded-full text-white lg:hidden" aria-label="Open menu"
            aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[rgba(5,8,18,0.96)] backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-16 items-center justify-between px-6 pt-3">
              <Logo />
              <button autoFocus className="grid h-11 w-11 place-items-center rounded-full border border-white/10" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-10 flex flex-col px-6">
              {LINKS.map((l, i) => (
                <motion.button key={l.label} onClick={() => nav(l.target)}
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.05 }}
                  className="border-b border-white/5 py-5 text-left font-display text-3xl font-bold uppercase tracking-wide">
                  {l.label}
                </motion.button>
              ))}
            </nav>
            <div className="mt-10 grid gap-3 px-6">
              <button className="btn btn-primary" onClick={() => nav("explore")}><Orbit className="h-4 w-4" />Explore Stadium</button>
              <button className="btn btn-ghost" title="Demo — not functional"><LogIn className="h-4 w-4" />Sign In</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
