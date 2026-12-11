import { create } from "zustand";
import type { StandId, ViewId } from "@/types/stadium";
import { isStand } from "@/data/stadium";

export type Tier = "high" | "medium" | "low";

type StadiumState = {
  view: ViewId;
  /** bumps on every go() so re-selecting the same view (reset) still flies */
  nonce: number;
  exploring: boolean;
  /** stand selected: false = look at the stand, true = sit in it */
  seatView: boolean;
  hoveredStand: StandId | null;
  selectedStand: StandId | null;
  tier: Tier;
  ready: boolean;
  go: (view: ViewId) => void;
  toggleSeatView: () => void;
  explore: (view?: ViewId) => void;
  exitExplore: () => void;
  hover: (id: StandId | null) => void;
  selectStand: (id: StandId | null) => void;
  setTier: (t: Tier) => void;
  setReady: () => void;
};

export const useStadium = create<StadiumState>((set, get) => ({
  view: "aerial",
  nonce: 0,
  exploring: false,
  seatView: false,
  hoveredStand: null,
  selectedStand: null,
  tier: "high",
  ready: false,
  go: (view) => set({ view, nonce: get().nonce + 1, seatView: false, selectedStand: isStand(view) ? view : null }),
  toggleSeatView: () => set({ seatView: !get().seatView, nonce: get().nonce + 1 }),
  explore: (view = "interior") => {
    set({ exploring: true });
    get().go(view);
  },
  exitExplore: () => {
    set({ exploring: false, hoveredStand: null });
    get().go("aerial");
  },
  hover: (hoveredStand) => set({ hoveredStand }),
  selectStand: (id) => (id ? get().explore(id) : get().go("interior")),
  setTier: (tier) => set({ tier }),
  setReady: () => set({ ready: true }),
}));

/** Filled in by the camera inside the Canvas; DOM buttons call it without importing three. */
export const cameraBridge = { zoom: (_factor: number) => {} };
