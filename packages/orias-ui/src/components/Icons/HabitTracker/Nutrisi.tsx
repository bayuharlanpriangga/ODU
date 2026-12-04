import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 01. Minum Air — Enchanted crystal water tumbler with shimmering aqua waves, bubbles & golden star cap */
export function MinumAirArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-glass`} x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="48%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
        <linearGradient id={`${uid}-water`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="52%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-cap`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Soft magical aura + grounded shadow */}
      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57.5" rx="15" ry="3.2" fill={INK} opacity="0.16" />

      {/* Plump enchanted crystal bottle body */}
      <path
        d="M 24 17 L 40 17 L 42 23 C 45.8 25.5 47.5 29.5 47.5 35 L 47.5 46 C 47.5 52 43.2 56 37 56 L 27 56 C 20.8 56 16.5 52 16.5 46 L 16.5 35 C 16.5 29.5 18.2 25.5 22 23 Z"
        fill={`url(#${uid}-glass)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Luminous deep aqua-sapphire magic water inside */}
      <path
        d="M 19 34.5 Q 25.5 31 32 34.5 T 45 34.5 L 45 45.8 C 45 50.4 41.8 53.5 36.8 53.5 L 27.2 53.5 C 22.2 53.5 19 50.4 19 45.8 Z"
        fill={`url(#${uid}-water)`}
      />
      {/* Bright water surface meniscus sheen */}
      <path
        d="M 19.5 34.5 Q 25.8 31.2 32 34.5 T 44.5 34.5"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Rising crystal air bubbles inside water */}
      <circle cx="26.5" cy="46.5" r="2.6" fill="#E0F2FE" opacity="0.92" />
      <circle cx="35.5" cy="42.5" r="2.1" fill="#BAE6FD" opacity="0.9" />
      <circle cx="31.5" cy="49.5" r="1.5" fill="#FFFFFF" opacity="0.88" />
      <circle cx="38.5" cy="48.5" r="1.4" fill="#E0F2FE" opacity="0.85" />

      {/* Juicy curved glass jelly specular gleam */}
      <path
        d="M 21.5 28.5 C 20.5 33 20.5 40 21.5 45"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="21.5" cy="24.8" r="1.5" fill="#FFFFFF" opacity="0.92" />

      {/* Neck collar & golden citrine magical cap */}
      <rect x="22.5" y="15.5" width="19" height="4.8" rx="2.4" fill="#6D4AFF" stroke={INK} strokeWidth="2.1" />
      <rect x="24.5" y="8" width="15" height="8" rx="3.4" fill={`url(#${uid}-cap)`} stroke={INK} strokeWidth="2.3" />
      <line x1="27.5" y1="11.2" x2="36.5" y2="11.2" stroke="#FFFDF0" strokeWidth="1.8" strokeLinecap="round" opacity="0.82" />

      {/* Floating playful water droplet + Orias starlight charms */}
      <path
        d="M 53.5 21 C 56 24.8 57 26.8 57 28.5 A 3.5 3.5 0 0 1 50 28.5 C 50 26.8 51 24.8 53.5 21 Z"
        fill="#38BDF8"
        stroke={INK}
        strokeWidth="1.7"
        className={animated ? 'orias-avframe-float' : undefined}
      />
      <CharmStar cx={11} cy={19} r={5} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={53} cy={43} r={3.6} fill="#7DD3FC" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 02. Makan Salad — Chubby royal-violet ceramic bowl overflowing with glossy emerald leaves, ruby tomatoes & golden gems */
export function MakanSaladArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-bowl`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="52%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#2E1065" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="48%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <radialGradient id={`${uid}-tom`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="42%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#9F1239" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56.5" rx="17" ry="3.2" fill={INK} opacity="0.16" />

      {/* Lush fluffy emerald lettuce leaves bursting out of bowl */}
      <path
        d="M 12 34 C 9 24 16 16 24 20 C 26 12 37 11 41 19 C 49 15 56 24 52 34 Z"
        fill={`url(#${uid}-leaf)`}
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M 19 33 C 17 25 24 20 31 24 C 36 18 46 22 45 33 Z"
        fill="#34D399"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* Sunny golden avocado / egg slices & glossy ruby cherry tomatoes */}
      <circle cx="22.5" cy="28" r="5.6" fill={`url(#${uid}-tom)`} stroke={INK} strokeWidth="2" />
      <circle cx="20.8" cy="26.2" r="1.5" fill="#FFFFFF" opacity="0.9" />

      <circle cx="42" cy="27.5" r="5.2" fill={`url(#${uid}-tom)`} stroke={INK} strokeWidth="2" />
      <circle cx="40.5" cy="25.8" r="1.4" fill="#FFFFFF" opacity="0.9" />

      <ellipse cx="32.5" cy="24.5" rx="5.5" ry="4.5" fill="#FEF08A" stroke={INK} strokeWidth="1.9" />
      <circle cx="32.5" cy="24.5" r="2.2" fill="#F59E0B" />

      {/* Chubby glazed royal-violet Orias ceramic bowl */}
      <path
        d="M 9.5 34.5 L 54.5 34.5 C 53.5 47 45 55 32 55 C 19 55 10.5 47 9.5 34.5 Z"
        fill={`url(#${uid}-bowl)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Golden enchanted rim collar */}
      <rect x="8" y="31.5" width="48" height="5.4" rx="2.7" fill="#FFD426" stroke={INK} strokeWidth="2.2" />
      {/* Ceramic specular highlight + tiny star motif */}
      <path
        d="M 16 41.5 C 17.5 46.5 21 49.5 25.5 50.8"
        fill="none"
        stroke="#C4B5FD"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.72"
      />
      <CharmStar cx={32} cy={45.5} r={4.2} fill="#FFD426" stroke={INK} strokeWidth={1.1} />

      {/* Floating freshness sparkles */}
      <CharmStar cx={11} cy={15} r={4.6} fill="#34D399" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={53.5} cy={14.5} r={4.4} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 03. Buah Segar — Super glossy juicy ruby-crimson magical apple with crystal leaf & citrine starlight */
export function BuahSegarArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FB7185" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FB7185" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-apple`} cx="34%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="32%" stopColor="#F43F5E" />
          <stop offset="76%" stopColor="#BE123C" />
          <stop offset="100%" stopColor="#881337" />
        </radialGradient>
        <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57" rx="15" ry="3.2" fill={INK} opacity="0.16" />

      {/* Curved warm stem */}
      <path
        d="M 32 22 C 31.5 16 33 11 36.5 9"
        fill="none"
        stroke="#78350F"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M 32 22 C 31.5 16 33 11 36.5 9"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Perky glowing emerald crystal leaf */}
      <path
        d="M 34 17.5 C 37 10 46 8 51.5 12 C 48.5 19.5 40.5 22 34 17.5 Z"
        fill={`url(#${uid}-leaf)`}
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M 36.5 16.5 Q 42.5 14 47.5 13" fill="none" stroke="#ECFDF5" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />

      {/* Plump juicy magical ruby apple body */}
      <path
        d="M 32 23.5 C 26 19 14 21 12.5 34 C 11 45.5 19 56 26.8 55.5 C 29.5 55.3 30.8 53.8 32 53.8 C 33.2 53.8 34.5 55.3 37.2 55.5 C 45 56 53 45.5 51.5 34 C 50 21 38 19 32 23.5 Z"
        fill={`url(#${uid}-apple)`}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Glossy jelly bean specular highlight & bottom rim bounce light */}
      <path
        d="M 18.8 32.5 C 19.2 28 22 25.2 25.5 24.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.4"
        strokeLinecap="round"
        opacity="0.92"
      />
      <circle cx="18.2" cy="37.8" r="1.7" fill="#FFFFFF" opacity="0.9" />
      <path
        d="M 42 48.5 C 45.2 46 47.2 42 47.5 37.5"
        fill="none"
        stroke="#FDA4AF"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Twinkling Orias golden star charms */}
      <CharmStar cx={12} cy={17} r={5} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={54} cy={47} r={4} fill="#FEF08A" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 04. Sarapan — Fluffy stacked golden pancakes drizzled with honey, melting butter cube & glossy berry crown */
