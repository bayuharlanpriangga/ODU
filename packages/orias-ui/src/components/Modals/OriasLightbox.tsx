import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type WheelEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { OriasBadge } from '../AvatarTag/OriasBadge';
import { OriasAnimatedIcon } from '../Icons/UIIcons/OriasIcon';

export interface OriasLightboxItem {
  id: string;
  /** Image URL (optional if `content` ReactNode is supplied) */
  src?: string;
  /** Custom artwork / React element displayed inside the mirror stage */
  content?: ReactNode;
  /** Optional thumbnail preview override */
  thumbnail?: ReactNode;
  alt: string;
  title?: string;
  caption?: string;
  tag?: string;
}

export interface OriasLightboxProps {
  open: boolean;
  onClose: () => void;
  items: readonly OriasLightboxItem[];
  /** Controlled active slide index */
  index?: number;
  /** Initial index when uncontrolled */
  defaultIndex?: number;
  onIndexChange?: (nextIndex: number) => void;
  /** Loop around at first/last slide (default `true`) */
  loop?: boolean;
  /** Show bottom thumbnail filmstrip (default `true`) */
  showThumbnails?: boolean;
  testId?: string;
}

const ZOOM_STEPS = [1, 1.5, 2.25, 3] as const;

/** Ambient Astrolabe Celestial Observatory Backdrop Rings behind the Scrying Mirror */
function ScryingObservatoryBackdrop() {
  return (
    <svg
      viewBox="0 0 1200 800"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-55"
    >
      <defs>
        <radialGradient id="orias-lb-nebula" cx="50%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#5227CC" stopOpacity="0.42" />
          <stop offset="48%" stopColor="#2563EB" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0D0722" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#orias-lb-nebula)" />

      {/* Concentric Celestial Astrolabe Orbit Rings */}
      <circle cx="600" cy="400" r="340" stroke="#93D2FF" strokeOpacity="0.18" strokeWidth="1.4" strokeDasharray="8 10" />
      <circle cx="600" cy="400" r="272" stroke="#FFD426" strokeOpacity="0.22" strokeWidth="1.2" />
      <circle cx="600" cy="400" r="420" stroke="#C4B5FD" strokeOpacity="0.12" strokeWidth="1.1" strokeDasharray="3 9" />

      {/* Cardinal Starlight Compass Points */}
      <path d="M600 44 L604 56 L616 60 L604 64 L600 76 L596 64 L584 60 L596 56 Z" fill="#FFD426" opacity="0.7" />
      <path d="M600 724 L603 734 L613 737 L603 740 L600 750 L597 740 L587 737 L597 734 Z" fill="#93D2FF" opacity="0.65" />
      <path d="M244 396 L248 406 L258 410 L248 414 L244 424 L240 414 L230 410 L240 406 Z" fill="#FFD426" opacity="0.55" />
      <path d="M956 396 L960 406 L970 410 L960 414 L956 424 L952 414 L942 410 L952 406 Z" fill="#93D2FF" opacity="0.55" />

      {/* Scattered Twinkling Stardust */}
      <circle cx="170" cy="180" r="2.2" fill="#FFD426" opacity="0.7" />
      <circle cx="1020" cy="165" r="2.4" fill="#93D2FF" opacity="0.75" />
      <circle cx="145" cy="610" r="2" fill="#C4B5FD" opacity="0.6" />
      <circle cx="1060" cy="625" r="2.5" fill="#FFD426" opacity="0.65" />
      <circle cx="320" cy="140" r="1.6" fill="#FFFFFF" opacity="0.5" />
      <circle cx="885" cy="665" r="1.8" fill="#FFFFFF" opacity="0.5" />
    </svg>
  );
}

