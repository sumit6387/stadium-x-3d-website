import * as THREE from "three";

/** 1 unit = 1 m. x = east, z = south. Stand front wall sits on this ellipse. */
export const A = 75;
export const B = 68;
/** angular half-span of each stand; the leftover gap at the diagonals holds a floodlight mast */
export const HALF_SPAN = Math.PI / 4 - 0.075;

export const LOWER = { rows: 22, d0: 1, depth: 0.85, h0: 2.2, rise: 0.42 };
export const UPPER = { rows: 20, d0: 20.5, depth: 0.9, h0: 14.4, rise: 0.56 };
export const BACK = 41;
export const BACK_H = 28.5;
export const ROOF = { front: 13, back: BACK + 0.8, hFront: 34, hBack: 30.5, thick: 1.3 };

export const point = (theta: number, d: number, h: number, out = new THREE.Vector3()) =>
  out.set((A + d) * Math.cos(theta), h, (B + d) * Math.sin(theta));

/** outward horizontal normal of the offset ellipse */
export const outward = (theta: number, d: number, out = new THREE.Vector3()) =>
  out.set((B + d) * Math.cos(theta), 0, (A + d) * Math.sin(theta)).normalize();

/** rotation.y that turns an object's +Z toward the pitch */
export const faceInYaw = (theta: number, d: number) => {
  const n = outward(theta, d);
  return Math.atan2(-n.x, -n.z);
};

export const seeded = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

type P2 = [number, number];
export type EdgeKind = "tread" | "riser" | "structure";

/** Closed cross-section of one stand (d = metres back from the front wall, h = height), clockwise. */
export function standProfile() {
  const pts: P2[] = [[0, 0], [0, LOWER.h0]];
  const kinds: EdgeKind[] = ["structure"];
  const rows = (cfg: typeof LOWER) => {
    for (let i = 0; i < cfg.rows; i++) {
      const d = cfg.d0 + i * cfg.depth, h = cfg.h0 + i * cfg.rise;
      pts.push([d + cfg.depth, h]); kinds.push("tread");
      pts.push([d + cfg.depth, h + cfg.rise]); kinds.push("riser");
    }
  };
  pts.push([LOWER.d0, LOWER.h0]); kinds.push("tread");
  rows(LOWER);
  const lowerEndH = LOWER.h0 + LOWER.rows * LOWER.rise;
  pts.push([UPPER.d0, lowerEndH]); kinds.push("structure");
  pts.push([UPPER.d0, UPPER.h0]); kinds.push("structure");
  rows(UPPER);
  const upperEndD = UPPER.d0 + UPPER.rows * UPPER.depth;
  pts.push([upperEndD + 1, UPPER.h0 + UPPER.rows * UPPER.rise]); kinds.push("structure");
  pts.push([upperEndD + 1, BACK_H]); kinds.push("structure");
  pts.push([BACK, BACK_H]); kinds.push("structure");
  pts.push([BACK, 0]); kinds.push("structure");
  kinds.push("structure"); // closing edge back to (0,0)
  return { pts, kinds };
}

export function roofProfile(): P2[] {
  const { front, back, hFront, hBack, thick } = ROOF;
  return [[front, hFront - thick], [front, hFront], [back, hBack], [back, hBack - thick]];
}

const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), tmpC = new THREE.Vector3();
const tmpN = new THREE.Vector3(), tmpE1 = new THREE.Vector3(), tmpE2 = new THREE.Vector3();

/**
 * Sweeps a closed (clockwise) profile along the ellipse between theta0..theta1.
 * Non-indexed, so computeVertexNormals gives crisp flat facets. Optional per-edge colours.
 */
