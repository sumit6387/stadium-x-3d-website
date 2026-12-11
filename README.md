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
