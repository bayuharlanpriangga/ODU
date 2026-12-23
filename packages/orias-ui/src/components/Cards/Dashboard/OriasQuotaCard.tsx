import { useEffect, useId, useRef, type ReactNode } from 'react';
import {
  OriasBadge,
  type OriasBadgeShape,
} from '../../AvatarTag/Badge/OriasBadge';
import { OriasButton } from '../../Buttons/OriasButton';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import {
  resolveQuotaMetrics,
  type OriasQuotaStatus,
} from '../../../lib/utils/Cards/dashboard';
import {
  blitGlowOrb,
  getAmbientDpr,
  observeOriasCanvas,
} from '../../../lib/utils/canvasRuntime';
import { buildFractalLightningSegments } from '../../../lib/utils/Modals/interpretation';
import { ORIAS_DASHBOARD_SHELL } from './shared';

export interface OriasQuotaCardProps {
  /** Resource or goal name (e.g. `"Penyimpanan Awan"`, `"Kuota API"`) */
  title: string;
  /** Optional concise subtitle (e.g. `"Reset 1 Jan 2027"`) */
  subtitle?: string;
  /** Numeric amount currently used */
  used: number;
  /** Numeric maximum limit */
  limit: number;
  /** Formatted display for used amount (defaults to locale number) */
  usedLabel?: string;
  /** Formatted display for limit amount (defaults to locale number) */
  limitLabel?: string;
  /** Optional unit suffix (e.g. `"GB"`, `"req"`, `"kursi"`) */
  unit?: string;
  /** Percentage threshold for warning state (default `75`) */
  warningAt?: number;
  /** Percentage threshold for critical state (default `90`) */
  criticalAt?: number;
  /** Optional custom status text overrides */
  statusLabels?: Partial<Record<OriasQuotaStatus, string>>;
  /** Unified badge shape across all quota states (default `'shield'`) */
  badgeShape?: OriasBadgeShape;
  /** Optional OriasAnimatedIcon ID */
  iconId?: string;
  /** Optional helper footnote */
  helperText?: string;
  /** Optional primary CTA label (e.g. `"Tingkatkan Kuota"`) */
  actionLabel?: string;
  /** Callback when CTA button is clicked */
  onAction?: () => void;
  /** Optional custom footer slot overriding default action row */
  footer?: ReactNode;
  /** Show Orias starlight loading skeleton */
  loading?: boolean;
  className?: string;
  testId?: string;
}

const QUOTA_STATUS_STYLE: Record<
  OriasQuotaStatus,
  {
    tone: 'emerald' | 'citrine' | 'rose';
    defaultLabel: string;
    rim: string;
    plinthShadow: string;
    ringStart: string;
    ringEnd: string;
    cellFill: string;
    softWash: string;
    accentText: string;
    filigreeColor: string;
    iconVariant: 'duotone-ice' | 'citrine-accent' | 'duotone-purple';
  }
