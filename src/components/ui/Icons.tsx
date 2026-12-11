import type { SVGProps } from "react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00C8FF" />
            <stop offset="1" stopColor="#247BFF" />
          </linearGradient>
        </defs>
        <ellipse cx="16" cy="16" rx="14" ry="11" fill="none" stroke="url(#lg)" strokeWidth="2.4" />
        <ellipse cx="16" cy="16" rx="7.5" ry="5.5" fill="none" stroke="url(#lg)" strokeWidth="1.6" opacity=".7" />
        <path d="M11 11.5 21 20.5M21 11.5 11 20.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[17px] font-bold tracking-[0.14em] text-white">
        STADIUM<span className="text-accent">X</span>
      </span>
    </span>
  );
}

/** Mini plan of the venue: outfield, pitch strip, four stands. */
export function StadiumPlan({ className = "", highlight }: { className?: string; highlight?: string | null }) {
  const stand = (id: string, d: string) => (
    <path key={id} d={d} fill="none" strokeWidth="9" strokeLinecap="butt"
      stroke={highlight === id ? "#00C8FF" : "#1d6f9e"} opacity={highlight && highlight !== id ? 0.45 : 1} />
  );
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden>
      <ellipse cx="60" cy="50" rx="40" ry="33" fill="#1f7a34" />
      <ellipse cx="60" cy="50" rx="40" ry="33" fill="url(#stripes)" opacity=".25" />
      <defs>
        <pattern id="stripes" width="120" height="6" patternUnits="userSpaceOnUse">
          <rect width="120" height="3" fill="#000" />
        </pattern>
      </defs>
      <ellipse cx="60" cy="50" rx="17" ry="20" fill="none" stroke="#fff" strokeOpacity=".5" strokeDasharray="2 2" />
      <rect x="58.5" y="43" width="3" height="14" fill="#cbb98a" />
      {stand("north", "M33 19 Q60 7 87 19")}
      {stand("south", "M33 81 Q60 93 87 81")}
      {stand("east", "M104 32 Q112 50 104 68")}
      {stand("west", "M16 32 Q8 50 16 68")}
    </svg>
  );
}

const S = (p: SVGProps<SVGSVGElement>) => ({ viewBox: "0 0 24 24", width: 18, height: 18, fill: "currentColor", "aria-hidden": true, ...p });
export const XIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.3l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" /></svg>
);
export const InstagramIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S({ ...p, fill: "none", stroke: "currentColor", strokeWidth: 1.8 })}>
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);
export const YoutubeIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.3.4-2.5.4-3.8s-.1-2.5-.4-3.8ZM10 15.1V8.9l5.2 3.1L10 15.1Z" /></svg>
);
export const FacebookIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}><path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4V10.5H8v3h2.4V21h3.1Z" /></svg>
);
