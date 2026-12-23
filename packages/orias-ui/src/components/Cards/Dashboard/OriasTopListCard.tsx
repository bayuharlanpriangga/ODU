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
import {
  DashboardCloudCharm,
  ORIAS_DASHBOARD_SHELL,
  StarFourIcon,
  TactileClayMedallion,
} from './shared';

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
        className="relative shrink-0 w-10 h-10 rounded-[14px] inline-flex items-center justify-center font-display text-xs font-black text-[#6E4900] border-[2px] border-[#EAB308] shadow-[0_4px_0_rgba(217,155,0,0.45),inset_0_2px_0_rgba(255,255,255,0.92)]"
        style={{
          background: 'linear-gradient(155deg, #FFFEE8 0%, #FFE46B 55%, #FFD426 100%)',
        }}
      >
        {/* Cute 3D Mini Sovereign Crown Perched on Top of #1 Coin */}
        <svg
          aria-hidden="true"
          width="22"
          height="14"
          viewBox="0 0 22 14"
          fill="none"
          className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 drop-shadow-[0_2px_2px_rgba(180,120,0,0.3)]"
        >
          <path
            d="M 2.5 12 L 1.5 4.5 L 6.8 7.5 L 11 2 L 15.2 7.5 L 20.5 4.5 L 19.5 12 Z"
            fill="#FFD426"
            stroke="#C48A06"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <circle cx="11" cy="2" r="1.6" fill="#FFFFFF" stroke="#C48A06" strokeWidth="0.9" />
          <circle cx="1.8" cy="4.2" r="1.2" fill="#FFF3BF" stroke="#C48A06" strokeWidth="0.8" />
          <circle cx="20.2" cy="4.2" r="1.2" fill="#FFF3BF" stroke="#C48A06" strokeWidth="0.8" />
        </svg>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 left-2 h-1.5 w-3.5 rounded-full bg-white/85"
        />
        #1
      </span>
    );
  }
  if (rank === 2) {
    return (
      <span
        aria-label="Peringkat 2"
        className="shrink-0 w-8 h-8 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-extrabold text-[#0A549E] border-[1.75px] border-[#8AD0FF] shadow-[0_3px_0_rgba(147,210,255,0.65),inset_0_1.5px_0_#FFFFFF]"
        style={{
          background: 'linear-gradient(145deg, #FFFFFF 0%, #D6EEFF 100%)',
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
        className="shrink-0 w-8 h-8 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-extrabold text-[#5227CC] border-[1.75px] border-[#CFC0F8] shadow-[0_3px_0_rgba(196,182,244,0.7),inset_0_1.5px_0_#FFFFFF]"
        style={{
          background: 'linear-gradient(145deg, #FFFFFF 0%, #E7DDFF 100%)',
        }}
      >
        3
      </span>
    );
  }
  return (
    <span
      aria-label={`Peringkat ${rank}`}
      className="shrink-0 w-8 h-8 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-bold text-[#646E8A] bg-white border-[1.5px] border-[#DFD8F5] shadow-[0_2px_0_rgba(218,210,242,0.65)]"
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
        {/* Playful Podium Celebration Sky (Mini Cloud & Confetti Stars) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 380 86"
          fill="none"
          className="pointer-events-none absolute top-0 right-0 h-[86px] w-[320px] opacity-90"
        >
          <DashboardCloudCharm x={176} y={10} scale={0.68} />
          <path
            d="M 152 20 Q 153.4 24.4 157.8 25.8 Q 153.4 27.2 152 31.6 Q 150.6 27.2 146.2 25.8 Q 150.6 24.4 152 20 Z"
            fill="#FFD426"
            stroke="#D99B00"
            strokeWidth="0.75"
          />
          <path
            d="M 232 14 Q 233 17.5 236.5 18.5 Q 233 19.5 232 23 Q 231 19.5 227.5 18.5 Q 231 17.5 232 14 Z"
            fill="#7DC5FA"
            stroke="#2D8CE0"
            strokeWidth="0.7"
          />
          <circle cx={136} cy={38} r="2.2" fill="#BFAFF8" />
        </svg>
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
                  <TactileClayMedallion sizeClass="w-11 h-11 rounded-[15px]" sparkle>
                    <OriasAnimatedIcon
                      iconId={iconId}
                      size={20}
                      variant="duotone-purple"
                      compact
                    />
                  </TactileClayMedallion>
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

                        {/* Glossy Candy Star-Tipped Energy Bar */}
                        <div className="relative z-10 mt-3 flex items-center gap-2.5">
                          <div className="relative h-3 flex-1 rounded-full bg-[#EFEAFF] border border-[#DDD4FA] p-[2px] shadow-[inset_0_1px_2px_rgba(82,39,204,0.1)]">
                            <div
                              className="relative h-full rounded-full transition-all duration-300 ease-out overflow-hidden"
                              style={{
                                width: `${barWidth}%`,
                                background: isChampion
                                  ? 'linear-gradient(90deg, #F59E0B 0%, #FFD426 55%, #5227CC 100%)'
                                  : spec.barGradient,
                              }}
                            >
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-[1.5px] inset-x-1.5 h-[2px] rounded-full bg-white/60"
                              />
                            </div>
                            {barWidth > 6 && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
                                style={{ left: `${barWidth}%` }}
                              >
                                <StarFourIcon
                                  size={isChampion ? 14 : 11}
                                  fill={isChampion ? '#FFD426' : spec.solidColor}
                                  stroke={isChampion ? '#C48A06' : '#FFFFFF'}
                                />
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[10.5px] font-extrabold tabular-nums text-[#6E678A] w-8 text-right">
                            {Math.round(barWidth)}%
                          </span>
                        </div>
                      </>
                    );

                    const cardSurface = isChampion
                      ? 'relative overflow-visible rounded-[19px] p-4 pt-5 border-[2px] border-[#CFC0F8] bg-gradient-to-r from-[#F9F6FF] via-[#FFFFFF] to-[#FFFDF0] shadow-[0_5px_0_rgba(196,182,244,0.72)]'
                      : 'relative rounded-[16px] p-3.5 border-[1.5px] border-[#E7E0FA] bg-white shadow-[0_3px_0_rgba(220,211,246,0.62)] hover:border-[#C7B6F8]';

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
