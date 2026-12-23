import { useState } from 'react';
import {
  getTarotCardById,
  ORIAS_MAJOR_ARCANA,
  TAROT_SUIT_META,
  type OriasTarotCardData,
} from '../../../lib/catalogs/Metaphysics/tarot';
import { OriasTarotArtwork, OriasTarotCardBack } from './OriasTarotArtwork';

export type OriasTarotCardSize = 'sm' | 'md' | 'lg';

export interface OriasTarotCardProps {
  /** Direct card object from ORIAS_TAROT_DECK / ORIAS_MAJOR_ARCANA / ORIAS_MINOR_ARCANA */
  card?: OriasTarotCardData;
  /** Shorthand card ID lookup (e.g. 'major-17', 'pentacles-ace', 'swords-queen') */
  cardId?: string;
  /** Visual card scale preset */
  size?: OriasTarotCardSize;
  /** Controlled face-down state (shows Orias Celestial Grimoire card back) */
  faceDown?: boolean;
  /** Initial face-down state when uncontrolled */
  defaultFaceDown?: boolean;
  /** Allow clicking the card to flip between front & back */
  flippable?: boolean;
  /** Render the artwork inverted (Tarot Reversed orientation) */
  reversed?: boolean;
  /** Highlight selected card state */
  selected?: boolean;
  /** Enable spring hover lift & holographic foil sheen (default true) */
  interactive?: boolean;
  /** Show Indonesian subtitle beneath card name (default true on md/lg) */
  showSubtitle?: boolean;
  /** Optional flip callback */
  onFlip?: (nextFaceDown: boolean) => void;
  /** Optional click handler (called in addition to flip when provided) */
  onClick?: (card: OriasTarotCardData) => void;
  className?: string;
  testId?: string;
}

const SIZE_DIMENSIONS: Record<OriasTarotCardSize, { width: string; title: string; sub: string; badge: string }> = {
  sm: {
    width: 'w-[138px] aspect-[5/8]',
    title: 'text-[11px]',
    sub: 'text-[9.5px]',
    badge: 'text-[9px] px-1.5 py-0.5',
  },
  md: {
    width: 'w-[172px] aspect-[5/8]',
    title: 'text-xs',
    sub: 'text-[10px]',
    badge: 'text-[10px] px-2 py-0.5',
  },
  lg: {
    width: 'w-[224px] sm:w-[244px] aspect-[5/8]',
    title: 'text-sm',
    sub: 'text-[11px]',
    badge: 'text-[11px] px-2.5 py-0.5',
  },
};

/**
 * OriasTarotCard — Interactive 3D Magical-Playful Tarot Card Component
 * Ready to use across Tarot spreads, readings, and arcana galleries.
 */
export function OriasTarotCard({
  card,
  cardId,
  size = 'md',
  faceDown,
  defaultFaceDown = false,
  flippable = false,
  reversed = false,
  selected = false,
  interactive = true,
  showSubtitle,
  onFlip,
  onClick,
  className = '',
  testId,
}: OriasTarotCardProps) {
  const resolvedCard = card ?? (cardId ? getTarotCardById(cardId) : undefined) ?? ORIAS_MAJOR_ARCANA[0];
  const [internalFaceDown, setInternalFaceDown] = useState(defaultFaceDown);

  const isControlled = faceDown !== undefined;
  const isFaceDown = isControlled ? faceDown : internalFaceDown;
  const suitMeta = TAROT_SUIT_META[resolvedCard.suit];
  const dim = SIZE_DIMENSIONS[size];
  const shouldShowSubtitle = showSubtitle ?? size !== 'sm';

  const handleActivate = () => {
    if (flippable) {
      const next = !isFaceDown;
      if (!isControlled) setInternalFaceDown(next);
      onFlip?.(next);
    }
    onClick?.(resolvedCard);
  };

  const isClickable = Boolean(flippable || onClick);

  return (
    <button
      type="button"
      data-testid={testId ?? `orias-tarot-card-${resolvedCard.id}`}
      data-tarot-id={resolvedCard.id}
      data-tarot-arcana={resolvedCard.arcana}
      data-tarot-suit={resolvedCard.suit}
      data-tarot-facedown={isFaceDown ? 'true' : 'false'}
      data-tarot-reversed={reversed ? 'true' : 'false'}
      onClick={isClickable ? handleActivate : undefined}
      aria-label={
        isFaceDown
          ? `Kartu tarot tertutup (${resolvedCard.name}). Klik untuk membuka.`
          : `${resolvedCard.name} — ${resolvedCard.nameId}${reversed ? ' (Terbalik)' : ''}`
      }
      className={`orias-tarot-scene ${
        interactive ? 'orias-tarot-scene-interactive' : ''
      } ${dim.width} relative block text-left select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#49A6F2] rounded-[16px] ${
        isClickable ? 'cursor-pointer' : 'cursor-default'
      } ${className}`}
    >
      <div
        className={`orias-tarot-flipper ${isFaceDown ? 'orias-tarot-is-facedown' : ''}`}
      >
        {/* FRONT FACE */}
        <div
          className={`orias-tarot-face orias-tarot-front flex flex-col p-2 ${
            selected ? 'orias-tarot-front-selected' : ''
          }`}
        >
          <span aria-hidden="true" className="orias-tarot-sheen" />

          {/* Top Bar: Numeral / Rank & Element Tag */}
          <div className="relative z-10 flex items-center justify-between gap-1 px-0.5 pb-1">
            <span
              className={`font-mono font-bold rounded-[7px] border ${dim.badge}`}
              style={{
                backgroundColor: suitMeta.softBgHex,
                borderColor: suitMeta.borderHex,
                color: suitMeta.inkHex,
              }}
            >
              {resolvedCard.roman}
            </span>

            <span className="font-mono text-[9.5px] font-semibold text-[#545A6E] flex items-center gap-1 truncate">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: suitMeta.accentHex }}
              />
              <span className="truncate">{resolvedCard.element}</span>
            </span>
          </div>

          {/* Center Bespoke Orias Vector Artwork Frame */}
          <div className="relative flex-1 min-h-0 rounded-[11px] overflow-hidden border border-[#DCE5F4] bg-[#F8FAFF]">
            <div
              className={`w-full h-full transition-transform duration-300 ${
                reversed ? 'rotate-180' : ''
              }`}
            >
              <OriasTarotArtwork card={resolvedCard} />
            </div>

            {reversed && (
              <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-[#1A1429]/82 text-[#FFD426] font-mono text-[8.5px] font-bold tracking-wider uppercase">
                Terbalik
              </span>
            )}
          </div>

          {/* Bottom Crystal Nameplate */}
          <div className="relative z-10 pt-1.5 px-0.5 text-center">
            <p className={`font-display font-bold text-[#1A1429] leading-tight truncate ${dim.title}`}>
              {resolvedCard.name}
            </p>
            {shouldShowSubtitle && (
              <p className={`text-[#545A6E] font-medium leading-tight truncate mt-0.5 ${dim.sub}`}>
                {resolvedCard.nameId}
              </p>
            )}
          </div>
        </div>

        {/* BACK FACE (Orias Celestial Grimoire Pattern) */}
        <div className="orias-tarot-face orias-tarot-back p-1.5">
          <span aria-hidden="true" className="orias-tarot-sheen" />
          <OriasTarotCardBack />
        </div>
      </div>
    </button>
  );
}
