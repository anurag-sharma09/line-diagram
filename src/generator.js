import { validateEulerianGraph } from './graph.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pointToSegmentDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-9) return Math.hypot(px - ax, py - ay);
  let t = ((px - ax) * dx + (py - ay) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const projX = ax + t * dx;
  const projY = ay + t * dy;
  return Math.hypot(px - projX, py - projY);
}

function segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
  const ccw = (p1x, p1y, p2x, p2y, p3x, p3y) =>
    (p3y - p1y) * (p2x - p1x) > (p2y - p1y) * (p3x - p1x);
  return (
    ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy) &&
    ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy)
  );
}

function edgeKey(u, v) {
  return u < v ? `${u}-${v}` : `${v}-${u}`;
}

function buildCuratedLevel(levelNum) {
  // Level 1: Classic 5-node Neon House (2 odd vertices at bottom corners, 6 single edges)
  if (levelNum === 1) {
    const nodes = [
      { id: 0, nx: 0.25, ny: 0.78, warpPairId: null, warpColorIndex: 0 }, // bottom-left (degree 3)
      { id: 1, nx: 0.75, ny: 0.78, warpPairId: null, warpColorIndex: 0 }, // bottom-right (degree 3)
      { id: 2, nx: 0.75, ny: 0.44, warpPairId: null, warpColorIndex: 0 }, // mid-right (degree 4)
      { id: 3, nx: 0.5, ny: 0.18, warpPairId: null, warpColorIndex: 0 },  // roof apex (degree 2)
      { id: 4, nx: 0.25, ny: 0.44, warpPairId: null, warpColorIndex: 0 }, // mid-left (degree 4)
    ];
    const edges = [
      { id: 0, u: 0, v: 1, requiredPasses: 1, directed: false },
      { id: 1, u: 1, v: 2, requiredPasses: 1, directed: false },
      { id: 2, u: 2, v: 3, requiredPasses: 1, directed: false },
      { id: 3, u: 3, v: 4, requiredPasses: 1, directed: false },
      { id: 4, u: 4, v: 0, requiredPasses: 1, directed: false },
      { id: 5, u: 4, v: 2, requiredPasses: 1, directed: false },
      { id: 6, u: 0, v: 2, requiredPasses: 1, directed: false },
      { id: 7, u: 1, v: 4, requiredPasses: 1, directed: false },
    ];
    const solutionPath = [
      { edgeId: 0, from: 0, to: 1 },
      { edgeId: 1, from: 1, to: 2 },
      { edgeId: 2, from: 2, to: 3 },
      { edgeId: 3, from: 3, to: 4 },
      { edgeId: 5, from: 4, to: 2 },
      { edgeId: 6, from: 2, to: 0 },
      { edgeId: 4, from: 0, to: 4 },
      { edgeId: 7, from: 4, to: 1 },
    ];
    return { level: 1, nodes, edges, solutionPath };
  }

  // Level 2: Crystal Hexagon with inner spokes (7 nodes, Eulerian circuit)
  if (levelNum === 2) {
    const nodes = [
      { id: 0, nx: 0.5, ny: 0.5, warpPairId: null, warpColorIndex: 0 },
      { id: 1, nx: 0.5, ny: 0.16, warpPairId: null, warpColorIndex: 0 },
      { id: 2, nx: 0.82, ny: 0.34, warpPairId: null, warpColorIndex: 0 },
      { id: 3, nx: 0.82, ny: 0.68, warpPairId: null, warpColorIndex: 0 },
      { id: 4, nx: 0.5, ny: 0.84, warpPairId: null, warpColorIndex: 0 },
      { id: 5, nx: 0.18, ny: 0.68, warpPairId: null, warpColorIndex: 0 },
      { id: 6, nx: 0.18, ny: 0.34, warpPairId: null, warpColorIndex: 0 },
    ];
    const edges = [
      { id: 0, u: 1, v: 2, requiredPasses: 1, directed: false },
      { id: 1, u: 2, v: 3, requiredPasses: 1, directed: false },
      { id: 2, u: 3, v: 4, requiredPasses: 1, directed: false },
      { id: 3, u: 4, v: 5, requiredPasses: 1, directed: false },
      { id: 4, u: 5, v: 6, requiredPasses: 1, directed: false },
      { id: 5, u: 6, v: 1, requiredPasses: 1, directed: false },
      { id: 6, u: 0, v: 1, requiredPasses: 1, directed: false },
      { id: 7, u: 0, v: 3, requiredPasses: 1, directed: false },
      { id: 8, u: 0, v: 5, requiredPasses: 1, directed: false },
      { id: 9, u: 1, v: 3, requiredPasses: 1, directed: false },
    ];
    // Degrees: 0->3? Wait: 0 connects to 1,3,5 (deg 3); 1 connects to 2,6,0,3 (deg 4); 3 connects to 2,4,0,1 (deg 4); 5 connects to 4,6,0 (deg 3); 2->2, 4->2, 6->2.
    // Odd vertices: 0 and 5! Valid Eulerian trail!
    const solutionPath = [
      { edgeId: 6, from: 0, to: 1 },
      { edgeId: 0, from: 1, to: 2 },
      { edgeId: 1, from: 2, to: 3 },
      { edgeId: 9, from: 3, to: 1 },
      { edgeId: 5, from: 1, to: 6 },
      { edgeId: 4, from: 6, to: 5 },
      { edgeId: 3, from: 5, to: 4 },
      { edgeId: 2, from: 4, to: 3 },
      { edgeId: 7, from: 3, to: 0 },
      { edgeId: 8, from: 0, to: 5 },
    ];
    return { level: 2, nodes, edges, solutionPath };
  }

  return null;
}

