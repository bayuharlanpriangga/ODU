import type { TypingEffectStyleModule, TypingParticle } from './shared';

const KEYSTROKE_RING_COLORS = ['#5227CC', '#49A6F2', '#FFD426'] as const;

/**
 * Prism Keystroke — Three concentric chromatic rings pulsing outward from each typed character.
 */
export const PrismKeystrokeEffect: TypingEffectStyleModule = {
  spawn(x, y) {
    const out: TypingParticle[] = [];
    KEYSTROKE_RING_COLORS.forEach((col, i) => {
      out.push({
        style: 'prism-keystroke',
        kind: 'ring',
        x,
        y,
        vx: 0,
        vy: 0,
        size: 4 + i * 2,
        maxSize: 30 - i * 4,
        rot: 0,
        vrot: 0,
        color: col,
        age: 0,
        life: 0.42 + i * 0.06,
      });
    });
    return out;
  },

  draw(ctx, p, t) {
    const ease = 1 - Math.pow(1 - t, 3);
    const r = p.size + (p.maxSize - p.size) * ease;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = p.color;
    ctx.lineWidth = Math.max(1, 2.4 * (1 - t));
    ctx.stroke();
  },
};
