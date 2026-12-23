import { useState, type ReactNode } from 'react';
import { OriasBadge, type OriasBadgeTone } from '../../AvatarTag/OriasBadge';
import { OriasButton, type OriasButtonVariant } from '../../Buttons/OriasButton';
import { OriasToggle } from '../../Buttons/OriasToggle';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import type { OriasDashboardTone } from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import {
  DashboardCloudCharm,
  ORIAS_DASHBOARD_SHELL,
  TactileClayMedallion,
} from './shared';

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
  {
    label: string;
    tone: OriasBadgeTone;
    live: boolean;
    circuitColor: string;
  }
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
 * OriasModuleCard — Clean Integration & Module Cartridge Card
 * Static Orias Prism module card with a sculpted icon socket, bouncy cloud
 * status badge perched cleanly on the top rim, toggle switch, and contact pins.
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
  const isEnabled = enabled ?? internalEnabled;
  const spec = DASHBOARD_TONE_SPEC[tone];

  const resolvedStatus: OriasModuleStatus | undefined =
    status ?? (toggleable ? (isEnabled ? 'connected' : 'inactive') : undefined);
  const statusSpec = resolvedStatus ? MODULE_STATUS_SPEC[resolvedStatus] : null;
  const isPowered = !toggleable || isEnabled;

  const handleToggle = (next: boolean) => {
    if (enabled === undefined) {
      setInternalEnabled(next);
    }
    onToggle?.(next);
  };

  return (
    <article
      data-testid={testId}
      data-enabled={toggleable ? (isEnabled ? 'true' : 'false') : undefined}
      className={`group relative rounded-[26px] p-[2px] ${className}`}
      style={{
        background: isPowered
          ? ORIAS_DASHBOARD_SHELL.rim
          : ORIAS_DASHBOARD_SHELL.dormantRim,
        boxShadow: isPowered
          ? ORIAS_DASHBOARD_SHELL.shadow
          : ORIAS_DASHBOARD_SHELL.dormantShadow,
      }}
    >
      {/* Unified Floating Cloud Status Badge Perched on Top Rim */}
      {statusSpec && (
        <div className="pointer-events-none absolute -top-5 right-5 z-20">
          <OriasBadge
            tone={statusSpec.tone}
            size="sm"
            live={statusSpec.live}
          >
            {statusLabel ?? statusSpec.label}
          </OriasBadge>
        </div>
      )}

      <div
        className="relative rounded-[24px] overflow-hidden h-full flex flex-col justify-between text-[#1A1429]"
        style={{
          background: isPowered
            ? ORIAS_DASHBOARD_SHELL.surfaceMelt
            : ORIAS_DASHBOARD_SHELL.dormantSurfaceMelt,
        }}
      >
        {/* Playful Mini Cloud & Pastel Circuit Beads Linking Icon Socket to Toggle */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 90"
          fill="none"
          className="pointer-events-none absolute top-0 inset-x-0 w-full h-[90px] opacity-90"
        >
          <DashboardCloudCharm
            x={112}
            y={8}
            scale={0.58}
            shade={isPowered ? '#E6DEFF' : '#EAEBF2'}
            stroke={isPowered ? '#CFC0F8' : '#D5DCE9'}
          />
          {toggleable && (
            <>
              <line
                x1="78"
                y1="46"
                x2="246"
                y2="46"
                stroke={isPowered ? '#CFC0F8' : '#D8DFEC'}
                strokeWidth="2.5"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
              <circle cx="128" cy="46" r="3.2" fill={isPowered ? '#FFD426' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.2" />
              <circle cx="172" cy="46" r="3.2" fill={isPowered ? '#7DC5FA' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.2" />
              <circle cx="212" cy="46" r="2.6" fill={isPowered ? '#BFAFF8' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.1" />
            </>
          )}
        </svg>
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
            {/* Chunky Toy Keycap Socket + Toggle Capsule Row */}
            <div className="relative z-10 px-5 pt-5 pb-2">
              <div className="relative z-10 flex items-center justify-between gap-3">
                <TactileClayMedallion
                  sizeClass="w-13 h-13 rounded-[17px]"
                  bg={isPowered ? ORIAS_DASHBOARD_SHELL.medallionBg : '#F1F4FA'}
                  border={isPowered ? ORIAS_DASHBOARD_SHELL.medallionBorder : '#D5DCE9'}
                  lipShadow={
                    isPowered
                      ? '0 5px 0 rgba(196, 182, 244, 0.8), inset 0 2px 0 rgba(255,255,255,0.96)'
                      : '0 4px 0 rgba(203, 213, 225, 0.7)'
                  }
                  sparkle={isPowered}
                  className={isPowered ? '' : 'grayscale opacity-75'}
                >
                  <OriasAnimatedIcon
                    iconId={iconId}
                    size={22}
                    variant="duotone-purple"
                    compact
                  />
                </TactileClayMedallion>

                {toggleable && (
                  <div className="shrink-0 flex items-center bg-white rounded-full px-2 py-1.5 border-[1.5px] border-[#DFD6F8] shadow-[0_3px_0_rgba(214,204,246,0.72)]">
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
            <div className="relative z-10 p-5 flex-1 flex flex-col justify-between gap-4">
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
                      className="font-mono text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#4A24B8] border border-[#E3DAFA] shadow-[0_2px_0_rgba(220,211,246,0.65)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Recessed Hardware Dock Footer with Gold Cartridge Contact Pins */}
            {(footer || metaLabel || actionLabel) && (
              <div
                className="relative z-10 px-5 py-3.5 border-t flex items-center justify-between gap-3 text-xs"
                style={{
                  background: ORIAS_DASHBOARD_SHELL.footerBg,
                  borderColor: ORIAS_DASHBOARD_SHELL.footerBorder,
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-5 flex items-end gap-1.5"
                >
                  {[0, 1, 2, 3].map((pin) => (
                    <span
                      key={pin}
                      className="w-3 h-[5px] rounded-t-[3px] border-t border-x"
                      style={{
                        background: isPowered
                          ? 'linear-gradient(180deg, #FFE46B 0%, #E5A800 100%)'
                          : '#E2E8F0',
                        borderColor: isPowered ? '#C48A06' : '#CBD5E1',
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
