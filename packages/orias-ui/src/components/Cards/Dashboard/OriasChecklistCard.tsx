import { useEffect, useRef, useState, type ReactNode } from 'react';
import { OriasBadge } from '../../AvatarTag/OriasBadge';
import { OriasButton } from '../../Buttons/OriasButton';
import { OriasCheckbox } from '../../Buttons/OriasCheckbox';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import { computeChecklistProgress } from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import { SparkleBurstLayer, StarFourIcon } from './shared';

export interface OriasChecklistItem {
  id: string;
  label: string;
  description?: string;
  completed?: boolean;
  /** Optional quick tag (e.g. `"2 mnt"`, `"+50 XP"`, `"Wajib"`) */
  metaBadge?: string;
  /** Optional step action button label (e.g. `"Atur"`, `"Hubungkan"`) */
  actionLabel?: string;
  disabled?: boolean;
}

export interface OriasChecklistCardProps {
  /** Card title (e.g. `"Persiapan Ruang Kerja"`) */
  title: string;
  /** Optional eyebrow (omitted by default for clean typography) */
  eyebrow?: string;
  /** Optional concise subtitle below heading */
  subtitle?: string;
  /** Optional header icon medallion */
  iconId?: string;
  /** Checklist steps */
  items: readonly OriasChecklistItem[];
  /** Called when user toggles an item's completion checkbox */
  onToggleItem?: (itemId: string, nextCompleted: boolean) => void;
  /** Called when user clicks a step's inline action button */
  onItemAction?: (item: OriasChecklistItem) => void;
  /** Label shown inside the stamped crystal seal on completed items (default `"Tuntas"`) */
  completedSealLabel?: string;
  /** Celebratory text shown once 100% of items are completed */
  completedMessage?: string;
  /** Optional footer slot */
  footer?: ReactNode;
  /** Show Orias starlight loading skeleton */
  loading?: boolean;
  className?: string;
  testId?: string;
}

function QuestRibbonBookmark({ allDone }: { allDone: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="34"
      height="24"
      viewBox="0 0 34 24"
      fill="none"
      className="pointer-events-none absolute top-0 right-10 z-10 drop-shadow-[0_3px_5px_rgba(82,39,204,0.16)]"
    >
      <path
        d="M3 0H31V21.5L17 15.5L3 21.5V0Z"
        fill={allDone ? '#10B981' : '#5227CC'}
      />
      <path
        d="M6 0H28V17.5L17 12.8L6 17.5V0Z"
        fill={allDone ? '#34D399' : '#7C5AF0'}
        opacity="0.55"
      />
      <path
        d="M17 3.2L18.1 6.4L21.3 7.5L18.1 8.6L17 11.8L15.9 8.6L12.7 7.5L15.9 6.4L17 3.2Z"
        fill="#FFD426"
      />
    </svg>
  );
}

/**
 * OriasChecklistCard — Enchanted Quest Scroll & Sealed Mission Tracker
 * Completed items transform into sleek, sealed trophy strips with an Emerald-Gold
 * Star Orb, stamped crystal "Tuntas" seal, celebratory shimmer sweep, and clean
 * collapsed layout (no ugly strikethrough paragraphs), topped with a ribbon bookmark
 * and an igniting star-constellation progress map.
 */
