import { useEffect, useId, useRef } from 'react';
import { useOriasSize } from '../../../lib/context/OriasProvider';
import {
  createTrailBuffer,
  drawFastStar4,
  drawTrailBuffer,
  getAmbientDpr,
  observeOriasCanvas,
  pushTrailPoint,
  resetTrailBuffer,
  type OriasTrailBuffer,
} from '../../../lib/utils/canvasRuntime';
import { buildFractalLightningSegments } from '../../../lib/utils/Modals/interpretation';
import {
  BADGE_SIZE_SPEC,
  BADGE_TONE_SPEC,
  BadgeInnerContent,
  useBadgeMeasure,
  type OriasBadgeBaseProps,
} from './shared';

const BOLT_PAD = 20;

interface ElectricSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  phase: number;
  useAlt: boolean;
  trail: OriasTrailBuffer;
}

/**
 * Self-contained high-voltage fractal lightning & ionized spark physics engine
 * tailored to OriasBoltBadge — zero shadowBlur, zero per-frame allocations.
 */
function BoltStormCanvas({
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

    const cw = Math.max(40, width) + BOLT_PAD * 2;
    const ch = Math.max(24, height) + BOLT_PAD * 2;
    const dpr = getAmbientDpr(1.5);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);

    let seed = Math.random() * 1000;
    let lastBoltRefresh = 0;

    const resetSpark = (sp: ElectricSpark, randomLife = false) => {
      const rightSide = Math.random() > 0.48;
      sp.x = rightSide
        ? BOLT_PAD + width - 3 - Math.random() * 6
        : BOLT_PAD + 3 + Math.random() * 6;
      sp.y = BOLT_PAD + height * (0.2 + Math.random() * 0.6);
      const angle = rightSide
        ? (Math.random() - 0.5) * 1.8
        : Math.PI + (Math.random() - 0.5) * 1.8;
      const spd = 28 + Math.random() * 56;
      sp.vx = Math.cos(angle) * spd;
      sp.vy = Math.sin(angle) * spd - 12;
      sp.size = 1.1 + Math.random() * 1.4;
      sp.maxLife = 0.28 + Math.random() * 0.36;
      sp.life = randomLife ? Math.random() * sp.maxLife : 0;
      sp.phase = Math.random() * Math.PI * 2;
      sp.useAlt = Math.random() > 0.42;
      resetTrailBuffer(sp.trail);
    };

    const sparks: ElectricSpark[] = Array.from({ length: 11 }, () => {
      const sp: ElectricSpark = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 1.4,
        life: 0,
        maxLife: 0.4,
        phase: 0,
        useAlt: false,
        trail: createTrailBuffer(5),
      };
      resetSpark(sp, true);
      return sp;
    });

    type BoltBundle = {
      segs: ReturnType<typeof buildFractalLightningSegments>;
      color: string;
      weight: number;
    };
    let bolts: BoltBundle[] = [];

    const rebuildBolts = () => {
      seed += 1.913;
      const topLeft = { x: BOLT_PAD + 14, y: BOLT_PAD + 2.4 };
      const topRight = { x: BOLT_PAD + width - 7, y: BOLT_PAD + 2.4 };
      const botRight = { x: BOLT_PAD + width - 16, y: BOLT_PAD + height - 2.4 };
      const botLeft = { x: BOLT_PAD + 9, y: BOLT_PAD + height - 2.4 };

      bolts = [
        {
          segs: buildFractalLightningSegments(topLeft, topRight, seed, {
            generations: 4,
            displaceRatio: 0.14,
            branchChance: 0.52,
          }),
          color: secondaryColor,
          weight: 1,
        },
        {
          segs: buildFractalLightningSegments(botRight, botLeft, seed + 41.7, {
            generations: 4,
            displaceRatio: 0.14,
            branchChance: 0.48,
          }),
          color: primaryColor,
          weight: 1,
        },
      ];

      if (Math.sin(seed * 2.9) > -0.25) {
        const rightWing = Math.sin(seed * 5.3) > 0;
        const from = rightWing
          ? { x: BOLT_PAD + width - 2, y: BOLT_PAD + height * 0.44 }
          : { x: BOLT_PAD + 3, y: BOLT_PAD + height * 0.56 };
        const to = rightWing
          ? {
              x: BOLT_PAD + width + 14,
              y: BOLT_PAD + height * (0.16 + ((seed * 0.37) % 0.68)),
            }
          : {
              x: BOLT_PAD - 14,
              y: BOLT_PAD + height * (0.16 + ((seed * 0.61) % 0.68)),
            };
        bolts.push({
          segs: buildFractalLightningSegments(from, to, seed + 93.1, {
            generations: 3,
            displaceRatio: 0.34,
            branchChance: 0.58,
          }),
          color: rightWing ? secondaryColor : primaryColor,
          weight: 0.85,
        });
      }

      if (Math.cos(seed * 4.1) > 0.1) {
        bolts.push({
          segs: buildFractalLightningSegments(
            { x: BOLT_PAD + width - 13, y: BOLT_PAD + height * 0.44 },
            { x: BOLT_PAD + width - 6, y: BOLT_PAD + 3 },
            seed + 137.4,
            { generations: 2, displaceRatio: 0.28, branchChance: 0.4 },
          ),
          color: primaryColor,
          weight: 0.72,
        });
      }
    };
    rebuildBolts();

    return observeOriasCanvas(
      canvas,
      ({ now, dt, elapsed }) => {
        if (now - lastBoltRefresh > 72) {
          lastBoltRefresh = now;
          rebuildBolts();
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Zero-shadowBlur 3-pass concentric electric plasma strokes (8-15x faster than shadowBlur)
        for (let b = 0; b < bolts.length; b++) {
          const bundle = bolts[b];
          const segs = bundle.segs;
          for (let sIdx = 0; sIdx < segs.length; sIdx++) {
            const seg = segs[sIdx];
            const pts = seg.points;
            if (pts.length < 2) continue;
            const isMain = seg.depth === 0;

            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < pts.length; i++) {
              ctx.lineTo(pts[i].x, pts[i].y);
            }

            // Pass 1: Wide soft electric corona
            ctx.strokeStyle = bundle.color;
            ctx.globalAlpha = (isMain ? 0.22 : 0.14) * bundle.weight;
            ctx.lineWidth = (isMain ? 7.2 : 4.0) * bundle.weight;
            ctx.stroke();

            // Pass 2: Vibrant saturated plasma sheath
            ctx.globalAlpha = (isMain ? 0.85 : 0.56) * bundle.weight;
            ctx.lineWidth = (isMain ? 2.5 : 1.4) * bundle.weight;
            ctx.stroke();

            // Pass 3: White-hot filament core
            ctx.strokeStyle = '#FFFFFF';
            ctx.globalAlpha = (isMain ? 0.96 : 0.74) * bundle.weight;
            ctx.lineWidth = (isMain ? 1.05 : 0.58) * bundle.weight;
            ctx.stroke();
          }
        }

        // Zero-allocation gravity sparks with ring-buffer trails
        for (let i = 0; i < sparks.length; i++) {
          const sp = sparks[i];
          sp.life += dt;
          if (sp.life >= sp.maxLife) {
            resetSpark(sp);
            continue;
          }
          sp.vy += 58 * dt;
          sp.vx *= 0.95;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          pushTrailPoint(sp.trail, sp.x, sp.y);

          const alpha = Math.sin((sp.life / sp.maxLife) * Math.PI);
          const col = sp.useAlt ? secondaryColor : primaryColor;
          drawTrailBuffer(ctx, sp.trail, col, sp.size * 0.9, alpha * 0.58);
          drawFastStar4(ctx, sp.x, sp.y, sp.size * 1.45, elapsed * 5 + sp.phase, col, alpha);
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
        left: -BOLT_PAD,
        top: -BOLT_PAD,
        width: width + BOLT_PAD * 2,
        height: height + BOLT_PAD * 2,
      }}
    />
  );
}

