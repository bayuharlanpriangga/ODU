import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  OriasBadge,
  type OriasBadgeShape,
} from '../../AvatarTag/Badge/OriasBadge';
import { OriasButton } from '../../Buttons/OriasButton';
import { OriasCheckbox } from '../../Buttons/OriasCheckbox';
import { OriasAnimatedIcon } from '../../Icons/UIIcons/OriasIcon';
import { OriasSkeleton } from '../../Loading/OriasSkeleton';
import { computeChecklistProgress } from '../../../lib/utils/Cards/dashboard';
import {
  drawFastStar4,
  getAmbientDpr,
  observeOriasCanvas,
} from '../../../lib/utils/canvasRuntime';
import { DASHBOARD_TONE_SPEC } from './OriasStatCard';
import {
  ORIAS_DASHBOARD_SHELL,
  SparkleBurstLayer,
  StarFourIcon,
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
  /** Unified badge shape for progress counter badge (default `'seal'`) */
  badgeShape?: OriasBadgeShape;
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

/**
 * Self-contained full-width Living Constellation Sky-Map & Shooting Comets canvas:
 * spans edge-to-edge with squared-distance constellation pruning, zero shadowBlur,
 * zero per-frame save/restore, and twin spontaneous shooting comets.
 */
function ChecklistConstellationCanvas({ allDone }: { allDone: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = Math.max(160, canvas.clientWidth || 380);
    let h = Math.max(110, canvas.clientHeight || 175);
    let dpr = getAmbientDpr(1.5);

    const resize = () => {
      w = Math.max(160, canvas.clientWidth || 380);
      h = Math.max(110, canvas.clientHeight || 175);
      dpr = getAmbientDpr(1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }

    const stars = Array.from({ length: 18 }, (_, i) => ({
      x: ((i + 0.5) / 18) * 0.92 + 0.04,
      y: 0.08 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 0.022,
      vy: (Math.random() - 0.5) * 0.02,
      phase: Math.random() * Math.PI * 2,
      size: 1.4 + Math.random() * 1.8,
    }));

    const shooters = Array.from({ length: 2 }, (_, idx) => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 0.8,
      nextAt: 0.9 + idx * 1.8 + Math.random() * 1.6,
    }));

    const pxArr = new Float32Array(stars.length);
    const pyArr = new Float32Array(stars.length);

    const stopLoop = observeOriasCanvas(
      canvas,
      ({ dt, elapsed: t }) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const linkColor = allDone ? '#10B981' : '#7C5AF0';

        if (allDone) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 12) {
            const k = x / w;
            const y = 34 + Math.sin(k * 6 - t * 1.5) * 11 + Math.cos(k * 3 + t) * 5;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.22)';
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }

        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          if (s.x < 0.03 || s.x > 0.97) s.vx *= -1;
          if (s.y < 0.06 || s.y > 0.88) s.vy *= -1;
          pxArr[i] = s.x * w;
          pyArr[i] = s.y * h;
        }

        // Fast squared-distance constellation web (avoids Math.hypot except for close pairs)
        const maxDist = Math.min(92, w * 0.2);
        const maxDistSq = maxDist * maxDist;
        ctx.strokeStyle = linkColor;
        ctx.lineWidth = 1;
        for (let i = 0; i < stars.length; i++) {
          const ax = pxArr[i];
          const ay = pyArr[i];
          for (let j = i + 1; j < stars.length; j++) {
            const dx = pxArr[j] - ax;
            const dy = pyArr[j] - ay;
            const dSq = dx * dx + dy * dy;
            if (dSq < maxDistSq) {
              const alpha = (1 - Math.sqrt(dSq) / maxDist) * 0.3;
              ctx.globalAlpha = alpha;
              ctx.beginPath();
              ctx.moveTo(ax, ay);
              ctx.lineTo(pxArr[j], pyArr[j]);
              ctx.stroke();
            }
          }
        }

        // Twinkling constellation stars (sprite-blitted, zero save/restore)
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const alpha = 0.42 + 0.45 * Math.sin(t * 2.5 + s.phase);
          const col = allDone
            ? i % 3 === 0
              ? '#FFD426'
              : '#10B981'
            : i % 3 === 0
              ? '#FFD426'
              : i % 3 === 1
                ? '#49A6F2'
                : '#7C5AF0';
          drawFastStar4(ctx, pxArr[i], pyArr[i], s.size * 1.35, t * 0.55 + s.phase, col, alpha);
        }

        // Twin spontaneous shooting comets (2-segment fading stroke, zero gradient alloc)
        ctx.lineCap = 'round';
        for (let idx = 0; idx < shooters.length; idx++) {
          const sh = shooters[idx];
          if (!sh.active) {
            sh.nextAt -= dt;
            if (sh.nextAt <= 0) {
              const fromRight = idx === 0;
              sh.active = true;
              sh.x = fromRight ? w * (0.64 + Math.random() * 0.32) : w * (0.04 + Math.random() * 0.3);
              sh.y = 8 + Math.random() * 24;
              sh.vx = (fromRight ? -1 : 1) * (150 + Math.random() * 100);
              sh.vy = 38 + Math.random() * 44;
              sh.life = 0;
              sh.maxLife = 0.68 + Math.random() * 0.32;
              sh.nextAt = 2.4 + Math.random() * 2.8;
            }
          } else {
            sh.life += dt;
            sh.x += sh.vx * dt;
            sh.y += sh.vy * dt;
            const p = sh.life / sh.maxLife;
            if (p >= 1) {
              sh.active = false;
            } else {
              const alpha = Math.sin(p * Math.PI);
              const tailX = sh.x - sh.vx * 0.14;
              const tailY = sh.y - sh.vy * 0.14;
              const midX = (tailX + sh.x) * 0.5;
              const midY = (tailY + sh.y) * 0.5;
              const headCol = allDone ? '#10B981' : idx === 0 ? '#FFD426' : '#49A6F2';

              ctx.strokeStyle = headCol;
              ctx.globalAlpha = alpha * 0.28;
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(tailX, tailY);
              ctx.lineTo(midX, midY);
              ctx.stroke();

              ctx.globalAlpha = alpha * 0.85;
              ctx.lineWidth = 2.1;
              ctx.beginPath();
              ctx.moveTo(midX, midY);
              ctx.lineTo(sh.x, sh.y);
              ctx.stroke();

              drawFastStar4(ctx, sh.x, sh.y, 4.0, t * 5, headCol, alpha);
            }
          }
        }
        ctx.globalAlpha = 1;
      },
      { targetFps: 45, rootMargin: '60px', initialElapsed: Math.random() * 18 },
    );

    return () => {
      stopLoop();
      ro?.disconnect();
    };
  }, [allDone]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 w-full h-[175px] select-none"
    />
  );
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
 * collapsed layout, topped with a full-width living constellation sky-map.
 */
export function OriasChecklistCard({
  title,
  eyebrow,
  subtitle,
  iconId = 'checklist',
  badgeShape = 'seal',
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
        background: ORIAS_DASHBOARD_SHELL.rim,
        boxShadow: ORIAS_DASHBOARD_SHELL.shadow,
      }}
    >
      <SparkleBurstLayer burstKey={sealBurst} className="top-6 right-12" />

      <div
        className="relative rounded-[22.5px] overflow-hidden h-full flex flex-col justify-between text-[#1A1429]"
        style={{
          background: ORIAS_DASHBOARD_SHELL.surfaceMelt,
        }}
      >
        <ChecklistConstellationCanvas allDone={progress.allDone} />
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
                  shape={badgeShape}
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

            <div className="relative z-10 p-5 space-y-2.5 flex-1">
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
