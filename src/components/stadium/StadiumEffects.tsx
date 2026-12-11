"use client";
import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import type { Tier } from "@/store/stadiumStore";

export function StadiumEffects({ tier }: { tier: Tier }) {
  return (
    <EffectComposer multisampling={tier === "high" ? 4 : 0}>
      <Bloom mipmapBlur luminanceThreshold={1} luminanceSmoothing={0.2} intensity={tier === "high" ? 1.15 : 0.9} radius={0.78} />
      <ToneMapping mode={ToneMappingMode.AGX} />
      <Vignette offset={0.28} darkness={0.72} />
    </EffectComposer>
  );
}