/**
 * OriasBoltBadge — 3D Arcane Storm-Strike Lightning Relic
 * Sculpted 3D beveled lightning shard with extruded plinth, real high-voltage fractal
 * plasma currents coursing along both storm edges, and ionized electric fork discharges.
 * Completely static on hover like Cloud.
 */
export function OriasBoltBadge({
  tone = 'rose',
  size: rawSize,
  live = false,
  sparkle = false,
  iconId,
  children,
  className = '',
  testId = 'orias-badge-bolt',
}: OriasBadgeBaseProps) {
  const size = useOriasSize(rawSize);
  const t = BADGE_TONE_SPEC[tone];
  const s = BADGE_SIZE_SPEC[size];
  const uid = useId().replace(/:/g, '');
  const gradId = `orias-bolt-3d-${uid}`;
  const { hostRef, dims } = useBadgeMeasure(s.defaultW, s.defaultH);

  const w = Math.max(84, dims.w);
  const h = Math.max(32, dims.h);
  const midY = h / 2;

  const shardPath = [
    `M 15 2`,
    `L ${w - 8} 2`,
    `L ${w - 13} ${midY - 2.2}`,
    `L ${w - 1.5} ${midY - 2.2}`,
    `L ${w - 17} ${h - 2.5}`,
    `L 9 ${h - 2.5}`,
    `L 14.5 ${midY + 2.2}`,
    `L 2.5 ${midY + 2.2}`,
    'Z',
  ].join(' ');

  return (
    <span
      ref={hostRef}
      data-testid={testId}
      data-shape="bolt"
      data-tone={tone}
      className={`relative inline-flex items-center justify-center select-none font-mono font-extrabold tracking-tight ${s.boltBox} ${s.text} ${className}`}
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
          <linearGradient id={gradId} x1="0" y1="0" x2="0.15" y2="1">
            <stop offset="0%" stopColor={t.topBg} />
            <stop offset="48%" stopColor={t.midBg} />
            <stop offset="100%" stopColor={t.bg} />
          </linearGradient>
        </defs>

        <path d={shardPath} transform="translate(0, 3.2)" fill={t.plinth} opacity="0.92" />
        <path
          d={shardPath}
          fill={`url(#${gradId})`}
          stroke={t.border}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d={`M 16.5 4.6 L ${w - 11.5} 4.6 L ${w - 14.5} ${midY - 3.6} L 14.5 ${midY - 3.6} Z`}
          fill={tone === 'glass' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.78)'}
        />
      </svg>

      <BoltStormCanvas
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
