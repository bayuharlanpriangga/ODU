import { useEffect, useId, useMemo, useRef } from 'react';
import { useOriasSize } from '../../../lib/context/OriasProvider';
import {
  blitGlowOrb,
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

const CROWN_PAD = 22;

interface RoyalStarMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  phase: number;
  useAlt: boolean;
}

interface ArchmageTiaraGeom {
  outline: string;
  energyContour: string;
  bandCurve: string;
  filigreeArches: readonly string[];
  gemSockets: readonly { x: number; y: number; r: number }[];
  cx: number;
}

/**
 * Self-contained 3D orbital diadem halo & rising spire stardust canvas engine
 * tailored to OriasCrownBadge — zero shadowBlur, sprite-blitted pearls, zero GC.
 */
function CrownCelestialCanvas({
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

    const cw = Math.max(40, width) + CROWN_PAD * 2;
    const ch = Math.max(24, height) + CROWN_PAD * 2;
    const dpr = getAmbientDpr(1.5);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);

    const spireAnchors = [
      { x: CROWN_PAD + width * 0.27, y: CROWN_PAD + 6 },
      { x: CROWN_PAD + width * 0.5, y: CROWN_PAD + 2 },
      { x: CROWN_PAD + width * 0.73, y: CROWN_PAD + 6 },
    ];

    const resetMote = (m: RoyalStarMote, randomLife = false) => {
      const anchor = spireAnchors[Math.floor(Math.random() * spireAnchors.length)];
      m.x = anchor.x + (Math.random() - 0.5) * 14;
      m.y = anchor.y + Math.random() * 5;
      m.vx = (Math.random() - 0.5) * 10;
      m.vy = -(7 + Math.random() * 12);
      m.size = 1.6 + Math.random() * 2.2;
      m.maxLife = 1.0 + Math.random() * 1.1;
      m.life = randomLife ? Math.random() * m.maxLife : 0;
      m.phase = Math.random() * Math.PI * 2;
      m.useAlt = Math.random() > 0.4;
    };

    const motes: RoyalStarMote[] = Array.from({ length: 10 }, () => {
      const m: RoyalStarMote = {
        x: 0,
        y: 0,
        vx: 0,
        vy: -10,
        size: 2,
        life: 0,
        maxLife: 1.5,
        phase: 0,
        useAlt: false,
      };
      resetMote(m, true);
      return m;
    });

    const orbTrails = [
      createTrailBuffer(10),
      createTrailBuffer(10),
      createTrailBuffer(10),
    ];

    const tilts = [-0.22, 0.26, 0.04];
    const cosTilts = tilts.map((a) => Math.cos(a));
    const sinTilts = tilts.map((a) => Math.sin(a));

    return observeOriasCanvas(
      canvas,
      ({ dt, elapsed }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);

        const haloX = CROWN_PAD + width / 2;
        const haloY = CROWN_PAD - 3.5 + Math.sin(elapsed * 2.4) * 1.6;

        // Soft pulsing celestial aura blit behind levitating crystal (zero gradient alloc)
        blitGlowOrb(
          ctx,
          haloX,
          haloY,
          4.2 + Math.sin(elapsed * 3.1) * 0.8,
          secondaryColor,
          0.32,
          false,
        );

        // 3 depth-modulated celestial pearls orbiting on tilted 3D elliptical tracks
        for (let k = 0; k < 3; k++) {
          const speed = (k % 2 === 0 ? 1 : -1) * (1.9 + k * 0.55);
          const angle = elapsed * speed + (k * Math.PI * 2) / 3;
          const rx = 11 + k * 4.2;
          const ry = 3.2 + k * 1.1;
          const lx = Math.cos(angle) * rx;
          const ly = Math.sin(angle) * ry;
          const ox = haloX + lx * cosTilts[k] - ly * sinTilts[k];
          const oy = haloY + lx * sinTilts[k] + ly * cosTilts[k];
          const depth = (Math.sin(angle) + 1) * 0.5;

          const trail = orbTrails[k];
          pushTrailPoint(trail, ox, oy);
          const col = k === 1 ? secondaryColor : primaryColor;

          drawTrailBuffer(ctx, trail, col, 1.8, 0.28 + depth * 0.42);
          blitGlowOrb(ctx, ox, oy, 1.3 + depth * 1.0, col, 0.5 + depth * 0.48, depth > 0.72);
        }

        // Rising stardust & twinkling royal sparks drifting from all three tiara spires
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          m.life += dt;
          if (m.life >= m.maxLife) {
            resetMote(m);
            continue;
          }
          m.x += (m.vx + Math.sin(elapsed * 2.8 + m.phase) * 8) * dt;
          m.y += m.vy * dt;
          const alpha = Math.sin((m.life / m.maxLife) * Math.PI) * 0.92;
          const twinkle = 0.75 + 0.35 * Math.sin(elapsed * 7 + m.phase);
          drawFastStar4(
            ctx,
            m.x,
            m.y,
            m.size * 1.4 * twinkle,
            elapsed * 2.1 + m.phase,
            m.useAlt ? secondaryColor : primaryColor,
            alpha,
          );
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
        left: -CROWN_PAD,
        top: -CROWN_PAD,
        width: width + CROWN_PAD * 2,
        height: height + CROWN_PAD * 2,
      }}
    />
  );
}

