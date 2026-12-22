import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 1. Rapikan Kasur — Cozy indigo-lavender tidy bed with fluffy cloud pillows & star duvet */
export function RapikanKasurArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#A5B4FC" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-wood`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={`${uid}-duvet`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="55%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#3730A3" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="55.5" rx="22" ry="3.4" fill={INK} opacity="0.16" />

      {/* Warm wooden headboard */}
      <rect x="12" y="16" width="40" height="19" rx="6" fill={`url(#${uid}-wood)`} stroke={INK} strokeWidth="2.4" />
      <path d="M 16 19.5 H 34" stroke="#FEF08A" strokeWidth="1.9" strokeLinecap="round" opacity="0.7" />

      {/* Two plump fluffy cloud pillows */}
      <rect x="16" y="23" width="14.5" height="10" rx="5" fill="#FFFDF5" stroke={INK} strokeWidth="2.1" />
      <rect x="33.5" y="23" width="14.5" height="10" rx="5" fill="#FFFDF5" stroke={INK} strokeWidth="2.1" />
      <line x1="19" y1="26" x2="24" y2="26" stroke="#C7D2FE" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="36.5" y1="26" x2="41.5" y2="26" stroke="#C7D2FE" strokeWidth="1.6" strokeLinecap="round" />

      {/* Mattress & neat tucked star duvet */}
      <rect x="8" y="32" width="48" height="17" rx="6" fill="#E0E7FF" stroke={INK} strokeWidth="2.4" />
      <path
        d="M 8 38 C 8 34.5 11 33 14.5 33 H 49.5 C 53 33 56 34.5 56 38 V 45.5 C 56 47.5 54 49 51.5 49 H 12.5 C 10 49 8 47.5 8 45.5 Z"
        fill={`url(#${uid}-duvet)`}
        stroke={INK}
        strokeWidth="2.4"
      />
      {/* Crisp folded white sheet lip */}
      <rect x="8.8" y="31.5" width="46.4" height="5.5" rx="2.7" fill="#FFFFFF" stroke={INK} strokeWidth="2" />

      {/* Bed legs */}
      <rect x="12" y="49" width="5.5" height="5" rx="2" fill="#B45309" stroke={INK} strokeWidth="2" />
      <rect x="46.5" y="49" width="5.5" height="5" rx="2" fill="#B45309" stroke={INK} strokeWidth="2" />

      {/* Tiny star embroidered on duvet */}
      <CharmStar cx="32" cy="43" r="3.8" fill="#FFE047" stroke={INK} strokeWidth="1.1" />

      <CharmStar cx="11" cy="14" r="4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="14" r="3.5" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 2. Bersih Rumah — Enchanted golden-straw magic broom with violet bow sweeping sparkles */
export function BersihBersihArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-handle`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="55%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
        <linearGradient id={`${uid}-straw`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="26" cy="56" rx="17" ry="3.2" fill={INK} opacity="0.16" />

      {/* Tilted enchanted broom (nested transform!) */}
      <g transform="translate(32 33) rotate(32)">
        <g className={animated ? 'orias-avframe-float' : undefined}>
          {/* Wooden-violet handle */}
          <rect x="-3" y="-26" width="6" height="31" rx="3" fill={`url(#${uid}-handle)`} stroke={INK} strokeWidth="2.3" />
          {/* Golden ferrule star tip */}
          <circle cx="0" cy="-24" r="3.2" fill="#FFE047" stroke={INK} strokeWidth="1.8" />
          {/* Lush golden broom bristles */}
          <path
            d="M -6.5 4 H 6.5 L 14.5 23 C 10 25.5 4.5 25 2 22.5 C -0.5 25.5 -6 25.5 -10 23.5 L -14.5 23 Z"
            fill={`url(#${uid}-straw)`}
            stroke={INK}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Bristle texture grooves */}
          <line x1="-3.5" y1="9" x2="-7" y2="21" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
          <line x1="0.5" y1="9" x2="0.5" y2="20" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
          <line x1="4.5" y1="9" x2="7.5" y2="21" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
          {/* Cute rose-pink binding ribbon */}
          <rect x="-8" y="2.5" width="16" height="5.5" rx="2.7" fill="#F43F5E" stroke={INK} strokeWidth="2" />
          <line x1="-4" y1="4.5" x2="2" y2="4.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
        </g>
      </g>

      {/* Sparkling clean sweep stars */}
      <CharmStar cx="14" cy="18" r="4.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="49" cy="46" r="4.5" fill="#FFE047" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <CharmStar cx="53" cy="34" r="3" fill="#F9A8D4" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </g>
  );
}

