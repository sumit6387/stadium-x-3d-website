# STADIUMX — immersive 3D stadium ticketing (demo)

Frontend-only Next.js landing page built around a procedural, floodlit 3D cricket ground (fictional venue "Ashbourne Park"). All prices, availability, teams and fixtures are demo data.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

QA screenshots (needs Google Chrome): `node scripts/qa.mjs "http://localhost:3000/?tier=high" docs/immersive-3d/qa/run --full`
URL flags for testing: `?tier=high|medium|low` (lock quality tier), `?nofx` (no post-processing), `?nowebgl` (fallback).

Design + build docs: `docs/immersive-3d/` (PRD analysis, clarifications, design spec, storyboard, architecture, QA report).

---

> **Original PRD below, kept verbatim.** Agreed deviations (see `docs/immersive-3d/02-clarifications.md`): the venue is a **cricket** ground instead of football, and it uses the fictional name **"Ashbourne Park"** instead of Emirates Stadium.

# PRD: Immersive 3D Stadium Ticketing Landing Page

## 1. Project Objective

Develop a premium, visually impressive, interactive 3D football stadium ticketing landing page inspired by the supplied reference video.

The website must create an immersive experience where visitors can explore a realistic football stadium through 3D camera movements, lighting effects, interactive seating sections and cinematic transitions.

The primary focus is visual quality, 3D rendering, smooth animations and modern UI/UX.

This project is FRONTEND ONLY.

Do not implement backend services, database, authentication, payment integration, admin panels or actual booking APIs.

## 2. Design Reference

Use the supplied reference video as the primary design inspiration.

Important visual characteristics:
- Dark cinematic interface.
- Realistic 3D football stadium.
- Aerial stadium visualization.
- Bright illuminated football pitch.
- Blue-toned seating and stadium lighting.
- Realistic stadium architecture.
- Smooth camera transitions.
- Floating dark UI panels.
- Minimal, premium typography.

Do not create a conventional sports website with a static hero banner.

The 3D stadium must be the main visual element of the entire landing page.

## 3. Technology Stack

- Next.js
- React
- TypeScript
- Three.js
- React Three Fiber
- Drei
- GSAP
- Tailwind CSS
- Framer Motion
- Lucide React

Use Zustand only if shared interactive state is required.

## 4. Overall Visual Direction

### Theme

Premium futuristic sports-ticketing platform.

### Colors

- Background: #050812
- Secondary background: #0B1220
- Primary accent: #00C8FF
- Secondary accent: #247BFF
- Text: #FFFFFF
- Muted text: #929BAD
- Glass panels: rgba(12, 20, 38, 0.78)

### Typography

Use modern typography such as:
- Inter
- Manrope
- Space Grotesk

### UI Style

- Dark glassmorphism.
- Thin subtle borders.
- Soft blue glows.
- Large cinematic visuals.
- Rounded floating panels.
- Minimal icons.
- Smooth micro-interactions.

## 5. Landing Page Layout

### Section 1: Navigation

Create a floating transparent navigation bar.

Left:
- Original brand logo: STADIUMX.

Center:
- Home
- Matches
- Stadiums
- About

Right:
- Explore Stadium button.
- Sign In button (visual only).

Navigation should have a transparent dark background with subtle blur.

### Section 2: Full-Screen 3D Hero

This is the most important component.

Create a full-screen interactive 3D football stadium.

Initial camera:
- Elevated aerial perspective.
- Stadium centered in the viewport.
- Entire stadium visible.
- Football pitch glowing in the center.
- Stadium seating illuminated with blue lighting.
- Dark surrounding environment.

3D environment:
- Detailed football stadium.
- Four large stands.
- Football pitch.
- Green grass texture.
- Pitch markings.
- Floodlights.
- Stadium roof.
- Seating rows.
- Advertising boards.
- Scoreboard.
- Stadium structural details.

Visual effects:
- Bloom and subtle glow.
- Ambient lighting.
- Directional lighting.
- Realistic shadows.
- Subtle atmospheric effects.
- Animated stadium lights.

The scene should feel cinematic and premium.

### Hero Text

Position a floating text panel on the left side.

Headline:

"YOUR GAME.
YOUR SEAT.
YOUR EXPERIENCE."

Description:

"Step inside the stadium before you even arrive. Explore every angle, discover your perfect view and experience the game differently."

CTA:
- Explore Stadium
- Discover Matches

Use large bold typography.

Keep the text readable without covering the stadium.

### Section 3: Interactive Stadium Exploration

When users click Explore Stadium:

- Smoothly transition the camera from aerial view to stadium interior.
- Move the camera towards the pitch.
- Change perspective to a spectator-level view.
- Reveal stadium seating details.
- Show stadium information panel.

Allow users to:
- Rotate the camera.
- Zoom in and out.
- Pan around.
- Reset camera.
- Switch between aerial and interior views.

Use GSAP for smooth cinematic camera transitions.

### Section 4: Stadium Information Panel

Create a floating information panel on the right side.

Content:
- Stadium name: Emirates Stadium (demo content).
- Location: London, United Kingdom.
- Capacity.
- Stadium type.
- Available seating categories.

Add a visual stadium thumbnail or icon.

Use glassmorphism styling.

### Section 5: Interactive Seating Visualization

Users should be able to interact with stadium seating sections.

Create four main stands:
- North Stand.
- South Stand.
- East Stand.
- West Stand.

When hovering over a stand:
- Highlight the stand with a blue glow.
- Display stand name.
- Show a floating information tooltip.
- Display a demo ticket price.
- Display a demo availability count.

