import { useId, useState, type ReactNode } from 'react';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import {
  computeBreakdownSegments,
  type OriasBreakdownSegmentInput,
  type OriasDashboardTone,
} from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import {
  DashboardCloudCharm,
  ORIAS_DASHBOARD_SHELL,
  StarFourIcon,
  TactileClayMedallion,
} from './shared';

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
 * OriasBreakdownCard — Clean Crystal Prism Refractor Distribution Card
 * Static Orias Prism aesthetic with a crisp faceted prism refractor SVG,
 * proportional spectrum bar, and full-width legend rows.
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
      className={`relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ORIAS_DASHBOARD_SHELL.rim,
        boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] overflow-hidden h-full flex flex-col justify-between text-[#1A1429]"
        style={{
          background: ORIAS_DASHBOARD_SHELL.surfaceMelt,
        }}
      >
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
                    <TactileClayMedallion sizeClass="w-10 h-10 rounded-[14px]" sparkle>
                      <OriasAnimatedIcon
                        iconId={iconId}
                        size={18}
                        variant="duotone-purple"
                        compact
                      />
                    </TactileClayMedallion>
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
                    viewBox="0 0 400 66"
                    className="w-full h-[58px] overflow-visible block"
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

                    {/* Flanking Playful Mini Clouds & Sparkles Around the Crystal Prism */}
                    <DashboardCloudCharm x={32} y={10} scale={0.56} />
                    <DashboardCloudCharm x={326} y={10} scale={0.56} shade="#DDF0FF" stroke="#B6DAFB" />

                    {rayGeometries.map((ray) => {
                      const isActive = hoveredId === ray.id;
                      const isDimmed = hoveredId !== null && !isActive;
                      return (
                        <polygon
                          key={ray.id}
                          points={`200,20 ${ray.x1},66 ${ray.x2},66`}
                          fill={`url(#ray-${uid}-${ray.id})`}
                          className="transition-opacity duration-200"
                          style={{
                            opacity: isActive ? 1 : isDimmed ? 0.14 : 0.78,
                          }}
                        />
                      );
                    })}

                    {/* Chunky 3D Glossy Crystal Prism Jewel */}
                    <path
                      d="M 200 4 L 222 30 Q 224 33 219 33 L 181 33 Q 176 33 178 30 Z"
                      transform="translate(0 2.5)"
                      fill="#CFC0F8"
                      opacity="0.72"
                    />
                    <path
                      d="M 200 4 L 222 30 Q 224 33 219 33 L 181 33 Q 176 33 178 30 Z"
                      fill="#FFFFFF"
                      stroke="#7C5AF0"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="200,8 214,29 200,29"
                      fill="#E5F4FF"
                      opacity="0.9"
                    />
                    <circle cx="200" cy="21" r="3.4" fill="#FFD426" stroke="#D99B00" strokeWidth="0.9" />
                    {/* Twin Perched Sparkles */}
                    <path
                      d="M 164 10 Q 165.4 14.2 169.5 15.5 Q 165.4 16.8 164 21 Q 162.6 16.8 158.5 15.5 Q 162.6 14.2 164 10 Z"
                      fill="#FFD426"
                      stroke="#D99B00"
                      strokeWidth="0.7"
                    />
                    <path
                      d="M 236 11 Q 237.2 14.6 240.8 15.8 Q 237.2 17 236 20.6 Q 234.8 17 231.2 15.8 Q 234.8 14.6 236 11 Z"
                      fill="#7DC5FA"
                      stroke="#2D8CE0"
                      strokeWidth="0.7"
                    />
                  </svg>

                  <div
                    role="img"
                    aria-label={`${title}: ${items
                      .map((item) => `${item.label} ${item.roundedPercent}%`)
                      .join(', ')}`}
                    className="flex h-4.5 w-full rounded-full overflow-hidden bg-[#EFEAFF] p-[3px] gap-[3.5px] border-[1.5px] border-[#DDD4FA] shadow-[inset_0_1.5px_2px_rgba(82,39,204,0.1)]"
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
                          className="relative h-full first:rounded-l-full last:rounded-r-full rounded-[6px] transition-all duration-150 cursor-pointer focus:outline-none overflow-hidden"
                          style={{
                            width: `${Math.max(item.percent, 3)}%`,
                            background: spec.barGradient,
                            opacity: isDimmed ? 0.28 : 1,
                            transform:
                              hoveredId === item.id ? 'scaleY(1.16)' : 'scaleY(1)',
                          }}
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-[1.5px] inset-x-1 h-[2.5px] rounded-full bg-white/55"
                          />
                        </button>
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
                          className={`w-full flex items-center justify-between gap-3 rounded-[16px] px-3.5 py-2.5 text-left border-[1.5px] transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/35 ${
                            isActive
                              ? 'bg-[#F5F9FF] border-[#93D2FF] shadow-[0_3.5px_0_rgba(147,210,255,0.65)] -translate-y-0.5'
                              : 'bg-white border-[#E7E0FA] shadow-[0_2.5px_0_rgba(218,208,246,0.62)] hover:border-[#C7B6F8]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {isActive ? (
                              <StarFourIcon size={14} fill={spec.solidColor} stroke="#1A1429" />
                            ) : (
                              <span
                                aria-hidden="true"
                                className="w-3.5 h-3.5 rounded-[5px] rotate-45 border border-white/80 shrink-0 shadow-[0_1.5px_0_rgba(82,39,204,0.22)]"
                                style={{ background: spec.barGradient }}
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
