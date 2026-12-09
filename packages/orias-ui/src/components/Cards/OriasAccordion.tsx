import { useId, useState, type ReactNode } from 'react';
import {
  useOriasSize,
  type OriasGlobalSize,
  type OriasScaleSize,
} from '../../lib/context/OriasProvider';

export type OriasAccordionTone = 'prism' | 'astral' | 'citrine' | 'ice';

export interface OriasAccordionItemProps {
  /** Heading label shown on the collapsible bar */
  title: string;
  /** Optional subtitle shown subtly under the title */
  subtitle?: string;
  /** Optional pill badge (e.g. "3 sumber", "Pendalaman", "FAQ") */
  badge?: string;
  /** Optional custom icon or short index label (e.g. "01") inside the left crystal medallion */
  emblem?: ReactNode;
  /** Visual Magis Playful crystal theme (default 'prism') */
  tone?: OriasAccordionTone;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Controlled open state */
  open?: boolean;
  /** Initial uncontrolled open state (default false) */
  defaultOpen?: boolean;
  /** Callback when toggled */
  onOpenChange?: (nextOpen: boolean) => void;
  /** Collapsible panel body */
  children: ReactNode;
  className?: string;
  testId?: string;
}

export interface OriasAccordionEntry {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  emblem?: ReactNode;
  content: ReactNode;
}

export interface OriasAccordionProps {
  /** Ordered list of accordion items */
  items: readonly OriasAccordionEntry[];
  /** Visual Magis Playful crystal theme (default 'prism') */
  tone?: OriasAccordionTone;
  /** Size preset (default follows OriasProvider, `'sm'`) */
  size?: OriasGlobalSize;
  /** Allow opening multiple panels simultaneously (default false) */
  allowMultiple?: boolean;
  /** Show numbered 01, 02, ... crystal medallions automatically when emblem is omitted (default true) */
  numbered?: boolean;
  /** Controlled list of open item IDs */
  openIds?: readonly string[];
  /** Initial uncontrolled open item IDs */
  defaultOpenIds?: readonly string[];
  /** Callback when open item IDs change */
  onOpenIdsChange?: (nextOpenIds: string[]) => void;
  className?: string;
  testId?: string;
}

const ACCORDION_SIZE_CFG: Record<
  OriasScaleSize,
  { trigger: string; emblem: string; title: string; bodyPad: string; bodyText: string }
> = {
  sm: {
    trigger: 'gap-2.5 px-3 py-2.5',
    emblem: 'w-7 h-7 rounded-[9px] text-[10px]',
    title: 'text-[13px]',
    bodyPad: 'px-3 pb-3',
    bodyText: 'text-xs',
  },
  md: {
    trigger: 'gap-3 px-4 py-3.5',
    emblem: 'w-8 h-8 rounded-[11px] text-[11px]',
    title: 'text-[14.5px]',
    bodyPad: 'px-4 pb-4',
    bodyText: 'text-[13.5px]',
  },
  lg: {
    trigger: 'gap-3.5 px-5 py-4',
    emblem: 'w-9 h-9 rounded-[12px] text-xs',
    title: 'text-base',
    bodyPad: 'px-5 pb-5',
    bodyText: 'text-sm',
  },
};

const ACCORDION_TONE_STYLES: Record<
  OriasAccordionTone,
  {
    shellClosed: string;
    shellOpen: string;
    emblemClosed: string;
    emblemOpen: string;
    title: string;
    subtitle: string;
    badge: string;
    orbClosed: string;
    orbOpen: string;
    dividerLine: string;
    dividerStar: string;
    body: string;
  }
