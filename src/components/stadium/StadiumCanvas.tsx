"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useStadium, type Tier } from "@/store/stadiumStore";
import { StadiumModel } from "./StadiumModel";
import { StadiumCamera } from "./StadiumCamera";
import { StadiumLighting } from "./StadiumLighting";
import { StadiumEffects } from "./StadiumEffects";
import { C } from "./materials";

function initialTier(): Tier {
  const coarse = matchMedia("(pointer: coarse)").matches;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  if (coarse || mem <= 4 || innerWidth < 768) return "low";
  return navigator.hardwareConcurrency <= 4 ? "medium" : "high";
}

const step: Record<Tier, Tier> = { high: "medium", medium: "low", low: "low" };

function ReadySignal() {
  const n = useRef(0);
  const setReady = useStadium((s) => s.setReady);
  useFrame(({ gl, camera }) => {
    if (++n.current === 3) {
      setReady();
      const w = window as Window & { __sceneReady?: boolean; __renderInfo?: () => object };
      w.__sceneReady = true;
      w.__renderInfo = () => ({ calls: gl.info.render.calls, triangles: gl.info.render.triangles, ...gl.info.memory, cam: camera.position.toArray().map(Math.round) });
    }
  });
  return null;
}

/** Entire WebGL layer. Loaded with next/dynamic({ ssr:false }) so three.js stays out of the initial bundle. */
export default function StadiumCanvas() {
  const tier = useStadium((s) => s.tier);
  const setTier = useStadium((s) => s.setTier);
  const [mobile, setMobile] = useState(false);
  const [booted, setBooted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [nofx, setNofx] = useState(false); // QA: ?nofx gives single-pass render stats

  useEffect(() => {
    const qs = new URLSearchParams(location.search).get("tier") as Tier | null; // QA override
    setTier(qs ?? initialTier());
    setLocked(!!qs);
    setNofx(location.search.includes("nofx"));
    const onResize = () => setMobile(innerWidth < 768 || innerHeight > innerWidth * 1.1); // phones + portrait tablets
    onResize(); setBooted(true);
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  }, [setTier]);

  if (!booted) return null;
  return (
    <Canvas
      aria-hidden
      shadows={tier !== "low" ? "percentage" : false}
      dpr={tier === "high" ? [1, 2] : tier === "medium" ? [1, 1.5] : [1, 1.25]}
      gl={{ antialias: tier === "low", powerPreference: "high-performance", toneMapping: THREE.AgXToneMapping }}
      camera={{ fov: mobile ? 42 : 34, near: 0.5, far: 3200, position: [420, 520, 640] }}
    >
      <color attach="background" args={[C.bg]} />
      <fog attach="fog" args={[C.bg, 520, 1500]} />
      {!locked && <PerformanceMonitor flipflops={3} onDecline={() => setTier(step[useStadium.getState().tier])} />}
      <StadiumLighting tier={tier} />
      <StadiumModel tier={tier} />
      <StadiumCamera mobile={mobile} />
      {tier !== "low" && !nofx && <StadiumEffects tier={tier} />}
      <ReadySignal />
    </Canvas>
  );
}
