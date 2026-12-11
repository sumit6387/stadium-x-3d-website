import { StadiumPlan } from "@/components/ui/Icons";

/** Shown when WebGL is unavailable or the 3D layer crashes. All content stays in the DOM. */
export function Fallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-bg">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_65%_45%,rgba(0,200,255,0.16),transparent_70%)]" />
      <StadiumPlan className="absolute right-[-10%] top-1/2 w-[85vw] max-w-[900px] -translate-y-1/2 opacity-80 md:right-[2%] md:w-[60vw]" />
      <p className="glass absolute bottom-6 right-6 max-w-[280px] in-data-[exploring=true]:hidden rounded-xl px-4 py-3 text-xs text-white/80">
        Your browser can&apos;t display the 3D stadium (WebGL unavailable). Stand details and prices are still available below.
      </p>
    </div>
  );
}
