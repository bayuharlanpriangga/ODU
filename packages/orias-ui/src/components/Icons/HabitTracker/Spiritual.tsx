import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 1. Ibadah — Enchanted indigo-gold Moroccan lantern radiating warm amber candlelight */
export function IbadahArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.46" />
          <stop offset="65%" stopColor="#6366F1" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#312E81" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-frame`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="55%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56.5" rx="15" ry="3" fill={INK} opacity="0.16" />

      <g className={animated ? 'orias-avframe-float' : undefined}>
        {/* Top hanging ring */}
        <circle cx="32" cy="10.5" r="3.2" fill="none" stroke={INK} strokeWidth="2.3" />
        {/* Pointed lantern dome */}
        <path
          d="M 22 23 C 23 16 28 14 32 13 C 36 14 41 16 42 23 Z"
          fill={`url(#${uid}-frame)`}
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <rect x="19" y="22" width="26" height="4.5" rx="2.2" fill="#FFE047" stroke={INK} strokeWidth="2" />

        {/* Glowing glass body */}
        <path
          d="M 21 26.5 H 43 L 45.5 47 H 18.5 Z"
          fill={`url(#${uid}-glow)`}
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Decorative indigo arch lattice */}
        <path
          d="M 27 47 V 34 C 27 30.5 32 28.5 32 28.5 C 32 28.5 37 30.5 37 34 V 47"
          fill="none"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Inner glowing flame droplet */}
        <path
          d="M 32 33 C 34.8 36.5 35 39.8 32 42 C 29 39.8 29.2 36.5 32 33 Z"
          fill="#F97316"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Base pedestal */}
        <rect x="17" y="47" width="30" height="5.5" rx="2.7" fill={`url(#${uid}-frame)`} stroke={INK} strokeWidth="2.3" />
        <line x1="22" y1="49.5" x2="31" y2="49.5" stroke="#C7D2FE" strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
      </g>

      <CharmStar cx="12" cy="18" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="52" cy="20" r="3.8" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 2. Baca Kitab — Illuminated emerald-gold sacred book resting on a warm wooden rehal stand */
