"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { point } from "../geometry";
import { M, lightMat, reveal } from "../materials";
import { beamTexture, glowTexture } from "../textures";

const HEIGHT = 64;
const SHAFT = new THREE.CylinderGeometry(0.8, 1.8, HEIGHT, 12).translate(0, HEIGHT / 2, 0);
const LAMP = new THREE.CircleGeometry(0.5, 12);
const COLS = 8, ROWS = 5;

export const MAST_ANGLES = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];

export function Masts({ beams, spots }: { beams: boolean; spots: boolean }) {
  return (
    <group>
      {MAST_ANGLES.map((a, i) => <Mast key={i} index={i} angle={a} beams={beams} spots={spots} />)}
    </group>
  );
}

function Mast({ index, angle, beams, spots }: { index: number; angle: number; beams: boolean; spots: boolean }) {
  const base = useMemo(() => point(angle, 33, 0), [angle]);
  const head = useRef<THREE.Group>(null!);
  const lamps = useRef<THREE.InstancedMesh>(null!);
  const lampMat = useMemo(() => lightMat("#f2f8ff", 7), []);
  const glowMat = useMemo(() => new THREE.SpriteMaterial({
    map: glowTexture(), color: "#cfe6ff", blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false,
  }), []);
  const beamMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: "#a9d4ff", alphaMap: beamTexture(), transparent: true, opacity: 0.05, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }), []);
  const beamLen = useMemo(() => new THREE.Vector3(0, HEIGHT, 0).add(base).distanceTo(new THREE.Vector3(0, 0, 0)) * 0.95, [base]);
  const beamGeo = useMemo(
    () => new THREE.ConeGeometry(34, beamLen, 28, 1, true).rotateX(-Math.PI / 2).translate(0, 0, beamLen / 2),
    [beamLen],
  );
  const spotTarget = useMemo(() => new THREE.Object3D(), []);
  const spot = useRef<THREE.SpotLight>(null);

  useLayoutEffect(() => {
    head.current.lookAt(0, 0, 0);
    const o = new THREE.Object3D();
    let i = 0;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      o.position.set((c - (COLS - 1) / 2) * 1.45, (r - (ROWS - 1) / 2) * 1.45, 0.52);
      o.updateMatrix(); lamps.current.setMatrixAt(i++, o.matrix);
    }
    lamps.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame(({ clock, camera }) => {
    const k = reveal.masts[index];
    const high = THREE.MathUtils.smoothstep(camera.position.y, 45, 140);
    const shimmer = 1 + Math.sin(clock.elapsedTime * 2.1 + index * 1.7) * 0.03;
    lampMat.color.copy(lampMat.userData.base as THREE.Color).multiplyScalar(0.03 + 0.97 * k * shimmer);
    glowMat.opacity = 0.9 * k;
    beamMat.opacity = 0.04 * k * high;
    if (spot.current) spot.current.intensity = 2.6 * k;
  });

  return (
    <group position={base}>
      <mesh geometry={SHAFT} material={M.steel} castShadow />
      {/* service platform */}
      <mesh position={[0, HEIGHT - 6, 0]} material={M.steel}><cylinderGeometry args={[2.4, 2.4, 0.4, 12]} /></mesh>
      <group ref={head} position={[0, HEIGHT, 0]}>
        <group rotation-x={0.12}>
          <mesh material={M.steel} castShadow><boxGeometry args={[COLS * 1.45 + 1.2, ROWS * 1.45 + 1.2, 1]} /></mesh>
          <instancedMesh ref={lamps} args={[LAMP, lampMat, COLS * ROWS]} />
          <sprite material={glowMat} position={[0, 0, 3]} scale={[46, 34, 1]} />
          {beams && <mesh geometry={beamGeo} material={beamMat} />}
        </group>
      </group>
      {spots && (
        <>
          <primitive object={spotTarget} position={[-base.x, 0, -base.z]} />
          <spotLight ref={spot} position={[0, HEIGHT, 0]} target={spotTarget} angle={0.62} penumbra={0.9}
            decay={0} distance={0} color="#e6f1ff" intensity={0} />
        </>
      )}
    </group>
  );
}
