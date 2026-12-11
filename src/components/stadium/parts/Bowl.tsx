"use client";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { STANDS } from "@/data/stadium";
import { useStadium } from "@/store/stadiumStore";
import type { Stand as StandData } from "@/types/stadium";
import {
  B, BACK, BACK_H, HALF_SPAN, LOWER, ROOF, UPPER, faceInYaw, point, roofProfile, seatGeometry, seeded,
  standProfile, sweepProfile, sweepStrip, A,
} from "../geometry";
import { C, M, lightMat } from "../materials";
import { ledTexture, letteringSampler } from "../textures";

const SEGMENTS = 64;
const SEAT = seatGeometry();
const DOWNLIGHT = new THREE.CircleGeometry(0.32, 10).rotateX(Math.PI / 2);
const RIB = new THREE.BoxGeometry(0.5, 1.1, 1);
const FIN = new THREE.BoxGeometry(0.35, BACK_H, 1.4);
const M_DOWN = lightMat("#e4f3ff", 3.2);
const M_EDGE = lightMat("#bfe6ff", 2.4);
const M_FACADE = lightMat("#00c8ff", 1.6);
M_FACADE.side = THREE.DoubleSide;

const M_HIT = new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide });
/** Coarse hull (stand + roof) used only for pointer raycasts. */
const HULL: [number, number][] = [[0, 0], [0, LOWER.h0], [ROOF.front, ROOF.hFront], [ROOF.back, ROOF.hBack], [ROOF.back, 0]];

const damp = THREE.MathUtils.damp;

export function Bowl({ seats }: { seats: boolean }) {
  const led = useMemo(
    () => ledTexture(
      ["ASHBOURNE PARK", "STADIUMX", "TONIGHT 19:30", "KESTRELS v TITANS", "T20 NIGHTS", "EXPLORE YOUR SEAT"],
      ["#ffffff", "#00c8ff", "#ffb547", "#ffffff", "#00c8ff", "#ffb547"],
    ),
    [],
  );
  const ledMat = useMemo(() => {
    const m = new THREE.MeshBasicMaterial({ map: led.texture, toneMapped: false });
    m.color.setScalar(1.5);
    return m;
  }, [led]);
  useFrame((_, dt) => { led.texture.offset.x += dt * 0.05; });

  return (
    <group>
      {STANDS.map((s) => <Stand key={s.id} stand={s} seats={seats} ledMat={ledMat} ledLen={led.worldLength} />)}
    </group>
  );
}

