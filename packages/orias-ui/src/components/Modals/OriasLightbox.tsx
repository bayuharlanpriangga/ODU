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
import { OriasScrollArea } from '../Bars/OriasScrollBar';
import { createPortal } from 'react-dom';
import { OriasBadge } from '../AvatarTag/Badge/OriasBadge';
import { OriasNumberInput } from '../Forms/OriasNumberInput';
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

const ZOOM_MIN_PERCENT = 100;
const ZOOM_MAX_PERCENT = 300;
const ZOOM_STEP_PERCENT = 25;

/** Ambient Astrolabe Celestial Observatory Backdrop Rings behind the Scrying Mirror */
function ScryingObservatoryBackdrop() {
  const uid = useId().replace(/:/g, '');
  const auraGrad = `orias-lb-aura-${uid}`;
  return (
    <svg
      viewBox="0 0 1200 800"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80"
    >
      <defs>
        <radialGradient id={auraGrad} cx="50%" cy="48%" r="54%">
          <stop offset="0%" stopColor="#7C5AF0" stopOpacity="0.18" />
          <stop offset="48%" stopColor="#49A6F2" stopOpacity="0.12" />
          <stop offset="82%" stopColor="#FFD426" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#F4F5F8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="800" fill={`url(#${auraGrad})`} />

      {/* Concentric Celestial Astrolabe Orbit Rings */}
      <circle cx="600" cy="400" r="340" stroke="#49A6F2" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="8 10" />
      <circle cx="600" cy="400" r="272" stroke="#E5B800" strokeOpacity="0.34" strokeWidth="1.2" />
      <circle cx="600" cy="400" r="420" stroke="#5227CC" strokeOpacity="0.16" strokeWidth="1.1" strokeDasharray="3 9" />

      {/* Cardinal Starlight Compass Points */}
      <path d="M600 44 L604 56 L616 60 L604 64 L600 76 L596 64 L584 60 L596 56 Z" fill="#FFD426" stroke="#5227CC" strokeWidth="0.8" opacity="0.85" />
      <path d="M600 724 L603 734 L613 737 L603 740 L600 750 L597 740 L587 737 L597 734 Z" fill="#49A6F2" opacity="0.72" />
      <path d="M244 396 L248 406 L258 410 L248 414 L244 424 L240 414 L230 410 L240 406 Z" fill="#FFD426" stroke="#5227CC" strokeWidth="0.7" opacity="0.72" />
      <path d="M956 396 L960 406 L970 410 L960 414 L956 424 L952 414 L942 410 L952 406 Z" fill="#49A6F2" opacity="0.72" />

      {/* Scattered Twinkling Stardust */}
      <circle cx="170" cy="180" r="2.6" fill="#FFD426" opacity="0.82" />
      <circle cx="1020" cy="165" r="2.6" fill="#49A6F2" opacity="0.78" />
      <circle cx="145" cy="610" r="2.3" fill="#7C5AF0" opacity="0.62" />
      <circle cx="1060" cy="625" r="2.6" fill="#FFD426" opacity="0.75" />
      <circle cx="320" cy="140" r="1.9" fill="#5227CC" opacity="0.45" />
      <circle cx="885" cy="665" r="2" fill="#49A6F2" opacity="0.55" />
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

  const setZoomFromPercent = useCallback((percent: number) => {
    const clamped = Math.max(ZOOM_MIN_PERCENT, Math.min(ZOOM_MAX_PERCENT, Math.round(percent)));
    const nextZoom = clamped / 100;
    setZoom(nextZoom);
    if (nextZoom <= 1) {
      setPan({ x: 0, y: 0 });
    }
  }, []);

  const zoomIn = useCallback(() => {
    setZoom((prev) => {
      const nextPercent = Math.min(
        ZOOM_MAX_PERCENT,
        Math.round(prev * 100) + ZOOM_STEP_PERCENT
      );
      return nextPercent / 100;
    });
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((prev) => {
      const nextPercent = Math.max(
        ZOOM_MIN_PERCENT,
        Math.round(prev * 100) - ZOOM_STEP_PERCENT
      );
      if (nextPercent <= 100) setPan({ x: 0, y: 0 });
      return nextPercent / 100;
    });
  }, []);

  const toggleDoubleClickZoom = () => {
    if (zoom > 1.1) resetTransform();
    else setZoom(2);
  };

  useEffect(() => {
    if (!open) {
      resetTransform();
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight') {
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

  const zoomPercent = Math.round(zoom * 100);

  const node = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title ?? current.alt}
      data-testid={testId}
      className="fixed inset-0 z-[85] flex flex-col bg-gradient-to-br from-[#F3EFFF]/92 via-[#ECF5FF]/90 to-[#FFFDF4]/92 backdrop-blur-xl text-[#1A1429] orias-atelier-backdrop-in select-none overflow-hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Living Luminous Astrolabe Observatory Backdrop */}
      <ScryingObservatoryBackdrop />

      {/* Floating Luminous Crystal Top Dock (harmonized with OriasNumberInput) */}
      <div className="relative z-20 px-4 sm:px-6 pt-4 flex justify-center">
        <div className="relative overflow-visible w-full max-w-5xl rounded-[20px] border-[1.75px] border-[#D4C7FA] bg-gradient-to-r from-[#FAF8FF]/95 via-white/95 to-[#F2F8FF]/95 backdrop-blur-xl px-4 py-2.5 shadow-[0_4px_0_rgba(147,210,255,0.45),0_18px_40px_-18px_rgba(82,39,204,0.28)] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
          {/* 4-Color Orias Top Prism Accent Hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-[2.5px] rounded-full"
            style={{
              background: 'linear-gradient(90deg, #5227CC 0%, #49A6F2 55%, #FFD426 100%)',
            }}
          />

          <div className="flex items-center gap-2.5 min-w-0">
            <OriasBadge shape="crown" tone="amethyst" size="sm" sparkle>
              {safeIndex + 1} / {count}
            </OriasBadge>
            {current.title && (
              <p className="font-display text-sm sm:text-base font-extrabold text-[#1A1429] truncate">
                {current.title}
              </p>
            )}
            {current.tag && (
              <span className="hidden md:inline-flex">
                <OriasBadge shape="cloud" tone="ice" size="sm">
                  {current.tag}
                </OriasBadge>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Native OriasNumberInput Zoom Stepper */}
            <OriasNumberInput
              value={zoomPercent}
              onChange={setZoomFromPercent}
              min={ZOOM_MIN_PERCENT}
              max={ZOOM_MAX_PERCENT}
              step={ZOOM_STEP_PERCENT}
              format="percent"
              size="sm"
              containerClassName="w-[144px] !space-y-0"
              testId={`${testId}-zoom-stepper`}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Lightbox"
              data-testid={`${testId}-close`}
              className="w-10 h-10 rounded-[14px] border-[1.75px] border-[#C9BAF5] bg-gradient-to-b from-[#FAF7FF] via-white to-[#EFF7FF] hover:border-[#5227CC] hover:from-[#F1EAFF] hover:to-[#E5F2FF] text-[#5227CC] inline-flex items-center justify-center transition-all hover:rotate-90 active:scale-95 cursor-pointer shadow-[0_3px_0_rgba(82,39,204,0.18),inset_0_1px_0_rgba(255,255,255,0.95)]"
            >
              <OriasAnimatedIcon iconId="close" size={14} variant="duotone-purple" compact />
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
        {/* Sculpted Left Luminous Crystal Medallion Arrow */}
        {count > 1 && canPrev && (
          <button
            type="button"
            onClick={() => goTo(safeIndex - 1)}
            aria-label="Media sebelumnya"
            data-testid={`${testId}-prev`}
            className="group absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-[16px] border-[1.75px] border-[#C9BAF5] bg-gradient-to-b from-[#FAF7FF] via-white to-[#EFF7FF] hover:border-[#5227CC] hover:from-[#6D4AFF] hover:to-[#5227CC] text-[#5227CC] hover:text-white inline-flex items-center justify-center shadow-[0_4px_0_rgba(82,39,204,0.18),0_14px_26px_-12px_rgba(82,39,204,0.3)] transition-all hover:scale-110 active:scale-95 cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform">
              <path d="M12.5 4.5L7 10L12.5 15.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="14.5" cy="10" r="1.7" fill="#FFD426" />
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
            <div className="relative p-[2.5px] rounded-[26px] bg-gradient-to-br from-[#5227CC] via-[#49A6F2] to-[#FFD426] shadow-[0_10px_0_rgba(147,210,255,0.34),0_28px_60px_-20px_rgba(82,39,204,0.36)]">
              <MirrorCornerClasp pos="tl" />
              <MirrorCornerClasp pos="tr" />
              <MirrorCornerClasp pos="bl" />
              <MirrorCornerClasp pos="br" />

              <div className="rounded-[23.5px] overflow-hidden bg-white ring-1 ring-inset ring-white/80 flex items-center justify-center">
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

        {/* Sculpted Right Luminous Crystal Medallion Arrow */}
        {count > 1 && canNext && (
          <button
            type="button"
            onClick={() => goTo(safeIndex + 1)}
            aria-label="Media berikutnya"
            data-testid={`${testId}-next`}
            className="group absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-[16px] border-[1.75px] border-[#C9BAF5] bg-gradient-to-b from-[#FAF7FF] via-white to-[#EFF7FF] hover:border-[#5227CC] hover:from-[#6D4AFF] hover:to-[#5227CC] text-[#5227CC] hover:text-white inline-flex items-center justify-center shadow-[0_4px_0_rgba(82,39,204,0.18),0_14px_26px_-12px_rgba(82,39,204,0.3)] transition-all hover:scale-110 active:scale-95 cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M7.5 4.5L13 10L7.5 15.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="5.5" cy="10" r="1.7" fill="#FFD426" />
            </svg>
          </button>
        )}
      </div>

      {/* Floating Bottom Caption & Luminous Crystal Filmstrip Tray */}
      <div className="relative z-20 px-4 sm:px-6 pb-4 flex flex-col items-center gap-2.5">
        {current.caption && (
          <p className="text-xs sm:text-sm font-medium text-[#3E3756] text-center max-w-2xl px-3.5 py-1 rounded-[12px] bg-white/75 backdrop-blur-md border border-[#E2DAF8]">
            {current.caption}
          </p>
        )}

        {showThumbnails && count > 1 && (
          <OriasScrollArea
            orientation="horizontal"
            surface="inset"
            edgeInset={10}
            depKey={items.length}
            className="max-w-full rounded-[20px] border-[1.75px] border-[#D4C7FA] bg-gradient-to-r from-[#FAF8FF]/95 via-white/95 to-[#F2F8FF]/95 backdrop-blur-xl shadow-[0_4px_0_rgba(147,210,255,0.42),0_16px_34px_-16px_rgba(82,39,204,0.24)]"
            viewportClassName="inline-flex items-center justify-center gap-2.5 px-3.5 py-2"
          >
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
                        ? 'text-[#E5B800] opacity-100 scale-110 drop-shadow-[0_0_5px_rgba(255,212,38,0.85)]'
                        : 'opacity-0 scale-50'
                    }`}
                  >
                    ✦
                  </span>

                  <span
                    className={`relative block w-14 h-10 sm:w-16 sm:h-11 rounded-[12px] overflow-hidden border-2 transition-all ${
                      active
                        ? 'border-[#5227CC] scale-105 shadow-[0_3px_0_rgba(82,39,204,0.28),0_0_0_2px_rgba(255,212,38,0.55)]'
                        : 'border-[#DCE5F5] opacity-70 group-hover:opacity-100 group-hover:border-[#49A6F2]'
                    }`}
                  >
                    {item.thumbnail ? (
                      <span className="w-full h-full flex items-center justify-center bg-[#F5F1FF]">
                        {item.thumbnail}
                      </span>
                    ) : item.src ? (
                      <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                    ) : (
                      <span className="w-full h-full flex items-center justify-center bg-[#F5F1FF] text-[10px] font-mono font-bold text-[#5227CC]">
                        ✦ {idx + 1}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </OriasScrollArea>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(node, document.body) : node;
}
