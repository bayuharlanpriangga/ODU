import { useId, type ReactNode } from 'react';
import { OriasBadge } from '../../AvatarTag/OriasBadge';
import { OriasButton } from '../../Buttons/OriasButton';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import {
  resolveQuotaMetrics,
  type OriasQuotaStatus,
} from '../../../lib/utils/Cards/dashboard';
import {
  DashboardCloudCharm,
  ORIAS_DASHBOARD_SHELL,
  StarFourIcon,
} from './shared';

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
 * OriasQuotaCard — Clean Orbital Crystal Capacitor Card
 * Static Orias Prism quota monitor with an orbital progress dial, bouncy cloud
 * status badge, and 10 faceted diamond energy cells.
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
      className={`group relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: ORIAS_DASHBOARD_SHELL.rim,
        boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
      }}
    >
      <div
        className="relative rounded-[24px] overflow-hidden h-full flex flex-col justify-between"
        style={{ background: ORIAS_DASHBOARD_SHELL.surfaceMelt }}
      >
        {/* Playful Battery Sparkle & Floating Mini Cloud in Top Sky */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 92"
          fill="none"
          className="pointer-events-none absolute top-0 right-0 h-[92px] w-[260px] opacity-90"
        >
          <DashboardCloudCharm x={164} y={42} scale={0.68} shade="#E6DEFF" stroke="#CFC0F8" />
          {/* Cute Glossy Energy Lightning Charm */}
          <g transform="translate(232 42)">
            <path
              d="M 11 1 L 3 13 H 9.5 L 7 23 L 17 10 H 10.5 L 11 1 Z"
              fill="#FFF3BF"
              stroke="#D99B00"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
          </g>
          <circle cx={150} cy={52} r="2.2" fill="#8ED0FF" />
        </svg>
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
                    />

                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="#FFFFFF"
                      stroke="#EAE4FA"
                      strokeWidth="9"
                    />

                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="none"
                      stroke={`url(#quota-ring-${uid})`}
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      transform={`rotate(-90 ${cx} ${cy})`}
                      className="transition-all duration-300 ease-out"
                    />

                    {percent > 0 && (
                      <g>
                        <circle
                          cx={orbX}
                          cy={orbY}
                          r="7"
                          fill="#FFFFFF"
                          stroke={styleSpec.ringStart}
                          strokeWidth="2.2"
                        />
                        <circle
                          cx={orbX}
                          cy={orbY}
                          r="3.2"
                          fill="#FFD426"
                        />
                      </g>
                    )}

                    {status === 'critical' && (
                      <g>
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

              {/* Chunky 3D Glossy Candy Energy Cells */}
              <div className="rounded-[18px] bg-white/95 border-[1.5px] border-[#E4DCFA] p-3 shadow-[0_3.5px_0_rgba(218,208,246,0.7)]">
                <div className="mb-2 flex items-center justify-between text-[10px] font-mono font-extrabold uppercase tracking-wider text-[#6F6A8A]">
                  <span className="inline-flex items-center gap-1.5">
                    <StarFourIcon size={10} fill="#FFD426" stroke="#D99B00" />
                    <span>Sel Energi</span>
                  </span>
                  <span className="tabular-nums">{filledCells}/{CELL_COUNT}</span>
                </div>
                <div className="grid grid-cols-10 gap-1.5" aria-hidden="true">
                  {Array.from({ length: CELL_COUNT }).map((_, idx) => {
                    const active = idx < filledCells;
                    return (
                      <span
                        key={idx}
                        className="relative h-5 rounded-[7px] border transition-colors duration-200 overflow-hidden"
                        style={{
                          background: active ? styleSpec.cellFill : '#F3F0FC',
                          borderColor: active ? 'rgba(255,255,255,0.55)' : '#E4DCFA',
                          boxShadow: active
                            ? '0 2.5px 0 rgba(82,39,204,0.18), inset 0 1.5px 0 rgba(255,255,255,0.68)'
                            : 'inset 0 1.5px 2px rgba(82,39,204,0.08)',
                        }}
                      >
                        {active && (
                          <span className="absolute top-[2px] left-[3px] right-[3px] h-[3px] rounded-full bg-white/55" />
                        )}
                      </span>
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