export function sweepProfile(
  pts: P2[], theta0: number, theta1: number, segments: number,
  edgeColor?: (edge: number) => THREE.Color, caps = true,
) {
  const pos: number[] = [], col: number[] = [];
  const n = pts.length;
  const pushTri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, expected: THREE.Vector3, color?: THREE.Color) => {
    tmpE1.subVectors(b, a); tmpE2.subVectors(c, a); tmpN.crossVectors(tmpE1, tmpE2);
    // zero-area triangles (collinear profile points in the cap triangulation) would get a zero
    // normal → normalize(0) = NaN in the shader → bloom smears it across the whole frame
    if (tmpN.lengthSq() < 1e-10) return;
    const tri = tmpN.dot(expected) >= 0 ? [a, b, c] : [a, c, b];
    for (const v of tri) { pos.push(v.x, v.y, v.z); if (color) col.push(color.r, color.g, color.b); }
  };
  const p = (t: number, q: P2, out: THREE.Vector3) => point(t, q[0], q[1], out);
  const expected = new THREE.Vector3(), radial = new THREE.Vector3();
  const corners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];

  for (let s = 0; s < segments; s++) {
    const t0 = theta0 + ((theta1 - theta0) * s) / segments;
    const t1 = theta0 + ((theta1 - theta0) * (s + 1)) / segments;
    const tm = (t0 + t1) / 2;
    for (let k = 0; k < n; k++) {
      const q0 = pts[k], q1 = pts[(k + 1) % n];
      // clockwise profile → outward normal is the left normal (-dh, dd)
      const nd = -(q1[1] - q0[1]), nh = q1[0] - q0[0];
      outward(tm, (q0[0] + q1[0]) / 2, radial);
      expected.copy(radial).multiplyScalar(nd).add(tmpC.set(0, nh, 0));
      p(t0, q0, corners[0]); p(t0, q1, corners[1]); p(t1, q1, corners[2]); p(t1, q0, corners[3]);
      const c = edgeColor?.(k);
      pushTri(corners[0], corners[1], corners[2], expected, c);
      pushTri(corners[0], corners[2], corners[3], expected, c);
    }
  }

  if (caps) {
    const contour = pts.map(([x, y]) => new THREE.Vector2(x, y));
    const tris = THREE.ShapeUtils.triangulateShape(contour, []);
    for (const [theta, sign] of [[theta0, -1], [theta1, 1]] as const) {
      // tangent direction d/dθ of the ellipse
      expected.set(-Math.sin(theta) * sign, 0, Math.cos(theta) * sign);
      const c = edgeColor?.(-1);
      for (const [i, j, k] of tris) {
        pushTri(p(theta, pts[i], tmpA).clone(), p(theta, pts[j], tmpB).clone(), p(theta, pts[k], tmpC).clone(), expected, c);
      }
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  if (edgeColor) g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/** Vertical strip on the ellipse facing the pitch, UV u in metres / uvScale (for scrolling LED textures). */
export function sweepStrip(theta0: number, theta1: number, d: number, h0: number, h1: number, segments: number, uvScale: number) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  let len = 0;
  const prev = new THREE.Vector3(), cur = new THREE.Vector3();
  for (let s = 0; s <= segments; s++) {
    const t = theta0 + ((theta1 - theta0) * s) / segments;
    point(t, d, 0, cur);
    if (s > 0) len += cur.distanceTo(prev);
    prev.copy(cur);
    pos.push(cur.x, h0, cur.z, cur.x, h1, cur.z);
    uv.push(len / uvScale, 0, len / uvScale, 1);
    if (s > 0) {
      const a = (s - 1) * 2;
      // winding so the front face looks inward (toward the pitch)
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** One stadium seat: pan + back as 4 triangles, front facing +Z, pivot on the tread. */
export function seatGeometry() {
  const w = 0.23;
  // pan: y 0.42, z -0.12..0.3 ; back: z -0.14, y 0.42..0.95 (leaning back slightly)
  const v = [
    -w, 0.42, -0.12, w, 0.42, -0.12, w, 0.42, 0.3, -w, 0.42, 0.3,
    -w, 0.42, -0.14, w, 0.42, -0.14, w, 0.95, -0.24, -w, 0.95, -0.24,
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  g.setIndex([0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7]);
  g.computeVertexNormals();
  return g;
}
