import type { ReactNode } from 'react';
import { OriasAvatar } from '../../AvatarTag/OriasAvatar';
import { OriasBadge, type OriasBadgeTone } from '../../AvatarTag/OriasBadge';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import type { OriasDashboardTone } from '../../../lib/utils/Cards/dashboard';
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
  /** Show live indicator badge next to header */
  liveLabel?: string;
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
 * OriasActivityCard — Clean Constellation Activity Feed
 * Static Orias Prism activity ledger with vertical constellation conduit,
 * actor orbs, and bouncy cloud status badges.
 */
export function OriasActivityCard({
  title,
  eyebrow,
  liveLabel,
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
                      <OriasBadge tone="emerald" size="sm" live>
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
                      className="pointer-events-none absolute left-[15.5px] top-4 bottom-6 w-[3px] rounded-full"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(82,39,204,0.26) 0%, rgba(73,166,242,0.34) 55%, rgba(255,212,38,0.28) 100%)',
                      }}
                    />
                  )}

                  <ul className="relative space-y-3">
                    {items.map((item, idx) => {
                      const itemTone = item.tone ?? 'ice';
                      const spec = DASHBOARD_TONE_SPEC[itemTone];
                      const isNewest = idx === 0;

                      const bubbleContent = (
                        <div className="relative flex items-start gap-3.5">
                          <div className="relative z-10 shrink-0 mt-1">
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
