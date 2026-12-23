import { useState, type ReactNode } from 'react';
import { OriasBadge } from '../../AvatarTag/OriasBadge';
import { OriasSparkline } from '../../Charts/OriasSparkline';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import { useOriasSize, type OriasGlobalSize } from '../../../lib/context/OriasProvider';
import type { OriasChartTone } from '../../../lib/utils/Charts/base';
import { clampDashboardPercent } from '../../../lib/utils/Cards/dashboard';
import { SparkleBurstLayer, StarFourIcon } from './shared';

export type OriasStatTone = 'prism' | 'ice' | 'citrine' | 'emerald' | 'rose';
export type OriasStatTrendDirection = 'up' | 'down' | 'neutral';

export interface OriasStatTrend {
  value: string;
  direction: OriasStatTrendDirection;
  label?: string;
}

export interface OriasStatCardProps {
  /** Metric title (e.g. `"Pendapatan Berulang"`) */
  label: string;
  /** Prominent formatted metric value (e.g. `"Rp 194,6 jt"`) */
  value: ReactNode;
  /** Optional subtitle or period comparison note */
  caption?: string;
  /** Semantic color palette (default `'prism'`) */
  tone?: OriasStatTone;
  /** Optional OriasAnimatedIcon ID inside the sculpted jewel medallion */
  iconId?: string;
  /** Optional custom icon element overriding `iconId` */
  icon?: ReactNode;
  /** Optional trend badge (`up`, `down`, `neutral`) */
  trend?: OriasStatTrend;
  /** Optional mini sparkline trend array */
  sparkline?: readonly number[];
  /** Optional target completion progress (`0..100`) */
  progress?: number;
  /** Show Orias starlight loading skeleton */
  loading?: boolean;
  /** Optional click handler for interactive drill-down */
  onClick?: () => void;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  className?: string;
  testId?: string;
}

export const DASHBOARD_TONE_SPEC: Record<
  OriasStatTone,
  {
    rim: string;
    glowBg: string;
    medallionBg: string;
    medallionBorder: string;
    sparkTone: OriasChartTone;
    barGradient: string;
    solidColor: string;
    softBg: string;
    textColor: string;
    iconVariant: 'duotone-purple' | 'duotone-ice' | 'citrine-accent';
  }
> = {
  prism: {
    rim: 'linear-gradient(135deg, rgba(82,39,204,0.36), rgba(73,166,242,0.48), rgba(255,212,38,0.56))',
    glowBg: 'radial-gradient(circle at 92% 8%, rgba(82,39,204,0.12), transparent 58%)',
    medallionBg: 'linear-gradient(135deg, #F3EEFF 0%, #EBF6FF 100%)',
    medallionBorder: '#D4C5FC',
    sparkTone: 'amethyst',
    barGradient: 'linear-gradient(90deg, #5227CC 0%, #49A6F2 65%, #FFD426 100%)',
    solidColor: '#5227CC',
    softBg: '#F3EEFF',
    textColor: '#5227CC',
    iconVariant: 'duotone-purple',
  },
  ice: {
    rim: 'linear-gradient(135deg, rgba(73,166,242,0.56), rgba(147,210,255,0.64), rgba(82,39,204,0.34))',
    glowBg: 'radial-gradient(circle at 92% 8%, rgba(73,166,242,0.15), transparent 58%)',
    medallionBg: 'linear-gradient(135deg, #E8F6FF 0%, #F4F9FF 100%)',
    medallionBorder: '#A3D8FF',
    sparkTone: 'ice',
    barGradient: 'linear-gradient(90deg, #2563EB 0%, #49A6F2 55%, #93D2FF 100%)',
    solidColor: '#2594E8',
    softBg: '#E8F6FF',
    textColor: '#0A549E',
    iconVariant: 'duotone-ice',
  },
  citrine: {
    rim: 'linear-gradient(135deg, rgba(255,212,38,0.72), rgba(245,158,11,0.5), rgba(82,39,204,0.32))',
    glowBg: 'radial-gradient(circle at 92% 8%, rgba(255,212,38,0.2), transparent 58%)',
    medallionBg: 'linear-gradient(135deg, #FFFBE0 0%, #FFF3B0 100%)',
    medallionBorder: '#F5CE42',
    sparkTone: 'citrine',
    barGradient: 'linear-gradient(90deg, #F59E0B 0%, #FFD426 65%, #FFF199 100%)',
    solidColor: '#E5A800',
    softBg: '#FFF7D6',
    textColor: '#9A6B00',
    iconVariant: 'citrine-accent',
  },
  emerald: {
    rim: 'linear-gradient(135deg, rgba(16,185,129,0.5), rgba(73,166,242,0.45), rgba(255,212,38,0.48))',
    glowBg: 'radial-gradient(circle at 92% 8%, rgba(16,185,129,0.14), transparent 58%)',
    medallionBg: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
    medallionBorder: '#6EE7B7',
    sparkTone: 'ice',
    barGradient: 'linear-gradient(90deg, #059669 0%, #10B981 60%, #49A6F2 100%)',
    solidColor: '#10B981',
    softBg: '#ECFDF5',
    textColor: '#047857',
    iconVariant: 'duotone-ice',
  },
  rose: {
    rim: 'linear-gradient(135deg, rgba(244,63,94,0.48), rgba(82,39,204,0.36), rgba(255,212,38,0.48))',
    glowBg: 'radial-gradient(circle at 92% 8%, rgba(244,63,94,0.13), transparent 58%)',
    medallionBg: 'linear-gradient(135deg, #FFF1F5 0%, #FFE4EC 100%)',
    medallionBorder: '#FDA4AF',
    sparkTone: 'amethyst',
    barGradient: 'linear-gradient(90deg, #E11D48 0%, #FB7185 60%, #FFD426 100%)',
    solidColor: '#F43F5E',
    softBg: '#FFF1F5',
    textColor: '#BE123C',
    iconVariant: 'duotone-purple',
  },
};

