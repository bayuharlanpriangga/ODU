import { TRAIL_COLORS, type CursorTrailStyleModule } from './shared';

const RUNE_GLYPHS = ['✦', '☾', '✧', '◈', '☉'] as const;

/**
 * Arcane Runes Trail — Luminous rising arcane symbols drifting gently behind the cursor.
 */
export const ArcaneRunesTrailEffect: CursorTrailStyleModule = {
  onMove({ x, y, now, countMultiplier, sizeMultiplier, buffers }) {
    const dist = Math.hypot(x - buffers.lastSpawn.x, y - buffers.lastSpawn.y);
    const minSpacing = Math.max(14, 24 / countMultiplier);
    if (dist < minSpacing) return false;

    buffers.lastSpawn = { x, y, ts: now };
    const color = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
    buffers.motes.push({
      kind: 'rune',
      x: x + (Math.random() - 0.5) * 12,
      y: y + (Math.random() - 0.5) * 8,
      vx: (Math.random() - 0.5) * 16,
      vy: -(24 + Math.random() * 26),
      size: (11 + Math.random() * 4.5) * sizeMultiplier,
      rot: (Math.random() - 0.5) * 0.4,
      vrot: (Math.random() - 0.5) * 1.8,
      swayPhase: 0,
      color,
      glyph: RUNE_GLYPHS[Math.floor(Math.random() * RUNE_GLYPHS.length)],
      age: 0,
      life: 0.72 + Math.random() * 0.24,
    });
    return true;
  },

  drawMote(ctx, m) {
    if (!m.glyph) return;
    ctx.translate(m.x, m.y);
    ctx.rotate(m.rot);
    ctx.font = `800 ${Math.round(m.size)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = m.color;
    ctx.shadowBlur = 8;
    ctx.fillStyle = m.color;
    ctx.fillText(m.glyph, 0, 0);
  },
};