> = {
  prism: {
    shellClosed: 'orias-accordion-prism',
    shellOpen: 'orias-accordion-prism orias-accordion-prism-open',
    emblemClosed:
      'bg-gradient-to-br from-[#F3EEFF] to-[#E5F4FF] border-[#C9BCFA] text-[#5227CC] shadow-[0_2px_0_rgba(147,210,255,0.6)]',
    emblemOpen:
      'bg-gradient-to-br from-[#5227CC] via-[#6D3CEB] to-[#49A6F2] border-[#5227CC] text-white shadow-[0_3px_0_#3A1799,0_6px_14px_-4px_rgba(82,39,204,0.45)]',
    title: 'text-[#1A1429]',
    subtitle: 'text-[#545A6E]',
    badge: 'bg-[#FFF7D1] border-[#FFD426] text-[#7A5900]',
    orbClosed:
      'bg-white border-[#D4C5FC] text-[#5227CC] shadow-[0_2.5px_0_rgba(147,210,255,0.65)]',
    orbOpen:
      'bg-gradient-to-br from-[#FFD426] to-[#FFB800] border-[#1A1429]/20 text-[#1A1429] shadow-[0_3px_0_#C99600]',
    dividerLine: 'from-[#5227CC]/25 via-[#49A6F2]/40 to-[#FFD426]/45',
    dividerStar: '#5227CC',
    body: 'text-[#2B3147]',
  },
  astral: {
    shellClosed: 'orias-accordion-astral',
    shellOpen: 'orias-accordion-astral orias-accordion-astral-open',
    emblemClosed:
      'bg-[#2A1D56] border-[#6147B8] text-[#FFD426] shadow-[0_2px_0_rgba(0,0,0,0.45)]',
    emblemOpen:
      'bg-gradient-to-br from-[#FFD426] to-[#F5B700] border-[#FFE885] text-[#1A1429] shadow-[0_3px_0_#9E7400]',
    title: 'text-[#F6F7FF]',
    subtitle: 'text-[#B9C1DC]',
    badge: 'bg-[#2C1E5E] border-[#7C5AF0]/60 text-[#93D2FF]',
    orbClosed:
      'bg-[#281B54] border-[#5B41AD] text-[#93D2FF] shadow-[0_2.5px_0_rgba(0,0,0,0.45)]',
    orbOpen:
      'bg-gradient-to-br from-[#7C5AF0] to-[#49A6F2] border-[#93D2FF] text-white shadow-[0_3px_0_#311D7A]',
    dividerLine: 'from-[#7C5AF0]/50 via-[#49A6F2]/55 to-[#FFD426]/55',
    dividerStar: '#FFD426',
    body: 'text-[#E3E7F7]',
  },
  citrine: {
    shellClosed: 'orias-accordion-citrine',
    shellOpen: 'orias-accordion-citrine orias-accordion-citrine-open',
    emblemClosed:
      'bg-white/90 border-[#E5B800] text-[#7A5900] shadow-[0_2px_0_rgba(212,163,0,0.35)]',
    emblemOpen:
      'bg-[#5227CC] border-[#3A1799] text-[#FFD426] shadow-[0_3px_0_#2F1180]',
    title: 'text-[#241B05]',
    subtitle: 'text-[#665117]',
    badge: 'bg-white/90 border-[#E5B800] text-[#5227CC]',
    orbClosed:
      'bg-white/95 border-[#E5B800] text-[#7A5900] shadow-[0_2.5px_0_rgba(212,163,0,0.35)]',
    orbOpen:
      'bg-[#5227CC] border-[#3A1799] text-white shadow-[0_3px_0_#2F1180]',
    dividerLine: 'from-[#5227CC]/30 via-[#E5B800]/55 to-[#49A6F2]/40',
    dividerStar: '#5227CC',
    body: 'text-[#3A2D0B]',
  },
  ice: {
    shellClosed: 'orias-accordion-ice',
    shellOpen: 'orias-accordion-ice orias-accordion-ice-open',
    emblemClosed:
      'bg-white border-[#93D2FF] text-[#0A549E] shadow-[0_2px_0_rgba(73,166,242,0.3)]',
    emblemOpen:
      'bg-gradient-to-br from-[#0A549E] via-[#2A80DB] to-[#49A6F2] border-[#0A549E] text-white shadow-[0_3px_0_#073D74]',
    title: 'text-[#122640]',
    subtitle: 'text-[#395B7E]',
    badge: 'bg-white border-[#93D2FF] text-[#0A549E]',
    orbClosed:
      'bg-white border-[#93D2FF] text-[#0A549E] shadow-[0_2.5px_0_rgba(73,166,242,0.32)]',
    orbOpen:
      'bg-gradient-to-br from-[#49A6F2] to-[#0A549E] border-[#0A549E] text-white shadow-[0_3px_0_#073D74]',
    dividerLine: 'from-[#49A6F2]/40 via-[#93D2FF]/65 to-[#5227CC]/35',
    dividerStar: '#0A549E',
    body: 'text-[#1E3B5A]',
  },
};

function DefaultStarGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 0.8L9.9 6.1L15.2 8L9.9 9.9L8 15.2L6.1 9.9L0.8 8L6.1 6.1L8 0.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * OriasAccordionItem — Standalone Magical Playful Collapsible Crystal Panel
 * Features a 4-color prismatic border, tactile 3D crystal plinth shadow,
 * left arcane emblem medallion, right rotating star-seal toggle orb with sparkle glints,
 * constellation hairline divider, and silky CSS grid-row expansion physics.
 */
