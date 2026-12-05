import type { CursorTrailStyleModule, RibbonPoint } from './shared';

/**
 * Comet Ribbon — Sleek tapering 4-color prismatic ribbon trailing smoothly behind the pointer.
 */
export const CometRibbonTrail: CursorTrailStyleModule = {
  onMove({ x, y, buffers }) {
    buffers.ribbon.push({ x, y, age: 0 });
    if (buffers.ribbon.length > 32) buffers.ribbon.shift();
    return true;
  },

  renderLayer(ctx, dt, sizeMultiplier, buffers) {
    const ribbon = buffers.ribbon;
    const alive: RibbonPoint[] = [];
    for (let i = 0; i < ribbon.length; i += 1) {
      ribbon[i].age += dt;
      if (ribbon[i].age < 0.34) alive.push(ribbon[i]);
    }
    buffers.ribbon = alive;

    if (alive.length > 1) {
      for (let i = 1; i < alive.length; i += 1) {
        const p0 = alive[i - 1];
        const p1 = alive[i];
        const frac = i / alive.length;
        const lifeFade = 1 - p1.age / 0.34;
        const col =
          frac < 0.35 ? '#5227CC' : frac < 0.72 ? '#49A6F2' : '#FFD426';
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = col;
        ctx.globalAlpha = Math.max(0, frac * lifeFade * 0.82);
        ctx.lineWidth = Math.max(1.1, frac * 6.5 * sizeMultiplier);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  },
};