When clicking a stand:
- Move the camera towards that stand.
- Highlight its seating area.
- Show a floating section details panel.

Use demo frontend data only.

### Section 6: Match Discovery

Create a visually attractive match section.

Heading:

"UPCOMING MATCHES"

Display three match cards.

Each card includes:
- Team logos.
- Home team.
- Away team.
- Match date.
- Match time.
- Stadium.
- Starting ticket price.
- Explore Stadium CTA.

Use dark cards with subtle borders and hover animations.

Use fictional or clearly illustrative demo match data.

### Section 7: Stadium Experience Features

Create three premium feature cards:

1. Explore in 3D
   "Experience every corner of the stadium in an immersive environment."

2. Find Your Perfect View
   "Explore seating areas and discover the best perspective."

3. Experience Every Moment
   "Discover a completely new way to experience live sports."

Use 3D-inspired visuals and subtle animations.

### Section 8: Final CTA

Create a full-width cinematic CTA.

Headline:

"THE BEST SEAT IS WAITING FOR YOU."

Description:

"Step into a new dimension of stadium experiences."

Button:
"EXPLORE THE STADIUM"

Use a stadium background with a subtle blue lighting effect.

### Section 9: Footer

Include:
- Logo.
- Navigation links.
- About.
- Contact.
- Privacy Policy.
- Terms.
- Social media icons.

Keep the footer minimal.

## 6. 3D Experience Requirements

### Camera Controls

Implement:
- Orbit controls.
- Zoom.
- Pan.
- Smooth camera transitions.
- Camera preset switching.

### Camera Presets

1. Aerial View.
2. Top View.
3. Interior View.
4. Pitch View.
5. North Stand View.
6. South Stand View.
7. East Stand View.
8. West Stand View.

### 3D Interactions

- Hover detection on stadium sections.
- Click detection on seating stands.
- Dynamic object highlighting.
- Camera movement towards selected sections.
- Reset camera functionality.

### 3D Asset Requirements

Use Blender-created GLB/GLTF stadium models where possible.

If a suitable model is unavailable, build the stadium procedurally using Three.js geometry.

Separate stadium stands into individually identifiable objects.

Use optimized materials and textures.

Do not use a static stadium image as a replacement for the interactive 3D environment.

## 7. Animations

Use GSAP and Framer Motion.

Required animations:

- Initial stadium reveal.
- Smooth camera zoom.
- Aerial-to-interior transition.
- Floating information panels.
- Text entrance animation.
- Button hover effects.
- Stadium section highlight.
- Smooth page scrolling.
- Match card reveal.

Animations should feel cinematic, not excessive.

## 8. Responsive Design

### Desktop
- Full-screen 3D experience.
- Floating navigation.
- Left-side hero text.
- Right-side floating information panels.

### Tablet
- Reduced 3D complexity.
- Responsive panels.
- Touch-based camera controls.

### Mobile
- Full-screen stadium experience.
- Touch rotation and zoom.
- Collapsible information panels.
- Simplified 3D model and lighting.

Prioritize desktop visual quality while ensuring mobile usability.

## 9. Performance Requirements

- Lazy-load the 3D stadium.
- Show an elegant loading screen.
- Optimize GLB models.
- Use compressed textures.
- Use instanced rendering for repeated geometry.
- Avoid unnecessary React re-renders during camera movement.
- Use adaptive rendering quality.
- Provide a fallback if WebGL is unavailable.
- Target 60 FPS on capable desktop devices.
- Target at least 30 FPS on supported mobile devices.

## 10. Frontend Demo Interactions

Since there is no backend, implement all interactions with local mock data.

The following should work:
- Navigation.
- Camera controls.
- Camera preset switching.
- Stand selection.
- Hover effects.
- Match card interactions.
- Demo seat selection if included.
- Price and availability display.
- Responsive menu.
- CTA navigation.

Do not create fake payment success or actual booking confirmations.

## 11. Project Structure

Suggested structure:

```
src/
  app/
    page.tsx
    layout.tsx
    globals.css

  components/
    layout/
      Navbar.tsx
      Footer.tsx

    hero/
      HeroSection.tsx
      HeroContent.tsx

    stadium/
      StadiumCanvas.tsx
      StadiumModel.tsx
      StadiumCamera.tsx
      StadiumControls.tsx
      StadiumLighting.tsx
      StadiumInteraction.tsx
      StadiumInfoPanel.tsx

    matches/
      MatchSection.tsx
      MatchCard.tsx

    sections/
      FeaturesSection.tsx
      FinalCTA.tsx

  data/
    matches.ts
    stadium.ts

  hooks/
    useStadiumCamera.ts
    useStadiumInteraction.ts

  store/
    stadiumStore.ts

  types/
    stadium.ts

public/
  models/
    stadium.glb

  textures/
  images/
  logos/
```

## 12. Development Deliverables

Deliver only:

1. Complete responsive landing page.
2. Real interactive 3D stadium.
3. Cinematic camera transitions.
4. Interactive seating stands.
5. Floating information panels.
6. Match discovery section.
7. Features section.
8. Footer.
9. Loading and fallback states.
10. Optimized frontend code.

## 13. Final Quality Standard

The final website should look like a premium next-generation sports technology product.

The first impression must be a stunning 3D stadium, not a traditional website banner.

The 3D environment must remain the central focus throughout the landing page.

Prioritize:
1. Realistic stadium model.
2. High-quality lighting.
3. Cinematic camera movement.
4. Smooth interactions.
5. Premium typography.
6. Clean and minimal interface.
7. High performance.

Do not build backend functionality or additional website modules outside this scope.
