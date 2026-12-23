import { useEffect, useId, useRef } from 'react';
import { useOriasSize } from '../../../lib/context/OriasProvider';
import {
  drawFastStar4,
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

const SHIELD_PAD = 18;

interface DeflectSpark {
  angle: number;
  life: number;
  maxLife: number;
  radius: number;
}

/**
 * Self-contained twin-helix protective ward ribbon & barrier deflection canvas engine
 * tailored to OriasShieldBadge — zero shadowBlur, zero save/restore, batched strokes.
 */
function ShieldAegisCanvas({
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

    const cw = Math.max(40, width) + SHIELD_PAD * 2;
    const ch = Math.max(24, height) + SHIELD_PAD * 2;
    const dpr = getAmbientDpr(1.5);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);

    const cx = cw / 2;
    const cy = ch / 2;
    const rx = width * 0.48;
    const ry = height * 0.46;

    // Zero-allocation point evaluation writing into preallocated Float32Array
    const ptX = new Float32Array(25);
    const ptY = new Float32Array(25);

    const evalPoint = (a: number, radialOffset: number, outIdx: number) => {
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const bottomTaper = sa > 0 ? 1 - sa * 0.18 : 1;
      const topHornLift = sa < -0.5 ? (Math.abs(ca) - 0.4) * 2.2 : 0;
      const tipDrop = sa > 0.7 ? (sa - 0.7) * 7 : 0;
      ptX[outIdx] = cx + ca * (rx * bottomTaper + radialOffset);
      ptY[outIdx] = cy + sa * (ry + radialOffset) + topHornLift + tipDrop;
    };

    const deflects: DeflectSpark[] = Array.from({ length: 4 }, (_, i) => ({
      angle: (i * Math.PI) / 2 + Math.random(),
      life: Math.random() * 1.4,
      maxLife: 0.9 + Math.random() * 0.9,
      radius: 3 + Math.random() * 4,
    }));

    return observeOriasCanvas(
      canvas,
      ({ dt, elapsed }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        ctx.lineCap = 'round';

        const steps = 22;
        const arcSpan = 1.75;

        for (let strand = 0; strand < 2; strand++) {
          const dir = strand === 0 ? 1 : -1;
          const baseA = elapsed * (2.05 + strand * 0.35) * dir + strand * Math.PI;
          const col = strand === 0 ? primaryColor : secondaryColor;

          for (let i = 0; i <= steps; i++) {
            const frac = i / steps;
            const a = baseA + frac * arcSpan * dir;
            const wobble = Math.sin(frac * Math.PI * 3 - elapsed * 5) * 2.1;
            evalPoint(a, 1.5 + wobble, i);
          }

          // Pass 1: Soft outer glow ribbon (replaces shadowBlur!)
          ctx.beginPath();
          ctx.moveTo(ptX[0], ptY[0]);
          for (let i = 1; i <= steps; i++) ctx.lineTo(ptX[i], ptY[i]);
          ctx.strokeStyle = col;
          ctx.globalAlpha = 0.22;
          ctx.lineWidth = 4.4;
          ctx.stroke();

          // Pass 2: Crisp tapering energy core
          for (let i = 1; i <= steps; i++) {
            const frac = i / steps;
            ctx.globalAlpha = frac * frac * 0.82;
            ctx.lineWidth = Math.max(0.6, frac * 2.1);
            ctx.beginPath();
            ctx.moveTo(ptX[i - 1], ptY[i - 1]);
            ctx.lineTo(ptX[i], ptY[i]);
            ctx.stroke();
          }

          const hx = ptX[steps];
          const hy = ptY[steps];
          drawFastStar4(ctx, hx, hy, 3.8, elapsed * 3.6 * dir, col, 0.9);
          drawFastStar4(ctx, hx, hy, 2.0, -elapsed * 4, '#FFFFFF', 0.95);
        }

        // Deflecting ward ripples sparkling on outer barrier rim
        ctx.strokeStyle = secondaryColor;
        for (let i = 0; i < deflects.length; i++) {
          const df = deflects[i];
          df.life += dt;
          if (df.life >= df.maxLife) {
            df.life = 0;
            df.angle = Math.random() * Math.PI * 2;
            df.maxLife = 0.8 + Math.random() * 1.1;
            df.radius = 3.5 + Math.random() * 4;
          }
          const p = df.life / df.maxLife;
          evalPoint(df.angle, 3.2, 0);
          ctx.globalAlpha = Math.sin(p * Math.PI) * 0.68;
          ctx.lineWidth = 1.1 * (1 - p * 0.5);
          ctx.beginPath();
          ctx.arc(ptX[0], ptY[0], 1.5 + p * df.radius, df.angle - 0.9, df.angle + 0.9);
          ctx.stroke();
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
        left: -SHIELD_PAD,
        top: -SHIELD_PAD,
        width: width + SHIELD_PAD * 2,
        height: height + SHIELD_PAD * 2,
      }}
    />
  );
}

/**
 * OriasShieldBadge — 3D Arcane Aegis Ward Crest Badge
 * Extruded 3D horned Gothic shield with a continuous flowing protective mana-ward
 * energy stream orbiting the inner armor bevel and counter-weaving barrier ribbons.
 * Static on hover.
 */
export function OriasShieldBadge({
  tone = 'emerald',
  size: rawSize,
  live = false,
  sparkle = false,
  iconId,
  children,
  className = '',
  testId = 'orias-badge-shield',
}: OriasBadgeBaseProps) {
  const size = useOriasSize(rawSize);
  const t = BADGE_TONE_SPEC[tone];
  const s = BADGE_SIZE_SPEC[size];
  const uid = useId().replace(/:/g, '');
  const gradId = `orias-shield-3d-${uid}`;
  const glowId = `orias-shield-glow-${uid}`;
  const { hostRef, dims } = useBadgeMeasure(s.defaultW, s.defaultH);

  const w = Math.max(80, dims.w);
  const h = Math.max(36, dims.h);
  const cx = w / 2;
  const hornY = 3.2;
  const valleyY = 7.4;
  const flankBotY = h - 10.5;
  const tipY = h - 1.8;

  const shieldPath = [
    `M 3.2 ${hornY}`,
    `Q ${w * 0.26} ${valleyY}, ${cx} 1.6`,
    `Q ${w * 0.74} ${valleyY}, ${w - 3.2} ${hornY}`,
    `C ${w - 1.2} ${h * 0.34}, ${w - 3.6} ${flankBotY - 1}, ${w - 8.5} ${flankBotY + 3.2}`,
    `Q ${w * 0.72} ${tipY - 1.2}, ${cx} ${tipY}`,
    `Q ${w * 0.28} ${tipY - 1.2}, 8.5 ${flankBotY + 3.2}`,
    `C 3.6 ${flankBotY - 1}, 1.2 ${h * 0.34}, 3.2 ${hornY} Z`,
  ].join(' ');

  const wardCircuitPath = [
    `M 7.2 ${hornY + 3.6}`,
    `Q ${w * 0.28} ${valleyY + 2.2}, ${cx} 5.2`,
    `Q ${w * 0.72} ${valleyY + 2.2}, ${w - 7.2} ${hornY + 3.6}`,
    `C ${w - 5.4} ${h * 0.36}, ${w - 7} ${flankBotY - 2}, ${w - 11.2} ${flankBotY + 1.2}`,
    `Q ${w * 0.7} ${tipY - 4.2}, ${cx} ${tipY - 3.4}`,
    `Q ${w * 0.3} ${tipY - 4.2}, 11.2 ${flankBotY + 1.2}`,
    `C 7 ${flankBotY - 2}, 5.4 ${h * 0.36}, 7.2 ${hornY + 3.6} Z`,
  ].join(' ');

  return (
    <span
      ref={hostRef}
      data-testid={testId}
      data-shape="shield"
      data-tone={tone}
      className={`relative inline-flex items-center justify-center select-none font-mono font-extrabold tracking-tight ${s.shieldBox} ${s.text} ${className}`}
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
            <stop offset="50%" stopColor={t.midBg} />
            <stop offset="100%" stopColor={t.bg} />
          </linearGradient>
          <filter id={glowId} x="-30%" y="-40%" width="160%" height="180%">
            <feGaussianBlur stdDeviation="1.3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path d={shieldPath} transform="translate(0, 3.2)" fill={t.plinth} opacity="0.92" />
        <path
          d={shieldPath}
          fill={`url(#${gradId})`}
          stroke={t.border}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d={wardCircuitPath}
          fill="none"
          stroke={t.border}
          strokeOpacity="0.24"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d={wardCircuitPath}
          fill="none"
          stroke={t.energy}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${glowId})`}
          className="orias-badge-mana-flow-slow"
        />

        <g filter={`url(#${glowId})`}>
          <path
            d={`M ${cx} -2.2 L ${cx + 3.8} 2 L ${cx} 6.2 L ${cx - 3.8} 2 Z`}
            fill={t.energyAlt}
            stroke={t.plinth}
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d={`M ${cx} -0.8 L ${cx + 1.8} 2 L ${cx} 2 Z`}
            fill="#FFFFFF"
            opacity="0.9"
          />
        </g>
      </svg>

      <ShieldAegisCanvas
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
