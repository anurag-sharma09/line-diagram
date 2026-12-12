/* One Line Neon - Production Bundle */
(function () {
  "use strict";

// --- src/i18n.js ---
const TRANSLATIONS = {
  en: {
    title: 'ONE LINE NEON',
    level: 'LEVEL',
    edgesLeft: 'LINES LEFT',
    undo: 'Undo',
    reset: 'Reset',
    hint: 'Hint',
    levels: 'Levels',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    tutorialDesktop: 'Click or drag between dots to trace every line in one stroke',
    tutorialTouch: 'Touch and drag between dots to trace every line in one stroke',
    tipDouble: 'Gold double lines need 2 passes',
    tipDirected: 'Arrows show one-way paths',
    tipWarp: 'Glowing portals teleport your stroke',
    deadEnd: 'Dead end! Tap Undo or Reset',
    wrongWay: 'One-way path!',
    levelComplete: 'LEVEL COMPLETE',
    nextLevel: 'Next Level',
    replay: 'Replay',
    moves: 'Moves',
    perfect: 'One-Stroke Master!',
    selectLevel: 'SELECT LEVEL',
    close: 'Close',
    outOfHintsTitle: 'NEED MORE HINTS?',
    outOfHintsDesc: 'Watch a short ad to get +2 free hints.',
    watchAdBtn: 'Watch Ad (+2 Hints)',
    cancel: 'Cancel',
    adUnavailable: 'Ad unavailable right now. Try again in a moment!',
    paused: 'PAUSED',
    resume: 'Resume',
  },
  ru: {
    title: 'ONE LINE NEON',
    level: 'УРОВЕНЬ',
    edgesLeft: 'ЛИНИЙ',
    undo: 'Назад',
    reset: 'Сброс',
    hint: 'Подсказка',
    levels: 'Уровни',
    soundOn: 'Звук вкл',
    soundOff: 'Без звука',
    tutorialDesktop: 'Проведите одной линией через все отрезки без отрыва',
    tutorialTouch: 'Проведите пальцем одной линией через все отрезки',
    tipDouble: 'Двойные линии нужно пройти 2 раза',
    tipDirected: 'Стрелки показывают односторонний путь',
    tipWarp: 'Порталы переносят конец линии',
    deadEnd: 'Тупик! Нажмите Назад или Сброс',
    wrongWay: 'Односторонний путь!',
    levelComplete: 'УРОВЕНЬ ПРОЙДЕН',
    nextLevel: 'Дальше',
    replay: 'Заново',
    moves: 'Ходы',
    perfect: 'Мастер одной линии!',
    selectLevel: 'ВЫБОР УРОВНЯ',
    close: 'Закрыть',
    outOfHintsTitle: 'НУЖНЫ ПОДСКАЗКИ?',
    outOfHintsDesc: 'Посмотрите короткую рекламу и получите +2 подсказки.',
    watchAdBtn: 'Смотреть (+2 подсказки)',
    cancel: 'Отмена',
    adUnavailable: 'Реклама сейчас недоступна. Попробуйте позже!',
    paused: 'ПАУЗА',
    resume: 'Продолжить',
  },
  es: {
    title: 'ONE LINE NEON',
    level: 'NIVEL',
    edgesLeft: 'LÍNEAS',
    undo: 'Deshacer',
    reset: 'Reiniciar',
    hint: 'Pista',
    levels: 'Niveles',
    soundOn: 'Sonido',
    soundOff: 'Silencio',
    tutorialDesktop: 'Haz clic o arrastra entre puntos para trazar todo de un solo trazo',
    tutorialTouch: 'Toca y arrastra entre puntos para trazar todo de un solo trazo',
    tipDouble: 'Las líneas dobles requieren 2 pasadas',
    tipDirected: 'Las flechas indican un solo sentido',
    tipWarp: 'Los portales teletransportan tu trazo',
    deadEnd: '¡Sin salida! Usa Deshacer o Reiniciar',
    wrongWay: '¡Dirección única!',
    levelComplete: 'NIVEL COMPLETADO',
    nextLevel: 'Siguiente',
    replay: 'Repetir',
    moves: 'Pasos',
    perfect: '¡Maestro del trazo!',
    selectLevel: 'ELEGIR NIVEL',
    close: 'Cerrar',
    outOfHintsTitle: '¿MÁS PISTAS?',
    outOfHintsDesc: 'Mira un anuncio corto para ganar +2 pistas gratis.',
    watchAdBtn: 'Ver anuncio (+2 Pistas)',
    cancel: 'Cancelar',
    adUnavailable: 'Anuncio no disponible ahora.',
    paused: 'PAUSA',
    resume: 'Continuar',
  },
  de: {
    title: 'ONE LINE NEON',
    level: 'LEVEL',
    edgesLeft: 'LINIEN',
    undo: 'Zurück',
    reset: 'Neustart',
    hint: 'Tipp',
    levels: 'Level',
    soundOn: 'Ton an',
    soundOff: 'Stumm',
    tutorialDesktop: 'Klicke oder ziehe, um alle Linien in einem Zug zu verbinden',
    tutorialTouch: 'Tippe und ziehe, um alle Linien in einem Zug zu verbinden',
    tipDouble: 'Goldene Linien brauchen 2 Durchgänge',
    tipDirected: 'Pfeile zeigen Einbahnstraßen',
    tipWarp: 'Portale teleportieren deinen Zug',
    deadEnd: 'Sackgasse! Zurück oder Neustart',
    wrongWay: 'Falsche Richtung!',
    levelComplete: 'LEVEL GESCHAFFT',
    nextLevel: 'Nächstes Level',
    replay: 'Nochmal',
    moves: 'Züge',
    perfect: 'Perfekter Zug!',
    selectLevel: 'LEVEL WÄHLEN',
    close: 'Schließen',
    outOfHintsTitle: 'MEHR TIPPS?',
    outOfHintsDesc: 'Sieh dir eine kurze Werbung für +2 Tipps an.',
    watchAdBtn: 'Werbung ansehen (+2 Tipps)',
    cancel: 'Abbrechen',
    adUnavailable: 'Werbung gerade nicht verfügbar.',
    paused: 'PAUSE',
    resume: 'Weiter',
  },
  fr: {
    title: 'ONE LINE NEON',
    level: 'NIVEAU',
    edgesLeft: 'LIGNES',
    undo: 'Annuler',
    reset: 'Recommencer',
    hint: 'Indice',
    levels: 'Niveaux',
    soundOn: 'Son activé',
    soundOff: 'Muet',
    tutorialDesktop: 'Cliquez ou glissez pour tracer toutes les lignes en un trait',
    tutorialTouch: 'Touchez et glissez pour tracer toutes les lignes en un trait',
    tipDouble: 'Les lignes doubles demandent 2 passages',
    tipDirected: 'Les flèches indiquent un sens unique',
    tipWarp: 'Les portails téléportent le tracé',
    deadEnd: 'Impasse ! Annuler ou Recommencer',
    wrongWay: 'Sens unique !',
    levelComplete: 'NIVEAU TERMINÉ',
    nextLevel: 'Niveau suivant',
    replay: 'Rejouer',
    moves: 'Coups',
    perfect: 'Maître du trait !',
    selectLevel: 'CHOISIR NIVEAU',
    close: 'Fermer',
    outOfHintsTitle: 'PLUS D’INDICES ?',
    outOfHintsDesc: 'Regardez une courte pub pour obtenir +2 indices.',
    watchAdBtn: 'Voir la pub (+2 Indices)',
    cancel: 'Annuler',
    adUnavailable: 'Pub indisponible pour le moment.',
    paused: 'PAUSE',
    resume: 'Reprendre',
  },
  pt: {
    title: 'ONE LINE NEON',
    level: 'NÍVEL',
    edgesLeft: 'LINHAS',
    undo: 'Desfazer',
    reset: 'Reiniciar',
    hint: 'Dica',
    levels: 'Níveis',
    soundOn: 'Som ligado',
    soundOff: 'Mudo',
    tutorialDesktop: 'Clique ou arraste para ligar todas as linhas em um traço',
    tutorialTouch: 'Toque e arraste para ligar todas as linhas em um traço',
    tipDouble: 'Linhas duplas exigem 2 passagens',
    tipDirected: 'Setas mostram caminho único',
    tipWarp: 'Portais teleportam seu traço',
    deadEnd: 'Sem saída! Use Desfazer ou Reiniciar',
    wrongWay: 'Sentido único!',
    levelComplete: 'NÍVEL CONCLUÍDO',
    nextLevel: 'Próximo Nível',
    replay: 'Repetir',
    moves: 'Passos',
    perfect: 'Mestre do Traço!',
    selectLevel: 'ESCOLHER NÍVEL',
    close: 'Fechar',
    outOfHintsTitle: 'PRECISA DE DICAS?',
    outOfHintsDesc: 'Assista a um anúncio curto para ganhar +2 dicas.',
    watchAdBtn: 'Ver Anúncio (+2 Dicas)',
    cancel: 'Cancelar',
    adUnavailable: 'Anúncio indisponível agora.',
    paused: 'PAUSADO',
    resume: 'Continuar',
  },
  tr: {
    title: 'ONE LINE NEON',
    level: 'SEVİYE',
    edgesLeft: 'ÇİZGİ',
    undo: 'Geri Al',
    reset: 'Sıfırla',
    hint: 'İpucu',
    levels: 'Seviyeler',
    soundOn: 'Ses Açık',
    soundOff: 'Sessiz',
    tutorialDesktop: 'Tüm çizgileri tek hamlede birleştirmek için tıklayın veya sürükleyin',
    tutorialTouch: 'Tüm çizgileri tek hamlede birleştirmek için dokunup sürükleyin',
    tipDouble: 'Altın çizgilerden 2 kez geçin',
    tipDirected: 'Oklar tek yönlü yolları gösterir',
    tipWarp: 'Portallar çizginizi ışınlar',
    deadEnd: 'Çıkmaz! Geri Al veya Sıfırla',
    wrongWay: 'Tek yön!',
    levelComplete: 'SEVİYE TAMAMLANDI',
    nextLevel: 'Sonraki Seviye',
    replay: 'Tekrar',
    moves: 'Hamle',
    perfect: 'Tek Çizgi Ustası!',
    selectLevel: 'SEVİYE SEÇ',
    close: 'Kapat',
    outOfHintsTitle: 'İPUCU GEREKİYOR MU?',
    outOfHintsDesc: '+2 ücretsiz ipucu için kısa bir reklam izleyin.',
    watchAdBtn: 'Reklam İzle (+2 İpucu)',
    cancel: 'İptal',
    adUnavailable: 'Reklam şu anda kullanılamıyor.',
    paused: 'DURAKLATILDI',
    resume: 'Devam Et',
  },
};

let currentLang = 'en';

function setLanguage(langCode) {
  const short = String(langCode || 'en').toLowerCase().slice(0, 2);
  currentLang = TRANSLATIONS[short] ? short : 'en';
  return currentLang;
}

function getLanguage() {
  return currentLang;
}

function t(key) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  return dict[key] || TRANSLATIONS.en[key] || key;
}

const SUPPORTED_LANGUAGES = Object.keys(TRANSLATIONS);


// --- src/graph.js ---
/**
 * Adjacency-list graph engine, Eulerian path validator, and puzzle state manager
 * for One Line Neon.
 */

function buildAdjacencyList(nodes, edges) {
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
function validateEulerianGraph(level) {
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

class PuzzleState {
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
function getNextHintMove(level, state) {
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


// --- src/generator.js ---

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
function generateLevel(levelNum) {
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


// --- src/audio.js ---
/**
 * Procedural Web Audio API sound engine with zero external assets.
 * Respects both user mute toggle and platform audio/pause/visibility states.
 */
const PENTATONIC_FREQS = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
  1174.66,// D6
  1318.51,// E6
  1567.98,// G6
  1760.0, // A6
  2093.0, // C7
];

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.ambientOscs = [];
    this.userMuted = false;
    this.platformAudioEnabled = true;
    this.platformPaused = false;
    this.adActive = false;
    this.pageHidden = typeof document !== 'undefined' ? document.hidden : false;
    this.ambientStarted = false;
  }

  get isEffectivelyMuted() {
    return (
      this.userMuted ||
      !this.platformAudioEnabled ||
      this.platformPaused ||
      this.adActive ||
      this.pageHidden
    );
  }

  ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isEffectivelyMuted ? 0 : 0.7;
      this.masterGain.connect(this.ctx.destination);
      return true;
    } catch {
      return false;
    }
  }

  unlock() {
    if (!this.ensureContext()) return;
    if (this.ctx.state === 'suspended' && !this.isEffectivelyMuted) {
      this.ctx.resume().catch(() => {});
    }
    this.startAmbientPad();
    this.syncAudioState();
  }

  startAmbientPad() {
    if (this.ambientStarted || !this.ctx || !this.masterGain) return;
    this.ambientStarted = true;
    try {
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.032;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;

      this.ambientGain.connect(filter);
      filter.connect(this.masterGain);

      // Gentle cosmic Cmaj9 drone pad
      const freqs = [130.81, 196.0, 246.94, 293.66];
      for (const f of freqs) {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        osc.connect(this.ambientGain);
        osc.start();
        this.ambientOscs.push(osc);
      }
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  syncAudioState() {
    if (!this.ctx || !this.masterGain) return;
    const muted = this.isEffectivelyMuted;
    const now = this.ctx.currentTime;
    try {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.7, now, 0.03);
      if (muted && this.ctx.state === 'running') {
        setTimeout(() => {
          if (this.isEffectivelyMuted && this.ctx && this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => {});
          }
        }, 80);
      } else if (!muted && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    } catch {
      // Safe fallback
    }
  }

  setUserMuted(muted) {
    this.userMuted = Boolean(muted);
    this.syncAudioState();
  }

  setPlatformAudioEnabled(enabled) {
    this.platformAudioEnabled = Boolean(enabled);
    this.syncAudioState();
  }

  setPlatformPaused(paused) {
    this.platformPaused = Boolean(paused);
    this.syncAudioState();
  }

  setAdActive(active) {
    this.adActive = Boolean(active);
    this.syncAudioState();
  }

  setPageHidden(hidden) {
    this.pageHidden = Boolean(hidden);
    this.syncAudioState();
  }

  playClick() {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  playConnect(comboIndex) {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const freq = PENTATONIC_FREQS[Math.min(comboIndex, PENTATONIC_FREQS.length - 1)];

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 1.5, now);

    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.22;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    harmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.26);
    harmonic.stop(now + 0.26);
  }

  playWarp() {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(1080, now + 0.18);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.23);
  }

  playUndo() {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.14);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  playError() {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.setValueAtTime(110, now + 0.07);

    filter.type = 'lowpass';
    filter.frequency.value = 420;

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  playWin() {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.075;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === notes.length - 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.44);
    });
  }
}


