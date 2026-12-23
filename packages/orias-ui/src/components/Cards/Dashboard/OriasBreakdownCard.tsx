import { useId, useState, type ReactNode } from 'react';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import {
  computeBreakdownSegments,
  type OriasBreakdownSegmentInput,
  type OriasDashboardTone,
} from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import { StarFourIcon } from './shared';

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
 * OriasBreakdownCard — Crystal Prism Refractor Distribution Instrument
 * 100% light-crystal pearl aesthetic matching Orias UI: an SVG faceted glass prism
 * refracts luminous light rays directly into each proportional spectrum band,
 * paired with full-width, zero-truncation interactive rows below.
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

  // Compute cumulative horizontal bounds (0..400 SVG coords) for refracted light rays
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
      className={`relative rounded-[24px] p-[1.5px] shadow-[0_6px_0_rgba(73,166,242,0.12),0_22px_44px_-26px_rgba(82,39,204,0.24)] ${className}`}
      style={{
        background:
          'linear-gradient(140deg, rgba(73,166,242,0.52), rgba(124,90,240,0.34), rgba(255,212,38,0.52))',
      }}
    >
      <div className="relative rounded-[22.5px] bg-white overflow-hidden h-full flex flex-col justify-between text-[#1A1429]">
        {/* Domain-Matched Optical Glass Facet Geometry */}
        <svg
          aria-hidden="true"
          width="136"
          height="110"
          viewBox="0 0 136 110"
          fill="none"
          className="pointer-events-none absolute top-0 right-0 opacity-45"
        >
          <polygon points="136,0 136,88 64,0" fill={`url(#facet-wash-${uid})`} />
          <line x1="82" y1="0" x2="136" y2="66" stroke="#93D2FF" strokeWidth="1" opacity="0.7" />
          <line x1="104" y1="0" x2="136" y2="40" stroke="#C4B5FD" strokeWidth="0.9" opacity="0.65" />
          <defs>
            <linearGradient id={`facet-wash-${uid}`} x1="64" y1="0" x2="136" y2="88" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#F5F3FF" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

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
            {/* Radiant Pearl-Crystal Prism Chamber */}
            <div
              className="relative px-6 pt-5 pb-4 border-b border-[#E7EEF8]"
              style={{
                background:
                  'radial-gradient(circle at 50% 10%, rgba(147,210,255,0.22), transparent 62%), linear-gradient(160deg, #FFFFFF 0%, #F7FAFF 60%, #FFFDF5 100%)',
              }}
            >
              {/* Clean Single-Line Header */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {iconId && (
                    <span
                      className="shrink-0 w-9 h-9 rounded-[12px] border inline-flex items-center justify-center shadow-[0_3px_0_rgba(73,166,242,0.16)] bg-white"
                      style={{
                        borderColor: DASHBOARD_TONE_SPEC.ice.medallionBorder,
                      }}
                    >
                      <OriasAnimatedIcon
                        iconId={iconId}
                        size={17}
                        variant="duotone-ice"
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
                  {/* Faceted Prism Emitting Refracted Rays into Spectrum Bar */}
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

                    {/* Refracted Fan Light Rays */}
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

                    {/* Crystal Prism Apex Jewel */}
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

                  {/* Luminous Spectrum Bar */}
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
              <div className="px-5 py-3 bg-[#FAFBFD] border-t border-[#E9ECF2] text-xs text-[#646E8A]">
                {footer}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
