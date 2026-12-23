import { useState, type ReactNode } from 'react';
import { OriasAvatar } from '../../AvatarTag/OriasAvatar';
import { OriasBadge } from '../../AvatarTag/OriasBadge';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import {
  computeTopListBarWidth,
  type OriasDashboardTone,
} from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import { SparkleBurstLayer, StarFourIcon } from './shared';

export interface OriasTopListItem {
  id: string;
  label: string;
  subtitle?: string;
  /** Numeric value used to scale the proportional bar */
  value: number;
  /** Formatted display value (e.g. `"Rp 84,2 jt"`, `"1.420 terjual"`) */
  formattedValue?: string;
  /** Optional delta pill (e.g. `"+18%"`) */
  delta?: string;
  deltaDirection?: 'up' | 'down' | 'neutral';
  /** Optional OriasAnimatedIcon ID for the row */
  iconId?: string;
  /** Optional avatar display (person/brand name or image URL) */
  avatarName?: string;
  avatarSrc?: string;
  /** Optional bar tone override */
  tone?: OriasDashboardTone;
}

export interface OriasTopListCardProps {
  /** Card heading (e.g. `"Produk Terlaris"`, `"Kontributor Terbaik"`) */
  title: string;
  /** Optional eyebrow (omitted by default for clean typography) */
  eyebrow?: string;
  /** Optional concise subtitle */
  subtitle?: string;
  /** Optional header icon medallion */
  iconId?: string;
  /** Ranked items to display */
  items: readonly OriasTopListItem[];
  /** Show numeric rank badges `#1`, `#2`, `#3` (default `true`) */
  showRank?: boolean;
  /** Default tone for progress bars (default `'prism'`) */
  tone?: OriasDashboardTone;
  /** Optional right-hand header slot */
  headerAction?: ReactNode;
  /** Optional footer slot */
  footer?: ReactNode;
  /** Click callback for drill-down on any item */
  onItemClick?: (item: OriasTopListItem, rank: number) => void;
  /** Show Orias starlight loading skeleton */
  loading?: boolean;
  /** Empty state text */
  emptyText?: string;
  className?: string;
  testId?: string;
}

function RankCrest({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <span
        aria-label="Peringkat 1"
        className="relative shrink-0 w-9 h-9 rounded-[12px] inline-flex items-center justify-center font-display text-xs font-black text-[#6E4900] border-[1.5px] border-[#EAB308] shadow-[0_3px_0_rgba(234,179,8,0.34)]"
        style={{
          background: 'linear-gradient(145deg, #FFFEE8 0%, #FFD426 100%)',
        }}
      >
        #1
        <span className="pointer-events-none absolute -top-1.5 -right-1.5">
          <StarFourIcon size={11} fill="#FFD426" stroke="#8A5E00" />
        </span>
      </span>
    );
  }
  if (rank === 2) {
    return (
      <span
        aria-label="Peringkat 2"
        className="shrink-0 w-7 h-7 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-extrabold text-[#0A549E] border border-[#93D2FF]"
        style={{
          background: 'linear-gradient(145deg, #F0F9FF 0%, #D6EEFF 100%)',
        }}
      >
        2
      </span>
    );
  }
  if (rank === 3) {
    return (
      <span
        aria-label="Peringkat 3"
        className="shrink-0 w-7 h-7 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-extrabold text-[#5227CC] border border-[#D4C5FC]"
        style={{
          background: 'linear-gradient(145deg, #F5F1FF 0%, #E7DDFF 100%)',
        }}
      >
        3
      </span>
    );
  }
  return (
    <span
      aria-label={`Peringkat ${rank}`}
      className="shrink-0 w-7 h-7 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-bold text-[#646E8A] bg-[#F2F5FB] border border-[#E2E8F4]"
    >
      {rank}
    </span>
  );
}

/**
 * OriasTopListCard — Gilded Astral Podium & Starlight Ledger
 * Highlights the #1 champion in an illuminated Citrine-rimmed podium stage with
 * ambient prism sheen and star-tipped proportional energy rails.
 */
