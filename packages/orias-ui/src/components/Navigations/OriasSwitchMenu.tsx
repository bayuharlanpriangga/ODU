import { useEffect, useRef, useState, type ReactNode } from 'react';
import { OriasAnimatedIcon, useIconBursts } from '../Icons/UIIcons/OriasIcon';
import { OriasScrollArea } from '../Bars/OriasScrollBar';

export interface OriasSwitchMenuItem {
  id: string;
  label: string;
  iconId?: string;
  icon?: ReactNode;
}

export interface OriasSwitchMenuProps {
  items: readonly OriasSwitchMenuItem[];
  activeId: string;
  onSelect: (id: string) => void;
  heading?: string;
  navAriaLabel?: string;
  triggerAriaLabel?: string;
  /** Render the active label inside an <h1> (useful for top page switchers) or <span>. */
  headingTag?: 'h1' | 'span';
  open?: boolean;
  onOpenChange?: (nextOpen: boolean) => void;
  bursts?: Record<string, number>;
  onTriggerBurst?: (key: string) => void;
  className?: string;
}

function PopoverStar({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill="#FFD426"
        stroke="#E5B800"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * OriasSwitchMenu — Uniform h-9 Crystal Switcher Trigger + Floating Prism Popover
 * Used in headers for switching pages, workspaces, or environments with Orias animations.
 */
export function OriasSwitchMenu({
  items,
  activeId,
  onSelect,
  heading = 'HALAMAN ORIAS',
  navAriaLabel = 'Switch Navigation',
  triggerAriaLabel,
  headingTag = 'span',
  open: controlledOpen,
  onOpenChange,
  bursts: externalBursts,
  onTriggerBurst: externalTriggerBurst,
  className = '',
}: OriasSwitchMenuProps) {
  const internalBurstsApi = useIconBursts();
  const bursts = externalBursts ?? internalBurstsApi.bursts;
  const triggerBurst = externalTriggerBurst ?? internalBurstsApi.triggerBurst;

  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const containerRef = useRef<HTMLDivElement>(null);

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!isOpen || isControlled) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setInternalOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setInternalOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isControlled]);

  const currentItem = items.find((item) => item.id === activeId) ?? items[0];
  if (!currentItem) return null;

  const TitleTag = headingTag;

  return (
    <nav aria-label={navAriaLabel} className={`flex items-center min-w-0 ${className}`}>
      <div ref={containerRef} className="relative min-w-0">
        <button
          type="button"
          onClick={() => {
            triggerBurst('path-page');
            setOpen(!isOpen);
          }}
          aria-expanded={isOpen}
          aria-label={
            triggerAriaLabel ?? `Pindah halaman, saat ini ${currentItem.label}`
          }
          data-testid="switch-page-btn"
          className={`h-9 px-3.5 inline-flex items-center gap-2 leading-none min-w-0 max-w-full cursor-pointer ${
            isOpen
              ? 'orias-tab-active !rounded-[11px]'
              : 'orias-dropdown-trigger'
          }`}
        >
          <span className="inline-flex shrink-0">
            {currentItem.icon ? (
              currentItem.icon
            ) : (
              <OriasAnimatedIcon
                iconId={currentItem.iconId ?? 'spark-prism'}
                size={15}
                variant="duotone-purple"
                compact
              />
            )}
          </span>
          <TitleTag className="font-display font-bold text-[#1A1429] text-xs sm:text-sm leading-none tracking-[-0.02em] truncate">
            {currentItem.label}
          </TitleTag>
          <span
            className={`inline-flex transition-transform duration-200 shrink-0 ${
              isOpen ? 'rotate-180' : ''
            }`}
          >
            <OriasAnimatedIcon
              iconId="chevron-down"
              size={12}
              variant="duotone-purple"
              burstKey={bursts['path-page'] ?? 0}
              compact
            />
          </span>
        </button>

        {isOpen && (
          <div
            data-testid="page-path-popover"
            className="orias-dropdown-prism absolute left-0 mt-2.5 w-72 z-[85] overflow-hidden"
          >
            <OriasScrollArea
              surface="inset"
              edgeInset={10}
              depKey={items.length}
              viewportClassName="p-2 space-y-1 max-h-[70vh]"
            >
              {heading && (
                <div className="px-2.5 py-1 flex items-center justify-between gap-2">
                  <p className="text-[10px] font-mono font-semibold text-[#5227CC]/80 tracking-[0.04em]">
                    {heading}
                  </p>
                  <PopoverStar size={10} />
                </div>
              )}
              {items.map((item, idx) => {
                const isCurrent = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelect(item.id);
                      setOpen(false);
                    }}
                    style={{ animationDelay: `${Math.min(idx * 22, 180)}ms` }}
                    className={`orias-dropdown-item-cascade w-full px-3 py-2 rounded-[12px] text-left text-xs font-semibold flex items-center justify-between gap-2.5 transition-all duration-150 active:scale-[0.985] cursor-pointer ${
                      isCurrent
                        ? 'orias-nav-active'
                        : 'border border-transparent text-[#1A1429] hover:bg-[#EFEAFE]/55'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      {item.icon ? (
                        item.icon
                      ) : (
                        <OriasAnimatedIcon
                          iconId={item.iconId ?? 'spark-prism'}
                          size={15}
                          variant={isCurrent ? 'duotone-ice' : 'duotone-purple'}
                          compact
                        />
                      )}
                      <span className="truncate">{item.label}</span>
                    </span>
                    {isCurrent && (
                      <span className="orias-nav-star-land inline-flex shrink-0">
                        <PopoverStar size={12} />
                      </span>
                    )}
                  </button>
                );
              })}
            </OriasScrollArea>
          </div>
        )}
      </div>
    </nav>
  );
}