export function OriasAccordionItem({
  title,
  subtitle,
  badge,
  emblem,
  tone = 'prism',
  size: rawSize,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
  className = '',
  testId = 'orias-accordion-item',
}: OriasAccordionItemProps) {
  const resolvedSize = useOriasSize(rawSize);
  const sz = ACCORDION_SIZE_CFG[resolvedSize];
  const panelId = useId();
  const buttonId = useId();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const styles = ACCORDION_TONE_STYLES[tone];

  const handleToggle = () => {
    const next = !isOpen;
    if (controlledOpen === undefined) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  return (
    <div
      data-testid={testId}
      data-open={isOpen ? 'true' : 'false'}
      data-tone={tone}
      className={`orias-accordion-item relative rounded-[18px] transition-all duration-200 ${
        isOpen ? styles.shellOpen : styles.shellClosed
      } ${className}`}
    >
      {/* Decorative Floating Stardust Glint When Expanded */}
      {isOpen && (
        <svg
          width="12"
          height="12"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="orias-tooltip-glint pointer-events-none absolute -top-2 -right-2 z-10"
        >
          <path
            d="M8 0.5L9.9 6.1L15.5 8L9.9 9.9L8 15.5L6.1 9.9L0.5 8L6.1 6.1L8 0.5Z"
            fill="#FFD426"
            stroke="#1A1429"
            strokeWidth="0.6"
          />
        </svg>
      )}

      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        data-testid={`${testId}-trigger`}
        onClick={handleToggle}
        className={`w-full flex items-center justify-between ${sz.trigger} text-left cursor-pointer rounded-[17px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5227CC]`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          {/* Left Crystal Emblem Medallion */}
          <span
            className={`shrink-0 inline-flex items-center justify-center ${sz.emblem} border font-mono font-extrabold transition-all duration-200 ${
              isOpen ? styles.emblemOpen : styles.emblemClosed
            }`}
          >
            {emblem ?? <DefaultStarGlyph />}
          </span>

          <span className="min-w-0 block">
            <span className="flex flex-wrap items-center gap-2">
              <span
                className={`font-display ${sz.title} font-extrabold tracking-tight leading-snug ${styles.title}`}
              >
                {title}
              </span>
              {badge && (
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono text-[10px] font-bold leading-none ${styles.badge}`}
                >
                  {badge}
                </span>
              )}
            </span>
            {subtitle && (
              <span className={`block mt-0.5 text-xs leading-snug ${styles.subtitle}`}>
                {subtitle}
              </span>
            )}
          </span>
        </span>

        {/* Right Arcane Star-Seal Toggle Orb */}
        <span
          aria-hidden="true"
          className={`shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-250 ${
            isOpen ? styles.orbOpen : styles.orbClosed
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            className={`transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
              isOpen ? 'rotate-180' : 'rotate-0'
            }`}
          >
            <path
              d="M3.5 6L8 10.5L12.5 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {/* Smooth Grid-Row Spring Reveal */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`orias-accordion-body-wrap ${isOpen ? 'orias-accordion-body-open' : ''}`}
      >
        <div className="overflow-hidden">
          <div className={sz.bodyPad}>
            {/* Constellation Prismatic Divider */}
            <div className="flex items-center gap-2 mb-2.5" aria-hidden="true">
              <span className={`h-[1.5px] flex-1 rounded-full bg-gradient-to-r ${styles.dividerLine}`} />
              <span style={{ color: styles.dividerStar }} className="text-[10px] leading-none">
                ✦
              </span>
              <span className={`h-[1.5px] flex-1 rounded-full bg-gradient-to-l ${styles.dividerLine}`} />
            </div>

            <div className={`${sz.bodyText} leading-relaxed ${styles.body}`}>{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * OriasAccordion — Multi-Item Magical Playful Crystal Accordion Group
 */
export function OriasAccordion({
  items,
  tone = 'prism',
  size,
  allowMultiple = false,
  numbered = true,
  openIds: controlledOpenIds,
  defaultOpenIds,
  onOpenIdsChange,
  className = '',
  testId = 'orias-accordion',
}: OriasAccordionProps) {
  const [internalOpenIds, setInternalOpenIds] = useState<string[]>(
    () => (defaultOpenIds ? [...defaultOpenIds] : items[0] ? [items[0].id] : [])
  );

  const activeIds = controlledOpenIds ?? internalOpenIds;

  const toggleItem = (id: string) => {
    const isCurrentlyOpen = activeIds.includes(id);
    let next: string[];
    if (isCurrentlyOpen) {
      next = activeIds.filter((item) => item !== id);
    } else {
      next = allowMultiple ? [...activeIds, id] : [id];
    }
    if (controlledOpenIds === undefined) {
      setInternalOpenIds(next);
    }
    onOpenIdsChange?.(next);
  };

  return (
    <div data-testid={testId} className={`space-y-3 ${className}`}>
      {items.map((item, idx) => (
        <OriasAccordionItem
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          badge={item.badge}
          emblem={item.emblem ?? (numbered ? String(idx + 1).padStart(2, '0') : undefined)}
          tone={tone}
          size={size}
          open={activeIds.includes(item.id)}
          onOpenChange={() => toggleItem(item.id)}
          testId={`${testId}-item-${item.id}`}
        >
          {item.content}
        </OriasAccordionItem>
      ))}
    </div>
  );
}
