import { useId, useMemo } from 'react';
import { useOriasSize } from '../../../lib/context/OriasProvider';
import {
  BADGE_SIZE_SPEC,
  BADGE_TONE_SPEC,
  BadgeInnerContent,
  useBadgeMeasure,
  type OriasBadgeBaseProps,
} from './shared';

interface CloudGeometry {
  outlinePath: string;
  highlights: readonly string[];
}

function buildCloudGeometry(rawW: number, rawH: number): CloudGeometry {
  const w = Math.max(56, rawW);
  const h = Math.max(28, rawH);
  const pad = 1.6;

  const yBot = h - 4.4;
  const shoulderY = h * 0.43;
  const cheekInset = Math.min(h * 0.42, w * 0.22);
  const leftX = cheekInset;
  const rightX = w - cheekInset;
  const topSpan = Math.max(14, rightX - leftX);

  const nTop = Math.max(3, Math.min(7, Math.round(topSpan / (h * 0.56))));

  const weights: number[] = [];
  let totalWeight = 0;
  for (let i = 0; i < nTop; i++) {
    const centerRatio = Math.sin(Math.PI * ((i + 0.5) / nTop));
    const wt = 0.88 + 0.34 * centerRatio;
    weights.push(wt);
    totalWeight += wt;
  }

  const topPts: { x: number; y: number }[] = [];
  let cursorX = leftX;
  for (let i = 0; i <= nTop; i++) {
    const t = (cursorX - leftX) / topSpan;
    const archLift = Math.sin(Math.PI * t) * (h * 0.13);
    topPts.push({ x: cursorX, y: shoulderY - archLift });
    if (i < nTop) {
      cursorX += (weights[i] / totalWeight) * topSpan;
    }
  }
  topPts[nTop].x = rightX;
  topPts[nTop].y = shoulderY;

  const segs: string[] = [`M ${topPts[0].x.toFixed(2)} ${topPts[0].y.toFixed(2)}`];
  const puffPeaks: { x1: number; y1: number; x2: number; y2: number; apexY: number; rise: number }[] = [];

  for (let i = 0; i < nTop; i++) {
    const p1 = topPts[i];
    const p2 = topPts[i + 1];
    const dx = p2.x - p1.x;
    const avgY = (p1.y + p2.y) / 2;
    const centerRatio = Math.sin(Math.PI * ((i + 0.5) / nTop));
    const maxAllowedRise = Math.max(4.5, avgY - pad - 0.6);
    const desiredRise = Math.min(maxAllowedRise, dx * (0.42 + 0.12 * centerRatio));

    const cp1x = p1.x - dx * 0.06;
    const cp1y = p1.y - desiredRise * 1.32;
    const cp2x = p2.x + dx * 0.06;
    const cp2y = p2.y - desiredRise * 1.32;

    segs.push(
      `C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    );
    puffPeaks.push({
      x1: p1.x,
      y1: p1.y,
      x2: p2.x,
      y2: p2.y,
      apexY: avgY - desiredRise,
      rise: desiredRise,
    });
  }

  const rightBotX = w - cheekInset * 0.86;
  const leftBotX = cheekInset * 0.86;
  segs.push(
    `C ${(w - pad + 0.8).toFixed(2)} ${(shoulderY - 1.2).toFixed(2)}, ${(w - pad + 0.8).toFixed(2)} ${(yBot + 0.6).toFixed(2)}, ${rightBotX.toFixed(2)} ${yBot.toFixed(2)}`,
  );

  const botSpan = Math.max(12, rightBotX - leftBotX);
  const nBot = Math.max(2, Math.min(6, Math.round(botSpan / (h * 0.72))));
  const bdx = botSpan / nBot;
  const billowDepth = Math.min(2.6, h * 0.075);

  for (let i = 0; i < nBot; i++) {
    const bx1 = rightBotX - i * bdx;
    const bx2 = i === nBot - 1 ? leftBotX : rightBotX - (i + 1) * bdx;
    const cp1x = bx1 - bdx * 0.14;
    const cp2x = bx2 + bdx * 0.14;
    const cpy = yBot + billowDepth * 1.35;
    segs.push(
      `C ${cp1x.toFixed(2)} ${cpy.toFixed(2)}, ${cp2x.toFixed(2)} ${cpy.toFixed(2)}, ${bx2.toFixed(2)} ${yBot.toFixed(2)}`,
    );
  }

  segs.push(
    `C ${(pad - 0.8).toFixed(2)} ${(yBot + 0.6).toFixed(2)}, ${(pad - 0.8).toFixed(2)} ${(shoulderY - 1.2).toFixed(2)}, ${topPts[0].x.toFixed(2)} ${topPts[0].y.toFixed(2)} Z`,
  );

  const sortedPeaks = [...puffPeaks].sort((a, b) => a.apexY - b.apexY).slice(0, 2);
  const highlights = sortedPeaks.map((pk) => {
    const dx = pk.x2 - pk.x1;
    const hx1 = pk.x1 + dx * 0.24;
    const hx2 = pk.x1 + dx * 0.68;
    const hy = pk.apexY + Math.max(2.6, pk.rise * 0.28);
    const hcpY = pk.apexY + Math.max(1.1, pk.rise * 0.08);
    return `M ${hx1.toFixed(2)} ${(hy + 1.4).toFixed(2)} Q ${((hx1 + hx2) / 2).toFixed(2)} ${hcpY.toFixed(2)}, ${hx2.toFixed(2)} ${(hy + 0.7).toFixed(2)}`;
  });

  return { outlinePath: segs.join(' '), highlights };
}

/**
 * OriasCloudBadge — Fluffy Floating Cumulus Cloud Badge
 * Ideal for live cloud sync, connection status, and online indicators.
 */
export function OriasCloudBadge({
  tone = 'prism',
  size: rawSize,
  live = false,
  sparkle = false,
  iconId,
  children,
  className = '',
  testId = 'orias-badge-cloud',
}: OriasBadgeBaseProps) {
  const size = useOriasSize(rawSize);
  const t = BADGE_TONE_SPEC[tone];
  const s = BADGE_SIZE_SPEC[size];
  const uid = useId().replace(/:/g, '');
  const gradId = `orias-cloud-grad-${uid}`;
  const { hostRef, dims } = useBadgeMeasure(s.defaultW, s.defaultH);
  const geom = useMemo(() => buildCloudGeometry(dims.w, dims.h), [dims.w, dims.h]);

  return (
    <span
      ref={hostRef}
      data-testid={testId}
      data-shape="cloud"
      data-tone={tone}
      className={`relative inline-flex items-center justify-center select-none font-mono font-extrabold tracking-tight ${s.cloudBox} ${s.text} ${className}`}
      style={{
        color: t.text,
        filter: t.dropShadow,
      }}
    >
      <svg
        width={dims.w}
        height={dims.h}
        viewBox={`0 0 ${dims.w} ${dims.h}`}
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.topBg} />
            <stop offset="56%" stopColor={t.midBg} />
            <stop offset="100%" stopColor={t.bg} />
          </linearGradient>
        </defs>
        {/* Subtle 3D Pillowy Underside Plinth */}
        <path
          d={geom.outlinePath}
          transform="translate(0, 2.4)"
          fill={t.plinth}
          opacity="0.72"
        />
        <path
          d={geom.outlinePath}
          fill={`url(#${gradId})`}
          stroke={t.border}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        {geom.highlights.map((d, idx) => (
          <path
            key={idx}
            d={d}
            stroke={tone === 'glass' ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.94)'}
            strokeWidth="1.75"
            strokeLinecap="round"
            fill="none"
          />
        ))}
      </svg>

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
