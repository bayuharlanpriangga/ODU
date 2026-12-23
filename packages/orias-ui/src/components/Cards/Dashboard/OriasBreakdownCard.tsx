import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import {
  computeBreakdownSegments,
  type OriasBreakdownSegmentInput,
  type OriasDashboardTone,
} from '../../../lib/utils/Cards/dashboard';
import {
  blitGlowOrb,
  drawFastStar4,
  getAmbientDpr,
  observeOriasCanvas,
} from '../../../lib/utils/canvasRuntime';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import { ORIAS_DASHBOARD_SHELL, StarFourIcon } from './shared';

export type OriasBreakdownSegment = OriasBreakdownSegmentInput;

export interface OriasBreakdownCardProps {
  /** Card title (e.g. `"Sumber Lalu Lintas"`, `"Alokasi Anggaran"`) */
  title: string;
  /** Optional eyebrow (omitted by default for clean typography) */
  eyebrow?: string;
  /** Prominent formatted total value (e.g. `"48.920 sesi"`, `"Rp 132 jt"`) */
  totalLabel?: ReactNode;
  /** Optional short caption */
  caption?: string;
  /** Optional OriasAnimatedIcon ID */
  iconId?: string;
  /** Breakdown segments (auto-normalized to 100%) */
  segments: readonly OriasBreakdownSegment[];
  /** Optional right-side header slot */
  headerAction?: ReactNode;
  /** Optional footer slot */
  footer?: ReactNode;
  /** Callback when a segment is clicked */
  onSegmentClick?: (segment: OriasBreakdownSegment) => void;
  /** Show Orias starlight loading skeleton */
  loading?: boolean;
  /** Text displayed when segments array is empty or sum is 0 */
  emptyText?: string;
  className?: string;
  testId?: string;
}

const RAY_COLORS: Record<OriasDashboardTone, { start: string; end: string }> = {
  prism: { start: 'rgba(82,39,204,0.38)', end: 'rgba(139,92,246,0.06)' },
  ice: { start: 'rgba(73,166,242,0.42)', end: 'rgba(147,210,255,0.06)' },
  citrine: { start: 'rgba(255,212,38,0.52)', end: 'rgba(255,235,140,0.08)' },
  emerald: { start: 'rgba(16,185,129,0.4)', end: 'rgba(110,231,183,0.06)' },
  rose: { start: 'rgba(244,63,94,0.38)', end: 'rgba(253,164,175,0.06)' },
};

/**
 * Self-contained full-width optical prism dispersion chamber canvas:
 * dual converging starlight streams sweeping evenly across the entire upper sky
 * into the centered prism apex, refracting balanced multi-spectral photon fans,
 * harmonic diffraction waves, and floating iridescent prism dust left-to-right.
 * Zero shadowBlur, cached resize gradients, sprite-blitted photons.
 */
function BreakdownPrismCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = Math.max(160, canvas.clientWidth || 360);
    let h = Math.max(120, canvas.clientHeight || 205);
    let dpr = getAmbientDpr(1.5);
    let leftBeamGrad: CanvasGradient | null = null;
    let rightBeamGrad: CanvasGradient | null = null;
    let prismHaloGrad: CanvasGradient | null = null;

    const rebuildCaches = () => {
      const prismX = w * 0.5;
      const prismY = h * 0.72;
      leftBeamGrad = ctx.createLinearGradient(w * 0.04, h * 0.14, prismX, prismY);
      leftBeamGrad.addColorStop(0, 'rgba(124,90,240,0.03)');
      leftBeamGrad.addColorStop(1, 'rgba(73,166,242,0.24)');

      rightBeamGrad = ctx.createLinearGradient(w * 0.96, h * 0.14, prismX, prismY);
      rightBeamGrad.addColorStop(0, 'rgba(245,158,11,0.03)');
      rightBeamGrad.addColorStop(1, 'rgba(124,90,240,0.24)');

      prismHaloGrad = ctx.createRadialGradient(prismX, prismY, 1, prismX, prismY, 26);
      prismHaloGrad.addColorStop(0, 'rgba(255, 212, 38, 0.34)');
      prismHaloGrad.addColorStop(0.5, 'rgba(73, 166, 242, 0.16)');
      prismHaloGrad.addColorStop(1, 'rgba(124, 90, 240, 0)');
    };

    const resize = () => {
      w = Math.max(160, canvas.clientWidth || 360);
      h = Math.max(120, canvas.clientHeight || 205);
      dpr = getAmbientDpr(1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      rebuildCaches();
    };
    resize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }

    const spectralPalette = ['#7C5AF0', '#38BDF8', '#F59E0B', '#10B981'] as const;
    const waveColors = [
      'rgba(124, 90, 240, 0.13)',
      'rgba(56, 189, 248, 0.15)',
      'rgba(245, 158, 11, 0.12)',
    ] as const;

    const ambientMotes = Array.from({ length: 22 }, (_, i) => ({
      x: (i + 0.5) / 22 + (Math.random() - 0.5) * 0.04,
      y: 0.08 + Math.random() * 0.78,
      vx: (Math.random() - 0.5) * 0.018,
      vy: -(0.008 + Math.random() * 0.018),
      size: 1.5 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      color: spectralPalette[i % 4],
      isStar: i % 3 === 0,
    }));

    const incomingPulses = Array.from({ length: 10 }, (_, i) => ({
      side: (i % 2 === 0 ? -1 : 1) as -1 | 1,
      u: i / 10,
      speed: 0.24 + (i % 3) * 0.07,
      size: 1.8 + (i % 3) * 0.5,
      color: spectralPalette[i % 4],
    }));

    const refractedPhotons = Array.from({ length: 24 }, (_, i) => ({
      progress: Math.random(),
      speed: 0.26 + Math.random() * 0.24,
      lane: i % 4,
      spreadFrac: (i / 23) * 2 - 1,
      wobblePhase: Math.random() * Math.PI * 2,
      size: 1.4 + Math.random() * 1.5,
    }));

    const stopLoop = observeOriasCanvas(
      canvas,
      ({ dt, elapsed: t }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const prismX = w * 0.5;
        const prismY = h * 0.72;

        // Layer A: Full-width delicate optical diffraction waves
        ctx.lineWidth = 1.25;
        for (let wIdx = 0; wIdx < 3; wIdx++) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 12) {
            const k = x / w;
            const y =
              26 +
              wIdx * 24 +
              Math.sin(k * 6.5 - t * (0.9 + wIdx * 0.25) + wIdx * 1.4) * 9 +
              Math.cos(k * 3.2 + t * 0.6) * 5;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = waveColors[wIdx];
          ctx.stroke();
        }

        // Layer B: Dual converging light arcs using cached gradients
        const lsx = w * 0.04;
        const lsy = h * 0.14;
        const lcx = w * 0.28;
        const lcy = h * 0.34 + Math.sin(t * 1.1) * 7;
        const rsx = w * 0.96;
        const rsy = h * 0.14;
        const rcx = w * 0.72;
        const rcy = h * 0.34 + Math.cos(t * 1.1) * 7;

        ctx.lineWidth = 1.6;
        if (leftBeamGrad) {
          ctx.strokeStyle = leftBeamGrad;
          ctx.beginPath();
          ctx.moveTo(lsx, lsy);
          ctx.quadraticCurveTo(lcx, lcy, prismX, prismY);
          ctx.stroke();
        }
        if (rightBeamGrad) {
          ctx.strokeStyle = rightBeamGrad;
          ctx.beginPath();
          ctx.moveTo(rsx, rsy);
          ctx.quadraticCurveTo(rcx, rcy, prismX, prismY);
          ctx.stroke();
        }

        // Incoming light packets riding converging beams (zero alloc)
        ctx.lineCap = 'round';
        for (let i = 0; i < incomingPulses.length; i++) {
          const pulse = incomingPulses[i];
          pulse.u = (pulse.u + pulse.speed * dt) % 1;
          const u = pulse.u;
          const inv = 1 - u;
          const p0x = pulse.side === -1 ? lsx : rsx;
          const p0y = pulse.side === -1 ? lsy : rsy;
          const cpx = pulse.side === -1 ? lcx : rcx;
          const cpy = pulse.side === -1 ? lcy : rcy;

          const x = inv * inv * p0x + 2 * inv * u * cpx + u * u * prismX;
          const y = inv * inv * p0y + 2 * inv * u * cpy + u * u * prismY;
          const tu = u > 0.1 ? u - 0.1 : 0;
          const tinv = 1 - tu;
          const tx = tinv * tinv * p0x + 2 * tinv * tu * cpx + tu * tu * prismX;
          const ty = tinv * tinv * p0y + 2 * tinv * tu * cpy + tu * tu * prismY;

          const alpha = Math.sin(u * Math.PI) * 0.72;
          ctx.strokeStyle = pulse.color;
          ctx.globalAlpha = alpha * 0.55;
          ctx.lineWidth = pulse.size;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(x, y);
          ctx.stroke();

          blitGlowOrb(ctx, x, y, pulse.size * 0.78, pulse.color, alpha, true);
        }

        // Layer C: Central Prism Focal Aura (cached radial gradient)
        if (prismHaloGrad) {
          ctx.globalAlpha = 0.85 + Math.sin(t * 2.5) * 0.15;
          ctx.fillStyle = prismHaloGrad;
          ctx.beginPath();
          ctx.arc(prismX, prismY, 26, 0, Math.PI * 2);
          ctx.fill();
        }

        // Balanced full-width chromatic photon fan
        const targetY = h * 0.98;
        for (let i = 0; i < refractedPhotons.length; i++) {
          const ph = refractedPhotons[i];
          ph.progress += ph.speed * dt;
          if (ph.progress > 1) ph.progress -= 1;

          const targetX = prismX + ph.spreadFrac * (w * 0.48);
          const x =
            prismX +
            (targetX - prismX) * ph.progress +
            Math.sin(ph.progress * 5 + t * 2 + ph.wobblePhase) * 3.5;
          const y = prismY + (targetY - prismY) * ph.progress;
          const prevP = ph.progress > 0.14 ? ph.progress - 0.14 : 0;
          const px = prismX + (targetX - prismX) * prevP;
          const py = prismY + (targetY - prismY) * prevP;

          const alpha = Math.sin(ph.progress * Math.PI) * 0.72;
          const col = spectralPalette[ph.lane];

          ctx.strokeStyle = col;
          ctx.globalAlpha = alpha * 0.5;
          ctx.lineWidth = ph.size;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(x, y);
          ctx.stroke();

          blitGlowOrb(ctx, x, y, ph.size * 0.82, col, alpha, false);
        }

        // Layer D: Floating iridescent prism stardust spanning left-to-right
        for (let i = 0; i < ambientMotes.length; i++) {
          const m = ambientMotes[i];
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          if (m.y < 0.04) {
            m.y = 0.88;
            m.x = 0.04 + Math.random() * 0.92;
          }
          if (m.x < 0.02 || m.x > 0.98) m.vx *= -1;

          const mx = m.x * w + Math.sin(t * 1.6 + m.phase) * 5;
          const my = m.y * h;
          const alpha = (0.28 + 0.42 * Math.sin(t * 2.4 + m.phase)) * Math.sin(m.y * Math.PI);
          if (alpha <= 0.01) continue;

          if (m.isStar) {
            drawFastStar4(ctx, mx, my, m.size * 1.4, t * 0.9 + m.phase, m.color, alpha);
          } else {
            blitGlowOrb(ctx, mx, my, m.size * 0.72, m.color, alpha * 0.78, false);
          }
        }
        ctx.globalAlpha = 1;
      },
      { targetFps: 45, rootMargin: '60px', initialElapsed: Math.random() * 15 },
    );

    return () => {
      stopLoop();
      ro?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 w-full h-[210px] select-none"
    />
  );
}