// --- src/bridge.js ---
/**
 * Safe Playgama Bridge SDK wrapper with offline/standalone fallback.
 * Follows the mandatory Plain JS startup order:
 *   1. bridge.gameVersion -> bridge.initialize()
 *   2. bridge.setGameLoadingProgress(percent)
 *   3. bridge.platform.sendMessage('game_ready')
 */

const GAME_VERSION = '1.0.0';
const STORAGE_KEYS = ['highest_level', 'sound_muted', 'hints_count', 'levels_completed'];
const FALLBACK_PREFIX = 'one_line_neon_';

function readFallbackStorage() {
  try {
    const out = {};
    for (const k of STORAGE_KEYS) {
      const raw = window.localStorage.getItem(FALLBACK_PREFIX + k);
      out[k] = raw !== null ? JSON.parse(raw) : null;
    }
    return out;
  } catch {
    return {};
  }
}

function writeFallbackStorage(keys, values) {
  try {
    for (let i = 0; i < keys.length; i++) {
      window.localStorage.setItem(FALLBACK_PREFIX + keys[i], JSON.stringify(values[i]));
    }
  } catch {
    // Ignore storage quota / private mode errors
  }
}

class BridgeManager {
  constructor() {
    this.bridge = null;
    this.initialized = false;
    this.listeners = {
      audioChange: [],
      pauseChange: [],
      adStateChange: [],
      resize: [],
    };
    this.isAdOpen = false;
    this._rewardedResolve = null;
  }

  get available() {
    return Boolean(this.bridge && this.initialized);
  }

