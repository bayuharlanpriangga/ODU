import {
  DOC_PAGES,
  DOC_PAGE_ICON_MAP,
  OriasAnimatedIcon,
  type DocPageId,
  type DocPageMeta,
} from '@orias/ui';

export type SwitchPopoverKind = 'page' | 'section' | null;

interface SwitchNavigationProps {
  activePage: DocPageId;
  currentMeta: DocPageMeta;
  openPopover: SwitchPopoverKind;
  bursts: Record<string, number>;
  onTogglePopover: (kind: 'page') => void;
  onNavigate: (id: DocPageId) => void;
  onTriggerBurst: (key: string) => void;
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

export function SwitchNavigation({
  activePage,
  currentMeta,
  openPopover,
  bursts,
  onTogglePopover,
  onNavigate,
  onTriggerBurst,
}: SwitchNavigationProps) {
  return (
    <nav
      aria-label="Switch Navigation"
      className="flex items-center min-w-0"
    >
      {/* Unified Active Page Switcher Trigger (contains semantic H1) — Uniform h-9 Height */}
      <div className="relative min-w-0">
        <button
          type="button"
          onClick={() => {
            onTriggerBurst('path-page');
            onTogglePopover('page');
          }}
          aria-expanded={openPopover === 'page'}
          aria-label={`Pindah halaman Orias, saat ini ${currentMeta.title}`}
          data-testid="switch-page-btn"
          className={`h-9 px-3.5 inline-flex items-center gap-2 leading-none min-w-0 max-w-full cursor-pointer ${
            openPopover === 'page'
              ? 'orias-tab-active !rounded-[11px]'
              : 'orias-dropdown-trigger'
          }`}
        >
          <span className="inline-flex shrink-0">
            <OriasAnimatedIcon
              iconId={DOC_PAGE_ICON_MAP[activePage]}
              size={15}
              variant="duotone-purple"
              compact
            />
          </span>
          <h1 className="font-display font-bold text-[#1A1429] text-xs sm:text-sm leading-none tracking-[-0.02em] truncate">
            {currentMeta.title}
          </h1>
          <span
            className={`inline-flex transition-transform duration-200 shrink-0 ${
              openPopover === 'page' ? 'rotate-180' : ''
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

        {openPopover === 'page' && (
          <div
            data-testid="page-path-popover"
            className="orias-dropdown-prism absolute left-0 mt-2.5 w-72 z-40 p-2 space-y-1 max-h-[70vh] overflow-y-auto"
          >
            <div className="px-2.5 py-1 flex items-center justify-between gap-2">
              <p className="text-[10px] font-mono font-semibold text-[#5227CC]/80 tracking-[0.04em]">
                HALAMAN ORIAS
              </p>
              <PopoverStar size={10} />
            </div>
            {DOC_PAGES.map((pg) => {
              const isCurrent = pg.id === activePage;
              return (
                <button
                  key={pg.id}
                  type="button"
                  onClick={() => onNavigate(pg.id)}
                  className={`w-full px-3 py-2 rounded-[12px] text-left text-xs font-semibold flex items-center justify-between gap-2.5 transition-all duration-150 active:scale-[0.985] cursor-pointer ${
                    isCurrent
                      ? 'orias-nav-active'
                      : 'border border-transparent text-[#1A1429] hover:bg-[#EFEAFE]/55'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <OriasAnimatedIcon
                      iconId={DOC_PAGE_ICON_MAP[pg.id]}
                      size={15}
                      variant={isCurrent ? 'duotone-purple' : 'duotone-ice'}
                      compact
                    />
                    <span className="truncate">{pg.title}</span>
                  </span>
                  {isCurrent && (
                    <span className="orias-nav-star-land inline-flex shrink-0">
                      <PopoverStar size={12} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
