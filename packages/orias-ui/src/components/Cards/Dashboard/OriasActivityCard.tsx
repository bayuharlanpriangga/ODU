import type { ReactNode } from 'react';
import { OriasAvatar } from '../../AvatarTag/OriasAvatar';
import { OriasBadge, type OriasBadgeTone } from '../../AvatarTag/OriasBadge';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import type { OriasDashboardTone } from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import {
  DashboardCloudCharm,
  ORIAS_DASHBOARD_SHELL,
  TactileClayMedallion,
} from './shared';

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
        {/* Playful Storybook Chime & Mini Cloud in Top Sky */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 80"
          fill="none"
          className="pointer-events-none absolute top-0 right-0 h-[80px] w-[300px] opacity-90"
        >
          <path
            d="M 40 52 Q 150 18 280 42"
            stroke="#B6DAFB"
            strokeWidth="1.25"
            strokeDasharray="3.5 5.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <DashboardCloudCharm x={144} y={10} scale={0.64} shade="#DDF0FF" stroke="#B6DAFB" />
          <path
            d="M 122 22 Q 123.2 26 127 27.2 Q 123.2 28.4 122 32.2 Q 120.8 28.4 117 27.2 Q 120.8 26 122 22 Z"
            fill="#FFD426"
            stroke="#D99B00"
            strokeWidth="0.7"
          />
        </svg>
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
                  <TactileClayMedallion sizeClass="w-10 h-10 rounded-full" sparkle>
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
                  <span className="font-mono text-[11px] font-extrabold tabular-nums px-3 py-1 rounded-full bg-white border-[1.5px] border-[#DFD6F8] text-[#5227CC] shadow-[0_2.5px_0_rgba(214,204,246,0.72)]">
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
                      className="pointer-events-none absolute left-[16px] top-4 bottom-6 w-[3px] rounded-full border-l-[3px] border-dotted border-[#C4B5FD]"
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
                                className="relative w-9 h-9 rounded-full border-[2px] border-white inline-flex items-center justify-center shadow-[0_3.5px_0_rgba(196,182,244,0.78),0_6px_14px_-4px_rgba(82,39,204,0.28)]"
                                style={{ background: ORB_GRADIENT[itemTone] }}
                              >
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute top-1 left-2 h-1.5 w-3 rounded-full bg-white/55"
                                />
                                <OriasAnimatedIcon
                                  iconId={item.iconId ?? 'spark-prism'}
                                  size={14}
                                  variant="inverse"
                                  compact
                                />
                              </span>
                            )}
                          </div>

                          {/* Cozy Tactile Speech-Bubble Event Card */}
                          <div className="relative min-w-0 flex-1 rounded-[18px] border-[1.5px] border-[#E6DFFA] bg-white px-4 py-3 shadow-[0_3.5px_0_rgba(220,211,246,0.68)] transition-colors duration-150 group-hover/row:border-[#B9A7F5] group-hover/row:bg-[#FCFaff]">
                            {/* Cute Speech-Bubble Pointer Ear */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -left-[6.5px] top-4 h-3 w-3 rotate-45 rounded-[2px] border-l-[1.5px] border-b-[1.5px] border-[#E6DFFA] bg-white group-hover/row:border-[#B9A7F5] group-hover/row:bg-[#FCFaff]"
                            />
                            <div className="flex items-start justify-between gap-3">
                              <p className="text-sm font-bold text-[#1A1429] leading-snug">
                                {item.title}
                              </p>
                              {item.meta && (
                                <span
                                  className="shrink-0 font-mono text-xs font-extrabold tabular-nums px-2.5 py-0.5 rounded-full border shadow-[0_1.5px_0_rgba(218,208,246,0.6)]"
                                  style={{
                                    background: spec.softBg,
                                    borderColor: spec.medallionBorder,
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
                              <span className="inline-flex items-center rounded-full bg-[#F6F3FF] border border-[#E8E1FA] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#6E678A]">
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