/** 3. Cuci Piring — Gleaming aqua-porcelain plate surrounded by iridescent soap bubbles */
export function CuciPiringArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <radialGradient id={`${uid}-bubble`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#A5F3FC" />
          <stop offset="100%" stopColor="#C084FC" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Gleaming ceramic plate */}
      <circle cx="32" cy="34" r="20.5" fill={`url(#${uid}-rim)`} stroke={INK} strokeWidth="2.4" />
      <circle cx="32" cy="34" r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.9" />
      {/* Glossy diagonal crystal glint */}
      <path d="M 22 28 L 28 22 M 23 36 L 36 23" stroke="#67E8F9" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />

      {/* Floating iridescent soap bubbles */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="48" cy="18" r="7.5" fill={`url(#${uid}-bubble)`} stroke={INK} strokeWidth="2.1" />
        <path d="M 44.5 15.5 Q 46.2 13.5 49 14" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />

        <circle cx="15" cy="19" r="5.2" fill={`url(#${uid}-bubble)`} stroke={INK} strokeWidth="1.9" />
        <circle cx="13.5" cy="17.5" r="1.4" fill="#FFFFFF" />

        <circle cx="49" cy="46" r="4.8" fill={`url(#${uid}-bubble)`} stroke={INK} strokeWidth="1.9" />
        <circle cx="47.8" cy="44.8" r="1.3" fill="#FFFFFF" />
      </g>

      <CharmStar cx="32" cy="34" r="5" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="12" cy="46" r="3.4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 4. Lipat Baju (Laundry) — Neatly folded violet, coral & mint clothes stack with golden hanger */
export function LaundryArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-b1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`${uid}-b2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id={`${uid}-b3`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="20" ry="3.4" fill={INK} opacity="0.16" />

      {/* Bottom sky-cyan folded sweater */}
      <rect x="11" y="42.5" width="42" height="11" rx="5.2" fill={`url(#${uid}-b1)`} stroke={INK} strokeWidth="2.3" />
      {/* Middle rose-pink folded shirt */}
      <rect x="13" y="33" width="38" height="11" rx="5.2" fill={`url(#${uid}-b2)`} stroke={INK} strokeWidth="2.3" />
      {/* Top glossy Orias violet folded top with collar */}
      <rect x="15" y="23.5" width="34" height="11" rx="5.2" fill={`url(#${uid}-b3)`} stroke={INK} strokeWidth="2.3" />
      {/* Cute crisp white collar V */}
      <path d="M 26 23.5 L 32 29 L 38 23.5 Z" fill="#FFFDF5" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

      {/* Specular highlights */}
      <line x1="18.5" y1="27" x2="23.5" y2="27" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />
      <line x1="17" y1="36.5" x2="25" y2="36.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.75" />
      <line x1="15.5" y1="46" x2="24" y2="46" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.75" />

      {/* Floating golden magic hanger above stack */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 29.5 12.5 C 29.5 10 34.5 10 34.5 12.5 C 34.5 14 32 14.5 32 16.5 L 18 22.5 H 46 L 32 16.5"
          fill="none"
          stroke={INK}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 29.5 12.5 C 29.5 10 34.5 10 34.5 12.5 C 34.5 14 32 14.5 32 16.5 L 18 22.5 H 46 L 32 16.5"
          fill="none"
          stroke="#FFE047"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <CharmStar cx="12" cy="14" r="3.9" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="17" r="3.5" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 5. Rawat Hewan — Adorable plump amber-orange pet paw charm with rose heart pads */
export function HewanArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-paw`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FED7AA" />
          <stop offset="50%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id={`${uid}-pad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="100%" stopColor="#F43F5E" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      <g className={animated ? 'orias-avframe-float' : undefined}>
        {/* 4 plump glossy toe beans */}
        <g transform="rotate(-18 14 27)">
          <ellipse cx="14" cy="27" rx="5.4" ry="7.2" fill={`url(#${uid}-paw)`} stroke={INK} strokeWidth="2.3" />
          <ellipse cx="13.5" cy="26" rx="2.2" ry="3" fill={`url(#${uid}-pad)`} />
        </g>
        <g transform="rotate(-6 25 18.5)">
          <ellipse cx="25" cy="18.5" rx="5.5" ry="7.6" fill={`url(#${uid}-paw)`} stroke={INK} strokeWidth="2.3" />
          <ellipse cx="24.8" cy="17.8" rx="2.3" ry="3.2" fill={`url(#${uid}-pad)`} />
        </g>
        <g transform="rotate(6 39 18.5)">
          <ellipse cx="39" cy="18.5" rx="5.5" ry="7.6" fill={`url(#${uid}-paw)`} stroke={INK} strokeWidth="2.3" />
          <ellipse cx="39.2" cy="17.8" rx="2.3" ry="3.2" fill={`url(#${uid}-pad)`} />
        </g>
        <g transform="rotate(18 50 27)">
          <ellipse cx="50" cy="27" rx="5.4" ry="7.2" fill={`url(#${uid}-paw)`} stroke={INK} strokeWidth="2.3" />
          <ellipse cx="50.5" cy="26" rx="2.2" ry="3" fill={`url(#${uid}-pad)`} />
        </g>

        {/* Main plump palm pad */}
        <path
          d="M 32 28 C 41 28 47 36 46 44 C 45.2 50 40 53 35.5 52 C 33.5 51.5 30.5 51.5 28.5 52 C 24 53 18.8 50 18 44 C 17 36 23 28 32 28 Z"
          fill={`url(#${uid}-paw)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Cute rose heart center pad */}
        <path
          d="M 32 47.5 C 26 43.5 23.5 39.5 25.5 36.2 C 27 33.8 30.2 34.4 32 36.8 C 33.8 34.4 37 33.8 38.5 36.2 C 40.5 39.5 38 43.5 32 47.5 Z"
          fill={`url(#${uid}-pad)`}
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <circle cx="28.2" cy="37.5" r="1.3" fill="#FFFFFF" opacity="0.9" />
      </g>

      <CharmStar cx="11" cy="14" r="3.8" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="14" r="3.6" fill="#F472B6" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 6. Declutter — Neat mint-teal magic storage box with golden star tag & airy sparkles */
export function DeclutterArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-box`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5EEAD4" />
          <stop offset="55%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
        <linearGradient id={`${uid}-flap`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#CCFBF1" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="19" ry="3.4" fill={INK} opacity="0.16" />

      {/* Open angled box flaps */}
      <path d="M 14 27 L 8 18 H 28 L 32 27 Z" fill={`url(#${uid}-flap)`} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M 50 27 L 56 18 H 36 L 32 27 Z" fill={`url(#${uid}-flap)`} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />

      {/* Main glossy storage box */}
      <rect x="13" y="27" width="38" height="26" rx="5.5" fill={`url(#${uid}-box)`} stroke={INK} strokeWidth="2.4" />
      {/* Handle cutout slot */}
      <rect x="24" y="33" width="16" height="4.8" rx="2.4" fill="#134E4A" stroke={INK} strokeWidth="1.8" />
      {/* Warm cream label sticker */}
      <rect x="21" y="42" width="22" height="6.5" rx="3" fill="#FFFDF5" stroke={INK} strokeWidth="1.7" />
      <line x1="25" y1="45.2" x2="39" y2="45.2" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round" />

      {/* Floating tidy magic sparkle rising out of box */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <CharmStar cx="32" cy="14" r="6" fill="#FFE047" stroke={INK} strokeWidth="1.5" />
      </g>

      <CharmStar cx="12" cy="11" r="3.4" fill="#F9A8D4" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="12" r="3.6" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}
