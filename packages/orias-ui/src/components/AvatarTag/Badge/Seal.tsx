import { useEffect, useId, useMemo, useRef } from 'react';
import { useOriasSize } from '../../../lib/context/OriasProvider';
import {
  createTrailBuffer,
  drawFastStar4,
  drawTrailBuffer,
  getAmbientDpr,
  observeOriasCanvas,
  pushTrailPoint,
} from '../../../lib/utils/canvasRuntime';
import {
  BADGE_SIZE_SPEC,
  BADGE_TONE_SPEC,
  BadgeInnerContent,
  useBadgeMeasure,
  type OriasBadgeBaseProps,
} from './shared';

const SEAL_PAD = 18;

/**
 * Self-contained imperial wax-sigil counter-orbiting ember & ribbon shimmer
 * canvas engine tailored to OriasSealBadge — zero shadowBlur, zero GC.
 */
function SealSigilCanvas({
  width,
  height,
  primaryColor,
  secondaryColor,
}: {
  width: number;
  height: number;
  primaryColor: string;
  secondaryColor: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const cw = Math.max(40, width) + SEAL_PAD * 2;
    const ch = Math.max(24, height) + SEAL_PAD * 2;
    const dpr = getAmbientDpr(1.5);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);

    const cx = cw / 2;
    const cy = ch / 2;
    const rx = width * 0.51;
    const ry = height * 0.49;

    const trails = Array.from({ length: 8 }, () => createTrailBuffer(7));

    return observeOriasCanvas(
      canvas,
      ({ elapsed }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        for (let i = 0; i < 8; i++) {
          const outer = i % 2 === 0;
          const dir = outer ? 1 : -1;
          const speed = (outer ? 1.15 : 1.55) + (i % 3) * 0.2;
          const a = elapsed * speed * dir + (i * Math.PI * 2) / 8;
          const scallopBreath = 1 + Math.sin(a * 6 + elapsed * 2.2) * 0.065;
          const px = cx + Math.cos(a) * rx * (outer ? 1.03 : 0.94) * scallopBreath;
          const py = cy + Math.sin(a) * ry * (outer ? 1.04 : 0.94) * scallopBreath;

          const tr = trails[i];
          pushTrailPoint(tr, px, py);

          const col = outer ? secondaryColor : primaryColor;
          const alpha = 0.48 + 0.48 * Math.sin(elapsed * 3.2 + i * 1.9);

          drawTrailBuffer(ctx, tr, col, 1.5, alpha * 0.42);
          drawFastStar4(ctx, px, py, outer ? 3.2 : 2.3, a * 1.5, col, alpha);
        }

        const ribSpark = 0.3 + 0.7 * Math.abs(Math.sin(elapsed * 2.6));
        drawFastStar4(
          ctx,
          SEAL_PAD + width - 16,
          SEAL_PAD + height + 5.5,
          2.6 * ribSpark,
          elapsed * 2,
          secondaryColor,
          ribSpark * 0.85,
        );
        ctx.globalAlpha = 1;
      },
      { targetFps: 36, rootMargin: '40px' },
    );
  }, [width, height, primaryColor, secondaryColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute z-20"
      style={{
        left: -SEAL_PAD,
        top: -SEAL_PAD,
        width: width + SEAL_PAD * 2,
        height: height + SEAL_PAD * 2,
      }}
    />
  );
}

function buildScallopedSealPath(rawW: number, rawH: number): string {
  const w = Math.max(70, rawW);
  const h = Math.max(34, rawH);
  const inset = 4.2;
  const r = Math.max(9, (h - inset * 2) / 2);
  const leftCx = inset + r;
  const rightCx = Math.max(leftCx + 4, w - inset - r);
  const cy = h / 2;

  const flatLen = rightCx - leftCx;
  const arcLen = Math.PI * r;
  const totalPerim = 2 * flatLen + 2 * arcLen;
  const targetStep = 10.5;
  const count = Math.max(12, Math.round(totalPerim / targetStep));
  const step = totalPerim / count;

  const pointAt = (dist: number): { x: number; y: number; nx: number; ny: number } => {
    const d = ((dist % totalPerim) + totalPerim) % totalPerim;
    if (d < flatLen) {
      return { x: leftCx + d, y: cy - r, nx: 0, ny: -1 };
    }
    if (d < flatLen + arcLen) {
      const a = -Math.PI / 2 + ((d - flatLen) / arcLen) * Math.PI;
      return {
        x: rightCx + r * Math.cos(a),
        y: cy + r * Math.sin(a),
        nx: Math.cos(a),
        ny: Math.sin(a),
      };
    }
    if (d < 2 * flatLen + arcLen) {
      const s = d - flatLen - arcLen;
      return { x: rightCx - s, y: cy + r, nx: 0, ny: 1 };
    }
    const a = Math.PI / 2 + ((d - 2 * flatLen - arcLen) / arcLen) * Math.PI;
    return {
      x: leftCx + r * Math.cos(a),
      y: cy + r * Math.sin(a),
      nx: Math.cos(a),
      ny: Math.sin(a),
    };
  };

  const bulge = 3.8;
  const segs: string[] = [];
  const start = pointAt(0);
  segs.push(`M ${start.x.toFixed(2)} ${start.y.toFixed(2)}`);

  for (let i = 0; i < count; i++) {
    const mid = pointAt((i + 0.5) * step);
    const end = pointAt((i + 1) * step);
    const cxOut = mid.x + mid.nx * bulge;
    const cyOut = mid.y + mid.ny * bulge;
    segs.push(`Q ${cxOut.toFixed(2)} ${cyOut.toFixed(2)}, ${end.x.toFixed(2)} ${end.y.toFixed(2)}`);
  }

  segs.push('Z');
  return segs.join(' ');
}

