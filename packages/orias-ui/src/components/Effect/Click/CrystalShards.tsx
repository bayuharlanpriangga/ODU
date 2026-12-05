import {
  ORIAS_PARTICLE_COLORS,
  drawPrismRing,
  type ActiveClickParticle,
  type ClickEffectStyleModule,
} from './shared';

/**
 * Crystal Shards — Faceted spinning crystal diamonds arcing with gravity & crisp impact ring.
 */
export const CrystalShardsEffect: ClickEffectStyleModule = {
  spawn({ x, y, sizeMultiplier, scaleCount }) {
    const out: ActiveClickParticle[] = [];

    const shardCount = scaleCount(12);
    for (let i = 0; i < shardCount; i += 1) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
      const speed = (130 + Math.random() * 155) * sizeMultiplier;
      out.push({
        style: 'crystal-shards',
        kind: 'shard',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 35,
        gravity: 480,
        drag: 0.985,
        size: (7 + Math.random() * 6.5) * sizeMultiplier,
        maxSize: 0,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
        curve: 0,
        swayPhase: 0,
        color: ORIAS_PARTICLE_COLORS[i % ORIAS_PARTICLE_COLORS.length],
        age: 0,
        delay: 0,
        life: 0.68 + Math.random() * 0.24,
      });
    }

    out.push({
      style: 'crystal-shards',
      kind: 'ring',
      x,
      y,
      vx: 0,
      vy: 0,
      gravity: 0,
      drag: 1,
      size: 6 * sizeMultiplier,
      maxSize: 44 * sizeMultiplier,
      rot: 0,
      vrot: 0,
      curve: 0,
      swayPhase: 0,
      color: '#49A6F2',
      age: 0,
      delay: 0,
      life: 0.36,
    });

    return out;
  },

  draw(ctx, p, t) {
    if (p.kind === 'ring') {
      drawPrismRing(ctx, p, t);
    } else if (p.kind === 'shard') {
      const s = p.size * (1 - t * 0.35);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.62, 0);
      ctx.lineTo(0, s);
      ctx.lineTo(-s * 0.62, 0);
      ctx.closePath();
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.strokeStyle = '#1A1429';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Bright crystal specular facet
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.85);
      ctx.lineTo(s * 0.42, 0);
      ctx.lineTo(0, -s * 0.08);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.fill();
    }
  },
};
