import * as THREE from "three";

export const C = {
  bg: "#050812",
  ground: "#060a14",
  plaza: "#0c1322",
  concrete: "#1c2538",
  concreteDark: "#121a2a",
  seat: "#1d6f9e",
  seatTread: "#164f73",
  seatLetter: "#9fe3ff",
  seatAvail: "#3fe0ff",
  seatSold: "#0c2236",
  steel: "#1a2232",
  accent: "#00c8ff",
};

const std = (color: string, roughness = 0.85, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, ...extra });

/** Shared materials by role (never disposed; module lifetime). */
export const M = {
  ground: std(C.ground, 1),
  plaza: std(C.plaza, 0.95),
  concrete: std(C.concrete, 0.9),
  steel: std(C.steel, 0.55, { metalness: 0.4 }),
  white: std("#e9eef5", 0.6),
  dark: std("#0a0f19", 0.7),
  kit: std("#e9eef6", 0.7),
  skin: std("#1b2a4a", 0.6), // caps / helmets
  screenBlack: new THREE.MeshBasicMaterial({ color: "#05080f" }),
  roof: std("#26324a", 0.5, { metalness: 0.25 }),
};

/** Emissive "light" material whose brightness can exceed 1 so bloom picks it up. */
export const lightMat = (color: string, strength: number) => {
  const m = new THREE.MeshBasicMaterial({ color, toneMapped: false });
  m.color.multiplyScalar(strength);
  m.userData.base = m.color.clone();
  return m;
};

/** Animated by the reveal timeline (StadiumModel) — read in useFrame. */
export const reveal = { masts: [0, 0, 0, 0], field: 0, ring: 0 };
