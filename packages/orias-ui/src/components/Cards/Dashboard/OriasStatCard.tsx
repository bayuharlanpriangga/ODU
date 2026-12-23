import type { ReactNode } from 'react';
import { OriasBadge } from '../../AvatarTag/OriasBadge';
import { OriasSparkline } from '../../Charts/OriasSparkline';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import { useOriasSize, type OriasGlobalSize } from '../../../lib/context/OriasProvider';
import type { OriasChartTone } from '../../../lib/utils/Charts/base';
import { clampDashboardPercent } from '../../../lib/utils/Cards/dashboard';
import {
  DashboardCloudCharm,
  ORIAS_DASHBOARD_SHELL,
  StarFourIcon,
  TactileClayMedallion,
} from './shared';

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
 * Clean static Orias Prism metric card featuring a sculpted jewel medallion,
 * bouncy cloud trend badge, sparkline, and beacon-tipped progress beam.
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
    onClick();
  };

  return (
    <Tag
      type={onClick && !loading ? 'button' : undefined}
      onClick={handleClick}
      data-testid={testId}
      data-tone={tone}
      data-loading={loading ? 'true' : 'false'}
      className={`group relative block w-full text-left rounded-[22px] p-[2px] transition-transform duration-150 ${
        onClick && !loading
          ? 'cursor-pointer hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/40'
          : ''
      } ${className}`}
      style={{
        background: ORIAS_DASHBOARD_SHELL.rim,
        boxShadow: ORIAS_DASHBOARD_SHELL.compactShadow,
      }}
    >
      <div
        className={`relative rounded-[20px] overflow-hidden h-full flex flex-col gap-3.5 ${pad}`}
        style={{ background: ORIAS_DASHBOARD_SHELL.statSurface }}
      >
        {/* Playful Storybook Mini Cloud & Sparkle Trail in Upper Sky */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 72"
          fill="none"
          className="pointer-events-none absolute top-0 right-0 h-[72px] w-[220px] opacity-90"
        >
          <path
            d="M 48 56 Q 134 14 236 28"
            stroke="#CFC0F8"
            strokeWidth="1.2"
            strokeDasharray="3.5 5.5"
            strokeLinecap="round"
            opacity="0.65"
          />
          <DashboardCloudCharm x={142} y={8} scale={0.62} shade="#E6DEFF" stroke="#CFC0F8" />
          <circle cx={124} cy={22} r="2.2" fill="#8ED0FF" />
          <path
            d="M 108 18 Q 109.2 21.8 113 23 Q 109.2 24.2 108 28 Q 106.8 24.2 103 23 Q 106.8 21.8 108 18 Z"
            fill="#FFD426"
            stroke="#D99B00"
            strokeWidth="0.7"
          />
        </svg>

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
            <div className="relative z-10 flex items-start justify-between gap-3">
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
                <TactileClayMedallion
                  sizeClass={medallionBox}
                  sparkle
                  className="transition-transform duration-150 group-hover:-rotate-3"
                >
                  {icon ?? (
                    <OriasAnimatedIcon
                      iconId={iconId!}
                      size={size === 'lg' ? 20 : size === 'md' ? 18 : 16}
                      variant="duotone-purple"
                      compact
                    />
                  )}
                </TactileClayMedallion>
              )}
            </div>

            {(trend || (sparkline && sparkline.length > 1) || caption) && (
              <div className="relative z-10 flex items-end justify-between gap-3">
                <div className="flex flex-col items-start gap-1 min-w-0">
                  {trend && (
                    <OriasBadge tone={trendTone} size="sm">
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
                    tone="amethyst"
                    width={size === 'lg' ? 112 : size === 'md' ? 96 : 84}
                    height={size === 'lg' ? 36 : 30}
                    ariaLabel={`Tren ${label}`}
                  />
                )}
              </div>
            )}

            {clampedProgress !== undefined && (
              <div
                role="progressbar"
                aria-label={`Progres ${label}`}
                aria-valuenow={clampedProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                className="relative z-10 mt-auto h-3 w-full rounded-full bg-[#EFEAFF] border border-[#DDD4FA] p-[2px] overflow-visible shadow-[inset_0_1.5px_2px_rgba(82,39,204,0.1)]"
              >
                <div
                  className="relative h-full rounded-full transition-all duration-300 ease-out overflow-hidden"
                  style={{
                    width: `${clampedProgress}%`,
                    background: DASHBOARD_TONE_SPEC.prism.barGradient,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[1.5px] inset-x-1.5 h-[2.5px] rounded-full bg-white/60"
                  />
                </div>
                {clampedProgress > 4 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4.5 h-4.5 rounded-full bg-white border-[1.75px] border-[#5227CC] inline-flex items-center justify-center shadow-[0_2px_0_rgba(196,182,244,0.85)]"
                    style={{ left: `${clampedProgress}%` }}
                  >
                    <StarFourIcon size={9} fill="#FFD426" stroke="#D99B00" />
                  </span>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </Tag>
  );
}
