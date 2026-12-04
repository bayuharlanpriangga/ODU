import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 25. Meditasi — Luminous blooming sacred lavender-rose lotus floating above calm sapphire ripple */
export function MeditasiArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-petal`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FCE7F3" />
          <stop offset="52%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id={`${uid}-center`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#9D174D" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="53" rx="22" ry="5" fill="#93D2FF" fillOpacity="0.45" stroke="#38BDF8" strokeWidth="1.8" />

      {/* Blooming layered crystal lotus */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        {/* Far outer petals */}
        <path d="M 32 46 C 16 46 8 36 10 26 C 18 28 26 35 32 46 Z" fill={`url(#${uid}-petal)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 32 46 C 48 46 56 36 54 26 C 46 28 38 35 32 46 Z" fill={`url(#${uid}-petal)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        {/* Mid petals */}
        <path d="M 32 47 C 19 42 15 27 21 17 C 27 23 31 33 32 47 Z" fill={`url(#${uid}-petal)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 32 47 C 45 42 49 27 43 17 C 37 23 33 33 32 47 Z" fill={`url(#${uid}-petal)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        {/* Center hero lotus petal */}
        <path d="M 32 12 C 40 22 41 36 32 48 C 23 36 24 22 32 12 Z" fill={`url(#${uid}-center)`} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M 32 17 C 29 24 29 31 30.5 38" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.82" />
        <circle cx="32" cy="43" r="3.4" fill="#FFD426" stroke={INK} strokeWidth="1.5" />
      </g>

      <CharmStar cx={14} cy={15} r={4.4} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={50} cy={15} r={4.2} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 26. Latihan Napas — Swirling glowing icy-cyan & emerald-mint breath spiral clouds with harmony stars */
export function LatihanNapasArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-wind1`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
        <linearGradient id={`${uid}-wind2`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />

      {/* Plump stylized double breath spiral ribbons */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 9 29 L 38 29 C 45 29 49 24.5 49 19.5 C 49 14.8 45 11.5 40.5 12 C 36.5 12.5 34.5 16 36 19"
          fill="none"
          stroke={INK}
          strokeWidth="7.4"
          strokeLinecap="round"
        />
        <path
          d="M 9 29 L 38 29 C 45 29 49 24.5 49 19.5 C 49 14.8 45 11.5 40.5 12 C 36.5 12.5 34.5 16 36 19"
          fill="none"
          stroke={`url(#${uid}-wind1)`}
          strokeWidth="4"
          strokeLinecap="round"
        />

        <path
          d="M 13 38 L 46 38 C 52 38 55.5 42 55 47 C 54.5 51.5 50.5 54 46.5 53 C 43 52 42 48.5 43.5 46"
          fill="none"
          stroke={INK}
          strokeWidth="7.4"
          strokeLinecap="round"
        />
        <path
          d="M 13 38 L 46 38 C 52 38 55.5 42 55 47 C 54.5 51.5 50.5 54 46.5 53 C 43 52 42 48.5 43.5 46"
          fill="none"
          stroke={`url(#${uid}-wind2)`}
          strokeWidth="4"
          strokeLinecap="round"
        />

        <path d="M 15 47 L 31 47" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M 15 47 L 31 47" fill="none" stroke="#E0F2FE" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      <CharmStar cx={18} cy={17} r={4.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={53} cy={27} r={3.8} fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 27. Jurnal — Chubby royal-purple magic diary clasped with a golden star lock & ribbon bookmark */
export function JurnalArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#7C5CFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cover`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="52%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#261066" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57" rx="17" ry="3" fill={INK} opacity="0.16" />

      {/* Ribbon bookmark peeking at bottom */}
      <path d="M 38 49 L 38 58 L 42 54.5 L 46 58 L 46 49 Z" fill="#F43F5E" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

      {/* Plump enchanted leather diary */}
      <rect x="14" y="10.5" width="35" height="43" rx="6.5" fill={`url(#${uid}-cover)`} stroke={INK} strokeWidth="2.5" />
      {/* Spine band & crisp ivory page edge */}
      <path d="M 21 11 L 21 53" stroke={INK} strokeWidth="2.2" />
      <rect x="15.2" y="12" width="4.8" height="40" rx="2" fill="#A78BFA" opacity="0.48" />
      <rect x="44" y="27" width="8.5" height="10" rx="3" fill="#FFD426" stroke={INK} strokeWidth="2.1" />
      <circle cx="48.2" cy="32" r="1.5" fill={INK} />

      {/* Golden star cover crest */}
      <CharmStar cx={33.5} cy={31.5} r={8} fill="#FFD426" stroke={INK} strokeWidth={1.6} className={animated ? 'orias-avframe-twinkle' : undefined} />
      <circle cx="33.5" cy="31.5" r="2.2" fill="#FFFFFF" />

      <CharmStar cx={11} cy={15} r={4} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <CharmStar cx={53} cy={14} r={4.2} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

/** 28. Bersyukur — Plump radiant ruby-rose crystal heart cradled by warm golden light wings */
export function BersyukurArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-heart`} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="38%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#9F1239" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56.5" rx="15" ry="3" fill={INK} opacity="0.16" />

      {/* Twin cute golden angel wings framing the gratitude heart */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path d="M 18 33 C 7 29 5 20 11 16 C 14 20 17 21 20 20 Z" fill="#FEF08A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d="M 46 33 C 57 29 59 20 53 16 C 50 20 47 21 44 20 Z" fill="#FEF08A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

        {/* Plump super-glossy crystal gratitude heart */}
        <path
          d="M 32 51.5 C 24 45 14 37.5 14 27.5 C 14 20.5 19.5 16 25.5 16 C 28.8 16 30.8 17.8 32 20 C 33.2 17.8 35.2 16 38.5 16 C 44.5 16 50 20.5 50 27.5 C 50 37.5 40 45 32 51.5 Z"
          fill={`url(#${uid}-heart)`}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M 20.5 26 C 21 22.5 23.5 20.5 26.5 20.5" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.92" />
        <circle cx="20" cy="30.5" r="1.6" fill="#FFFFFF" opacity="0.9" />
      </g>

      <CharmStar cx={32} cy={10} r={4.6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={52} cy={47} r={3.6} fill="#FBCFE8" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 29. Detoks Medsos — Lush emerald sprout blooming peacefully out of a quiet muted cloud-screen */
export function DetoksMedsosArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-bubble`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0E7FF" />
          <stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56.5" rx="16" ry="3" fill={INK} opacity="0.16" />

      {/* Quiet muted chat-feed tablet base */}
      <rect x="13" y="33" width="38" height="20.5" rx="8" fill={`url(#${uid}-bubble)`} stroke={INK} strokeWidth="2.4" />
      <line x1="21" y1="43.5" x2="43" y2="43.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />

      {/* Fresh luminous emerald sprout blooming up & breaking free */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path d="M 32 34 L 32 19" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
        <path d="M 32 34 L 32 19" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
        <path d="M 32 24 C 24 14 14 14 13 21 C 18 28 26 28 32 24 Z" fill={`url(#${uid}-leaf)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M 32 21 C 38 11 49 11 51 18 C 46 25 38 25 32 21 Z" fill={`url(#${uid}-leaf)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      </g>

      <CharmStar cx={32} cy={10.5} r={4.6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={13} cy={11} r={3.6} fill="#34D399" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 30. Afirmasi — Enchanted golden-rose hand mirror reflecting a bright Orias starlight gem */
export function AfirmasiArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FBCFE8" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="32" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57.5" rx="11" ry="2.8" fill={INK} opacity="0.16" />

      {/* Ornate golden mirror handle */}
      <path d="M 28.5 39 L 35.5 39 L 34.5 54 C 34.5 56 29.5 56 29.5 54 Z" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />

      {/* Enchanted oval golden mirror frame + prismatic crystal glass */}
      <ellipse cx="32" cy="25.5" rx="17" ry="16" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.5" />
      <ellipse cx="32" cy="25.5" rx="12.5" ry="11.8" fill={`url(#${uid}-glass)`} stroke={INK} strokeWidth="1.9" />

      {/* Diagonal glossy mirror reflection + radiant inner star */}
      <line x1="23.5" y1="21" x2="28" y2="16.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.92" />
      <CharmStar cx={32} cy={25.5} r={6.6} fill="#FFD426" stroke={INK} strokeWidth={1.4} className={animated ? 'orias-avframe-twinkle' : undefined} />

      <CharmStar cx={12} cy={14} r={4.2} fill="#F472B6" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <CharmStar cx={52} cy={14} r={4.2} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}