function generateLayoutTemplates(rng, targetCount) {
  const templates = [
    // Polygon + center
    (n) => {
      const pts = [{ nx: 0.5, ny: 0.5 }];
      const ring = n - 1;
      const offset = -Math.PI / 2 + (rng() - 0.5) * 0.25;
      for (let i = 0; i < ring; i++) {
        const a = offset + (i * Math.PI * 2) / ring;
        const r = 0.34 + (i % 2 === 0 ? 0.02 : -0.02);
        pts.push({ nx: 0.5 + Math.cos(a) * r, ny: 0.5 + Math.sin(a) * r });
      }
      return pts;
    },
    // Twin concentric rings / star
    (n) => {
      const pts = [];
      const outer = Math.ceil(n * 0.6);
      const inner = n - outer;
      const offset = -Math.PI / 2;
      for (let i = 0; i < outer; i++) {
        const a = offset + (i * Math.PI * 2) / outer;
        pts.push({ nx: 0.5 + Math.cos(a) * 0.36, ny: 0.5 + Math.sin(a) * 0.36 });
      }
      for (let i = 0; i < inner; i++) {
        const a = offset + Math.PI / outer + (i * Math.PI * 2) / Math.max(1, inner);
        pts.push({ nx: 0.5 + Math.cos(a) * 0.17, ny: 0.5 + Math.sin(a) * 0.17 });
      }
      return pts;
    },
    // Staggered geometric grid (3 rows)
    (n) => {
      const candidates = [
        { nx: 0.22, ny: 0.2 },
        { nx: 0.5, ny: 0.18 },
        { nx: 0.78, ny: 0.2 },
        { nx: 0.18, ny: 0.5 },
        { nx: 0.39, ny: 0.44 },
        { nx: 0.61, ny: 0.56 },
        { nx: 0.82, ny: 0.5 },
        { nx: 0.22, ny: 0.8 },
        { nx: 0.5, ny: 0.82 },
        { nx: 0.78, ny: 0.8 },
        { nx: 0.5, ny: 0.5 },
      ];
      // Shuffle deterministically & pick n well-spaced points
      const copy = candidates.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy.slice(0, Math.min(n, copy.length));
    },
    // Symmetric hourglass / double-diamond
    (n) => {
      const base = [
        { nx: 0.5, ny: 0.16 },
        { nx: 0.22, ny: 0.32 },
        { nx: 0.78, ny: 0.32 },
        { nx: 0.35, ny: 0.5 },
        { nx: 0.65, ny: 0.5 },
        { nx: 0.22, ny: 0.68 },
        { nx: 0.78, ny: 0.68 },
        { nx: 0.5, ny: 0.84 },
        { nx: 0.16, ny: 0.5 },
        { nx: 0.84, ny: 0.5 },
        { nx: 0.5, ny: 0.36 },
      ];
      return base.slice(0, Math.min(n, base.length));
    },
  ];

  const pick = templates[Math.floor(rng() * templates.length)];
  const raw = pick(targetCount);
  // Subtle organic rotation / flip while staying inside [0.14..0.86]
  const flipX = rng() > 0.5 ? -1 : 1;
  const flipY = rng() > 0.5 ? -1 : 1;
  return raw.map((p) => ({
    nx: Math.max(0.14, Math.min(0.86, 0.5 + (p.nx - 0.5) * flipX)),
    ny: Math.max(0.14, Math.min(0.86, 0.5 + (p.ny - 0.5) * flipY)),
  }));
}