  async init(onProgress) {
    const rawBridge = typeof window !== 'undefined' ? window.bridge : null;
    if (!rawBridge || typeof rawBridge.initialize !== 'function') {
      if (onProgress) onProgress(100);
      return { initialized: false, language: 'en', isAudioEnabled: true, deviceType: this._detectFallbackDevice() };
    }

    this.bridge = rawBridge;
    try {
      this.bridge.gameVersion = GAME_VERSION;
    } catch {
      // Ignore if read-only
    }

    if (onProgress) onProgress(20);

    try {
      await Promise.race([
        this.bridge.initialize(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Bridge init timeout')), 8000)),
      ]);
      this.initialized = true;
    } catch {
      this.initialized = false;
    }

    this.setLoadingProgress(60);

    if (this.initialized) {
      this._wireEvents();
    }

    return {
      initialized: this.initialized,
      language: this.getLanguage(),
      isAudioEnabled: this.isPlatformAudioEnabled(),
      deviceType: this.getDeviceType(),
      isRewardedSupported: this.isRewardedSupported(),
      isInterstitialSupported: this.isInterstitialSupported(),
      safeArea: this.getSafeArea(),
    };
  }

  _detectFallbackDevice() {
    const coarse = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    return coarse ? 'mobile' : 'desktop';
  }

  _wireEvents() {
    const b = this.bridge;
    const EV = b.EVENT_NAME || {};

    try {
      if (b.platform && typeof b.platform.on === 'function') {
        b.platform.on(EV.AUDIO_STATE_CHANGED || 'audio_state_changed', (enabled) => {
          this.listeners.audioChange.forEach((cb) => cb(Boolean(enabled)));
        });
        b.platform.on(EV.PAUSE_STATE_CHANGED || 'pause_state_changed', (paused) => {
          this.listeners.pauseChange.forEach((cb) => cb(Boolean(paused)));
        });
      }

      if (b.advertisement && typeof b.advertisement.on === 'function') {
        b.advertisement.on(EV.INTERSTITIAL_STATE_CHANGED || 'interstitial_state_changed', (state) => {
          const active = state === 'loading' || state === 'opened';
          this.isAdOpen = active;
          this.listeners.adStateChange.forEach((cb) => cb({ type: 'interstitial', state, active }));
        });

        b.advertisement.on(EV.REWARDED_STATE_CHANGED || 'rewarded_state_changed', (state) => {
          const active = state === 'loading' || state === 'opened';
          this.isAdOpen = active;
          this.listeners.adStateChange.forEach((cb) => cb({ type: 'rewarded', state, active }));

          if (this._rewardedResolve) {
            if (state === 'rewarded') {
              const res = this._rewardedResolve;
              this._rewardedResolve = null;
              res({ rewarded: true, state });
            } else if (state === 'closed' || state === 'failed') {
              const res = this._rewardedResolve;
              this._rewardedResolve = null;
              res({ rewarded: false, state });
            }
          }
        });
      }

      if (b.device && typeof b.device.on === 'function') {
        b.device.on(EV.SCREEN_SIZE_CHANGED || 'screen_size_changed', (size) => {
          this.listeners.resize.forEach((cb) => cb(size));
        });
      }
    } catch {
      // Safe fallback
    }
  }

  setLoadingProgress(percent) {
    try {
      if (this.bridge && typeof this.bridge.setGameLoadingProgress === 'function') {
        this.bridge.setGameLoadingProgress(Math.max(0, Math.min(100, Math.round(percent))));
      }
    } catch {
      // Ignore
    }
  }

  sendGameReady() {
    try {
      if (this.available && this.bridge.platform && typeof this.bridge.platform.sendMessage === 'function') {
        this.bridge.platform.sendMessage('game_ready');
      }
    } catch {
      // Ignore
    }
  }

  getLanguage() {
    try {
      if (this.available && this.bridge.platform && this.bridge.platform.language) {
        return this.bridge.platform.language;
      }
    } catch {
      // Ignore
    }
    return 'en';
  }

  isPlatformAudioEnabled() {
    try {
      if (this.available && this.bridge.platform && typeof this.bridge.platform.isAudioEnabled === 'boolean') {
        return this.bridge.platform.isAudioEnabled;
      }
    } catch {
      // Ignore
    }
    return true;
  }

  getDeviceType() {
    try {
      if (this.available && this.bridge.device && this.bridge.device.type) {
        return this.bridge.device.type;
      }
    } catch {
      // Ignore
    }
    return this._detectFallbackDevice();
  }

  getSafeArea() {
    try {
      if (this.available && this.bridge.device && this.bridge.device.safeArea) {
        return this.bridge.device.safeArea;
      }
    } catch {
      // Ignore
    }
    return { top: 0, bottom: 0, left: 0, right: 0 };
  }

  isInterstitialSupported() {
    try {
      if (this.available && this.bridge.advertisement) {
        return Boolean(this.bridge.advertisement.isInterstitialSupported);
      }
    } catch {
      // Ignore
    }
    return false;
  }

  isRewardedSupported() {
    try {
      if (this.available && this.bridge.advertisement) {
        return Boolean(this.bridge.advertisement.isRewardedSupported);
      }
    } catch {
      // Ignore
    }
    return false;
  }

  isInitialAdOpen() {
    try {
      if (this.available && this.bridge.advertisement) {
        return (
          this.bridge.advertisement.interstitialState === 'opened' ||
          this.bridge.advertisement.rewardedState === 'opened'
        );
      }
    } catch {
      // Ignore
    }
    return false;
  }

  async loadProgress() {
    const defaults = {
      highest_level: 1,
      sound_muted: false,
      hints_count: 3,
      levels_completed: 0,
    };

    if (!this.available || !this.bridge.storage) {
      const fb = readFallbackStorage();
      return {
        highest_level: typeof fb.highest_level === 'number' && fb.highest_level >= 1 ? fb.highest_level : defaults.highest_level,
        sound_muted: typeof fb.sound_muted === 'boolean' ? fb.sound_muted : defaults.sound_muted,
        hints_count: typeof fb.hints_count === 'number' && fb.hints_count >= 0 ? fb.hints_count : defaults.hints_count,
        levels_completed: typeof fb.levels_completed === 'number' && fb.levels_completed >= 0 ? fb.levels_completed : defaults.levels_completed,
      };
    }

    try {
      const data = await this.bridge.storage.get(STORAGE_KEYS);
      const val = (idx, fallback, check) => (Array.isArray(data) && check(data[idx]) ? data[idx] : fallback);
      return {
        highest_level: val(0, defaults.highest_level, (v) => typeof v === 'number' && v >= 1),
        sound_muted: val(1, defaults.sound_muted, (v) => typeof v === 'boolean'),
        hints_count: val(2, defaults.hints_count, (v) => typeof v === 'number' && v >= 0),
        levels_completed: val(3, defaults.levels_completed, (v) => typeof v === 'number' && v >= 0),
      };
    } catch {
      return defaults;
    }
  }

  async saveProgress(patch) {
    const keys = [];
    const values = [];
    for (const [k, v] of Object.entries(patch)) {
      if (STORAGE_KEYS.includes(k)) {
        keys.push(k);
        values.push(v);
      }
    }
    if (keys.length === 0) return;

    if (!this.available || !this.bridge.storage) {
      writeFallbackStorage(keys, values);
      return;
    }

    try {
      await this.bridge.storage.set(keys, values);
    } catch {
      // Do not crash on transient storage failure
    }
  }

  showInterstitial(placement = 'level_completed') {
    if (!this.available || !this.isInterstitialSupported()) return false;
    try {
      this.bridge.advertisement.showInterstitial(placement);
      return true;
    } catch {
      return false;
    }
  }

  showRewardedForHints(placement = 'free_hints') {
    if (!this.available || !this.isRewardedSupported()) {
      return Promise.resolve({ rewarded: false, state: 'unsupported' });
    }
    return new Promise((resolve) => {
      if (this._rewardedResolve) {
        this._rewardedResolve({ rewarded: false, state: 'cancelled' });
      }
      this._rewardedResolve = resolve;
      try {
        this.bridge.advertisement.showRewarded(placement);
      } catch {
        this._rewardedResolve = null;
        resolve({ rewarded: false, state: 'failed' });
      }
      // Safety timeout in case host never transitions out
      setTimeout(() => {
        if (this._rewardedResolve === resolve) {
          this._rewardedResolve = null;
          resolve({ rewarded: false, state: 'timeout' });
        }
      }, 45000);
    });
  }

  sendAnalytics(eventName, data = {}) {
    try {
      if (this.available && this.bridge.analytics && typeof this.bridge.analytics.send === 'function') {
        this.bridge.analytics.send(eventName, data);
      }
    } catch {
      // Ignore
    }
  }

  sendPlatformLevelEvent(msgName, levelNum) {
    try {
      if (this.available && this.bridge.platform && typeof this.bridge.platform.sendMessage === 'function') {
        this.bridge.platform.sendMessage(msgName, { level: String(levelNum) });
      }
    } catch {
      // Ignore
    }
  }

  onAudioChange(cb) { this.listeners.audioChange.push(cb); }
  onPauseChange(cb) { this.listeners.pauseChange.push(cb); }
  onAdStateChange(cb) { this.listeners.adStateChange.push(cb); }
  onResize(cb) { this.listeners.resize.push(cb); }
}

/**
 * Lightweight 30s performance telemetry sampler per Playgama telemetry guide.
 */
class PerformanceSampler {
  constructor(bridgeManager) {
    this.bridgeManager = bridgeManager;
    this.resetWindow();
    this.lastSendTime = performance.now();
  }

