import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasScrollArea } from '../Bars/OriasScrollBar';

export interface OriasGuideBookPage {
  id: string;
  chapter: string;
  title: string;
  subtitle?: string;
  iconId?: string;
  badge?: string;
  tip?: string;
  content: ReactNode;
}

export interface OriasGuideBookModalProps {
  open: boolean;
  onClose: () => void;
  bookTitle: string;
  bookSubtitle?: string;
  pages: readonly OriasGuideBookPage[];
  initialPageIndex?: number;
  finishLabel?: string;
  onFinish?: () => void;
  testId?: string;
}

interface IdleStarSpec {
  id: number;
  posClass: string;
  size: number;
  color: string;
  stroke: string;
  ix: string;
  iy: string;
  dur: string;
  delay: string;
}

const IDLE_GRIMOIRE_STARS: readonly IdleStarSpec[] = [
  { id: 1, posClass: '-top-3 -left-3', size: 16, color: '#FFD426', stroke: '#E5B800', ix: '-4px', iy: '-10px', dur: '3.4s', delay: '0s' },
  { id: 2, posClass: '-top-4 left-1/4', size: 11, color: '#93D2FF', stroke: '#49A6F2', ix: '5px', iy: '-8px', dur: '4.1s', delay: '0.6s' },
  { id: 3, posClass: '-top-3 -right-3', size: 17, color: '#FFD426', stroke: '#E5B800', ix: '4px', iy: '-11px', dur: '3.7s', delay: '0.3s' },
  { id: 4, posClass: 'top-1/4 -right-4', size: 12, color: '#49A6F2', stroke: '#0A549E', ix: '6px', iy: '-7px', dur: '3.9s', delay: '1.1s' },
  { id: 5, posClass: 'bottom-1/4 -right-3.5', size: 14, color: '#FFD426', stroke: '#E5B800', ix: '5px', iy: '-9px', dur: '3.5s', delay: '1.6s' },
  { id: 6, posClass: '-bottom-3 right-1/3', size: 10, color: '#7C5AF0', stroke: '#5227CC', ix: '-4px', iy: '8px', dur: '4.3s', delay: '0.9s' },
  { id: 7, posClass: '-bottom-3 -left-3', size: 15, color: '#49A6F2', stroke: '#0A549E', ix: '-5px', iy: '9px', dur: '3.8s', delay: '1.3s' },
  { id: 8, posClass: 'top-1/3 -left-4', size: 12, color: '#FFD426', stroke: '#E5B800', ix: '-6px', iy: '-8px', dur: '4.0s', delay: '0.45s' },
];

interface FlipSparkSpec {
  id: number;
  topPct: number;
  dxMag: number;
  dy: number;
  rot: number;
  size: number;
  delayMs: number;
  color: string;
  stroke: string;
}

const FLIP_STAR_PARTICLES: readonly FlipSparkSpec[] = [
  { id: 1, topPct: 16, dxMag: 52, dy: -26, rot: 95, size: 14, delayMs: 0, color: '#FFD426', stroke: '#E5B800' },
  { id: 2, topPct: 28, dxMag: 68, dy: -16, rot: -84, size: 11, delayMs: 30, color: '#49A6F2', stroke: '#0A549E' },
  { id: 3, topPct: 40, dxMag: 58, dy: -22, rot: 112, size: 15, delayMs: 18, color: '#FFD426', stroke: '#E5B800' },
  { id: 4, topPct: 52, dxMag: 72, dy: -10, rot: -96, size: 12, delayMs: 52, color: '#7C5AF0', stroke: '#5227CC' },
  { id: 5, topPct: 64, dxMag: 62, dy: 14, rot: 88, size: 13, delayMs: 38, color: '#93D2FF', stroke: '#49A6F2' },
  { id: 6, topPct: 76, dxMag: 54, dy: 22, rot: -78, size: 14, delayMs: 65, color: '#FFD426', stroke: '#E5B800' },
  { id: 7, topPct: 22, dxMag: 44, dy: -32, rot: 120, size: 10, delayMs: 80, color: '#FFFFFF', stroke: '#49A6F2' },
  { id: 8, topPct: 84, dxMag: 48, dy: 26, rot: -105, size: 11, delayMs: 92, color: '#7C5AF0', stroke: '#5227CC' },
];

