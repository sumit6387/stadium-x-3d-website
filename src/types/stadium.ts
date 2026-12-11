export type V3 = [number, number, number];
export type Framing = { position: V3; target: V3 };

export type StandId = "north" | "south" | "east" | "west";
export type ViewId = "aerial" | "top" | "interior" | "pitch" | StandId | "wide";

export type CameraView = {
  id: ViewId;
  label: string;
  camera: Framing;
  mobileCamera?: Framing;
  /** stands only: spectator view from the stand toward the pitch */
  seat?: Framing;
};

export type Stand = {
  id: StandId;
  name: string;
  alias: string;
  /** centre angle on the bowl ellipse, radians (0 = east, +z = south) */
  angle: number;
  tiers: string;
  priceFrom: number;
  available: number;
  capacity: number;
  view: string;
};

export type Match = {
  id: string;
  home: Team;
  away: Team;
  date: string;
  time: string;
  format: string;
  priceFrom: number;
};

export type Team = { name: string; short: string; colors: [string, string] };
