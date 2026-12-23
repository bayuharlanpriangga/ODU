import { useState, type ReactNode } from 'react';
import { OriasBadge, type OriasBadgeTone } from '../../AvatarTag/OriasBadge';
import { OriasButton, type OriasButtonVariant } from '../../Buttons/OriasButton';
import { OriasToggle } from '../../Buttons/OriasToggle';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import type { OriasDashboardTone } from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import { SparkleBurstLayer } from './shared';

export type OriasModuleStatus = 'connected' | 'inactive' | 'warning' | 'beta';

export interface OriasModuleCardProps {
  /** Optional short category chip (omitted when clean single title is preferred) */
  category?: string;
  /** Module or integration name */
  title: string;
  /** Concise explanation of what this module does */
  description: string;
  /** Optional OriasAnimatedIcon ID inside sculpted medallion */
  iconId?: string;
  /** Accent palette (default `'ice'`) */
  tone?: OriasDashboardTone;
  /** Connection or operational status pill */
  status?: OriasModuleStatus;
  /** Optional custom status text overriding default label */
  statusLabel?: string;
  /** Optional interactive enable/disable toggle */
  toggleable?: boolean;
  /** Controlled enabled state for toggle */
  enabled?: boolean;
  /** Default enabled state when uncontrolled */
  defaultEnabled?: boolean;
  /** Fired when user toggles the module */
  onToggle?: (next: boolean) => void;
  /** Bottom-left live counter/stat string (e.g. `"12 Titik Akhir Aktif"`) */
  metaLabel?: string;
  /** Optional tags displayed neatly below description */
  tags?: readonly string[];
  /** Primary action button label (e.g. `"Kelola"`, `"Konfigurasi"`) */
  actionLabel?: string;
  /** Action button variant (default `'ice'`) */
  actionVariant?: OriasButtonVariant;
  /** Action button icon ID (default `'arrow-chamfer'`) */
  actionIconId?: string;
  /** Callback when action button is clicked */
  onAction?: () => void;
  /** Optional custom footer overriding meta + action row */
  footer?: ReactNode;
  /** Show Orias starlight loading skeleton */
  loading?: boolean;
  className?: string;
  testId?: string;
}

const MODULE_STATUS_SPEC: Record<
  OriasModuleStatus,
  { label: string; tone: OriasBadgeTone; live: boolean; circuitColor: string }
> = {
  connected: {
    label: 'Terhubung',
    tone: 'emerald',
    live: true,
    circuitColor: '#10B981',
  },
  inactive: {
    label: 'Nonaktif',
    tone: 'ice',
    live: false,
    circuitColor: '#CBD5E1',
  },
  warning: {
    label: 'Perlu Tinjau',
    tone: 'citrine',
    live: false,
    circuitColor: '#F59E0B',
  },
  beta: {
    label: 'Beta',
    tone: 'prism',
    live: false,
    circuitColor: '#7C5AF0',
  },
};

/**
 * OriasModuleCard — Arcane Rune Socket & Power-Up Cartridge
 * Features live SVG arcane circuit traces linking the OriasToggle power switch
 * directly into the sculpted 3D icon socket: toggling ON illuminates flowing
 * energy along the circuit traces and fires a sparkle power-up burst.
 */
