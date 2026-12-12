/**
 * Adjacency-list graph engine, Eulerian path validator, and puzzle state manager
 * for One Line Neon.
 */

export function buildAdjacencyList(nodes, edges) {
  const adj = new Map();
  for (const node of nodes) {
    adj.set(node.id, []);
  }
  for (const edge of edges) {
    if (!adj.has(edge.u)) adj.set(edge.u, []);
    if (!adj.has(edge.v)) adj.set(edge.v, []);
    adj.get(edge.u).push({
      edgeId: edge.id,
      to: edge.v,
      forward: true,
      directed: Boolean(edge.directed),
    });
    adj.get(edge.v).push({
      edgeId: edge.id,
      to: edge.u,
      forward: false,
      directed: Boolean(edge.directed),
    });
  }
  return adj;
}

/**
 * Validates Eulerian path properties on the adjacency-list graph.
 * - Checks weak connectivity across all vertices with degree > 0 (accounting for warp pairs).
 * - For standard undirected multigraphs (no directed edges & no warp nodes), verifies
 *   that the number of odd-degree vertices is exactly 0 or 2.
 * - For all levels, verifies the stored solutionPath traverses every required edge pass.
 */
export function validateEulerianGraph(level) {
  const { nodes, edges, solutionPath } = level;
  const adj = buildAdjacencyList(nodes, edges);

  const degrees = new Map();
  for (const node of nodes) {
    degrees.set(node.id, 0);
  }
  for (const edge of edges) {
    const w = edge.requiredPasses || 1;
    degrees.set(edge.u, (degrees.get(edge.u) || 0) + w);
    degrees.set(edge.v, (degrees.get(edge.v) || 0) + w);
  }

  const activeNodes = nodes.filter((n) => (degrees.get(n.id) || 0) > 0);
  if (activeNodes.length === 0 || edges.length === 0) {
    return { valid: false, reason: 'Empty graph' };
  }

  // BFS connectivity check across adjacency list (+ warp pair links)
  const visited = new Set([activeNodes[0].id]);
  const queue = [activeNodes[0].id];
  while (queue.length > 0) {
    const curr = queue.shift();
    for (const link of adj.get(curr) || []) {
      if (!visited.has(link.to)) {
        visited.add(link.to);
        queue.push(link.to);
      }
    }
    const nodeObj = nodes[curr];
    if (nodeObj && nodeObj.warpPairId !== null && nodeObj.warpPairId !== undefined) {
      if (!visited.has(nodeObj.warpPairId)) {
        visited.add(nodeObj.warpPairId);
        queue.push(nodeObj.warpPairId);
      }
    }
  }

  for (const n of activeNodes) {
    if (!visited.has(n.id)) {
      return { valid: false, reason: 'Graph is disconnected' };
    }
  }

  const hasDirected = edges.some((e) => e.directed);
  const hasWarps = nodes.some((n) => n.warpPairId !== null && n.warpPairId !== undefined);

  let oddCount = 0;
  for (const n of activeNodes) {
    if ((degrees.get(n.id) || 0) % 2 !== 0) {
      oddCount += 1;
    }
  }

  if (!hasDirected && !hasWarps) {
    if (oddCount !== 0 && oddCount !== 2) {
      return {
        valid: false,
        reason: `Undirected graph has ${oddCount} odd-degree vertices (expected 0 or 2)`,
        oddCount,
      };
    }
  }

  // Verify stored solution path executes cleanly and visits every edge pass
  if (!Array.isArray(solutionPath) || solutionPath.length === 0) {
    return { valid: false, reason: 'Missing solution path' };
  }

  const remaining = new Map();
  let totalRequired = 0;
  for (const edge of edges) {
    const passes = edge.requiredPasses || 1;
    remaining.set(edge.id, passes);
    totalRequired += passes;
  }

  if (solutionPath.length !== totalRequired) {
    return {
      valid: false,
      reason: `Solution length ${solutionPath.length} !== required passes ${totalRequired}`,
    };
  }

  let expectedFrom = solutionPath[0].from;
  for (let i = 0; i < solutionPath.length; i++) {
    const step = solutionPath[i];
    if (step.from !== expectedFrom) {
      return { valid: false, reason: `Disconnected solution step ${i}` };
    }
    const edge = edges[step.edgeId];
    if (!edge) {
      return { valid: false, reason: `Missing edge ${step.edgeId}` };
    }
    const rem = remaining.get(edge.id) || 0;
    if (rem <= 0) {
      return { valid: false, reason: `Edge ${edge.id} over-traversed in solution` };
    }
    if (edge.directed) {
      if (step.from !== edge.u || step.to !== edge.v) {
        return { valid: false, reason: `Directed edge ${edge.id} reversed in solution` };
      }
    } else {
      const matches =
        (step.from === edge.u && step.to === edge.v) ||
        (step.from === edge.v && step.to === edge.u);
      if (!matches) {
        return { valid: false, reason: `Edge ${edge.id} endpoints mismatch` };
      }
    }
    remaining.set(edge.id, rem - 1);

    const remainingTotal = totalRequired - (i + 1);
    const landed = nodes[step.to];
    if (
      remainingTotal > 0 &&
      landed &&
      landed.warpPairId !== null &&
      landed.warpPairId !== undefined
    ) {
      expectedFrom = landed.warpPairId;
    } else {
      expectedFrom = step.to;
    }
  }

  return { valid: true, oddCount, totalRequired };
}

