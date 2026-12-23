import { useEffect, useId, useRef } from 'react';
import { useOriasSize } from '../../../lib/context/OriasProvider';
import {
  blitGlowOrb,
  createTrailBuffer,
  drawTrailBuffer,
  getAmbientDpr,
  observeOriasCanvas,
  pushTrailPoint,
  resetTrailBuffer,
  type OriasTrailBuffer,
} from '../../../lib/utils/canvasRuntime';
import {
  BADGE_SIZE_SPEC,
  BADGE_TONE_SPEC,
  BadgeInnerContent,
  useBadgeMeasure,
  type OriasBadgeBaseProps,
} from './shared';

const SPROUT_PAD = 18;

interface ManaSpore {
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
 * Self-contained curl-wind bioluminescent mana spore & vein pulse canvas engine
 * tailored to OriasSproutBadge — zero shadowBlur, sprite-blitted spores, zero GC.
 */
function SproutManaCanvas({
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

    const cw = Math.max(40, width) + SPROUT_PAD * 2;
    const ch = Math.max(24, height) + SPROUT_PAD * 2;
    const dpr = getAmbientDpr(1.5);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);

    const resetSpore = (sp: ManaSpore, randomLife = false) => {
      sp.x = SPROUT_PAD + 10 + Math.random() * Math.max(16, width - 16);
      sp.y = SPROUT_PAD + height * (0.28 + Math.random() * 0.44);
      sp.vx = (Math.random() - 0.35) * 10;
      sp.vy = -(9 + Math.random() * 14);
      sp.size = 1.2 + Math.random() * 1.65;
      sp.maxLife = 1.15 + Math.random() * 1.15;
      sp.life = randomLife ? Math.random() * sp.maxLife : 0;
      sp.phase = Math.random() * Math.PI * 2;
      sp.useAlt = Math.random() > 0.48;
      resetTrailBuffer(sp.trail);
    };

    const spores: ManaSpore[] = Array.from({ length: 10 }, () => {
      const sp: ManaSpore = {
        x: 0,
        y: 0,
        vx: 0,
        vy: -12,
        size: 1.5,
        life: 0,
        maxLife: 1.5,
        phase: 0,
        useAlt: false,
        trail: createTrailBuffer(7),
      };
      resetSpore(sp, true);
      return sp;
    });

    let dewPhase = Math.random();

    return observeOriasCanvas(
      canvas,
      ({ dt, elapsed }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        // Luminous dewdrop pulse gliding from stem bud along upper leaf curve
        dewPhase = (dewPhase + dt * 0.42) % 1;
        const dx = SPROUT_PAD + 12 + dewPhase * (width - 16);
        const dy =
          SPROUT_PAD +
          4.5 +
          Math.pow(dewPhase - 0.45, 2) * (height * 0.28) +
          Math.sin(dewPhase * Math.PI) * -1.8;
        blitGlowOrb(ctx, dx, dy, 2.0, primaryColor, Math.sin(dewPhase * Math.PI) * 0.92, true);

        // Organic curl-wind mana spores with ring-buffer wakes & sprite-blitted cores
        for (let i = 0; i < spores.length; i++) {
          const sp = spores[i];
          sp.life += dt;
          if (sp.life >= sp.maxLife) {
            resetSpore(sp);
            continue;
          }

          const curlX =
            Math.sin(elapsed * 2.4 + sp.y * 0.14 + sp.phase) * 14 +
            Math.cos(elapsed * 1.5 + sp.x * 0.08) * 5;
          sp.x += (sp.vx + curlX) * dt;
          sp.y += sp.vy * dt;
          pushTrailPoint(sp.trail, sp.x, sp.y);

          const alpha = Math.sin((sp.life / sp.maxLife) * Math.PI) * 0.88;
          const col = sp.useAlt ? secondaryColor : primaryColor;
          drawTrailBuffer(ctx, sp.trail, col, sp.size * 0.9, alpha * 0.44);
          blitGlowOrb(ctx, sp.x, sp.y, sp.size, col, alpha, true);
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
        left: -SPROUT_PAD,
        top: -SPROUT_PAD,
        width: width + SPROUT_PAD * 2,
        height: height + SPROUT_PAD * 2,
      }}
    />
  );
}

/**
 * OriasSproutBadge — 3D World-Tree Arcane Mana Leaf Badge
 * Extruded 3D sculpted mystical crystal leaf with a curling rune-vine stem,
 * continuous bioluminescent mana energy flowing through its carved leaf veins,
 * and organic curl-wind mana spores. Static on hover.
 */
export function OriasSproutBadge({
  tone = 'emerald',
  size: rawSize,
  live = false,
  sparkle = false,
  iconId,
  children,
  className = '',
  testId = 'orias-badge-sprout',
}: OriasBadgeBaseProps) {
  const size = useOriasSize(rawSize);
  const t = BADGE_TONE_SPEC[tone];
  const s = BADGE_SIZE_SPEC[size];
  const uid = useId().replace(/:/g, '');
  const gradId = `orias-leaf-3d-${uid}`;
  const glowId = `orias-leaf-glow-${uid}`;
  const { hostRef, dims } = useBadgeMeasure(s.defaultW, s.defaultH);

  const w = Math.max(82, dims.w);
  const h = Math.max(34, dims.h);
  const midY = h * 0.52;
  const stemBaseX = 11.5;
  const tipX = w - 2.2;
  const topY = 2.4;
  const botY = h - 2.8;

  const leafPath = [
    `M ${stemBaseX} ${midY}`,
    `C ${stemBaseX + 2} ${topY - 0.5}, ${w * 0.34} ${topY}, ${w * 0.62} ${topY + 1.2}`,
    `C ${w * 0.82} ${topY + 2}, ${tipX - 6} ${midY - 7}, ${tipX} ${midY - 1.5}`,
    `C ${tipX - 6} ${midY + 8}, ${w * 0.82} ${botY - 1.2}, ${w * 0.6} ${botY}`,
    `C ${w * 0.32} ${botY + 0.8}, ${stemBaseX + 2} ${botY + 0.5}, ${stemBaseX} ${midY}`,
    'Z',
  ].join(' ');

  const manaVeinPath = `M 2 ${midY + 6.5} C 4.5 ${midY + 1}, 8 ${midY}, ${stemBaseX + 2} ${midY} Q ${w * 0.52} ${midY - 1.8}, ${tipX - 4} ${midY - 1.2}`;

  return (
    <span
      ref={hostRef}
      data-testid={testId}
      data-shape="sprout"
      data-tone={tone}
      className={`relative inline-flex items-center justify-center select-none font-mono font-extrabold tracking-tight ${s.sproutBox} ${s.text} ${className}`}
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
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path d={leafPath} transform="translate(0, 3)" fill={t.plinth} opacity="0.9" />
        <path
          d={`M ${stemBaseX + 1} ${midY} C 5.5 ${midY + 0.5}, 2.5 ${midY + 4.5}, 1.8 ${midY + 8.5}`}
          stroke={t.plinth}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d={`M 6.8 ${midY} C 2.2 ${midY - 7}, 4.5 ${midY - 13}, 10 ${midY - 9.5} C 11.4 ${midY - 6.5}, 9.8 ${midY - 2}, 6.8 ${midY} Z`}
          fill={t.energy}
          stroke={t.plinth}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d={leafPath}
          fill={`url(#${gradId})`}
          stroke={t.border}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d={`M ${stemBaseX + 9} ${topY + 3.8} Q ${w * 0.46} ${topY + 1.6}, ${w * 0.75} ${topY + 5.2}`}
          stroke={tone === 'glass' ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.92)'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d={manaVeinPath}
          stroke={t.border}
          strokeOpacity="0.22"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d={manaVeinPath}
          stroke={t.energy}
          strokeWidth="1.65"
          strokeLinecap="round"
          filter={`url(#${glowId})`}
          className="orias-badge-mana-flow"
        />
      </svg>

      <SproutManaCanvas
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
