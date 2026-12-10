import type { ReactNode } from 'react';
import { OriasBadge } from '../AvatarTag/OriasBadge';
import { OriasSparkline } from '../Charts/OriasSparkline';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { useOriasSize, type OriasGlobalSize } from '../../lib/context/OriasProvider';
import type { OriasChartTone } from '../../lib/utils/Charts/base';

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
  /** Optional click handler for interactive drill-down */
  onClick?: () => void;
  /** Size scale (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  className?: string;
  testId?: string;
}

const STAT_TONE_SPEC: Record<
  OriasStatTone,
  {
    rim: string;
    glowBg: string;
    medallionBg: string;
    medallionBorder: string;
    sparkTone: OriasChartTone;
    barGradient: string;
    iconVariant: 'duotone-purple' | 'duotone-ice' | 'citrine-accent';
  }
> = {
  prism: {
    rim: 'linear-gradient(135deg, rgba(82,39,204,0.34), rgba(73,166,242,0.45), rgba(255,212,38,0.52))',
    glowBg: 'radial-gradient(circle at 92% 10%, rgba(82,39,204,0.11), transparent 56%)',
    medallionBg: 'linear-gradient(135deg, #F3EEFF 0%, #EBF6FF 100%)',
    medallionBorder: '#D4C5FC',
    sparkTone: 'amethyst',
    barGradient: 'linear-gradient(90deg, #5227CC 0%, #49A6F2 65%, #FFD426 100%)',
    iconVariant: 'duotone-purple',
  },
  ice: {
    rim: 'linear-gradient(135deg, rgba(73,166,242,0.52), rgba(147,210,255,0.6), rgba(82,39,204,0.32))',
    glowBg: 'radial-gradient(circle at 92% 10%, rgba(73,166,242,0.14), transparent 56%)',
    medallionBg: 'linear-gradient(135deg, #E8F6FF 0%, #F4F9FF 100%)',
    medallionBorder: '#A3D8FF',
    sparkTone: 'ice',
    barGradient: 'linear-gradient(90deg, #2563EB 0%, #49A6F2 55%, #93D2FF 100%)',
    iconVariant: 'duotone-ice',
  },
  citrine: {
    rim: 'linear-gradient(135deg, rgba(255,212,38,0.68), rgba(245,158,11,0.48), rgba(82,39,204,0.3))',
    glowBg: 'radial-gradient(circle at 92% 10%, rgba(255,212,38,0.18), transparent 56%)',
    medallionBg: 'linear-gradient(135deg, #FFFBE0 0%, #FFF3B0 100%)',
    medallionBorder: '#F5CE42',
    sparkTone: 'citrine',
    barGradient: 'linear-gradient(90deg, #F59E0B 0%, #FFD426 65%, #FFF199 100%)',
    iconVariant: 'citrine-accent',
  },
  emerald: {
    rim: 'linear-gradient(135deg, rgba(16,185,129,0.48), rgba(73,166,242,0.42), rgba(255,212,38,0.45))',
    glowBg: 'radial-gradient(circle at 92% 10%, rgba(16,185,129,0.13), transparent 56%)',
    medallionBg: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
    medallionBorder: '#6EE7B7',
    sparkTone: 'ice',
    barGradient: 'linear-gradient(90deg, #059669 0%, #10B981 60%, #49A6F2 100%)',
    iconVariant: 'duotone-ice',
  },
  rose: {
    rim: 'linear-gradient(135deg, rgba(244,63,94,0.46), rgba(82,39,204,0.35), rgba(255,212,38,0.45))',
    glowBg: 'radial-gradient(circle at 92% 10%, rgba(244,63,94,0.12), transparent 56%)',
    medallionBg: 'linear-gradient(135deg, #FFF1F5 0%, #FFE4EC 100%)',
    medallionBorder: '#FDA4AF',
    sparkTone: 'amethyst',
    barGradient: 'linear-gradient(90deg, #E11D48 0%, #FB7185 60%, #FFD426 100%)',
    iconVariant: 'duotone-purple',
  },
};

/**
 * OriasStatCard — Enchanted Telemetry KPI Plaque
 * Ready-to-use metric card combining sculpted jewel icon medallion, tabular metric value,
 * Cloud-shaped trend indicator, built-in `OriasSparkline`, and luminous progress rail.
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
  onClick,
  size: rawSize,
  className = '',
  testId = 'orias-stat-card',
}: OriasStatCardProps) {
  const size = useOriasSize(rawSize);
  const spec = STAT_TONE_SPEC[tone];

  const pad = size === 'lg' ? 'p-5' : size === 'md' ? 'p-4' : 'p-3.5';
  const valueText = size === 'lg' ? 'text-2xl sm:text-3xl' : size === 'md' ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl';
  const medallionBox = size === 'lg' ? 'w-11 h-11 rounded-[14px]' : size === 'md' ? 'w-10 h-10 rounded-[13px]' : 'w-9 h-9 rounded-[11px]';

  const trendTone =
    trend?.direction === 'up'
      ? 'emerald'
      : trend?.direction === 'down'
        ? 'rose'
        : 'ice';
  const trendArrow =
    trend?.direction === 'up' ? '↗' : trend?.direction === 'down' ? '↘' : '→';

  const clampedProgress =
    progress !== undefined ? Math.max(0, Math.min(100, progress)) : undefined;

  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      data-testid={testId}
      data-tone={tone}
      className={`group relative block w-full text-left rounded-[18px] p-[1.5px] transition-all duration-200 hover:-translate-y-1 shadow-[0_4px_0_rgba(82,39,204,0.08),0_14px_28px_-18px_rgba(82,39,204,0.24)] hover:shadow-[0_7px_0_rgba(147,210,255,0.45),0_20px_36px_-16px_rgba(82,39,204,0.3)] ${
        onClick ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/40' : ''
      } ${className}`}
      style={{ background: spec.rim }}
    >
      {/* Twinkling Citrine Corner Sparkle on Hover */}
      <svg
        width="14"
        height="14"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -right-1.5 z-10 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"
      >
        <path
          d="M9 1L11.2 6.8L17 9L11.2 11.2L9 17L6.8 11.2L1 9L6.8 6.8L9 1Z"
          fill="#FFD426"
          stroke="#1A1429"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>

      <div
        className={`relative rounded-[16.5px] bg-white overflow-hidden h-full flex flex-col justify-between gap-3 ${pad}`}
        style={{ backgroundImage: spec.glowBg }}
      >
        {/* Top Row: Label + Icon Medallion */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#5A627A] truncate">
              {label}
            </p>
            <p className={`mt-1.5 font-display font-extrabold tabular-nums tracking-tight text-[#1A1429] leading-none ${valueText}`}>
              {value}
            </p>
          </div>

          {(icon || iconId) && (
            <span
              className={`shrink-0 inline-flex items-center justify-center border shadow-[0_2px_0_rgba(82,39,204,0.1)] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 ${medallionBox}`}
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

        {/* Middle/Bottom Row: Trend Cloud Badge + Mini Sparkline */}
        {(trend || (sparkline && sparkline.length > 1) || caption) && (
          <div className="flex items-end justify-between gap-3 pt-1">
            <div className="flex flex-col items-start gap-1 min-w-0">
              {trend && (
                <OriasBadge shape="cloud" tone={trendTone} size="sm">
                  {trendArrow} {trend.value}
                </OriasBadge>
              )}
              {(trend?.label || caption) && (
                <span className="text-[11px] font-medium text-[#6F7894] truncate max-w-full">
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

        {/* Optional Luminous Progress Beam */}
        {clampedProgress !== undefined && (
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-full bg-[#EDF2FA] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${clampedProgress}%`,
                  background: spec.barGradient,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </Tag>
  );
}