export class PuzzleState {
  constructor(level) {
    this.level = level;
    this.adj = buildAdjacencyList(level.nodes, level.edges);
    this.reset();
  }

  reset() {
    this.edgePasses = this.level.edges.map((e) => e.requiredPasses || 1);
    this.totalRemainingPasses = this.edgePasses.reduce((sum, p) => sum + p, 0);
    this.activeNode = null;
    this.startNode = null;
    this.history = [];
    this.completed = false;
  }

  hasAnyAvailableEdge(nodeId) {
    const links = this.adj.get(nodeId) || [];
    for (const link of links) {
      if (this.edgePasses[link.edgeId] > 0 && (!link.directed || link.forward)) {
        return true;
      }
    }
    return false;
  }

  findMoveEdge(fromNode, toNode) {
    const links = this.adj.get(fromNode) || [];
    let wrongDirectionFound = false;
    for (const link of links) {
      if (link.to !== toNode) continue;
      if (this.edgePasses[link.edgeId] <= 0) continue;
      if (link.directed && !link.forward) {
        wrongDirectionFound = true;
        continue;
      }
      return { edgeId: link.edgeId, blockedByDirection: false };
    }
    return { edgeId: -1, blockedByDirection: wrongDirectionFound };
  }

  selectStartNode(nodeId) {
    if (this.activeNode !== null || this.history.length > 0) return false;
    if (!this.hasAnyAvailableEdge(nodeId)) return false;
    this.activeNode = nodeId;
    this.startNode = nodeId;
    return true;
  }

  stepTo(toNode) {
    if (this.completed) return { ok: false, reason: 'already_completed' };
    if (this.activeNode === null) {
      const started = this.selectStartNode(toNode);
      return started ? { ok: true, started: true, activeNodeAfter: toNode } : { ok: false, reason: 'invalid_start' };
    }
    if (toNode === this.activeNode) {
      return { ok: false, reason: 'same_node' };
    }

    const fromNode = this.activeNode;
    const { edgeId, blockedByDirection } = this.findMoveEdge(fromNode, toNode);
    if (edgeId < 0) {
      return {
        ok: false,
        reason: blockedByDirection ? 'wrong_direction' : 'no_edge',
      };
    }

    this.edgePasses[edgeId] -= 1;
    this.totalRemainingPasses -= 1;

    const landedNodeObj = this.level.nodes[toNode];
    let activeNodeAfter = toNode;
    let warpedFrom = null;

    if (
      this.totalRemainingPasses > 0 &&
      landedNodeObj &&
      landedNodeObj.warpPairId !== null &&
      landedNodeObj.warpPairId !== undefined
    ) {
      warpedFrom = toNode;
      activeNodeAfter = landedNodeObj.warpPairId;
    }

    const move = {
      edgeId,
      fromNode,
      landedNode: toNode,
      activeNodeAfter,
      warpedFrom,
    };
    this.history.push(move);
    this.activeNode = activeNodeAfter;
    this.completed = this.totalRemainingPasses === 0;

    return {
      ok: true,
      ...move,
      remainingEdgePasses: this.edgePasses[edgeId],
      completed: this.completed,
    };
  }