export function OriasChecklistCard({
  title,
  eyebrow,
  subtitle,
  iconId = 'checklist',
  items,
  onToggleItem,
  onItemAction,
  completedSealLabel = 'Tuntas',
  completedMessage = 'Semua langkah selesai! Ruang kerja siap beroperasi penuh.',
  footer,
  loading = false,
  className = '',
  testId = 'orias-checklist-card',
}: OriasChecklistCardProps) {
  const [localCompletedMap, setLocalCompletedMap] = useState<
    Record<string, boolean>
  >(() =>
    Object.fromEntries(items.map((item) => [item.id, Boolean(item.completed)])),
  );
  const [rowBursts, setRowBursts] = useState<Record<string, number>>({});
  const [sealBurst, setSealBurst] = useState(0);

  const isControlled = Boolean(onToggleItem);

  const resolvedItems = items.map((item) => ({
    ...item,
    completed: isControlled
      ? Boolean(item.completed)
      : (localCompletedMap[item.id] ?? Boolean(item.completed)),
  }));

  const progress = computeChecklistProgress(resolvedItems);
  const prevAllDoneRef = useRef(progress.allDone);

  useEffect(() => {
    if (progress.allDone && !prevAllDoneRef.current) {
      setSealBurst((k) => k + 1);
    }
    prevAllDoneRef.current = progress.allDone;
  }, [progress.allDone]);

  const handleToggle = (itemId: string, next: boolean) => {
    if (!isControlled) {
      setLocalCompletedMap((prev) => ({ ...prev, [itemId]: next }));
    }
    if (next) {
      setRowBursts((prev) => ({ ...prev, [itemId]: (prev[itemId] ?? 0) + 1 }));
    }
    onToggleItem?.(itemId, next);
  };

  return (
    <article
      data-testid={testId}
      data-complete={progress.allDone ? 'true' : 'false'}
      className={`relative rounded-[24px] p-[1.5px] transition-all duration-300 ${className}`}
      style={{
        background: progress.allDone
          ? 'linear-gradient(135deg, rgba(16,185,129,0.62), rgba(255,212,38,0.74), rgba(73,166,242,0.55))'
          : 'linear-gradient(135deg, rgba(82,39,204,0.36), rgba(73,166,242,0.44), rgba(255,212,38,0.58))',
        boxShadow: progress.allDone
          ? '0 6px 0 rgba(16,185,129,0.18), 0 22px 44px -26px rgba(16,185,129,0.34)'
          : '0 6px 0 rgba(82,39,204,0.1), 0 22px 44px -26px rgba(82,39,204,0.26)',
      }}
    >
      <SparkleBurstLayer burstKey={sealBurst} className="top-6 right-12" />

      <div className="relative rounded-[22.5px] bg-white overflow-hidden h-full flex flex-col justify-between text-[#1A1429]">
        {/* Signature Quest Scroll Ribbon Bookmark */}
        <QuestRibbonBookmark allDone={progress.allDone} />

        {loading ? (
          <div className="p-6 space-y-4" role="status" aria-label={`Memuat ${title}`}>
            <div className="flex items-center justify-between gap-3">
              <OriasSkeleton variant="rect" width={190} height={22} />
              <OriasSkeleton variant="pill" width={82} height={24} />
            </div>
            <OriasSkeleton variant="pill" width="100%" height={26} />
            {[0, 1, 2].map((i) => (
              <OriasSkeleton key={i} variant="rect" width="100%" height={56} />
            ))}
          </div>
        ) : (
          <>
            {/* Quest Scroll Header + Igniting Constellation Star Track */}
            <div
              className="px-6 pt-5 pb-5 border-b border-[#E9EEF7] space-y-4"
              style={{
                background: progress.allDone
                  ? 'linear-gradient(135deg, #F3FDF8 0%, #FFFFFF 55%, #FFFDF0 100%)'
                  : 'linear-gradient(135deg, #FAF8FF 0%, #FFFFFF 55%, #FFFDF4 100%)',
              }}
            >
              <div className="flex items-center justify-between gap-3 pr-10">
                <div className="flex items-center gap-3 min-w-0">
                  {iconId && (
                    <span
                      className="shrink-0 w-10 h-10 rounded-[13px] border inline-flex items-center justify-center shadow-[0_3px_0_rgba(82,39,204,0.12)] bg-white"
                      style={{
                        borderColor: progress.allDone
                          ? DASHBOARD_TONE_SPEC.emerald.medallionBorder
                          : DASHBOARD_TONE_SPEC.prism.medallionBorder,
                      }}
                    >
                      <OriasAnimatedIcon
                        iconId={progress.allDone ? 'check-bezel' : iconId}
                        size={19}
                        variant={progress.allDone ? 'duotone-ice' : 'duotone-purple'}
                        compact
                      />
                    </span>
                  )}
                  <div className="min-w-0">
                    {eyebrow && (
                      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#6D4AFF] truncate">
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

                <OriasBadge
                  shape="cloud"
                  tone={progress.allDone ? 'emerald' : 'prism'}
                  size="sm"
                  sparkle={progress.allDone}
                >
                  {progress.completed}/{progress.total}
                </OriasBadge>
              </div>

              {/* Interactive Star Constellation Map */}
              {resolvedItems.length > 0 && (
                <div
                  role="progressbar"
                  aria-label={`Progres ${title}`}
                  aria-valuenow={progress.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="flex items-center gap-2 pt-1"
                >
                  <div className="flex items-center flex-1">
                    {resolvedItems.map((item, idx) => {
                      const isDone = item.completed;
                      const isLast = idx === resolvedItems.length - 1;
                      const nextDone = !isLast && resolvedItems[idx + 1].completed;
                      return (
                        <div
                          key={item.id}
                          className={`flex items-center ${isLast ? 'shrink-0' : 'flex-1'}`}
                        >
                          <span
                            title={item.label}
                            className={`relative shrink-0 w-7 h-7 rounded-full border-[1.5px] inline-flex items-center justify-center transition-all duration-300 ${
                              isDone
                                ? 'orias-dash-star-pop border-[#EAB308] bg-gradient-to-br from-[#FFFDE0] to-[#FFD426] shadow-[0_0_12px_rgba(255,212,38,0.55)]'
                                : 'border-[#D4DFF2] bg-white text-[#94A3B8]'
                            }`}
                          >
                            {isDone ? (
                              <StarFourIcon size={13} fill="#5227CC" />
                            ) : (
                              <span className="font-mono text-[10px] font-bold">
                                {idx + 1}
                              </span>
                            )}
                          </span>

                          {!isLast && (
                            <span className="h-[2.5px] flex-1 mx-1.5 rounded-full bg-[#E5ECF7] overflow-hidden">
                              <span
                                className="block h-full rounded-full transition-all duration-500 ease-out"
                                style={{
                                  width: isDone && nextDone ? '100%' : isDone ? '55%' : '0%',
                                  background:
                                    'linear-gradient(90deg, #5227CC 0%, #49A6F2 55%, #FFD426 100%)',
                                }}
                              />
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <span className="font-mono text-xs font-extrabold tabular-nums text-[#5227CC] pl-2 shrink-0">
                    {progress.percent}%
                  </span>
                </div>
              )}
            </div>

            {/* Mission Rows: Sealed Trophy Strips (Completed) vs Active Expanded Tasks */}
            <div className="p-5 space-y-2.5 flex-1">
              <ul className="space-y-2.5">
                {resolvedItems.map((item) => {
                  const rowBurst = rowBursts[item.id] ?? 0;

                  if (item.completed) {
                    return (
                      <li
                        key={item.id}
                        className="relative overflow-hidden rounded-[16px] border border-[#B5EBD4] px-4 py-3 transition-all duration-300"
                        style={{
                          background:
                            'linear-gradient(125deg, #F1FDF7 0%, #FFFFFF 55%, #FFFDF2 100%)',
                        }}
                      >
                        {/* One-Shot Celebratory Prism Sweep on Check */}
                        {rowBurst > 0 && (
                          <span
                            key={`sheen-${rowBurst}`}
                            aria-hidden="true"
                            className="orias-dash-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3"
                            style={{
                              background:
                                'linear-gradient(90deg, transparent, rgba(16,185,129,0.22), rgba(255,212,38,0.34), transparent)',
                            }}
                          />
                        )}
                        <SparkleBurstLayer
                          burstKey={rowBurst}
                          className="top-3 right-12"
                        />

                        {/* Whisper-Thin Golden-Emerald Seal Filament */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 inset-x-4 h-[2px] rounded-full opacity-75"
                          style={{
                            background:
                              'linear-gradient(90deg, #10B981 0%, #FFD426 55%, transparent 100%)',
                          }}
                        />

                        <div className="relative z-10 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked="true"
                            disabled={item.disabled}
                            onClick={() => handleToggle(item.id, false)}
                            className="group/done flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/40 rounded-lg"
                          >
                            {/* Illuminated Emerald-Gold Star Seal Orb */}
                            <span
                              className="shrink-0 w-7 h-7 rounded-full border-[1.5px] border-[#059669] inline-flex items-center justify-center shadow-[0_2px_8px_rgba(16,185,129,0.32)] transition-transform duration-150 group-hover/done:scale-105"
                              style={{
                                background:
                                  'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                              }}
                            >
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 14 14"
                                fill="none"
                                aria-hidden="true"
                              >
                                <path
                                  d="M3 7.2L5.8 10L11 4.2"
                                  stroke="#FFF5B8"
                                  strokeWidth="2.1"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>

                            <span className="min-w-0">
                              <span className="block text-sm font-bold text-[#14533D] truncate">
                                {item.label}
                              </span>
                            </span>
                          </button>

                          {/* Stamped Crystal Seal Medallion */}
                          <span
                            key={`seal-${rowBurst}`}
                            className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 border border-[#EAB308]/80 font-mono text-[10.5px] font-extrabold tracking-wide text-[#7A5400] shadow-[0_2px_0_rgba(234,179,8,0.22)] ${
                              rowBurst > 0 ? 'orias-dash-seal-stamp' : ''
                            }`}
                            style={{
                              background:
                                'linear-gradient(135deg, #FFFEE8 0%, #FFF0A8 100%)',
                            }}
                          >
                            <StarFourIcon size={10} fill="#5227CC" />
                            <span>{completedSealLabel}</span>
                          </span>
                        </div>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={item.id}
                      className="rounded-[16px] border border-[#E5ECF7] bg-[#FAFBFD] px-4 py-3.5 transition-all duration-200 hover:border-[#C2B3FA] hover:bg-[#FAF8FF] hover:shadow-[0_4px_14px_-10px_rgba(82,39,204,0.25)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <OriasCheckbox
                            checked={false}
                            disabled={item.disabled}
                            onChange={(next) => handleToggle(item.id, next)}
                            label={item.label}
                            description={item.description}
                          />
                        </div>

                        <div className="shrink-0 flex items-center gap-2 pt-0.5">
                          {item.metaBadge && (
                            <span className="font-mono text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFF7D6] text-[#8A5E00] border border-[#F5CE42]">
                              {item.metaBadge}
                            </span>
                          )}
                          {item.actionLabel && (
                            <OriasButton
                              variant="outline"
                              size="sm"
                              onClick={() => onItemAction?.(item)}
                            >
                              {item.actionLabel}
                            </OriasButton>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Grand Completion Banner */}
              {progress.allDone && (
                <div
                  role="status"
                  className="orias-dash-seal-stamp mt-2 rounded-[16px] border-[1.5px] border-[#6EE7B7] bg-gradient-to-r from-[#ECFDF5] via-[#F7FDF9] to-[#FFFCE8] px-4 py-3.5 flex items-center gap-3 text-xs font-extrabold text-[#065F46] shadow-[0_4px_16px_-10px_rgba(16,185,129,0.4)]"
                >
                  <span className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#FFFCE0] to-[#FFD426] border-[1.5px] border-[#EAB308] inline-flex items-center justify-center shadow-[0_2px_10px_rgba(255,212,38,0.5)]">
                    <StarFourIcon size={14} fill="#5227CC" />
                  </span>
                  <span>{completedMessage}</span>
                </div>
              )}
            </div>

            {footer && (
              <div className="px-6 py-3 bg-[#FAFBFD] border-t border-[#E9ECF2] text-xs text-[#646E8A]">
                {footer}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