function FourPointStar({
  size = 14,
  color = '#FFD426',
  stroke = '#E5B800',
}: {
  size?: number;
  color?: string;
  stroke?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.5L9.95 6.05L15.5 8L9.95 9.95L8 15.5L6.05 9.95L0.5 8L6.05 6.05L8 0.5Z"
        fill={color}
        stroke={stroke}
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface ActiveFlipState {
  frontIdx: number;
  backIdx: number;
  dir: 1 | -1;
  tick: number;
}

/**
 * OriasGuideBookModal — Magical Grimoire Guide Book Modal
 * - Blooms open in 3D perspective with ambient floating & twinkling Orias crystal stars while open
 * - Authentic 2-page open book spread on desktop (left chapter index + right active sheet with luminous spine & Citrine bookmark ribbon)
 * - Real 3D page-turn paper flip + horizontal swipe/slide gesture + corner page-curl + magical stardust burst on every turn
 * - Responsive single-page vertical grimoire sheet on mobile with swipe & arrow navigation
 */
export function OriasGuideBookModal({
  open,
  onClose,
  bookTitle,
  bookSubtitle,
  pages,
  initialPageIndex = 0,
  finishLabel = 'Siap Mulai',
  onFinish,
  testId = 'orias-guidebook-modal',
}: OriasGuideBookModalProps) {
  const titleId = useId();
  const safeInitial = Math.min(Math.max(0, initialPageIndex), Math.max(0, pages.length - 1));
  const [pageIdx, setPageIdx] = useState(safeInitial);
  const [visited, setVisited] = useState<Set<number>>(() => new Set([safeInitial]));
  const [flip, setFlip] = useState<ActiveFlipState | null>(null);
  const [lastDir, setLastDir] = useState<1 | -1>(1);
  const [turnTick, setTurnTick] = useState(0);
  const [dragDx, setDragDx] = useState(0);

  const flipTimerRef = useRef<number | null>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const chapterRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    const activeBtn = chapterRefs.current[pageIdx];
    activeBtn?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [open, pageIdx]);

  useEffect(() => {
    if (open) {
      setPageIdx(safeInitial);
      setVisited(new Set([safeInitial]));
      setFlip(null);
      setDragDx(0);
    }
  }, [open, safeInitial]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

  const goToPage = useCallback(
    (targetIndex: number) => {
      if (pages.length === 0) return;
      const clamped = Math.min(Math.max(0, targetIndex), pages.length - 1);
      if (clamped === pageIdx) return;

      const dir: 1 | -1 = clamped > pageIdx ? 1 : -1;
      const nextTick = turnTick + 1;

      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }

      setLastDir(dir);
      setTurnTick(nextTick);
      setFlip({
        frontIdx: dir === 1 ? pageIdx : clamped,
        backIdx: dir === 1 ? clamped : pageIdx,
        dir,
        tick: nextTick,
      });
      setPageIdx(clamped);
      setVisited((prev) => {
        const next = new Set(prev);
        next.add(clamped);
        return next;
      });

      flipTimerRef.current = window.setTimeout(() => {
        setFlip(null);
        flipTimerRef.current = null;
      }, 570);
    },
    [pageIdx, pages.length, turnTick]
  );

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        goToPage(pageIdx + 1);
      } else if (event.key === 'ArrowLeft') {
        goToPage(pageIdx - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose, goToPage, pageIdx]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, textarea, select')) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setDragDx(0);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
      setDragDx(Math.max(-64, Math.min(64, dx * 0.45)));
    }
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;
    setDragDx(0);

    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) goToPage(pageIdx + 1);
      else goToPage(pageIdx - 1);
    }
  };

  if (!open || pages.length === 0) return null;

  const activePage = pages[pageIdx] ?? pages[0];
  const isFirst = pageIdx === 0;
  const isLast = pageIdx === pages.length - 1;
  const progressPct = Math.round(((pageIdx + 1) / pages.length) * 100);

  const renderPageSheet = (page: OriasGuideBookPage, compact = false) => (
    <div className={`flex flex-col h-full ${compact ? 'gap-3' : 'gap-4'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
          <FourPointStar size={11} />
          <span>{page.chapter}</span>
        </span>
        {page.badge && (
          <span className="px-2.5 py-0.5 rounded-full bg-[#E5F4FF] border border-[#93D2FF] font-mono text-[10px] font-semibold text-[#0A549E]">
            {page.badge}
          </span>
        )}
      </div>

      <div>
        <h3 className="font-display text-lg sm:text-xl font-bold text-[#1A1429] tracking-[-0.02em] leading-snug">
          {page.title}
        </h3>
        {page.subtitle && (
          <p className="mt-1 text-xs text-[#545A6E] leading-relaxed">{page.subtitle}</p>
        )}
      </div>

      <div className="flex-1 text-xs sm:text-[13px] text-[#1A1429] leading-relaxed space-y-3">
        {page.content}
      </div>

      {page.tip && (
        <div className="rounded-[13px] px-3.5 py-2.5 bg-gradient-to-r from-[#F6F2FF] via-[#EDF7FF] to-[#FFFBE3] border border-[#C7DCF9] flex items-start gap-2.5">
          <span className="mt-0.5 shrink-0">
            <FourPointStar size={12} />
          </span>
          <p className="text-[11px] font-medium text-[#2B1B63] leading-relaxed">{page.tip}</p>
        </div>
      )}
    </div>
  );

  const modalNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid={testId}
      className="orias-mobile-backdrop-in fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1A1429]/56 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[920px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient Idle 4-Color Astral Aura Behind Open Grimoire */}
        <div
          aria-hidden="true"
          className="orias-grimoire-aura pointer-events-none absolute -inset-4 rounded-[34px]"
        />

        {/* Ambient Idle Floating & Twinkling Starlight Particles Around Book Rim */}
        <div
          aria-hidden="true"
          data-testid={`${testId}-idle-stars`}
          className="pointer-events-none absolute inset-0 z-30"
        >
          {IDLE_GRIMOIRE_STARS.map((star) => (
            <span
              key={star.id}
              className={`orias-grimoire-idle-star absolute inline-flex drop-shadow-[0_0_6px_rgba(255,212,38,0.65)] ${star.posClass}`}
              style={
                {
                  '--ix': star.ix,
                  '--iy': star.iy,
                  '--idur': star.dur,
                  '--idelay': star.delay,
                } as CSSProperties
              }
            >
              <FourPointStar size={star.size} color={star.color} stroke={star.stroke} />
            </span>
          ))}
        </div>

        {/* Grimoire Hardcover Crystal Binding Shell */}
        <div className="orias-grimoire-shell relative z-10 max-h-[90vh] flex flex-col">
          {/* Citrine Gold Bookmark Ribbon Hanging from Top Spine */}
          <div
            aria-hidden="true"
            className="hidden lg:flex pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-30 flex-col items-center"
          >
            <div
              className="w-7 h-10 bg-gradient-to-b from-[#FFE678] via-[#FFD426] to-[#E5B800] border border-[#FFF8D4] shadow-[0_6px_14px_rgba(229,184,0,0.45)] flex items-center justify-center"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)' }}
            >
              <span className="-mt-1.5">
                <FourPointStar size={11} color="#FFFFFF" stroke="#5227CC" />
              </span>
            </div>
          </div>

          {/* Close Button on Top-Right Book Corner */}
          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup ${bookTitle}`}
            data-testid={`${testId}-close`}
            className="orias-dropdown-trigger absolute top-3.5 right-3.5 z-40 w-9 h-9 rounded-[11px] inline-flex items-center justify-center text-[#545A6E] hover:text-[#5227CC] cursor-pointer"
          >
            <OriasAnimatedIcon iconId="close" size={16} variant="duotone-purple" compact />
          </button>

          {/* Inner Stacked Pages Book Container */}
          <div className="relative rounded-[20px] bg-white overflow-hidden flex flex-col lg:grid lg:grid-cols-12 min-h-[460px] lg:h-[540px] max-h-[calc(90vh-14px)]">
            {/* LEFT PAGE (Desktop Grimoire Index & Cover Emblem) */}
            <aside className="orias-grimoire-paper-left hidden lg:flex lg:col-span-5 flex-col p-6 border-r border-[#DCE3F1] min-h-0 overflow-hidden">
              {/* Book Cover Crest Header (Pinned Top) */}
              <div className="space-y-2 pb-4 border-b border-[#E3E9F4] shrink-0">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#6237DC] to-[#5227CC] inline-flex items-center justify-center shrink-0 shadow-[0_3px_10px_rgba(82,39,204,0.35)]">
                    <FourPointStar size={14} color="#FFD426" stroke="#FFFFFF" />
                  </span>
                  <h2
                    id={titleId}
                    className="font-display text-xl font-bold text-[#1A1429] tracking-[-0.02em]"
                  >
                    {bookTitle}
                  </h2>
                </div>
                {bookSubtitle && (
                  <p className="text-xs text-[#545A6E] leading-relaxed">{bookSubtitle}</p>
                )}
              </div>

              {/* Scrollable Chapter List (Rodless Edge Energy Stream + Auto-Follow Active Chapter) */}
              <OriasScrollArea
                surface="inset"
                edgeInset={6}
                depKey={pageIdx}
                className="flex-1 min-h-0 flex flex-col"
                viewportClassName="flex-1 min-h-0 py-4 space-y-1.5"
                role="navigation"
                ariaLabel="Daftar bab buku panduan"
              >
                {pages.map((pg, idx) => {
                  const isActive = idx === pageIdx;
                  const isRead = visited.has(idx);
                  return (
                    <button
                      key={pg.id}
                      ref={(el) => {
                        chapterRefs.current[idx] = el;
                      }}
                      type="button"
                      data-testid={`${testId}-chapter-${idx}`}
                      onClick={() => goToPage(idx)}
                      className={`w-full text-left px-3 py-2.5 rounded-[12px] flex items-center justify-between gap-2.5 transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'orias-nav-active text-[#1A1429]'
                          : 'text-[#545A6E] border border-transparent hover:bg-white/90 hover:text-[#1A1429]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-[8px] font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'bg-[#5227CC] text-white'
                              : isRead
                              ? 'bg-[#E5F4FF] text-[#0A549E]'
                              : 'bg-[#EEF2F8] text-[#646B82]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-bold truncate">{pg.title}</span>
                          <span className="block text-[10px] text-[#646B82] truncate">
                            {pg.chapter}
                          </span>
                        </span>
                      </span>
                      {isActive ? (
                        <span className="orias-nav-star-land shrink-0">
                          <FourPointStar size={12} />
                        </span>
                      ) : isRead ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#49A6F2] shrink-0" />
                      ) : null}
                    </button>
                  );
                })}
              </OriasScrollArea>

              {/* Left Page Footer: Reading Progress & Swipe Hint (Pinned Bottom) */}
              <div className="pt-4 border-t border-[#E3E9F4] space-y-2.5 shrink-0">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-[#545A6E]">Progres Membaca</span>
                  <span className="font-mono font-bold text-[#5227CC] tabular-nums">
                    Hal {pageIdx + 1} / {pages.length}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#E6ECF5] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      width: `${progressPct}%`,
                      background: 'var(--orias-scrollbar-gradient-x)',
                    }}
                  />
                </div>
                <p className="text-[11px] text-[#646B82]">
                  Geser (slide) halaman kanan, klik sudut lipatan, atau pakai tombol ← / →.
                </p>
              </div>
            </aside>

            {/* Luminous Central Spine Seam (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute top-0 bottom-0 left-[41.6667%] -translate-x-1/2 w-[3px] z-20 orias-grimoire-spine-glow"
            />

            {/* MOBILE HEADER (Compact Book Title + Chapter Pills) */}
            <div className="lg:hidden px-4 pt-4 pb-3 pr-14 border-b border-[#E3E9F4] bg-gradient-to-r from-[#FAF8FF] via-[#F4F9FF] to-[#FFFDF4] shrink-0 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h2
                  id={`${titleId}-mobile`}
                  className="font-display text-base font-bold text-[#1A1429] truncate"
                >
                  {bookTitle}
                </h2>
                <span className="font-mono text-[10px] font-bold text-[#5227CC] shrink-0">
                  Hal {pageIdx + 1}/{pages.length}
                </span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto orias-no-scrollbar pb-0.5">
                {pages.map((pg, idx) => (
                  <button
                    key={pg.id}
                    type="button"
                    onClick={() => goToPage(idx)}
                    className={`px-2.5 py-1 rounded-[9px] text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                      idx === pageIdx
                        ? 'orias-tab-active text-[#1A1429]'
                        : 'bg-white border border-[#D4DBE6] text-[#545A6E]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}. {pg.chapter}
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT PAGE (Interactive Swipeable 3D Page-Turn Sheet) */}
            <div
              data-testid={`${testId}-page-stage`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              className="orias-grimoire-paper-right orias-grimoire-flip-stage relative flex-1 lg:col-span-7 flex flex-col justify-between overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
            >
              {/* Magical Page-Turn Stardust Burst on Every Flip */}
              {turnTick > 0 && (
                <div
                  key={`flip-sparks-${turnTick}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
                >
                  {FLIP_STAR_PARTICLES.map((sp) => {
                    const signedDx = lastDir === 1 ? -sp.dxMag : sp.dxMag;
                    const signedRot = lastDir === 1 ? -sp.rot : sp.rot;
                    return (
                      <span
                        key={sp.id}
                        className="orias-grimoire-turn-spark absolute inline-flex"
                        style={
                          {
                            left: lastDir === 1 ? '68%' : '22%',
                            top: `${sp.topPct}%`,
                            animationDelay: `${sp.delayMs}ms`,
                            '--gx': `${signedDx}px`,
                            '--gy': `${sp.dy}px`,
                            '--gr': `${signedRot}deg`,
                          } as CSSProperties
                        }
                      >
                        <FourPointStar size={sp.size} color={sp.color} stroke={sp.stroke} />
                      </span>
                    );
                  })}
                </div>
              )}

              {/* Active Page Content (Underneath the 3D Turning Sheet) */}
              <OriasScrollArea
                key={`page-body-${pageIdx}-${turnTick}`}
                surface="inset"
                edgeInset={10}
                depKey={pageIdx}
                className="flex-1 min-h-0 flex flex-col"
                viewportClassName={`flex-1 min-h-0 px-5 py-5 sm:px-7 sm:py-6 lg:pr-12 ${
                  turnTick > 0
                    ? lastDir === 1
                      ? 'orias-grimoire-page-enter-next'
                      : 'orias-grimoire-page-enter-prev'
                    : ''
                }`}
                viewportStyle={
                  dragDx !== 0
                    ? {
                        transform: `perspective(1200px) translateX(${dragDx}px) rotateY(${
                          dragDx * 0.14
                        }deg)`,
                        transition: 'none',
                      }
                    : undefined
                }
              >
                {renderPageSheet(activePage)}
              </OriasScrollArea>

              {/* Real 3D Turning Paper Leaf Overlay (Desktop Spread Hinge from Central Spine) */}
              {flip && (
                <div
                  key={`flip-leaf-${flip.tick}`}
                  aria-hidden="true"
                  className={`hidden lg:block pointer-events-none absolute inset-0 z-20 orias-grimoire-flip-leaf ${
                    flip.dir === 1
                      ? 'orias-grimoire-flip-leaf-next'
                      : 'orias-grimoire-flip-leaf-prev'
                  }`}
                >
                  {/* Front Side of Turning Paper */}
                  <div className="orias-grimoire-leaf-face orias-grimoire-paper-right absolute inset-0 px-7 py-6 pr-12 overflow-hidden border-l border-[#D4DBE6]/80">
                    {pages[flip.frontIdx] && renderPageSheet(pages[flip.frontIdx])}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(82,39,204,0.08) 0%, rgba(255,255,255,0.45) 48%, rgba(255,212,38,0.12) 100%)',
                      }}
                    />
                  </div>

                  {/* Back Side of Turning Paper (Soft Crystal Parchment Reverse) */}
                  <div className="orias-grimoire-leaf-back orias-grimoire-paper-left absolute inset-0 flex flex-col items-center justify-center p-8 border-r border-[#D4DBE6]/80">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#EFEAFE] via-[#E5F4FF] to-[#FFF8D4] border border-[#93D2FF]/70 flex items-center justify-center shadow-inner">
                      <FourPointStar size={26} />
                    </div>
                    <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-widest text-[#5227CC]/70">
                      {bookTitle}
                    </p>
                  </div>
                </div>
              )}

              {/* Interactive Corner Paper-Curl Hint (Bottom-Right when Next Page Available) */}
              {!isLast && (
                <button
                  type="button"
                  aria-label="Balik ke halaman berikutnya"
                  title="Klik untuk membalik halaman"
                  onClick={() => goToPage(pageIdx + 1)}
                  className="hidden sm:block orias-grimoire-corner-curl absolute bottom-[62px] right-0 w-6 h-6 z-20 cursor-pointer rounded-tl-[8px] shadow-[-2px_-2px_6px_rgba(82,39,204,0.12)]"
                />
              )}

              {/* Bottom Navigation Rail */}
              <div className="px-5 sm:px-7 py-3.5 border-t border-[#E3E9F4] bg-white/92 flex items-center justify-between gap-3 shrink-0 z-10">
                <OriasButton
                  variant="outline"
                  size="sm"
                  iconId="chevron-left"
                  disabled={isFirst}
                  data-testid={`${testId}-prev`}
                  onClick={() => goToPage(pageIdx - 1)}
                >
                  <span>Sebelumnya</span>
                </OriasButton>

                {/* Page Dots Indicator */}
                <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                  {pages.map((pg, idx) => (
                    <button
                      key={pg.id}
                      type="button"
                      tabIndex={-1}
                      onClick={() => goToPage(idx)}
                      className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === pageIdx
                          ? 'w-6 bg-gradient-to-r from-[#5227CC] via-[#49A6F2] to-[#FFD426]'
                          : 'w-2 bg-[#D4DBE6] hover:bg-[#93D2FF]'
                      }`}
                    />
                  ))}
                </div>

                {isLast ? (
                  <OriasButton
                    variant="citrine"
                    size="sm"
                    iconId="spark-prism"
                    data-testid={`${testId}-finish`}
                    onClick={() => {
                      onFinish?.();
                      onClose();
                    }}
                  >
                    <span>{finishLabel}</span>
                  </OriasButton>
                ) : (
                  <OriasButton
                    variant="primary"
                    size="sm"
                    iconId="chevron-right"
                    data-testid={`${testId}-next`}
                    onClick={() => goToPage(pageIdx + 1)}
                  >
                    <span>Berikutnya</span>
                  </OriasButton>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
}
