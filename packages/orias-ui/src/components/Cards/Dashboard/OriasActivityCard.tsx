import { useEffect, useRef, type ReactNode } from 'react';
import { OriasAvatar } from '../../AvatarTag/OriasAvatar';
import {
  OriasBadge,
  type OriasBadgeShape,
  type OriasBadgeTone,
} from '../../AvatarTag/Badge/OriasBadge';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import type { OriasDashboardTone } from '../../../lib/utils/Cards/dashboard';
import {
  blitGlowOrb,
  getAmbientDpr,
  observeOriasCanvas,
} from '../../../lib/utils/canvasRuntime';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import { ORIAS_DASHBOARD_SHELL } from './shared';

export interface OriasActivityItem {
  id: string;
  title: string;
  description?: string;
  /** Relative or formatted timestamp (e.g. `"2 mnt lalu"`, `"14:22 WIB"`) */
  timestamp: string;
  /** Visual accent for node medallion */
  tone?: OriasDashboardTone;
  /** Optional OriasAnimatedIcon ID */
  iconId?: string;
  /** Optional actor avatar (overrides `iconId` when provided) */
  actorName?: string;
  actorSrc?: string;
  /** Optional right-side amount/metric (e.g. `"+Rp 2,4 jt"`) */
  meta?: string;
  /** Optional status badge label */
  badge?: string;
  badgeTone?: OriasBadgeTone;
}

export interface OriasActivityCardProps {
  /** Card title (e.g. `"Aktivitas Terbaru"`, `"Log Transaksi"`) */
  title: string;
  /** Optional eyebrow (omitted by default for clean typography) */
  eyebrow?: string;
  /** Show pulsing live indicator badge next to header */
  liveLabel?: string;
  /** Unified badge shape applied consistently to every badge in this card (default `'radar'`) */
  badgeShape?: OriasBadgeShape;
  /** Optional header icon medallion */
  iconId?: string;
  /** Activity events list */
  items: readonly OriasActivityItem[];
  /** Optional right-side header slot */
  headerAction?: ReactNode;
  /** Optional footer slot (e.g. link "Lihat semua aktivitas") */
  footer?: ReactNode;
  /** Optional click callback when a row is clicked */
  onItemClick?: (item: OriasActivityItem) => void;
  /** Show Orias starlight loading skeleton */
  loading?: boolean;
  /** Empty state text */
  emptyText?: string;
  className?: string;
  testId?: string;
}

const ORB_GRADIENT: Record<OriasDashboardTone, string> = {
  prism: 'linear-gradient(135deg, #5227CC 0%, #8B5CF6 100%)',
  ice: 'linear-gradient(135deg, #2563EB 0%, #49A6F2 100%)',
  citrine: 'linear-gradient(135deg, #F59E0B 0%, #FFD426 100%)',
  emerald: 'linear-gradient(135deg, #059669 0%, #34D399 100%)',
  rose: 'linear-gradient(135deg, #E11D48 0%, #FB7185 100%)',
};

/**
 * Self-contained full-width Bioluminescent Telemetry Ocean canvas:
 * triple edge-to-edge harmonic superposition waves with cached veil gradient,
 * sprite-blitted surfing fireflies, and expanding sonar ripples — zero shadowBlur.
 */
function ActivityTelemetryCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = Math.max(150, canvas.clientWidth || 360);
    let h = Math.max(100, canvas.clientHeight || 145);
    let dpr = getAmbientDpr(1.5);
    let veilGrad: CanvasGradient | null = null;

    const resize = () => {
      w = Math.max(150, canvas.clientWidth || 360);
      h = Math.max(100, canvas.clientHeight || 145);
      dpr = getAmbientDpr(1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      veilGrad = ctx.createLinearGradient(0, h * 0.2, 0, h);
      veilGrad.addColorStop(0, 'rgba(73, 166, 242, 0.08)');
      veilGrad.addColorStop(1, 'rgba(73, 166, 242, 0)');
    };
    resize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }

    const fireflies = Array.from({ length: 12 }, (_, i) => ({
      u: i / 12,
      speed: 0.085 + (i % 4) * 0.028,
      waveIdx: i % 3,
      size: 1.9 + (i % 3) * 0.6,
    }));

    const ripples = Array.from({ length: 5 }, (_, i) => ({
      u: 0.12 + ((i * 0.19) % 0.8),
      waveIdx: i % 2,
      life: (i / 5) * 1.6,
      maxLife: 1.4 + Math.random() * 0.6,
    }));

    const waveStroke = [
      'rgba(73, 166, 242, 0.36)',
      'rgba(139, 92, 246, 0.25)',
      'rgba(16, 185, 129, 0.2)',
    ] as const;
    const flyColors = ['#2594E8', '#7C5AF0', '#10B981'] as const;

    const stopLoop = observeOriasCanvas(
      canvas,
      ({ dt, elapsed: t }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const evalWave = (x: number, waveIdx: number) => {
          const k = x / w;
          if (waveIdx === 0) {
            return (
              h * 0.36 +
              Math.sin(k * 8.5 - t * 2.15) * 12 +
              Math.sin(k * 16 + t * 1.45) * 4.5
            );
          }
          if (waveIdx === 1) {
            return (
              h * 0.48 +
              Math.cos(k * 6.8 - t * 1.65) * 10 +
              Math.sin(k * 13 - t * 2.5) * 4
            );
          }
          return (
            h * 0.28 +
            Math.sin(k * 5.2 + t * 1.3) * 8 +
            Math.cos(k * 11 - t * 1.8) * 3.5
          );
        };

        // Cached veil beneath primary wave
        if (veilGrad) {
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 10) {
            ctx.lineTo(x, evalWave(x, 0));
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fillStyle = veilGrad;
          ctx.fill();
        }

        // Triple harmonic telemetry streams
        for (let wIdx = 0; wIdx < 3; wIdx++) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 9) {
            const y = evalWave(x, wIdx);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = waveStroke[wIdx];
          ctx.lineWidth = wIdx === 0 ? 1.8 : 1.2;
          ctx.stroke();
        }

        // Expanding concentric sonar ping ripples
        for (let i = 0; i < ripples.length; i++) {
          const rp = ripples[i];
          rp.life += dt;
          if (rp.life >= rp.maxLife) {
            rp.life = 0;
            rp.u = 0.08 + Math.random() * 0.84;
            rp.waveIdx = Math.random() > 0.5 ? 0 : 1;
          }
          const p = rp.life / rp.maxLife;
          const rx = rp.u * w;
          const ry = evalWave(rx, rp.waveIdx);
          ctx.strokeStyle = rp.waveIdx === 0 ? '#49A6F2' : '#8B5CF6';
          ctx.globalAlpha = Math.sin(p * Math.PI) * 0.55;
          ctx.lineWidth = Math.max(0.5, 1.4 - p * 0.9);
          ctx.beginPath();
          ctx.arc(rx, ry, 2 + p * 14, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Surfing bioluminescent energy fireflies (sprite-blitted, zero shadowBlur)
        ctx.lineCap = 'round';
        for (let i = 0; i < fireflies.length; i++) {
          const f = fireflies[i];
          f.u = (f.u + f.speed * dt) % 1;
          const fx = f.u * w;
          const fy = evalWave(fx, f.waveIdx);
          const prevX = fx > 14 ? fx - 14 : 0;
          const prevY = evalWave(prevX, f.waveIdx);
          const alpha = Math.sin(f.u * Math.PI) * 0.88;
          const col = flyColors[f.waveIdx];

          ctx.strokeStyle = col;
          ctx.globalAlpha = alpha * 0.4;
          ctx.lineWidth = f.size * 0.9;
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(fx, fy);
          ctx.stroke();

          blitGlowOrb(ctx, fx, fy, f.size, col, alpha, false);
        }
        ctx.globalAlpha = 1;
      },
      { targetFps: 45, rootMargin: '60px', initialElapsed: Math.random() * 16 },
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
      className="pointer-events-none absolute top-0 inset-x-0 w-full h-[145px] select-none"
    />
  );
}

/**
 * OriasActivityCard — Constellation Pulse Conduit Feed
 * Features a full-width telemetry ocean canvas, live traveling starlight pulse
 * gliding down the vertical constellation conduit, sonar-ringed newest orb, and
 * one unified badge silhouette across the entire card.
 */
