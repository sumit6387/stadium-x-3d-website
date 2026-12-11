# QA Report: STADIUMX (Ashbourne Park, cricket)

Tooling: `scripts/qa.mjs` (Playwright driving installed Google Chrome, headless, GPU) — renderer string on every run: `ANGLE Metal Renderer: Apple M3`. FPS numbers come from a dev Mac, not a mid-range phone.

## Passes
| Pass | Found | Fixed |
|---|---|---|
| 1 (`qa/pass-1`) | Interior views washed grey by additive floodlight beam cones; players read as pills; a mast blocked the aerial hero; stand views looked *from* the stand so availability tint was invisible | Beams fade out below 45–140 m camera height; slimmer players with caps; aerial yaw moved; stand click now frames the stand, "View from this stand" toggles the spectator view |
| 2 (`qa/pass-2`) | `<main>` captured pointer events → no stand hover/drag in the hero; north seat view staring into the sight screen; stand overview too close | `main` pointer-events-none (sections opt back in); seat views moved to upper tier, off-axis; overview pulled back to the far side of the outfield |
| 3–4 | Rays through the near roof missed the stand | Invisible per-stand hit hull (stand + roof) used for raycasts; idle drift pauses while hovering |
| 5 (`qa/pass-5`) | Mobile hero text covered the stadium; stand panel filled the phone; tablet portrait used desktop framing | Portrait framings for phones + portrait tablets; bottom gradient layout; compact stand sheet on mobile |
| 6 (`qa/pass-6`) | Desktop final CTA rendered black | Zero-area triangles from collinear points in the end-cap triangulation produced NaN normals that bloom spread over the frame; degenerate triangles are now skipped in `sweepProfile` |
| final (`qa/final`) | — | production build (`next start`), all viewports |

## Final results (production build)
| Check | Desktop 1440 | Tablet 834 | Mobile 390 |
|---|---|---|---|
| Console / page errors | 0 | 0 | 0 |
| Failed requests | 0 | 0 | 0 |
| Indicative FPS (tier forced high) | 51–61 | 60 | 59 |
| Screens | `qa/final/desktop-*.png` | `qa/final/tablet-*.png` | `qa/final/mobile-*.png` |

Only console warning: `THREE.Clock … deprecated` (emitted inside @react-three/fiber 9.8, not project code).
First-load `readyMs` in the final run was inflated (40 s desktop) by the server cold start; warm loads measured 1.0–3.2 s.

## Render budget (`?nofx`, single-pass stats incl. shadow pass)
| Tier | Draw calls aerial / interior | Triangles | Budget |
|---|---|---|---|
| high | 133 / 103 | ~299k | ≤200 / ≤600k ✓ |
| medium | 133 / 103 | ~284k | ✓ |
| low (phones) | 84 / 55 | ~86k | ≤80 calls: aerial 4 over, interior ✓ |

## Bundle (next build, gzip)
- Lazy 3D chunk (three + R3F + drei + postprocessing): **324 KB** (budget 350 ✓)
- Initial JS: **~228 KB** across 9 chunks (budget 200 — over by ~28 KB; React/Next runtime + motion + lenis)

## Functional checks
- Stand hover → glow + cursor tooltip (price, availability); click → flight + stand panel + seat-availability tint ✓
- Dock: 8 presets, zoom ±, reset, exit ✓ · Escape: closes stand, then exits explore ✓
- Wheel/pinch zoom only in Explore mode (page scroll locked there); outside it the page scrolls normally ✓
- Scroll moves the fixed camera: hero → aerial, matches → top, features → pitch, CTA → wide ✓
- Reduced motion: camera cuts instantly, reveal skipped (`qa/pass-6/desktop-reduced-*.png`) ✓
- No WebGL (`?nowebgl`): SVG plan fallback, all panels and stand data still work (`qa/pass-6/desktop-nowebgl*.png`) ✓
- Low tier on phones auto-selected: no seats/post, glow sprites keep the floodlight look (`qa/pass-6/mobile-lowtier-*.png`) ✓
- Focus ring visible (`qa/pass-6/desktop-focus.png`) ✓

## Not verified
- Real mid-range phone FPS (only Apple M3 measured).
- Motion smoothness was judged from timed stills, not a screen recording.
- Screen-reader pass (only semantic markup/labels checked by reading code).
