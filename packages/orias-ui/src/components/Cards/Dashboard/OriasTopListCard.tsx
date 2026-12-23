import type { ReactNode } from 'react';
import { OriasAvatar } from '../../AvatarTag/OriasAvatar';
import { OriasBadge } from '../../AvatarTag/OriasBadge';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import {
  computeTopListBarWidth,
  type OriasDashboardTone,
} from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import { ORIAS_DASHBOARD_SHELL, StarFourIcon } from './shared';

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
 * ambient prism sheen, unified single badge silhouette per card, generous value
 * spacing, and star-tipped proportional energy rails.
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
  const maxValue = items.reduce(
    (max, item) => (item.value > max ? item.value : max),
    0,
  );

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
            {/* Seamless Orias Prism Header (No Rigid Divider) */}
            <div className="relative z-10 px-6 pt-5 pb-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {iconId && (
                  <span
                    className="shrink-0 w-10 h-10 rounded-[13px] border inline-flex items-center justify-center shadow-[0_3px_0_rgba(82,39,204,0.14)]"
                    style={{
                      background: ORIAS_DASHBOARD_SHELL.medallionBg,
                      borderColor: ORIAS_DASHBOARD_SHELL.medallionBorder,
                    }}
                  >
                    <OriasAnimatedIcon
                      iconId={iconId}
                      size={19}
                      variant="duotone-purple"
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
            <div className="relative z-10 p-4 sm:p-5 flex-1">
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

                          <div className="shrink-0 flex items-center gap-3.5">
                            {item.delta && (
                              <OriasBadge tone={deltaTone} size="sm">
                                {item.delta}
                              </OriasBadge>
                            )}
                            <span className="font-display text-sm font-extrabold tabular-nums text-[#1A1429] whitespace-nowrap">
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
                      ? 'relative overflow-hidden rounded-[17px] p-4 border-[1.5px] border-[#C4B5FD] bg-gradient-to-r from-[#F7F3FF] via-[#F9FAFF] to-[#FFFDF4] shadow-[0_4px_0_rgba(124,90,240,0.14)]'
                      : 'relative rounded-[14px] p-3.5 border border-[#ECEFF6] bg-[#FAFBFD] hover:border-[#D4C5FC] hover:bg-[#FAF8FF]';

                    return (
                      <li key={item.id}>
                        {onItemClick ? (
                          <button
                            type="button"
                            onClick={() => onItemClick(item, rank)}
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
              <div
                className="px-6 py-3 border-t text-xs text-[#646E8A]"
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