> = {
  safe: {
    tone: 'emerald',
    defaultLabel: 'Aman',
    rim: 'linear-gradient(140deg, rgba(16,185,129,0.52), rgba(73,166,242,0.5), rgba(255,212,38,0.42))',
    plinthShadow: '0 6px 0 rgba(16,185,129,0.16), 0 18px 36px -22px rgba(16,185,129,0.32)',
    ringStart: '#059669',
    ringEnd: '#49A6F2',
    cellFill: 'linear-gradient(180deg, #34D399 0%, #059669 100%)',
    softWash: 'linear-gradient(155deg, #F5FEF9 0%, #FFFFFF 58%, #F4FAFF 100%)',
    accentText: '#047857',
    filigreeColor: '#10B981',
    iconVariant: 'duotone-ice',
  },
  warning: {
    tone: 'citrine',
    defaultLabel: 'Waspada',
    rim: 'linear-gradient(140deg, rgba(245,158,11,0.62), rgba(255,212,38,0.72), rgba(82,39,204,0.32))',
    plinthShadow: '0 6px 0 rgba(245,158,11,0.2), 0 18px 36px -22px rgba(245,158,11,0.34)',
    ringStart: '#F59E0B',
    ringEnd: '#FFD426',
    cellFill: 'linear-gradient(180deg, #FFE266 0%, #F59E0B 100%)',
    softWash: 'linear-gradient(155deg, #FFFDF2 0%, #FFFFFF 58%, #FFF9E8 100%)',
    accentText: '#9A6B00',
    filigreeColor: '#E5A800',
    iconVariant: 'citrine-accent',
  },
  critical: {
    tone: 'rose',
    defaultLabel: 'Kritis',
    rim: 'linear-gradient(140deg, rgba(244,63,94,0.65), rgba(251,113,133,0.6), rgba(255,212,38,0.62))',
    plinthShadow: '0 6px 0 rgba(244,63,94,0.22), 0 20px 38px -20px rgba(244,63,94,0.38)',
    ringStart: '#E11D48',
    ringEnd: '#FF8A5B',
    cellFill: 'linear-gradient(180deg, #FB7185 0%, #E11D48 100%)',
    softWash: 'linear-gradient(155deg, #FFF5F7 0%, #FFFFFF 58%, #FFF8F0 100%)',
    accentText: '#BE123C',
    filigreeColor: '#F43F5E',
    iconVariant: 'duotone-purple',
  },
};

const CELL_COUNT = 10;

/**
 * Self-contained full-width Plasma Reactor & Magnetic Field canvas:
 * spans edge-to-edge with harmonic Orias Prism flux waves, sprite-blitted ions,
 * breathing magnetic containment loops, and multi-pass zero-shadowBlur fractal
 * lightning surges when critical.
 */
