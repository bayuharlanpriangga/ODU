import type { ActiveClickParticle, ClickEffectStyleModule } from './shared';

/**
 * Aurora Bloom — Soft prismatic radial aura bloom with swaying luminescent fireflies.
 */
export const AuroraBloomEffect: ClickEffectStyleModule = {
  spawn({ x, y, sizeMultiplier, scaleCount }) {
    const out: ActiveClickParticle[] = [];

    out.push({
      style: 'aurora-bloom',
      kind: 'bloom',
      x,
      y,
      vx: 0,
      vy: 0,
      gravity: 0,
      drag: 1,
      size: 14 * sizeMultiplier,
      maxSize: 78 * sizeMultiplier,
      rot: 0,
      vrot: 0,
      curve: 0,
      swayPhase: 0,
      color: '#7C5AF0',
      age: 0,
      delay: 0,
      life: 0.72,
    });

    const fireflies = scaleCount(13);
    for (let i = 0; i < fireflies; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (36 + Math.random() * 76) * sizeMultiplier;
      out.push({
        style: 'aurora-bloom',
        kind: 'firefly',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 18,
        gravity: -18,
        drag: 0.95,
        size: (3.2 + Math.random() * 3.4) * sizeMultiplier,
        maxSize: 0,
        rot: 0,
        vrot: 0,
        curve: 0,
        swayPhase: Math.random() * Math.PI * 2,
        color: i % 3 === 0 ? '#FFD426' : i % 3 === 1 ? '#93D2FF' : '#7C5AF0',
        age: 0,
        delay: Math.random() * 0.08,
        life: 0.82 + Math.random() * 0.34,
      });
    }

    return out;
  },

  update(p, dt, elapsed) {
    if (p.kind === 'firefly') {
      p.x += Math.sin(elapsed * 6.5 + p.swayPhase) * 28 * dt;
    }
  },

  draw(ctx, p, t, elapsed) {
    if (p.kind === 'bloom') {
      const ease = 1 - Math.pow(1 - t, 2.5);
      const r = p.size + (p.maxSize - p.size) * ease;
      const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, r);
      grad.addColorStop(0, 'rgba(255, 212, 38, 0.48)');
      grad.addColorStop(0.45, 'rgba(147, 210, 255, 0.36)');
      grad.addColorStop(0.78, 'rgba(124, 90, 240, 0.22)');
      grad.addColorStop(1, 'rgba(124, 90, 240, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'firefly') {
      const pulse = 0.75 + 0.35 * Math.sin(elapsed * 14 + p.swayPhase);
      const r = p.size * pulse;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    }
  },
};
