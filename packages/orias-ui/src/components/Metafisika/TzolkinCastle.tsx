import { useId } from 'react';
import {
  TZOLKIN_COLOR_META,
  type OriasTzolkinCastleData,
} from '../../tokens/tzolkinCatalog';
import { Star4 } from './shared';

export interface OriasTzolkinCastleArtworkProps {
  castle: OriasTzolkinCastleData;
  className?: string;
}

// ============================================================================
// 5 BESPOKE TZOLK'IN CASTLE VECTOR ARTWORKS (Red · White · Blue · Yellow · Green)
// ============================================================================

/**
 * OriasTzolkinCastleArtwork — Whimsical Color-Matched Fantasy Citadel for Each of the 5 Tzolk'in Castles
 */
export function OriasTzolkinCastleArtwork({
  castle,
  className = '',
}: OriasTzolkinCastleArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const skyId = `orias-tz-castle-${uid}`;
  const p = TZOLKIN_COLOR_META[castle.color].palette;

  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      role="img"
      aria-label={`Aset Tzolkin Castle ${castle.name} (${castle.nameId})`}
      className={`w-full h-full ${className}`}
    >
      <defs>
        <linearGradient id={skyId} x1="110" y1="0" x2="110" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.midTint} stopOpacity="0.72" />
          <stop offset="58%" stopColor={p.softBg} />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      {/* Sky Backdrop */}
      <rect x="4" y="4" width="212" height="172" rx="18" fill={`url(#${skyId})`} />

      {/* Ambient Celestial Halo Behind Citadel */}
      <circle cx="110" cy="86" r="54" fill="#FFFFFF" fillOpacity="0.68" />
      <circle
        cx="110"
        cy="86"
        r="64"
        stroke={p.border}
        strokeWidth="1.2"
        strokeDasharray="4 6"
      />

      {/* Floating Miniature Ground Island / Pedestal */}
      <ellipse cx="110" cy="148" rx="76" ry="12" fill={p.midTint} stroke={p.primary} strokeWidth="1.5" />
      <path d="M52 150 L92 168 L110 160 L128 168 L168 150" fill={p.softBg} stroke={p.border} strokeWidth="1.3" />

      {/* Unique Architectural Silhouette per Castle Color */}
      {castle.color === 'red' && (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Rising Eastern Sun Behind Red Citadel */}
          <path d="M74 96 A36 36 0 0 1 146 96" fill="#FFD426" stroke={p.primary} strokeWidth="1.6" />
          {/* Twin Flame Towers & Central Keep */}
          <rect x="58" y="88" width="24" height="58" rx="4" fill="#FFFFFF" />
          <path d="M54 88 L70 58 L86 88 Z" fill={p.primary} />
          <rect x="138" y="88" width="24" height="58" rx="4" fill="#FFFFFF" />
          <path d="M134 88 L150 58 L166 88 Z" fill={p.primary} />
          <rect x="82" y="76" width="56" height="70" rx="5" fill={p.softBg} />
          <path d="M78 76 L110 42 L142 76 Z" fill={p.primary} />
          {/* Turning Astrolabe Gate */}
          <path d="M96 146 V116 C96 106 124 106 124 116 V146 Z" fill={p.deep} />
          <circle cx="110" cy="122" r="7" fill={p.spark} stroke="none" />
          <Star4 cx={110} cy={32} r={7.5} fill="#FFD426" stroke={p.deep} />
        </g>
      )}

      {castle.color === 'white' && (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Floating Cloud Ribbons */}
          <path d="M32 64 Q48 54 64 64 M156 64 Q172 54 188 64" stroke="#93D2FF" strokeWidth="2.4" />
          {/* Tall Alabaster Crystal Spire Fortress */}
          <rect x="64" y="92" width="22" height="54" rx="4" fill="#FFFFFF" />
          <path d="M62 92 L75 64 L88 92 Z" fill={p.midTint} />
          <rect x="134" y="92" width="22" height="54" rx="4" fill="#FFFFFF" />
          <path d="M132 92 L145 64 L158 92 Z" fill={p.midTint} />
          <rect x="86" y="68" width="48" height="78" rx="6" fill="#FFFFFF" />
          <path d="M84 68 L110 34 L136 68 Z" fill="#E5F4FF" />
          {/* Arched Crossing Crystal Bridge Gate */}
          <path d="M94 146 V114 C94 102 126 102 126 114 V146 Z" fill="#E5F4FF" stroke={p.spark} />
          <path d="M74 122 Q110 98 146 122" stroke={p.spark} strokeWidth="2.4" fill="none" />
          <Star4 cx={110} cy={26} r={7.5} fill={p.spark} stroke={p.deep} />
        </g>
      )}

      {castle.color === 'blue' && (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Arcane Sapphire Observatory Domes */}
          <rect x="56" y="96" width="26" height="50" rx="5" fill={p.midTint} />
          <path d="M56 96 A13 13 0 0 1 82 96 Z" fill={p.primary} />
          <rect x="138" y="96" width="26" height="50" rx="5" fill={p.midTint} />
          <path d="M138 96 A13 13 0 0 1 164 96 Z" fill={p.primary} />
          {/* Central Magic Keep & Celestial Dome */}
          <rect x="82" y="76" width="56" height="70" rx="6" fill="#FFFFFF" />
          <path d="M82 76 A28 28 0 0 1 138 76 Z" fill={p.primary} />
          <line x1="110" y1="48" x2="110" y2="34" stroke={p.deep} strokeWidth="2.2" />
          <Star4 cx={110} cy={30} r={8} fill={p.spark} stroke={p.deep} />
          {/* Glowing Portal Window & Arch */}
          <circle cx="110" cy="96" r="10" fill={p.midTint} stroke={p.primary} />
          <path d="M96 146 V120 C96 112 124 112 124 120 V146 Z" fill={p.deep} />
          <Star4 cx={110} cy={96} r={5} fill={p.spark} />
        </g>
      )}

      {castle.color === 'yellow' && (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Mayan-Orias Golden Stepped Sun Pyramid Palace */}
          <rect x="46" y="124" width="128" height="22" rx="5" fill="#FFD426" />
          <rect x="62" y="102" width="96" height="22" rx="5" fill="#FFE678" />
          <rect x="78" y="80" width="64" height="22" rx="5" fill="#FFFFFF" />
          {/* Crown Temple Top */}
          <rect x="90" y="54" width="40" height="26" rx="5" fill="#FFD426" />
          <path d="M86 54 L94 40 L102 48 L110 34 L118 48 L126 40 L134 54 Z" fill="#FFFFFF" stroke={p.deep} />
          {/* Central Grand Staircase */}
          <path d="M98 146 L102 80 H118 L122 146 Z" fill="#FFFCE6" />
          <line x1="101" y1="96" x2="119" y2="96" stroke={p.primary} />
          <line x1="100" y1="112" x2="120" y2="112" stroke={p.primary} />
          <line x1="99" y1="128" x2="121" y2="128" stroke={p.primary} />
          <Star4 cx={110} cy={24} r={7.5} fill={p.spark} stroke="#FFFFFF" />
        </g>
      )}

      {castle.color === 'green' && (
        <g stroke={p.deep} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Enchanted Matrix Ring Around Central Citadel */}
          <ellipse cx="110" cy="100" rx="72" ry="22" fill="none" stroke={p.primary} strokeWidth="2" strokeDasharray="6 4" />
          {/* Emerald Garden Spires */}
          <rect x="60" y="94" width="22" height="52" rx="6" fill={p.midTint} />
          <path d="M58 94 L71 64 L84 94 Z" fill={p.primary} />
          <rect x="138" y="94" width="22" height="52" rx="6" fill={p.midTint} />
          <path d="M136 94 L149 64 L162 94 Z" fill={p.primary} />
          <rect x="82" y="72" width="56" height="74" rx="8" fill="#FFFFFF" />
          <path d="M80 72 L110 36 L140 72 Z" fill={p.primary} />
          {/* 4-Color Directional Matrix Gems Floating Around Green Castle */}
          <circle cx="42" cy="84" r="5.5" fill="#D93829" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="62" cy="48" r="5.5" fill="#E2E8F0" stroke="#475569" strokeWidth="1.4" />
          <circle cx="158" cy="48" r="5.5" fill="#1D63D8" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="178" cy="84" r="5.5" fill="#FFD426" stroke="#854D0E" strokeWidth="1.4" />
          {/* Glowing Heart Gate */}
          <path d="M96 146 V112 C96 102 124 102 124 112 V146 Z" fill={p.midTint} stroke={p.primary} />
          <Star4 cx={110} cy={120} r={7} fill={p.spark} stroke={p.deep} />
          <Star4 cx={110} cy={26} r={8} fill={p.spark} stroke={p.deep} />
        </g>
      )}

      {/* Ambient Twinkles */}
      <Star4 cx={34} cy={38} r={5} fill={p.spark} />
      <Star4 cx={186} cy={42} r={5} fill={p.primary} />
    </svg>
  );
}
