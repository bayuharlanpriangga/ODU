import {
  TYPING_COLORS,
  drawTypingStar,
  type TypingEffectStyleModule,
  type TypingParticle,
} from './shared';

/**
 * Floating Echo — Typed glyph rising luminously off the caret flanked by floating star motes.
 */
export const FloatingEchoEffect: TypingEffectStyleModule = {
  spawn(x, y, char) {
    const out: TypingParticle[] = [];
    const displayChar = Array.from(char).length === 1 && char.trim() ? char : '✦';

    out.push({
      style: 'floating-echo',
      kind: 'echo',
      x,
      y: y - 4,
      vx: (Math.random() - 0.5) * 26,
      vy: -(48 + Math.random() * 32),
      size: 15,
      maxSize: 0,
      rot: (Math.random() - 0.5) * 0.35,
      vrot: (Math.random() - 0.5) * 1.2,
      color: TYPING_COLORS[Math.floor(Math.random() * TYPING_COLORS.length)],
      text: displayChar,
      age: 0,
      life: 0.65,
    });

    for (let i = 0; i < 3; i += 1) {
      out.push({
        style: 'floating-echo',
        kind: 'star',
        x: x + (Math.random() - 0.5) * 12,
        y,
        vx: (Math.random() - 0.5) * 34,
        vy: -(25 + Math.random() * 35),
        size: 3.5 + Math.random() * 2.5,
        maxSize: 0,
        rot: 0,
        vrot: 4,
        color: i === 0 ? '#FFD426' : '#93D2FF',
        age: 0,
        life: 0.52,
      });
    }

    return out;
  },

  draw(ctx, p, t) {
    if (p.kind === 'echo' && p.text) {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.font = `800 ${Math.round(p.size * (1 + t * 0.35))}px "Bricolage Grotesque", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, 0, 0);
    } else if (p.kind === 'star') {
      drawTypingStar(
        ctx,
        p.x,
        p.y,
        Math.max(1.5, p.size * (1 - t * 0.45)),
        p.rot,
        p.color
      );
    }
  },
};
