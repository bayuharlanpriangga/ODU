import { useEffect, useId, useRef } from 'react';
import { useOriasSize } from '../../../lib/context/OriasProvider';
import {
  blitGlowOrb,
  getAmbientDpr,
  observeOriasCanvas,
} from '../../../lib/utils/canvasRuntime';
import {
  BADGE_SIZE_SPEC,
  BADGE_TONE_SPEC,
  BadgeInnerContent,
  useBadgeMeasure,
  type OriasBadgeBaseProps,
} from './shared';

const RADAR_PAD = 20;

interface TelemetryBlip {
  side: -1 | 1;
  offsetX: number;
  offsetY: number;
  life: number;
  maxLife: number;
}

/**
 * Self-contained phased-array celestial sonar ripple & contact blip canvas engine
 * tailored to OriasRadarBadge — zero shadowBlur, zero save/restore, sprite blips.
 */
function RadarSonarCanvas({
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

    const cw = Math.max(40, width) + RADAR_PAD * 2;
    const ch = Math.max(24, height) + RADAR_PAD * 2;
    const dpr = getAmbientDpr(1.5);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);

    const resetBlip = (b: TelemetryBlip, randomLife = false) => {
      b.side = Math.random() > 0.5 ? 1 : -1;
      b.offsetX = 6 + Math.random() * 10;
      b.offsetY = (Math.random() - 0.5) * (height * 0.72);
      b.maxLife = 0.9 + Math.random() * 1.1;
      b.life = randomLife ? Math.random() * b.maxLife : 0;
    };

    const blips: TelemetryBlip[] = Array.from({ length: 4 }, () => {
      const b: TelemetryBlip = { side: 1, offsetX: 8, offsetY: 0, life: 0, maxLife: 1.2 };
      resetBlip(b, true);
      return b;
    });

    const cy = ch / 2;
    const leftDish = RADAR_PAD + 9;
    const rightDish = RADAR_PAD + width - 9;

    return observeOriasCanvas(
      canvas,
      ({ dt, elapsed }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        ctx.lineCap = 'round';

        // 4 phased expanding dual-wing sonar wavefronts (2-pass glow stroke, zero shadowBlur)
        for (let wIdx = 0; wIdx < 4; wIdx++) {
          const p = (elapsed * 0.68 + wIdx / 4) % 1;
          const alpha = Math.sin(p * Math.PI) * 0.88;
          const spread = 2.5 + p * 14.5;
          const arcH = 5.5 + p * 8.5;
          const col = wIdx % 2 === 1 ? secondaryColor : primaryColor;
          const coreW = Math.max(0.7, 1.85 - p * 0.85);

          ctx.strokeStyle = col;
          ctx.beginPath();
          ctx.moveTo(leftDish - spread * 0.36, cy - arcH);
          ctx.quadraticCurveTo(leftDish - spread - 4.5, cy, leftDish - spread * 0.36, cy + arcH);
          ctx.moveTo(rightDish + spread * 0.36, cy - arcH);
          ctx.quadraticCurveTo(rightDish + spread + 4.5, cy, rightDish + spread * 0.36, cy + arcH);

          ctx.globalAlpha = alpha * 0.25;
          ctx.lineWidth = coreW + 2.6;
          ctx.stroke();

          ctx.globalAlpha = alpha;
          ctx.lineWidth = coreW;
          ctx.stroke();
        }

        // Spontaneous telemetry ping blips + expanding lock-on rings
        ctx.strokeStyle = secondaryColor;
        ctx.lineWidth = 0.9;
        for (let i = 0; i < blips.length; i++) {
          const b = blips[i];
          b.life += dt;
          if (b.life >= b.maxLife) {
            resetBlip(b);
            continue;
          }
          const p = b.life / b.maxLife;
          const alpha = Math.sin(p * Math.PI) * 0.85;
          const bx = b.side === -1 ? leftDish - b.offsetX : rightDish + b.offsetX;
          const by = cy + b.offsetY;

          ctx.globalAlpha = alpha * (1 - p * 0.45);
          ctx.beginPath();
          ctx.arc(bx, by, 1.4 + p * 4.5, 0, Math.PI * 2);
          ctx.stroke();

          blitGlowOrb(ctx, bx, by, 1.35, primaryColor, alpha, false);
        }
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
        left: -RADAR_PAD,
        top: -RADAR_PAD,
        width: width + RADAR_PAD * 2,
        height: height + RADAR_PAD * 2,
      }}
    />
  );
}

