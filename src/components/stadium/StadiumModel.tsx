"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { useStadium, type Tier } from "@/store/stadiumStore";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { reveal } from "./materials";
import { Bowl } from "./parts/Bowl";
import { Field } from "./parts/Field";
import { Masts } from "./parts/Masts";
import { Scoreboards } from "./parts/Scoreboards";
import { City } from "./parts/City";

export function StadiumModel({ tier }: { tier: Tier }) {
  const ready = useStadium((s) => s.ready);
  const reduced = useReducedMotion();

  // "Lights on" reveal: masts flick on one by one, then the outfield glows up.
  useEffect(() => {
    if (!ready) return;
    if (reduced) {
      reveal.masts.fill(1); reveal.field = 1;
      return;
    }
    const tl = gsap.timeline({ delay: 0.35 });
    reveal.masts.forEach((_, i) => {
      const at = 0.15 + i * 0.32;
      tl.to(reveal.masts, { [i]: 0.7, duration: 0.06 }, at)
        .to(reveal.masts, { [i]: 0.15, duration: 0.08 }, at + 0.08)
        .to(reveal.masts, { [i]: 1, duration: 0.5, ease: "power2.out" }, at + 0.18);
    });
    tl.to(reveal, { field: 1, duration: 1.4, ease: "power2.inOut" }, 0.9);
    return () => { tl.kill(); reveal.masts.fill(1); reveal.field = 1; };
  }, [ready, reduced]);

  return (
    <group>
      <City density={tier === "high" ? 1 : tier === "medium" ? 0.6 : 0.3} />
      <Field />
      <Bowl seats={tier !== "low"} />
      <Masts beams={tier !== "low"} spots={tier !== "low"} />
      <Scoreboards />
    </group>
  );
}