function buildArchmageTiaraGeometry(rawW: number, rawH: number): ArchmageTiaraGeom {
  const w = Math.max(84, rawW);
  const h = Math.max(38, rawH);
  const cx = w / 2;

  const botY = h - 3.5;
  const bandY = h - 8.2;
  const leftBaseX = 9;
  const rightBaseX = w - 9;

  const outline = [
    `M ${leftBaseX} ${botY}`,
    `C 3.2 ${h * 0.72}, 0.8 ${h * 0.36}, 4.5 9.5`,
    `Q 9.5 14.5, ${w * 0.2} 10.8`,
    `Q ${w * 0.27} 4.5, ${w * 0.33} 11.2`,
    `Q ${w * 0.42} 14.2, ${cx} 3.2`,
    `Q ${w * 0.58} 14.2, ${w * 0.67} 11.2`,
    `Q ${w * 0.73} 4.5, ${w * 0.8} 10.8`,
    `Q ${w - 9.5} 14.5, ${w - 4.5} 9.5`,
    `C ${w - 0.8} ${h * 0.36}, ${w - 3.2} ${h * 0.72}, ${rightBaseX} ${botY}`,
    `Q ${w * 0.68} ${botY + 2.4}, ${cx} ${botY + 3.2}`,
    `Q ${w * 0.32} ${botY + 2.4}, ${leftBaseX} ${botY} Z`,
  ].join(' ');

  const energyContour = [
    `M 5.5 10.5`,
    `Q 10 15.2, ${w * 0.2} 11.5`,
    `Q ${w * 0.27} 5.8, ${w * 0.33} 12`,
    `Q ${w * 0.42} 14.8, ${cx} 4.5`,
    `Q ${w * 0.58} 14.8, ${w * 0.67} 12`,
    `Q ${w * 0.73} 5.8, ${w * 0.8} 11.5`,
    `Q ${w - 10} 15.2, ${w - 5.5} 10.5`,
  ].join(' ');

  const bandCurve = `M ${leftBaseX + 1.5} ${bandY} Q ${cx} ${bandY + 2.8}, ${rightBaseX - 1.5} ${bandY}`;

  const filigreeArches = [
    `M ${w * 0.16} ${bandY} Q ${w * 0.22} ${bandY - 6}, ${w * 0.28} ${bandY}`,
    `M ${w * 0.72} ${bandY} Q ${w * 0.78} ${bandY - 6}, ${w * 0.84} ${bandY}`,
  ];

  const gemSockets = [
    { x: w * 0.22, y: bandY + 1.2, r: 1.8 },
    { x: cx, y: bandY + 1.8, r: 2.3 },
    { x: w * 0.78, y: bandY + 1.2, r: 1.8 },
  ];

  return { outline, energyContour, bandCurve, filigreeArches, gemSockets, cx };
}

