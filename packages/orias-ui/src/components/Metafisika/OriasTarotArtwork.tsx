import { useId } from 'react';
import type { OriasTarotCardData, OriasTarotMinorSuit } from '../../tokens/tarotDeck';

export interface OriasTarotArtworkProps {
  card: OriasTarotCardData;
  className?: string;
}

export interface OriasTarotCardBackProps {
  className?: string;
}

function Star4({
  cx,
  cy,
  r = 6,
  fill = '#FFD426',
  stroke = '#5227CC',
  strokeWidth = 0.7,
}: {
  cx: number;
  cy: number;
  r?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  const ir = r * 0.34;
  const d = `M ${cx} ${cy - r} L ${cx + ir} ${cy - ir} L ${cx + r} ${cy} L ${cx + ir} ${cy + ir} L ${cx} ${cy + r} L ${cx - ir} ${cy + ir} L ${cx - r} ${cy} L ${cx - ir} ${cy - ir} Z`;
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />;
}

/**
 * Ornate Orias Celestial Grimoire Card Back
 */
export function OriasTarotCardBack({ className = '' }: OriasTarotCardBackProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `orias-tb-bg-${uid}`;
  const ringId = `orias-tb-ring-${uid}`;

  return (
    <svg
      viewBox="0 0 180 260"
      fill="none"
      aria-hidden="true"
      className={`w-full h-full ${className}`}
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="180" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26105F" />
          <stop offset="48%" stopColor="#4620B3" />
          <stop offset="100%" stopColor="#1B1040" />
        </linearGradient>
        <linearGradient id={ringId} x1="20" y1="20" x2="160" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="50%" stopColor="#93D2FF" />
          <stop offset="100%" stopColor="#FFD426" />
        </linearGradient>
      </defs>

      <rect width="180" height="260" rx="14" fill={`url(#${bgId})`} />

      {/* Subtle Ambient Aura Glow */}
      <circle cx="90" cy="130" r="68" fill="#49A6F2" fillOpacity="0.16" />
      <circle cx="90" cy="130" r="36" fill="#FFD426" fillOpacity="0.14" />

      {/* Outer & Inner Celestial Borders */}
      <rect
        x="10"
        y="10"
        width="160"
        height="240"
        rx="10"
        stroke={`url(#${ringId})`}
        strokeWidth="1.6"
        strokeOpacity="0.88"
      />
      <rect
        x="17"
        y="17"
        width="146"
        height="226"
        rx="7"
        stroke="#93D2FF"
        strokeWidth="0.9"
        strokeDasharray="4 4"
        strokeOpacity="0.6"
      />

      {/* Corner 4-Point Stars */}
      <Star4 cx={24} cy={24} r={5.5} fill="#FFD426" stroke="none" />
      <Star4 cx={156} cy={24} r={5.5} fill="#FFD426" stroke="none" />
      <Star4 cx={24} cy={236} r={5.5} fill="#FFD426" stroke="none" />
      <Star4 cx={156} cy={236} r={5.5} fill="#FFD426" stroke="none" />

      {/* Symmetric Top & Bottom Crescent Moons */}
      <path
        d="M90 38C82 40 77 47 77 55C77 64 85 71 94 71C99 71 103 69 106 66C101 73 93 76 85 74C75 72 69 63 71 53C72 45 80 38 90 38Z"
        fill="#FFE678"
        fillOpacity="0.9"
      />
      <path
        d="M90 222C98 220 103 213 103 205C103 196 95 189 86 189C81 189 77 191 74 194C79 187 87 184 95 186C105 188 111 197 109 207C108 215 100 222 90 222Z"
        fill="#FFE678"
        fillOpacity="0.9"
      />

      {/* Central Orias Astrolabe Compass */}
      <circle cx="90" cy="130" r="50" stroke="#93D2FF" strokeWidth="1.2" strokeOpacity="0.7" />
      <circle
        cx="90"
        cy="130"
        r="40"
        stroke="#FFD426"
        strokeWidth="1.1"
        strokeDasharray="3 5"
        strokeOpacity="0.85"
      />
      <path
        d="M90 74L104 116L146 130L104 144L90 186L76 144L34 130L76 116L90 74Z"
        fill="#5227CC"
        fillOpacity="0.7"
        stroke="#93D2FF"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <Star4 cx={90} cy={130} r={22} fill="#FFD426" stroke="#FFFFFF" strokeWidth={1.1} />
      <circle cx="90" cy="130" r="5" fill="#FFFFFF" />

      {/* Tiny Constellation Dust */}
      <circle cx="44" cy="84" r="1.8" fill="#93D2FF" />
      <circle cx="136" cy="84" r="1.8" fill="#93D2FF" />
      <circle cx="44" cy="176" r="1.8" fill="#93D2FF" />
      <circle cx="136" cy="176" r="1.8" fill="#93D2FF" />
      <circle cx="90" cy="54" r="2.2" fill="#FFFFFF" />
      <circle cx="90" cy="206" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

// ============================================================================
// MINOR ARCANA SUIT EMBLEM RENDERERS (Crisp Orias Crystal Playful Vector Art)
// ============================================================================

function SuitEmblem({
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

function renderMinorArtwork(card: OriasTarotCardData) {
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

// ============================================================================
// MAJOR ARCANA BESPOKE SYMBOLIC ILLUSTRATIONS (All 22 Unique Cards!)
// ============================================================================

function renderMajorArtwork(num: number) {
  switch (num) {
    case 0: // The Fool — Crystal Cliff, Rising Citrine Sun, Floating Star-Bundle
      return (
        <g>
          <circle cx="128" cy="64" r="22" fill="#FFD426" stroke="#E5B800" strokeWidth="1.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const r = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={128 + Math.cos(r) * 25}
                y1={64 + Math.sin(r) * 25}
                x2={128 + Math.cos(r) * 32}
                y2={64 + Math.sin(r) * 32}
                stroke="#FFD426"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            );
          })}
          {/* Crystal Cliff */}
          <path d="M24 190 L86 140 L118 190 Z" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.5" />
          <path d="M86 140 L94 190" stroke="#93D2FF" strokeWidth="1.2" />
          {/* Playful Wanderer Wand & Star Satchel */}
          <line x1="56" y1="126" x2="112" y2="96" stroke="#5227CC" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="58" cy="134" r="11" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.4" />
          <Star4 cx={116} cy={94} r={8} />
          {/* Blooming White Rose */}
          <circle cx="126" cy="144" r="9" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.4" />
          <circle cx="126" cy="144" r="3.5" fill="#FFD426" />
          <path d="M126 153 V172" stroke="#49A6F2" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case 1: // The Magician — Infinity Halo & 4 Floating Elemental Tools
      return (
        <g>
          {/* Infinity Lemniscate Halo */}
          <path
            d="M66 64 C66 54 80 54 90 64 C100 74 114 74 114 64 C114 54 100 54 90 64 C80 74 66 74 66 64 Z"
            stroke="#FFD426"
            strokeWidth="3.2"
            fill="none"
          />
          {/* Central Luminous Magic Wand */}
          <line x1="90" y1="84" x2="90" y2="148" stroke="#5227CC" strokeWidth="4.5" strokeLinecap="round" />
          <Star4 cx={90} cy={82} r={10} />
          {/* 4 Orbiting Elemental Tools */}
          <SuitEmblem suit="wands" x={48} y={108} scale={0.72} />
          <SuitEmblem suit="cups" x={132} y={108} scale={0.72} />
          <SuitEmblem suit="swords" x={54} y={150} scale={0.72} />
          <SuitEmblem suit="pentacles" x={126} y={150} scale={0.72} />
          {/* Altar Pedestal */}
          <rect x="44" y="172" width="92" height="12" rx="6" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
        </g>
      );

    case 2: // The High Priestess — Twin Pillars B & J, Crescent Crown, Astral Scroll
      return (
        <g>
          {/* Twin Pillars */}
          <rect x="34" y="64" width="22" height="118" rx="6" fill="#3B1899" stroke="#5227CC" strokeWidth="1.4" />
          <rect x="124" y="64" width="22" height="118" rx="6" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
          <text x="45" y="128" textAnchor="middle" fill="#FFD426" fontSize="13" fontWeight="700" fontFamily="monospace">B</text>
          <text x="135" y="128" textAnchor="middle" fill="#5227CC" fontSize="13" fontWeight="700" fontFamily="monospace">J</text>
          {/* Triple Moon Crown */}
          <circle cx="90" cy="78" r="14" fill="#FFD426" stroke="#A67C00" strokeWidth="1.2" />
          <path d="M68 68 C62 72 62 84 68 88 C66 82 66 74 68 68 Z" fill="#93D2FF" stroke="#0A549E" strokeWidth="1" />
          <path d="M112 68 C118 72 118 84 112 88 C114 82 114 74 112 68 Z" fill="#93D2FF" stroke="#0A549E" strokeWidth="1" />
          {/* Astral Scroll */}
          <rect x="68" y="114" width="44" height="52" rx="8" fill="#FFFFFF" stroke="#7C5AF0" strokeWidth="1.5" />
          <line x1="76" y1="130" x2="104" y2="130" stroke="#93D2FF" strokeWidth="2" strokeLinecap="round" />
          <line x1="76" y1="142" x2="104" y2="142" stroke="#93D2FF" strokeWidth="2" strokeLinecap="round" />
          <Star4 cx={90} cy={156} r={5} />
        </g>
      );

    case 3: // The Empress — 12-Star Crown, Venus Heart Shield & Blooming Lotus
      return (
        <g>
          {/* Halo of Stars */}
          {[-50, -30, -10, 10, 30, 50].map((deg) => {
            const r = ((deg - 90) * Math.PI) / 180;
            return (
              <Star4
                key={deg}
                cx={90 + Math.cos(r) * 44}
                cy={94 + Math.sin(r) * 44}
                r={5.5}
              />
            );
          })}
          {/* Venus Prism Emblem */}
          <circle cx="90" cy="96" r="24" fill="#FFF8D4" stroke="#E5B800" strokeWidth="2" />
          <circle cx="90" cy="92" r="10" fill="none" stroke="#5227CC" strokeWidth="2.4" />
          <line x1="90" y1="102" x2="90" y2="118" stroke="#5227CC" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="82" y1="111" x2="98" y2="111" stroke="#5227CC" strokeWidth="2.4" strokeLinecap="round" />
          {/* Crystal Lotus Blossom */}
          <path d="M90 132 C74 146 66 164 90 176 C114 164 106 146 90 132 Z" fill="#EFEAFE" stroke="#7C5AF0" strokeWidth="1.5" />
          <path d="M90 176 C62 174 44 156 54 140 C68 148 78 160 90 176 Z" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
          <path d="M90 176 C118 174 136 156 126 140 C112 148 102 160 90 176 Z" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
        </g>
      );

    case 4: // The Emperor — Geometric Prism Throne, Crown & Ankh Scepter
      return (
        <g>
          {/* Architectural Prism Throne */}
          <rect x="46" y="72" width="88" height="108" rx="10" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.8" />
          <rect x="58" y="84" width="64" height="84" rx="6" fill="#FFFFFF" stroke="#93D2FF" strokeWidth="1.3" />
          {/* Sovereign Crown */}
          <path
            d="M62 72 L66 50 L78 62 L90 44 L102 62 L114 50 L118 72 Z"
            fill="#FFD426"
            stroke="#3B1899"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Crystal Ankh Scepter & Orb */}
          <circle cx="90" cy="108" r="12" fill="none" stroke="#5227CC" strokeWidth="3.2" />
          <line x1="90" y1="120" x2="90" y2="156" stroke="#5227CC" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="74" y1="134" x2="106" y2="134" stroke="#5227CC" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="90" cy="108" r="4" fill="#FFD426" />
        </g>
      );

    case 5: // The Hierophant — Crossed Crystal Keys & Triple Crown
      return (
        <g>
          {/* Sacred Arch */}
          <path d="M44 182 V96 C44 64 64 46 90 46 C116 46 136 64 136 96 V182" stroke="#93D2FF" strokeWidth="2" fill="#F6FAFF" />
          {/* Triple Tier Crown */}
          <rect x="74" y="64" width="32" height="10" rx="4" fill="#FFD426" stroke="#5227CC" strokeWidth="1.2" />
          <rect x="78" y="54" width="24" height="10" rx="4" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.2" />
          <Star4 cx={90} cy={46} r={7} />
          {/* Crossed Keys */}
          <g transform="translate(90 132) rotate(-36)">
            <circle cx="0" cy="-26" r="10" fill="#FFD426" stroke="#5227CC" strokeWidth="1.5" />
            <rect x="-2.4" y="-16" width="4.8" height="44" rx="2" fill="#5227CC" />
            <rect x="2.4" y="14" width="8" height="4" rx="1.5" fill="#5227CC" />
            <rect x="2.4" y="21" width="6" height="4" rx="1.5" fill="#5227CC" />
          </g>
          <g transform="translate(90 132) rotate(36)">
            <circle cx="0" cy="-26" r="10" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.5" />
            <rect x="-2.4" y="-16" width="4.8" height="44" rx="2" fill="#49A6F2" />
            <rect x="-10.4" y="14" width="8" height="4" rx="1.5" fill="#49A6F2" />
            <rect x="-8.4" y="21" width="6" height="4" rx="1.5" fill="#49A6F2" />
          </g>
        </g>
      );

    case 6: // The Lovers — Twin Intertwined Crystal Hearts Beneath Radiant Sun
      return (
        <g>
          {/* Radiant Blessing Sun Above */}
          <circle cx="90" cy="68" r="20" fill="#FFD426" stroke="#E5B800" strokeWidth="1.5" />
          <path d="M46 84 Q90 66 134 84" stroke="#93D2FF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {/* Twin Hearts / Orbs United */}
          <path
            d="M72 162 C52 146 42 132 42 118 C42 106 52 98 62 98 C69 98 74 102 78 108 C82 102 87 98 94 98 C104 98 114 106 114 118 C114 132 104 146 84 162 Z"
            fill="#7C5AF0"
            fillOpacity="0.28"
            stroke="#5227CC"
            strokeWidth="1.8"
          />
          <path
            d="M108 166 C88 150 78 136 78 122 C78 110 88 102 98 102 C105 102 110 106 114 112 C118 106 123 102 130 102 C140 102 150 110 150 122 C150 136 140 150 120 166 Z"
            fill="#93D2FF"
            fillOpacity="0.45"
            stroke="#0A549E"
            strokeWidth="1.8"
          />
          <Star4 cx={96} cy={130} r={9} />
        </g>
      );

    case 7: // The Chariot — Star Canopy, Winged Shield & Twin Spheres
      return (
        <g>
          {/* Starry Canopy */}
          <path d="M42 74 Q90 48 138 74" fill="#3B1899" stroke="#5227CC" strokeWidth="1.5" />
          <Star4 cx={66} cy={62} r={4.5} />
          <Star4 cx={90} cy={56} r={6} />
          <Star4 cx={114} cy={62} r={4.5} />
          {/* Chariot Shield */}
          <path d="M56 84 H124 V134 C124 152 106 164 90 170 C74 164 56 152 56 134 Z" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.8" />
          <path d="M68 114 L90 104 L112 114 L90 124 Z" fill="#FFD426" stroke="#A67C00" strokeWidth="1.2" />
          {/* Twin Dual Spheres (Amethyst & Ice) */}
          <circle cx="52" cy="166" r="14" fill="#5227CC" stroke="#3B1899" strokeWidth="1.4" />
          <circle cx="128" cy="166" r="14" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.4" />
          <circle cx="90" cy="144" r="7" fill="#49A6F2" />
        </g>
      );

    case 8: // Strength — Infinity Halo & Gentle Crystal Lion Crest
      return (
        <g>
          <path
            d="M66 60 C66 50 80 50 90 60 C100 70 114 70 114 60 C114 50 100 50 90 60 C80 70 66 70 66 60 Z"
            stroke="#FFD426"
            strokeWidth="3.2"
            fill="none"
          />
          {/* Stylized Playful Crystal Sun-Mane */}
          <circle cx="90" cy="126" r="40" fill="#FFE678" stroke="#E5B800" strokeWidth="1.8" strokeDasharray="8 4" />
          <circle cx="90" cy="126" r="28" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.6" />
          {/* Cute Geometric Lion Face */}
          <circle cx="79" cy="120" r="3" fill="#1A1429" />
          <circle cx="101" cy="120" r="3" fill="#1A1429" />
          <path d="M84 128 L96 128 L90 135 Z" fill="#7C5AF0" />
          <path d="M82 140 Q90 146 98 140" stroke="#5227CC" strokeWidth="2" fill="none" strokeLinecap="round" />
          <Star4 cx={46} cy={92} r={5.5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={134} cy={92} r={5.5} fill="#49A6F2" stroke="#0A549E" />
        </g>
      );

    case 9: // The Hermit — Glowing 6-Point Star Lantern over Snowy Crystal Peak
      return (
        <g>
          {/* Star Lantern Glow */}
          <circle cx="90" cy="88" r="34" fill="#FFD426" fillOpacity="0.22" />
          <path d="M74 68 H106 L112 108 H68 Z" fill="#FFFDF0" stroke="#5227CC" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M82 68 C82 58 98 58 98 68" stroke="#5227CC" strokeWidth="2" fill="none" />
          <Star4 cx={90} cy={88} r={13} />
          {/* Snowy Crystal Mountain Peak */}
          <path d="M26 186 L90 124 L154 186 Z" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M72 142 L90 124 L108 142 L98 138 L90 146 L82 138 Z" fill="#FFFFFF" />
        </g>
      );

    case 10: // Wheel of Fortune — Ornate 8-Spoke Orias Celestial Wheel
      return (
        <g>
          <circle cx="90" cy="116" r="52" fill="#EFEAFE" stroke="#5227CC" strokeWidth="2.4" />
          <circle cx="90" cy="116" r="38" fill="#FFFFFF" stroke="#49A6F2" strokeWidth="1.4" />
          {[0, 45, 90, 135].map((a) => {
            const rad = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={90 - Math.cos(rad) * 52}
                y1={116 - Math.sin(rad) * 52}
                x2={90 + Math.cos(rad) * 52}
                y2={116 + Math.sin(rad) * 52}
                stroke="#7C5AF0"
                strokeWidth="1.5"
              />
            );
          })}
          <circle cx="90" cy="116" r="14" fill="#FFD426" stroke="#5227CC" strokeWidth="1.6" />
          <Star4 cx={90} cy={116} r={7} fill="#FFFFFF" stroke="#5227CC" />
          <Star4 cx={42} cy={62} r={5.5} />
          <Star4 cx={138} cy={62} r={5.5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={42} cy={172} r={5.5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={138} cy={172} r={5.5} />
        </g>
      );

    case 11: // Justice — Balanced Citrine Scales & Upright Crystal Sword
      return (
        <g>
          {/* Upright Double-Edged Sword */}
          <path d="M90 48 L96 64 L94 148 H86 L84 64 Z" fill="#E5F4FF" stroke="#0A549E" strokeWidth="1.5" />
          <line x1="90" y1="48" x2="90" y2="148" stroke="#49A6F2" strokeWidth="1.2" />
          <rect x="74" y="148" width="32" height="6" rx="3" fill="#5227CC" />
          <rect x="87" y="154" width="6" height="16" rx="2" fill="#7C5AF0" />
          <circle cx="90" cy="174" r="5" fill="#FFD426" stroke="#5227CC" strokeWidth="1.2" />
          {/* Balanced Beam & Scales */}
          <line x1="44" y1="92" x2="136" y2="92" stroke="#FFD426" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="50" y1="92" x2="40" y2="124" stroke="#5227CC" strokeWidth="1.2" />
          <line x1="50" y1="92" x2="60" y2="124" stroke="#5227CC" strokeWidth="1.2" />
          <path d="M36 124 H64 C62 134 38 134 36 124 Z" fill="#FFD426" stroke="#A67C00" strokeWidth="1.3" />
          <line x1="130" y1="92" x2="120" y2="124" stroke="#5227CC" strokeWidth="1.2" />
          <line x1="130" y1="92" x2="140" y2="124" stroke="#5227CC" strokeWidth="1.2" />
          <path d="M116 124 H144 C142 134 118 134 116 124 Z" fill="#FFD426" stroke="#A67C00" strokeWidth="1.3" />
        </g>
      );

    case 12: // The Hanged Man — Inverted Crystal Tree & Glowing Perspective Halo
      return (
        <g>
          {/* Living T-Arch */}
          <line x1="40" y1="62" x2="140" y2="62" stroke="#5227CC" strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="62" x2="90" y2="136" stroke="#49A6F2" strokeWidth="2.4" strokeDasharray="4 3" />
          {/* Sprouting Leaves on Crossbar */}
          <circle cx="48" cy="54" r="6" fill="#93D2FF" />
          <circle cx="132" cy="54" r="6" fill="#FFD426" />
          {/* Inverted Radiant Halo & Pendulum */}
          <circle cx="90" cy="148" r="24" fill="#FFD426" fillOpacity="0.28" stroke="#E5B800" strokeWidth="1.6" />
          <path d="M74 106 L106 106 L90 138 Z" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.6" strokeLinejoin="round" />
          <Star4 cx={90} cy={148} r={11} />
        </g>
      );

    case 13: // Death (Transformation) — Mystic White Crystal Rose & Dawn Sun
      return (
        <g>
          {/* Rising Rebirth Dawn Sun */}
          <path d="M40 166 H140" stroke="#93D2FF" strokeWidth="2" strokeLinecap="round" />
          <path d="M62 166 A28 28 0 0 1 118 166 Z" fill="#FFD426" stroke="#E5B800" strokeWidth="1.5" />
          {/* Twin Horizon Pillars */}
          <rect x="38" y="132" width="14" height="34" rx="3" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.3" />
          <rect x="128" y="132" width="14" height="34" rx="3" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.3" />
          {/* Mystic 5-Petal White Rose Banner */}
          <circle cx="90" cy="92" r="28" fill="#3B1899" stroke="#7C5AF0" strokeWidth="1.6" />
          {[0, 72, 144, 216, 288].map((a) => {
            const rad = ((a - 90) * Math.PI) / 180;
            return (
              <circle
                key={a}
                cx={90 + Math.cos(rad) * 10}
                cy={92 + Math.sin(rad) * 10}
                r="8"
                fill="#FFFFFF"
                stroke="#93D2FF"
                strokeWidth="1"
              />
            );
          })}
          <circle cx="90" cy="92" r="6" fill="#FFD426" />
        </g>
      );

    case 14: // Temperance — Twin Chalices Pouring Luminous Prism Stream
      return (
        <g>
          {/* Flowing Prism Stream */}
          <path
            d="M64 90 C90 96 90 136 116 142"
            stroke="#49A6F2"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M64 90 C90 96 90 136 116 142"
            stroke="#FFD426"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />
          <SuitEmblem suit="cups" x={58} y={84} scale={1.3} />
          <SuitEmblem suit="cups" x={122} y={148} scale={1.3} />
          {/* Alchemy Triangle Emblem */}
          <path d="M90 54 L102 74 H78 Z" fill="#FFF8D4" stroke="#5227CC" strokeWidth="1.4" />
          <Star4 cx={90} cy={116} r={7} />
        </g>
      );

    case 15: // The Devil — Whimsical Star Pentagram, Crystal Flame & Loose Chains
      return (
        <g>
          {/* Playful Mystic Medallion */}
          <circle cx="90" cy="98" r="36" fill="#2A1366" stroke="#7C5AF0" strokeWidth="2" />
          {/* Inverted Star */}
          <path
            d="M90 124 L74 78 L114 106 H66 L106 78 Z"
            fill="none"
            stroke="#FFD426"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="98" r="5" fill="#49A6F2" />
          {/* Loose Sparkling Chains (Easy to Slip Free!) */}
          <ellipse cx="64" cy="156" rx="14" ry="8" fill="none" stroke="#93D2FF" strokeWidth="2.4" />
          <ellipse cx="90" cy="156" rx="14" ry="8" fill="none" stroke="#FFD426" strokeWidth="2.4" />
          <ellipse cx="116" cy="156" rx="14" ry="8" fill="none" stroke="#93D2FF" strokeWidth="2.4" />
        </g>
      );

    case 16: // The Tower — Crystal Spire Struck by Playful Citrine Lightning & Popping Crown
      return (
        <g>
          {/* Crystal Tower */}
          <path d="M68 182 L74 88 H106 L112 182 Z" fill="#EFEAFE" stroke="#5227CC" strokeWidth="1.8" />
          <rect x="84" y="106" width="12" height="16" rx="6" fill="#49A6F2" />
          <rect x="84" y="136" width="12" height="16" rx="6" fill="#7C5AF0" />
          {/* Popping Golden Crown */}
          <g transform="translate(106 64) rotate(18)">
            <path d="M-16 8 L-14 -6 L-4 2 L0 -8 L4 2 L14 -6 L16 8 Z" fill="#FFD426" stroke="#3B1899" strokeWidth="1.3" />
          </g>
          {/* Playful Citrine Lightning Bolt */}
          <path
            d="M42 54 L76 80 L64 84 L96 106"
            stroke="#FFD426"
            strokeWidth="4.2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Star4 cx={46} cy={126} r={6} />
          <Star4 cx={136} cy={104} r={7} fill="#49A6F2" stroke="#0A549E" />
        </g>
      );

    case 17: // The Star — Giant 8-Point Citrine Star + 7 Guiding Ice Stars & Pool
      return (
        <g>
          {/* Giant Central Hope Star */}
          <circle cx="90" cy="96" r="34" fill="#FFD426" fillOpacity="0.18" />
          <Star4 cx={90} cy={96} r={24} fill="#FFD426" stroke="#5227CC" strokeWidth={1.3} />
          <g transform="translate(90 96) rotate(45)">
            <Star4 cx={0} cy={0} r={16} fill="#FFF3A8" stroke="#E5B800" strokeWidth={1} />
          </g>
          {/* 7 Surrounding Guiding Stars */}
          <Star4 cx={44} cy={68} r={6} fill="#93D2FF" stroke="#0A549E" />
          <Star4 cx={136} cy={68} r={6} fill="#93D2FF" stroke="#0A549E" />
          <Star4 cx={38} cy={108} r={5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={142} cy={108} r={5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={56} cy={136} r={5.5} fill="#7C5AF0" stroke="#3B1899" />
          <Star4 cx={124} cy={136} r={5.5} fill="#7C5AF0" stroke="#3B1899" />
          <Star4 cx={90} cy={52} r={5} fill="#FFFFFF" stroke="#5227CC" />
          {/* Shimmering Starlight Pool */}
          <path d="M36 164 Q64 156 90 164 T144 164" stroke="#49A6F2" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M52 175 Q90 168 128 175" stroke="#93D2FF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>
      );

    case 18: // The Moon — Smiling Crescent Moon, Twin Towers & Winding Path
      return (
        <g>
          {/* Full Aura + Smiling Crescent Moon */}
          <circle cx="90" cy="82" r="28" fill="#EFEAFE" stroke="#93D2FF" strokeWidth="1.2" />
          <path
            d="M98 58 C84 62 76 74 78 88 C80 102 94 110 108 106 C98 114 82 114 72 104 C60 92 60 72 72 60 C80 54 90 54 98 58 Z"
            fill="#FFD426"
            stroke="#A67C00"
            strokeWidth="1.4"
          />
          {/* Twin Crystal Towers */}
          <rect x="34" y="118" width="22" height="62" rx="4" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
          <rect x="124" y="118" width="22" height="62" rx="4" fill="#E5F4FF" stroke="#49A6F2" strokeWidth="1.4" />
          {/* Winding Astral Path */}
          <path d="M74 182 C78 158 102 152 90 128" stroke="#7C5AF0" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <Star4 cx={112} cy={78} r={5.5} fill="#49A6F2" stroke="#0A549E" />
        </g>
      );

    case 19: // The Sun — Jubilant Orias Sunburst & Blooming Sunflower
      return (
        <g>
          {/* Sunburst Rays */}
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = ((i * 30) * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={90 + Math.cos(rad) * 32}
                y1={96 + Math.sin(rad) * 32}
                x2={90 + Math.cos(rad) * (i % 2 === 0 ? 50 : 42)}
                y2={96 + Math.sin(rad) * (i % 2 === 0 ? 50 : 42)}
                stroke={i % 2 === 0 ? '#FFD426' : '#49A6F2'}
                strokeWidth={i % 2 === 0 ? 2.6 : 1.6}
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="90" cy="96" r="28" fill="#FFD426" stroke="#E5B800" strokeWidth="1.8" />
          <circle cx="81" cy="92" r="2.6" fill="#3B1899" />
          <circle cx="99" cy="92" r="2.6" fill="#3B1899" />
          <path d="M82 103 Q90 110 98 103" stroke="#3B1899" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Playful Garden Wall */}
          <rect x="38" y="158" width="104" height="22" rx="6" fill="#FFFFFF" stroke="#93D2FF" strokeWidth="1.5" />
          <Star4 cx={62} cy={169} r={5} />
          <Star4 cx={90} cy={169} r={5} fill="#49A6F2" stroke="#0A549E" />
          <Star4 cx={118} cy={169} r={5} />
        </g>
      );

    case 20: // Judgement — Winged Celestial Trumpet & Rising Stars
      return (
        <g>
          {/* Celestial Trumpet */}
          <path d="M90 54 L76 116 H104 Z" fill="#FFD426" stroke="#5227CC" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M52 72 Q70 58 84 74" stroke="#93D2FF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M128 72 Q110 58 96 74" stroke="#93D2FF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {/* Sound Wave Arcs */}
          <path d="M62 128 Q90 140 118 128" stroke="#49A6F2" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M48 142 Q90 158 132 142" stroke="#7C5AF0" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Rising Awakened Stars */}
          <Star4 cx={56} cy={168} r={7} fill="#93D2FF" stroke="#0A549E" />
          <Star4 cx={90} cy={162} r={9} />
          <Star4 cx={124} cy={168} r={7} fill="#93D2FF" stroke="#0A549E" />
        </g>
      );

    case 21: // The World — Crystal Laurel Wreath & 4 Corner Elemental Gems
    default:
      return (
        <g>
          {/* Glowing Laurel Wreath Oval */}
          <ellipse
            cx="90"
            cy="116"
            rx="38"
            ry="52"
            fill="#F6F3FF"
            stroke="#5227CC"
            strokeWidth="3.5"
            strokeDasharray="10 5"
          />
          <ellipse cx="90" cy="116" rx="28" ry="42" fill="#FFFFFF" stroke="#93D2FF" strokeWidth="1.3" />
          {/* Dancing Central Star */}
          <Star4 cx={90} cy={116} r={18} fill="#FFD426" stroke="#5227CC" strokeWidth={1.3} />
          <circle cx="90" cy="116" r="4.5" fill="#FFFFFF" />
          {/* 4 Corner Elemental Gems */}
          <circle cx="42" cy="64" r="9" fill="#FFD426" stroke="#A67C00" strokeWidth="1.3" />
          <circle cx="138" cy="64" r="9" fill="#93D2FF" stroke="#0A549E" strokeWidth="1.3" />
          <circle cx="42" cy="168" r="9" fill="#7C5AF0" stroke="#3B1899" strokeWidth="1.3" />
          <circle cx="138" cy="168" r="9" fill="#49A6F2" stroke="#0A549E" strokeWidth="1.3" />
        </g>
      );
  }
}

/**
 * OriasTarotArtwork — Bespoke Magical-Playful Orias Vector Illustration for Any of the 78 Tarot Cards
 */
export function OriasTarotArtwork({ card, className = '' }: OriasTarotArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const skyId = `orias-ta-sky-${uid}`;

  const skyTop =
    card.suit === 'major'
      ? '#EFEAFE'
      : card.suit === 'pentacles'
      ? '#FFF9DB'
      : card.suit === 'swords'
      ? '#E5F4FF'
      : card.suit === 'cups'
      ? '#F2EEFF'
      : '#FFF4DC';

  const skyMid =
    card.suit === 'major'
      ? '#F5FAFF'
      : card.suit === 'swords'
      ? '#F7FBFF'
      : '#FFFFFF';

  const frameStroke =
    card.suit === 'major'
      ? '#7C5AF0'
      : card.suit === 'pentacles'
      ? '#E5B800'
      : card.suit === 'swords'
      ? '#49A6F2'
      : card.suit === 'cups'
      ? '#7C5AF0'
      : '#D97706';

  return (
    <svg
      viewBox="0 0 180 218"
      fill="none"
      role="img"
      aria-label={`Ilustrasi kartu tarot ${card.name} (${card.nameId})`}
      className={`w-full h-full ${className}`}
    >
      <defs>
        <linearGradient id={skyId} x1="90" y1="0" x2="90" y2="218" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="60%" stopColor={skyMid} />
          <stop offset="100%" stopColor="#F4F6FB" />
        </linearGradient>
      </defs>

      {/* Celestial Arched Canvas */}
      <rect x="6" y="6" width="168" height="206" rx="12" fill={`url(#${skyId})`} />

      {/* Ornate Orias Celestial Arch Frame */}
      <path
        d="M16 202 V68 C16 34 48 16 90 16 C132 16 164 34 164 68 V202 Z"
        stroke={frameStroke}
        strokeOpacity="0.45"
        strokeWidth="1.25"
        fill="none"
      />

      {/* Corner Accent Twinkles */}
      <circle cx="24" cy="24" r="2" fill="#FFD426" />
      <circle cx="156" cy="24" r="2" fill="#49A6F2" />
      <circle cx="24" cy="194" r="1.8" fill="#7C5AF0" />
      <circle cx="156" cy="194" r="1.8" fill="#FFD426" />

      {/* Card-Specific Symbolic Vector Illustration */}
      {card.arcana === 'major' ? renderMajorArtwork(card.number) : renderMinorArtwork(card)}
    </svg>
  );
}
