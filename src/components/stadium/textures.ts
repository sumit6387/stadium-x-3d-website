import * as THREE from "three";
import { A, B, seeded } from "./geometry";

const FONT = 'system-ui, "Helvetica Neue", Arial, sans-serif';

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")!] as const;
}
function tex(c: HTMLCanvasElement, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const once = <T,>(f: () => T) => { let v: T | undefined; return () => (v ??= f()); };

/** Outfield: mowing stripes, the square, 30-yard circle. Maps x∈[-A,A], z∈[-B,B]. */
export const grassTexture = once(() => {
  const W = 2048, H = Math.round((2048 * B) / A);
  const [c, g] = canvas(W, H);
  const sx = W / (2 * A), sz = H / (2 * B);
  const X = (x: number) => (x + A) * sx, Z = (z: number) => (z + B) * sz;
  g.fillStyle = "#2a8a3a"; g.fillRect(0, 0, W, H);
  // mowing stripes across the ground (perpendicular to the pitch)
  const stripe = 6;
  for (let z = -B, i = 0; z < B; z += stripe, i++) {
    g.fillStyle = i % 2 ? "#2f9a40" : "#257c33";
    g.fillRect(0, Z(z), W, stripe * sz + 1);
  }
  // the square (lighter, closely mown)
  g.fillStyle = "rgba(170, 220, 140, 0.22)";
  g.fillRect(X(-13), Z(-14), 26 * sx, 28 * sz);
  // 30-yard circle: two semicircles (r = 27.43 m) around each set of stumps joined by straights
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 3; g.setLineDash([14, 12]);
  const r = 27.43, zc = 10.06;
  g.beginPath();
  g.ellipse(X(0), Z(-zc), r * sx, r * sz, 0, Math.PI, 2 * Math.PI);
  g.lineTo(X(r), Z(zc));
  g.ellipse(X(0), Z(zc), r * sx, r * sz, 0, 0, Math.PI);
  g.closePath(); g.stroke(); g.setLineDash([]);
  // subtle noise
  const rnd = seeded(7);
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = `rgba(0,0,0,${rnd() * 0.06})`;
    g.fillRect(rnd() * W, rnd() * H, 2, 2);
  }
  const t = tex(c);
  return t;
});

