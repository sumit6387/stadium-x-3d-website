# Design Specification: STADIUMX

## 1. Direction
**Revision 2026-12-11 (Q2/Q3):** sport is **cricket**, venue is fictional **Ashbourne Park, London**. Football-specific items below are replaced: rectangular pitch → oval outfield (boundary ≈ 75×68 m semi-axes) with a 20.12 m pitch strip, creases, stumps, 30-yard circle, boundary rope, sight screens; continuous bowl → elliptical two-tier bowl split into 4 stands by 4 floodlight masts (≈55 m) standing in the gaps; scoreboard screens on the N and S roofs. Seat lettering spells ASHBOURNE on the West stand.

**In two sentences:** A single night-lit cricket bowl floating in a dark city, its pitch glowing like a screen and its teal-blue seats catching cold floodlight, which the camera flies into, around and through like a broadcast drone. The UI is a thin layer of dark glass that names what you're looking at and what it costs, never more.

**Environment type:** architectural visualisation (night variant), chosen because the product *is* a venue and the decision a fan makes is spatial (where to sit). **Rejected:** stylised isometric miniature — reads as a toy, contradicts the PRD's "realistic stadium" and the reference.
**Experience mode:** Hybrid — explore-mode hero (100vh) + fixed canvas behind conventional sections, scroll moves the camera between presets.
**Reference DNA:** user reel (frames in `reference-frames/`).

### Reference DNA (user reel)
- **World:** one rounded-rectangle two-tier bowl, continuous seating, roof ring. Surrounding ground is near-black with a grid of tiny lit windows/streetlights (city at night). Brand name spelled in lighter seats on one stand.
- **Camera:** opens on a high aerial (~50° elevation, ~35° yaw); flights dive into the bowl to a stand-level view, then pan to the pitch; floodlight banks bloom heavily when in view.
- **Colour:** background #05070d-ish navy black; seats saturated teal-blue (#1b6f9a → #2aa6d6); pitch vivid green with mowing stripes, slightly emissive; LED ribbon boards amber/white; UI white text, tiny caps labels; one warm yellow CTA (we use PRD cyan instead).
- **Lighting:** dark-blue ambient, strong cold-white floodlight bloom from roof edge, roof underside dotted with small downlights.
- **Interaction:** hover a section → cyan highlight + floating tag "313 · KESTREL CORNER · UPPER TIER · 746 seats from $37"; bottom-left large section number + name; bottom-right seats/CTA.
- **Take:** bowl form, city-dot ground, teal seats, glowing striped pitch, LED ribbons with scrolling text, roof downlights, bloom, minimal tiny-caps UI, hover tag format.
- **Leave:** the Velmora brand, its yellow, the checkout panel (PRD forbids booking confirmation).

## 2. World concept
Metaphor: the stadium itself. 10-second test: "a ticketing site where I can look around the stadium and see prices per stand."

```
                 N  NORTH STAND (end, behind goal)
        ╭──────────────────────────────────╮
        │╲ corner                   corner╱│
   W    │  ┌────────────────────────────┐  │    E
 WEST   │  │        PITCH 105×68        │  │  EAST
 STAND  │  │   ○ centre    LED ribbon   │  │  STAND
(main)  │  └────────────────────────────┘  │
        │╱ corner                   corner╲│
        ╰──────────────────────────────────╯
                 S  SOUTH STAND
   roof ring above all · scoreboards on N & S roof edge · plaza + city grid outside
```

## 3. Colour tokens
| Token | Hex | Use |
|---|---|---|
| bg (= fog) | #050812 | page, canvas clear, fog |
| bg2 | #0B1220 | section surfaces |
| ground | #070b16 | terrain around stadium |
| concrete | #1a2233 / #232d42 | bowl structure, roof |
| seat | #1d6f9e | seats (instance tint varies ±) |
| seatLetter | #8fdcff | brand lettering seats |
| accent | #00C8FF | hover glow, CTAs, highlights |
| accent2 | #247BFF | secondary, gradients on buttons |
| grassA / grassB | #2f8f3a / #277a31 | mowing stripes |
| floodlight | #e8f4ff (emissive ×6) | light banks (bloom) |
| ledAmber | #ffb547 | ribbon text accents |
| ink / muted | #FFFFFF / #929BAD | text |
| glass | rgba(12,20,38,0.78) | panels |
Contrast: #fff on glass ≈ 15:1 · muted on glass ≈ 6.4:1 · #050812 on accent ≈ 10:1 (button text is dark on cyan).

## 4. Typography
Space Grotesk (display, 500–700) for headlines/numbers, Inter (400–600) for UI/body, both via `next/font/google` (self-hosted at build). H1 56–88px/0.95, bold, uppercase (PRD: "large bold"). Body 16–18px. Tiny caps labels 11px tracking 0.18em.

## 5. UI language
Panels: glass rgba(12,20,38,0.78) + blur 16px, radius 16px, 1px border white/8%, soft cyan glow only on active/hover. Buttons: primary = cyan fill, dark text, pill; secondary = glass outline pill. Preset dock = icon pills (Lucide). Spacing 4/8/12/16/24/32/48/64.

## 6. 3D art direction
"A floodlit match night seen from a broadcast drone." 1 unit = 1 m. Pitch 105×68. Materials (≤12, by role): concrete, concreteDark, seat (instanced, per-instance colour), grass (canvas texture with stripes + markings), roofSteel, glassDark, flood (emissive), downlight (emissive), led (canvas texture, scrolling), screen (canvas texture), cityWindows (emissive instanced), standHit (invisible/hover glow).
Lighting: hemisphere navy, one shadow-casting directional "floodlight key" from above, plus 4 point fills near roof corners; ACES-free → `AgXToneMapping`. Post (high): Bloom (mipmap, threshold ~0.9) + Vignette; medium: Bloom only; low: none.

## 7. Motion principles
Flights 1.6–2.4 s GSAP `power3.inOut` on a camera proxy, arcing up for long moves. Panel swap 350 ms. Ambient: LED ribbon scroll, floodlight shimmer, scoreboard clock, slow idle drift orbit on aerial. Reduced motion: instant cuts, ambient frozen.

## 8. Site structure
| Order | Section | Source | 3D? |
|---|---|---|---|
| 1 | Nav | PRD §5.1 | overlay |
| 2 | Hero + Explore + info panel + stands | §5.2–5.5 | full 3D |
| 3 | Upcoming Matches | §5.6 demo | fixed canvas behind (top view) |
| 4 | Features | §5.7 | canvas behind (pitch view) |
| 5 | Final CTA | §5.8 | canvas behind (aerial, lights) |
| 6 | Footer | §5.9 | — |

## 9. Assets
| Object | Source | Status |
|---|---|---|
| Bowl, stands, seats, roof, floodlights, boards, scoreboards, goals, city | procedural Three.js | to build |
| Team crests | inline SVG monograms (fictional teams) | to build |
| Stadium thumbnail | inline SVG icon of bowl | to build |
