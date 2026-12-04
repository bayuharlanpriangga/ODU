import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 1. Menggambar — Glossy warm-honey artist palette with vivid jelly paint blobs & magic brush */
export function MenggambarArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#F9A8D4" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-wood`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={`${uid}-brush`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="31" cy="55.5" rx="19" ry="3.4" fill={INK} opacity="0.16" />

      {/* Organic curved artist palette */}
      <path
        d="M 32 13 C 46 13 55 22 54.5 33.5 C 54.2 39 48.5 40 44 40 C 39.5 40 38.5 43.5 40.5 47.5 C 42 50.5 39 53.5 33 53.5 C 18.5 53.5 9.5 44.5 9.5 33 C 9.5 21.5 19.5 13 32 13 Z"
        fill={`url(#${uid}-wood)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Thumb hole */}
      <circle cx="24" cy="43.5" r="4.2" fill="#FFFFFF" stroke={INK} strokeWidth="2.1" />

      {/* 4 Vivid glossy paint blobs */}
      <circle cx="19" cy="27.5" r="4.4" fill="#F43F5E" stroke={INK} strokeWidth="1.9" />
      <circle cx="17.8" cy="26.2" r="1.2" fill="#FFFFFF" opacity="0.9" />

      <circle cx="29" cy="21" r="4.4" fill="#38BDF8" stroke={INK} strokeWidth="1.9" />
      <circle cx="27.8" cy="19.7" r="1.2" fill="#FFFFFF" opacity="0.9" />

      <circle cx="41" cy="23.5" r="4.4" fill="#A855F7" stroke={INK} strokeWidth="1.9" />
      <circle cx="39.8" cy="22.2" r="1.2" fill="#FFFFFF" opacity="0.9" />

      <circle cx="44" cy="33.5" r="4.1" fill="#10B981" stroke={INK} strokeWidth="1.9" />
      <circle cx="42.8" cy="32.2" r="1.1" fill="#FFFFFF" opacity="0.9" />

      {/* Diagonal glossy paintbrush (nested transform!) */}
      <g transform="translate(46 39) rotate(-38)">
        <g className={animated ? 'orias-avframe-float' : undefined}>
          <rect x="-2.8" y="-17" width="5.6" height="22" rx="2.8" fill={`url(#${uid}-brush)`} stroke={INK} strokeWidth="2" />
          <rect x="-3.2" y="3" width="6.4" height="4" rx="1" fill="#FDE047" stroke={INK} strokeWidth="1.7" />
          <path
            d="M -3.2 7 C -4.2 12.5 -1.5 16 0 17.5 C 1.5 16 4.2 12.5 3.2 7 Z"
            fill="#EC4899"
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M -0.8 11 C -0.4 13 0.2 14.2 0.8 14.8" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>

      <CharmStar cx="12" cy="14" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="54" cy="15" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 2. Musik — Glossy violet-magenta double eighth-note melody charm with golden shine */
export function MusikArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#E879F9" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-note`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="48%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id={`${uid}-beam`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFE047" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      <g className={animated ? 'orias-avframe-float' : undefined}>
        {/* Connecting musical beam & stems */}
        <path
          d="M 24 44 V 18.5 L 49 12.5 V 39"
          fill="none"
          stroke={INK}
          strokeWidth="7.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 24 44 V 18.5 L 49 12.5 V 39"
          fill="none"
          stroke={`url(#${uid}-note)`}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Secondary glowing gold accent bar */}
        <path
          d="M 24 25 L 49 19"
          fill="none"
          stroke={INK}
          strokeWidth="6.4"
          strokeLinecap="round"
        />
        <path
          d="M 24 25 L 49 19"
          fill="none"
          stroke={`url(#${uid}-beam)`}
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Left plump note head */}
        <g transform="rotate(-18 19 46)">
          <ellipse cx="19" cy="46" rx="9" ry="7" fill={`url(#${uid}-note)`} stroke={INK} strokeWidth="2.4" />
          <path d="M 13.5 44 Q 16 41.5 21 42" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
        </g>

        {/* Right plump note head */}
        <g transform="rotate(-18 44 40.5)">
          <ellipse cx="44" cy="40.5" rx="9" ry="7" fill={`url(#${uid}-note)`} stroke={INK} strokeWidth="2.4" />
          <path d="M 38.5 38.5 Q 41 36 46 36.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
        </g>
      </g>

      <CharmStar cx="12" cy="18" r="4.4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="54" cy="24" r="3.5" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <CharmStar cx="33" cy="49" r="3" fill="#F9A8D4" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </g>
  );
}

