import {
  TYPING_COLORS,
  drawTypingStar,
  type TypingEffectStyleModule,
  type TypingParticle,
} from './shared';

/**
 * Comet Typing — Miniature prismatic comet arcs launching from the active caret on every keystroke.
 */
export const CometTypingEffect: TypingEffectStyleModule = {
  spawn(x, y) {
    const out: TypingParticle[] = [];
    for (let i = 0; i < 4; i += 1) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
      const spd = 95 + Math.random() * 85;
      out.push({
        style: 'comet-typing',
        kind: 'comet',
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 2.8 + Math.random() * 1.6,
        maxSize: 0,
        rot: 0,
        vrot: 0,
        color: TYPING_COLORS[i % TYPING_COLORS.length],
        age: 0,
        life: 0.44 + Math.random() * 0.16,
        trail: [{ x, y }],
      });
    }
    return out;
  },

  draw(ctx, p, _t, alpha) {
    if (p.trail && p.trail.length > 1) {
      for (let ti = 1; ti < p.trail.length; ti += 1) {
        const frac = ti / p.trail.length;
        ctx.beginPath();
        ctx.moveTo(p.trail[ti - 1].x, p.trail[ti - 1].y);
        ctx.lineTo(p.trail[ti].x, p.trail[ti].y);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = Math.max(0, alpha * frac);
        ctx.lineWidth = Math.max(1, p.size * frac);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.globalAlpha = alpha;
      drawTypingStar(ctx, p.x, p.y, p.size * 1.4, p.rot, '#FFD426');
    }
  },
};