/**
 * OriasCrownBadge — 3D Archmage Sovereign Diadem Badge
 * Extruded 3D mystical tiara with flared crescent horn wings, gothic cathedral spires,
 * recessed bezel gemstones, flowing tone-matched mana stream, and a levitating crystal
 * diamond halo floating above the central spire. Static on hover.
 */
export function OriasCrownBadge({
  tone = 'citrine',
  size: rawSize,
  live = false,
  sparkle = false,
  iconId,
  children,
  className = '',
  testId = 'orias-badge-crown',
}: OriasBadgeBaseProps) {
  const size = useOriasSize(rawSize);
  const t = BADGE_TONE_SPEC[tone];
  const s = BADGE_SIZE_SPEC[size];
  const uid = useId().replace(/:/g, '');
  const gradId = `orias-crown-3d-${uid}`;
  const glowId = `orias-crown-glow-${uid}`;
  const { hostRef, dims } = useBadgeMeasure(s.defaultW, s.defaultH);

  const w = Math.max(84, dims.w);
  const h = Math.max(38, dims.h);
  const geom = useMemo(() => buildArchmageTiaraGeometry(w, h), [w, h]);

  return (
    <span
      ref={hostRef}
      data-testid={testId}
      data-shape="crown"
      data-tone={tone}
      className={`relative inline-flex items-center justify-center select-none font-mono font-extrabold tracking-tight ${s.crownBox} ${s.text} ${className}`}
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
            <stop offset="46%" stopColor={t.midBg} />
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

        <path d={geom.outline} transform="translate(0, 3.2)" fill={t.plinth} opacity="0.92" />
        <path
          d={geom.outline}
          fill={`url(#${gradId})`}
          stroke={t.border}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />

        {geom.filigreeArches.map((d, idx) => (
          <path
            key={idx}
            d={d}
            stroke={t.border}
            strokeOpacity="0.28"
            strokeWidth="1.1"
            fill="none"
          />
        ))}
        <path
          d={geom.bandCurve}
          stroke={t.border}
          strokeOpacity="0.48"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d={geom.energyContour}
          stroke={t.energy}
          strokeWidth="1.8"
          strokeLinecap="round"
          filter={`url(#${glowId})`}
          className="orias-badge-mana-flow"
        />

        {geom.gemSockets.map((g, idx) => (
          <g key={idx}>
            <circle cx={g.x} cy={g.y} r={g.r + 0.8} fill={t.plinth} opacity="0.35" />
            <circle
              cx={g.x}
              cy={g.y}
              r={g.r}
              fill={idx === 1 ? t.energy : t.energyAlt}
              stroke="#FFFFFF"
              strokeWidth="0.85"
            />
          </g>
        ))}

        <g className="orias-badge-levitate" filter={`url(#${glowId})`}>
          <ellipse
            cx={geom.cx}
            cy="-3.2"
            rx="7.5"
            ry="2.2"
            stroke={t.energy}
            strokeWidth="0.95"
            strokeDasharray="3 2.5"
            opacity="0.85"
          />
          <path
            d={`M ${geom.cx} -8.2 L ${geom.cx + 3.6} -3.2 L ${geom.cx} 1.4 L ${geom.cx - 3.6} -3.2 Z`}
            fill={t.energyAlt}
            stroke={t.border}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d={`M ${geom.cx} -6.8 L ${geom.cx + 1.8} -3.2 L ${geom.cx} -3.2 Z`}
            fill="#FFFFFF"
            opacity="0.88"
          />
        </g>
      </svg>

      <CrownCelestialCanvas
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
