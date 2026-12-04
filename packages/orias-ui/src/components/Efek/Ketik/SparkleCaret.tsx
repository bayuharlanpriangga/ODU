import {
  TYPING_COLORS,
  drawTypingStar,
  type TypingEffectStyleModule,
  type TypingParticle,
} from './shared';

/**
 * Sparkle Caret — Four-point Orias starlight sparks bursting directly off the typing caret.
 */
export const SparkleCaretEffect: TypingEffectStyleModule = {
  spawn(x, y) {
    const out: TypingParticle[] = [];
    for (let i = 0; i < 6; i += 1) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4;
      const spd = 48 + Math.random() * 82;
      out.push({
        style: 'sparkle-caret',
        kind: 'star',
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 4.5 + Math.random() * 4,
        maxSize: 0,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 9,
        color: TYPING_COLORS[i % TYPING_COLORS.length],
        age: 0,
        life: 0.48 + Math.random() * 0.2,
      });
    }
    return out;
  },

  draw(ctx, p, t) {
    drawTypingStar(
      ctx,
      p.x,
      p.y,
      Math.max(1.5, p.size * (1 - t * 0.45)),
      p.rot,
      p.color
    );
  },
};
