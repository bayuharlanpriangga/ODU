import { OriasAnimatedIcon, type DocPageId, type DocPageMeta } from '@orias/ui';

interface MobileNavigationButtonsProps {
  currentMeta: DocPageMeta;
  prevPage: DocPageMeta | null;
  nextPage: DocPageMeta | null;
  bursts: Record<string, number>;
  onOpenMobileMenu: () => void;
  onNavigate: (id: DocPageId) => void;
  onTriggerBurst: (key: string) => void;
}

export function MobileNavigationButtons({
  currentMeta,
  prevPage,
  nextPage,
  bursts,
  onOpenMobileMenu,
  onNavigate,
  onTriggerBurst,
}: MobileNavigationButtonsProps) {
  return (
    <nav
      aria-label="Navigasi cepat mobile"
      data-testid="mobile-navigation-buttons"
      className="lg:hidden fixed bottom-3 inset-x-3 z-40"
    >
      <div className="orias-dropdown-prism relative rounded-[18px] px-2.5 py-2 flex items-center justify-between gap-2">
        {/* Icon-only mobile menu trigger (Indeks label removed) */}
        <button
          type="button"
          onClick={() => {
            onTriggerBurst('dock-menu');
            onOpenMobileMenu();
          }}
          aria-label="Buka navigasi samping"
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

        {/* Current Page Title (clean, no index numbers or command palette) */}
        <span className="flex-1 min-w-0 text-center text-xs font-semibold text-[#1A1429] truncate px-1">
          {currentMeta.shortTitle}
        </span>

        {/* Previous / Next Page Buttons */}
        <div className="inline-flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            disabled={!prevPage}
            onClick={() => prevPage && onNavigate(prevPage.id)}
            aria-label="Halaman sebelumnya"
            className="orias-dropdown-trigger w-9 h-9 inline-flex items-center justify-center text-[#1A1429] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          >
            <OriasAnimatedIcon iconId="chevron-left" size={14} variant="duotone-purple" compact />
          </button>
          <button
            type="button"
            disabled={!nextPage}
            onClick={() => nextPage && onNavigate(nextPage.id)}
            aria-label="Halaman berikutnya"
            className="orias-dropdown-trigger w-9 h-9 inline-flex items-center justify-center text-[#1A1429] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          >
            <OriasAnimatedIcon iconId="chevron-right" size={14} variant="duotone-purple" compact />
          </button>
        </div>
      </div>
    </nav>
  );
}
