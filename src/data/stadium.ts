import type { CameraView, Stand, StandId, ViewId } from "@/types/stadium";

/** Demo venue — fictional (see docs/immersive-3d/02-clarifications.md Q3). */
export const VENUE = {
  name: "Ashbourne Park",
  location: "London, United Kingdom",
  capacity: 32500,
  type: "Two-tier cricket bowl · floodlit",
  home: "Ashbourne Kestrels",
  categories: [
    { name: "Premium", note: "West upper tier · padded seats", from: 85 },
    { name: "Standard", note: "All stands", from: 38 },
    { name: "Family", note: "East lower tier", from: 24 },
    { name: "Hospitality", note: "West Stand boxes", from: 210 },
  ],
};

export const STANDS: Stand[] = [
  {
    id: "north", name: "North Stand", alias: "Clocktower End", angle: -Math.PI / 2,
    tiers: "Lower & upper tier", priceFrom: 45, available: 1240, capacity: 7600,
    view: "Straight behind the bowler's arm — read line and length like the umpire.",
  },
  {
    id: "east", name: "East Stand", alias: "Family Stand", angle: 0,
    tiers: "Lower & upper tier", priceFrom: 38, available: 2115, capacity: 8650,
    view: "Square of the wicket, side-on to every drive and cut. Shaded in the evening.",
  },
  {
    id: "south", name: "South Stand", alias: "Riverside End", angle: Math.PI / 2,
    tiers: "Lower & upper tier", priceFrom: 42, available: 860, capacity: 7600,
    view: "End-on view under the main scoreboard, closest to the fan village.",
  },
  {
    id: "west", name: "West Stand", alias: "The Ashbourne Stand", angle: Math.PI,
    tiers: "Lower, upper & hospitality", priceFrom: 65, available: 640, capacity: 8650,
    view: "Premium side-on view facing the pavilion lights. Best seats for the cameras.",
  },
];

export const standById = (id: StandId) => STANDS.find((s) => s.id === id)!;

const A = 75, B = 68; // bowl ellipse (mirrors components/stadium/geometry.ts)
const pt = (t: number, d: number, h: number): [number, number, number] => [(A + d) * Math.cos(t), h, (B + d) * Math.sin(t)];
/** camera on the outfield looking at the stand (so its seat availability is visible) + spectator view from it */
const standViews = (id: StandId, label: string, t: number): CameraView => ({
  id, label,
  camera: { position: pt(t + 0.35, -112, 34), target: pt(t, 16, 12) },
  mobileCamera: { position: pt(t + 0.2, -118, 30), target: pt(t, 16, -2) },
  // upper tier, row 7, slightly off-axis so the sight screens don't block the end stands
  seat: { position: pt(t + 0.12, 26.4, 19), target: [0, 1, 0] },
});

export const VIEWS: CameraView[] = [
  {
    id: "aerial", label: "Aerial",
    camera: { position: [-92, 215, 290], target: [-50, -5, -7] },
    mobileCamera: { position: [0, 400, 520], target: [0, -10, 150] },
  },
  { id: "top", label: "Top", camera: { position: [0, 420, 0.1], target: [0, 0, 0] }, mobileCamera: { position: [0, 560, 0.1], target: [0, 0, 0] } },
  { id: "interior", label: "Interior", camera: { position: [-36, 9, 70], target: [14, 3, -6] }, mobileCamera: { position: [-30, 13, 72], target: [16, 12, -10] } },
  { id: "pitch", label: "Pitch", camera: { position: [1.2, 2.3, -24], target: [0, 2.5, 60] } },
  standViews("north", "North", -Math.PI / 2),
  standViews("south", "South", Math.PI / 2),
  standViews("east", "East", 0),
  standViews("west", "West", Math.PI),
  { id: "wide", label: "Wide", camera: { position: [-90, 150, 300], target: [0, 10, -10] }, mobileCamera: { position: [-60, 260, 440], target: [0, 0, 0] } },
];

export const viewById = (id: ViewId) => VIEWS.find((v) => v.id === id)!;
export const DOCK_VIEWS: ViewId[] = ["aerial", "top", "interior", "pitch", "north", "south", "east", "west"];
export const isStand = (v: ViewId): v is StandId => v === "north" || v === "south" || v === "east" || v === "west";

export const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;
