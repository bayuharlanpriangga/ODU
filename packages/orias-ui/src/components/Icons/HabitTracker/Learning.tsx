import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 1. Baca Buku — Open Orias enchanted grimoire with ruby ribbon & floating golden starlight */
export function BacaBukuArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cover`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="55%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#2E1065" />
        </linearGradient>
        <linearGradient id={`${uid}-page-l`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="70%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <linearGradient id={`${uid}-page-r`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FEF9C3" />
          <stop offset="100%" stopColor="#FCD34D" />
        </linearGradient>
        <linearGradient id={`${uid}-ribbon`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FF7AA2" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="55.5" rx="20" ry="3.6" fill={INK} opacity="0.16" />

      {/* Outer hard cover */}
      <path
        d="M 8 24 C 14 21 25 22 32 27 C 39 22 50 21 56 24 L 56 50 C 48 47 38 48 32 52 C 26 48 16 47 8 50 Z"
        fill={`url(#${uid}-cover)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Left curved open pages */}
      <path
        d="M 11 21 C 17 18.5 26 19.5 32 24.5 L 32 47.5 C 26 43.5 17 42.5 11 45.5 Z"
        fill={`url(#${uid}-page-l)`}
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Right curved open pages */}
      <path
        d="M 53 21 C 47 18.5 38 19.5 32 24.5 L 32 47.5 C 38 43.5 47 42.5 53 45.5 Z"
        fill={`url(#${uid}-page-r)`}
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Printed enchanted text lines */}
      <path d="M 16 27 Q 22 25.5 27.5 28" fill="none" stroke="#8B5CF6" strokeWidth="1.9" strokeLinecap="round" opacity="0.7" />
      <path d="M 16 32.5 Q 22 31 27.5 33.5" fill="none" stroke="#8B5CF6" strokeWidth="1.9" strokeLinecap="round" opacity="0.55" />
      <path d="M 16 38 Q 21 36.8 25.5 38.8" fill="none" stroke="#8B5CF6" strokeWidth="1.9" strokeLinecap="round" opacity="0.45" />

      <path d="M 36.5 28 Q 42 25.5 48 27" fill="none" stroke="#D97706" strokeWidth="1.9" strokeLinecap="round" opacity="0.7" />
      <path d="M 36.5 33.5 Q 42 31 48 32.5" fill="none" stroke="#D97706" strokeWidth="1.9" strokeLinecap="round" opacity="0.55" />
      <path d="M 38.5 38.8 Q 43 36.8 48 38" fill="none" stroke="#D97706" strokeWidth="1.9" strokeLinecap="round" opacity="0.45" />

      {/* Ruby ribbon bookmark */}
      <path
        d="M 30 46.5 L 34 46.5 L 34 57 L 32 54.5 L 30 57 Z"
        fill={`url(#${uid}-ribbon)`}
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Glossy spine highlight */}
      <path d="M 14 23 Q 19 21.5 23 22.5" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />

      {/* Floating magic starlight emerging from book */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <CharmStar cx="32" cy="12" r="6" fill="#FFE047" stroke={INK} strokeWidth="1.5" />
      </g>
      <CharmStar cx="15" cy="12" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="50" cy="13" r="3.2" fill="#F9A8D4" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 2. Kursus — Glossy cobalt academic mortarboard cap with golden tassel & luminous badge */
export function KursusArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-top`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${uid}-base`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="54.5" rx="18" ry="3.5" fill={INK} opacity="0.16" />

      {/* Diploma scroll tucked beneath */}
      <rect
        x="15"
        y="42"
        width="34"
        height="10.5"
        rx="5.2"
        fill="#FFFBEB"
        stroke={INK}
        strokeWidth="2.2"
      />
      <rect x="29" y="42" width="6" height="10.5" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="1.8" />
      <circle cx="32" cy="47.2" r="2.2" fill="#EF4444" stroke={INK} strokeWidth="1.3" />

      {/* Cap lower crown */}
      <path
        d="M 18 28 L 18 38.5 C 18 42 24.5 44.5 32 44.5 C 39.5 44.5 46 42 46 38.5 L 46 28 Z"
        fill={`url(#${uid}-base)`}
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 19 36.5 C 24 39.5 40 39.5 45 36.5" fill="none" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />

      {/* Mortarboard diamond top */}
      <path
        d="M 32 12 L 56 23 L 32 34 L 8 23 Z"
        fill={`url(#${uid}-top)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Glossy highlight bevel */}
      <path d="M 15 22.5 L 32 15 L 45 21" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.7" />

      {/* Golden center button & swinging tassel */}
      <circle cx="32" cy="23" r="3" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="1.8" />
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 32 23 C 42 23 50 26 51 35"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 48 35 L 54 35 L 55.2 43.5 C 53 45 49 45 46.8 43.5 Z"
          fill={`url(#${uid}-gold)`}
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </g>

      <CharmStar cx="12" cy="14" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="14" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 3. Bahasa Asing — Playful glossy twin translation bubbles with A & 文 charms */
export function BahasaArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-b1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id={`${uid}-b2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="55%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="55.5" rx="18" ry="3.4" fill={INK} opacity="0.16" />

      {/* Back pink-magenta speech bubble */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 27 28 C 27 22.5 31.5 18 37 18 L 48 18 C 53.5 18 58 22.5 58 28 L 58 37 C 58 42.5 53.5 47 48 47 L 45 47 L 49 53.5 L 39 47 L 37 47 C 31.5 47 27 42.5 27 37 Z"
          fill={`url(#${uid}-b2)`}
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Crisp stylized glyph mark */}
        <path
          d="M 38.5 27 H 50.5 M 44.5 24 V 27 M 40.5 27 C 41.5 33 45 36.8 49.5 39.2 M 48.5 27 C 47.2 33 43.5 36.8 39 39.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M 34 21.5 H 44" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Front glossy sky-blue speech bubble */}
      <path
        d="M 6 20 C 6 14.5 10.5 10 16 10 L 30 10 C 35.5 10 40 14.5 40 20 L 40 30 C 40 35.5 35.5 40 30 40 L 21 40 L 13 46.5 L 15.5 40 C 10 39.6 6 35.2 6 30 Z"
        fill={`url(#${uid}-b1)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Letter 'A' crisp bold */}
      <path
        d="M 16.5 32 L 23 17 L 29.5 32 M 18.8 27.5 H 27.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Glossy dome specular */}
      <path d="M 11.5 14 Q 15 12.2 21 12.5" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.88" />

      <CharmStar cx="51" cy="11" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="11" cy="51" r="3.4" fill="#A78BFA" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 4. Buat Catatan — Golden spiral notepad with sparkling violet magic fountain pen */
export function CatatanArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-pad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="65%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <linearGradient id={`${uid}-header`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={`${uid}-pen`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="55%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="30" cy="56" rx="17" ry="3.3" fill={INK} opacity="0.16" />

      {/* Notepad body */}
      <rect
        x="11"
        y="13"
        width="34"
        height="40"
        rx="6.5"
        fill={`url(#${uid}-pad)`}
        stroke={INK}
        strokeWidth="2.4"
      />
      {/* Warm amber top header strip */}
      <path
        d="M 11 19.5 C 11 15.8 13.8 13 17.5 13 H 38.5 C 42.2 13 45 15.8 45 19.5 V 22 H 11 Z"
        fill={`url(#${uid}-header)`}
        stroke={INK}
        strokeWidth="2.2"
      />
      {/* Spiral rings */}
      <path d="M 18 9.5 V 16.5 M 25 9.5 V 16.5 M 32 9.5 V 16.5 M 39 9.5 V 16.5" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />

      {/* Cute bullet lines */}
      <circle cx="17.5" cy="29" r="1.7" fill="#F59E0B" />
      <line x1="22" y1="29" x2="36.5" y2="29" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <circle cx="17.5" cy="36" r="1.7" fill="#10B981" />
      <line x1="22" y1="36" x2="34" y2="36" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <circle cx="17.5" cy="43" r="1.7" fill="#8B5CF6" />
      <line x1="22" y1="43" x2="30" y2="43" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />

      {/* Diagonal glossy magic pen (nested transform!) */}
      <g transform="translate(47 36) rotate(35)">
        <g className={animated ? 'orias-avframe-float' : undefined}>
          <rect
            x="-4.2"
            y="-16"
            width="8.4"
            height="24"
            rx="3.5"
            fill={`url(#${uid}-pen)`}
            stroke={INK}
            strokeWidth="2.2"
          />
          <rect x="-4.2" y="-11.5" width="8.4" height="3.2" fill="#FDE047" stroke={INK} strokeWidth="1.5" />
          <path d="M -4.2 7.5 L 0 16 L 4.2 7.5 Z" fill="#FDE68A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M -1.4 13 L 0 16 L 1.4 13 Z" fill={INK} />
          <line x1="-1.6" y1="-6" x2="-1.6" y2="4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
        </g>
      </g>

      <CharmStar cx="51" cy="14" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="10" cy="48" r="3.2" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 5. Podcast — Plush violet-cyan studio headphones with glowing audio wave orb */
export function PodcastArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#C084FC" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-band`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id={`${uid}-cup`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-mic`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="17" ry="3.3" fill={INK} opacity="0.16" />

      {/* Outer headband arch */}
      <path
        d="M 13 35 V 29 C 13 18.5 21.5 10.5 32 10.5 C 42.5 10.5 51 18.5 51 29 V 35"
        fill="none"
        stroke={INK}
        strokeWidth="7.8"
        strokeLinecap="round"
      />
      <path
        d="M 13 35 V 29 C 13 18.5 21.5 10.5 32 10.5 C 42.5 10.5 51 18.5 51 29 V 35"
        fill="none"
        stroke={`url(#${uid}-band)`}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      {/* Top glossy highlight */}
      <path d="M 22 12.6 Q 32 9.5 42 12.6" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />

      {/* Left earcup */}
      <rect x="8" y="31" width="11.5" height="19.5" rx="5.6" fill={`url(#${uid}-cup)`} stroke={INK} strokeWidth="2.3" />
      <rect x="17" y="33.5" width="4.5" height="14.5" rx="2.2" fill="#312E81" stroke={INK} strokeWidth="1.8" />
      <line x1="11.2" y1="35.5" x2="11.2" y2="43" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />

      {/* Right earcup */}
      <rect x="44.5" y="31" width="11.5" height="19.5" rx="5.6" fill={`url(#${uid}-cup)`} stroke={INK} strokeWidth="2.3" />
      <rect x="42.5" y="33.5" width="4.5" height="14.5" rx="2.2" fill="#312E81" stroke={INK} strokeWidth="1.8" />
      <line x1="47.8" y1="35.5" x2="47.8" y2="43" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />

      {/* Center glowing soundwave equalizer */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <rect x="25.5" y="35" width="3.2" height="10" rx="1.6" fill="#F472B6" stroke={INK} strokeWidth="1.4" />
        <rect x="30.4" y="29" width="3.2" height="22" rx="1.6" fill={`url(#${uid}-mic)`} stroke={INK} strokeWidth="1.4" />
        <rect x="35.3" y="33.5" width="3.2" height="13" rx="1.6" fill="#34D399" stroke={INK} strokeWidth="1.4" />
      </g>

      <CharmStar cx="14" cy="14" r="3.8" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="51" cy="14" r="3.5" fill="#F9A8D4" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 6. Flashcard (Hafalan) — Fanned emerald & violet enchanted memory cards with golden lightning star */
export function HafalanArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-c1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id={`${uid}-c2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={`${uid}-bolt`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="60%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Back tilted violet card */}
      <g transform="rotate(-12 30 34)">
        <rect x="14" y="13" width="30" height="38" rx="6" fill={`url(#${uid}-c1)`} stroke={INK} strokeWidth="2.3" />
      </g>

      {/* Front glossy emerald flashcard */}
      <g transform="rotate(6 34 34)">
        <g className={animated ? 'orias-avframe-float' : undefined}>
          <rect x="19" y="12" width="31" height="39" rx="6.5" fill={`url(#${uid}-c2)`} stroke={INK} strokeWidth="2.4" />
          {/* Inner glowing cream frame */}
          <rect x="23" y="16" width="23" height="23" rx="4" fill="#ECFDF5" stroke={INK} strokeWidth="1.7" />
          {/* Golden memory spark bolt */}
          <path
            d="M 36.2 19.5 L 29.8 28 H 34.4 L 32.8 35.5 L 39.4 26.8 H 34.8 Z"
            fill={`url(#${uid}-bolt)`}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Bottom progress dots */}
          <circle cx="29" cy="45" r="2" fill="#FEF08A" stroke={INK} strokeWidth="1.2" />
          <circle cx="34.5" cy="45" r="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" />
          <circle cx="40" cy="45" r="2" fill="#67E8F9" stroke={INK} strokeWidth="1.2" />
          {/* Glossy shine */}
          <path d="M 23 14.5 H 35" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />
        </g>
      </g>

      <CharmStar cx="12" cy="16" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="54" cy="46" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}
