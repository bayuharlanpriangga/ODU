import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 1. Keluarga — Cozy storybook rose-roofed home with warm golden window & chimney heart */
export function KeluargaArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDA4AF" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-roof`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="55%" stopColor="#E11D48" />
          <stop offset="100%" stopColor="#9F1239" />
        </linearGradient>
        <linearGradient id={`${uid}-wall`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="20" ry="3.4" fill={INK} opacity="0.16" />

      {/* Chimney & floating pink love heart puff */}
      <rect x="41" y="15" width="7" height="12" rx="2" fill="#F59E0B" stroke={INK} strokeWidth="2.1" />
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 45 12 C 42 9.8 41 7.6 42.3 6.2 C 43.3 5.1 44.5 5.6 45 6.8 C 45.5 5.6 46.7 5.1 47.7 6.2 C 49 7.6 48 9.8 45 12 Z"
          fill="#F472B6"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>

      {/* Cozy house walls */}
      <rect x="14" y="29" width="36" height="24" rx="4.5" fill={`url(#${uid}-wall)`} stroke={INK} strokeWidth="2.4" />

      {/* Warm glowing arched door */}
      <path
        d="M 26 53 V 41 C 26 37.7 28.7 35 32 35 C 35.3 35 38 37.7 38 41 V 53 Z"
        fill="#F59E0B"
        stroke={INK}
        strokeWidth="2.2"
      />
      <circle cx="35" cy="45" r="1.4" fill="#FFFDF5" />

      {/* Glowing attic heart-window */}
      <circle cx="20.5" cy="41.5" r="3.4" fill="#67E8F9" stroke={INK} strokeWidth="1.8" />
      <circle cx="43.5" cy="41.5" r="3.4" fill="#67E8F9" stroke={INK} strokeWidth="1.8" />

      {/* Plump storybook crimson roof */}
      <path
        d="M 8 32 L 32 13 L 56 32 C 56 34 53.8 35 51.5 33.5 L 32 18.5 L 12.5 33.5 C 10.2 35 8 34 8 32 Z"
        fill={`url(#${uid}-roof)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M 11 31 L 32 14.5 L 53 31 Z"
        fill={`url(#${uid}-roof)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Roof highlight */}
      <path d="M 18 27 L 28 19" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.72" />

      <CharmStar cx="12" cy="15" r="4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="54" cy="18" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 2. Sapa Teman — Twin clinking cheerful amber & sky mugs with sparkling friendship star */
export function TemanArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-m1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={`${uid}-m2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="20" ry="3.3" fill={INK} opacity="0.16" />

      {/* Left tilted golden honey mug */}
      <g transform="translate(21 38) rotate(12)">
        <path d="M -10 -4 C -15 -4 -15 6 -10 6" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <rect x="-10" y="-11" width="19" height="22" rx="4.5" fill={`url(#${uid}-m1)`} stroke={INK} strokeWidth="2.3" />
        <path d="M -10 -11 C -7 -15 7 -15 9 -11 Z" fill="#FFFDF5" stroke={INK} strokeWidth="2" />
        <line x1="-6.5" y1="-5" x2="-6.5" y2="5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* Right tilted sky-blue mug */}
      <g transform="translate(43 38) rotate(-12)">
        <path d="M 10 -4 C 15 -4 15 6 10 6" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        <rect x="-9" y="-11" width="19" height="22" rx="4.5" fill={`url(#${uid}-m2)`} stroke={INK} strokeWidth="2.3" />
        <path d="M -9 -11 C -7 -15 7 -15 10 -11 Z" fill="#FFFDF5" stroke={INK} strokeWidth="2" />
        <line x1="-5" y1="-5" x2="-5" y2="5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* Cheers star spark burst at clink point */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <CharmStar cx="32" cy="14" r="6" fill="#FFE047" stroke={INK} strokeWidth="1.5" />
      </g>
      <CharmStar cx="14" cy="15" r="3.4" fill="#F472B6" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="51" cy="16" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 3. Kebaikan — Adorable magenta-rose gift box charm with gleaming golden ribbon bow */
export function KebaikanArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#F9A8D4" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-box`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="55%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Gift box base */}
      <rect x="13" y="29" width="38" height="24" rx="5.5" fill={`url(#${uid}-box)`} stroke={INK} strokeWidth="2.4" />
      {/* Vertical golden ribbon */}
      <rect x="28.5" y="29" width="7" height="24" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2" />

      {/* Floating lid & golden bow */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        {/* Bow loops */}
        <path
          d="M 32 21 C 25 10 15 12 18 19 C 19.5 22 26 22 32 21 Z"
          fill={`url(#${uid}-gold)`}
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M 32 21 C 39 10 49 12 46 19 C 44.5 22 38 22 32 21 Z"
          fill={`url(#${uid}-gold)`}
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Lid */}
        <rect x="10" y="21" width="44" height="9.5" rx="4" fill="#F472B6" stroke={INK} strokeWidth="2.4" />
        <rect x="28.5" y="21" width="7" height="9.5" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2" />
        <circle cx="32" cy="21" r="3.6" fill="#FEF08A" stroke={INK} strokeWidth="2" />
        <line x1="14" y1="24" x2="23" y2="24" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.82" />
      </g>

      <CharmStar cx="11" cy="14" r="4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="14" r="3.6" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 4. Waktu Pasangan — Intertwined twin ruby & rose crystal hearts with golden star halo */
export function PasanganArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FB7185" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#E11D48" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-h1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="52%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#9F1239" />
        </linearGradient>
        <linearGradient id={`${uid}-h2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="55%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#9D174D" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Back right glossy pink heart */}
      <g transform="translate(41 33) rotate(14)">
        <g className={animated ? 'orias-avframe-float' : undefined}>
          <path
            d="M 0 15 C -11 7.5 -15.5 0.5 -13 -6.5 C -10.5 -12.5 -3.5 -12.5 0 -6.5 C 3.5 -12.5 10.5 -12.5 13 -6.5 C 15.5 0.5 11 7.5 0 15 Z"
            fill={`url(#${uid}-h2)`}
            stroke={INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M -8 -4.5 Q -6 -8.5 -2.5 -7.5" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.88" />
        </g>
      </g>

      {/* Front left vibrant ruby heart */}
      <g transform="translate(24 36) rotate(-10)">
        <path
          d="M 0 16 C -12 8 -17 0.5 -14 -7 C -11.5 -13.5 -3.8 -13.5 0 -7 C 3.8 -13.5 11.5 -13.5 14 -7 C 17 0.5 12 8 0 16 Z"
          fill={`url(#${uid}-h1)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M -8.8 -5 Q -6.5 -9.2 -2.8 -8" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.92" />
      </g>

      <CharmStar cx="32" cy="13" r="4.8" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="11" cy="20" r="3.3" fill="#F9A8D4" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <CharmStar cx="53" cy="48" r="3.4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </g>
  );
}

/** 5. Komunitas — Joyful Orias trio of hooded chibi companions glowing in harmony */
export function KomunitasArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#A5B4FC" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-p1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`${uid}-p2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id={`${uid}-p3`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="55%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#3730A3" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="22" ry="3.4" fill={INK} opacity="0.16" />

      {/* Left sky companion */}
      <circle cx="16.5" cy="28" r="6.8" fill={`url(#${uid}-p1)`} stroke={INK} strokeWidth="2.2" />
      <path d="M 8 49 C 8 41 12 37.5 16.5 37.5 C 21 37.5 25 41 25 49 Z" fill={`url(#${uid}-p1)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Right rose companion */}
      <circle cx="47.5" cy="28" r="6.8" fill={`url(#${uid}-p2)`} stroke={INK} strokeWidth="2.2" />
      <path d="M 39 49 C 39 41 43 37.5 47.5 37.5 C 52 37.5 56 41 56 49 Z" fill={`url(#${uid}-p2)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Center hero Orias companion */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="32" cy="24" r="9.2" fill={`url(#${uid}-p3)`} stroke={INK} strokeWidth="2.4" />
        <circle cx="32" cy="25.2" r="5.6" fill="#FFFDF5" />
        <circle cx="30" cy="25" r="1.2" fill={INK} />
        <circle cx="34" cy="25" r="1.2" fill={INK} />
        <path d="M 30.2 27.6 Q 32 29.2 33.8 27.6" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M 19.5 52 C 19.5 41.5 25 36.5 32 36.5 C 39 36.5 44.5 41.5 44.5 52 Z"
          fill={`url(#${uid}-p3)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <CharmStar cx="32" cy="17.8" r="2.8" fill="#FFE047" stroke={INK} strokeWidth="0.9" />
      </g>

      <CharmStar cx="11" cy="14" r="3.8" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="14" r="3.8" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 6. Mendengarkan (Empati) — Warm coral heart speech-bubble radiating gentle golden care waves */
export function EmpatiArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FDA4AF" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#FB7185" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-bubble`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FECDD3" />
          <stop offset="50%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
        <linearGradient id={`${uid}-heart`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Plump glossy coral empathy bubble */}
      <path
        d="M 32 13 C 45.5 13 55 21 55 31.5 C 55 42 45.5 49.5 32 49.5 C 28 49.5 24 48.8 20.8 47.4 L 11.5 53 L 14.5 43.2 C 11 39.8 9 35.8 9 31.5 C 9 21 18.5 13 32 13 Z"
        fill={`url(#${uid}-bubble)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Glossy top-left dome shine */}
      <path d="M 16 22 Q 21 16.8 29 16.5" fill="none" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" opacity="0.88" />

      {/* Warm glowing golden heart inside */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 32 42 C 23.5 36.2 20 30.8 22.5 25.8 C 24.4 22 29.6 22.4 32 26.4 C 34.4 22.4 39.6 22 41.5 25.8 C 44 30.8 40.5 36.2 32 42 Z"
          fill={`url(#${uid}-heart)`}
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <circle cx="26.5" cy="27.2" r="1.6" fill="#FFFFFF" opacity="0.92" />
      </g>

      <CharmStar cx="53" cy="14" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="10" cy="15" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}
