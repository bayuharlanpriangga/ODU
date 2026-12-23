import { useState, type ReactNode } from 'react';
import { OriasBadge } from '../../AvatarTag/OriasBadge';
import { OriasButton } from '../../Buttons/OriasButton';
import { OriasCheckbox } from '../../Buttons/OriasCheckbox';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import { computeChecklistProgress } from '../../../lib/utils/Cards/dashboard';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import {
  DashboardCloudCharm,
  ORIAS_DASHBOARD_SHELL,
  StarFourIcon,
  TactileClayMedallion,
} from './shared';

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
      width="38"
      height="32"
      viewBox="0 0 38 32"
      fill="none"
      className="pointer-events-none absolute top-0 right-8 z-20 drop-shadow-[0_4px_6px_rgba(82,39,204,0.2)]"
    >
      <path
        d="M 4 0 H 34 V 27.5 L 19 20.5 L 4 27.5 V 0 Z"
        transform="translate(0 2)"
        fill={allDone ? '#059669' : '#3B1899'}
        opacity="0.45"
      />
      <path
        d="M 4 0 H 34 V 27.5 L 19 20.5 L 4 27.5 V 0 Z"
        fill={allDone ? '#10B981' : '#6D4AFF'}
        stroke={allDone ? '#047857' : '#4C22BD'}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M 8 0 V 21.5 L 19 16.5 L 30 21.5 V 0"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeDasharray="2.5 2.5"
        opacity="0.55"
      />
      <path
        d="M 19 5 Q 20.4 9.6 25 11 Q 20.4 12.4 19 17 Q 17.6 12.4 13 11 Q 17.6 9.6 19 5 Z"
        fill="#FFD426"
        stroke="#C48A06"
        strokeWidth="0.75"
      />
    </svg>
  );
}

/**
 * OriasChecklistCard — Enchanted Quest Scroll & Sealed Mission Tracker
 * Completed items transform into sleek, sealed trophy strips with an Emerald-Gold
 * Star Orb, stamped crystal "Tuntas" seal, celebratory shimmer sweep, and clean
 * collapsed layout, topped with a full-width living constellation sky-map.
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

  const isControlled = Boolean(onToggleItem);

  const resolvedItems = items.map((item) => ({
    ...item,
    completed: isControlled
      ? Boolean(item.completed)
      : (localCompletedMap[item.id] ?? Boolean(item.completed)),
  }));

  const progress = computeChecklistProgress(resolvedItems);

  const handleToggle = (itemId: string, next: boolean) => {
    if (!isControlled) {
      setLocalCompletedMap((prev) => ({ ...prev, [itemId]: next }));
    }
    onToggleItem?.(itemId, next);
  };

  return (
    <article
      data-testid={testId}
      data-complete={progress.allDone ? 'true' : 'false'}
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
        {/* Playful Quest Sky Cloud & Sparkles */}
        <svg
          aria-hidden="true"
          viewBox="0 0 380 86"
          fill="none"
          className="pointer-events-none absolute top-0 right-0 h-[86px] w-[320px] opacity-90"
        >
          <DashboardCloudCharm x={148} y={10} scale={0.64} />
          <circle cx={132} cy={28} r="2.2" fill="#8ED0FF" />
        </svg>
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
            <div className="relative z-10 px-6 pt-5 pb-2 space-y-4">
              <div className="flex items-center justify-between gap-3 pr-10">
                <div className="flex items-center gap-3 min-w-0">
                  {iconId && (
                    <TactileClayMedallion
                      sizeClass="w-11 h-11 rounded-[15px]"
                      border={
                        progress.allDone
                          ? DASHBOARD_TONE_SPEC.emerald.medallionBorder
                          : ORIAS_DASHBOARD_SHELL.medallionBorder
                      }
                      sparkle
                    >
                      <OriasAnimatedIcon
                        iconId={progress.allDone ? 'check-bezel' : iconId}
                        size={20}
                        variant={progress.allDone ? 'duotone-ice' : 'duotone-purple'}
                        compact
                      />
                    </TactileClayMedallion>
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
                  tone={progress.allDone ? 'emerald' : 'prism'}
                  size="sm"
                  sparkle={progress.allDone}
                >
                  {progress.completed}/{progress.total}
                </OriasBadge>
              </div>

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
                            className={`relative shrink-0 w-8 h-8 rounded-full border-[2px] inline-flex items-center justify-center ${
                              isDone
                                ? 'border-[#D99B00] bg-gradient-to-br from-[#FFFEE8] via-[#FFE56E] to-[#FFD426] shadow-[0_3px_0_rgba(217,155,0,0.42),inset_0_1.5px_0_#FFFFFF]'
                                : 'border-[#DDD4FA] bg-white text-[#7E769C] shadow-[0_2.5px_0_rgba(218,208,246,0.7)]'
                            }`}
                          >
                            {isDone ? (
                              <StarFourIcon size={14} fill="#5227CC" stroke="#3B1899" />
                            ) : (
                              <span className="font-mono text-[10.5px] font-extrabold">
                                {idx + 1}
                              </span>
                            )}
                          </span>

                          {!isLast && (
                            <span className="h-[5px] flex-1 mx-1.5 rounded-full bg-[#EFEAFF] border border-[#E2D9FA] overflow-hidden">
                              <span
                                className="block h-full rounded-full transition-all duration-300 ease-out"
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

            <div className="relative z-10 p-5 space-y-2.5 flex-1">
              <ul className="space-y-2.5">
                {resolvedItems.map((item) => {
                  if (item.completed) {
                    return (
                      <li
                        key={item.id}
                        className="relative overflow-hidden rounded-[18px] border-[1.5px] border-[#A7E8D0] px-4 py-3 shadow-[0_3.5px_0_rgba(167,232,208,0.68)]"
                        style={{
                          background:
                            'linear-gradient(125deg, #F1FDF7 0%, #FFFFFF 55%, #FFFDF2 100%)',
                        }}
                      >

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

                          <span
                            className="shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 border-[1.5px] border-[#EAB308] font-mono text-[10.5px] font-extrabold tracking-wide text-[#7A5400] shadow-[0_3px_0_rgba(217,155,0,0.34),inset_0_1.5px_0_#FFFFFF]"
                            style={{
                              background:
                                'linear-gradient(145deg, #FFFEE8 0%, #FFE878 100%)',
                            }}
                          >
                            <StarFourIcon size={11} fill="#5227CC" stroke="#3B1899" />
                            <span>{completedSealLabel}</span>
                          </span>
                        </div>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={item.id}
                      className="rounded-[18px] border-[1.5px] border-[#E6DFFA] bg-white px-4 py-3.5 shadow-[0_3px_0_rgba(220,211,246,0.65)] transition-colors duration-150 hover:border-[#C7B6F8] hover:bg-[#FCFaff]"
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

              {progress.allDone && (
                <div
                  role="status"
                  className="mt-2 rounded-[18px] border-[2px] border-[#6EE7B7] bg-gradient-to-r from-[#ECFDF5] via-[#FFFFFF] to-[#FFFCE8] px-4 py-3.5 flex items-center gap-3 text-xs font-extrabold text-[#065F46] shadow-[0_4px_0_rgba(110,231,183,0.55)]"
                >
                  <span className="shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-[#FFFEE8] to-[#FFD426] border-[2px] border-[#D99B00] inline-flex items-center justify-center shadow-[0_3px_0_rgba(217,155,0,0.42),inset_0_1.5px_0_#FFFFFF]">
                    <StarFourIcon size={15} fill="#5227CC" stroke="#3B1899" />
                  </span>
                  <span>{completedMessage}</span>
                </div>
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
