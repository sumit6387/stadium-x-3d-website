"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { A, B, BACK, seeded } from "../geometry";
import { M } from "../materials";
import { windowTexture } from "../textures";

const BOX = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
const GRID = 30;
const PLAZA = 46; // metres of plaza beyond the facade

/** Night city around the venue: instanced blocks with lit windows + street-light points. density 0..1 */
export function City({ density }: { density: number }) {
  const blocks = useRef<THREE.InstancedMesh>(null!);
  const buildingMat = useMemo(() => {
    const t = windowTexture();
    return new THREE.MeshStandardMaterial({ color: "#0b1222", roughness: 0.8, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 1.1 });
  }, []);

  const { matrices, lights, plaza } = useMemo(() => {
    const rnd = seeded(5);
    const inside = (x: number, z: number, pad: number) =>
      (x / (A + BACK + PLAZA + pad)) ** 2 + (z / (B + BACK + PLAZA + pad)) ** 2 < 1;
    const matrices: THREE.Matrix4[] = [];
    const o = new THREE.Object3D();
    const R = 1100;
    for (let gx = -R; gx <= R; gx += GRID) for (let gz = -R; gz <= R; gz += GRID) {
      if (inside(gx, gz, 30) || gx * gx + gz * gz > R * R) continue;
      if (rnd() > density * 0.75) continue;
      const dist = Math.hypot(gx, gz);
      const h = 6 + rnd() ** 2.2 * (dist < 400 ? 70 : 36);
      const w = 10 + rnd() * 12, d = 10 + rnd() * 12;
      o.position.set(gx + (rnd() - 0.5) * 6, 0, gz + (rnd() - 0.5) * 6);
      o.rotation.y = 0; o.scale.set(w, h, d); o.updateMatrix();
      matrices.push(o.matrix.clone());
    }
    // street lights along the grid streets + a lamp ring on the plaza
    const pos: number[] = [], col: number[] = [];
    const warm = new THREE.Color("#ffc985").multiplyScalar(2.2), cool = new THREE.Color("#8fd8ff").multiplyScalar(2.2);
    for (let line = -R; line <= R; line += GRID) {
      for (let s = -R; s <= R; s += 10) {
        for (const [x, z] of [[line + GRID / 2, s], [s, line + GRID / 2]]) {
          if (inside(x, z, 0) || x * x + z * z > R * R || rnd() > 0.55 * density + 0.15) continue;
          pos.push(x, 0.8, z);
          const c = rnd() < 0.8 ? warm : cool; col.push(c.r, c.g, c.b);
        }
      }
    }
    for (let i = 0; i < 160; i++) {
      const t = (i / 160) * Math.PI * 2;
      pos.push((A + BACK + 18) * Math.cos(t), 5, (B + BACK + 18) * Math.sin(t));
      col.push(cool.r, cool.g, cool.b);
    }
    const lights = new THREE.BufferGeometry();
    lights.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    lights.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));

    const outer = new THREE.Shape().absellipse(0, 0, A + BACK + PLAZA, B + BACK + PLAZA, 0, Math.PI * 2, false, 0);
    outer.holes.push(new THREE.Path().absellipse(0, 0, A + BACK - 1, B + BACK - 1, 0, Math.PI * 2, true, 0));
    const plaza = new THREE.ShapeGeometry(outer, 96).rotateX(-Math.PI / 2);
    return { matrices, lights, plaza };
  }, [density]);

  useLayoutEffect(() => {
    matrices.forEach((m, i) => blocks.current.setMatrixAt(i, m));
    blocks.current.instanceMatrix.needsUpdate = true;
    blocks.current.computeBoundingSphere();
  }, [matrices]);

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.05} material={M.ground} receiveShadow>
        <circleGeometry args={[2600, 48]} />
      </mesh>
      <mesh geometry={plaza} position-y={0.02} material={M.plaza} receiveShadow />
      <instancedMesh key={matrices.length} ref={blocks} args={[BOX, buildingMat, matrices.length]} />
      <points geometry={lights}>
        <pointsMaterial size={2.6} sizeAttenuation vertexColors toneMapped={false} depthWrite={false} />
      </points>
    </group>
  );
}