export function OriasTopListCard({
  title,
  eyebrow,
  subtitle,
  iconId = 'trophy',
  items,
  showRank = true,
  tone = 'prism',
  headerAction,
  footer,
  onItemClick,
  loading = false,
  emptyText = 'Belum ada item peringkat untuk ditampilkan.',
  className = '',
  testId = 'orias-top-list-card',
}: OriasTopListCardProps) {
  const [burstKey, setBurstKey] = useState(0);
  const maxValue = items.reduce(
    (max, item) => (item.value > max ? item.value : max),
    0,
  );

  return (
    <article
      data-testid={testId}
      className={`relative rounded-[24px] p-[1.5px] shadow-[0_6px_0_rgba(234,179,8,0.16),0_22px_44px_-28px_rgba(122,84,0,0.26)] ${className}`}
      style={{
        background:
          'linear-gradient(140deg, rgba(255,212,38,0.72), rgba(245,158,11,0.42), rgba(124,90,240,0.34))',
      }}
    >
      <div className="relative rounded-[22.5px] bg-white overflow-hidden h-full flex flex-col justify-between text-[#1A1429]">
        {/* Domain-Matched Sunlit Trophy Rays & Podium Steps */}
        <svg
          aria-hidden="true"
          width="160"
          height="92"
          viewBox="0 0 160 92"
          fill="none"
          className="pointer-events-none absolute top-0 right-0 z-0 opacity-50"
        >
          <path d="M126 16L94 0M126 16L114 0M126 16L144 0M126 16L160 12M126 16L160 36" stroke="#F5CE42" strokeWidth="1.2" strokeLinecap="round" />
          <rect x="114" y="42" width="12" height="22" rx="3" fill="#FFF2B2" opacity="0.8" />
          <rect x="129" y="34" width="12" height="30" rx="3" fill="#FFE270" opacity="0.85" />
          <rect x="144" y="48" width="12" height="16" rx="3" fill="#F1ECFF" opacity="0.85" />
        </svg>
        <SparkleBurstLayer burstKey={burstKey} className="top-6 right-8" />

        {loading ? (
          <div className="p-6 space-y-4" role="status" aria-label={`Memuat ${title}`}>
            <div className="flex items-center justify-between gap-3">
              <OriasSkeleton variant="rect" width={180} height={22} />
              <OriasSkeleton variant="pill" width={68} height={22} />
            </div>
            <OriasSkeleton variant="rect" width="100%" height={84} />
            {[0, 1, 2].map((i) => (
              <OriasSkeleton key={i} variant="rect" width="100%" height={54} />
            ))}
          </div>
        ) : (
          <>
            {/* Warm Golden-Ivory Header */}
            <div
              className="px-6 py-4 border-b border-[#F2E7BE] flex items-center justify-between gap-3"
              style={{
                background:
                  'linear-gradient(125deg, #FFFCE8 0%, #FFFFFF 60%, #F7F4FF 100%)',
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                {iconId && (
                  <span
                    className="shrink-0 w-10 h-10 rounded-[13px] border border-[#F5CE42] inline-flex items-center justify-center shadow-[0_3px_0_rgba(245,158,11,0.2)]"
                    style={{
                      background:
                        'linear-gradient(145deg, #FFFDE0 0%, #FFF0A6 100%)',
                    }}
                  >
                    <OriasAnimatedIcon
                      iconId={iconId}
                      size={19}
                      variant="citrine-accent"
                      compact
                    />
                  </span>
                )}
                <div className="min-w-0">
                  {eyebrow && (
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#9A6B00] truncate">
                      {eyebrow}
                    </p>
                  )}
                  <h3 className="font-display text-lg font-extrabold text-[#1A1429] truncate">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="text-xs text-[#6F7894] truncate">{subtitle}</p>
                  )}
                </div>
              </div>
              {headerAction && <div className="shrink-0">{headerAction}</div>}
            </div>

            {/* Podium #1 + Clean Runner-Up Ledger */}
            <div className="p-4 sm:p-5 flex-1">
              {items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#E8DCA8] bg-[#FFFDF7] p-5 text-center text-xs text-[#6F7894]">
                  {emptyText}
                </div>
              ) : (
                <ol className="space-y-2.5">
                  {items.map((item, idx) => {
                    const rank = idx + 1;
                    const isChampion = rank === 1 && showRank;
                    const barWidth = computeTopListBarWidth(item.value, maxValue);
                    const itemTone = item.tone ?? tone;
                    const spec = DASHBOARD_TONE_SPEC[itemTone];
                    const deltaTone =
                      item.deltaDirection === 'up'
                        ? 'emerald'
                        : item.deltaDirection === 'down'
                          ? 'rose'
                          : 'ice';

                    const rowContent = (
                      <>
                        {isChampion && (
                          <span
                            aria-hidden="true"
                            className="orias-dash-sheen-ambient pointer-events-none absolute inset-y-0 left-0 w-1/3"
                            style={{
                              background:
                                'linear-gradient(90deg, transparent, rgba(255,255,255,0.72), transparent)',
                            }}
                          />
                        )}

                        <div className="relative z-10 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            {showRank && <RankCrest rank={rank} />}
                            {(item.avatarName || item.avatarSrc) && (
                              <OriasAvatar
                                name={item.avatarName}
                                src={item.avatarSrc}
                                size={isChampion ? 'sm' : 'xs'}
                                ring={isChampion}
                              />
                            )}
                            {!item.avatarName && !item.avatarSrc && item.iconId && (
                              <span
                                className="shrink-0 w-8 h-8 rounded-[10px] border inline-flex items-center justify-center"
                                style={{
                                  background: spec.medallionBg,
                                  borderColor: spec.medallionBorder,
                                }}
                              >
                                <OriasAnimatedIcon
                                  iconId={item.iconId}
                                  size={15}
                                  variant={spec.iconVariant}
                                  compact
                                />
                              </span>
                            )}
                            <div className="min-w-0">
                              <p
                                className={`text-[#1A1429] truncate ${
                                  isChampion
                                    ? 'text-sm sm:text-[15px] font-extrabold'
                                    : 'text-sm font-semibold'
                                }`}
                              >
                                {item.label}
                              </p>
                              {item.subtitle && (
                                <p className="text-[11.5px] text-[#6F7894] truncate">
                                  {item.subtitle}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="shrink-0 flex items-center gap-2">
                            {item.delta && (
                              <OriasBadge shape="cloud" tone={deltaTone} size="sm">
                                {item.delta}
                              </OriasBadge>
                            )}
                            <span className="font-display text-sm font-extrabold tabular-nums text-[#1A1429]">
                              {item.formattedValue ??
                                item.value.toLocaleString('id-ID')}
                            </span>
                          </div>
                        </div>

                        {/* Star-Tipped Energy Bar */}
                        <div className="relative z-10 mt-3 flex items-center gap-2.5">
                          <div className="relative h-2 flex-1 rounded-full bg-white/95 border border-[#E6ECF7]">
                            <div
                              className="h-full rounded-full transition-all duration-500 ease-out"
                              style={{
                                width: `${barWidth}%`,
                                background: isChampion
                                  ? 'linear-gradient(90deg, #F59E0B 0%, #FFD426 55%, #5227CC 100%)'
                                  : spec.barGradient,
                              }}
                            />
                            {barWidth > 6 && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-500"
                                style={{ left: `${barWidth}%` }}
                              >
                                <StarFourIcon
                                  size={isChampion ? 12 : 9}
                                  fill={isChampion ? '#FFD426' : spec.solidColor}
                                />
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[10.5px] font-bold tabular-nums text-[#7A84A0] w-8 text-right">
                            {Math.round(barWidth)}%
                          </span>
                        </div>
                      </>
                    );

                    const cardSurface = isChampion
                      ? 'relative overflow-hidden rounded-[17px] p-4 border-[1.5px] border-[#F5CE42] bg-gradient-to-r from-[#FFFDF0] via-[#FFF9DC]/75 to-[#F9F6FF] shadow-[0_4px_0_rgba(245,158,11,0.18)]'
                      : 'relative rounded-[14px] p-3.5 border border-[#ECEFF6] bg-[#FAFBFD] hover:border-[#CFE0FA] hover:bg-[#F7FAFF]';

                    return (
                      <li key={item.id}>
                        {onItemClick ? (
                          <button
                            type="button"
                            onClick={() => {
                              setBurstKey((k) => k + 1);
                              onItemClick(item, rank);
                            }}
                            className={`w-full text-left transition-all duration-150 cursor-pointer hover:translate-x-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227CC]/35 ${cardSurface}`}
                          >
                            {rowContent}
                          </button>
                        ) : (
                          <div className={cardSurface}>{rowContent}</div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>

            {footer && (
              <div className="px-6 py-3 bg-[#FFFDF7] border-t border-[#F3E7B8] text-xs text-[#646E8A]">
                {footer}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