/**
 * OriasBreakdownCard — Crystal Prism Refractor Distribution Instrument
 * 100% light-crystal pearl aesthetic matching Orias UI: a full-width optical
 * dispersion chamber converges luminous streams into an SVG faceted crystal prism
 * that refracts into each proportional spectrum band, paired with full-width rows.
 */
export function OriasBreakdownCard({
  title,
  eyebrow,
  totalLabel,
  caption,
  iconId = 'pie-chart',
  segments,
  headerAction,
  footer,
  onSegmentClick,
  loading = false,
  emptyText = 'Belum ada data distribusi untuk ditampilkan.',
  className = '',
  testId = 'orias-breakdown-card',
}: OriasBreakdownCardProps) {
  const uid = useId().replace(/:/g, '');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { total, items } = computeBreakdownSegments(segments);
  const activeItem = hoveredId ? items.find((i) => i.id === hoveredId) : null;

  const rayGeometries = items.reduce<
    { id: string; tone: OriasDashboardTone; x1: number; x2: number }[]
  >((acc, item) => {
    const prevEnd = acc.length > 0 ? acc[acc.length - 1].x2 : 0;
    const width = (item.percent / 100) * 400;
    acc.push({
      id: item.id,
      tone: item.tone,
      x1: prevEnd,
      x2: prevEnd + width,
    });
    return acc;
  }, []);

  return (
    <article
      data-testid={testId}
      className={`relative rounded-[24px] p-[1.5px] ${className}`}
      style={{
        background: ORIAS_DASHBOARD_SHELL.rim,
        boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[22.5px] overflow-hidden h-full flex flex-col justify-between text-[#1A1429]"
        style={{
          background: ORIAS_DASHBOARD_SHELL.surfaceMelt,
        }}
      >
        <BreakdownPrismCanvas />

        {loading ? (
          <div className="p-6 space-y-4" role="status" aria-label={`Memuat ${title}`}>
            <div className="flex items-center justify-between gap-3">
              <OriasSkeleton variant="rect" width={170} height={22} />
              <OriasSkeleton variant="pill" width={70} height={24} />
            </div>
            <OriasSkeleton variant="rect" width="100%" height={92} />
            <div className="space-y-2.5">
              {[0, 1, 2, 3].map((i) => (
                <OriasSkeleton key={i} variant="rect" width="100%" height={42} />
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Seamless Pearl-Crystal Prism Dispersion Stage (No Rigid Header Divider) */}
            <div className="relative z-10 px-6 pt-5 pb-2">
              {/* Clean Single-Line Header */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {iconId && (
                    <span
                      className="shrink-0 w-9 h-9 rounded-[12px] border inline-flex items-center justify-center shadow-[0_3px_0_rgba(82,39,204,0.14)]"
                      style={{
                        background: ORIAS_DASHBOARD_SHELL.medallionBg,
                        borderColor: ORIAS_DASHBOARD_SHELL.medallionBorder,
                      }}
                    >
                      <OriasAnimatedIcon
                        iconId={iconId}
                        size={17}
                        variant="duotone-purple"
                        compact
                      />
                    </span>
                  )}
                  <div className="min-w-0">
                    {eyebrow && (
                      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0A549E] truncate">
                        {eyebrow}
                      </p>
                    )}
                    <h3 className="font-display text-lg font-extrabold text-[#1A1429] truncate">
                      {title}
                    </h3>
                  </div>
                </div>
                {headerAction && <div className="shrink-0">{headerAction}</div>}
              </div>

              {/* Clean Focal Total / Active Segment Spotlight */}
              {(totalLabel || activeItem) && (
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums tracking-tight text-[#1A1429] leading-none">
                      {activeItem
                        ? activeItem.formattedValue ??
                          activeItem.value.toLocaleString('id-ID')
                        : totalLabel}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-[#6F7894] truncate">
                      {activeItem
                        ? `${activeItem.label} · ${activeItem.roundedPercent}%`
                        : caption ?? 'Total distribusi'}
                    </p>
                  </div>
                  {activeItem && (
                    <span
                      className="shrink-0 font-mono text-xs font-extrabold tabular-nums px-2.5 py-1 rounded-full border"
                      style={{
                        background: DASHBOARD_TONE_SPEC[activeItem.tone].softBg,
                        borderColor:
                          DASHBOARD_TONE_SPEC[activeItem.tone].medallionBorder,
                        color: DASHBOARD_TONE_SPEC[activeItem.tone].textColor,
                      }}
                    >
                      {activeItem.roundedPercent}%
                    </span>
                  )}
                </div>
              )}

              {/* Interactive Crystal Prism Refractor SVG + Spectrum Bar */}
              {total > 0 && items.length > 0 && (
                <div className="mt-3">
                  <svg
                    viewBox="0 0 400 54"
                    className="w-full h-[46px] overflow-visible block"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      {rayGeometries.map((ray) => (
                        <linearGradient
                          key={ray.id}
                          id={`ray-${uid}-${ray.id}`}
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor={RAY_COLORS[ray.tone].start} />
                          <stop offset="100%" stopColor={RAY_COLORS[ray.tone].end} />
                        </linearGradient>
                      ))}
                    </defs>

                    {rayGeometries.map((ray) => {
                      const isActive = hoveredId === ray.id;
                      const isDimmed = hoveredId !== null && !isActive;
                      return (
                        <polygon
                          key={ray.id}
                          points={`200,14 ${ray.x1},54 ${ray.x2},54`}
                          fill={`url(#ray-${uid}-${ray.id})`}
                          className={`transition-opacity duration-200 ${
                            hoveredId === null ? 'orias-dash-beam-breathe' : ''
                          }`}
                          style={{
                            opacity: isActive ? 1 : isDimmed ? 0.14 : 0.72,
                          }}
                        />
                      );
                    })}

                    <polygon
                      points="200,2 214,22 186,22"
                      fill="#FFFFFF"
                      stroke="#7C5AF0"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="200,5 208,20 200,20"
                      fill="#E5F4FF"
                      opacity="0.85"
                    />
                    <circle cx="200" cy="14" r="2.2" fill="#FFD426" />
                  </svg>

                  <div
                    role="img"
                    aria-label={`${title}: ${items
                      .map((item) => `${item.label} ${item.roundedPercent}%`)
                      .join(', ')}`}
                    className="flex h-3.5 w-full rounded-full overflow-hidden bg-[#EEF3FA] p-[2px] gap-[3px] border border-[#DDE6F5]"
                  >
                    {items.map((item) => {
                      const spec = DASHBOARD_TONE_SPEC[item.tone];
                      const isDimmed = hoveredId !== null && hoveredId !== item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setHoveredId(item.id)}
                          onMouseLeave={() => setHoveredId(null)}
                          onFocus={() => setHoveredId(item.id)}
                          onBlur={() => setHoveredId(null)}
                          onClick={() => onSegmentClick?.(item)}
                          aria-label={`${item.label}: ${item.roundedPercent}%`}
                          className="h-full first:rounded-l-full last:rounded-r-full rounded-[4px] transition-all duration-200 cursor-pointer focus:outline-none"
                          style={{
                            width: `${Math.max(item.percent, 3)}%`,
                            background: spec.barGradient,
                            opacity: isDimmed ? 0.28 : 1,
                            transform:
                              hoveredId === item.id ? 'scaleY(1.16)' : 'scaleY(1)',
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Ultra-Clean Full-Width Legend Rows */}
            <div className="p-4 sm:p-5 flex-1">
              {total === 0 || items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#D8E1F0] bg-[#FAFBFD] p-5 text-center text-xs text-[#6F7894]">
                  {emptyText}
                </div>
              ) : (
                <ul className="space-y-2">
                  {items.map((item) => {
                    const spec = DASHBOARD_TONE_SPEC[item.tone];
                    const isActive = hoveredId === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredId(item.id)}
                          onMouseLeave={() => setHoveredId(null)}
                          onFocus={() => setHoveredId(item.id)}
                          onBlur={() => setHoveredId(null)}
                          onClick={() => onSegmentClick?.(item)}
                          className={`w-full flex items-center justify-between gap-3 rounded-[14px] px-3.5 py-2.5 text-left border transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/35 ${
                            isActive
                              ? 'bg-[#F5F9FF] border-[#93D2FF] shadow-[0_4px_14px_-8px_rgba(73,166,242,0.45)] translate-x-0.5'
                              : 'bg-[#FAFBFD] border-[#ECEFF6] hover:border-[#D3E2F7]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {isActive ? (
                              <StarFourIcon size={12} fill={spec.solidColor} />
                            ) : (
                              <span
                                aria-hidden="true"
                                className="w-2.5 h-2.5 rounded-[3px] rotate-45 shrink-0"
                                style={{ background: spec.solidColor }}
                              />
                            )}
                            <span className="text-sm font-semibold text-[#1A1429] truncate">
                              {item.label}
                            </span>
                          </span>

                          <span className="shrink-0 flex items-center gap-2.5 tabular-nums">
                            <span className="font-display text-sm font-extrabold text-[#1A1429]">
                              {item.formattedValue ??
                                item.value.toLocaleString('id-ID')}
                            </span>
                            <span
                              className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full min-w-[48px] text-center"
                              style={{
                                background: spec.softBg,
                                color: spec.textColor,
                              }}
                            >
                              {item.roundedPercent}%
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {footer && (
              <div
                className="px-5 py-3 border-t text-xs text-[#646E8A]"
                style={{
                  background: ORIAS_DASHBOARD_SHELL.footerBg,
                  borderColor: ORIAS_DASHBOARD_SHELL.footerBorder,
                }}
              >
                {footer}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
