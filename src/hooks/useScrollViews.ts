"use client";
import { useEffect } from "react";
import type { ViewId } from "@/types/stadium";
import { useStadium } from "@/store/stadiumStore";

/** Sections carrying data-view move the fixed stadium camera as they reach mid-screen. */
export function useScrollViews() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const v = (e.target as HTMLElement).dataset.view as ViewId;
          const s = useStadium.getState();
          if (!s.exploring && s.view !== v) s.go(v);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-view]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
