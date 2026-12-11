"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { A, B, sweepStrip } from "../geometry";
import { M, lightMat, reveal } from "../materials";
import { grassTexture, ledTexture, pitchTexture } from "../textures";

const STUMP = new THREE.CylinderGeometry(0.019, 0.019, 0.71, 8).translate(0, 0.355, 0);
const BODY = new THREE.CapsuleGeometry(0.17, 1.12, 3, 8).translate(0, 0.73, 0);
const HEAD = new THREE.SphereGeometry(0.115, 10, 8).translate(0, 1.6, 0);
const M_ROPE = lightMat("#d9f4ff", 1.3);

// Fielding positions (m), batting from the south end. Last two are umpires.
const PLAYERS: [number, number][] = [
  [0, -13], [0, 10.9], [0, -9.5], [0.4, 12.5], [-1.2, 15.5], [-3.5, 15.2], [-26, 8], [24, -2], [-30, -22],
  [31, -30], [-52, 18], [48, 34], [8, -45], [0, -11.4], [-14, 10],
];

export function Field() {
  const grass = useMemo(() => {
    const shape = new THREE.Shape().absellipse(0, 0, A + 0.5, B + 0.5, 0, Math.PI * 2, false, 0);
    const g = new THREE.ShapeGeometry(shape, 96);
    const p = g.attributes.position, uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
      uv[i * 2] = (p.getX(i) + A) / (2 * A);
      uv[i * 2 + 1] = (p.getY(i) + B) / (2 * B);
    }
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    return g.rotateX(-Math.PI / 2);
  }, []);
  const grassMat = useMemo(() => {
    const t = grassTexture();
    return new THREE.MeshStandardMaterial({ map: t, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.05, roughness: 0.92 });
  }, []);
  const pitchMat = useMemo(() => {
    const t = pitchTexture();
    return new THREE.MeshStandardMaterial({ map: t, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.05, roughness: 0.95 });
  }, []);
  const rope = useMemo(() => {
    const pts = Array.from({ length: 200 }, (_, i) => {
      const t = (i / 200) * Math.PI * 2;
      return new THREE.Vector3((A - 7) * Math.cos(t), 0.12, (B - 7) * Math.sin(t));
    });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 320, 0.12, 6, true);
  }, []);
  const boards = useMemo(() => {
    const led = ledTexture(
      ["STADIUMX", "ASHBOURNE PARK", "FIND YOUR PERFECT VIEW", "T20 NIGHTS", "KESTRELS"],
      ["#00c8ff", "#ffffff", "#ffb547", "#ffffff", "#00c8ff"], 96,
    );
    const geo = sweepStrip(0, Math.PI * 2, -3.2, 0.05, 1.0, 360, led.worldLength * 0.95);
    const mat = new THREE.MeshBasicMaterial({ map: led.texture, toneMapped: false });
    mat.color.setScalar(1.35);
    return { geo, mat, tex: led.texture };
  }, []);

  useFrame((_, dt) => {
    grassMat.emissiveIntensity = 0.05 + 0.5 * reveal.field;
    pitchMat.emissiveIntensity = 0.05 + 0.45 * reveal.field;
    boards.tex.offset.x -= dt * 0.04;
  });

  return (
    <group>
      <mesh geometry={grass} material={grassMat} receiveShadow />
      <mesh rotation-x={-Math.PI / 2} position-y={0.03} material={pitchMat} receiveShadow>
        <planeGeometry args={[3.6, 24]} />
      </mesh>
      {[-10.06, 10.06].map((z) => (
        <group key={z} position={[0, 0.03, z]}>
          {[-0.11, 0, 0.11].map((x) => <mesh key={x} geometry={STUMP} material={M.white} position-x={x} />)}
          <mesh position={[0, 0.72, 0]} material={M.white}><boxGeometry args={[0.24, 0.02, 0.02]} /></mesh>
        </group>
      ))}
      <SightScreen z={-(B - 4.5)} />
      <SightScreen z={B - 4.5} />
      <mesh geometry={rope} material={M_ROPE} />
      <mesh geometry={boards.geo} material={boards.mat} />
      <Players />
    </group>
  );
}

function SightScreen({ z }: { z: number }) {
  const rot = z < 0 ? 0 : Math.PI; // face the pitch
  return (
    <group position={[0, 0, z]} rotation-y={rot}>
      <mesh position={[0, 4.4, 0]} material={M.screenBlack} castShadow><boxGeometry args={[19, 7.2, 0.4]} /></mesh>
      <mesh position={[0, 4.4, -0.3]} material={M.steel}><boxGeometry args={[19.6, 7.8, 0.2]} /></mesh>
      {[-8, 0, 8].map((x) => (
        <mesh key={x} position={[x, 0.4, -0.6]} material={M.steel}><boxGeometry args={[0.4, 0.8, 1.6]} /></mesh>
      ))}
    </group>
  );
}

function Players() {
  const body = useRef<THREE.InstancedMesh>(null!), head = useRef<THREE.InstancedMesh>(null!);
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    PLAYERS.forEach(([x, z], i) => {
      o.position.set(x, 0, z); o.updateMatrix();
      body.current.setMatrixAt(i, o.matrix); head.current.setMatrixAt(i, o.matrix);
    });
    body.current.instanceMatrix.needsUpdate = head.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <>
      <instancedMesh ref={body} args={[BODY, M.kit, PLAYERS.length]} castShadow />
      <instancedMesh ref={head} args={[HEAD, M.skin, PLAYERS.length]} />
    </>
  );
}
