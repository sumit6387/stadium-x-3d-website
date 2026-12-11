"use client";

/** Content is readable immediately; this only signals that the 3D layer is still warming up. */
export function Loader() {
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="h-[2px] w-full overflow-hidden bg-white/5">
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-accent to-transparent [animation:shimmer_1.2s_linear_infinite]" />
      </div>
      <p className="glass fixed bottom-6 right-6 flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white/80">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />Switching on the floodlights…
      </p>
    </div>
  );
}
