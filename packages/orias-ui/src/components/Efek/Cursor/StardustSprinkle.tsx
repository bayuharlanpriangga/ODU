import {
  TRAIL_COLORS,
  drawMiniStar,
  type CursorTrailStyleModule,
} from './shared';

/**
 * Stardust Sprinkle — Weightless four-point stardust drifting softly downward behind pointer motion.
 */
export const StardustSprinkleTrail: CursorTrailStyleModule = {
  onMove({ x, y, now, countMultiplier, sizeMultiplier, buffers }) {
    const dist = Math.hypot(x - buffers.lastSpawn.x, y - buffers.lastSpawn.y);
    const minSpacing = Math.max(7, 16 / countMultiplier);
    if (dist < minSpacing) return false;

    buffers.lastSpawn = { x, y, ts: now };
    const count = Math.max(1, Math.round(1.5 * countMultiplier));
    for (let i = 0; i < count; i += 1) {
      buffers.motes.push({
        kind: 'star',
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 26,
        vy: 18 + Math.random() * 32,
        size: (4 + Math.random() * 3.8) * sizeMultiplier,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 6,
        swayPhase: 0,
        color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
        age: 0,
        life: 0.54 + Math.random() * 0.28,
      });
    }
    return true;
  },

  drawMote(ctx, m, t) {
    drawMiniStar(ctx, m.x, m.y, Math.max(1.5, m.size * (1 - t * 0.45)), m.rot, m.color);
  },
};
