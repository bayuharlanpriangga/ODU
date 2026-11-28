import { OriasAnimatedIcon, type PageSectionItem } from '@orias/ui';
import { type SwitchPopoverKind } from './SwitchNavigation';

interface LiveSectionProps {
  sections: PageSectionItem[];
  activeSection: PageSectionItem | null;
  isScrolled: boolean;
  openPopover: SwitchPopoverKind;
  bursts: Record<string, number>;
  onTogglePopover: () => void;
  onJumpSection: (sectionId: string) => void;
  onTriggerBurst: (key: string) => void;
}

function SectionStar({ size = 10, color = '#5227CC' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.6L9.95 6.05L15.4 8L9.95 9.95L8 15.4L6.05 9.95L0.6 8L6.05 6.05L8 0.6Z"
        fill={color}
      />
    </svg>
  );
}

export function LiveSection({
  sections,
  activeSection,
  isScrolled,
  openPopover,
  bursts,
  onTogglePopover,
  onJumpSection,
  onTriggerBurst,
}: LiveSectionProps) {
  if (sections.length === 0 || !activeSection) {
    return null;
  }

  const isOpen = openPopover === 'section';

  return (
    <div className="relative hidden xl:block ml-1">
      {/* Uniform h-9 Height matching SwitchNavigation triggers */}
      <button
        type="button"
        onClick={() => {
          onTriggerBurst('section-scrubber');
          onTogglePopover();
        }}
        aria-expanded={isOpen}
        aria-label={`Daftar bagian di halaman ini, saat ini ${activeSection.label}`}
        data-testid="live-section-btn"
        className={`h-9 px-3.5 inline-flex items-center gap-2 text-xs font-semibold leading-none max-w-[260px] cursor-pointer ${
          isOpen || isScrolled
            ? 'orias-tab-active !rounded-[11px]'
            : 'orias-dropdown-trigger text-[#1A1429]'
        }`}
      >
        <span aria-hidden="true" className="inline-flex items-center justify-center shrink-0">
          <SectionStar size={10} color="#5227CC" />
        </span>
        <span className="truncate">{activeSection.label}</span>
        <span
          className={`inline-flex transition-transform duration-200 shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          <OriasAnimatedIcon
            iconId="chevron-down"
            size={12}
            variant={isOpen ? 'duotone-purple' : 'mono'}
            burstKey={bursts['section-scrubber'] ?? 0}
            compact
          />
        </span>
      </button>

      {isOpen && (
        <div
          data-testid="section-jump-popover"
          className="orias-dropdown-prism absolute left-0 mt-2.5 w-76 z-40 p-2 space-y-1"
        >
          <div className="px-2.5 py-1 flex items-center justify-between gap-2">
            <p className="text-[10px] font-mono font-semibold text-[#5227CC]/80 tracking-[0.04em]">
              DAFTAR BAGIAN HALAMAN INI
            </p>
            <SectionStar size={10} color="#FFD426" />
          </div>
          {sections.map((sec) => {
            const isCurrentSec = sec.id === activeSection.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onJumpSection(sec.id)}
                className={`w-full px-3 py-2 rounded-[12px] text-left text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-150 active:scale-[0.985] cursor-pointer ${
                  isCurrentSec
                    ? 'orias-nav-active'
                    : 'border border-transparent text-[#1A1429] hover:bg-[#EFEAFE]/55'
                }`}
              >
                <span className="truncate">{sec.label}</span>
                {isCurrentSec && (
                  <span className="orias-nav-star-land inline-flex shrink-0">
                    <SectionStar size={11} color="#FFD426" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface ReadingProgressBarProps {
  scrollProgress: number;
}

/** Compositor-only reading progress gradient bar placed along the bottom edge of the header */
export function ReadingProgressBar({ scrollProgress }: ReadingProgressBarProps) {
  return (
    <div
      aria-hidden="true"
      data-testid="reading-progress-rail"
      data-progress={scrollProgress.toFixed(2)}
      className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#E9ECF2]/70 overflow-hidden"
    >
      <div
        className="h-full w-full origin-left will-change-transform"
        style={{
          background: 'var(--orias-scrollbar-gradient-x)',
          transform: `scaleX(${scrollProgress})`,
        }}
      />
    </div>
  );
}
