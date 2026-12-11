# PRD Analysis: STADIUMX — Immersive 3D Stadium Ticketing Landing Page

Source: PRD pasted in chat (sections 1–13) · Read: all · Date: 2026-12-11

## 1. Summary
- **Product:** a sports-ticketing platform that lets fans explore a stadium in 3D before choosing where to sit.
- **Audience:** football fans buying match tickets (not stated explicitly; inferred from copy).
- **Core problem:** fans buy seats without knowing the view.
- **Value proposition:** "Step inside the stadium before you even arrive" — see every angle, find the perfect view.
- **Primary conversion:** Explore Stadium (enter 3D exploration). **Secondary:** Discover Matches → match cards.

## 2. Extraction
| # | Area | Findings | Status |
|---|---|---|---|
| 1 | Product overview | Premium futuristic sports-ticketing landing page (§1, §4) | stated |
| 2 | Business objectives | Visual quality, 3D, smooth animation (§1, §13) | stated (not measurable) |
| 3 | Target audience | — | not stated |
| 4 | Personas | — | not stated |
| 5 | Core problems | Implicit: unknown seat view | inferred |
| 6 | Value proposition | Hero + final CTA copy (§5.2, §5.8) | stated |
| 7 | Website objectives | Explore Stadium, Discover Matches | stated |
| 8 | Required pages | One landing page | stated |
| 9 | Sections | Nav, 3D hero, exploration, info panel, seating, matches, features, final CTA, footer (§5) | stated |
| 10 | Product features | 3D exploration, stand pricing/availability, match discovery | stated |
| 11 | User journeys | Land → aerial stadium → Explore → stand hover/click → matches | stated |
| 12 | Functional reqs | Orbit/zoom/pan/reset, 8 camera presets, hover/click stands, responsive menu (§6, §10) | stated |
| 13 | Content | All copy given; demo data for stadium, prices, matches | stated (demo) |
| 14 | Integrations | none — frontend only (§1) | stated |
| 15 | Branding | STADIUMX, colours §4, Inter/Manrope/Space Grotesk | stated |
| 16 | Technical | Next.js, React, TS, Three, R3F, Drei, GSAP, Tailwind, Framer Motion, Lucide, Zustand (§3) | stated |
| 17 | SEO | — | not stated → title/description meta only |
| 18 | Accessibility | — | not stated → WCAG 2.2 AA assumed |
| 19 | Performance | 60 fps desktop, ≥30 fps mobile, lazy 3D, loader, WebGL fallback, instancing, adaptive quality (§9) | stated |

## 3. Requirements register
| ID | Requirement | Source | Class | Notes |
|---|---|---|---|---|
| R1 | Floating blurred nav: STADIUMX logo, Home/Matches/Stadiums/About, Explore + Sign In (visual) | §5.1 | Mandatory | |
| R2 | Full-screen 3D stadium hero, aerial, pitch glowing, blue seating, dark env | §5.2 | Mandatory | centrepiece |
| R3 | Stadium detail: 4 stands, pitch + markings, floodlights, roof, seat rows, ad boards, scoreboard, structure | §5.2 | Mandatory | procedural |
| R4 | Bloom, ambient + directional light, shadows, atmosphere, animated lights | §5.2 | Mandatory | |
| R5 | Hero text panel left, given copy, 2 CTAs | §5.2 | Mandatory | |
| R6 | Explore: GSAP flight aerial → interior spectator view, info panel shown | §5.3 | Mandatory | |
| R7 | Rotate, zoom, pan, reset, aerial/interior switch | §5.3, §6 | Mandatory | |
| R8 | Stadium info panel right (name, location, capacity, type, categories, thumbnail/icon) | §5.4 | Mandatory | "Emirates Stadium (demo content)" |
| R9 | 4 stands: hover glow + tooltip (name, price, availability); click → fly + highlight + details panel | §5.5, §6 | Mandatory | |
| R10 | Upcoming Matches: 3 cards (logos, teams, date, time, stadium, from-price, CTA) | §5.6 | Mandatory | fictional teams |
| R11 | 3 feature cards with given copy | §5.7 | Mandatory | |
| R12 | Final CTA with stadium background | §5.8 | Mandatory | |
| R13 | Footer: logo, links, About/Contact/Privacy/Terms, social icons | §5.9 | Mandatory | links are `#` |
| R14 | 8 camera presets | §6 | Mandatory | |
| R15 | Animations: reveal, zoom, transitions, panels, text, hover, highlight, scroll, card reveal | §7 | Mandatory | |
| R16 | Responsive: desktop/tablet/mobile, touch controls, collapsible panels, simplified mobile 3D | §8 | Mandatory | |
| R17 | Lazy 3D, loader, instancing, adaptive quality, no-WebGL fallback, FPS targets | §9 | Mandatory | |
| R18 | No backend, no fake payment/booking confirmation | §1, §10 | Mandatory | |
| R19 | Demo seat selection | §10 | Optional | "if included" |
| R20 | GLB from Blender where possible | §6 | Unclear | Blender unavailable → procedural (allowed by PRD) |

## 4. Contradictions
| Conflict | Between | Resolution |
|---|---|---|
| Wheel zoom vs. page scroll | R7 (zoom) vs. scrolling landing page | Wheel/pinch zoom only active in **Explore mode**; outside it the wheel scrolls the page. Zoom ± buttons always available. |
| "3D central throughout" vs. conventional sections | §13 vs. §5.6–5.9 | Canvas is fixed behind the whole page; sections are dark glass layers over it; scroll moves the camera between presets. |
| Real venue name with invented prices | R8 "Emirates Stadium (demo)" | Kept per PRD, labelled "Demo data" in UI. Confirm at Gate A. |
| Reference shows checkout | reel vs. R18 | No checkout; stand panel ends at "Demo only — booking not available". |

## 5. Feature → 3D mapping
| Product feature | 3D concept | Interaction | Supporting UI | Priority |
|---|---|---|---|---|
| See the venue before arriving | Night aerial of the whole bowl with city lights around | drag-orbit, Explore button flies inside | Hero panel | Mandatory |
| Pick a stand by view & price | 4 stands as separate meshes | hover glow + tooltip; click flies to spectator view from that stand | Stand tooltip + section panel | Mandatory |
| Experience atmosphere | floodlight bloom, LED ribbon ticker, scoreboard, animated light sweep | ambient | — | Mandatory |
| Camera presets | 8 framings | preset dock buttons | Controls dock | Mandatory |
| Match discovery | stays 2D (cards); CTA flies camera to interior | click | Cards | Mandatory |

**Stays 2D:** match list, features, final CTA copy, footer.

## 6. Station grouping
| Station (preset) | Covers | Hero object |
|---|---|---|
| aerial | first impression, R2 | whole bowl + city |
| top | layout overview | pitch + 4 stands from above |
| interior | R6 | pitch from lower-tier corner |
| pitch | atmosphere | stands + roof from pitch level |
| north / south / east / west | R9 | view from that stand |

## 7. Gaps ranked by impact
1. Sport: PRD says football, project folder is "CricketStadium" → ask at Gate A.
2. Real venue name → ask at Gate A (recommended: follow PRD, labelled demo).
3. Audience/SEO/a11y → defaults (fans; basic meta; WCAG 2.2 AA).
