import { TRAIL_COLORS, type CursorTrailStyleModule } from './shared';

/**
 * Bubble Beads — Translucent glossy crystal soap-beads floating upward with gentle sine sway.
 */
export const BubbleBeadsTrail: CursorTrailStyleModule = {
  onMove({ x, y, now, countMultiplier, sizeMultiplier, buffers }) {
    const dist = Math.hypot(x - buffers.lastSpawn.x, y - buffers.lastSpawn.y);
    const minSpacing = Math.max(7, 16 / countMultiplier);
    if (dist < minSpacing) return false;

    buffers.lastSpawn = { x, y, ts: now };
    const color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
    buffers.motes.push({
      kind: 'bubble',
      x: x + (Math.random() - 0.5) * 14,
      y: y + (Math.random() - 0.5) * 14,
      vx: (Math.random() - 0.5) * 16,
      vy: -(24 + Math.random() * 30),
      size: (4.4 + Math.random() * 4.4) * sizeMultiplier,
      rot: 0,
      vrot: 0,
      swayPhase: Math.random() * Math.PI * 2,
      color,
      age: 0,
      life: 0.68 + Math.random() * 0.32,
    });
    return true;
  },

  updateMote(m, dt) {
    m.x += Math.sin(m.age * 7 + m.swayPhase) * 18 * dt;
  },

  drawMote(ctx, m, t) {
    const r = m.size * (0.78 + Math.sin(t * Math.PI * 0.7) * 0.35);
    // Translucent crystal bubble body
    ctx.beginPath();
    ctx.arc(m.x, m.y, r, 0, Math.PI * 2);
    ctx.fillStyle = `${m.color}22`;
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = m.color;
    ctx.stroke();

    // Glossy white highlight crescent
    ctx.beginPath();
    ctx.arc(
      m.x - r * 0.32,
      m.y - r * 0.32,
      Math.max(1, r * 0.24),
      0,
      Math.PI * 2
    );
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
  },
};
