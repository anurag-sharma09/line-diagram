# One Line Neon

A zero-dependency HTML5 Canvas + Vanilla JavaScript **One-Stroke Drawing Puzzle** game with an adjacency-list Eulerian graph engine, procedural level generator, Web Audio API sound effects, and Playgama Bridge SDK integration.

## Play Online
- Playgama: https://playgama.ai/play/ocbpncm574x7zl

## Features
- **Eulerian Graph Engine (`src/graph.js`):** Adjacency-list representation with `validateEulerianGraph` validation and bounded DFS hint solver.
- **Procedural Level Generator (`src/generator.js`):** Deterministic seeded generation guaranteeing 100% solvability with progressive mechanics:
  - Standard single-pass edges (Levels 1+)
  - Double-pass edges with dual amber rails & counters (Levels 5+)
  - Directional one-way edges with animated chevrons (Levels 10+)
  - Paired warp portals (Levels 15+)
- **Responsive High-DPI Canvas (`src/renderer.js`):** Mouse drag and touch input with hit-radius snapping, rubber-band preview, particle bursts, and responsive scaling across desktop, mobile portrait/landscape, and 1:1 viewports.
- **Procedural Web Audio (`src/audio.js`):** Pentatonic pitch-escalating chimes, warp sweep, undo swoosh, error buzz, win fanfare, and ambient synth pad.
- **Playgama Bridge SDK (`src/bridge.js`):** Lifecycle initialization, cloud/Bridge storage (with offline `localStorage` fallback), interstitial and rewarded hint ads, localization (`en`, `ru`, `es`, `de`, `fr`, `pt`, `tr`), and telemetry events.

## Build
```bash
node build.mjs
```
Outputs the production bundle to `dist/`.