  undo() {
    if (this.completed) return { ok: false };
    if (this.history.length === 0) {
      if (this.activeNode !== null) {
        this.activeNode = null;
        this.startNode = null;
        return { ok: true, clearedStart: true };
      }
      return { ok: false };
    }

    const move = this.history.pop();
    this.edgePasses[move.edgeId] += 1;
    this.totalRemainingPasses += 1;
    this.activeNode = move.fromNode;
    if (this.history.length === 0) {
      this.startNode = move.fromNode;
    }
    return { ok: true, move };
  }
}

/**
 * Computes the next hint step for the current puzzle state.
 * 1. If untouched, returns step 0 of the generator's stored solutionPath.
 * 2. If the player's partial history matches a prefix of solutionPath, returns solutionPath[history.length].
 * 3. Otherwise runs a fast bounded DFS from activeNode over remaining edges to find a valid completion.
 */
export function getNextHintMove(level, state) {
  if (state.completed) return null;

  if (state.history.length === 0 && state.activeNode === null) {
    const first = level.solutionPath[0];
    return {
      edgeId: first.edgeId,
      from: first.from,
      to: first.to,
      isStart: true,
    };
  }

  // Check if current player path matches prefix of stored solutionPath
  if (state.history.length === 0 && state.activeNode === level.solutionPath[0].from) {
    const first = level.solutionPath[0];
    return { edgeId: first.edgeId, from: first.from, to: first.to, isStart: false };
  }

  let matchesPrefix = state.history.length <= level.solutionPath.length;
  if (matchesPrefix) {
    for (let i = 0; i < state.history.length; i++) {
      const h = state.history[i];
      const s = level.solutionPath[i];
      if (h.edgeId !== s.edgeId || h.fromNode !== s.from || h.landedNode !== s.to) {
        matchesPrefix = false;
        break;
      }
    }
  }

  if (matchesPrefix && state.history.length < level.solutionPath.length) {
    const next = level.solutionPath[state.history.length];
    return {
      edgeId: next.edgeId,
      from: next.from,
      to: next.to,
      isStart: false,
    };
  }

  // Fast bounded DFS from state.activeNode to see if remaining edges can still be solved
  const remaining = state.edgePasses.slice();
  const totalRem = state.totalRemainingPasses;
  const adj = state.adj;
  const nodes = level.nodes;
  let iterations = 0;
  const MAX_ITER = 12000;

  function dfs(curr, remCount) {
    if (remCount === 0) return [];
    if (++iterations > MAX_ITER) return null;

    const links = adj.get(curr) || [];
    for (const link of links) {
      if (remaining[link.edgeId] <= 0) continue;
      if (link.directed && !link.forward) continue;

      remaining[link.edgeId] -= 1;
      const nextTotal = remCount - 1;
      let nextCurr = link.to;
      if (
        nextTotal > 0 &&
        nodes[link.to] &&
        nodes[link.to].warpPairId !== null &&
        nodes[link.to].warpPairId !== undefined
      ) {
        nextCurr = nodes[link.to].warpPairId;
      }

      const tail = dfs(nextCurr, nextTotal);
      if (tail !== null) {
        tail.push({ edgeId: link.edgeId, from: curr, to: link.to });
        return tail;
      }
      remaining[link.edgeId] += 1;
    }
    return null;
  }

  const foundReversed = dfs(state.activeNode, totalRem);
  if (foundReversed && foundReversed.length > 0) {
    const nextStep = foundReversed[foundReversed.length - 1];
    return {
      edgeId: nextStep.edgeId,
      from: nextStep.from,
      to: nextStep.to,
      isStart: false,
    };
  }

  // Player entered a dead end (cannot complete from current state)
  return { deadEnd: true };
}
