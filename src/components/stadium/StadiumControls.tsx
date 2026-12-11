"use client";
import { motion } from "motion/react";
import { Armchair, Compass, Goal, LayoutGrid, LogOut, Plane, RotateCcw, ZoomIn, ZoomOut, type LucideIcon } from "lucide-react";
import { DOCK_VIEWS, viewById } from "@/data/stadium";
import { cameraBridge, useStadium } from "@/store/stadiumStore";
import type { ViewId } from "@/types/stadium";

const ICONS: Partial<Record<ViewId, LucideIcon>> = { aerial: Plane, top: LayoutGrid, interior: Armchair, pitch: Goal };

export function StadiumControls() {
  const view = useStadium((s) => s.view);
  const go = useStadium((s) => s.go);
  const exit = useStadium((s) => s.exitExplore);

  const iconBtn = "grid h-11 w-11 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      className="fixed inset-x-3 bottom-3 z-30 flex items-center gap-2 md:inset-x-auto md:bottom-6 md:left-1/2 md:-translate-x-1/2"
    >
      <nav aria-label="Camera presets"
        className="glass flex min-w-0 flex-1 items-center gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]">
        {DOCK_VIEWS.map((id) => {
          const Icon = ICONS[id] ?? Compass;
          const active = view === id;
          return (
            <button key={id} data-view-btn={id} aria-pressed={active} onClick={() => go(id)}
              className={`flex h-11 shrink-0 items-center gap-2 rounded-full px-3.5 text-[13px] font-semibold transition-colors ${active ? "bg-accent text-[#04101c]" : "text-white/80 hover:bg-white/10 hover:text-white"}`}>
              <Icon className="h-4 w-4" aria-hidden />
              <span>{viewById(id).label}</span>
            </button>
          );
        })}
      </nav>
      <div className="glass hidden items-center gap-0.5 rounded-full p-1.5 sm:flex">
        <button className={iconBtn} aria-label="Zoom in" onClick={() => cameraBridge.zoom(18)}><ZoomIn className="h-4 w-4" /></button>
        <button className={iconBtn} aria-label="Zoom out" onClick={() => cameraBridge.zoom(-18)}><ZoomOut className="h-4 w-4" /></button>
        <button className={iconBtn} aria-label="Reset camera" onClick={() => go(view)}><RotateCcw className="h-4 w-4" /></button>
      </div>
      <button onClick={exit} className="glass flex h-14 shrink-0 items-center gap-2 rounded-full px-4 text-[13px] font-semibold text-white/90 hover:text-white" aria-label="Exit stadium exploration">
        <LogOut className="h-4 w-4" /><span className="hidden md:inline">Exit</span>
      </button>
    </motion.div>
  );
}
