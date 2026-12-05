import {
  ORIAS_PARTICLE_COLORS,
  drawFourPointStar,
  type ActiveClickParticle,
  type ClickEffectStyleModule,
} from './shared';

/**
 * Comet Sparks — Curving prismatic comet streaks led by golden four-point star tips.
 */
export const CometSparksEffect: ClickEffectStyleModule = {
  spawn({ x, y, sizeMultiplier, scaleCount }) {
    const out: ActiveClickParticle[] = [];

    const cometCount = scaleCount(9);
    for (let i = 0; i < cometCount; i += 1) {
      const angle = (i / cometCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const speed = (155 + Math.random() * 120) * sizeMultiplier;
      out.push({
        style: 'comet-sparks',
        kind: 'comet',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0,
        drag: 0.955,
        size: (3.8 + Math.random() * 2.2) * sizeMultiplier,
        maxSize: 0,
        rot: 0,
        vrot: 0,
        curve: (i % 2 === 0 ? 1 : -1) * (2.6 + Math.random() * 2.2),
        swayPhase: 0,
        color: ORIAS_PARTICLE_COLORS[i % ORIAS_PARTICLE_COLORS.length],
        age: 0,
        delay: i * 0.012,
        life: 0.54 + Math.random() * 0.22,
        trail: [{ x, y }],
      });
    }

    return out;
  },

  draw(ctx, p, _t, _elapsed, alpha) {
    if (p.kind === 'comet' && p.trail && p.trail.length > 1) {
      for (let ti = 1; ti < p.trail.length; ti += 1) {
        const frac = ti / p.trail.length;
        ctx.beginPath();
        ctx.moveTo(p.trail[ti - 1].x, p.trail[ti - 1].y);
        ctx.lineTo(p.trail[ti].x, p.trail[ti].y);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = Math.max(0, alpha * frac * 0.9);
        ctx.lineWidth = Math.max(1, p.size * frac * 1.15);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.globalAlpha = alpha;
      drawFourPointStar(ctx, p.x, p.y, p.size * 1.45, p.rot, '#FFD426');
    }
  },
};