export function BacaKitabArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cover`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id={`${uid}-wood`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="55%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Crossed golden rehal wooden stand */}
      <path d="M 18 53 L 32 40 L 46 53 H 39 L 32 46 L 25 53 Z" fill={`url(#${uid}-wood)`} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />

      {/* Emerald cover cradle */}
      <path
        d="M 8 24 L 32 37 L 56 24 L 52 38 L 32 47 L 12 38 Z"
        fill={`url(#${uid}-cover)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Open luminous golden-cream pages */}
      <path
        d="M 12 19 C 18 19 26 23 32 30 C 38 23 46 19 52 19 L 50 34 C 44 34 37 37 32 42 C 27 37 20 34 14 34 Z"
        fill="#FFFDF5"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="32" y1="30" x2="32" y2="42" stroke={INK} strokeWidth="2" />

      {/* Subtle golden verse ornament lines */}
      <path d="M 17 24.5 Q 23 25.5 27.5 29" fill="none" stroke="#10B981" strokeWidth="1.9" strokeLinecap="round" opacity="0.7" />
      <path d="M 17 29.5 Q 22.5 30.2 27 33.5" fill="none" stroke="#F59E0B" strokeWidth="1.9" strokeLinecap="round" opacity="0.7" />
      <path d="M 47 24.5 Q 41 25.5 36.5 29" fill="none" stroke="#10B981" strokeWidth="1.9" strokeLinecap="round" opacity="0.7" />
      <path d="M 47 29.5 Q 41.5 30.2 37 33.5" fill="none" stroke="#F59E0B" strokeWidth="1.9" strokeLinecap="round" opacity="0.7" />

      {/* Rising serene light star */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <CharmStar cx="32" cy="13" r="5.8" fill="#FFE047" stroke={INK} strokeWidth="1.5" />
      </g>
      <CharmStar cx="12" cy="12" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="52" cy="12" r="3.4" fill="#6EE7B7" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 3. Puasa — Serene luminous sky-cyan & golden crescent moon cradling a hanging star */
export function PuasaArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-moon`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${uid}-cloud`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Gleaming golden crescent moon */}
      <path
        d="M 38 11 C 24 11 14 21 14 34 C 14 46 24 54 36.5 54 C 44 54 50 50.5 53.5 45 C 46.5 46.8 39 43.2 35.8 36.5 C 32.5 29.5 34.8 19.5 42.5 14 C 41 11.8 39.5 11 38 11 Z"
        fill={`url(#${uid}-moon)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Crescent specular highlight */}
      <path d="M 20.5 24 Q 23.5 17 31 14.5" fill="none" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" opacity="0.9" />

      {/* Hanging jewel star */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <line x1="45" y1="15" x2="45" y2="26" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        <CharmStar cx="45" cy="29" r="7.5" fill="#67E8F9" stroke={INK} strokeWidth="1.8" />
        <circle cx="45" cy="29" r="2.2" fill="#FFFFFF" />
      </g>

      {/* Soft twilight cloud accent */}
      <path
        d="M 15 47 C 12 47 10 44.8 10 42.2 C 10 39.8 11.8 37.8 14.2 37.5 C 15.2 34.8 18 33 21.2 33 C 24.8 33 27.8 35.4 28.4 38.6 C 30.6 39 32 40.8 32 43 C 32 45.2 30.2 47 28 47 Z"
        fill={`url(#${uid}-cloud)`}
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      <CharmStar cx="14" cy="15" r="3.6" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="14" r="3.4" fill="#F9A8D4" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 4. Sedekah — Caring emerald-gold outstretched hand offering a radiant heart-coin blessing */
export function SedekahArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-coin`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={`${uid}-hand`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="20" ry="3.3" fill={INK} opacity="0.16" />

      {/* Radiant golden heart-blessing coin floating above palm */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="34" cy="21" r="11.5" fill={`url(#${uid}-coin)`} stroke={INK} strokeWidth="2.4" />
        <path
          d="M 34 27.5 C 29 24.2 27 21 28.5 18.2 C 29.6 16.2 32.5 16.5 34 18.6 C 35.5 16.5 38.4 16.2 39.5 18.2 C 41 21 39 24.2 34 27.5 Z"
          fill="#F43F5E"
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M 27 14.5 Q 30 12 35 12.2" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.9" />
      </g>

      {/* Stylized caring open palm cradling below */}
      <path
        d="M 10 39 H 17 C 21 39 24 36.5 29 36.5 H 38 C 40.5 36.5 41.5 39.5 39 41 L 34 42.5 L 48 39 C 51 38.5 53 41.5 51 44 L 36 51.5 C 32 53.5 26 53.5 21 51 L 10 49 Z"
        fill={`url(#${uid}-hand)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Sleeve cuff */}
      <rect x="8" y="37" width="8.5" height="14.5" rx="3" fill="#6366F1" stroke={INK} strokeWidth="2.2" />
      <circle cx="12.2" cy="44.2" r="1.5" fill="#FFE047" />

      <CharmStar cx="14" cy="17" r="4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="20" r="3.6" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 5. Refleksi Malam — Mystical violet crystal twilight orb with calm ripples & glowing north star */
export function RefleksiArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#C084FC" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-orb`} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="45%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </radialGradient>
        <linearGradient id={`${uid}-stand`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="16" ry="3.2" fill={INK} opacity="0.16" />

      {/* Golden crystal stand */}
      <path
        d="M 19 46 H 45 L 48 53 C 48 54 46.5 54.5 45 54.5 H 19 C 17.5 54.5 16 54 16 53 Z"
        fill={`url(#${uid}-stand)`}
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />

      {/* Luminous twilight crystal orb */}
      <circle cx="32" cy="30" r="19" fill={`url(#${uid}-orb)`} stroke={INK} strokeWidth="2.4" />

      {/* Calm reflective water ripples inside lower orb */}
      <path d="M 19 37.5 Q 25.5 35.5 32 37.5 T 45 37.5" fill="none" stroke="#67E8F9" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <path d="M 23 42 Q 32 40 41 42" fill="none" stroke="#A5F3FC" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />

      {/* Center glowing reflection star */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <CharmStar cx="32" cy="25" r="7.2" fill="#FFE047" stroke={INK} strokeWidth="1.5" />
      </g>

      {/* Glossy crystal glass highlight */}
      <path d="M 19 21 Q 22.5 15 29.5 14" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.88" />

      <CharmStar cx="11" cy="14" r="3.6" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="16" r="3.8" fill="#FFE047" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 6. Menyatu Alam — Majestic storybook emerald mountains with golden sunrise & tiny evergreen */
export function AlamArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-sun`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="60%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
        <linearGradient id={`${uid}-m1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#065F46" />
        </linearGradient>
        <linearGradient id={`${uid}-m2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="22" ry="3.4" fill={INK} opacity="0.16" />

      {/* Warm golden sunrise orb behind peaks */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="43" cy="19" r="8.5" fill={`url(#${uid}-sun)`} stroke={INK} strokeWidth="2.2" />
        <circle cx="40.5" cy="16.5" r="2" fill="#FFFFFF" opacity="0.88" />
      </g>

      {/* Secondary emerald peak right */}
      <path
        d="M 28 52 L 43 26 L 56 52 Z"
        fill={`url(#${uid}-m2)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Main tall emerald peak left */}
      <path
        d="M 8 52 L 26 17 L 45 52 Z"
        fill={`url(#${uid}-m1)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Snowy glistening peak cap */}
      <path
        d="M 26 17 L 31.5 27.5 L 28 26 L 26 29 L 23.5 26 L 20.5 27.5 Z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Winding sky-blue alpine stream */}
      <path
        d="M 27 52 C 29 46 34 45 36 41"
        fill="none"
        stroke="#67E8F9"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Fluffy little cloud */}
      <path
        d="M 11 26 C 9 26 8 24.5 8 23 C 8 21.5 9.2 20.2 10.8 20 C 11.5 18 13.5 17 15.8 17 C 18.2 17 20 18.5 20.5 20.5 C 22 20.8 23 22 23 23.5 C 23 25 21.8 26 20 26 Z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <CharmStar cx="54" cy="12" r="3.8" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="11" cy="11" r="3.3" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}
