"use client";
import { useEffect, useRef } from "react";
import { gbp, standById } from "@/data/stadium";
import { useStadium } from "@/store/stadiumStore";

/** Follows the cursor while a stand is hovered in 3D (mouse/pen only). */
export function StandTooltip() {
  const ref = useRef<HTMLDivElement>(null);
  const hovered = useStadium((s) => s.hoveredStand);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!ref.current) return;
      const flip = e.clientX > innerWidth - 300;
      ref.current.style.transform = `translate(${e.clientX + (flip ? -276 : 18)}px, ${e.clientY + 18}px)`;
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);

  const s = hovered ? standById(hovered) : null;
  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-50 w-[258px]">
      <div className={`glass rounded-xl px-4 py-3 shadow-[0_0_40px_rgba(0,200,255,0.18)] transition-opacity duration-150 ${s ? "opacity-100" : "opacity-0"}`}>
        {s && (
          <>
            <p className="label !text-accent">{s.alias}</p>
            <p className="font-display text-lg font-bold">{s.name}</p>
            <div className="mt-2 flex items-end justify-between text-sm">
              <span className="text-muted">from <span className="font-display text-base font-semibold text-white">{gbp(s.priceFrom)}</span></span>
              <span className="text-muted"><span className="font-display text-base font-semibold text-white">{s.available.toLocaleString("en-GB")}</span> available</span>
            </div>
            <p className="mt-2 text-[11px] text-muted">Click to explore this stand · demo data</p>
          </>
        )}
      </div>
    </div>
  );
}