  resetWindow() {
    this.frameTimes = [];
    this.activeMs = 0;
    this.windowStart = performance.now();
    this.over50 = 0;
    this.over100 = 0;
    this.over250 = 0;
    this.over500 = 0;
    this.over1000 = 0;
    this.maxFrame = 0;
  }

  recordFrame(dtMs, isActiveGameplay) {
    if (!isActiveGameplay || dtMs <= 0) return;
    // Clamp background spikes (> 2000ms) only if tab woke up, wait: activeGameplay excludes hidden/paused
    this.frameTimes.push(dtMs);
    this.activeMs += dtMs;
    if (dtMs > this.maxFrame) this.maxFrame = dtMs;
    if (dtMs > 50) this.over50 += 1;
    if (dtMs > 100) this.over100 += 1;
    if (dtMs > 250) this.over250 += 1;
    if (dtMs > 500) this.over500 += 1;
    if (dtMs > 1000) this.over1000 += 1;

    const now = performance.now();
    if (now - this.windowStart >= 30000 && this.frameTimes.length >= 10) {
      this.flush(now);
    }
  }

  flush(now) {
    const sorted = this.frameTimes.slice().sort((a, b) => a - b);
    const len = sorted.length;
    const pct = (p) => sorted[Math.min(len - 1, Math.floor(p * (len - 1)))];
    const fpsObs = this.frameTimes.map((ms) => (ms > 0 ? Math.min(240, 1000 / ms) : 60)).sort((a, b) => a - b);
    const fpsAvg = this.activeMs > 0 ? Number(((len * 1000) / this.activeMs).toFixed(1)) : 60;
    const fpsP10 = Number(fpsObs[Math.floor(0.1 * (fpsObs.length - 1))].toFixed(1));

    this.bridgeManager.sendAnalytics('performance_sample', {
      target_fps: 60,
      window_ms: Math.round(now - this.windowStart),
      active_ms: Math.round(this.activeMs),
      frame_count: len,
      fps_avg: fpsAvg,
      fps_p10: fpsP10,
      frame_time_p50_ms: Number(pct(0.5).toFixed(1)),
      frame_time_p95_ms: Number(pct(0.95).toFixed(1)),
      frame_time_p99_ms: Number(pct(0.99).toFixed(1)),
      frame_time_max_ms: Number(this.maxFrame.toFixed(1)),
      frames_over_50ms: this.over50,
      frames_over_100ms: this.over100,
      frames_over_250ms: this.over250,
      frames_over_500ms: this.over500,
      frames_over_1000ms: this.over1000,
      game_version: GAME_VERSION,
    });

    this.resetWindow();
  }
}


// --- src/renderer.js ---
const WARP_COLORS = [
  { main: '#e879f9', glow: 'rgba(232, 121, 249, 0.7)' }, // Magenta portal
  { main: '#a3e635', glow: 'rgba(163, 230, 53, 0.7)' },  // Lime portal
];

class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dpr = 1;
    this.width = 0;
    this.height = 0;
    this.nodeRadius = 18;
    this.hitRadius = 38;
    this.boardRect = { left: 0, top: 0, size: 300 };
    this.particles = [];
    this.ripples = [];
    this.edgeFlash = new Map(); // edgeId -> intensity 0..1
    this.shakeTime = 0;
    this.shakeIntensity = 0;
    this.bgDots = [];
    this._initBgDots();
  }

  _initBgDots() {
    this.bgDots = [];
    for (let i = 0; i < 42; i++) {
      this.bgDots.push({
        x: (Math.sin(i * 12.9898) * 43758.5453) % 1,
        y: (Math.sin(i * 78.233) * 43758.5453) % 1,
        r: 0.8 + (i % 3) * 0.6,
        phase: i * 0.7,
      });
    }
    this.bgDots.forEach((d) => {
      if (d.x < 0) d.x += 1;
      if (d.y < 0) d.y += 1;
    });
  }

  resize(cssWidth, cssHeight) {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    this.width = Math.max(1, cssWidth);
    this.height = Math.max(1, cssHeight);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);

    const padX = Math.max(12, this.width * 0.04);
    const padY = Math.max(12, this.height * 0.04);
    const availW = Math.max(120, this.width - padX * 2);
    const availH = Math.max(120, this.height - padY * 2);
    const size = Math.min(availW, availH);

    this.boardRect = {
      left: (this.width - size) * 0.5,
      top: (this.height - size) * 0.5,
      size,
    };
    this.nodeRadius = Math.max(13, Math.min(22, size * 0.042));
    this.hitRadius = Math.max(30, this.nodeRadius * 2.2);
  }

  getNodePos(node) {
    return {
      x: this.boardRect.left + node.nx * this.boardRect.size,
      y: this.boardRect.top + node.ny * this.boardRect.size,
    };
  }

  findNodeAt(x, y, nodes, radius = this.hitRadius) {
    let bestId = null;
    let bestDist = radius;
    for (const node of nodes) {
      const p = this.getNodePos(node);
      const d = Math.hypot(x - p.x, y - p.y);
      if (d <= bestDist) {
        bestDist = d;
        bestId = node.id;
      }
    }
    return bestId;
  }

  triggerShake(intensity = 6, duration = 0.22) {
    this.shakeIntensity = intensity;
    this.shakeTime = duration;
  }

  flashEdge(edgeId) {
    this.edgeFlash.set(edgeId, 1.0);
  }

  spawnEdgeBurst(nodeA, nodeB, color = '#22d3ee', count = 12) {
    const a = this.getNodePos(nodeA);
    const b = this.getNodePos(nodeB);
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const px = a.x + (b.x - a.x) * t;
      const py = a.y + (b.y - a.y) * t;
      const angle = Math.random() * Math.PI * 2;
      const speed = 28 + Math.random() * 85;
      this.particles.push({
        x: px,
        y: py,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        size: 1.8 + Math.random() * 2.4,
        color,
      });
    }
  }

  spawnNodeBurst(node, color = '#22d3ee', count = 18) {
    const p = this.getNodePos(node);
    this.ripples.push({ x: p.x, y: p.y, radius: this.nodeRadius, maxRadius: this.nodeRadius * 3.4, life: 0.45, maxLife: 0.45, color });
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const speed = 50 + Math.random() * 140;
      this.particles.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
        size: 2 + Math.random() * 3,
        color,
      });
    }
  }

  spawnWinFireworks(nodes) {
    const colors = ['#22d3ee', '#38bdf8', '#a855f7', '#34d399', '#fbbf24'];
    nodes.forEach((n, idx) => {
      this.spawnNodeBurst(n, colors[idx % colors.length], 16);
    });
  }

  update(dtSec) {
    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dtSec);
    }

    for (const [edgeId, val] of this.edgeFlash.entries()) {
      const next = val - dtSec * 2.8;
      if (next <= 0) this.edgeFlash.delete(edgeId);
      else this.edgeFlash.set(edgeId, next);
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dtSec;
      p.y += p.vy * dtSec;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= dtSec;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.life -= dtSec;
      if (r.life <= 0) this.ripples.splice(i, 1);
    }
  }

  render(timeSec, level, state, pointerState, activeHint) {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // Subtle background gradient + atmospheric dots
    const bgGrad = ctx.createRadialGradient(
      this.width * 0.5,
      this.height * 0.45,
      20,
      this.width * 0.5,
      this.height * 0.5,
      Math.max(this.width, this.height) * 0.78
    );
    bgGrad.addColorStop(0, '#0f172a');
    bgGrad.addColorStop(0.55, '#090d1c');
    bgGrad.addColorStop(1, '#050711');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Subtle geometric dot matrix
    for (const d of this.bgDots) {
      const alpha = 0.12 + 0.09 * Math.sin(timeSec * 1.4 + d.phase);
      ctx.fillStyle = `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(d.x * this.width, d.y * this.height, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!level || !state) {
      ctx.restore();
      return;
    }

    // Apply micro shake if active
    if (this.shakeTime > 0) {
      const mag = this.shakeIntensity * (this.shakeTime / 0.22);
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    // 1. Draw subtle quantum tether between warp pairs
    const drawnWarpPairs = new Set();
    for (const node of level.nodes) {
      if (node.warpPairId !== null && node.warpPairId !== undefined) {
        const key = node.id < node.warpPairId ? `${node.id}-${node.warpPairId}` : `${node.warpPairId}-${node.id}`;
        if (drawnWarpPairs.has(key)) continue;
        drawnWarpPairs.add(key);

        const a = this.getNodePos(node);
        const b = this.getNodePos(level.nodes[node.warpPairId]);
        const wc = WARP_COLORS[node.warpColorIndex % WARP_COLORS.length];

        ctx.save();
        ctx.strokeStyle = wc.main;
        ctx.globalAlpha = 0.24 + 0.1 * Math.sin(timeSec * 3);
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 7]);
        ctx.lineDashOffset = -timeSec * 22;
        ctx.beginPath();
        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx - dy * 0.16, my + dx * 0.16, b.x, b.y);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 2. Draw edges
    for (const edge of level.edges) {
      const a = this.getNodePos(level.nodes[edge.u]);
      const b = this.getNodePos(level.nodes[edge.v]);
      const rem = state.edgePasses[edge.id];
      const req = edge.requiredPasses || 1;
      const flash = this.edgeFlash.get(edge.id) || 0;

      if (req === 2) {
        this._drawDoubleEdge(ctx, a, b, rem, flash, timeSec);
      } else {
        this._drawSingleEdge(ctx, a, b, rem, edge.directed, flash, timeSec);
      }
    }

    // 3. Draw hint highlight if active
    if (activeHint && !activeHint.deadEnd) {
      const fromPos = this.getNodePos(level.nodes[activeHint.from]);
      const toPos = this.getNodePos(level.nodes[activeHint.to]);
      const pulse = 0.55 + 0.45 * Math.sin(timeSec * 6);

      ctx.save();
      ctx.strokeStyle = `rgba(52, 211, 153, ${0.55 + pulse * 0.4})`;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 16;
      ctx.setLineDash([10, 8]);
      ctx.lineDashOffset = -timeSec * 42;
      ctx.beginPath();
      ctx.moveTo(fromPos.x, fromPos.y);
      ctx.lineTo(toPos.x, toPos.y);
      ctx.stroke();

      // Animated directional chevron along hint
      const t = (timeSec * 0.9) % 1;
      const hx = fromPos.x + (toPos.x - fromPos.x) * t;
      const hy = fromPos.y + (toPos.y - fromPos.y) * t;
      const ang = Math.atan2(toPos.y - fromPos.y, toPos.x - fromPos.x);
      this._drawChevron(ctx, hx, hy, ang, 8, '#34d399', 2.8);
      ctx.restore();
    }

    // 4. Draw live rubber-band preview line
    if (
      state.activeNode !== null &&
      !state.completed &&
      pointerState.dragging &&
      pointerState.x !== null &&
      pointerState.y !== null
    ) {
      const origin = this.getNodePos(level.nodes[state.activeNode]);
      let targetX = pointerState.x;
      let targetY = pointerState.y;
      let lineColor = 'rgba(56, 189, 248, 0.72)';

      if (pointerState.hoveredNode !== null && pointerState.hoveredNode !== state.activeNode) {
        const hoverPos = this.getNodePos(level.nodes[pointerState.hoveredNode]);
        const moveCheck = state.findMoveEdge(state.activeNode, pointerState.hoveredNode);
        if (moveCheck.edgeId >= 0) {
          targetX = hoverPos.x;
          targetY = hoverPos.y;
          lineColor = '#22d3ee';
        } else if (moveCheck.blockedByDirection) {
          lineColor = '#f43f5e';
        }
      }

      ctx.save();
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.shadowColor = lineColor;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(origin.x, origin.y);
      ctx.lineTo(targetX, targetY);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Draw ripples behind nodes
    for (const r of this.ripples) {
      const prog = 1 - r.life / r.maxLife;
      const rad = r.radius + (r.maxRadius - r.radius) * prog;
      ctx.save();
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = (1 - prog) * 0.75;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 6. Draw nodes
    const visitedSet = new Set();
    if (state.startNode !== null) visitedSet.add(state.startNode);
    for (const m of state.history) {
      visitedSet.add(m.fromNode);
      visitedSet.add(m.landedNode);
      visitedSet.add(m.activeNodeAfter);
    }

    for (const node of level.nodes) {
      const p = this.getNodePos(node);
      const isActive = state.activeNode === node.id && !state.completed;
      const isVisited = visitedSet.has(node.id);
      const isHovered = pointerState.hoveredNode === node.id;
      const isHintStart = activeHint && activeHint.isStart && activeHint.from === node.id;
      const isWarp = node.warpPairId !== null && node.warpPairId !== undefined;

      this._drawNode(ctx, p.x, p.y, {
        isActive,
        isVisited,
        isHovered,
        isHintStart,
        isWarp,
        warpColor: isWarp ? WARP_COLORS[node.warpColorIndex % WARP_COLORS.length] : null,
        timeSec,
      });
    }

    // 7. Draw particles on top
    for (const pt of this.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.shadowColor = pt.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  _drawSingleEdge(ctx, a, b, remaining, directed, flash, timeSec) {
    const done = remaining === 0;
    ctx.save();
    ctx.lineCap = 'round';

    if (done) {
      const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      grad.addColorStop(0, '#22d3ee');
      grad.addColorStop(0.5, '#38bdf8');
      grad.addColorStop(1, '#818cf8');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 6.5 + flash * 3;
      ctx.shadowColor = '#22d3ee';
      ctx.shadowBlur = 14 + flash * 12;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Inner bright core
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
      ctx.lineWidth = 2;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    } else {
      // Unvisited track
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.55)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      ctx.strokeStyle = directed ? 'rgba(167, 139, 250, 0.55)' : 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    if (directed) {
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      const chevrons = len > 130 ? 2 : 1;
      for (let i = 0; i < chevrons; i++) {
        const baseT = chevrons === 1 ? 0.5 : 0.35 + i * 0.3;
        const shift = ((timeSec * 0.55) % 0.18) - 0.09;
        const t = Math.max(0.24, Math.min(0.76, baseT + shift));
        const cx = a.x + (b.x - a.x) * t;
        const cy = a.y + (b.y - a.y) * t;
        this._drawChevron(
          ctx,
          cx,
          cy,
          ang,
          6.5,
          done ? '#e0f2fe' : '#c084fc',
          done ? 2.4 : 2.2
        );
      }
    }

    ctx.restore();
  }

  _drawDoubleEdge(ctx, a, b, remaining, flash, _timeSec) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 4.4;
    const ny = (dx / len) * 4.4;

    const rail1Lit = remaining <= 1;
    const rail2Lit = remaining === 0;

    ctx.save();
    ctx.lineCap = 'round';

    const drawRail = (ox, oy, lit) => {
      if (lit) {
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 4.2 + flash * 2;
        ctx.shadowColor = '#22d3ee';
        ctx.shadowBlur = 12;
      } else {
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3.2;
        ctx.shadowColor = 'rgba(245, 158, 11, 0.45)';
        ctx.shadowBlur = 6;
      }
      ctx.beginPath();
      ctx.moveTo(a.x + ox, a.y + oy);
      ctx.lineTo(b.x + ox, b.y + oy);
      ctx.stroke();
    };

    drawRail(nx, ny, rail1Lit);
    drawRail(-nx, -ny, rail2Lit);

    // Midpoint pass counter pill when remaining > 0
    if (remaining > 0) {
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      ctx.shadowBlur = 8;
      ctx.shadowColor = remaining === 2 ? '#f59e0b' : '#22d3ee';
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(mx, my, 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = 2;
      ctx.strokeStyle = remaining === 2 ? '#fbbf24' : '#22d3ee';
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = remaining === 2 ? '#fde68a' : '#e0f2fe';
      ctx.font = '700 11px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(remaining), mx, my + 0.5);
    }

    ctx.restore();
  }

  _drawChevron(ctx, cx, cy, angle, size, color, lineWidth) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-size * 0.6, -size * 0.7);
    ctx.lineTo(size * 0.5, 0);
    ctx.lineTo(-size * 0.6, size * 0.7);
    ctx.stroke();
    ctx.restore();
  }

  _drawNode(ctx, x, y, opts) {
    const r = this.nodeRadius * (opts.isHovered ? 1.12 : 1);
    ctx.save();

    if (opts.isActive || opts.isHintStart) {
      const pulseR = r + 6 + Math.sin(opts.timeSec * 6) * 3.5;
      ctx.strokeStyle = opts.isHintStart ? 'rgba(52, 211, 153, 0.75)' : 'rgba(34, 211, 238, 0.75)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x, y, pulseR, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (opts.isWarp && opts.warpColor) {
      // Rotating portal ring
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(opts.timeSec * 1.8);
      ctx.strokeStyle = opts.warpColor.main;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([5, 4]);
      ctx.shadowColor = opts.warpColor.glow;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(0, 0, r + 4.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Outer node body
    ctx.fillStyle = opts.isActive ? '#164e63' : '#0f172a';
    ctx.shadowColor = opts.isActive
      ? '#22d3ee'
      : opts.isWarp && opts.warpColor
        ? opts.warpColor.main
        : opts.isVisited
          ? '#38bdf8'
          : 'rgba(15, 23, 42, 0.9)';
    ctx.shadowBlur = opts.isActive ? 18 : opts.isVisited || opts.isWarp ? 10 : 4;

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = opts.isActive ? 3.2 : 2.4;
    ctx.strokeStyle = opts.isActive
      ? '#22d3ee'
      : opts.isWarp && opts.warpColor
        ? opts.warpColor.main
        : opts.isVisited
          ? '#38bdf8'
          : '#64748b';
    ctx.stroke();

    // Inner core pip
    ctx.shadowBlur = 0;
    ctx.fillStyle = opts.isActive
      ? '#ecfeff'
      : opts.isWarp && opts.warpColor
        ? opts.warpColor.main
        : opts.isVisited
          ? '#7dd3fc'
          : '#94a3b8';
    ctx.beginPath();
    ctx.arc(x, y, opts.isActive ? r * 0.42 : r * 0.28, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}


// --- src/main.js ---






const LANG_NAMES = {
  en: 'English',
  ru: 'Русский',
  es: 'Español',
  de: 'Deutsch',
  fr: 'Français',
  pt: 'Português',
  tr: 'Türkçe',
};

const appEl = document.getElementById('app');
const canvas = document.getElementById('game-canvas');
const stageWrap = document.getElementById('stage-wrap');
const hudTop = document.getElementById('hud-top');
const hudBottom = document.getElementById('hud-bottom');

// HUD elements
const lblLevel = document.getElementById('lbl-level');
const lblEdges = document.getElementById('lbl-edges');
const lblLevelsBtn = document.getElementById('lbl-levels-btn');
const lblUndo = document.getElementById('lbl-undo');
const lblReset = document.getElementById('lbl-reset');
const lblHint = document.getElementById('lbl-hint');
const hintBadge = document.getElementById('hint-count-badge');
const mechPills = document.getElementById('mechanics-pills');
const toastBanner = document.getElementById('toast-banner');

const btnUndo = document.getElementById('btn-undo');
const btnReset = document.getElementById('btn-reset');
const btnHint = document.getElementById('btn-hint');
const btnMute = document.getElementById('btn-mute');
const btnLevels = document.getElementById('btn-levels');
const btnLang = document.getElementById('btn-lang');
const iconSoundOn = document.getElementById('icon-sound-on');
const iconSoundOff = document.getElementById('icon-sound-off');

// Modals
const modalWin = document.getElementById('modal-win');
const winTitle = document.getElementById('win-title');
const winSubtitle = document.getElementById('win-subtitle');
const winMovesVal = document.getElementById('win-moves-val');
const winMovesLbl = document.getElementById('win-moves-lbl');
const btnReplay = document.getElementById('btn-replay');
const btnNext = document.getElementById('btn-next');

const modalHints = document.getElementById('modal-hints');
const hintsTitle = document.getElementById('hints-title');
const hintsDesc = document.getElementById('hints-desc');
const btnHintsWatch = document.getElementById('btn-hints-watch');
const btnHintsCancel = document.getElementById('btn-hints-cancel');
const btnHintsClose = document.getElementById('btn-hints-close');

const modalLevels = document.getElementById('modal-levels');
const levelsTitle = document.getElementById('levels-title');
const levelsGrid = document.getElementById('levels-grid');
const btnLevelsClose = document.getElementById('btn-levels-close');

const modalLang = document.getElementById('modal-lang');
const langList = document.getElementById('lang-list');
const btnLangClose = document.getElementById('btn-lang-close');

const modalPause = document.getElementById('modal-pause');
const pauseTitle = document.getElementById('pause-title');
const btnResume = document.getElementById('btn-resume');

const renderer = new GameRenderer(canvas);
const sound = new SoundEngine();
const bridgeMgr = new BridgeManager();
const perfSampler = new PerformanceSampler(bridgeMgr);

let currentLevelNum = 1;
let highestUnlocked = 1;
let hintsCount = 3;
let levelsCompletedTotal = 0;
let deviceType = 'desktop';
let levelData = null;
let puzzleState = null;
let activeHint = null;
let levelStartTime = performance.now();
let hintsUsedThisLevel = 0;
let toastTimer = null;
let lastErrorNode = null;
let isPausedByPlatform = false;

const pointerState = {
  dragging: false,
  pointerId: null,
  x: null,
  y: null,
  hoveredNode: null,
};

function applySafeArea(safe) {
  if (!safe) return;
  const top = Math.max(0, Number(safe.top) || 0);
  const bottom = Math.max(0, Number(safe.bottom) || 0);
  const left = Math.max(0, Number(safe.left) || 0);
  const right = Math.max(0, Number(safe.right) || 0);
  if (top > 0) hudTop.style.paddingTop = `${10 + top}px`;
  if (bottom > 0) hudBottom.style.paddingBottom = `${12 + bottom}px`;
  if (left > 0) appEl.style.paddingLeft = `${left}px`;
  if (right > 0) appEl.style.paddingRight = `${right}px`;
}

function showToast(text, duration = 2000) {
  clearTimeout(toastTimer);
  toastBanner.textContent = text;
  toastBanner.classList.remove('hidden');
  toastTimer = setTimeout(() => {
    toastBanner.classList.add('hidden');
  }, duration);
}

function syncMuteUI() {
  const muted = sound.userMuted;
  iconSoundOn.classList.toggle('hidden', muted);
  iconSoundOff.classList.toggle('hidden', !muted);
  btnMute.setAttribute('aria-label', muted ? t('soundOff') : t('soundOn'));
}

function applyLocalizedTexts() {
  document.getElementById('game-title').textContent = t('title');
  lblLevelsBtn.textContent = t('levels');
  lblUndo.textContent = t('undo');
  lblReset.textContent = t('reset');
  lblHint.textContent = t('hint');
  winTitle.textContent = t('levelComplete');
  winSubtitle.textContent = t('perfect');
  winMovesLbl.textContent = t('moves');
  btnReplay.textContent = t('replay');
  btnNext.textContent = t('nextLevel');
  hintsTitle.textContent = t('outOfHintsTitle');
  hintsDesc.textContent = t('outOfHintsDesc');
  btnHintsWatch.textContent = t('watchAdBtn');
  btnHintsCancel.textContent = t('cancel');
  levelsTitle.textContent = t('selectLevel');
  pauseTitle.textContent = t('paused');
  btnResume.textContent = t('resume');
  syncMuteUI();
  updateHUD();
}

function updateMechanicsPills() {
  mechPills.innerHTML = '';
  if (!levelData) return;

  const isTouch = deviceType === 'mobile' || deviceType === 'tablet';
  if (currentLevelNum === 1) {
    const p = document.createElement('span');
    p.className = 'mech-pill';
    p.textContent = isTouch ? t('tutorialTouch') : t('tutorialDesktop');
    mechPills.appendChild(p);
    return;
  }

  const hasDouble = levelData.edges.some((e) => e.requiredPasses === 2);
  const hasDirected = levelData.edges.some((e) => e.directed);
  const hasWarp = levelData.nodes.some((n) => n.warpPairId !== null && n.warpPairId !== undefined);

  if (hasDouble) {
    const p = document.createElement('span');
    p.className = 'mech-pill amber';
    p.textContent = t('tipDouble');
    mechPills.appendChild(p);
  }
  if (hasDirected) {
    const p = document.createElement('span');
    p.className = 'mech-pill violet';
    p.textContent = t('tipDirected');
    mechPills.appendChild(p);
  }
  if (hasWarp) {
    const p = document.createElement('span');
    p.className = 'mech-pill magenta';
    p.textContent = t('tipWarp');
    mechPills.appendChild(p);
  }
}

function updateHUD() {
  if (!puzzleState) return;
  lblLevel.textContent = `${t('level')} ${currentLevelNum}`;
  lblEdges.textContent = `${t('edgesLeft')}: ${puzzleState.totalRemainingPasses}`;

  btnUndo.disabled =
    puzzleState.completed || (puzzleState.history.length === 0 && puzzleState.activeNode === null);
  btnReset.disabled =
    puzzleState.completed || (puzzleState.history.length === 0 && puzzleState.activeNode === null);

  if (hintsCount > 0) {
    hintBadge.textContent = String(hintsCount);
    hintBadge.classList.remove('ad-mode');
    btnHint.classList.remove('hidden');
  } else if (bridgeMgr.isRewardedSupported()) {
    hintBadge.textContent = '+2';
    hintBadge.classList.add('ad-mode');
    btnHint.classList.remove('hidden');
  } else {
    // Requirement #8: Hide rewarded ad triggers when platform does not support rewarded ads
    hintBadge.textContent = '0';
    btnHint.classList.add('hidden');
  }
}

function loadLevel(num) {
  currentLevelNum = Math.max(1, num);
  levelData = generateLevel(currentLevelNum);
  puzzleState = new PuzzleState(levelData);
  activeHint = null;
  hintsUsedThisLevel = 0;
  levelStartTime = performance.now();
  lastErrorNode = null;
  pointerState.dragging = false;
  pointerState.hoveredNode = null;
  btnUndo.classList.remove('pulse-attention');

  modalWin.classList.add('hidden');
  modalHints.classList.add('hidden');
  modalLevels.classList.add('hidden');
  toastBanner.classList.add('hidden');

  updateMechanicsPills();
  updateHUD();

  bridgeMgr.sendPlatformLevelEvent('level_started', currentLevelNum);
  bridgeMgr.sendAnalytics('level_start', {
    level: currentLevelNum,
    nodes: levelData.nodes.length,
    edges: levelData.edges.length,
    has_double: levelData.edges.some((e) => e.requiredPasses === 2),
    has_directed: levelData.edges.some((e) => e.directed),
    has_warp: levelData.nodes.some((n) => n.warpPairId !== null),
  });
}

function handleWin() {
  sound.playWin();
  renderer.spawnWinFireworks(levelData.nodes);
  levelsCompletedTotal += 1;

  if (currentLevelNum >= highestUnlocked) {
    highestUnlocked = currentLevelNum + 1;
  }

  bridgeMgr.saveProgress({
    highest_level: highestUnlocked,
    levels_completed: levelsCompletedTotal,
  });

  const durationSec = Math.max(1, Math.round((performance.now() - levelStartTime) / 1000));
  bridgeMgr.sendPlatformLevelEvent('level_completed', currentLevelNum);
  bridgeMgr.sendAnalytics('level_complete', {
    level: currentLevelNum,
    moves: puzzleState.history.length,
    hints_used: hintsUsedThisLevel,
    duration_sec: durationSec,
  });

  winMovesVal.textContent = String(puzzleState.history.length);
  updateHUD();

  setTimeout(() => {
    if (puzzleState && puzzleState.completed) {
      modalWin.classList.remove('hidden');
    }
  }, 480);
}

function attemptStepTo(nodeId) {
  if (!puzzleState || puzzleState.completed) return;
  const res = puzzleState.stepTo(nodeId);
  if (res.ok) {
    lastErrorNode = null;
    activeHint = null;
    btnUndo.classList.remove('pulse-attention');

    if (res.started) {
      sound.playConnect(0);
      renderer.spawnNodeBurst(levelData.nodes[nodeId], '#38bdf8', 8);
    } else {
      sound.playConnect(puzzleState.history.length - 1);
      renderer.flashEdge(res.edgeId);
      renderer.spawnEdgeBurst(
        levelData.nodes[res.fromNode],
        levelData.nodes[res.landedNode],
        res.remainingEdgePasses === 0 ? '#22d3ee' : '#fbbf24',
        12
      );

      if (res.warpedFrom !== null) {
        sound.playWarp();
        renderer.spawnNodeBurst(levelData.nodes[res.warpedFrom], '#e879f9', 16);
        renderer.spawnNodeBurst(levelData.nodes[res.activeNodeAfter], '#e879f9', 16);
      }

      if (res.completed) {
        handleWin();
      }
    }
    updateHUD();
  } else if (res.reason === 'wrong_direction') {
    if (lastErrorNode !== nodeId) {
      lastErrorNode = nodeId;
      sound.playError();
      renderer.triggerShake(5, 0.2);
      showToast(t('wrongWay'), 1300);
    }
  }
}

function getCanvasCoords(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ev.clientX - rect.left,
    y: ev.clientY - rect.top,
  };
}

function setupCanvasInput() {
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  canvas.addEventListener('pointerdown', (e) => {
    if (isPausedByPlatform || bridgeMgr.isAdOpen) return;
    sound.unlock();
    if (!puzzleState || puzzleState.completed) return;

    const pt = getCanvasCoords(e);
    pointerState.x = pt.x;
    pointerState.y = pt.y;
    pointerState.pointerId = e.pointerId;
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(e.pointerId); } catch {}
    }

    const hitId = renderer.findNodeAt(pt.x, pt.y, levelData.nodes);
    pointerState.hoveredNode = hitId;

    if (hitId !== null) {
      if (puzzleState.activeNode === null) {
        attemptStepTo(hitId);
        pointerState.dragging = true;
      } else if (hitId === puzzleState.activeNode) {
        pointerState.dragging = true;
      } else {
        // Allow tapping an adjacent node directly OR switching start node if no moves made yet
        const moveCheck = puzzleState.findMoveEdge(puzzleState.activeNode, hitId);
        if (moveCheck.edgeId >= 0 || moveCheck.blockedByDirection) {
          attemptStepTo(hitId);
          pointerState.dragging = !puzzleState.completed;
        } else if (puzzleState.history.length === 0) {
          puzzleState.activeNode = null;
          puzzleState.startNode = null;
          attemptStepTo(hitId);
          pointerState.dragging = true;
        } else {
          sound.playError();
          renderer.triggerShake(4, 0.16);
        }
      }
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (isPausedByPlatform || bridgeMgr.isAdOpen) return;
    if (!puzzleState || puzzleState.completed) return;

    const pt = getCanvasCoords(e);
    pointerState.x = pt.x;
    pointerState.y = pt.y;

    const hitId = renderer.findNodeAt(pt.x, pt.y, levelData.nodes);
    pointerState.hoveredNode = hitId;
    if (hitId === null) {
      lastErrorNode = null;
    }

    if (pointerState.dragging && hitId !== null && hitId !== puzzleState.activeNode) {
      attemptStepTo(hitId);
    }
  });

  const endPointer = (e) => {
    if (pointerState.pointerId === e.pointerId) {
      pointerState.dragging = false;
      pointerState.pointerId = null;
      lastErrorNode = null;
    }
  };

  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
}

function setupControls() {
  btnUndo.addEventListener('click', () => {
    sound.unlock();
    if (!puzzleState || puzzleState.completed) return;
    const res = puzzleState.undo();
    if (res.ok) {
      sound.playUndo();
      activeHint = null;
      btnUndo.classList.remove('pulse-attention');
      updateHUD();
    }
  });

  btnReset.addEventListener('click', () => {
    sound.unlock();
    if (!puzzleState || puzzleState.completed) return;
    sound.playUndo();
    puzzleState.reset();
    activeHint = null;
    btnUndo.classList.remove('pulse-attention');
    updateHUD();
  });

  btnHint.addEventListener('click', () => {
    sound.unlock();
    if (!puzzleState || puzzleState.completed) return;

    if (hintsCount <= 0) {
      if (bridgeMgr.isRewardedSupported()) {
        modalHints.classList.remove('hidden');
      }
      return;
    }

    const hintMove = getNextHintMove(levelData, puzzleState);
    if (!hintMove) return;

    if (hintMove.deadEnd) {
      sound.playError();
      btnUndo.classList.add('pulse-attention');
      showToast(t('deadEnd'), 2400);
      return;
    }

    activeHint = hintMove;
    hintsCount = Math.max(0, hintsCount - 1);
    hintsUsedThisLevel += 1;
    sound.playClick();
    updateHUD();

    bridgeMgr.saveProgress({ hints_count: hintsCount });
    bridgeMgr.sendAnalytics('hint_used', {
      level: currentLevelNum,
      step_index: puzzleState.history.length,
      hints_remaining: hintsCount,
    });
  });

  btnMute.addEventListener('click', () => {
    sound.unlock();
    sound.setUserMuted(!sound.userMuted);
    if (!sound.userMuted) sound.playClick();
    syncMuteUI();
    bridgeMgr.saveProgress({ sound_muted: sound.userMuted });
  });

  btnReplay.addEventListener('click', () => {
    sound.unlock();
    sound.playClick();
    loadLevel(currentLevelNum);
  });

  btnNext.addEventListener('click', () => {
    sound.unlock();
    sound.playClick();
    // Show interstitial smoothly every 3 completed levels (Bridge controls actual frequency)
    if (levelsCompletedTotal > 0 && levelsCompletedTotal % 3 === 0) {
      bridgeMgr.showInterstitial('level_completed');
    }
    loadLevel(currentLevelNum + 1);
  });

  // Rewarded ad modal
  const closeHintsModal = () => {
    sound.playClick();
    modalHints.classList.add('hidden');
  };
  btnHintsCancel.addEventListener('click', closeHintsModal);
  btnHintsClose.addEventListener('click', closeHintsModal);

  btnHintsWatch.addEventListener('click', async () => {
    sound.playClick();
    btnHintsWatch.disabled = true;
    const result = await bridgeMgr.showRewardedForHints('free_hints');
    btnHintsWatch.disabled = false;
    modalHints.classList.add('hidden');

    if (result.rewarded) {
      hintsCount += 2;
      sound.playWin();
      bridgeMgr.saveProgress({ hints_count: hintsCount });
      updateHUD();
    } else {
      showToast(t('adUnavailable'), 2000);
    }
  });

  // Level Select modal
  btnLevels.addEventListener('click', () => {
    sound.unlock();
    sound.playClick();
    renderLevelsGrid();
    modalLevels.classList.remove('hidden');
  });
  btnLevelsClose.addEventListener('click', () => {
    sound.playClick();
    modalLevels.classList.add('hidden');
  });

  // Language modal
  btnLang.addEventListener('click', () => {
    sound.unlock();
    sound.playClick();
    renderLanguageList();
    modalLang.classList.remove('hidden');
  });
  btnLangClose.addEventListener('click', () => {
    sound.playClick();
    modalLang.classList.add('hidden');
  });

  // Pause Resume
  btnResume.addEventListener('click', () => {
    sound.unlock();
    sound.playClick();
    isPausedByPlatform = false;
    sound.setPlatformPaused(false);
    modalPause.classList.add('hidden');
  });
}

function renderLevelsGrid() {
  levelsGrid.innerHTML = '';
  const maxShown = Math.max(25, Math.ceil((highestUnlocked + 5) / 5) * 5);
  for (let i = 1; i <= maxShown; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lvl-cell';
    btn.textContent = String(i);
    if (i === currentLevelNum) btn.classList.add('current');
    if (i > highestUnlocked) {
      btn.classList.add('locked');
      btn.disabled = true;
    } else {
      btn.addEventListener('click', () => {
        sound.playClick();
        loadLevel(i);
      });
    }
    levelsGrid.appendChild(btn);
  }
}

function renderLanguageList() {
  langList.innerHTML = '';
  const active = getLanguage();
  for (const [code, label] of Object.entries(LANG_NAMES)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn' + (code === active ? ' active' : '');
    btn.textContent = label;
    btn.addEventListener('click', () => {
      sound.playClick();
      setLanguage(code);
      applyLocalizedTexts();
      updateMechanicsPills();
      modalLang.classList.add('hidden');
    });
    langList.appendChild(btn);
  }
}

function handleResize() {
  const rect = stageWrap.getBoundingClientRect();
  renderer.resize(rect.width, rect.height);
}

let lastFrameMs = performance.now();
function loop(nowMs) {
  const dtMs = Math.min(250, Math.max(0, nowMs - lastFrameMs));
  lastFrameMs = nowMs;

  const isActive =
    !isPausedByPlatform &&
    !bridgeMgr.isAdOpen &&
    !document.hidden &&
    modalWin.classList.contains('hidden') &&
    modalLevels.classList.contains('hidden');

  perfSampler.recordFrame(dtMs, isActive);

  renderer.update(dtMs / 1000);
  renderer.render(nowMs / 1000, levelData, puzzleState, pointerState, activeHint);
  requestAnimationFrame(loop);
}

async function bootstrap() {
  // 1. Initialize Playgama Bridge SDK BEFORE drawing or starting game
  const info = await bridgeMgr.init((pct) => bridgeMgr.setLoadingProgress(pct));

  deviceType = info.deviceType || 'desktop';
  setLanguage(info.language || 'en');
  applySafeArea(info.safeArea);

  sound.setPlatformAudioEnabled(info.isAudioEnabled);
  sound.setAdActive(bridgeMgr.isInitialAdOpen());

  // Subscribe to platform audio / pause / ad / resize events
  bridgeMgr.onAudioChange((enabled) => {
    sound.setPlatformAudioEnabled(enabled);
  });
  bridgeMgr.onPauseChange((paused) => {
    isPausedByPlatform = paused;
    sound.setPlatformPaused(paused);
    if (paused) {
      modalPause.classList.remove('hidden');
    } else {
      modalPause.classList.add('hidden');
    }
  });
  bridgeMgr.onAdStateChange(({ active }) => {
    sound.setAdActive(active);
  });
  bridgeMgr.onResize(() => {
    requestAnimationFrame(handleResize);
  });

  document.addEventListener('visibilitychange', () => {
    sound.setPageHidden(document.hidden);
  });
  window.addEventListener('blur', () => sound.setPageHidden(true));
  window.addEventListener('focus', () => sound.setPageHidden(document.hidden));

  // 2. Load player progress in a single Bridge storage call
  bridgeMgr.setLoadingProgress(80);
  const saved = await bridgeMgr.loadProgress();
  highestUnlocked = saved.highest_level;
  hintsCount = saved.hints_count;
  levelsCompletedTotal = saved.levels_completed;
  sound.setUserMuted(saved.sound_muted);

  // 3. Setup UI, canvas & first level
  applyLocalizedTexts();
  setupCanvasInput();
  setupControls();
  window.addEventListener('resize', handleResize);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(handleResize).observe(stageWrap);
  }

  loadLevel(highestUnlocked);
  bridgeMgr.setLoadingProgress(100);

  // Reveal app & render first playable frame before sending game_ready
  appEl.classList.remove('app-hidden');
  handleResize();
  renderer.render(performance.now() / 1000, levelData, puzzleState, pointerState, activeHint);

  bridgeMgr.sendGameReady();
  lastFrameMs = performance.now();
  requestAnimationFrame(loop);
}

bootstrap();

})();