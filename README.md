<div align="center">

![One Line Neon Banner](./docs/banner.svg)

# ⚡ One Line Neon

**A zero-dependency HTML5 Canvas + Vanilla JavaScript One-Stroke Drawing Puzzle powered by an Eulerian graph engine, procedural Web Audio synthesis, and the Playgama Bridge SDK.**

[![Play on Playgama](https://img.shields.io/badge/▶%20Play%20Live-Playgama-06b6d4?style=for-the-badge)](https://playgama.ai/play/ocbpncm574x7zl)
![Dependencies](https://img.shields.io/badge/Runtime%20Dependencies-0-10b981?style=for-the-badge)
![Playgama Bridge](https://img.shields.io/badge/Playgama%20Bridge-v2.5.3-8b5cf6?style=for-the-badge)

</div>

---

## ✨ What Makes It Tick

One Line Neon challenges you to light up every line of a geometric constellation in **one continuous stroke**—without lifting or retracing exhausted paths. Every puzzle is procedurally generated with a deterministic seed and **mathematically verified** before it ever hits your screen.

### 🔮 Progressive Mechanics

| Unlock Tier | Mechanic | Visual Cue | Rule |
| :--- | :--- | :--- | :--- |
| **Levels 1+** | **Standard Edge** | Slate rail → Cyan/Violet neon glow | Traverse once in either direction |
| **Levels 5+** | **Double Edge** | Dual amber rails + midpoint `2` badge | Requires **2 passes** (`2 → 1 → ✓`) |
| **Levels 10+** | **One-Way Edge** | Animated flowing purple chevrons `››` | Travel strictly in arrow direction |
| **Levels 15+** | **Warp Portals** | Rotating magenta/lime rings + tether | Entering a portal teleports your stroke to its twin |

---

## 🧠 Graph Engine & Architecture

```mermaid
flowchart LR
    A["index.html<br/>Load Playgama Bridge SDK"] --> B["bridge.js<br/>initialize() + cloud storage"]
    B --> C["generator.js<br/>Seeded Eulerian Trail"]
    C --> D["graph.js<br/>validateEulerianGraph()"]
    D --> E["renderer.js<br/>High-DPI Canvas + FX"]
    D --> F["audio.js<br/>Web Audio Synth"]
    E -->|Pointer / Touch| G["PuzzleState<br/>Move Stack + DFS Hint Solver"]
    G --> E
    G --> F
```

- **Guaranteed Solvability (`src/graph.js` & `src/generator.js`):**
  - Uses an adjacency-list multigraph representation with `validateEulerianGraph()` verifying connectivity, Eulerian vertex degree parity (`0` or `2` odd-degree vertices on undirected graphs), and full solution-path execution.
  - Rejects collinear edge overlaps (`pointToSegmentDist` clearance checks) so nodes never sit awkwardly on top of unrelated segments.
  - **Smart Hint Solver:** Uses the generator's stored `solutionPath` when on-track, falls back to a bounded DFS solver (`getNextHintMove`) if you took an alternate branch, or highlights **Undo** if you hit a dead end—without wasting a hint.
- **Tactile Controls & Responsive High-DPI Canvas (`src/renderer.js`):**
  - Unified Mouse & Touch Pointer Events with generous magnetic hit-radius snapping and live rubber-band line preview.
  - Adapts seamlessly across desktop widescreen, mobile portrait/landscape, and `1:1` square windows with zero page scrollbars.
- **Zero-Asset Web Audio Engine (`src/audio.js`):**
  - Synthesizes pentatonic pitch-escalating connection chimes, warp sweeps, undo swooshes, error buzzes, win fanfare, and a soft ambient pad in real time.
- **Playgama Bridge SDK (`src/bridge.js`):**
  - Follows the Plain JS startup pipeline (`bridge.gameVersion` → `bridge.initialize()` → `setGameLoadingProgress` → `storage.get` → first frame → `game_ready`).
  - Persists progress & preferences through `bridge.storage` (with `localStorage` fallback when run offline).
  - Interstitial ads every 3 completed levels, opt-in Rewarded Ads (`+2 Hints`) granted strictly on `'rewarded'`, automatic audio/pause sync, 7-language localization (`en`, `ru`, `es`, `de`, `fr`, `pt`, `tr`), and Playgama telemetry (`level_start`, `level_complete`, `hint_used`, `performance_sample`).

---

## 📁 Project Structure

```text
one-stroke-neon/
├── index.html                  # App shell + Playgama Bridge v2 script
├── playgama-bridge-config.json # Ad placement & Bridge configuration
├── build.mjs                   # Zero-dependency production bundler -> dist/
├── docs/
│   └── banner.svg              # Vector hero graphic
├── src/
│   ├── graph.js                # Adjacency-list engine, Eulerian validator, DFS hint solver
│   ├── generator.js            # Seeded procedural level generator (Levels 1..∞)
│   ├── renderer.js             # High-DPI Canvas 2D neon renderer & particle FX
│   ├── audio.js                # Procedural Web Audio API synthesizer
│   ├── bridge.js               # Playgama Bridge wrapper + performance sampler
│   ├── i18n.js                 # 7-language localization dictionary
│   ├── styles.css              # Responsive dark-neon UI & modal styles
│   └── main.js                 # Game loop, input controller & HUD bindings
└── dist/                       # Ready-to-deploy production bundle
```

---

## 🚀 Run & Build Locally

Requires **Node.js 18+** (zero `npm install` needed to build or run):

```bash
# Build production bundle into dist/
node build.mjs

# Serve dist/ locally (any static server works)
npx serve dist
```

---

<div align="center">

**Built with HTML5 Canvas & Vanilla JS • Play live on [Playgama](https://playgama.ai/play/ocbpncm574x7zl)**

</div>