function Stand({ stand, seats, ledMat, ledLen }: { stand: StandData; seats: boolean; ledMat: THREE.Material; ledLen: number }) {
  const t0 = stand.angle - HALF_SPAN, t1 = stand.angle + HALF_SPAN;
  const hover = useStadium((s) => s.hover);
  const selectStand = useStadium((s) => s.selectStand);

  const geo = useMemo(() => {
    const { pts, kinds } = standProfile();
    const tread = new THREE.Color(C.seatTread), riser = new THREE.Color(C.concreteDark), struct = new THREE.Color(C.concrete);
    const structure = sweepProfile(pts, t0, t1, SEGMENTS, (k) =>
      k < 0 ? struct : kinds[k] === "tread" ? tread : kinds[k] === "riser" ? riser : struct);
    const roof = sweepProfile(roofProfile(), t0, t1, SEGMENTS);
    const edge = sweepStrip(t0, t1, ROOF.front - 0.06, ROOF.hFront - ROOF.thick, ROOF.hFront, SEGMENTS, 1);
    const fasciaH = 14.2 - 11.8;
    const fascia = sweepStrip(t0, t1, UPPER.d0 - 0.06, 11.8, 14.2, SEGMENTS, ledLen * fasciaH);
    const band1 = sweepStrip(t0, t1, BACK + 0.08, 7, 7.5, SEGMENTS, 1);
    const band2 = sweepStrip(t0, t1, BACK + 0.08, 21, 21.5, SEGMENTS, 1);
    const rim = sweepStrip(t1, t0, ROOF.back + 0.06, ROOF.hBack - 0.5, ROOF.hBack, SEGMENTS, 1);
    const hit = sweepProfile(HULL, t0, t1, 24);
    return { structure, roof, edge, fascia, band1, band2, rim, hit };
  }, [t0, t1, ledLen]);

  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.85, emissive: C.accent, emissiveIntensity: 0,
  }), []);
  const seatMat = useMemo(() => new THREE.MeshStandardMaterial({
    roughness: 0.55, side: THREE.DoubleSide, emissive: C.accent, emissiveIntensity: 0,
  }), []);

  useFrame((_, dt) => {
    const { hoveredStand, selectedStand } = useStadium.getState();
    const isSel = selectedStand === stand.id, isHover = hoveredStand === stand.id;
    const glow = isHover ? 0.3 : isSel ? 0.12 : 0;
    const dim = selectedStand && !isSel ? 0.45 : 1;
    mat.emissiveIntensity = damp(mat.emissiveIntensity, glow, 8, dt);
    seatMat.emissiveIntensity = damp(seatMat.emissiveIntensity, glow * 1.4, 8, dt);
    const c = damp(mat.color.r, dim, 6, dt);
    mat.color.setScalar(c); seatMat.color.setScalar(c);
  });

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation(); hover(stand.id); document.body.style.cursor = "pointer";
  };
  const onOut = () => {
    if (useStadium.getState().hoveredStand === stand.id) hover(null);
    document.body.style.cursor = "";
  };
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.delta > 6) return; // was a drag
    selectStand(stand.id);
  };

  return (
    <group>
      <mesh geometry={geo.structure} material={mat} castShadow receiveShadow />
      <mesh geometry={geo.hit} material={M_HIT} onPointerOver={onOver} onPointerOut={onOut} onClick={onClick} />
      {seats && <Seats stand={stand} t0={t0} t1={t1} material={seatMat} />}
      <mesh geometry={geo.roof} material={M.roof} castShadow receiveShadow />
      <mesh geometry={geo.rim} material={M_EDGE} />
      <mesh geometry={geo.edge} material={M_EDGE} />
      <mesh geometry={geo.fascia} material={ledMat} />
      <mesh geometry={geo.band1} material={M_FACADE} />
      {seats && <mesh geometry={geo.band2} material={M_FACADE} />}
      <RoofDetails t0={t0} t1={t1} detail={seats} />
    </group>
  );
}

const o = new THREE.Object3D();

/** detail=false (low tier) keeps only the downlights. */
function RoofDetails({ t0, t1, detail }: { t0: number; t1: number; detail: boolean }) {
  const down = useRef<THREE.InstancedMesh>(null!), ribs = useRef<THREE.InstancedMesh>(null!), fins = useRef<THREE.InstancedMesh>(null!);
  const steps = 52, depths = [16.5, 22, 27.5, 33, 38.5], ribCount = 22, finCount = 70;
  const underside = (d: number) =>
    ROOF.hFront - ROOF.thick + ((d - ROOF.front) / (ROOF.back - ROOF.front)) * (ROOF.hBack - ROOF.hFront) - 0.05;
  useLayoutEffect(() => {
    let i = 0;
    for (let s = 0; s < steps; s++) {
      const t = t0 + ((s + 0.5) / steps) * (t1 - t0);
      for (const d of depths) {
        o.position.copy(point(t, d, underside(d))); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.updateMatrix();
        down.current.setMatrixAt(i++, o.matrix);
      }
    }
    down.current.instanceMatrix.needsUpdate = true;
    if (!detail) return;
    const a = new THREE.Vector3(), b = new THREE.Vector3();
    for (let r = 0; r < ribCount; r++) {
      const t = t0 + ((r + 0.5) / ribCount) * (t1 - t0);
      point(t, ROOF.front + 0.5, ROOF.hFront + 0.5, a); point(t, ROOF.back - 0.5, ROOF.hBack + 0.5, b);
      o.position.copy(a).add(b).multiplyScalar(0.5); o.scale.set(1, 1, a.distanceTo(b)); o.lookAt(b); o.updateMatrix();
      ribs.current.setMatrixAt(r, o.matrix);
    }
    ribs.current.instanceMatrix.needsUpdate = true;
    for (let f = 0; f < finCount; f++) {
      const t = t0 + ((f + 0.5) / finCount) * (t1 - t0);
      point(t, BACK + 0.6, BACK_H / 2, a); point(t, BACK + 5, BACK_H / 2, b);
      o.position.copy(a); o.scale.set(1, 1, 1); o.lookAt(b); o.updateMatrix();
      fins.current.setMatrixAt(f, o.matrix);
    }
    fins.current.instanceMatrix.needsUpdate = true;
  }, [t0, t1, detail]);
  return (
    <>
      <instancedMesh ref={down} args={[DOWNLIGHT, M_DOWN, steps * depths.length]} />
      {detail && <instancedMesh ref={ribs} args={[RIB, M.steel, ribCount]} castShadow />}
      {detail && <instancedMesh ref={fins} args={[FIN, M.concrete, finCount]} />}
    </>
  );
}

