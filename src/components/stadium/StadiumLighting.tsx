"use client";
import type { Tier } from "@/store/stadiumStore";

export function StadiumLighting({ tier }: { tier: Tier }) {
  const map = tier === "high" ? 2048 : 1024;
  return (
    <>
      <hemisphereLight args={["#3a5fa8", "#05070d", 0.55]} />
      <ambientLight intensity={0.08} color="#7aa6ff" />
      {/* key "floodlight" from the north-east mast direction; casts the roof shadows onto the stands */}
      <directionalLight
        position={[110, 170, -90]} intensity={1.35} color="#e3efff"
        castShadow={tier !== "low"}
        shadow-mapSize={[map, map]} shadow-bias={-0.0004} shadow-normalBias={0.6}
        shadow-camera-left={-150} shadow-camera-right={150} shadow-camera-top={150} shadow-camera-bottom={-150}
        shadow-camera-near={10} shadow-camera-far={500}
      />
    </>
  );
}
