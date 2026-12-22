import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { OriasAnimatedIcon, useIconBursts } from '../Icons/UIIcons/OriasIcon';
import { OriasEdgeEnergyOverlay } from '../Bars/OriasScrollBar';
import { calculateVerticalCometGlide, type VerticalRect } from '../../lib/physics/Tabs/tabs';

export interface OriasSideNavItem {
  id: string;
  label: string;
  shortLabel?: string;
  iconId?: string;
  icon?: ReactNode;
  badge?: string | number;
}

export interface OriasSideNavBrand {
  title: string;
  ariaLabel?: string;
  logo?: ReactNode;
  onClick?: () => void;
}

export interface OriasSideNavigationProps {
  items: readonly OriasSideNavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  brand?: OriasSideNavBrand;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onToggleCollapse?: (nextCollapsed: boolean) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  bursts?: Record<string, number>;
  onTriggerBurst?: (key: string) => void;
  desktopAriaLabel?: string;
  mobileAriaLabel?: string;
  collapseLabel?: string;
  expandLabel?: string;
  footer?: ReactNode;
  mobileFooter?: ReactNode;
  className?: string;
}

interface FloatingPillState {
  top: number;
  height: number;
  phase: 'idle' | 'stretch' | 'settle';
  durationMs: number;
  easing: string;
  scaleX: number;
  ready: boolean;
}

const MOBILE_FOLD_DURATION_MS = 230;