function Seats({ stand, t0, t1, material }: { stand: StandData; t0: number; t1: number; material: THREE.Material }) {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const selected = useStadium((s) => s.selectedStand === stand.id);

  const data = useMemo(() => {
    const mats: THREE.Matrix4[] = [];
    const base: number[] = [], avail: number[] = [];
    const rnd = seeded(stand.id.length * 97 + Math.round(stand.angle * 100));
    const letter = stand.id === "west" ? letteringSampler("ASHBOURNE") : null;
    const cSeat = new THREE.Color(C.seat), cLetter = new THREE.Color(C.seatLetter);
    const cAvail = new THREE.Color(C.seatAvail), cSold = new THREE.Color(C.seatSold), tmp = new THREE.Color();
    const span = t1 - t0;
    const rows: { d: number; h: number; tier: number; row: number }[] = [];
    for (let i = 0; i < LOWER.rows; i++) rows.push({ d: LOWER.d0 + (i + 0.55) * LOWER.depth, h: LOWER.h0 + i * LOWER.rise, tier: 0, row: i });
    for (let i = 0; i < UPPER.rows; i++) rows.push({ d: UPPER.d0 + (i + 0.55) * UPPER.depth, h: UPPER.h0 + i * UPPER.rise, tier: 1, row: i });
    for (const r of rows) {
      const n = Math.floor((span * ((A + B) / 2 + r.d)) / 0.62);
      for (let k = 0; k < n; k++) {
        if (k % 17 === 8 || k < 2 || k > n - 3) continue; // aisles + stand ends
        const t = t0 + ((k + 0.5) / n) * span;
        o.position.copy(point(t, r.d, r.h)); o.rotation.set(0, faceInYaw(t, r.d), 0); o.scale.setScalar(1); o.updateMatrix();
        mats.push(o.matrix.clone());
        let c = tmp.copy(cSeat).multiplyScalar(0.85 + rnd() * 0.25);
        if (letter && r.tier === 1) {
          const u = ((t - t0) / span - 0.12) / 0.76, v = 1 - (r.row - 2) / 15;
          if (letter(u, v)) c = tmp.copy(cLetter);
        }
        base.push(c.r, c.g, c.b);
        const a = rnd() < 0.28 ? cAvail : cSold;
        avail.push(a.r, a.g, a.b);
      }
    }
    return { mats, base: new Float32Array(base), avail: new Float32Array(avail) };
  }, [stand, t0, t1]);

  useLayoutEffect(() => {
    const m = ref.current;
    data.mats.forEach((mat, i) => m.setMatrixAt(i, mat));
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(data.base), 3);
    m.computeBoundingSphere();
  }, [data]);

  useEffect(() => {
    const m = ref.current;
    if (!m.instanceColor) return;
    (m.instanceColor.array as Float32Array).set(selected ? data.avail : data.base);
    m.instanceColor.needsUpdate = true;
  }, [selected, data]);

  return (
    <instancedMesh ref={ref} args={[SEAT, material, data.mats.length]} raycast={() => null} receiveShadow />
  );
}