/**
 * OriasSealBadge — 3D Grimoire Imperial Wax Sigil Badge
 * Extruded 3D melted wax medallion with twin swallowtail parchment ribbons,
 * flowing tone-matched arcane sigil energy orbiting the inner seal ring, and domed wax sheen.
 * Static on hover.
 */
export function OriasSealBadge({
  tone = 'prism',
  size: rawSize,
  live = false,
  sparkle = false,
  iconId,
  children,
  className = '',
  testId = 'orias-badge-seal',
}: OriasBadgeBaseProps) {
  const size = useOriasSize(rawSize);
  const t = BADGE_TONE_SPEC[tone];
  const s = BADGE_SIZE_SPEC[size];
  const uid = useId().replace(/:/g, '');
  const gradId = `orias-seal-3d-${uid}`;
  const glowId = `orias-seal-glow-${uid}`;
  const { hostRef, dims } = useBadgeMeasure(s.defaultW, s.defaultH);

  const w = Math.max(70, dims.w);
  const h = Math.max(34, dims.h);
  const sealPath = useMemo(() => buildScallopedSealPath(w, h), [w, h]);
  const innerRx = Math.max(6, (h - 15) / 2);

  return (
    <span
      ref={hostRef}
      data-testid={testId}
      data-shape="seal"
      data-tone={tone}
      className={`relative inline-flex items-center justify-center select-none font-mono font-extrabold tracking-tight ${s.sealBox} ${s.text} ${className}`}
      style={{
        color: t.text,
        filter: t.dropShadow,
      }}
    >
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor={t.topBg} />
            <stop offset="52%" stopColor={t.midBg} />
            <stop offset="100%" stopColor={t.bg} />
          </linearGradient>
          <filter id={glowId} x="-30%" y="-40%" width="160%" height="180%">
            <feGaussianBlur stdDeviation="1.15" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={`M ${w - 22} ${h - 5} L ${w - 17} ${h + 8} L ${w - 13.5} ${h + 4} L ${w - 10} ${h + 8} L ${w - 12} ${h - 5} Z`}
          fill={t.energyAlt}
          stroke={t.plinth}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d={`M ${w - 30} ${h - 4} L ${w - 28} ${h + 6.5} L ${w - 24.5} ${h + 3.2} L ${w - 21.5} ${h + 6.5} L ${w - 21} ${h - 4} Z`}
          fill={t.plinth}
          stroke={t.border}
          strokeWidth="1.15"
          strokeLinejoin="round"
          opacity="0.9"
        />
        <path d={sealPath} transform="translate(0, 3)" fill={t.plinth} opacity="0.92" />
        <path
          d={sealPath}
          fill={`url(#${gradId})`}
          stroke={t.border}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <rect
          x="7.5"
          y="7.5"
          width={Math.max(12, w - 15)}
          height={Math.max(12, h - 15)}
          rx={innerRx}
          fill="none"
          stroke={t.border}
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <rect
          x="7.5"
          y="7.5"
          width={Math.max(12, w - 15)}
          height={Math.max(12, h - 15)}
          rx={innerRx}
          fill="none"
          stroke={t.energy}
          strokeWidth="1.7"
          strokeLinecap="round"
          filter={`url(#${glowId})`}
          className="orias-badge-mana-flow-rev"
        />
        <path
          d={`M ${Math.min(20, w * 0.25)} 5.6 H ${Math.max(24, w * 0.65)}`}
          stroke={tone === 'glass' ? 'rgba(255,255,255,0.38)' : 'rgba(255,255,255,0.92)'}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>

      <SealSigilCanvas
        width={w}
        height={h}
        primaryColor={t.energy}
        secondaryColor={t.energyAlt}
      />

      <BadgeInnerContent
        tone={tone}
        size={size}
        live={live}
        sparkle={sparkle}
        iconId={iconId}
      >
        {children}
      </BadgeInnerContent>
    </span>
  );
}