export function SarapanArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FACC15" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cake`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={`${uid}-syrup`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="60%" stopColor="#C2410C" />
          <stop offset="100%" stopColor="#7C2D12" />
        </linearGradient>
        <linearGradient id={`${uid}-plate`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DDD6FE" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56.5" rx="21" ry="3.6" fill={INK} opacity="0.16" />

      {/* Gleaming ceramic breakfast saucer */}
      <ellipse cx="32" cy="51.5" rx="23.5" ry="6.5" fill={`url(#${uid}-plate)`} stroke={INK} strokeWidth="2.3" />
      <ellipse cx="32" cy="50.5" rx="16" ry="3.5" fill="#C7D2FE" opacity="0.55" />

      {/* 3 Fluffy stacked golden pancakes */}
      <rect x="13" y="40.5" width="38" height="10" rx="5" fill={`url(#${uid}-cake)`} stroke={INK} strokeWidth="2.3" />
      <rect x="14.5" y="32" width="35" height="9.8" rx="4.9" fill={`url(#${uid}-cake)`} stroke={INK} strokeWidth="2.3" />
      <rect x="16" y="23.5" width="32" height="9.8" rx="4.9" fill={`url(#${uid}-cake)`} stroke={INK} strokeWidth="2.3" />

      {/* Glossy dripping amber-honey syrup glaze */}
      <path
        d="M 18 25.5 C 22 22.5 42 22.5 46 25.5 C 47 28 45.5 34.5 43 34.5 C 40.5 34.5 40.8 29.5 38 29.5 C 35 29.5 36.2 39 33 39 C 30 39 31 30 27.5 30 C 24 30 24.5 35.5 22 35.5 C 19.5 35.5 17 28 18 25.5 Z"
        fill={`url(#${uid}-syrup)`}
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M 22 26 C 28 24.6 36 24.6 42 26" fill="none" stroke="#FDBA74" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />

      {/* Melting golden butter pat + glossy ruby berry on top */}
      <rect x="26.5" y="17.5" width="11" height="7" rx="2.2" fill="#FEF08A" stroke={INK} strokeWidth="2" transform="rotate(-5 32 21)" />
      <circle cx="38" cy="18.5" r="4.8" fill="#F43F5E" stroke={INK} strokeWidth="2" />
      <circle cx="36.8" cy="17.2" r="1.3" fill="#FFFFFF" opacity="0.92" />

      {/* Warm curling aroma wisps & morning sparkles */}
      <path
        d="M 21 15 C 19 12 22 9.5 20 6.5 M 44 13.5 C 42 10.5 45 8 43 5.5"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
        className={animated ? 'orias-avframe-float' : undefined}
      />
      <CharmStar cx={11} cy={22} r={4.4} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={54} cy={26} r={3.8} fill="#FB7185" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 05. Masak Sendiri — Cute enchanted royal-violet cooking pot with gleaming gold lid & magical aroma stars */
export function MasakSendiriArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-pot`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#936DFF" />
          <stop offset="48%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#261066" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Side golden pot handles */}
      <path d="M 14 35 C 8 35 8 42.5 14 42.5" fill="none" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
      <path d="M 14 35 C 8 35 8 42.5 14 42.5" fill="none" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 50 35 C 56 35 56 42.5 50 42.5" fill="none" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
      <path d="M 50 35 C 56 35 56 42.5 50 42.5" fill="none" stroke="#FFD426" strokeWidth="2.4" strokeLinecap="round" />

      {/* Chubby enchanted violet cooking pot body */}
      <path
        d="M 14.5 31 L 49.5 31 L 49.5 45 C 49.5 51.5 43.5 55.5 32 55.5 C 20.5 55.5 14.5 51.5 14.5 45 Z"
        fill={`url(#${uid}-pot)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Warm golden bubbling broth peeking along top rim */}
      <ellipse cx="32" cy="31" rx="17.5" ry="4.6" fill="#F97316" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="32" cy="31" rx="13" ry="2.6" fill="#FEF08A" />

      {/* Glossy pot shine + Orias emblem */}
      <path d="M 19.5 38 C 19.5 44 21 48 24.5 50.5" fill="none" stroke="#DDD6FE" strokeWidth="2.8" strokeLinecap="round" opacity="0.78" />
      <CharmStar cx={34} cy={44.5} r={4.4} fill="#FFD426" stroke={INK} strokeWidth={1.1} />

      {/* Slightly tilted golden enchanted lid hovering over aromatic broth */}
      <g transform="rotate(-11 32 23)">
        <g className={animated ? 'orias-avframe-float' : undefined}>
          <circle cx="32" cy="14" r="3.4" fill="#FFD426" stroke={INK} strokeWidth="2" />
          <path
            d="M 13.5 24 C 16 17.5 48 17.5 50.5 24 Z"
            fill={`url(#${uid}-gold)`}
            stroke={INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M 20 21.5 Q 32 19 42 21.2" fill="none" stroke="#FFFDF0" strokeWidth="1.6" strokeLinecap="round" opacity="0.82" />
        </g>
      </g>

      {/* Playful magical steam bubbles & stars */}
      <circle cx="48" cy="15" r="2.6" fill="#34D399" stroke={INK} strokeWidth="1.2" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={15} cy={13} r={4.6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <CharmStar cx={53} cy={24} r={3.6} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

/** 06. Tanpa Gula — Refreshing emerald-mint herbal elixir teacup with citrus wheel, mint sprig & clarity sparkles */
export function TanpaGulaArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cup`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="48%" stopColor="#A7F3D0" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id={`${uid}-tea`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#047857" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="30" cy="56.5" rx="18" ry="3.2" fill={INK} opacity="0.16" />

      {/* Bright sunny citrus wheel tucked on cup rim */}
      <g>
        <circle cx="44" cy="24" r="8.5" fill="#FACC15" stroke={INK} strokeWidth="2.2" />
        <circle cx="44" cy="24" r="5.6" fill="#FEF9C3" />
        <path d="M 44 18.5 L 44 29.5 M 38.5 24 L 49.5 24" stroke="#F59E0B" strokeWidth="1.4" />
      </g>

      {/* Curved teacup handle */}
      <path
        d="M 44.5 32.5 C 53.5 32.5 54 45 43.5 45.5"
        fill="none"
        stroke={INK}
        strokeWidth="5.6"
        strokeLinecap="round"
      />
      <path
        d="M 44.5 32.5 C 53.5 32.5 54 45 43.5 45.5"
        fill="none"
        stroke="#6EE7B7"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Plump jade-mint ceramic teacup body */}
      <path
        d="M 12 28 L 46 28 L 44.5 43 C 43.5 50.5 38 55 29 55 C 20 55 14.5 50.5 13.5 43 Z"
        fill={`url(#${uid}-cup)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Glowing pure herbal elixir surface */}
      <ellipse cx="29" cy="28" rx="17" ry="4.5" fill={`url(#${uid}-tea)`} stroke={INK} strokeWidth="2.2" />
      <path d="M 19 28 Q 29 25.5 39 28" fill="none" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />

      {/* Fresh twin emerald mint leaves perched on top */}
      <path
        d="M 28 27 C 24 20 15 19 13 24 C 17 29 24 29.5 28 27 Z"
        fill="#34D399"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M 28 26.5 C 29 19 35 16 39.5 19.5 C 37 25 31.5 27.5 28 26.5 Z"
        fill="#10B981"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Glossy cup gleam & little golden leaf charm */}
      <path d="M 17.5 35.5 C 18 42 19.8 46.8 23 49.5" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.88" />
      <CharmStar cx={29} cy={43} r={4} fill="#FFD426" stroke={INK} strokeWidth={1.1} />

      {/* Pure clarity aroma sparkles */}
      <path
        d="M 23 14.5 C 21.5 11.5 24.5 9 23 6.5 M 33 13 C 31.5 10 34.5 7.5 33 5"
        fill="none"
        stroke="#34D399"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.88"
        className={animated ? 'orias-avframe-float' : undefined}
      />
      <CharmStar cx={11} cy={14} r={4.5} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={54} cy={14} r={3.6} fill="#34D399" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