export function OriasActivityCard({
  title,
  eyebrow,
  liveLabel,
  badgeShape = 'radar',
  iconId = 'clock',
  items,
  headerAction,
  footer,
  onItemClick,
  loading = false,
  emptyText = 'Belum ada aktivitas terbaru di ruang kerja ini.',
  className = '',
  testId = 'orias-activity-card',
}: OriasActivityCardProps) {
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
        <ActivityTelemetryCanvas />

        {loading ? (
          <div className="p-6 space-y-4" role="status" aria-label={`Memuat ${title}`}>
            <div className="flex items-center justify-between gap-3">
              <OriasSkeleton variant="rect" width={170} height={22} />
              <OriasSkeleton variant="pill" width={72} height={22} />
            </div>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-3">
                <OriasSkeleton variant="circle" width={34} height={34} />
                <div className="flex-1">
                  <OriasSkeleton variant="rect" width="100%" height={58} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Seamless Astral Telemetry Header (No Rigid Divider) */}
            <div className="relative z-10 px-6 pt-5 pb-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {iconId && (
                  <span
                    className="shrink-0 w-9 h-9 rounded-full border-[1.5px] shadow-[0_3px_0_rgba(82,39,204,0.14)] inline-flex items-center justify-center"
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
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg font-extrabold text-[#1A1429] truncate">
                      {title}
                    </h3>
                    {liveLabel && (
                      <OriasBadge shape={badgeShape} tone="emerald" size="sm" live>
                        {liveLabel}
                      </OriasBadge>
                    )}
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                {headerAction ?? (
                  <span className="font-mono text-[11px] font-bold tabular-nums px-2.5 py-1 rounded-full bg-white border border-[#D4E6FA] text-[#0A549E]">
                    {items.length} event
                  </span>
                )}
              </div>
            </div>

            {/* Live Constellation Conduit + Event Bubbles */}
            <div className="relative z-10 p-5 flex-1">
              {items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#CBE0F7] bg-[#F6FAFF] p-5 text-center text-xs text-[#6F7894]">
                  {emptyText}
                </div>
              ) : (
                <div className="relative">
                  {items.length > 1 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[15.5px] top-4 bottom-6 w-[3px] rounded-full overflow-hidden"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(82,39,204,0.26) 0%, rgba(73,166,242,0.34) 55%, rgba(255,212,38,0.28) 100%)',
                      }}
                    >
                      <span
                        className="orias-dash-pulse-packet block w-full h-14 rounded-full"
                        style={{
                          background:
                            'linear-gradient(180deg, transparent, #49A6F2, #FFD426, transparent)',
                        }}
                      />
                    </div>
                  )}

                  <ul className="relative space-y-3">
                    {items.map((item, idx) => {
                      const itemTone = item.tone ?? 'ice';
                      const spec = DASHBOARD_TONE_SPEC[itemTone];
                      const isNewest = idx === 0;

                      const bubbleContent = (
                        <div className="relative flex items-start gap-3.5">
                          <div className="relative z-10 shrink-0 mt-1">
                            {isNewest && !item.actorName && !item.actorSrc && (
                              <span
                                aria-hidden="true"
                                className="orias-badge-sonar pointer-events-none absolute inset-0 rounded-full bg-[#49A6F2]/55"
                              />
                            )}
                            {item.actorName || item.actorSrc ? (
                              <OriasAvatar
                                name={item.actorName}
                                src={item.actorSrc}
                                size="sm"
                                ring={isNewest}
                              />
                            ) : (
                              <span
                                className="relative w-8 h-8 rounded-full border-[1.5px] border-[#1A1429] inline-flex items-center justify-center shadow-[0_3px_10px_rgba(26,20,41,0.16)]"
                                style={{ background: ORB_GRADIENT[itemTone] }}
                              >
                                <OriasAnimatedIcon
                                  iconId={item.iconId ?? 'spark-prism'}
                                  size={14}
                                  variant="inverse"
                                  compact
                                />
                              </span>
                            )}
                          </div>

                          <div className="min-w-0 flex-1 rounded-[16px] border border-[#E6EEF8] bg-[#FAFBFD] px-4 py-3 transition-all duration-150 group-hover/row:border-[#93D2FF] group-hover/row:bg-[#F5FAFF] group-hover/row:shadow-[0_6px_16px_-10px_rgba(73,166,242,0.45)]">
                            <div className="flex items-start justify-between gap-3">
                              <p className="text-sm font-bold text-[#1A1429] leading-snug">
                                {item.title}
                              </p>
                              {item.meta && (
                                <span
                                  className="shrink-0 font-mono text-xs font-extrabold tabular-nums px-2 py-0.5 rounded-md"
                                  style={{
                                    background: spec.softBg,
                                    color: spec.textColor,
                                  }}
                                >
                                  {item.meta}
                                </span>
                              )}
                            </div>

                            {item.description && (
                              <p className="mt-1 text-xs text-[#5A627A] leading-relaxed">
                                {item.description}
                              </p>
                            )}

                            <div className="mt-2.5 flex items-center justify-between gap-3">
                              <span className="font-mono text-[10.5px] font-semibold text-[#7A84A0]">
                                {item.timestamp}
                              </span>
                              {item.badge && (
                                <OriasBadge
                                  shape={badgeShape}
                                  tone={item.badgeTone ?? itemTone}
                                  size="sm"
                                >
                                  {item.badge}
                                </OriasBadge>
                              )}
                            </div>
                          </div>
                        </div>
                      );

                      return (
                        <li key={item.id} className="group/row">
                          {onItemClick ? (
                            <button
                              type="button"
                              onClick={() => onItemClick(item)}
                              className="w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#49A6F2]/40 rounded-[16px]"
                            >
                              {bubbleContent}
                            </button>
                          ) : (
                            bubbleContent
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {footer && (
              <div
                className="px-6 py-3 border-t flex items-center justify-between gap-3 text-xs text-[#5A627A]"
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
