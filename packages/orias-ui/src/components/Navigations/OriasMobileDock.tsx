import { OriasAnimatedIcon, useIconBursts } from '../Icons/UIIcons/OriasIcon';

export interface OriasMobileDockProps {
  currentTitle: string;
  onOpenMenu: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  menuAriaLabel?: string;
  prevAriaLabel?: string;
  nextAriaLabel?: string;
  navAriaLabel?: string;
  bursts?: Record<string, number>;
  onTriggerBurst?: (key: string) => void;
  className?: string;
}

/**
 * OriasMobileDock — Floating Mobile Crystal Bottom Navigation Dock
 * Pairs with OriasSideNavigation to provide quick mobile drawer opening and prev/next navigation.
 */
export function OriasMobileDock({
  currentTitle,
  onOpenMenu,
  onPrev,
  onNext,
  hasPrev = Boolean(onPrev),
  hasNext = Boolean(onNext),
  menuAriaLabel = 'Buka navigasi samping',
  prevAriaLabel = 'Halaman sebelumnya',
  nextAriaLabel = 'Halaman berikutnya',
  navAriaLabel = 'Navigasi cepat mobile',
  bursts: externalBursts,
  onTriggerBurst: externalTriggerBurst,
  className = '',
}: OriasMobileDockProps) {
  const internalBurstsApi = useIconBursts();
  const bursts = externalBursts ?? internalBurstsApi.bursts;
  const triggerBurst = externalTriggerBurst ?? internalBurstsApi.triggerBurst;

  const showPrevNext = onPrev !== undefined || onNext !== undefined;

  return (
    <nav
      aria-label={navAriaLabel}
      data-testid="mobile-navigation-buttons"
      className={`lg:hidden fixed bottom-3 inset-x-3 z-40 ${className}`}
    >
      <div className="orias-dropdown-prism relative rounded-[18px] px-2.5 py-2 flex items-center justify-between gap-2">
        {/* Icon-only mobile menu trigger */}
        <button
          type="button"
          onClick={() => {
            triggerBurst('dock-menu');
            onOpenMenu();
          }}
          aria-label={menuAriaLabel}
          data-testid="mobile-menu-btn"
          className="orias-tab-active w-9 h-9 inline-flex items-center justify-center shrink-0 cursor-pointer"
        >
          <OriasAnimatedIcon
            iconId="menu"
            size={16}
            variant="duotone-purple"
            burstKey={bursts['dock-menu'] ?? 0}
            compact
          />
        </button>

        {/* Current Page Title */}
        <span className="flex-1 min-w-0 text-center text-xs font-semibold text-[#1A1429] truncate px-1">
          {currentTitle}
        </span>

        {/* Previous / Next Page Buttons */}
        {showPrevNext && (
          <div className="inline-flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={!hasPrev || !onPrev}
              onClick={() => onPrev?.()}
              aria-label={prevAriaLabel}
              className="orias-dropdown-trigger w-9 h-9 inline-flex items-center justify-center text-[#1A1429] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
            >
              <OriasAnimatedIcon
                iconId="chevron-left"
                size={14}
                variant="duotone-purple"
                compact
              />
            </button>
            <button
              type="button"
              disabled={!hasNext || !onNext}
              onClick={() => onNext?.()}
              aria-label={nextAriaLabel}
              className="orias-dropdown-trigger w-9 h-9 inline-flex items-center justify-center text-[#1A1429] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
            >
              <OriasAnimatedIcon
                iconId="chevron-right"
                size={14}
                variant="duotone-purple"
                compact
              />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