/** Whimsical Archmage Witch-Hat & Crescent Moon Scrying Crown perched on the Mirror */
function ScryingMirrorCrown() {
  const uid = useId().replace(/:/g, '');
  const grad = `orias-lb-crown-${uid}`;
  return (
    <svg
      width="110"
      height="38"
      viewBox="0 0 116 40"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none drop-shadow-[0_6px_14px_rgba(255,212,38,0.35)]"
    >
      <defs>
        <linearGradient id={grad} x1="40" y1="4" x2="76" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93D2FF" />
          <stop offset="48%" stopColor="#6D4AFF" />
          <stop offset="100%" stopColor="#2A116B" />
        </linearGradient>
      </defs>
      {/* Golden Ornamental Scroll Wings */}
      <path d="M 8 31 C 18 22, 30 23, 38 30" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 108 31 C 98 22, 86 23, 78 30" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="24" cy="24" r="2.4" fill="#93D2FF" stroke="#1A1429" strokeWidth="1" />
      <circle cx="92" cy="24" r="2.4" fill="#93D2FF" stroke="#1A1429" strokeWidth="1" />

      {/* Crescent Moon Aura Behind Hat */}
      <path
        d="M 52 9 C 43 12, 39 20, 42 28 C 46 34, 58 36, 67 32 C 58 32, 50 26, 49 18 C 48.5 14, 50 11, 52 9 Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Playful Witch Hat */}
      <path
        d="M 36 31 C 46 26.5, 70 26.5, 80 31 C 70 35.2, 46 35.2, 36 31 Z"
        fill={`url(#${grad})`}
        stroke="#1A1429"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M 46 29 C 49 17.5, 55 8.5, 67 5.5 C 70.5 4.8, 72.5 7.5, 70 10.2 C 67.5 13, 66.5 16, 69 21.5 L 71 29 Z"
        fill={`url(#${grad})`}
        stroke="#1A1429"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M 47 27.6 C 54 25.5, 63 25.5, 70.5 27.6" stroke="#FFD426" strokeWidth="3.4" strokeLinecap="round" />

      {/* Center Sparkling Star Buckle & Orbiting Twin Stars */}
      <path d="M 58.5 21 L 60.1 25.2 L 64.3 26.8 L 60.1 28.4 L 58.5 32.6 L 56.9 28.4 L 52.7 26.8 L 56.9 25.2 Z" fill="#FFD426" stroke="#1A1429" strokeWidth="1" />
      <path d="M 16 11 L 17.4 14.8 L 21.2 16.2 L 17.4 17.6 L 16 21.4 L 14.6 17.6 L 10.8 16.2 L 14.6 14.8 Z" fill="#FFD426" />
      <path d="M 100 11 L 101.3 14.4 L 104.7 15.7 L 101.3 17 L 100 20.4 L 98.7 17 L 95.3 15.7 L 98.7 14.4 Z" fill="#93D2FF" />
    </svg>
  );
}