function QuotaReactorCanvas({ status }: { status: OriasQuotaStatus }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = Math.max(140, canvas.clientWidth || 300);
    let h = Math.max(110, canvas.clientHeight || 175);
    let dpr = getAmbientDpr(1.5);

    const resize = () => {
      w = Math.max(140, canvas.clientWidth || 300);
      h = Math.max(110, canvas.clientHeight || 175);
      dpr = getAmbientDpr(1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }

    const baseColor = '#7C5AF0';
    const secColor = '#49A6F2';
    const speedMult =
      status === 'critical' ? 2.25 : status === 'warning' ? 1.45 : 0.9;

    const coreIons = Array.from({ length: 14 }, (_, i) => ({
      angle: (i / 14) * Math.PI * 2,
      radius: 24 + (i % 4) * 16 + Math.random() * 10,
      speed: 0.72 + Math.random() * 0.95,
      size: 1.4 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const fieldCharges = Array.from({ length: 14 }, (_, i) => ({
      x: (i + 0.5) / 14,
      y: 0.12 + Math.random() * 0.72,
      vx: (0.04 + Math.random() * 0.05) * (i % 2 === 0 ? 1 : -1),
      phase: Math.random() * Math.PI * 2,
      size: 1.3 + Math.random() * 1.4,
      useSec: i % 2 === 0,
    }));

    let boltSeed = Math.random() * 500;
    let lastBolt = 0;
    let bolts: ReturnType<typeof buildFractalLightningSegments>[] = [];

    const stopLoop = observeOriasCanvas(
      canvas,
      ({ now, dt, elapsed: t }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Layer A: Full-width harmonic magnetic flux ribbons
        ctx.lineWidth = 1.3;
        ctx.globalAlpha = 0.16;
        for (let line = 0; line < 2; line++) {
          ctx.beginPath();
          const amp = status === 'critical' ? 11 : 7;
          for (let x = 0; x <= w; x += 10) {
            const k = x / w;
            const y =
              h * (0.28 + line * 0.24) +
              Math.sin(k * 7.5 - t * (1.8 * speedMult) + line * 2) * amp +
              Math.cos(k * 13 + t * 1.4) * 3;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = line === 0 ? baseColor : secColor;
          ctx.stroke();
        }

        // Layer B: Breathing magnetic containment rings
        const cx = w * 0.78;
        const cy = h * 0.34;
        ctx.lineWidth = 1.2;
        for (let r = 0; r < 3; r++) {
          const rad = 26 + r * 22 + Math.sin(t * 2.1 + r * 1.3) * 3.5;
          ctx.strokeStyle = r === 1 ? secColor : baseColor;
          ctx.globalAlpha = 0.2 - r * 0.035;
          ctx.beginPath();
          for (let a = 0; a <= Math.PI * 2 + 0.18; a += 0.22) {
            const wobble =
              Math.sin(a * 4 + t * 2.3 * speedMult + r) *
              (status === 'critical' ? 4.2 : 2.1);
            const px = cx + Math.cos(a) * (rad + wobble);
            const py = cy + Math.sin(a) * (rad + wobble) * 0.8;
            if (a === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }

        // Orbiting reactor core ions (sprite-blitted, zero shadowBlur)
        for (let i = 0; i < coreIons.length; i++) {
          const ion = coreIons[i];
          ion.angle += ion.speed * speedMult * dt;
          const r = ion.radius + Math.sin(t * 2.8 + ion.phase) * 4.5;
          const px = cx + Math.cos(ion.angle) * r;
          const py = cy + Math.sin(ion.angle) * r * 0.72;
          blitGlowOrb(ctx, px, py, ion.size, ion.phase > 3 ? secColor : baseColor, 0.65, false);
        }

        // Layer C: Balanced full-width drifting charged ions
        for (let i = 0; i < fieldCharges.length; i++) {
          const fc = fieldCharges[i];
          fc.x = (fc.x + fc.vx * speedMult * dt + 1) % 1;
          const fx = fc.x * w;
          const fy = fc.y * h + Math.sin(t * 2 + fc.phase) * 6;
          const alpha = 0.25 + 0.35 * Math.sin(fc.x * Math.PI);
          blitGlowOrb(ctx, fx, fy, fc.size, fc.useSec ? secColor : baseColor, alpha, false);
        }

        // Layer D: Multi-pass zero-shadowBlur fractal lightning when critical
        if (status === 'critical') {
          if (now - lastBolt > 88) {
            lastBolt = now;
            boltSeed += 2.37;
            bolts = [
              buildFractalLightningSegments(
                { x: w * 0.12, y: 14 },
                { x: cx + 16, y: cy + 6 },
                boltSeed,
                { generations: 3, displaceRatio: 0.18, branchChance: 0.54 },
              ),
              buildFractalLightningSegments(
                { x: w * 0.52, y: 8 },
                { x: w * 0.92, y: h * 0.42 },
                boltSeed + 51.4,
                { generations: 3, displaceRatio: 0.2, branchChance: 0.48 },
              ),
            ];
          }
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          for (let b = 0; b < bolts.length; b++) {
            const segList = bolts[b];
            for (let sIdx = 0; sIdx < segList.length; sIdx++) {
              const seg = segList[sIdx];
              const pts = seg.points;
              if (pts.length < 2) continue;
              const isMain = seg.depth === 0;
              ctx.beginPath();
              ctx.moveTo(pts[0].x, pts[0].y);
              for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);

              ctx.strokeStyle = isMain ? '#7C5AF0' : '#49A6F2';
              ctx.globalAlpha = isMain ? 0.2 : 0.14;
              ctx.lineWidth = isMain ? 6.2 : 3.4;
              ctx.stroke();

              ctx.globalAlpha = isMain ? 0.8 : 0.54;
              ctx.lineWidth = isMain ? 2.2 : 1.15;
              ctx.stroke();

              ctx.strokeStyle = '#FFFFFF';
              ctx.globalAlpha = 0.88;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      },
      { targetFps: 45, rootMargin: '60px', initialElapsed: Math.random() * 18 },
    );

    return () => {
      stopLoop();
      ro?.disconnect();
    };
  }, [status]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 w-full h-[175px] select-none"
    />
  );
}

/**
 * OriasQuotaCard — Arcane Energy Capacitor & Orbital Crystal Dial
 * Features a full-width plasma reactor canvas, orbiting energy bead synced to the
 * exact arc angle, rotating celestial rune tick ring, unified status badge style,
 * and 10 faceted diamond crystal energy cells.
 */
export function OriasQuotaCard({
  title,
  subtitle,
  used,
  limit,
  usedLabel,
  limitLabel,
  unit,
  warningAt = 75,
  criticalAt = 90,
  statusLabels,
  badgeShape = 'shield',
  iconId = 'database',
  helperText,
  actionLabel,
  onAction,
  footer,
  loading = false,
  className = '',
  testId = 'orias-quota-card',
}: OriasQuotaCardProps) {
  const uid = useId().replace(/:/g, '');
  const { percent, remaining, status } = resolveQuotaMetrics(used, limit, {
    warningAt,
    criticalAt,
  });

  const styleSpec = QUOTA_STATUS_STYLE[status];
  const statusText = statusLabels?.[status] ?? styleSpec.defaultLabel;

  const formattedUsed = usedLabel ?? used.toLocaleString('id-ID');
  const formattedLimit = limitLabel ?? limit.toLocaleString('id-ID');
  const unitSuffix = unit ? ` ${unit}` : '';

  const cx = 48;
  const cy = 48;
  const radius = 33;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  const angleRad = ((percent / 100) * 360 - 90) * (Math.PI / 180);
  const orbX = cx + radius * Math.cos(angleRad);
  const orbY = cy + radius * Math.sin(angleRad);

  const filledCells = Math.round((percent / 100) * CELL_COUNT);

  return (
    <article
      data-testid={testId}
      data-status={status}
      className={`group relative rounded-[24px] p-[1.5px] transition-transform duration-200 hover:-translate-y-1 ${className}`}
      style={{
        background: ORIAS_DASHBOARD_SHELL.rim,
        boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[22.5px] overflow-hidden h-full flex flex-col justify-between"
        style={{ background: ORIAS_DASHBOARD_SHELL.surfaceMelt }}
      >
        <QuotaReactorCanvas status={status} />

        {loading ? (
          <div className="p-5 space-y-4" role="status" aria-label={`Memuat ${title}`}>
            <div className="flex items-center gap-4">
              <OriasSkeleton variant="circle" width={88} height={88} />
              <div className="flex-1 space-y-2">
                <OriasSkeleton variant="pill" width={78} height={20} />
                <OriasSkeleton variant="rect" width="75%" height={18} />
                <OriasSkeleton variant="pill" width="55%" height={12} />
              </div>
            </div>
            <OriasSkeleton variant="pill" width="100%" height={16} />
          </div>
        ) : (
          <>
            <div className="relative z-10 p-5 space-y-4 flex-1">
              {/* Full-Width Top Header: Never Crushes Title or Clips Badge */}
              <div className="flex flex-wrap items-start justify-between gap-2 pr-2">
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-extrabold text-[#1A1429] leading-snug break-words">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="mt-0.5 text-xs text-[#6F7894] leading-snug">
                      {subtitle}
                    </p>
                  )}
                </div>
                <div className="shrink-0">
                  <OriasBadge
                    shape={badgeShape}
                    tone={styleSpec.tone}
                    size="sm"
                    live={status === 'critical'}
                  >
                    {statusText}
                  </OriasBadge>
                </div>
              </div>

              {/* Center Stage: Orbital Capacitor Dial + Big Numeric Readout */}
              <div className="flex items-center gap-4">
                <div
                  role="progressbar"
                  aria-label={`${title}: ${percent}% terpakai`}
                  aria-valuenow={percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="relative shrink-0 w-[90px] h-[90px] flex items-center justify-center"
                >
                  <svg
                    width="90"
                    height="90"
                    viewBox="0 0 96 96"
                    aria-hidden="true"
                    className="overflow-visible"
                  >
                    <defs>
                      <linearGradient id={`quota-ring-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={styleSpec.ringStart} />
                        <stop offset="100%" stopColor={styleSpec.ringEnd} />
                      </linearGradient>
                    </defs>

                    <circle
                      cx={cx}
                      cy={cy}
                      r="43"
                      fill="none"
                      stroke={styleSpec.filigreeColor}
                      strokeOpacity="0.32"
                      strokeWidth="1"
                      strokeDasharray="2 5"
                      className="orias-dash-orbit"
                    />

                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="#FFFFFF"
                      stroke="#E6ECF6"
                      strokeWidth="7"
                    />

                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="none"
                      stroke={`url(#quota-ring-${uid})`}
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      transform={`rotate(-90 ${cx} ${cy})`}
                      className="transition-all duration-500 ease-out"
                    />

                    {percent > 0 && (
                      <g className="transition-all duration-500 ease-out">
                        <circle
                          cx={orbX}
                          cy={orbY}
                          r="6.5"
                          fill={styleSpec.ringEnd}
                          opacity="0.34"
                        />
                        <circle
                          cx={orbX}
                          cy={orbY}
                          r="4"
                          fill="#FFFFFF"
                          stroke={styleSpec.ringStart}
                          strokeWidth="2"
                        />
                      </g>
                    )}

                    {status === 'critical' && (
                      <g className="orias-dash-crackle">
                        <path
                          d={`M ${orbX - 10} ${orbY - 8} L ${orbX - 4} ${orbY - 12} L ${orbX - 6} ${orbY - 5}`}
                          stroke="#FB7185"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                        <path
                          d={`M ${orbX + 7} ${orbY - 6} L ${orbX + 13} ${orbY - 2} L ${orbX + 8} ${orbY + 3}`}
                          stroke="#F43F5E"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </g>
                    )}
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
                    <span
                      className="font-display text-sm font-extrabold tabular-nums leading-none"
                      style={{ color: styleSpec.accentText }}
                    >
                      {Math.round(percent)}%
                    </span>
                    <OriasAnimatedIcon
                      iconId={iconId}
                      size={13}
                      variant={styleSpec.iconVariant}
                      compact
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <p className="font-display text-2xl font-extrabold tabular-nums text-[#1A1429] leading-none break-words">
                    {formattedUsed}
                  </p>
                  <p className="font-mono text-xs font-semibold text-[#6F7894] tabular-nums break-words">
                    dari {formattedLimit}
                    {unitSuffix}
                  </p>
                </div>
              </div>

              {/* Faceted Crystal Energy Capacitor Cells */}
              <div className="rounded-[14px] bg-white/90 border border-[#E6EDF8] p-3">
                <div className="grid grid-cols-10 gap-1" aria-hidden="true">
                  {Array.from({ length: CELL_COUNT }).map((_, idx) => {
                    const active = idx < filledCells;
                    return (
                      <span
                        key={idx}
                        className="h-3.5 rounded-[5px] transition-all duration-300"
                        style={{
                          background: active ? styleSpec.cellFill : '#EDF2FA',
                          clipPath:
                            'polygon(15% 0%, 85% 0%, 100% 20%, 100% 80%, 85% 100%, 15% 100%, 0% 80%, 0% 20%)',
                          boxShadow: active
                            ? 'inset 0 1px 0 rgba(255,255,255,0.55)'
                            : 'none',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {(footer || actionLabel || helperText) && (
              <div
                className="relative z-10 px-5 py-3 border-t flex items-center justify-between gap-3"
                style={{
                  background: ORIAS_DASHBOARD_SHELL.footerBg,
                  borderColor: ORIAS_DASHBOARD_SHELL.footerBorder,
                }}
              >
                {footer ?? (
                  <>
                    <span className="text-xs font-medium text-[#646E8A] truncate">
                      {helperText ??
                        `Sisa ${remaining.toLocaleString('id-ID')}${unitSuffix}`}
                    </span>
                    {actionLabel && (
                      <OriasButton
                        variant={status === 'critical' ? 'primary' : 'ice'}
                        size="sm"
                        iconId="arrow-chamfer"
                        onClick={onAction}
                      >
                        {actionLabel}
                      </OriasButton>
                    )}
                  </>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