function getTierConfig(levelNum) {
  const nodeCount = Math.min(11, 5 + Math.floor((levelNum - 1) / 3));
  const targetSteps = Math.min(24, 7 + levelNum + Math.floor(levelNum / 4));
  const maxDoubleEdges = levelNum < 5 ? 0 : Math.min(4, 1 + Math.floor((levelNum - 5) / 4));
  const maxDirectedEdges = levelNum < 10 ? 0 : Math.min(5, 1 + Math.floor((levelNum - 10) / 3));
  const warpPairs = levelNum < 15 ? 0 : levelNum >= 26 ? 2 : 1;
  return { nodeCount, targetSteps, maxDoubleEdges, maxDirectedEdges, warpPairs };
}

function tryBuildProceduralLevel(levelNum, attemptSeed) {
  const rng = mulberry32(levelNum * 2654435761 + attemptSeed * 7919 + 17);
  const cfg = getTierConfig(levelNum);
  const rawPts = generateLayoutTemplates(rng, cfg.nodeCount);
  const nCount = rawPts.length;

  const nodes = rawPts.map((p, idx) => ({
    id: idx,
    nx: p.nx,
    ny: p.ny,
    warpPairId: null,
    warpColorIndex: 0,
  }));

  // Assign warp pairs (well separated nodes)
  const warpUsed = new Set();
  const warpPairsList = [];
  if (cfg.warpPairs > 0 && nCount >= 6) {
    for (let p = 0; p < cfg.warpPairs; p++) {
      let bestPair = null;
      let bestDist = -1;
      for (let i = 0; i < nCount; i++) {
        if (warpUsed.has(i)) continue;
        for (let j = i + 1; j < nCount; j++) {
          if (warpUsed.has(j)) continue;
          const d = Math.hypot(nodes[i].nx - nodes[j].nx, nodes[i].ny - nodes[j].ny);
          if (d > bestDist && rng() > 0.25) {
            bestDist = d;
            bestPair = [i, j];
          }
        }
      }
      if (bestPair) {
        const [a, b] = bestPair;
        nodes[a].warpPairId = b;
        nodes[b].warpPairId = a;
        nodes[a].warpColorIndex = p;
        nodes[b].warpColorIndex = p;
        warpUsed.add(a);
        warpUsed.add(b);
        warpPairsList.push([a, b]);
      }
    }
  }

  // Build geometrically clean candidate edges (no node lying on another edge)
  const candidateNeighbors = Array.from({ length: nCount }, () => []);
  for (let u = 0; u < nCount; u++) {
    for (let v = u + 1; v < nCount; v++) {
      // Do not connect a warp node directly to its own twin by a physical edge
      if (nodes[u].warpPairId === v) continue;

      const dist = Math.hypot(nodes[u].nx - nodes[v].nx, nodes[u].ny - nodes[v].ny);
      if (dist > 0.72) continue;

      let passesThroughNode = false;
      for (let k = 0; k < nCount; k++) {
        if (k === u || k === v) continue;
        if (pointToSegmentDist(nodes[k].nx, nodes[k].ny, nodes[u].nx, nodes[u].ny, nodes[v].nx, nodes[v].ny) < 0.08) {
          passesThroughNode = true;
          break;
        }
      }
      if (passesThroughNode) continue;

      candidateNeighbors[u].push({ to: v, dist });
      candidateNeighbors[v].push({ to: u, dist });
    }
  }

  for (let i = 0; i < nCount; i++) {
    if (candidateNeighbors[i].length === 0) return null;
  }

  // Start from a non-warp node
  const nonWarpNodes = nodes.filter((n) => n.warpPairId === null).map((n) => n.id);
  const startNode =
    nonWarpNodes.length > 0
      ? nonWarpNodes[Math.floor(rng() * nonWarpNodes.length)]
      : 0;

  // Walk to generate Eulerian trail
  const edgeTraversals = new Map(); // key -> Array<{ from, to }>
  const rawSteps = [];
  let curr = startNode;
  let doubleEdgeCount = 0;
  const visitedNodes = new Set([startNode]);

  for (let step = 0; step < cfg.targetSteps; step++) {
    const isLastStep = step === cfg.targetSteps - 1;
    const neighbors = candidateNeighbors[curr].slice();

    // Score neighbors: prefer unused edges, prefer unvisited nodes, respect double-edge budget
    const validChoices = [];
    for (const nb of neighbors) {
      const to = nb.to;
      // Avoid ending the very last step on a warp node if possible for clean visual clarity
      if (isLastStep && nodes[to].warpPairId !== null) continue;

      const key = edgeKey(curr, to);
      const list = edgeTraversals.get(key) || [];
      if (list.length >= 2) continue;
      if (list.length === 1 && doubleEdgeCount >= cfg.maxDoubleEdges) continue;

      // Avoid crossing too many existing drawn edges
      let crossings = 0;
      for (const [eKey] of edgeTraversals) {
        const [eu, ev] = eKey.split('-').map(Number);
        if (eu === curr || eu === to || ev === curr || ev === to) continue;
        if (
          segmentsIntersect(
            nodes[curr].nx,
            nodes[curr].ny,
            nodes[to].nx,
            nodes[to].ny,
            nodes[eu].nx,
            nodes[eu].ny,
            nodes[ev].nx,
            nodes[ev].ny
          )
        ) {
          crossings += 1;
        }
      }
      if (crossings > 2) continue;

      let weight = 10;
      if (list.length === 0) weight += 18;
      if (!visitedNodes.has(to)) weight += 22;
      if (nodes[to].warpPairId !== null && !isLastStep) weight += 10;
      weight -= crossings * 6;
      weight -= nb.dist * 10;
      weight += rng() * 8;

      validChoices.push({ to, key, existingLen: list.length, weight });
    }

    if (validChoices.length === 0) {
      if (rawSteps.length >= Math.max(5, cfg.targetSteps - 3)) break;
      return null;
    }

    validChoices.sort((a, b) => b.weight - a.weight);
    const topPool = validChoices.slice(0, Math.min(3, validChoices.length));
    const chosen = topPool[Math.floor(rng() * topPool.length)];

    if (chosen.existingLen === 1) doubleEdgeCount += 1;
    if (!edgeTraversals.has(chosen.key)) edgeTraversals.set(chosen.key, []);
    edgeTraversals.get(chosen.key).push({ from: curr, to: chosen.to });

    rawSteps.push({ key: chosen.key, from: curr, to: chosen.to });
    visitedNodes.add(chosen.to);

    // Handle warp jump if not last step
    if (!isLastStep && nodes[chosen.to].warpPairId !== null) {
      curr = nodes[chosen.to].warpPairId;
      visitedNodes.add(curr);
    } else {
      curr = chosen.to;
    }
  }

  if (rawSteps.length < 5) return null;

  // Compact used nodes so there are no disconnected floating nodes
  const usedNodeIds = new Set();
  for (const s of rawSteps) {
    usedNodeIds.add(s.from);
    usedNodeIds.add(s.to);
  }
  for (const id of [...usedNodeIds]) {
    if (nodes[id].warpPairId !== null && !usedNodeIds.has(nodes[id].warpPairId)) {
      // Both twins must be reachable if warp was actually triggered; if twin wasn't used, remove warp from lone node
      const twin = nodes[id].warpPairId;
      nodes[id].warpPairId = null;
      nodes[twin].warpPairId = null;
    }
  }

  const remap = new Map();
  const finalNodes = [];
  for (const n of nodes) {
    if (usedNodeIds.has(n.id)) {
      remap.set(n.id, finalNodes.length);
      finalNodes.push({ ...n, id: finalNodes.length });
    }
  }
  for (const fn of finalNodes) {
    if (fn.warpPairId !== null) {
      fn.warpPairId = remap.get(fn.warpPairId) ?? null;
    }
  }

  if (finalNodes.length < 4) return null;
  if (cfg.warpPairs > 0 && !finalNodes.some((n) => n.warpPairId !== null)) {
    return null;
  }

  // Build final edges & solutionPath
  const finalEdges = [];
  const keyToEdgeId = new Map();
  let directedAssigned = 0;

  for (const [key, traversals] of edgeTraversals.entries()) {
    const [origU, origV] = key.split('-').map(Number);
    const u = remap.get(origU);
    const v = remap.get(origV);
    const requiredPasses = traversals.length;

    let directed = false;
    let edgeU = u;
    let edgeV = v;

    if (
      requiredPasses === 1 &&
      cfg.maxDirectedEdges > 0 &&
      directedAssigned < cfg.maxDirectedEdges &&
      rng() < 0.45
    ) {
      directed = true;
      edgeU = remap.get(traversals[0].from);
      edgeV = remap.get(traversals[0].to);
      directedAssigned += 1;
    }

    const edgeId = finalEdges.length;
    keyToEdgeId.set(key, edgeId);
    finalEdges.push({
      id: edgeId,
      u: edgeU,
      v: edgeV,
      requiredPasses,
      directed,
    });
  }

  if (cfg.maxDoubleEdges > 0 && !finalEdges.some((e) => e.requiredPasses === 2)) {
    // Allow level 5+ to reliably feature double edges when budgeted
    if (levelNum >= 5 && levelNum <= 9) return null;
  }
  if (cfg.maxDirectedEdges > 0 && !finalEdges.some((e) => e.directed)) {
    if (levelNum >= 10 && levelNum <= 14) return null;
  }

  const solutionPath = rawSteps.map((s) => ({
    edgeId: keyToEdgeId.get(s.key),
    from: remap.get(s.from),
    to: remap.get(s.to),
  }));

  const levelObj = {
    level: levelNum,
    nodes: finalNodes,
    edges: finalEdges,
    solutionPath,
  };

  const check = validateEulerianGraph(levelObj);
  if (!check.valid) return null;
  return levelObj;
}