function NavStarSparkle({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill="#FFD426"
        stroke="#E5B800"
        strokeWidth="0.65"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * OriasSideNavigation — Desktop Collapsible Crystal Prism Rail + Mobile Floating Crystal Sheet
 *
 * Includes 100% of Orias navigation micro-interactions:
 * - Zero-jump locked icon column when collapsing/expanding (256px <-> 68px)
 * - 4-color glowing edge rail sweep on fold/unfold
 * - Cardless 180° spring-rotating collapse arrow with kinetic icon burst
 * - Two-phase "Comet Ribbon Glide" floating active highlight pill + shimmer sweep + Citrine star halo
 * - Mobile Diagonal Corner Unfold / Fold sheet with right-edge prism shimmer, staggered items,
 *   and outside-click / Escape dismiss (no X close button clutter)
 */
export function OriasSideNavigation({
  items,
  activeId,
  onSelect,
  brand = { title: 'Orias' },
  collapsed,
  defaultCollapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile,
  bursts: externalBursts,
  onTriggerBurst: externalTriggerBurst,
  desktopAriaLabel = 'Navigasi utama',
  mobileAriaLabel = 'Navigasi mobile',
  collapseLabel = 'Sempitkan navigasi samping',
  expandLabel = 'Bentangkan navigasi samping',
  footer,
  mobileFooter,
  className = '',
}: OriasSideNavigationProps) {
  const internalBurstsApi = useIconBursts();
  const bursts = externalBursts ?? internalBurstsApi.bursts;
  const triggerBurst = externalTriggerBurst ?? internalBurstsApi.triggerBurst;

  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isControlledCollapsed = collapsed !== undefined;
  const railCollapsed = isControlledCollapsed ? collapsed : internalCollapsed;
  const [brandSlotHovered, setBrandSlotHovered] = useState(false);
  const [isTucking, setIsTucking] = useState(false);

  const handleToggleCollapse = () => {
    const next = !railCollapsed;
    setBrandSlotHovered(false);
    triggerBurst('rail-toggle');
    if (!isControlledCollapsed) {
      setInternalCollapsed(next);
    }
    onToggleCollapse?.(next);
  };

  // Desktop Magnetic Rail glow pulse key
  const [railPulseKey, setRailPulseKey] = useState(0);
  const prevCollapsedRef = useRef(railCollapsed);

  // Comet Ribbon Glide refs & state for desktop vertical highlight pill
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastRectRef = useRef<VerticalRect | null>(null);
  const prevActiveRef = useRef<string>(activeId);
  const timersRef = useRef<number[]>([]);

  const [landTick, setLandTick] = useState(0);
  const [pill, setPill] = useState<FloatingPillState>({
    top: 0,
    height: 38,
    phase: 'idle',
    durationMs: 0,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    scaleX: 1,
    ready: false,
  });

  const clearGlideTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const measureItemRect = useCallback((itemId: string): VerticalRect | null => {
    const navEl = navRef.current;
    const btnEl = itemRefs.current[itemId];
    if (!navEl || !btnEl) return null;
    const navBox = navEl.getBoundingClientRect();
    const btnBox = btnEl.getBoundingClientRect();
    if (btnBox.height === 0) return null;
    return {
      top: Math.round(btnBox.top - navBox.top + navEl.scrollTop),
      height: Math.round(btnBox.height),
    };
  }, []);

  // Measure initial position & animate Comet Ribbon Glide whenever activeId changes
  useLayoutEffect(() => {
    const nextRect = measureItemRect(activeId);
    if (!nextRect) return;

    const prevRect = lastRectRef.current;
    const changed = prevActiveRef.current !== activeId;
    prevActiveRef.current = activeId;

    if (!prevRect || !changed) {
      lastRectRef.current = nextRect;
      setPill({
        top: nextRect.top,
        height: nextRect.height,
        phase: 'idle',
        durationMs: 0,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        scaleX: 1,
        ready: true,
      });
      return;
    }

    clearGlideTimers();
    const glide = calculateVerticalCometGlide(prevRect, nextRect);

    // Phase 1: Elastic Comet Stretch toward destination
    setPill({
      top: glide.stretchTop,
      height: glide.stretchHeight,
      phase: 'stretch',
      durationMs: glide.stretchDurationMs,
      easing: 'cubic-bezier(0.2, 0.85, 0.35, 1)',
      scaleX: 0.955,
      ready: true,
    });

    // Phase 2: Playful Spring Settle + Star Twinkle Pop on arrival
    const settleTimer = window.setTimeout(() => {
      setPill({
        top: glide.targetTop,
        height: glide.targetHeight,
        phase: 'settle',
        durationMs: glide.settleDurationMs,
        easing: 'cubic-bezier(0.34, 1.48, 0.64, 1)',
        scaleX: 1,
        ready: true,
      });
      setLandTick((n) => n + 1);
      lastRectRef.current = nextRect;

      const idleTimer = window.setTimeout(() => {
        setPill((curr) => ({ ...curr, phase: 'idle' }));
      }, glide.settleDurationMs + 20);
      timersRef.current.push(idleTimer);
    }, glide.stretchDurationMs);

    timersRef.current.push(settleTimer);
    return () => clearGlideTimers();
  }, [activeId, items, measureItemRect, clearGlideTimers]);

  // Keep floating pill aligned on resize or collapse/expand transitions
  useEffect(() => {
    const syncRect = () => {
      const rect = measureItemRect(activeId);
      if (!rect) return;
      lastRectRef.current = rect;
      setPill((curr) => ({
        ...curr,
        top: rect.top,
        height: rect.height,
        phase: 'idle',
        durationMs: 0,
        scaleX: 1,
        ready: true,
      }));
    };

    const navEl = navRef.current;
    if (!navEl || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(syncRect);
    ro.observe(navEl);
    window.addEventListener('resize', syncRect);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncRect);
    };
  }, [activeId, railCollapsed, measureItemRect]);

  useEffect(() => {
    if (prevCollapsedRef.current !== railCollapsed) {
      const collapsing = railCollapsed;
      prevCollapsedRef.current = railCollapsed;
      setRailPulseKey((k) => k + 1);
      setBrandSlotHovered(false);

      if (collapsing) {
        setIsTucking(true);
        const timer = window.setTimeout(() => setIsTucking(false), 320);
        return () => window.clearTimeout(timer);
      }
      setIsTucking(false);
    }
  }, [railCollapsed]);

  // Mobile Diagonal Corner Unfold / Fold lifecycle so closing animates smoothly before unmounting
  const [mobileRendered, setMobileRendered] = useState(mobileOpen);
  const [mobileClosing, setMobileClosing] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      setMobileRendered(true);
      setMobileClosing(false);
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') onCloseMobile?.();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
    if (mobileRendered) {
      setMobileClosing(true);
      const timer = window.setTimeout(() => {
        setMobileRendered(false);
        setMobileClosing(false);
      }, MOBILE_FOLD_DURATION_MS);
      return () => window.clearTimeout(timer);
    }
  }, [mobileOpen, mobileRendered, onCloseMobile]);

  const handleSelectItem = (id: string) => {
    triggerBurst(`nav-${id}`);
    onSelect(id);
  };

  const isGliding = pill.phase === 'stretch';

  const renderBrandGem = (size: 'desktop' | 'mobile') => {
    if (brand.logo) return brand.logo;
    const boxClass =
      size === 'desktop' ? 'w-6 h-6 rounded-[8px]' : 'w-7 h-7 rounded-[9px]';
    const starSize = size === 'desktop' ? 12 : 13;
    return (
      <span
        aria-hidden="true"
        className={`relative inline-flex ${boxClass} items-center justify-center shrink-0 border border-white/35 shadow-[0_2.5px_0_0_#31128A,0_6px_12px_-4px_rgba(82,39,204,0.45),inset_0_1px_0_rgba(255,255,255,0.4)] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3`}
        style={{
          background:
            'linear-gradient(145deg, #6E45F0 0%, #5227CC 68%, #49A6F2 100%)',
        }}
      >
        <NavStarSparkle size={starSize} />
      </span>
    );
  };

  return (
    <>
      {/* Desktop Side Navigation — Floating Luminous Crystal Rail + Comet Ribbon Glide */}
      <aside
        data-testid="side-navigation"
        data-collapsed={railCollapsed ? 'true' : 'false'}
        className={`orias-sidebar-prism hidden lg:block shrink-0 sticky top-0 h-screen overflow-x-hidden transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          railCollapsed ? 'w-[68px]' : 'w-[256px]'
        } ${className}`}
      >
        {/* Glowing Orias Gradient Edge Rail Sweep on Fold/Unfold */}
        {railPulseKey > 0 && (
          <span
            key={`rail-glow-${railPulseKey}`}
            aria-hidden="true"
            className="orias-rail-glow pointer-events-none absolute top-4 right-0 bottom-4 w-[3px] rounded-full z-30"
          />
        )}

        <div className="flex flex-col h-full">
          {/* Header with Locked Crystal Brand Gem + Icon-Tucked Gliding Arrow Toggle */}
          <div className="relative shrink-0 h-16">
            {/* Brand mark locked at x = 22px (22 + 24 + 22 = 68px exact center when collapsed) */}
            <button
              type="button"
              onClick={brand.onClick}
              tabIndex={railCollapsed ? -1 : 0}
              aria-hidden={railCollapsed ? true : undefined}
              aria-label={brand.ariaLabel ?? brand.title}
              className={`group absolute left-[22px] top-[20px] inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.03em] text-[#1A1429] active:scale-[0.98] transition-transform whitespace-nowrap ${
                railCollapsed ? 'pointer-events-none' : 'cursor-pointer'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  railCollapsed && brandSlotHovered
                    ? 'opacity-0 scale-75 -rotate-12'
                    : 'opacity-100 scale-100 rotate-0'
                }`}
              >
                {renderBrandGem('desktop')}
              </span>
              <span
                className={`transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  railCollapsed
                    ? 'opacity-0 -translate-x-2 pointer-events-none'
                    : 'opacity-100 translate-x-0 delay-75'
                }`}
              >
                {brand.title}
              </span>
            </button>

            {/* Cardless Arrow Toggle: tucks invisibly behind brand icon when collapsed, reveals on hover, and glides horizontally back to right on expand */}
            {(() => {
              const arrowVisible = !railCollapsed || brandSlotHovered;
              const tuckTransition =
                isTucking && !arrowVisible
                  ? 'left 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 170ms ease 110ms, transform 220ms cubic-bezier(0.22, 1, 0.36, 1) 90ms, color 150ms ease'
                  : 'left 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 170ms ease, transform 230ms cubic-bezier(0.34, 1.4, 0.64, 1), color 150ms ease';

              return (
                <button
                  type="button"
                  onClick={handleToggleCollapse}
                  onMouseEnter={() => {
                    if (railCollapsed) setBrandSlotHovered(true);
                  }}
                  onMouseLeave={() => setBrandSlotHovered(false)}
                  onFocus={() => {
                    if (railCollapsed) setBrandSlotHovered(true);
                  }}
                  onBlur={() => setBrandSlotHovered(false)}
                  aria-label={railCollapsed ? expandLabel : collapseLabel}
                  title={railCollapsed ? expandLabel : collapseLabel}
                  data-testid={
                    railCollapsed ? 'sidebar-expand-btn' : 'sidebar-collapse-btn'
                  }
                  data-arrow-direction={railCollapsed ? 'expand' : 'collapse'}
                  style={{
                    left: railCollapsed ? '18px' : '212px',
                    top: '16px',
                    opacity: arrowVisible ? 1 : 0,
                    transform: arrowVisible ? 'scale(1)' : 'scale(0.72)',
                    transition: tuckTransition,
                  }}
                  className="absolute z-20 w-8 h-8 inline-flex items-center justify-center rounded-[10px] text-[#545A6E] hover:text-[#5227CC] cursor-pointer will-change-transform"
                >
                  <span
                    style={{
                      transform: railCollapsed ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 340ms cubic-bezier(0.34, 1.4, 0.64, 1)',
                    }}
                    className="inline-flex items-center justify-center will-change-transform"
                  >
                    <OriasAnimatedIcon
                      iconId="arrow-left"
                      size={18}
                      strokeWidth={1.85}
                      variant="duotone-purple"
                      burstKey={bursts['rail-toggle'] ?? 0}
                      compact
                    />
                  </span>
                </button>
              );
            })()}
          </div>

          {/* Unified Seamless Navigation List with Zero-Jump Locked Icon Column & Rodless Edge Energy Scrollbar */}
          <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
            <nav
              ref={navRef}
              aria-label={desktopAriaLabel}
              className="relative flex-1 orias-scroll-hidden overflow-y-auto overflow-x-hidden py-3 px-3"
            >
            {/* Floating Magical Active Highlight Pill (Comet Ribbon Glide) */}
            {pill.ready && (
              <div
                aria-hidden="true"
                data-testid="sidebar-active-pill"
                data-phase={pill.phase}
                data-land-tick={landTick}
                style={{
                  transform: `translate3d(0, ${pill.top}px, 0) scaleX(${pill.scaleX})`,
                  height: `${pill.height}px`,
                  transition:
                    pill.durationMs > 0
                      ? `transform ${pill.durationMs}ms ${pill.easing}, height ${pill.durationMs}ms ${pill.easing}, box-shadow 220ms ease`
                      : 'none',
                }}
                className={`orias-nav-comet-pill pointer-events-none absolute top-0 left-3 right-3 z-0 overflow-hidden will-change-transform ${
                  isGliding ? 'orias-nav-comet-gliding' : ''
                }`}
              >
                {/* Luminous Prism Shimmer Sweep on Landing */}
                {landTick > 0 && (
                  <span
                    key={`comet-shimmer-${landTick}`}
                    className="orias-nav-comet-shimmer pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                  />
                )}
              </div>
            )}

            <ul className="relative z-10 space-y-1.5">
              {items.map((item, orderIdx) => {
                const isActive = item.id === activeId;
                const displayLabel = item.shortLabel ?? item.label;

                return (
                  <li key={item.id}>
                    <button
                      ref={(el) => {
                        itemRefs.current[item.id] = el;
                      }}
                      type="button"
                      onClick={() => handleSelectItem(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      aria-label={railCollapsed ? displayLabel : undefined}
                      title={railCollapsed ? item.label : undefined}
                      className={`relative w-full px-[12px] py-2.5 rounded-[13px] text-left text-sm flex items-center justify-between gap-2 whitespace-nowrap overflow-hidden transition-all duration-150 active:scale-[0.985] cursor-pointer ${
                        isActive
                          ? 'text-[#1A1429] font-semibold'
                          : 'orias-nav-item-hover text-[#545A6E] font-medium'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        {/* Fixed 20px icon anchor: stays at exact same X pixel whether open or collapsed */}
                        <span
                          data-nav-icon-slot={item.id}
                          className="w-5 h-5 inline-flex items-center justify-center shrink-0"
                        >
                          {item.icon ? (
                            item.icon
                          ) : (
                            <OriasAnimatedIcon
                              iconId={item.iconId ?? 'spark-prism'}
                              size={17}
                              strokeWidth={1.75}
                              variant={isActive ? 'duotone-ice' : 'duotone-purple'}
                              active={isActive}
                              burstKey={bursts[`nav-${item.id}`] ?? 0}
                              compact
                            />
                          )}
                        </span>
                        <span
                          style={{
                            transitionDelay: railCollapsed
                              ? '0ms'
                              : `${Math.min(orderIdx * 16, 130)}ms`,
                          }}
                          className={`truncate transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            railCollapsed
                              ? 'opacity-0 -translate-x-2.5 pointer-events-none'
                              : 'opacity-100 translate-x-0'
                          }`}
                        >
                          {displayLabel}
                        </span>
                      </span>

                      {/* Optional badge or Twinkling 4-Point Citrine Star Sparkle on Active Item */}
                      {isActive ? (
                        <span
                          key={`star-${item.id}-${landTick}`}
                          aria-hidden="true"
                          className={`relative inline-flex items-center justify-center w-4 h-4 shrink-0 transition-opacity duration-150 ${
                            railCollapsed ? 'opacity-0' : 'opacity-100 delay-75'
                          }`}
                        >
                          {landTick > 0 && (
                            <span className="orias-nav-star-halo pointer-events-none absolute inset-0 rounded-full bg-[#FFD426]/45" />
                          )}
                          <span className="orias-nav-star-land inline-flex items-center justify-center">
                            <NavStarSparkle size={13} />
                          </span>
                        </span>
                      ) : item.badge !== undefined && !railCollapsed ? (
                        <span className="text-[10px] font-mono font-semibold text-[#5227CC] bg-[#EFEAFE] px-1.5 py-0.5 rounded-[7px] shrink-0">
                          {item.badge}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
            </nav>
            <OriasEdgeEnergyOverlay
              scrollRef={navRef}
              orientation="vertical"
              depKey={items.length}
              edgeInset={8}
            />
          </div>

          {footer && (
            <div
              className={`shrink-0 px-3 pb-3 transition-opacity duration-200 ${
                railCollapsed ? 'opacity-0 pointer-events-none h-0 overflow-hidden pb-0' : 'opacity-100'
              }`}
            >
              {footer}
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Side Navigation — Floating Enchanted Crystal Sheet with Diagonal Bloom */}
      {mobileRendered && (
        <div
          data-testid="mobile-nav-backdrop"
          data-state={mobileClosing ? 'closing' : 'open'}
          className={`lg:hidden fixed inset-0 z-50 flex p-2.5 bg-[#1A1429]/48 backdrop-blur-xs ${
            mobileClosing ? 'orias-mobile-backdrop-out' : 'orias-mobile-backdrop-in'
          }`}
          onClick={() => onCloseMobile?.()}
        >
          <aside
            data-testid="mobile-side-navigation"
            data-state={mobileClosing ? 'closing' : 'open'}
            className={`orias-mobile-sheet-prism relative w-[284px] max-w-[86vw] h-full overflow-hidden ${
              mobileClosing ? 'orias-mobile-fold' : 'orias-mobile-unfold'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Soft Gradient Prism Edge Shimmer along the right rim as sheet blooms */}
            {!mobileClosing && (
              <span
                aria-hidden="true"
                className="orias-mobile-prism-edge pointer-events-none absolute top-5 right-0 bottom-5 w-[3px] rounded-full z-20"
              />
            )}

            <div className="flex flex-col h-full">
              {/* Mobile Header (tap outside backdrop to close — zero X button clutter) */}
              <div className="h-16 px-4 flex items-center shrink-0">
                <button
                  type="button"
                  onClick={brand.onClick}
                  aria-label={brand.ariaLabel ?? brand.title}
                  className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.03em] text-[#1A1429] whitespace-nowrap cursor-pointer"
                >
                  {renderBrandGem('mobile')}
                  <span>{brand.title}</span>
                  <span aria-hidden="true" className="orias-nav-star-land inline-flex ml-0.5">
                    <NavStarSparkle size={10} />
                  </span>
                </button>
              </div>

              {/* Unified Seamless Mobile Navigation List */}
              <nav
                aria-label={mobileAriaLabel}
                className="flex-1 overflow-y-auto py-3 px-3"
              >
                <ul className="space-y-1.5">
                  {items.map((item, orderIdx) => {
                    const isActive = item.id === activeId;
                    const displayLabel = item.shortLabel ?? item.label;
                    const delayMs = 60 + orderIdx * 24;

                    return (
                      <li
                        key={item.id}
                        style={
                          !mobileClosing
                            ? { animationDelay: `${delayMs}ms` }
                            : undefined
                        }
                        className={!mobileClosing ? 'orias-mobile-item-in' : undefined}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectItem(item.id)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`w-full px-3 py-2.5 rounded-[13px] text-left text-sm flex items-center justify-between gap-2 whitespace-nowrap transition-all duration-150 active:scale-[0.985] cursor-pointer ${
                            isActive
                              ? 'orias-nav-active font-semibold'
                              : 'text-[#545A6E] font-medium border border-transparent hover:bg-[#EFEAFE]/55 hover:text-[#1A1429]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2.5 min-w-0">
                            {item.icon ? (
                              item.icon
                            ) : (
                              <OriasAnimatedIcon
                                iconId={item.iconId ?? 'spark-prism'}
                                size={16}
                                strokeWidth={1.75}
                                variant={isActive ? 'duotone-ice' : 'duotone-purple'}
                                active={isActive}
                                burstKey={bursts[`nav-${item.id}`] ?? 0}
                                compact
                              />
                            )}
                            <span className="truncate">{displayLabel}</span>
                          </span>
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="orias-nav-star-land inline-flex items-center justify-center shrink-0"
                            >
                              <NavStarSparkle size={13} />
                            </span>
                          ) : item.badge !== undefined ? (
                            <span className="text-[10px] font-mono font-semibold text-[#5227CC] bg-[#EFEAFE] px-1.5 py-0.5 rounded-[7px] shrink-0">
                              {item.badge}
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {(mobileFooter ?? footer) && (
                <div className="shrink-0 px-3 pb-3">{mobileFooter ?? footer}</div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
