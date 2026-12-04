import {
  TRAIL_COLORS,
  drawMiniStar,
  type ConstellationNode,
  type CursorTrailStyleModule,
} from './shared';

/**
 * Constellation Thread — Trailing star nodes linked by delicate chromatic star-map threads.
 */
export const ConstellationThreadTrail: CursorTrailStyleModule = {
  onMove({ x, y, now, countMultiplier, sizeMultiplier, buffers }) {
    const dist = Math.hypot(x - buffers.lastSpawn.x, y - buffers.lastSpawn.y);
    const stepDist = Math.max(16, 26 / countMultiplier);
    if (dist < stepDist) return false;

    buffers.lastSpawn = { x, y, ts: now };
    buffers.constellation.push({
      x: x + (Math.random() - 0.5) * 10,
      y: y + (Math.random() - 0.5) * 10,
      r: (3.6 + Math.random() * 2.4) * sizeMultiplier,
      color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
      age: 0,
      life: 0.72,
    });
    if (buffers.constellation.length > 28) {
      buffers.constellation.shift();
    }
    return true;
  },

  renderLayer(ctx, dt, sizeMultiplier, buffers) {
    const nodes = buffers.constellation;
    const aliveNodes: ConstellationNode[] = [];
    for (let i = 0; i < nodes.length; i += 1) {
      nodes[i].age += dt;
      if (nodes[i].age < nodes[i].life) aliveNodes.push(nodes[i]);
    }
    buffers.constellation = aliveNodes;

    if (aliveNodes.length > 1) {
      for (let i = 1; i < aliveNodes.length; i += 1) {
        const a = aliveNodes[i - 1];
        const b = aliveNodes[i];
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        if (dist > 140) continue;
        const fade = Math.min(1 - a.age / a.life, 1 - b.age / b.life);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = i % 2 === 0 ? '#49A6F2' : '#7C5AF0';
        ctx.globalAlpha = Math.max(0, fade * 0.65);
        ctx.lineWidth = 1.35 * sizeMultiplier;
        ctx.stroke();
      }

      // Subtle cross-links between nearby nodes for authentic star-map web feel
      for (let i = 2; i < aliveNodes.length; i += 1) {
        const a = aliveNodes[i - 2];
        const b = aliveNodes[i];
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        if (dist < 85) {
          const fade = Math.min(1 - a.age / a.life, 1 - b.age / b.life);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = '#FFD426';
          ctx.globalAlpha = Math.max(0, fade * 0.38);
          ctx.lineWidth = 0.95;
          ctx.stroke();
        }
      }
    }

    for (let i = 0; i < aliveNodes.length; i += 1) {
      const n = aliveNodes[i];
      const fade = 1 - n.age / n.life;
      ctx.globalAlpha = Math.max(0, fade);
      drawMiniStar(ctx, n.x, n.y, n.r * (0.65 + fade * 0.45), n.age * 2.4, n.color);
    }
    ctx.globalAlpha = 1;
  },
};
