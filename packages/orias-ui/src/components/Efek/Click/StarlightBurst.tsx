import {
  ORIAS_PARTICLE_COLORS,
  drawFourPointStar,
  drawGlowingDot,
  drawPrismRing,
  type ActiveClickParticle,
  type ClickEffectStyleModule,
} from './shared';

/**
 * Starlight Burst — Expanding golden prism shockwave ring, 4-point stars, and starlight dots.
 */
export const StarlightBurstEffect: ClickEffectStyleModule = {
  spawn({ x, y, sizeMultiplier, scaleCount }) {
    const out: ActiveClickParticle[] = [];

    // Expanding golden prism shockwave ring
    out.push({
      style: 'starlight-burst',
      kind: 'ring',
      x,
      y,
      vx: 0,
      vy: 0,
      gravity: 0,
      drag: 1,
      size: 6 * sizeMultiplier,
      maxSize: 58 * sizeMultiplier,
      rot: 0,
      vrot: 0,
      curve: 0,
      swayPhase: 0,
      color: '#FFD426',
      age: 0,
      delay: 0,
      life: 0.48,
    });

    const starCount = scaleCount(12);
    for (let i = 0; i < starCount; i += 1) {
      const angle = (i / starCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const speed = (95 + Math.random() * 145) * sizeMultiplier;
      out.push({
        style: 'starlight-burst',
        kind: 'star',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 30,
        drag: 0.93,
        size: (6.5 + Math.random() * 5.5) * sizeMultiplier,
        maxSize: 0,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 9,
        curve: 0,
        swayPhase: 0,
        color: ORIAS_PARTICLE_COLORS[i % ORIAS_PARTICLE_COLORS.length],
        age: 0,
        delay: Math.random() * 0.04,
        life: 0.56 + Math.random() * 0.24,
      });
    }

    const dotCount = scaleCount(8);
    for (let i = 0; i < dotCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (65 + Math.random() * 130) * sizeMultiplier;
      out.push({
        style: 'starlight-burst',
        kind: 'dot',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 18,
        drag: 0.92,
        size: (2.2 + Math.random() * 2.4) * sizeMultiplier,
        maxSize: 0,
        rot: 0,
        vrot: 0,
        curve: 0,
        swayPhase: 0,
        color: i % 2 === 0 ? '#FFD426' : '#93D2FF',
        age: 0,
        delay: 0.02,
        life: 0.46 + Math.random() * 0.24,
      });
    }

    return out;
  },

  draw(ctx, p, t) {
    if (p.kind === 'ring') {
      drawPrismRing(ctx, p, t);
    } else if (p.kind === 'star') {
      const scale = 1 - t * 0.42;
      drawFourPointStar(
        ctx,
        p.x,
        p.y,
        Math.max(2, p.size * scale),
        p.rot,
        p.color,
        '#1A1429'
      );
    } else if (p.kind === 'dot') {
      drawGlowingDot(ctx, p, t);
    }
  },
};