export function OriasModuleCard({
  category,
  title,
  description,
  iconId = 'puzzle',
  tone = 'ice',
  status,
  statusLabel,
  toggleable = false,
  enabled,
  defaultEnabled = true,
  onToggle,
  metaLabel,
  tags,
  actionLabel,
  actionVariant = 'ice',
  actionIconId = 'arrow-chamfer',
  onAction,
  footer,
  loading = false,
  className = '',
  testId = 'orias-module-card',
}: OriasModuleCardProps) {
  const [internalEnabled, setInternalEnabled] = useState(defaultEnabled);
  const [powerBurst, setPowerBurst] = useState(0);
  const isEnabled = enabled ?? internalEnabled;
  const spec = DASHBOARD_TONE_SPEC[tone];

  const resolvedStatus: OriasModuleStatus | undefined =
    status ?? (toggleable ? (isEnabled ? 'connected' : 'inactive') : undefined);
  const statusSpec = resolvedStatus ? MODULE_STATUS_SPEC[resolvedStatus] : null;
  const isPowered = !toggleable || isEnabled;
  const circuitColor = isPowered
    ? statusSpec?.circuitColor ?? spec.solidColor
    : '#CBD5E1';

  const handleToggle = (next: boolean) => {
    if (enabled === undefined) {
      setInternalEnabled(next);
    }
    if (next) {
      setPowerBurst((k) => k + 1);
    }
    onToggle?.(next);
  };

  return (
    <article
      data-testid={testId}
      data-enabled={toggleable ? (isEnabled ? 'true' : 'false') : undefined}
      className={`group relative rounded-[24px] p-[1.5px] transition-all duration-300 hover:-translate-y-1 ${className}`}
      style={{
        background: isPowered
          ? spec.rim
          : 'linear-gradient(135deg, #DDE3EE 0%, #CFD8E8 100%)',
        boxShadow: isPowered
          ? '0 6px 0 rgba(82,39,204,0.09), 0 20px 40px -24px rgba(82,39,204,0.28)'
          : '0 4px 0 rgba(148,163,184,0.18)',
      }}
    >
      <SparkleBurstLayer burstKey={powerBurst} className="top-7 left-9" />

      {/* Floating Cloud/Status Badge Perched on the Top Rim */}
      {statusSpec && (
        <div className="pointer-events-none absolute -top-4 right-5 z-20">
          <OriasBadge
            shape="cloud"
            tone={statusSpec.tone}
            size="sm"
            live={statusSpec.live}
          >
            {statusLabel ?? statusSpec.label}
          </OriasBadge>
        </div>
      )}

      <div className="relative rounded-[22.5px] bg-white overflow-hidden h-full flex flex-col justify-between text-[#1A1429]">
        {loading ? (
          <div className="p-6 space-y-4" role="status" aria-label={`Memuat ${title}`}>
            <div className="flex items-start justify-between gap-3">
              <OriasSkeleton variant="rect" width={48} height={48} className="rounded-[14px]" />
              <OriasSkeleton variant="pill" width={68} height={24} />
            </div>
            <div className="space-y-2">
              <OriasSkeleton variant="rect" width="75%" height={20} />
              <OriasSkeleton variant="text" lines={2} />
            </div>
            <div className="pt-3 border-t border-[#E9ECF2] flex items-center justify-between">
              <OriasSkeleton variant="pill" width={110} height={16} />
              <OriasSkeleton variant="pill" width={86} height={32} />
            </div>
          </div>
        ) : (
          <>
            {/* Top Arcane Circuit Socket Stage */}
            <div
              className="relative px-5 pt-5 pb-4 border-b border-[#E9EEF7]"
              style={{
                background: isPowered
                  ? 'linear-gradient(135deg, #F8FAFF 0%, #FFFFFF 55%, #FFFDF5 100%)'
                  : '#F8F9FC',
              }}
            >
              {/* Flowing SVG Arcane Circuit Trace connecting Toggle -> Medallion */}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 56"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-5 top-5 h-[48px] w-[calc(100%-2.5rem)]"
              >
                {/* Dormant Base Trace */}
                <path
                  d="M 52 24 H 116 L 130 14 H 208"
                  fill="none"
                  stroke="#E3EAF6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 52 32 H 138 L 150 40 H 208"
                  fill="none"
                  stroke="#E3EAF6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Live Powered Flowing Energy Conduit */}
                {isPowered && (
                  <>
                    <path
                      d="M 52 24 H 116 L 130 14 H 208"
                      fill="none"
                      stroke={circuitColor}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="orias-dash-circuit-flow"
                    />
                    <circle cx="130" cy="14" r="3" fill="#FFD426" stroke={circuitColor} strokeWidth="1.2" />
                    <circle cx="150" cy="40" r="2.5" fill={circuitColor} opacity="0.7" />
                  </>
                )}
              </svg>

              <div className="relative z-10 flex items-center justify-between gap-3">
                {/* 3D Sculpted Socket Medallion */}
                <span
                  className={`shrink-0 w-12 h-12 rounded-[15px] border-[1.5px] inline-flex items-center justify-center transition-all duration-300 ${
                    isPowered
                      ? 'shadow-[0_4px_0_rgba(82,39,204,0.14),0_0_20px_-4px_rgba(73,166,242,0.5)]'
                      : 'grayscale opacity-75 bg-[#F1F4FA] border-[#D5DCE9]'
                  }`}
                  style={
                    isPowered
                      ? {
                          background: spec.medallionBg,
                          borderColor: spec.medallionBorder,
                        }
                      : undefined
                  }
                >
                  <OriasAnimatedIcon
                    iconId={iconId}
                    size={21}
                    variant={spec.iconVariant}
                    compact
                  />
                </span>

                {/* Power Toggle Socket (always aligned on circuit rail) */}
                {toggleable && (
                  <div className="shrink-0 flex items-center bg-white/95 rounded-full px-1.5 py-1 border border-[#E6EDF8] shadow-[0_2px_8px_-4px_rgba(26,20,41,0.1)]">
                    <OriasToggle
                      checked={isEnabled}
                      onChange={handleToggle}
                      ariaLabel={`Aktifkan modul ${title}`}
                      size="sm"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Clean Airy Body */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                {category && (
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#6F7894]">
                    {category}
                  </p>
                )}
                <h3 className="font-display text-lg font-extrabold text-[#1A1429] leading-snug">
                  {title}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#5A627A]">
                  {description}
                </p>
              </div>

              {tags && tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F4F7FC] text-[#47506B] border border-[#E3EAF6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Recessed Hardware Dock Footer with Gold Cartridge Contact Pins */}
            {(footer || metaLabel || actionLabel) && (
              <div className="relative px-5 py-3.5 bg-[#F8FAFE] border-t border-[#E6EDF8] flex items-center justify-between gap-3 text-xs">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-5 flex items-end gap-1 opacity-75"
                >
                  {[0, 1, 2, 3].map((pin) => (
                    <span
                      key={pin}
                      className="w-2.5 h-[3px] rounded-t-[2px]"
                      style={{
                        background: isPowered ? '#EAB308' : '#CBD5E1',
                      }}
                    />
                  ))}
                </span>
                {footer ?? (
                  <>
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          background: isPowered ? spec.solidColor : '#94A3B8',
                        }}
                      />
                      <span
                        className="font-mono font-bold tabular-nums truncate"
                        style={{
                          color: isPowered ? spec.textColor : '#64748B',
                        }}
                      >
                        {metaLabel ?? ''}
                      </span>
                    </span>
                    {actionLabel && (
                      <OriasButton
                        variant={actionVariant}
                        size="sm"
                        iconId={actionIconId}
                        onClick={onAction}
                      >
                        <span>{actionLabel}</span>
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
