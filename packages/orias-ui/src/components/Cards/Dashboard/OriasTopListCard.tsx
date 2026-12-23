import { useEffect, useRef, useState, type ReactNode } from 'react';
import { OriasAvatar } from '../../AvatarTag/OriasAvatar';
import {
  OriasBadge,
  type OriasBadgeShape,
} from '../../AvatarTag/Badge/OriasBadge';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import {
  computeTopListBarWidth,
  type OriasDashboardTone,
} from '../../../lib/utils/Cards/dashboard';
import {
  blitGlowOrb,
  drawFastStar4,
  getAmbientDpr,
  observeOriasCanvas,
} from '../../../lib/utils/canvasRuntime';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import {
  ORIAS_DASHBOARD_SHELL,
  SparkleBurstLayer,
  StarFourIcon,
} from './shared';

export interface OriasTopListItem {
  id: string;
  label: string;
  subtitle?: string;
  /** Numeric value used to scale the proportional bar */
  value: number;
  /** Formatted display value (e.g. `"Rp 84,2 jt"`, `"1.420 terjual"`) */
  formattedValue?: string;
  /** Optional delta pill (e.g. `"+18%"`) */
  delta?: string;
  deltaDirection?: 'up' | 'down' | 'neutral';
  /** Optional OriasAnimatedIcon ID for the row */
  iconId?: string;
  /** Optional avatar display (person/brand name or image URL) */
  avatarName?: string;
  avatarSrc?: string;
  /** Optional bar tone override */
  tone?: OriasDashboardTone;
}

export interface OriasTopListCardProps {
  /** Card heading (e.g. `"Produk Terlaris"`, `"Kontributor Terbaik"`) */
  title: string;
  /** Optional eyebrow (omitted by default for clean typography) */
  eyebrow?: string;
  /** Optional concise subtitle */
  subtitle?: string;
  /** Optional header icon medallion */
  iconId?: string;
  /** Ranked items to display */
  items: readonly OriasTopListItem[];
  /** Show numeric rank badges `#1`, `#2`, `#3` (default `true`) */
  showRank?: boolean;
  /** Default tone for progress bars (default `'prism'`) */
  tone?: OriasDashboardTone;
  /** Unified badge shape for every delta badge inside this card (default `'sprout'`) */
  badgeShape?: OriasBadgeShape;
  /** Optional right-hand header slot */
  headerAction?: ReactNode;
  /** Optional footer slot */
  footer?: ReactNode;
  /** Click callback for drill-down on any item */
  onItemClick?: (item: OriasTopListItem, rank: number) => void;
  /** Show Orias starlight loading skeleton */
  loading?: boolean;
  /** Empty state text */
  emptyText?: string;
  className?: string;
  testId?: string;
}

/**
 * Self-contained full-width Gilded Laurel & Ascending Stardust canvas:
 * triple flowing Orias Prism silk ribbons spanning edge-to-edge with sprite-blitted
 * riding luminous pearls + evenly distributed rising stars — zero shadowBlur, zero GC.
 */
function TopListAureoleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = Math.max(150, canvas.clientWidth || 360);
    let h = Math.max(110, canvas.clientHeight || 168);
    let dpr = getAmbientDpr(1.5);

    const resize = () => {
      w = Math.max(150, canvas.clientWidth || 360);
      h = Math.max(110, canvas.clientHeight || 168);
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

    const dust = Array.from({ length: 22 }, (_, i) => ({
      x: (i + 0.5) / 22,
      y: Math.random(),
      vy: 0.07 + Math.random() * 0.11,
      phase: Math.random() * Math.PI * 2,
      size: 1.7 + Math.random() * 2.4,
      kind: (i % 3) as 0 | 1 | 2,
    }));

    const ribbonPearls = Array.from({ length: 6 }, (_, i) => ({
      u: i / 6,
      ribbonIdx: i % 3,
      speed: 0.12 + (i % 3) * 0.035,
    }));

    const ribbonStyles = [
      { stroke: 'rgba(124, 90, 240, 0.28)', width: 1.9 },
      { stroke: 'rgba(73, 166, 242, 0.26)', width: 1.45 },
      { stroke: 'rgba(234, 179, 8, 0.22)', width: 1.15 },
    ] as const;

    const stopLoop = observeOriasCanvas(
      canvas,
      ({ dt, elapsed: t }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const evalRibbonY = (frac: number, r: number) =>
          24 +
          r * 20 +
          Math.sin(frac * 5.2 - t * (1.15 + r * 0.32) + r * 1.3) * 13 +
          Math.cos(frac * 2.6 + t * 0.85) * 7;

        // Layer A: Full-width flowing Orias Prism silk ribbons
        ctx.lineCap = 'round';
        for (let r = 0; r < 3; r++) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 10) {
            const y = evalRibbonY(x / w, r);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = ribbonStyles[r].stroke;
          ctx.lineWidth = ribbonStyles[r].width;
          ctx.stroke();
        }

        // Layer B: Sprite-blitted crest pearls surfing smoothly across silk waves
        for (let i = 0; i < ribbonPearls.length; i++) {
          const p = ribbonPearls[i];
          p.u = (p.u + p.speed * dt) % 1;
          const px = p.u * w;
          const py = evalRibbonY(p.u, p.ribbonIdx);
          const alpha = Math.sin(p.u * Math.PI) * 0.85;
          const col = p.ribbonIdx === 0 ? '#7C5AF0' : p.ribbonIdx === 1 ? '#49A6F2' : '#EAB308';
          blitGlowOrb(ctx, px, py, 2.0, col, alpha, false);
        }

        // Layer C: Balanced full-width ascending Prism stardust & soft bokeh
        for (let i = 0; i < dust.length; i++) {
          const d = dust[i];
          d.y -= d.vy * dt;
          if (d.y < -0.08) {
            d.y = 1.04;
            d.x = 0.04 + Math.random() * 0.92;
          }
          const px = d.x * w + Math.sin(t * 1.9 + d.phase) * 11;
          const py = d.y * h * 0.9;
          const clampedY = d.y < 0 ? 0 : d.y > 1 ? 1 : d.y;
          const alpha = Math.sin(clampedY * Math.PI) * 0.78;
          const col = d.kind === 0 ? '#7C5AF0' : d.kind === 1 ? '#49A6F2' : '#EAB308';

          if (d.kind === 2) {
            blitGlowOrb(ctx, px, py, d.size * 0.7, col, alpha * 0.55, false);
          } else {
            drawFastStar4(ctx, px, py, d.size, t * 1.4 + d.phase, col, alpha);
          }
        }
        ctx.globalAlpha = 1;
      },
      { targetFps: 45, rootMargin: '60px', initialElapsed: Math.random() * 14 },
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
      className="pointer-events-none absolute top-0 inset-x-0 w-full h-[168px] select-none"
    />
  );
}

function RankCrest({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <span
        aria-label="Peringkat 1"
        className="relative shrink-0 w-9 h-9 rounded-[12px] inline-flex items-center justify-center font-display text-xs font-black text-[#6E4900] border-[1.5px] border-[#EAB308] shadow-[0_3px_0_rgba(234,179,8,0.34)]"
        style={{
          background: 'linear-gradient(145deg, #FFFEE8 0%, #FFD426 100%)',
        }}
      >
        #1
        <span className="pointer-events-none absolute -top-1.5 -right-1.5">
          <StarFourIcon size={11} fill="#FFD426" stroke="#8A5E00" />
        </span>
      </span>
    );
  }
  if (rank === 2) {
    return (
      <span
        aria-label="Peringkat 2"
        className="shrink-0 w-7 h-7 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-extrabold text-[#0A549E] border border-[#93D2FF]"
        style={{
          background: 'linear-gradient(145deg, #F0F9FF 0%, #D6EEFF 100%)',
        }}
      >
        2
      </span>
    );
  }
  if (rank === 3) {
    return (
      <span
        aria-label="Peringkat 3"
        className="shrink-0 w-7 h-7 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-extrabold text-[#5227CC] border border-[#D4C5FC]"
        style={{
          background: 'linear-gradient(145deg, #F5F1FF 0%, #E7DDFF 100%)',
        }}
      >
        3
      </span>
    );
  }
  return (
    <span
      aria-label={`Peringkat ${rank}`}
      className="shrink-0 w-7 h-7 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-bold text-[#646E8A] bg-[#F2F5FB] border border-[#E2E8F4]"
    >
      {rank}
    </span>
  );
}

