# Architecture Plan: STADIUMX

## 1. Stack
| Concern | Choice | Version | Why |
|---|---|---|---|
| Framework | Next.js App Router (PRD) | 16.5.1 | PRD |
| 3D | three + @react-three/fiber + drei | 0.187 / 9.8.2 / 10.7.9 | |
| Post | @react-three/postprocessing (Bloom, Vignette) | 3.2.2 | PRD asks for bloom |
| State | zustand | 5.1 | DOM ↔ Canvas bridge |
| Motion | gsap (camera flights, reveal), motion (DOM panels) | 3.15 / 15 | PRD (GSAP + Framer Motion) |
| Scroll | lenis | 1.3 | PRD "smooth page scrolling" |
| Styling | Tailwind v4 | 4.3 | PRD |
| Icons | lucide-react | 1.x | PRD |
| QA | playwright (dev) | 1.66 | screenshots |

## 2. Module map (follows PRD §11, adapted)
```
src/app/            layout.tsx (fonts, meta) · page.tsx (server; sections) · globals.css (tokens)
src/types/stadium.ts
src/data/stadium.ts   venue, stands, camera presets (single source of truth)
src/data/matches.ts
src/store/stadiumStore.ts   view, nonce, exploring, hoveredStand, selectedStand, tier, ready + cameraBridge
src/hooks/            useReducedMotion, useSmoothScroll (lenis), useScrollViews (IO → view)
src/components/layout/      Navbar, Footer
src/components/hero/        HeroSection (client shell: canvas + overlays), HeroContent
src/components/stadium/     StadiumCanvas (Canvas; dynamic ssr:false) · StadiumModel · StadiumCamera (CameraControls + GSAP flights)
                            StadiumLighting · StadiumEffects · parts/{Bowl,Field,Masts,City,Scoreboards} · geometry.ts · textures.ts · materials.ts
                            DOM: StadiumControls (preset dock, zoom, reset, exit) · StadiumInfoPanel · StandPanel · StandTooltip · Loader · Fallback
src/components/matches/     MatchSection, MatchCard, Crest
src/components/sections/    FeaturesSection, FinalCTA
```
Rule: DOM components never import `three`/`@react-three/*`; the Canvas chunk is loaded with `next/dynamic({ ssr:false })`.

## 3. Data flow
`data/stadium.ts` → store → StadiumCamera (flights), Bowl (hover/selected glow, seat availability tint), DOM panels/tooltip/dock.
Inputs calling store actions: nav + hero CTAs (`explore`), dock (`go`), stand pointer events (`hover`, `selectStand`), section IntersectionObserver (`go` when not exploring), Escape key.
`cameraBridge` (plain object in store module) exposes `zoom(f)` from the Canvas to DOM buttons.

## 4. Scene parts
| Part | Technique | Est. draw calls | Est. tris |
|---|---|---|---|
| Bowl: 4 stands (stepped sweep, vertex-coloured treads) + end caps; invisible hit hull per stand for raycasts | custom BufferGeometry per stand | 4 | ~45k |
| Seats | 1 InstancedMesh per stand, 4-tri seat, per-instance colour (lettering, availability) | 4 | ~150k (high/med only) |
| Roofs + LED edge + downlights | sweep + instanced planes | ~10 | ~10k |
| Concourse LED ribbon, perimeter boards | sweep strips + scrolling CanvasTexture | 2 | <5k |
| Field: outfield (CanvasTexture stripes, circle, square), pitch strip, creases, stumps, sight screens, rope | ~10 meshes | ~10 | <5k |
| Masts ×4: shaft, head frame, lamps (instanced), glow sprites, light cones | | ~12 | <10k |
| City: instanced buildings + Points lights | | 3 | ~10k |

## 5. Quality tiers
| Setting | high | medium | low (coarse pointer / <768px / ≤4GB) |
|---|---|---|---|
| DPR | [1,2] | [1,1.5] | [1,1.25] |
| Shadows | 2048 | 1024 | off |
| Post | Bloom + Vignette | Bloom | none (glow sprites carry the look) |
| Seats instanced | yes | yes | no (treads are seat-coloured) |
| City buildings | 100% | 60% | 30% |
`PerformanceMonitor` steps down only.

## 6. Loading
Server-rendered DOM (nav, hero copy, sections) paints first → lazy 3D chunk → canvas fades in on `ready` → GSAP "lights-on" reveal + camera descent. No-WebGL → Fallback (SVG bowl + all DOM content).

## 7. QA contract
`window.__sceneReady`, `[data-view]` on dock buttons, `[data-stand]` on stand buttons.

## 8. Risks
| Risk | Mitigation |
|---|---|
| 150k seat tris on weak GPUs | tiers; seats off on low |
| Wheel hijack | zoom only in Explore mode (page scroll locked + Exit button + Esc) |
| Bloom washes out UI legibility | text always on glass panels |

## 9. Measured (see 06-qa-report.md)
high: 133 draw calls / ~299k tris · low: 84 / ~86k · lazy 3D chunk 324 KB gz · initial JS ~228 KB gz.