/**
 * OriasStatCard — Luminous Telemetry Crystal Plaque
 * Compact kinetic metric crystal featuring prismatic hover sheen, click sparkle burst,
 * sculpted jewel medallion, Cloud trend badge, sparkline, and beacon-tipped progress beam.
 */
export function OriasStatCard({
  label,
  value,
  caption,
  tone = 'prism',
  iconId,
  icon,
  trend,
  sparkline,
  progress,
  loading = false,
  onClick,
  size: rawSize,
  className = '',
  testId = 'orias-stat-card',
}: OriasStatCardProps) {
  const size = useOriasSize(rawSize);
  const [burstKey, setBurstKey] = useState(0);
  const [sheenKey, setSheenKey] = useState(0);
  const spec = DASHBOARD_TONE_SPEC[tone];

  const pad = size === 'lg' ? 'p-5' : size === 'md' ? 'p-4' : 'p-4';
  const valueText =
    size === 'lg'
      ? 'text-2xl sm:text-3xl'
      : size === 'md'
        ? 'text-xl sm:text-2xl'
        : 'text-xl';
  const medallionBox =
    size === 'lg'
      ? 'w-11 h-11 rounded-[14px]'
      : size === 'md'
        ? 'w-10 h-10 rounded-[13px]'
        : 'w-9 h-9 rounded-[12px]';

  const trendTone =
    trend?.direction === 'up'
      ? 'emerald'
      : trend?.direction === 'down'
        ? 'rose'
        : 'ice';
  const trendArrow =
    trend?.direction === 'up' ? '↗' : trend?.direction === 'down' ? '↘' : '→';

  const clampedProgress =
    progress !== undefined ? clampDashboardPercent(progress) : undefined;

  const Tag = onClick && !loading ? 'button' : 'div';

  const handleClick = () => {
    if (loading || !onClick) return;
    setBurstKey((k) => k + 1);
    onClick();
  };

  return (
    <Tag
      type={onClick && !loading ? 'button' : undefined}
      onClick={handleClick}
      onMouseEnter={() => setSheenKey((k) => k + 1)}
      data-testid={testId}
      data-tone={tone}
      data-loading={loading ? 'true' : 'false'}
      className={`group relative block w-full text-left rounded-[20px] p-[1.5px] transition-all duration-200 hover:-translate-y-1 shadow-[0_4px_0_rgba(82,39,204,0.09),0_16px_30px_-18px_rgba(82,39,204,0.26)] hover:shadow-[0_7px_0_rgba(147,210,255,0.5),0_22px_38px_-16px_rgba(82,39,204,0.34)] ${
        onClick && !loading
          ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/40'
          : ''
      } ${className}`}
      style={{ background: spec.rim }}
    >
      {/* Twinkling Citrine Star Crest on Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -right-1.5 z-20 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"
      >
        <StarFourIcon size={15} fill="#FFD426" stroke="#1A1429" />
      </span>

      <SparkleBurstLayer burstKey={burstKey} className="top-4 right-5" />

      <div
        className={`relative rounded-[18.5px] bg-white overflow-hidden h-full flex flex-col justify-between gap-3.5 ${pad}`}
        style={{ backgroundImage: spec.glowBg }}
      >
        {/* Prismatic Glass Glint on Hover */}
        {sheenKey > 0 && !loading && (
          <span
            key={sheenKey}
            aria-hidden="true"
            className="orias-dash-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 z-10"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.75), rgba(147,210,255,0.22), transparent)',
            }}
          />
        )}

        {loading ? (
          <div className="space-y-3" role="status" aria-label={`Memuat ${label}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2 flex-1">
                <OriasSkeleton variant="pill" width="52%" height={11} />
                <OriasSkeleton variant="rect" width="76%" height={26} />
              </div>
              <OriasSkeleton variant="rect" width={38} height={38} className="rounded-[12px]" />
            </div>
            <div className="flex items-end justify-between gap-3 pt-1">
              <OriasSkeleton variant="pill" width={78} height={22} />
              <OriasSkeleton variant="rect" width={88} height={28} />
            </div>
          </div>
        ) : (
          <>
            {/* Clean Top Row: Label + Prominent Value + Jewel Medallion */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#5A627A] truncate">
                  {label}
                </p>
                <p
                  className={`mt-1.5 font-display font-extrabold tabular-nums tracking-tight text-[#1A1429] leading-none ${valueText}`}
                >
                  {value}
                </p>
              </div>

              {(icon || iconId) && (
                <span
                  className={`shrink-0 inline-flex items-center justify-center border shadow-[0_3px_0_rgba(82,39,204,0.12)] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 ${medallionBox}`}
                  style={{
                    background: spec.medallionBg,
                    borderColor: spec.medallionBorder,
                  }}
                >
                  {icon ?? (
                    <OriasAnimatedIcon
                      iconId={iconId!}
                      size={size === 'lg' ? 20 : size === 'md' ? 18 : 16}
                      variant={spec.iconVariant}
                      compact
                    />
                  )}
                </span>
              )}
            </div>

            {/* Middle Row: Trend Badge + Mini Sparkline */}
            {(trend || (sparkline && sparkline.length > 1) || caption) && (
              <div className="flex items-end justify-between gap-3">
                <div className="flex flex-col items-start gap-1 min-w-0">
                  {trend && (
                    <OriasBadge shape="cloud" tone={trendTone} size="sm">
                      {trendArrow} {trend.value}
                    </OriasBadge>
                  )}
                  {(trend?.label || caption) && (
                    <span className="text-[11px] font-medium text-[#7A84A0] truncate max-w-full">
                      {trend?.label ?? caption}
                    </span>
                  )}
                </div>

                {sparkline && sparkline.length > 1 && (
                  <OriasSparkline
                    data={sparkline}
                    tone={spec.sparkTone}
                    width={size === 'lg' ? 112 : size === 'md' ? 96 : 84}
                    height={size === 'lg' ? 36 : 30}
                    ariaLabel={`Tren ${label}`}
                  />
                )}
              </div>
            )}

            {/* Beacon-Tipped Luminous Progress Beam */}
            {clampedProgress !== undefined && (
              <div
                role="progressbar"
                aria-label={`Progres ${label}`}
                aria-valuenow={clampedProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                className="relative h-2 w-full rounded-full bg-[#EDF2FA] overflow-visible"
              >
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${clampedProgress}%`,
                    background: spec.barGradient,
                  }}
                />
                {clampedProgress > 4 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FFD426] border-[1.5px] border-[#1A1429] shadow-[0_0_8px_rgba(255,212,38,0.85)]"
                    style={{ left: `${clampedProgress}%` }}
                  />
                )}
              </div>
            )}
          </>
        )}
      </div>
    </Tag>
  );
}