/** 3. Menulis — Enchanted azure-gold feather quill hovering over a glowing cream parchment scroll */
export function MenulisArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-scroll`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="70%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#FCD34D" />
        </linearGradient>
        <linearGradient id={`${uid}-feather`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="48%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="19" ry="3.3" fill={INK} opacity="0.16" />

      {/* Parchment scroll */}
      <rect x="11" y="21" width="33" height="31" rx="5" fill={`url(#${uid}-scroll)`} stroke={INK} strokeWidth="2.3" />
      <rect x="8.5" y="45" width="38" height="8" rx="4" fill="#FBBF24" stroke={INK} strokeWidth="2.2" />
      {/* Script lines */}
      <path d="M 16.5 29 H 33 M 16.5 35 H 30 M 16.5 41 H 26" stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />

      {/* Enchanted feather quill */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 55 10 C 44 11 35 19 32 32 C 31.5 34.5 31 37 30 39.5 C 33 38.5 36.5 37.5 39.5 36 C 48.5 31.5 55.5 22 55 10 Z"
          fill={`url(#${uid}-feather)`}
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Golden quill shaft & nib */}
        <path d="M 52 13 C 42 23 34 33 27 42" fill="none" stroke="#FFE047" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 27 42 L 24 45" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        {/* Feather notch highlights */}
        <path d="M 41 18 Q 45 14 50 13" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />
      </g>

      <CharmStar cx="12" cy="14" r="4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="42" r="3.4" fill="#F472B6" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 4. Fotografi — Chubby retro-cute teal magical camera with rainbow crystal lens & star flash */
export function FotografiArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cam`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="52%" stopColor="#0891B2" />
          <stop offset="100%" stopColor="#164E63" />
        </linearGradient>
        <radialGradient id={`${uid}-lens`} cx="35%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="48%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="55" rx="20" ry="3.4" fill={INK} opacity="0.16" />

      {/* Top viewfinder hump & rose shutter button */}
      <rect x="13" y="16" width="8.5" height="5.5" rx="2.5" fill="#F43F5E" stroke={INK} strokeWidth="2.1" />
      <path
        d="M 23 20 L 26.5 14 H 37.5 L 41 20 Z"
        fill="#A5F3FC"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Camera main body */}
      <rect x="8" y="20" width="48" height="31" rx="8.5" fill={`url(#${uid}-cam)`} stroke={INK} strokeWidth="2.4" />
      {/* Cream racing stripe */}
      <rect x="9.2" y="29" width="45.6" height="12.5" fill="#FFFDF5" opacity="0.92" />
      <line x1="9.2" y1="29" x2="54.8" y2="29" stroke={INK} strokeWidth="1.6" />
      <line x1="9.2" y1="41.5" x2="54.8" y2="41.5" stroke={INK} strokeWidth="1.6" />

      {/* Flash gem */}
      <circle cx="47.5" cy="24.8" r="2.6" fill="#FFE047" stroke={INK} strokeWidth="1.5" />

      {/* Crystal multi-ring lens */}
      <circle cx="32" cy="35.5" r="12" fill="#E0F2FE" stroke={INK} strokeWidth="2.4" />
      <circle cx="32" cy="35.5" r="8.4" fill={`url(#${uid}-lens)`} stroke={INK} strokeWidth="2" />
      <circle cx="29" cy="32.5" r="2.6" fill="#FFFFFF" opacity="0.92" />
      <circle cx="35.5" cy="38.2" r="1.2" fill="#67E8F9" opacity="0.9" />

      {/* Glossy top rim */}
      <path d="M 13 23.2 H 23" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

      {/* Sparkle flash star */}
      <CharmStar cx="51" cy="13" r="5" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="11" cy="12" r="3.2" fill="#F9A8D4" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 5. Rawat Tanaman — Adorable terracotta pot with lush emerald sprouts & tiny rose blossom */
export function TanamanArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-pot`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="52%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="15" ry="3.2" fill={INK} opacity="0.16" />

      {/* Lush magical leaves + tiny pink blossom */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path d="M 32 35 V 17" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        {/* Left glossy leaf */}
        <path
          d="M 32 30 C 22 30 14 24 14 16 C 22 15 30 20 32 28 Z"
          fill={`url(#${uid}-leaf)`}
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Right glossy leaf */}
        <path
          d="M 32 28 C 42 28 50 22 50 14 C 42 13 34 18 32 26 Z"
          fill={`url(#${uid}-leaf)`}
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Cute rose flower bud at crown */}
        <circle cx="32" cy="14" r="5" fill="#F472B6" stroke={INK} strokeWidth="2" />
        <circle cx="32" cy="14" r="2.1" fill="#FFE047" />
        {/* Leaf shines */}
        <path d="M 19 19.5 Q 23 20.5 26 23.5" fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" opacity="0.82" />
        <path d="M 45 17.5 Q 41 18.5 38 21.5" fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" opacity="0.82" />
      </g>

      {/* Terracotta pot body */}
      <path
        d="M 19 36 H 45 L 41.5 52.5 C 41 54 39.5 55 37.8 55 H 26.2 C 24.5 55 23 54 22.5 52.5 Z"
        fill={`url(#${uid}-pot)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Pot rim */}
      <rect x="16" y="32" width="32" height="7" rx="3.5" fill="#FB923C" stroke={INK} strokeWidth="2.3" />
      {/* Cute kawaii happy smile on pot */}
      <circle cx="27.5" cy="45" r="1.4" fill={INK} />
      <circle cx="36.5" cy="45" r="1.4" fill={INK} />
      <path d="M 29.8 47.2 Q 32 49.4 34.2 47.2" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Glossy rim shine */}
      <line x1="20" y1="34.8" x2="29" y2="34.8" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />

      <CharmStar cx="12" cy="28" r="3.6" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="52" cy="27" r="4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 6. Desain — Radiant faceted magical diamond prism refracting magenta, cyan & gold */
export function DesainArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-top`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
        <linearGradient id={`${uid}-left`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="15" ry="3.2" fill={INK} opacity="0.16" />

      <g className={animated ? 'orias-avframe-float' : undefined}>
        {/* Outer diamond prism silhouette */}
        <path
          d="M 19 15 H 45 L 55 28 L 32 53 L 9 28 Z"
          fill={`url(#${uid}-top)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Facet left lower */}
        <path d="M 9 28 H 23 L 32 53 Z" fill={`url(#${uid}-left)`} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        {/* Facet right lower */}
        <path d="M 41 28 H 55 L 32 53 Z" fill={`url(#${uid}-right)`} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        {/* Center luminous crystal facet */}
        <path d="M 23 28 H 41 L 32 53 Z" fill="#FFFDF5" fillOpacity="0.45" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        {/* Crown facets */}
        <path d="M 19 15 L 23 28 L 32 15 L 41 28 L 45 15" fill="none" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        {/* Crisp white specular shine */}
        <path d="M 22 18.5 H 35" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" opacity="0.92" />
        <path d="M 27.5 31.5 L 31.5 43.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      </g>

      <CharmStar cx="11" cy="15" r="4.4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="16" r="3.8" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <CharmStar cx="51" cy="46" r="3.2" fill="#F472B6" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </g>
  );
}
