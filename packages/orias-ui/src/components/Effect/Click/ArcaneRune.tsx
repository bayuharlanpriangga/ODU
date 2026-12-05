import {
  ORIAS_PARTICLE_COLORS,
  type ActiveClickParticle,
  type ClickEffectStyleModule,
} from './shared';

const RUNE_GLYPHS = ['✦', '☾', '✧', '◈', '☉', '❖'] as const;

/**
 * Arcane Rune — Rotating mini arcane circle seal & gently swaying floating glyphs.
 */
export const ArcaneRuneEffect: ClickEffectStyleModule = {
  spawn({ x, y, sizeMultiplier, scaleCount }) {
    const out: ActiveClickParticle[] = [];

    // Rotating Mini Arcane Magic Circle Seal
    out.push({
      style: 'arcane-rune',
      kind: 'seal',
      x,
      y,
      vx: 0,
      vy: 0,
      gravity: 0,
      drag: 1,
      size: 10 * sizeMultiplier,
      maxSize: 48 * sizeMultiplier,
      rot: Math.random() * Math.PI,
      vrot: 2.6,
      curve: 0,
      swayPhase: 0,
      color: '#5227CC',
      age: 0,
      delay: 0,
      life: 0.72,
    });

    const runeCount = scaleCount(7);
    for (let i = 0; i < runeCount; i += 1) {
      const spreadX = (Math.random() - 0.5) * 84 * sizeMultiplier;
      out.push({
        style: 'arcane-rune',
        kind: 'rune',
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 14,
        vx: spreadX * 0.45,
        vy: -(52 + Math.random() * 75) * sizeMultiplier,
        gravity: -16,
        drag: 0.96,
        size: (13 + Math.random() * 6) * sizeMultiplier,
        maxSize: 0,
        rot: (Math.random() - 0.5) * 0.5,
        vrot: (Math.random() - 0.5) * 2.2,
        curve: 0,
        swayPhase: Math.random() * Math.PI * 2,
        color: ORIAS_PARTICLE_COLORS[i % ORIAS_PARTICLE_COLORS.length],
        glyph: RUNE_GLYPHS[i % RUNE_GLYPHS.length],
        age: 0,
        delay: i * 0.025,
        life: 0.78 + Math.random() * 0.28,
      });
    }

    return out;
  },

  update(p, dt, elapsed) {
    if (p.kind === 'rune') {
      p.x += Math.sin(elapsed * 6.5 + p.swayPhase) * 28 * dt;
    }
  },

  draw(ctx, p, t) {
    if (p.kind === 'seal') {
      const ease = 1 - Math.pow(1 - t, 3);
      const r = p.size + (p.maxSize - p.size) * ease;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.strokeStyle = '#5227CC';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner golden 4-point diamond seal
      ctx.strokeStyle = '#FFD426';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let k = 0; k < 4; k += 1) {
        const a = (k * Math.PI) / 2;
        const px = Math.cos(a) * r * 0.72;
        const py = Math.sin(a) * r * 0.72;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    } else if (p.kind === 'rune' && p.glyph) {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.font = `800 ${Math.round(p.size)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.fillStyle = p.color;
      ctx.fillText(p.glyph, 0, 0);
    }
  },
};