/**
 * OriasTopListCard — Gilded Astral Podium & Starlight Ledger
 * Highlights the #1 champion in an illuminated Citrine-rimmed podium stage with
 * ambient prism sheen, unified single badge silhouette per card, generous value
 * spacing, and star-tipped proportional energy rails.
 */
export function OriasTopListCard({
  title,
  eyebrow,
  subtitle,
  iconId = 'trophy',
  items,
  showRank = true,
  tone = 'prism',
  badgeShape = 'sprout',
  headerAction,
  footer,
  onItemClick,
  loading = false,
  emptyText = 'Belum ada item peringkat untuk ditampilkan.',
  className = '',
  testId = 'orias-top-list-card',
}: OriasTopListCardProps) {
  const [burstKey, setBurstKey] = useState(0);
  const maxValue = items.reduce(
    (max, item) => (item.value > max ? item.value : max),
    0,
  );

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
        <TopListAureoleCanvas />
        <SparkleBurstLayer burstKey={burstKey} className="top-6 right-8" />

        {loading ? (
          <div className="p-6 space-y-4" role="status" aria-label={`Memuat ${title}`}>
            <div className="flex items-center justify-between gap-3">
              <OriasSkeleton variant="rect" width={180} height={22} />
              <OriasSkeleton variant="pill" width={68} height={22} />
            </div>
            <OriasSkeleton variant="rect" width="100%" height={84} />
            {[0, 1, 2].map((i) => (
              <OriasSkeleton key={i} variant="rect" width="100%" height={54} />
            ))}
          </div>
        ) : (
          <>
            {/* Seamless Orias Prism Header (No Rigid Divider) */}
            <div className="relative z-10 px-6 pt-5 pb-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {iconId && (
                  <span
                    className="shrink-0 w-10 h-10 rounded-[13px] border inline-flex items-center justify-center shadow-[0_3px_0_rgba(82,39,204,0.14)]"
                    style={{
                      background: ORIAS_DASHBOARD_SHELL.medallionBg,
                      borderColor: ORIAS_DASHBOARD_SHELL.medallionBorder,
                    }}
                  >
                    <OriasAnimatedIcon
                      iconId={iconId}
                      size={19}
                      variant="duotone-purple"
                      compact
                    />
                  </span>
                )}
                <div className="min-w-0">
                  {eyebrow && (
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#9A6B00] truncate">
                      {eyebrow}
                    </p>
                  )}
                  <h3 className="font-display text-lg font-extrabold text-[#1A1429] truncate">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="text-xs text-[#6F7894] truncate">{subtitle}</p>
                  )}
                </div>
              </div>
              {headerAction && <div className="shrink-0">{headerAction}</div>}
            </div>

            {/* Podium #1 + Clean Runner-Up Ledger */}
            <div className="relative z-10 p-4 sm:p-5 flex-1">
              {items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#E8DCA8] bg-[#FFFDF7] p-5 text-center text-xs text-[#6F7894]">
                  {emptyText}
                </div>
              ) : (
                <ol className="space-y-2.5">
                  {items.map((item, idx) => {
                    const rank = idx + 1;
                    const isChampion = rank === 1 && showRank;
                    const barWidth = computeTopListBarWidth(item.value, maxValue);
                    const itemTone = item.tone ?? tone;
                    const spec = DASHBOARD_TONE_SPEC[itemTone];
                    const deltaTone =
                      item.deltaDirection === 'up'
                        ? 'emerald'
                        : item.deltaDirection === 'down'
                          ? 'rose'
                          : 'ice';

                    const rowContent = (
                      <>
                        {isChampion && (
                          <span
                            aria-hidden="true"
                            className="orias-dash-sheen-ambient pointer-events-none absolute inset-y-0 left-0 w-1/3"
                            style={{
                              background:
                                'linear-gradient(90deg, transparent, rgba(255,255,255,0.72), transparent)',
                            }}
                          />
                        )}

                        <div className="relative z-10 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            {showRank && <RankCrest rank={rank} />}
                            {(item.avatarName || item.avatarSrc) && (
                              <OriasAvatar
                                name={item.avatarName}
                                src={item.avatarSrc}
                                size={isChampion ? 'sm' : 'xs'}
                                ring={isChampion}
                              />
                            )}
                            {!item.avatarName && !item.avatarSrc && item.iconId && (
                              <span
                                className="shrink-0 w-8 h-8 rounded-[10px] border inline-flex items-center justify-center"
                                style={{
                                  background: spec.medallionBg,
                                  borderColor: spec.medallionBorder,
                                }}
                              >
                                <OriasAnimatedIcon
                                  iconId={item.iconId}
                                  size={15}
                                  variant={spec.iconVariant}
                                  compact
                                />
                              </span>
                            )}
                            <div className="min-w-0">
                              <p
                                className={`text-[#1A1429] truncate ${
                                  isChampion
                                    ? 'text-sm sm:text-[15px] font-extrabold'
                                    : 'text-sm font-semibold'
                                }`}
                              >
                                {item.label}
                              </p>
                              {item.subtitle && (
                                <p className="text-[11.5px] text-[#6F7894] truncate">
                                  {item.subtitle}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="shrink-0 flex items-center gap-3.5">
                            {item.delta && (
                              <OriasBadge
                                shape={badgeShape}
                                tone={deltaTone}
                                size="sm"
                              >
                                {item.delta}
                              </OriasBadge>
                            )}
                            <span className="font-display text-sm font-extrabold tabular-nums text-[#1A1429] whitespace-nowrap">
                              {item.formattedValue ??
                                item.value.toLocaleString('id-ID')}
                            </span>
                          </div>
                        </div>

                        {/* Star-Tipped Energy Bar */}
                        <div className="relative z-10 mt-3 flex items-center gap-2.5">
                          <div className="relative h-2 flex-1 rounded-full bg-white/95 border border-[#E6ECF7]">
                            <div
                              className="h-full rounded-full transition-all duration-500 ease-out"
                              style={{
                                width: `${barWidth}%`,
                                background: isChampion
                                  ? 'linear-gradient(90deg, #F59E0B 0%, #FFD426 55%, #5227CC 100%)'
                                  : spec.barGradient,
                              }}
                            />
                            {barWidth > 6 && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-500"
                                style={{ left: `${barWidth}%` }}
                              >
                                <StarFourIcon
                                  size={isChampion ? 12 : 9}
                                  fill={isChampion ? '#FFD426' : spec.solidColor}
                                />
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[10.5px] font-bold tabular-nums text-[#7A84A0] w-8 text-right">
                            {Math.round(barWidth)}%
                          </span>
                        </div>
                      </>
                    );

                    const cardSurface = isChampion
                      ? 'relative overflow-hidden rounded-[17px] p-4 border-[1.5px] border-[#C4B5FD] bg-gradient-to-r from-[#F7F3FF] via-[#F9FAFF] to-[#FFFDF4] shadow-[0_4px_0_rgba(124,90,240,0.14)]'
                      : 'relative rounded-[14px] p-3.5 border border-[#ECEFF6] bg-[#FAFBFD] hover:border-[#D4C5FC] hover:bg-[#FAF8FF]';

                    return (
                      <li key={item.id}>
                        {onItemClick ? (
                          <button
                            type="button"
                            onClick={() => {
                              setBurstKey((k) => k + 1);
                              onItemClick(item, rank);
                            }}
                            className={`w-full text-left transition-all duration-150 cursor-pointer hover:translate-x-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/35 ${cardSurface}`}
                          >
                            {rowContent}
                          </button>
                        ) : (
                          <div className={cardSurface}>{rowContent}</div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>

            {footer && (
              <div
                className="px-6 py-3 border-t text-xs text-[#646E8A]"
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
