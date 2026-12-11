"use client";
import { Component, useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "motion/react";
import { useStadium } from "@/store/stadiumStore";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { lockScroll, scrollToTop, useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useScrollViews } from "@/hooks/useScrollViews";
import { StadiumInfoPanel } from "./StadiumInfoPanel";
import { StandPanel } from "./StandPanel";
import { StadiumControls } from "./StadiumControls";
import { StandTooltip } from "./StandTooltip";
import { Loader } from "./Loader";
import { Fallback } from "./Fallback";

const StadiumCanvas = dynamic(() => import("./StadiumCanvas"), { ssr: false });

class CanvasBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

const hasWebGL = () => {
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
};

/** Fixed 3D layer behind the whole page + every Explore-mode overlay. */
export function StadiumExperience() {
  const ready = useStadium((s) => s.ready);
  const exploring = useStadium((s) => s.exploring);
  const selected = useStadium((s) => s.selectedStand);
  const reduced = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => setWebgl(hasWebGL() && !location.search.includes("nowebgl")), []);
  useSmoothScroll(!reduced);
  useScrollViews();

  useEffect(() => {
    if (exploring) scrollToTop();
    document.documentElement.dataset.exploring = String(exploring);
    lockScroll(exploring);
  }, [exploring]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const s = useStadium.getState();
      if (s.selectedStand) s.go("interior");
      else if (s.exploring) s.exitExplore();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const fallback = <Fallback />;
  return (
    <>
      <div
        className="fixed inset-0 z-0 transition-opacity duration-[1400ms] ease-out"
        style={{ opacity: ready || webgl === false ? 1 : 0 }}
      >
        {webgl === true && (
          <CanvasBoundary fallback={fallback}>
            <StadiumCanvas />
          </CanvasBoundary>
        )}
        {webgl === false && fallback}
      </div>
      {webgl && !ready && <Loader />}

      <AnimatePresence>{exploring && <StadiumInfoPanel key="info" />}</AnimatePresence>
      <AnimatePresence mode="wait">{selected && <StandPanel key={selected} id={selected} />}</AnimatePresence>
      <AnimatePresence>{exploring && <StadiumControls key="dock" />}</AnimatePresence>
      <StandTooltip />
    </>
  );
}
