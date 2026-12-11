"use client";
import { useEffect } from "react";
import Lenis from "lenis";

let lenis: Lenis | null = null;

/** Smooth page scrolling (off under reduced motion). */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    lenis = new Lenis({ autoRaf: true, anchors: { offset: -24 }, lerp: 0.09 });
    return () => { lenis?.destroy(); lenis = null; };
  }, [enabled]);
}

export const lockScroll = (locked: boolean) => {
  if (locked) lenis?.stop(); else lenis?.start();
  document.documentElement.style.overflow = locked ? "hidden" : "";
};

export const scrollToTop = () => {
  lenis?.scrollTo(0, { immediate: true });
  window.scrollTo({ top: 0 });
};

export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -24 });
  else el.scrollIntoView({ behavior: "smooth" });
};