/** Ornate Golden Corner Clasp for the Scrying Mirror */
function MirrorCornerClasp({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  const cls =
    pos === 'tl'
      ? '-top-[7px] -left-[7px]'
      : pos === 'tr'
        ? '-top-[7px] -right-[7px] scale-x-[-1]'
        : pos === 'bl'
          ? '-bottom-[7px] -left-[7px] scale-y-[-1]'
          : '-bottom-[7px] -right-[7px] scale-[-1]';

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 drop-shadow-[0_3px_8px_rgba(255,212,38,0.45)] ${cls}`}
    >
      <path
        d="M 4 30 L 4 12 C 4 7, 7 4, 12 4 L 30 4"
        stroke="#FFD426"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M 9 23 L 9 14 C 9 11, 11 9, 14 9 L 23 9"
        stroke="#93D2FF"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <path
        d="M 9 4.5 L 10.6 8.2 L 14.3 9.8 L 10.6 11.4 L 9 15.1 L 7.4 11.4 L 3.7 9.8 L 7.4 8.2 Z"
        fill="#FFFFFF"
        stroke="#5227CC"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * OriasLightbox — Playful Archmage Scrying Mirror Fullscreen Viewer
 * Features an animated astrolabe starlight observatory backdrop, perched witch-hat
 * & crescent-moon mirror crown, gilded corner clasps, floating crystal glass docks,
 * zoom/drag-pan/swipe controls, and a glowing star-pointed filmstrip.
 */
export function OriasLightbox({
  open,
  onClose,
  items,
  index,
  defaultIndex = 0,
  onIndexChange,
  loop = true,
  showThumbnails = true,
  testId = 'orias-lightbox',
}: OriasLightboxProps) {
  const isControlled = index !== undefined;
  const [internalIndex, setInternalIndex] = useState(defaultIndex);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [swipeDx, setSwipeDx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragOriginRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const count = items.length;
  const safeIndex =
    count > 0 ? Math.max(0, Math.min(count - 1, isControlled ? index! : internalIndex)) : 0;
  const current = items[safeIndex];

  const resetTransform = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSwipeDx(0);
  }, []);

  const goTo = useCallback(
    (next: number) => {
      if (count <= 0) return;
      const target = loop
        ? ((next % count) + count) % count
        : Math.max(0, Math.min(count - 1, next));
      if (!isControlled) setInternalIndex(target);
      onIndexChange?.(target);
      resetTransform();
    },
    [count, loop, isControlled, onIndexChange, resetTransform]
  );

  const zoomIn = useCallback(() => {
    setZoom((prev) => ZOOM_STEPS.find((s) => s > prev + 0.05) ?? ZOOM_STEPS[ZOOM_STEPS.length - 1]);
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((prev) => {
      const reversed = [...ZOOM_STEPS].reverse();
      const next = reversed.find((s) => s < prev - 0.05) ?? 1;
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const toggleDoubleClickZoom = () => {
    if (zoom > 1.1) resetTransform();
    else setZoom(2.25);
  };

  useEffect(() => {
    if (!open) {
      resetTransform();
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(safeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(safeIndex - 1);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-') {
        e.preventDefault();
        zoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        resetTransform();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, goTo, safeIndex, zoomIn, zoomOut, resetTransform]);

  if (!open || !current) return null;

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragOriginRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const origin = dragOriginRef.current;
    if (!origin) return;
    const dx = e.clientX - origin.x;
    const dy = e.clientY - origin.y;
    if (zoom > 1.05) setPan({ x: origin.panX + dx, y: origin.panY + dy });
    else if (count > 1) setSwipeDx(dx);
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current) return;
    dragOriginRef.current = null;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (zoom <= 1.05 && count > 1) {
      if (swipeDx < -64) goTo(safeIndex + 1);
      else if (swipeDx > 64) goTo(safeIndex - 1);
      else setSwipeDx(0);
    }
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (e.deltaY < 0) zoomIn();
    else if (e.deltaY > 0) zoomOut();
  };

  const canPrev = loop || safeIndex > 0;
  const canNext = loop || safeIndex < count - 1;

  const node = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title ?? current.alt}
      data-testid={testId}
      className="fixed inset-0 z-[85] flex flex-col bg-[#0D0722]/94 backdrop-blur-lg text-white orias-atelier-backdrop-in select-none overflow-hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Living Astrolabe Observatory Starfield */}
      <ScryingObservatoryBackdrop />

      {/* Floating Celestial Top Dock */}
      <div className="relative z-20 px-4 sm:px-6 pt-4 flex justify-center">
        <div className="w-full max-w-5xl rounded-[18px] border border-[#93D2FF]/30 bg-[#1B1046]/80 backdrop-blur-xl px-4 py-2.5 shadow-[0_12px_34px_rgba(6,3,22,0.55)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <OriasBadge shape="crystal" tone="glass" size="sm" sparkle>
              {safeIndex + 1} / {count}
            </OriasBadge>
            {current.title && (
              <p className="font-display text-sm sm:text-base font-extrabold text-white truncate">
                {current.title}
              </p>
            )}
            {current.tag && (
              <span className="hidden sm:inline-flex">
                <OriasBadge shape="cloud" tone="glass" size="sm">
                  {current.tag}
                </OriasBadge>
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="inline-flex items-center gap-1 p-1 rounded-[12px] bg-[#110830]/80 border border-white/15">
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= 1}
                aria-label="Perkecil"
                className="w-7 h-7 rounded-[8px] hover:bg-[#5227CC]/75 disabled:opacity-35 inline-flex items-center justify-center font-mono text-sm font-extrabold transition cursor-pointer"
              >
                −
              </button>
              <button
                type="button"
                onClick={resetTransform}
                aria-label="Reset zoom"
                className="h-7 px-2 rounded-[8px] hover:bg-white/12 font-mono text-[11px] font-extrabold text-[#FFD426] tabular-nums transition cursor-pointer"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
                aria-label="Perbesar"
                className="w-7 h-7 rounded-[8px] hover:bg-[#5227CC]/75 disabled:opacity-35 inline-flex items-center justify-center font-mono text-sm font-extrabold transition cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Lightbox"
              data-testid={`${testId}-close`}
              className="ml-1.5 w-9 h-9 rounded-[12px] border-[1.75px] border-[#FFD426]/70 bg-gradient-to-br from-[#6D4AFF] via-[#5227CC] to-[#2A116B] hover:brightness-115 text-[#FFD426] inline-flex items-center justify-center transition-all hover:rotate-90 active:scale-95 cursor-pointer shadow-[0_3px_0_rgba(12,6,34,0.7),0_0_16px_rgba(255,212,38,0.28)]"
            >
              <OriasAnimatedIcon iconId="close" size={14} variant="inverse" compact />
            </button>
          </div>
        </div>
      </div>

      {/* Center Enchanted Scrying Mirror Stage */}
      <div
        className="relative z-10 flex-1 min-h-0 flex items-center justify-center overflow-hidden px-4 sm:px-20 py-6"
        onWheel={handleWheel}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {/* Sculpted Left Crescent-Star Medallion Arrow */}
        {count > 1 && canPrev && (
          <button
            type="button"
            onClick={() => goTo(safeIndex - 1)}
            aria-label="Media sebelumnya"
            data-testid={`${testId}-prev`}
            className="group absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-[16px] border-[1.8px] border-[#93D2FF]/55 bg-gradient-to-br from-[#2B176D]/90 to-[#140A38]/95 hover:border-[#FFD426] hover:from-[#5227CC] hover:to-[#3B55E6] text-white inline-flex items-center justify-center shadow-[0_4px_0_rgba(8,4,22,0.75),0_0_24px_rgba(82,39,204,0.45)] transition-all hover:scale-110 active:scale-95 cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform">
              <path d="M12.5 4.5L7 10L12.5 15.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="14.5" cy="10" r="1.6" fill="#FFD426" />
            </svg>
          </button>
        )}

        {/* Zoomable & Swipeable Scrying Mirror */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={toggleDoubleClickZoom}
          className={`relative max-w-full max-h-full flex items-center justify-center touch-none ${
            zoom > 1.05 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
          }`}
          style={{
            transform: `translate3d(${pan.x + swipeDx}px, ${pan.y}px, 0) scale(${zoom})`,
            transition: isDragging ? 'none' : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className="relative pt-3">
            {/* Perched Archmage Witch-Hat & Moon Crown */}
            <div className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-30">
              <ScryingMirrorCrown />
            </div>

            {/* Ornate Double-Bezel Crystal Mirror Frame */}
            <div className="relative p-[2.5px] rounded-[26px] bg-gradient-to-br from-[#FFD426] via-[#93D2FF] to-[#7C5AF0] shadow-[0_0_70px_-14px_rgba(82,39,204,0.75),0_26px_64px_rgba(0,0,0,0.65)]">
              <MirrorCornerClasp pos="tl" />
              <MirrorCornerClasp pos="tr" />
              <MirrorCornerClasp pos="bl" />
              <MirrorCornerClasp pos="br" />

              <div className="rounded-[23.5px] overflow-hidden bg-[#140D30] ring-1 ring-inset ring-white/25 flex items-center justify-center">
                {current.content ? (
                  <div className="max-w-[82vw] max-h-[58vh] flex items-center justify-center">
                    {current.content}
                  </div>
                ) : (
                  <img
                    src={current.src}
                    alt={current.alt}
                    draggable={false}
                    className="block max-w-[84vw] max-h-[58vh] object-contain"
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sculpted Right Crescent-Star Medallion Arrow */}
        {count > 1 && canNext && (
          <button
            type="button"
            onClick={() => goTo(safeIndex + 1)}
            aria-label="Media berikutnya"
            data-testid={`${testId}-next`}
            className="group absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-[16px] border-[1.8px] border-[#93D2FF]/55 bg-gradient-to-br from-[#2B176D]/90 to-[#140A38]/95 hover:border-[#FFD426] hover:from-[#5227CC] hover:to-[#3B55E6] text-white inline-flex items-center justify-center shadow-[0_4px_0_rgba(8,4,22,0.75),0_0_24px_rgba(82,39,204,0.45)] transition-all hover:scale-110 active:scale-95 cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M7.5 4.5L13 10L7.5 15.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="5.5" cy="10" r="1.6" fill="#FFD426" />
            </svg>
          </button>
        )}
      </div>

      {/* Floating Bottom Caption & Star-Pointed Filmstrip Tray */}
      <div className="relative z-20 px-4 sm:px-6 pb-4 flex flex-col items-center gap-2.5">
        {current.caption && (
          <p className="text-xs sm:text-sm text-[#DDE6FF] text-center max-w-2xl drop-shadow">
            {current.caption}
          </p>
        )}

        {showThumbnails && count > 1 && (
          <div className="inline-flex items-center justify-center gap-2.5 px-3.5 py-2 rounded-[18px] border border-[#93D2FF]/25 bg-[#1B1046]/80 backdrop-blur-xl shadow-[0_10px_28px_rgba(6,3,22,0.55)] overflow-x-auto max-w-full">
            {items.map((item, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Tampilkan ${item.title ?? item.alt}`}
                  className="relative flex flex-col items-center pt-2 shrink-0 cursor-pointer group"
                >
                  {/* Tiny Floating Citrine Star Pointer Above Active Thumbnail */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-0.5 text-[10px] leading-none transition-all duration-200 ${
                      active
                        ? 'text-[#FFD426] opacity-100 scale-110 drop-shadow-[0_0_6px_rgba(255,212,38,0.85)]'
                        : 'opacity-0 scale-50'
                    }`}
                  >
                    ✦
                  </span>

                  <span
                    className={`relative block w-14 h-10 sm:w-16 sm:h-11 rounded-[11px] overflow-hidden border-2 transition-all ${
                      active
                        ? 'border-[#FFD426] scale-105 shadow-[0_0_18px_rgba(255,212,38,0.45)]'
                        : 'border-white/20 opacity-60 group-hover:opacity-100 group-hover:border-[#93D2FF]'
                    }`}
                  >
                    {item.thumbnail ? (
                      <span className="w-full h-full flex items-center justify-center bg-[#241659]">
                        {item.thumbnail}
                      </span>
                    ) : item.src ? (
                      <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                    ) : (
                      <span className="w-full h-full flex items-center justify-center bg-[#241659] text-[10px] font-mono text-[#93D2FF]">
                        ✦ {idx + 1}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}