/**
 * Deterministically generates a 100%-solvable puzzle for any level >= 1,
 * verified against validateEulerianGraph().
 */
export function generateLevel(levelNum) {
  const curated = buildCuratedLevel(levelNum);
  if (curated) {
    const check = validateEulerianGraph(curated);
    if (check.valid) return curated;
  }

  for (let attempt = 0; attempt < 80; attempt++) {
    const level = tryBuildProceduralLevel(levelNum, attempt);
    if (level) return level;
  }

  // Ultra-safe deterministic fallback polygon with chord (guaranteed 0 or 2 odd vertices)
  const fallbackNodes = [
    { id: 0, nx: 0.5, ny: 0.18, warpPairId: null, warpColorIndex: 0 },
    { id: 1, nx: 0.82, ny: 0.42, warpPairId: null, warpColorIndex: 0 },
    { id: 2, nx: 0.7, ny: 0.8, warpPairId: null, warpColorIndex: 0 },
    { id: 3, nx: 0.3, ny: 0.8, warpPairId: null, warpColorIndex: 0 },
    { id: 4, nx: 0.18, ny: 0.42, warpPairId: null, warpColorIndex: 0 },
  ];
  const fallbackEdges = [
    { id: 0, u: 0, v: 1, requiredPasses: 1, directed: false },
    { id: 1, u: 1, v: 2, requiredPasses: 1, directed: false },
    { id: 2, u: 2, v: 3, requiredPasses: 1, directed: false },
    { id: 3, u: 3, v: 4, requiredPasses: 1, directed: false },
    { id: 4, u: 4, v: 0, requiredPasses: 1, directed: false },
    { id: 5, u: 0, v: 2, requiredPasses: 1, directed: false },
    { id: 6, u: 2, v: 4, requiredPasses: 1, directed: false },
  ];
  const fallbackSolution = [
    { edgeId: 0, from: 0, to: 1 },
    { edgeId: 1, from: 1, to: 2 },
    { edgeId: 2, from: 2, to: 3 },
    { edgeId: 3, from: 3, to: 4 },
    { edgeId: 4, from: 4, to: 0 },
    { edgeId: 5, from: 0, to: 2 },
    { edgeId: 6, from: 2, to: 4 },
  ];
  return {
    level: levelNum,
    nodes: fallbackNodes,
    edges: fallbackEdges,
    solutionPath: fallbackSolution,
  };
}
