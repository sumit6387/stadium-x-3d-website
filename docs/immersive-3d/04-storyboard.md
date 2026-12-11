# Scene Storyboard: STADIUMX (cricket, Ashbourne Park)

World: one elliptical two-tier bowl around an oval outfield (semi-axes 75 × 68 m, x = east-west). Pitch strip runs north–south through the centre. 4 stands = 4 arcs of the bowl, separated by gaps at the diagonals where 4 floodlight masts stand. Dark city grid with lit windows outside, fading into fog.

```
                    N  NORTH STAND (sight screen, scoreboard on roof)
              mast ╭─────────────────╮ mast
                  ╱    ·  30-yd  ·    ╲
     W  WEST     │   ·     ▮       ·   │   EAST  E
     (ASHBOURNE  │  ·      ▮ pitch  ·  │   STAND
      lettering) │   ·     ▮       ·   │
                  ╲    ·         ·    ╱
              mast ╰─────────────────╯ mast
                    S  SOUTH STAND (sight screen, scoreboard on roof)
```

Order: aerial (load) → [Explore] interior → stand views on click → top / pitch via dock. Scroll (not exploring): hero = aerial · matches = top · features = pitch · final CTA = aerial-wide.

---
## aerial (`aerial`)
Purpose: first impression (R2). Camera desktop high SE, stadium right of centre, left 35% calm for hero text. Entrance: from higher/wider over 2.4 s; idle slow azimuth drift. UI: hero panel, CTAs. Hover stands → tooltip; click → stand view.

## interior (`interior`)
Lower-tier SW, row height, looking across the outfield to the pitch strip. Info panel slides in right; orbit/zoom/pan enabled (R6, R7).

## top (`top`)
Straight down; all 4 stands readable as a ring.

## pitch (`pitch`)
Behind the bowler's arm at the south stumps, 1.8 m high, looking down the strip to the north sight screen and scoreboard.

## north / south / east / west
Spectator view from the mid lower tier of each stand toward the centre. Click: stand glows cyan, others dim; seats in that stand show demo availability (bright = available); section panel shows name, tiers, demo price from, demo availability, view notes.

## After the world
Matches (3 fictional T20 fixtures) → Features (3 cards) → Final CTA → Footer.
