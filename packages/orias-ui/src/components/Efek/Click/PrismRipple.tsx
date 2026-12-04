import {
  ORIAS_PARTICLE_COLORS,
  drawGlowingDot,
  drawPrismRing,
  type ActiveClickParticle,
  type ClickEffectStyleModule,
} from './shared';

const PRISM_RING_COLORS = ['#5227CC', '#49A6F2', '#93D2FF', '#FFD426'] as const;

/**
 * Prism Ripple — Four staggered chromatic Orias rings accompanied by orbiting light drops.
 */
export const PrismRippleEffect: ClickEffectStyleModule = {
  spawn({ x, y, sizeMultiplier, scaleCount }) {
    const out: ActiveClickParticle[] = [];

    PRISM_RING_COLORS.forEach((col, idx) => {
      out.push({
        style: 'prism-ripple',
        kind: 'ring',
        x,
        y,
        vx: 0,
        vy: 0,
        gravity: 0,
        drag: 1,
        size: (6 + idx * 3) * sizeMultiplier,
        maxSize: (72 - idx * 7) * sizeMultiplier,
        rot: idx * 0.7,
        vrot: idx % 2 === 0 ? 1.8 : -1.8,
        curve: 0,
        swayPhase: 0,
        color: col,
        age: 0,
        delay: idx * 0.065,
        life: 0.62,
      });
    });

    const drops = scaleCount(10);
    for (let i = 0; i < drops; i += 1) {
      const angle = (i / drops) * Math.PI * 2 + Math.random() * 0.3;
      const speed = (78 + Math.random() * 68) * sizeMultiplier;
      out.push({
        style: 'prism-ripple',
        kind: 'dot',
        x: x + Math.cos(angle) * 10,
        y: y + Math.sin(angle) * 10,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 24,
        drag: 0.94,
        size: (3 + Math.random() * 2.6) * sizeMultiplier,
        maxSize: 0,
        rot: 0,
        vrot: 0,
        curve: 0,
        swayPhase: 0,
        color: ORIAS_PARTICLE_COLORS[i % ORIAS_PARTICLE_COLORS.length],
        age: 0,
        delay: 0.04,
        life: 0.56 + Math.random() * 0.2,
      });
    }

    return out;
  },

  draw(ctx, p, t) {
    if (p.kind === 'ring') {
      drawPrismRing(ctx, p, t);
    } else if (p.kind === 'dot') {
      drawGlowingDot(ctx, p, t);
    }
  },
};