/** 22-yard strip, 3.05 m wide, drawn along v (z), with creases. Canvas covers 3.6 × 24 m. */
export const pitchTexture = once(() => {
  const W = 128, H = 1024, m2px = H / 24;
  const [c, g] = canvas(W, H);
  const grad = g.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, "#9a8a5c"); grad.addColorStop(0.5, "#c9b98a"); grad.addColorStop(1, "#9a8a5c");
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  const rnd = seeded(3);
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(60,45,20,${rnd() * 0.15})`; g.fillRect(rnd() * W, rnd() * H, 2, 2); }
  g.fillStyle = "#ffffff";
  const cy = H / 2, half = 10.06 * m2px;
  for (const s of [-1, 1]) {
    const stumps = cy + s * half;
    g.fillRect(0, stumps - 2, W, 4); // bowling crease
    const popping = stumps - s * 1.22 * m2px;
    g.fillRect(0, popping - 2, W, 4); // popping crease
    for (const x of [W / 2 - 1.32 * (W / 3.6), W / 2 + 1.32 * (W / 3.6)]) {
      g.fillRect(x - 2, Math.min(stumps, popping) - (s > 0 ? 0 : 2.44 * m2px), 4, 2.44 * m2px + 1.22 * m2px);
    }
  }
  return tex(c);
});

/** Scrolling LED ribbon text. */
export function ledTexture(items: string[], colors: string[], height = 128) {
  const [m] = canvas(1, 1);
  const mc = m.getContext("2d")!;
  mc.font = `700 ${height * 0.5}px ${FONT}`;
  const gap = height * 0.9;
  const widths = items.map((s) => mc.measureText(s).width + gap);
  const W = Math.min(4096, Math.ceil(widths.reduce((a, b) => a + b, 0)));
  const [c, g] = canvas(W, height);
  g.fillStyle = "#03060d"; g.fillRect(0, 0, W, height);
  g.font = mc.font; g.textBaseline = "middle";
  let x = gap / 2;
  items.forEach((s, i) => {
    g.fillStyle = colors[i % colors.length];
    g.fillText(s, x, height / 2 + 2);
    g.fillStyle = "rgba(255,255,255,0.35)";
    g.beginPath(); g.arc(x + widths[i] - gap / 2, height / 2, height * 0.06, 0, Math.PI * 2); g.fill();
    x += widths[i];
  });
  // LED pixel grid
  g.fillStyle = "rgba(0,0,0,0.35)";
  for (let y = 0; y < height; y += 4) g.fillRect(0, y, W, 1);
  for (let xx = 0; xx < W; xx += 4) g.fillRect(xx, 0, 1, height);
  const t = tex(c);
  t.wrapS = THREE.RepeatWrapping;
  return { texture: t, worldLength: (W / height) * 1 };
}

export const scoreboardTexture = once(() => {
  const W = 1024, H = 360;
  const [c, g] = canvas(W, H);
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#071425"); bg.addColorStop(1, "#02060d");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = "#00c8ff"; g.fillRect(0, H - 14, W, 14);
  g.fillStyle = "#8fa3c0"; g.font = `600 30px ${FONT}`; g.fillText("ASHBOURNE PARK  ·  TONIGHT 19:30", 48, 66);
  g.fillStyle = "#ffffff"; g.font = `800 112px ${FONT}`; g.fillText("KESTRELS", 44, 196);
  g.fillStyle = "#00c8ff"; g.font = `800 56px ${FONT}`; g.fillText("v TITANS", 48, 284);
  g.fillStyle = "#ffffff"; g.font = `700 88px ${FONT}`; g.textAlign = "right"; g.fillText("T20", W - 48, 196);
  g.fillStyle = "#8fa3c0"; g.font = `600 30px ${FONT}`; g.fillText("GATES OPEN 17:30", W - 48, 284);
  g.fillStyle = "rgba(0,0,0,0.3)";
  for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1);
  return tex(c);
});

/** City block facades: scattered lit windows. */
export const windowTexture = once(() => {
  const [c, g] = canvas(64, 128);
  g.fillStyle = "#000"; g.fillRect(0, 0, 64, 128);
  const rnd = seeded(11);
  for (let y = 4; y < 124; y += 8) for (let x = 4; x < 60; x += 8) {
    if (rnd() < 0.32) { g.fillStyle = rnd() < 0.75 ? "#ffd9a0" : "#a8dcff"; g.fillRect(x, y, 4, 4); }
  }
  const t = tex(c);
  t.magFilter = THREE.NearestFilter;
  return t;
});

export const glowTexture = once(() => {
  const [c, g] = canvas(128, 128);
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(255,255,255,1)");
  r.addColorStop(0.2, "rgba(220,240,255,0.55)");
  r.addColorStop(0.5, "rgba(120,190,255,0.12)");
  r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  return tex(c);
});

/** Vertical gradient used as alpha for floodlight beams (canvas top = cone apex = bright). */
export const beamTexture = once(() => {
  const [c, g] = canvas(4, 256);
  const r = g.createLinearGradient(0, 0, 0, 256);
  r.addColorStop(0, "rgba(255,255,255,1)");
  r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 4, 256);
  return tex(c, false);
});

/** Returns a sampler for lettering spelled out in seat colours. */
export function letteringSampler(text: string) {
  const W = 1200, H = 140;
  const [c, g] = canvas(W, H);
  g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#fff"; g.font = `900 ${H * 0.92}px ${FONT}`;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, W / 2, H / 2 + 4, W * 0.98);
  const data = g.getImageData(0, 0, W, H).data;
  return (u: number, v: number) => {
    if (u < 0 || u > 1 || v < 0 || v > 1) return false;
    const x = Math.min(W - 1, Math.floor(u * W)), y = Math.min(H - 1, Math.floor(v * H));
    return data[(y * W + x) * 4] > 128;
  };
}