/**
 * OriasRadarBadge — 3D Celestial Astrolabe Scrying Telemetry Badge
 * Extruded 3D beveled octagonal crystal hull flanked by twin celestial crescent
 * emitters continuously launching outward-traveling phased sonar waves and telemetry blips.
 * Static on hover.
 */
export function OriasRadarBadge({
  tone = 'ice',
  size: rawSize,
  live = false,
  sparkle = false,
  iconId,
  children,
  className = '',
  testId = 'orias-badge-radar',
}: OriasBadgeBaseProps) {
  const size = useOriasSize(rawSize);
  const t = BADGE_TONE_SPEC[tone];
  const s = BADGE_SIZE_SPEC[size];
  const uid = useId().replace(/:/g, '');
  const gradId = `orias-radar-3d-${uid}`;
  const clipId = `orias-radar-clip-${uid}`;
  const glowId = `orias-radar-glow-${uid}`;
  const { hostRef, dims } = useBadgeMeasure(s.defaultW, s.defaultH);

  const w = Math.max(86, dims.w);
  const h = Math.max(32, dims.h);
  const midY = h / 2;
  const hullLeft = 12;
  const hullRight = w - 12;
  const ch = 6.5;

  const hullPath = [
    `M ${hullLeft + ch} 2`,
    `L ${hullRight - ch} 2`,
    `L ${hullRight} ${2 + ch}`,
    `L ${hullRight} ${h - 2.5 - ch}`,
    `L ${hullRight - ch} ${h - 2.5}`,
    `L ${hullLeft + ch} ${h - 2.5}`,
    `L ${hullLeft} ${h - 2.5 - ch}`,
    `L ${hullLeft} ${2 + ch}`,
    'Z',
  ].join(' ');

  return (
    <span
      ref={hostRef}
      data-testid={testId}
      data-shape="radar"
      data-tone={tone}
      className={`relative inline-flex items-center justify-center select-none font-mono font-extrabold tracking-tight ${s.radarBox} ${s.text} ${className}`}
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
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.topBg} />
            <stop offset="52%" stopColor={t.midBg} />
            <stop offset="100%" stopColor={t.bg} />
          </linearGradient>
          <clipPath id={clipId}>
            <path d={hullPath} />
          </clipPath>
          <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={`M ${hullLeft - 1.2} ${midY - 7} Q ${hullLeft - 5.5} ${midY}, ${hullLeft - 1.2} ${midY + 7}`}
          stroke={t.plinth}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d={`M ${hullRight + 1.2} ${midY - 7} Q ${hullRight + 5.5} ${midY}, ${hullRight + 1.2} ${midY + 7}`}
          stroke={t.plinth}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d={hullPath} transform="translate(0, 3.2)" fill={t.plinth} opacity="0.92" />
        <path
          d={hullPath}
          fill={`url(#${gradId})`}
          stroke={t.border}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <g clipPath={`url(#${clipId})`}>
          <rect
            x="-18"
            y="0"
            width="18"
            height={h}
            fill={tone === 'glass' ? 'rgba(147,210,255,0.3)' : 'rgba(255,255,255,0.78)'}
            className="orias-badge-scan"
          />
        </g>
        <path
          d={hullPath}
          fill="none"
          stroke={t.energy}
          strokeWidth="1.6"
          strokeLinecap="round"
          filter={`url(#${glowId})`}
          className="orias-badge-mana-flow"
        />
        <circle cx={hullLeft + 4.5} cy={midY} r="1.7" fill={t.energyAlt} stroke={t.plinth} strokeWidth="0.8" />
        <circle cx={hullRight - 4.5} cy={midY} r="1.7" fill={t.energyAlt} stroke={t.plinth} strokeWidth="0.8" />
      </svg>

      <RadarSonarCanvas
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
