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

export interface OriasCarouselSlide {
  id: string;
  content: ReactNode;
  ariaLabel?: string;
}

export interface OriasCarouselProps {
  slides: readonly OriasCarouselSlide[];
  /** Controlled active slide index */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (nextIndex: number) => void;
  /** Wrap around at ends (default `true`) */
  loop?: boolean;
  /** Auto-advance slides automatically (default `true`; set `false` for manual-only swipe) */
  autoPlay?: boolean;
  /** Customizable auto-slide duration in milliseconds (default `4500`, min `1200`) */
  intervalMs?: number;
  /** Pause countdown while pointer hovers over carousel (default `true`) */
  pauseOnHover?: boolean;
  /** Show the floating Constellation Chrono-Star indicator underneath (default `true`) */
  showIndicators?: boolean;
  /** Show whimsical perched Archmage crown crest atop the frame (default `true`) */
  showCrest?: boolean;
  /** Optional click handler per slide (ideal for opening `OriasLightbox`) */
  onSlideClick?: (index: number) => void;
  className?: string;
  testId?: string;
}

/** Whimsical Perched Archmage Hat + Crescent Star Crest atop the Spell Deck */
function CarouselArchmageCrest() {
  const uid = useId().replace(/:/g, '');
  const hatGrad = `orias-car-hat-${uid}`;
  return (
    <svg
      width="86"
      height="32"
      viewBox="0 0 92 34"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none drop-shadow-[0_4px_8px_rgba(82,39,204,0.28)]"
    >
      <defs>
        <linearGradient id={hatGrad} x1="30" y1="3" x2="62" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="55%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#2A116B" />
        </linearGradient>
      </defs>
      <path d="M 8 25 C 16 20, 24 22, 30 25" stroke="#93D2FF" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 84 25 C 76 20, 68 22, 62 25" stroke="#93D2FF" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M 16 12 L 17.5 15.8 L 21.3 17.3 L 17.5 18.8 L 16 22.6 L 14.5 18.8 L 10.7 17.3 L 14.5 15.8 Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M 76 12 L 77.3 15.2 L 80.5 16.5 L 77.3 17.8 L 76 21 L 74.7 17.8 L 71.5 16.5 L 74.7 15.2 Z"
        fill="#93D2FF"
        stroke="#1A1429"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      <path
        d="M 27 25.5 C 35 21.5, 57 21.5, 65 25.5 C 57 29.2, 35 29.2, 27 25.5 Z"
        fill={`url(#${hatGrad})`}
        stroke="#1A1429"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M 35 23.8 C 37 14.5, 42 6.8, 52.5 4.2 C 55.5 3.5, 57.5 5.8, 55.2 8.4 C 53 10.8, 52 13, 54.5 17.5 L 56.5 23.8 Z"
        fill={`url(#${hatGrad})`}
        stroke="#1A1429"
        strokeWidth="1.85"
        strokeLinejoin="round"
      />
      <path d="M 35.8 22.4 C 42 20.6, 50 20.6, 56 22.4" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M 46 16.5 L 47.4 20.1 L 51 21.5 L 47.4 22.9 L 46 26.5 L 44.6 22.9 L 41 21.5 L 44.6 20.1 Z"
        fill="#FFD426"
        stroke="#1A1429"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Ornate Gilded Arcane Corner Bracket */
function ArcaneCornerClasp({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const posClass =
    position === 'tl'
      ? '-top-[4px] -left-[4px]'
      : position === 'tr'
        ? '-top-[4px] -right-[4px] scale-x-[-1]'
        : position === 'bl'
          ? '-bottom-[4px] -left-[4px] scale-y-[-1]'
          : '-bottom-[4px] -right-[4px] scale-[-1]';

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 ${posClass}`}
    >
      <path d="M 3 22 L 3 9 C 3 5.5, 5.5 3, 9 3 L 22 3" stroke="#FFD426" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 3 22 L 3 9 C 3 5.5, 5.5 3, 9 3 L 22 3" stroke="#1A1429" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.45" />
      <path d="M 7 4.2 L 8.2 6.8 L 10.8 8 L 8.2 9.2 L 7 11.8 L 5.8 9.2 L 3.2 8 L 5.8 6.8 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="0.9" />
    </svg>
  );
}

const STAR_PATH_LENGTH = 100;
const ACTIVE_STAR_PATH =
  'M 20 3.8 C 21.4 3.8, 23.4 10.6, 24.8 12.1 C 26.2 13.4, 34.4 12.8, 35.5 14.4 C 36.6 16, 30.8 20.8, 30.2 22.6 C 29.7 24.5, 32.5 32.2, 30.9 33.4 C 29.4 34.6, 22.5 30.5, 20 30.5 C 17.5 30.5, 10.6 34.6, 9.1 33.4 C 7.5 32.2, 10.3 24.5, 9.8 22.6 C 9.2 20.8, 3.4 16, 4.5 14.4 C 5.6 12.8, 13.8 13.4, 15.2 12.1 C 16.6 10.6, 18.6 3.8, 20 3.8 Z';

const STAR_BURST_PARTICLES: readonly {
  tx: string;
  ty: string;
  color: string;
  size: number;
  delay: string;
}[] = [
  { tx: '-16px', ty: '-14px', color: '#FFD426', size: 8, delay: '0ms' },
  { tx: '17px', ty: '-13px', color: '#49A6F2', size: 7, delay: '35ms' },
  { tx: '20px', ty: '4px', color: '#FFD426', size: 6, delay: '65ms' },
  { tx: '-19px', ty: '6px', color: '#93D2FF', size: 7, delay: '50ms' },
  { tx: '11px', ty: '16px', color: '#7C5AF0', size: 6, delay: '80ms' },
  { tx: '-10px', ty: '15px', color: '#FFD426', size: 6, delay: '95ms' },
];

/**
 * OriasCarousel — Enchanted Auto-Gliding Archmage Spell-Deck Carousel
 * Swipe/drag directly on the deck with zero intrusive arrow buttons. Auto-advances on a
 * customizable `intervalMs` timer synced 1:1 with a floating Celestial Constellation of
 * sculpted wishing stars and a live radial spell-charge countdown ring around the active star.
 */
export function OriasCarousel({
  slides,
  index,
  defaultIndex = 0,
  onIndexChange,
  loop = true,
  autoPlay = true,
  intervalMs = 4500,
  pauseOnHover = true,
  showIndicators = true,
  showCrest = true,
  onSlideClick,
  className = '',
  testId = 'orias-carousel',
}: OriasCarouselProps) {
  const uid = useId().replace(/:/g, '');
  const isControlled = index !== undefined;
  const [internalIndex, setInternalIndex] = useState(defaultIndex);
  const [dragDx, setDragDx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const movedEnoughRef = useRef(false);

  // High-precision 60fps rAF timer refs (zero React re-renders during countdown!)
  const elapsedRef = useRef(0);
  const starOutlineRef = useRef<SVGPathElement | null>(null);
  const beamFillRef = useRef<HTMLDivElement | null>(null);

  const count = slides.length;
  const activeIndex =
    count > 0 ? Math.max(0, Math.min(count - 1, isControlled ? index! : internalIndex)) : 0;
  const safeInterval = Math.max(1200, intervalMs);
  const isPaused = isDragging || (pauseOnHover && isHovered);

  const goTo = useCallback(
    (next: number) => {
      if (count <= 0) return;
      const target = loop
        ? ((next % count) + count) % count
        : Math.max(0, Math.min(count - 1, next));
      elapsedRef.current = 0;
      if (!isControlled) setInternalIndex(target);
      onIndexChange?.(target);
    },
    [count, loop, isControlled, onIndexChange]
  );

  // Reset countdown cleanly whenever slide index or interval duration changes
  useEffect(() => {
    elapsedRef.current = 0;
    if (starOutlineRef.current) {
      starOutlineRef.current.style.strokeDashoffset = String(autoPlay ? STAR_PATH_LENGTH : 0);
    }
    if (beamFillRef.current) {
      beamFillRef.current.style.transform = 'scaleX(0)';
    }
  }, [activeIndex, safeInterval, autoPlay]);

  // Silky 60fps Star-Outline tracing timer + auto-slide loop
  useEffect(() => {
    if (!autoPlay || count <= 1) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(80, Math.max(0, now - lastTs));
      lastTs = now;

      if (!isPaused) {
        elapsedRef.current += dt;
        const ratio = Math.min(1, elapsedRef.current / safeInterval);

        if (starOutlineRef.current) {
          starOutlineRef.current.style.strokeDashoffset = String(
            STAR_PATH_LENGTH * (1 - ratio)
          );
        }
        if (beamFillRef.current) {
          beamFillRef.current.style.transform = `scaleX(${ratio})`;
        }

        if (elapsedRef.current >= safeInterval) {
          elapsedRef.current = 0;
          goTo(activeIndex + 1);
          return;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoPlay, isPaused, safeInterval, count, activeIndex, goTo]);

  if (count === 0) return null;

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement)?.closest('button, a, input')) return;
    pointerStartXRef.current = e.clientX;
    movedEnoughRef.current = false;
    setIsDragging(true);
    setDragDx(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const rawDx = e.clientX - pointerStartXRef.current;
    if (Math.abs(rawDx) > 8) movedEnoughRef.current = true;
    const atEdge =
      !loop && ((activeIndex === 0 && rawDx > 0) || (activeIndex === count - 1 && rawDx < 0));
    setDragDx(atEdge ? rawDx * 0.28 : rawDx);
  };

  const handlePointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const finalDx = dragDx;
    pointerStartXRef.current = null;
    setIsDragging(false);
    setDragDx(0);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const viewportW = viewportRef.current?.offsetWidth ?? 320;
    const threshold = Math.min(64, viewportW * 0.16);
    if (finalDx < -threshold) {
      goTo(activeIndex + 1);
    } else if (finalDx > threshold) {
      goTo(activeIndex - 1);
    }
  };

  const ringGradId = `orias-car-ring-${uid}`;
  const starGradId = `orias-car-star-${uid}`;

  return (
    <div
      data-testid={testId}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full space-y-5 select-none ${className}`}
    >
      {/* Enchanted 3D Stacked Spell-Deck Frame (Directly Swipeable — Zero Arrow Clutter) */}
      <div className={`relative ${showCrest ? 'pt-4' : ''}`}>
        {showCrest && (
          <div className="pointer-events-none absolute -top-0.5 left-1/2 -translate-x-1/2 z-30">
            <CarouselArchmageCrest />
          </div>
        )}

        {/* 3D Stacked Grimoire Deck Layers Peeking Underneath */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 -bottom-2.5 h-8 rounded-[20px] bg-gradient-to-r from-[#D8CCFC] via-[#BAE6FD] to-[#FDE68A] opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 -bottom-1.5 h-8 rounded-[20px] bg-gradient-to-r from-[#C4B5FD] via-[#93D2FF] to-[#FFD426] opacity-85"
        />

        {/* Gilded Prism Stage Frame */}
        <div className="relative p-[2.25px] rounded-[24px] bg-gradient-to-br from-[#5227CC] via-[#49A6F2] to-[#FFD426] shadow-[0_14px_34px_-16px_rgba(82,39,204,0.38)]">
          <ArcaneCornerClasp position="tl" />
          <ArcaneCornerClasp position="tr" />
          <ArcaneCornerClasp position="bl" />
          <ArcaneCornerClasp position="br" />

          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className={`relative overflow-hidden rounded-[22px] bg-white touch-pan-y ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <div
              className="flex"
              style={{
                transform: `translate3d(calc(${-activeIndex * 100}% + ${dragDx}px), 0, 0)`,
                transition: isDragging
                  ? 'none'
                  : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {slides.map((slide, idx) => (
                <div
                  key={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={slide.ariaLabel ?? `Slide ${idx + 1} dari ${count}`}
                  onClick={() => {
                    if (!movedEnoughRef.current) onSlideClick?.(idx);
                  }}
                  className={`w-full shrink-0 ${onSlideClick ? 'cursor-pointer' : ''}`}
                >
                  {slide.content}
                </div>
              ))}
            </div>

            {/* Subtle Luminous Real-Time Spell-Charge Thread along Bottom Rim */}
            {autoPlay && count > 1 && (
              <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-white/15 overflow-hidden">
                <div
                  ref={beamFillRef}
                  className="w-full h-full origin-left bg-gradient-to-r from-[#93D2FF] via-[#FFD426] to-[#FFFFFF]"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Celestial Constellation Star Indicator (Zero Box / Zero Pill!) */}
      {showIndicators && count > 1 && (
        <div
          role="tablist"
          aria-label="Konstelasi slide carousel"
          className="relative flex items-center justify-center pt-1"
        >
          <div className="relative inline-flex items-center gap-3 sm:gap-3.5 px-2">
            {/* Delicate Glowing Constellation Thread Connecting Every Star */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[1.5px] rounded-full bg-gradient-to-r from-[#C4B5FD]/40 via-[#49A6F2]/65 to-[#FFD426]/65"
            />

            {slides.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${idx + 1} dari ${count}`}
                  onClick={() => goTo(idx)}
                  className={`group relative z-10 inline-flex items-center justify-center transition-transform duration-300 cursor-pointer focus:outline-none ${
                    active ? 'w-7 h-7' : 'w-5 h-5 hover:scale-125'
                  }`}
                >
                  {active ? (
                    <span
                      key={`active-star-${activeIndex}`}
                      className="relative inline-flex items-center justify-center w-7 h-7"
                    >
                      {/* Twinkling 6-Particle Star Burst Fired on Every Star Appearance */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-visible"
                      >
                        {STAR_BURST_PARTICLES.map((pt, pIdx) => (
                          <svg
                            key={pIdx}
                            width={pt.size}
                            height={pt.size}
                            viewBox="0 0 12 12"
                            fill="none"
                            className="orias-star-spark-fly absolute left-1/2 top-1/2"
                            style={
                              {
                                '--tx': pt.tx,
                                '--ty': pt.ty,
                                animationDelay: pt.delay,
                              } as CSSProperties
                            }
                          >
                            <path
                              d="M6 0.5 L7.3 4.7 L11.5 6 L7.3 7.3 L6 11.5 L4.7 7.3 L0.5 6 L4.7 4.7 Z"
                              fill={pt.color}
                            />
                          </svg>
                        ))}
                      </span>

                      {/* Refined Compact Wishing Star with 4-Color Orias Prism Progress Outline */}
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 40 40"
                        fill="none"
                        aria-hidden="true"
                        className="orias-star-appear overflow-visible drop-shadow-[0_3px_8px_rgba(82,39,204,0.28)]"
                      >
                        <defs>
                          <linearGradient id={ringGradId} x1="4" y1="3" x2="36" y2="35" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#5227CC" />
                            <stop offset="38%" stopColor="#49A6F2" />
                            <stop offset="72%" stopColor="#93D2FF" />
                            <stop offset="100%" stopColor="#FFD426" />
                          </linearGradient>
                          <linearGradient id={starGradId} x1="9" y1="4" x2="31" y2="35" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#FFFCE0" />
                            <stop offset="52%" stopColor="#FFE15A" />
                            <stop offset="100%" stopColor="#FFB81C" />
                          </linearGradient>
                        </defs>

                        {/* Plump Golden Wishing Star Fill with Soft Whisper Edge */}
                        <path
                          d={ACTIVE_STAR_PATH}
                          fill={`url(#${starGradId})`}
                          stroke="#7C5AF0"
                          strokeOpacity="0.22"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />

                        {/* Live 60fps 4-Color Orias Prism Gradient Outline Progress */}
                        <path
                          ref={starOutlineRef}
                          d={ACTIVE_STAR_PATH}
                          pathLength={STAR_PATH_LENGTH}
                          fill="none"
                          stroke={`url(#${ringGradId})`}
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray={STAR_PATH_LENGTH}
                          strokeDashoffset={autoPlay ? STAR_PATH_LENGTH : 0}
                        />

                        {/* Glossy Pearl Highlight inside Star */}
                        <path
                          d="M 18.4 9.8 C 17.2 12.2, 16.2 14.2, 13.1 15.2"
                          stroke="#FFFFFF"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          opacity="0.92"
                        />
                        <circle cx="11.8" cy="18.2" r="1.25" fill="#FFFFFF" opacity="0.88" />
                      </svg>
                    </span>
                  ) : (
                    /* Compact Inactive Constellation Star Node */
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 22 22"
                      fill="none"
                      aria-hidden="true"
                      className="transition-all duration-200 group-hover:rotate-45 drop-shadow-[0_2px_4px_rgba(82,39,204,0.16)]"
                    >
                      <path
                        d="M 11 2.2 L 13.3 8.7 L 19.8 11 L 13.3 13.3 L 11 19.8 L 8.7 13.3 L 2.2 11 L 8.7 8.7 Z"
                        fill="#FFFFFF"
                        stroke="#9F8DF5"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                        className="group-hover:fill-[#F4EEFF] group-hover:stroke-[#5227CC] transition-colors"
                      />
                      <circle
                        cx="11"
                        cy="11"
                        r="2.2"
                        fill="#93D2FF"
                        className="group-hover:fill-[#FFD426] transition-colors"
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
