const WARP_COLORS = [
  { main: '#e879f9', glow: 'rgba(232, 121, 249, 0.7)' }, // Magenta portal
  { main: '#a3e635', glow: 'rgba(163, 230, 53, 0.7)' },  // Lime portal
];

export class GameRenderer {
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
