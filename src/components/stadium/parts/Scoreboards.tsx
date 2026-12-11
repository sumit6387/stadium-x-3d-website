"use client";
import { useMemo } from "react";
import * as THREE from "three";
import { BACK, faceInYaw, point, ROOF } from "../geometry";
import { M } from "../materials";
import { scoreboardTexture } from "../textures";

const W = 30, H = 10.5;

export function Scoreboards() {
  const screen = useMemo(() => {
    const m = new THREE.MeshBasicMaterial({ map: scoreboardTexture(), toneMapped: false });
    m.color.setScalar(1.25);
    return m;
  }, []);
  return (
    <>
      {[-Math.PI / 2, Math.PI / 2].map((t) => {
        const d = BACK - 3;
        const p = point(t, d, ROOF.hBack + H / 2 + 1.5);
        return (
          <group key={t} position={p} rotation-y={faceInYaw(t, d)}>
            <mesh position={[0, 0, -0.7]} material={M.steel} castShadow><boxGeometry args={[W + 1.4, H + 1.4, 1.2]} /></mesh>
            <mesh material={screen}><planeGeometry args={[W, H]} /></mesh>
            {[-W / 3, W / 3].map((x) => (
              <mesh key={x} position={[x, -H / 2 - 1, -0.8]} material={M.steel}><boxGeometry args={[0.6, 3, 0.6]} /></mesh>
            ))}
          </group>
        );
      })}
    </>
  );
}
