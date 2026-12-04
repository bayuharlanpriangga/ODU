import type { OriasTarotCardData, OriasTarotMinorSuit } from '../../tokens/tarotDeck';
import { Star4 } from './shared';

// ============================================================================
// MINOR ARCANA SUIT EMBLEM RENDERERS (Crisp Orias Crystal Playful Vector Art)
// ============================================================================

export function SuitEmblem({
  suit,
  x,
  y,
  scale = 1,
  inverted = false,
}: {
  suit: OriasTarotMinorSuit;
  x: number;
  y: number;
  scale?: number;
  inverted?: boolean;
}) {
  const rot = inverted ? 180 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rot})`}>
      {suit === 'pentacles' && (
        <g>
          <circle cx="0" cy="0" r="14" fill="#FFD426" stroke="#A67C00" strokeWidth="1.6" />
          <circle cx="0" cy="0" r="10.8" fill="#FFF4B8" stroke="#E5B800" strokeWidth="0.9" />
          <path
            d="M 0 -9.5 L 2.7 -2.8 L 9.5 -2.8 L 4 1.4 L 6 8.2 L 0 4.2 L -6 8.2 L -4 1.4 L -9.5 -2.8 L -2.7 -2.8 Z"
            fill="#5227CC"
            fillOpacity="0.86"
            stroke="#3B1899"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="0" r="1.9" fill="#FFD426" />
        </g>
      )}

      {suit === 'swords' && (
        <g>
          {/* Crystal Blade */}
          <path
            d="M 0 -17 L 4 -7 L 2.8 7 L -2.8 7 L -4 -7 Z"
            fill="#E5F4FF"
            stroke="#0A549E"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M 0 -17 L 0 7" stroke="#49A6F2" strokeWidth="1.1" />
          {/* Winged Crossguard */}
          <path
            d="M -10 7 C -5 4 5 4 10 7 C 5 10 -5 10 -10 7 Z"
            fill="#5227CC"
            stroke="#3B1899"
            strokeWidth="1"
          />
          {/* Handle & Citrine Pommel */}
          <rect x="-1.8" y="8" width="3.6" height="6.5" rx="1.2" fill="#7C5AF0" />
          <circle cx="0" cy="15.8" r="2.6" fill="#FFD426" stroke="#5227CC" strokeWidth="0.9" />
        </g>
      )}

      {suit === 'cups' && (
        <g>
          {/* Floating Starlight Droplet */}
          <path d="M 0 -16 C 3 -12 3.5 -10 0 -8 C -3.5 -10 -3 -12 0 -16 Z" fill="#93D2FF" />
          {/* Chalice Bowl */}
          <path
            d="M -10 -7 H 10 C 10 2 5.5 6.5 0 6.5 C -5.5 6.5 -10 2 -10 -7 Z"
            fill="#93D2FF"
            stroke="#5227CC"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M -7 -5 H 7 C 6.5 -0.5 3.5 2.5 0 2.5 C -3.5 2.5 -6.5 -0.5 -7 -5 Z"
            fill="#E5F4FF"
          />
          {/* Stem & Base */}
          <rect x="-2" y="6.5" width="4" height="6.5" fill="#7C5AF0" />
          <path
            d="M -7.5 14.5 C -4 11.8 4 11.8 7.5 14.5 Z"
            fill="#FFD426"
            stroke="#5227CC"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-1.5" r="2" fill="#FFD426" />
        </g>
      )}

      {suit === 'wands' && (
        <g>
          {/* Magical Flame Tip */}
          <path
            d="M 0 -19 C 5 -13 6 -9 0 -6 C -6 -9 -5 -13 0 -19 Z"
            fill="#FFD426"
            stroke="#D97706"
            strokeWidth="1.1"
          />
          <path d="M 0 -15 C 2.3 -11.5 2.5 -9.2 0 -7.6 C -2.5 -9.2 -2.3 -11.5 0 -15 Z" fill="#FFFDF0" />
          {/* Royal Crystal Wand Shaft */}
          <rect
            x="-2.8"
            y="-6.5"
            width="5.6"
            height="22"
            rx="2.6"
            fill="#5227CC"
            stroke="#3B1899"
            strokeWidth="1.1"
          />
          {/* Sprouting Playful Crystal Leaves */}
          <path d="M 2.8 0 C 7 -3 9 -1 6 3 C 4 3 3 1.5 2.8 0 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="0.8" />
          <path d="M -2.8 6 C -7 3 -9 5 -6 9 C -4 9 -3 7.5 -2.8 6 Z" fill="#FFD426" stroke="#A67C00" strokeWidth="0.8" />
          <circle cx="0" cy="-4.5" r="1.8" fill="#93D2FF" />
        </g>
      )}
    </g>
  );
}

const PIP_LAYOUTS: Record<number, readonly [number, number, boolean?][]> = {
  2: [
    [90, 74],
    [90, 152, true],
  ],
  3: [
    [90, 66],
    [56, 146],
    [124, 146],
  ],
  4: [
    [58, 74],
    [122, 74],
    [58, 148],
    [122, 148],
  ],
  5: [
    [56, 68],
    [124, 68],
    [90, 112],
    [56, 154],
    [124, 154],
  ],
  6: [
    [58, 64],
    [122, 64],
    [58, 112],
    [122, 112],
    [58, 160],
    [122, 160],
  ],
  7: [
    [90, 56],
    [54, 94],
    [126, 94],
    [54, 134],
    [126, 134],
    [70, 168],
    [110, 168],
  ],
  8: [
    [56, 56],
    [124, 56],
    [56, 94],
    [124, 94],
    [56, 132],
    [124, 132],
    [56, 170],
    [124, 170],
  ],
  9: [
    [52, 58],
    [90, 58],
    [128, 58],
    [52, 112],
    [90, 112],
    [128, 112],
    [52, 166],
    [90, 166],
    [128, 166],
  ],
  10: [
    [56, 52],
    [124, 52],
    [90, 78],
    [56, 102],
    [124, 102],
    [56, 134],
    [124, 134],
    [90, 156],
    [56, 178],
    [124, 178],
  ],
};

export function renderMinorArtwork(card: OriasTarotCardData) {
  const suit = card.suit as OriasTarotMinorSuit;

  // 1. Radiant Ace Artwork
  if (card.rank === 'ace') {
    return (
      <g>
        {/* Celestial Sunburst Aura */}
        <circle cx="90" cy="108" r="50" fill="#FFD426" fillOpacity="0.14" />
        <circle cx="90" cy="108" r="36" stroke="#93D2FF" strokeWidth="1.2" strokeDasharray="4 4" />
        {/* Rays */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={90 + Math.cos(rad) * 38}
              y1={108 + Math.sin(rad) * 38}
              x2={90 + Math.cos(rad) * 52}
              y2={108 + Math.sin(rad) * 52}
              stroke="#FFD426"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          );
        })}
        {/* Crystal Cloud Pedestal */}
        <path
          d="M44 166 H136 C144 166 150 160 150 153 C150 146 144 141 137 141 C134 132 125 127 115 127 C106 127 98 132 95 139 C91 136 86 135 81 135 C71 135 63 142 62 151 C57 149 52 149 47 151 C40 153 38 166 44 166 Z"
          fill="#FFFFFF"
          stroke="#93D2FF"
          strokeWidth="1.4"
        />
        <SuitEmblem suit={suit} x={90} y={102} scale={2.15} />
        <Star4 cx={46} cy={64} r={6} />
        <Star4 cx={136} cy={70} r={5} fill="#49A6F2" stroke="#0A549E" />
      </g>
    );
  }

  // 2. Royal Court Cards (Page, Knight, Queen, King)
  if (card.rank === 'page' || card.rank === 'knight' || card.rank === 'queen' || card.rank === 'king') {
    return (
      <g>
        {/* Royal Arch Pedestal */}
        <path
          d="M42 184 V98 C42 64 64 44 90 44 C116 44 138 64 138 98 V184 Z"
          fill="#FFFFFF"
          fillOpacity="0.72"
          stroke="#93D2FF"
          strokeWidth="1.3"
        />
        <circle cx="90" cy="118" r="34" fill="#EFEAFE" fillOpacity="0.85" />

        {/* Distinct Court Headgear / Royal Crest */}
        {card.rank === 'page' && (
          <g transform="translate(90 70)">
            {/* Playful Feathered Crystal Cap */}
            <path
              d="M -22 8 C -18 -8 18 -8 22 8 Z"
              fill="#49A6F2"
              stroke="#0A549E"
              strokeWidth="1.3"
            />
            <path
              d="M 10 -4 C 24 -16 32 -12 24 0 C 20 4 14 2 10 -4 Z"
              fill="#FFD426"
              stroke="#A67C00"
              strokeWidth="1.1"
            />
            <Star4 cx={0} cy={2} r={5} fill="#FFFFFF" stroke="#5227CC" />
          </g>
        )}

        {card.rank === 'knight' && (
          <g transform="translate(90 70)">
            {/* Winged Prismatic Helm Crest */}
            <path
              d="M -28 2 C -24 -12 -14 -14 -8 -4 L -12 8 Z"
              fill="#93D2FF"
              stroke="#0A549E"
              strokeWidth="1.2"
            />
            <path
              d="M 28 2 C 24 -12 14 -14 8 -4 L 12 8 Z"
              fill="#93D2FF"
              stroke="#0A549E"
              strokeWidth="1.2"
            />
            <path
              d="M -14 10 V -2 C -14 -11 14 -11 14 -2 V 10 Z"
              fill="#5227CC"
              stroke="#3B1899"
              strokeWidth="1.3"
            />
            <path d="M -8 2 H 8" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
            <Star4 cx={0} cy={-12} r={5.5} />
          </g>
        )}

        {card.rank === 'queen' && (
          <g transform="translate(90 70)">
            {/* Jeweled Crescent Crystal Tiara */}
            <path
              d="M -24 10 L -18 -4 L -8 4 L 0 -12 L 8 4 L 18 -4 L 24 10 Z"
              fill="#FFD426"
              stroke="#5227CC"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="-12" r="4" fill="#93D2FF" stroke="#0A549E" strokeWidth="1" />
            <circle cx="-18" cy="-4" r="2.5" fill="#7C5AF0" />
            <circle cx="18" cy="-4" r="2.5" fill="#7C5AF0" />
          </g>
        )}

        {card.rank === 'king' && (
          <g transform="translate(90 68)">
            {/* Grand 3-Peak Sovereign Crystal Crown */}
            <path
              d="M -26 12 L -28 -6 L -12 4 L 0 -14 L 12 4 L 28 -6 L 26 12 Z"
              fill="#FFD426"
              stroke="#3B1899"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <rect x="-25" y="9" width="50" height="5" rx="2.5" fill="#5227CC" />
            <Star4 cx={0} cy={-16} r={5.5} fill="#49A6F2" stroke="#0A549E" />
            <circle cx="-12" cy="11.5" r="1.8" fill="#FFD426" />
            <circle cx="0" cy="11.5" r="2" fill="#93D2FF" />
            <circle cx="12" cy="11.5" r="1.8" fill="#FFD426" />
          </g>
        )}

        {/* Glowing Suit Emblem Centerpiece */}
        <SuitEmblem suit={suit} x={90} y={134} scale={1.85} />

        {/* Flanking Court Sparkles */}
        <Star4 cx={44} cy={132} r={5} fill="#49A6F2" stroke="#0A549E" />
        <Star4 cx={136} cy={132} r={5} fill="#FFD426" stroke="#5227CC" />
      </g>
    );
  }

  // 3. Numbered Pip Cards (2 through 10) — Accurate Sacred Geometry Pip Arrangement
  const count = card.pipCount ?? 2;
  const coords = PIP_LAYOUTS[count] ?? PIP_LAYOUTS[2];
  const scale = count <= 4 ? 1.15 : count <= 6 ? 0.96 : count <= 8 ? 0.82 : 0.72;

  return (
    <g>
      {/* Subtle Elemental Backdrop Pattern */}
      <circle cx="90" cy="112" r="54" stroke="#93D2FF" strokeWidth="1" strokeDasharray="3 6" strokeOpacity="0.65" />
      {suit === 'cups' && (
        <path
          d="M32 162 Q60 150 90 162 T148 162"
          stroke="#93D2FF"
          strokeWidth="1.5"
          strokeOpacity="0.65"
          fill="none"
        />
      )}
      {suit === 'swords' && (
        <path
          d="M32 82 Q90 66 148 82 M32 146 Q90 162 148 146"
          stroke="#93D2FF"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          strokeOpacity="0.6"
          fill="none"
        />
      )}
      {suit === 'pentacles' && (
        <path
          d="M46 184 Q90 164 134 184"
          stroke="#E5B800"
          strokeWidth="1.4"
          strokeOpacity="0.55"
          fill="none"
        />
      )}
      {suit === 'wands' && (
        <g opacity="0.55">
          <Star4 cx={36} cy={112} r={4.5} fill="#FFD426" stroke="none" />
          <Star4 cx={144} cy={112} r={4.5} fill="#FFD426" stroke="none" />
        </g>
      )}

      {coords.map(([px, py, inv], idx) => (
        <SuitEmblem key={idx} suit={suit} x={px} y={py} scale={scale} inverted={Boolean(inv)} />
      ))}
    </g>
  );
}
