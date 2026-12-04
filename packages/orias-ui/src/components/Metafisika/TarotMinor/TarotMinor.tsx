import type { OriasTarotCardData, OriasTarotMinorSuit } from '../../../tokens/tarotDeck';
import { Star4 } from '../shared';
import { CupsBackdrop, CupsEmblem } from './Cups';
import { PentaclesBackdrop, PentaclesEmblem } from './Pentacles';
import { SwordsBackdrop, SwordsEmblem } from './Swords';
import { WandsBackdrop, WandsEmblem } from './Wands';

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
      {suit === 'pentacles' && <PentaclesEmblem />}
      {suit === 'swords' && <SwordsEmblem />}
      {suit === 'cups' && <CupsEmblem />}
      {suit === 'wands' && <WandsEmblem />}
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
        <circle cx="90" cy="108" r="50" fill="#FFD426" fillOpacity="0.14" />
        <circle cx="90" cy="108" r="36" stroke="#93D2FF" strokeWidth="1.2" strokeDasharray="4 4" />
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
        <path
          d="M42 184 V98 C42 64 64 44 90 44 C116 44 138 64 138 98 V184 Z"
          fill="#FFFFFF"
          fillOpacity="0.72"
          stroke="#93D2FF"
          strokeWidth="1.3"
        />
        <circle cx="90" cy="118" r="34" fill="#EFEAFE" fillOpacity="0.85" />

        {card.rank === 'page' && (
          <g transform="translate(90 70)">
            <path d="M -22 8 C -18 -8 18 -8 22 8 Z" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.3" />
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
            <path d="M -28 2 C -24 -12 -14 -14 -8 -4 L -12 8 Z" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.2" />
            <path d="M 28 2 C 24 -12 14 -14 8 -4 L 12 8 Z" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.2" />
            <path d="M -14 10 V -2 C -14 -11 14 -11 14 -2 V 10 Z" fill="#5227CC" stroke="#3B1899" strokeWidth="1.3" />
            <path d="M -8 2 H 8" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
            <Star4 cx={0} cy={-12} r={5.5} />
          </g>
        )}

        {card.rank === 'queen' && (
          <g transform="translate(90 70)">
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

        <SuitEmblem suit={suit} x={90} y={134} scale={1.85} />
        <Star4 cx={44} cy={132} r={5} fill="#49A6F2" stroke="#0A549E" />
        <Star4 cx={136} cy={132} r={5} fill="#FFD426" stroke="#5227CC" />
      </g>
    );
  }

  // 3. Numbered Pip Cards (2 through 10)
  const count = card.pipCount ?? 2;
  const coords = PIP_LAYOUTS[count] ?? PIP_LAYOUTS[2];
  const scale = count <= 4 ? 1.15 : count <= 6 ? 0.96 : count <= 8 ? 0.82 : 0.72;

  return (
    <g>
      <circle cx="90" cy="112" r="54" stroke="#93D2FF" strokeWidth="1" strokeDasharray="3 6" strokeOpacity="0.65" />
      {suit === 'cups' && <CupsBackdrop />}
      {suit === 'swords' && <SwordsBackdrop />}
      {suit === 'pentacles' && <PentaclesBackdrop />}
      {suit === 'wands' && <WandsBackdrop />}

      {coords.map(([px, py, inv], idx) => (
        <SuitEmblem key={idx} suit={suit} x={px} y={py} scale={scale} inverted={Boolean(inv)} />
      ))}
    </g>
  );
}
