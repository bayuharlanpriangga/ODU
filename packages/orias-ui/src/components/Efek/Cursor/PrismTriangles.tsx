import { TRAIL_COLORS, type CursorTrailStyleModule } from './shared';

/**
 * Prism Triangles — Crisp spinning geometric prism triangles scattering behind pointer motion.
 */
export const PrismTrianglesTrail: CursorTrailStyleModule = {
  onMove({ x, y, now, countMultiplier, sizeMultiplier, buffers }) {
    const dist = Math.hypot(x - buffers.lastSpawn.x, y - buffers.lastSpawn.y);
    const minSpacing = Math.max(7, 16 / countMultiplier);
    if (dist < minSpacing) return false;

    buffers.lastSpawn = { x, y, ts: now };
    const color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
    buffers.motes.push({
      kind: 'triangle',
      x: x + (Math.random() - 0.5) * 12,
      y: y + (Math.random() - 0.5) * 12,
      vx: (Math.random() - 0.5) * 32,
      vy: (Math.random() - 0.5) * 32,
      size: (5 + Math.random() * 4) * sizeMultiplier,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 8,
      swayPhase: 0,
      color,
      age: 0,
      life: 0.5 + Math.random() * 0.26,
    });
    return true;
  },

  drawMote(ctx, m, t) {
    const s = Math.max(2, m.size * (1 - t * 0.4));
    ctx.translate(m.x, m.y);
    ctx.rotate(m.rot);
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.86, s * 0.65);
    ctx.lineTo(-s * 0.86, s * 0.65);
    ctx.closePath();
    ctx.fillStyle = m.color;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1;
    ctx.stroke();
  },
};
