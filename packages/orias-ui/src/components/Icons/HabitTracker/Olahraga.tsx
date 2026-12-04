import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 07. Lari — Glossy winged blazing-orange & royal-violet running sneaker with speed wind streaks */
export function LariArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-shoe`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="50%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id={`${uid}-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF0" />
          <stop offset="55%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="34" cy="54.5" rx="20" ry="3.2" fill={INK} opacity="0.16" />

      {/* Speed wind streaks trailing left */}
      <path d="M 6 33 L 15 33 M 4 40 L 12 40 M 8 47 L 15 47" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />

      {/* Plump sneaker body */}
      <path
        d="M 16 44 L 18 27 C 21 25 25 27 28 31 C 32 34 38 35 45 36.5 C 51 37.8 55 41.5 54 46.5 L 16 46.5 Z"
        fill={`url(#${uid}-shoe)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Bouncy white-cyan cushion sole */}
      <path
        d="M 14.5 45.5 L 54.5 45.5 C 55.5 49.5 52.5 52.5 47.5 52.5 L 18.5 52.5 C 14.5 52.5 13.5 49 14.5 45.5 Z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 20 49.2 L 48 49.2" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />

      {/* Crisp sneaker laces & tongue highlight */}
      <path d="M 30 33 L 34 30.5 M 35 35 L 39 32.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 41 40.5 C 45 40.8 48.5 42 50.5 43.5" fill="none" stroke="#FDA4AF" strokeWidth="2" strokeLinecap="round" />

      {/* Magical golden Hermes speed wing perched on heel */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 24 34 C 13 30 8 20 12 13 C 17 17 21 18 24 14 C 24 20 28 24 31 28 C 29 32 26.5 34 24 34 Z"
          fill={`url(#${uid}-wing)`}
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M 15 19 Q 20 23 25 28" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      <CharmStar cx={49} cy={19} r={4.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={13} cy={53} r={3.4} fill="#38BDF8" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 08. Gym — Chubby royal-violet & blazing-gold crystal power dumbbell with energy sparks */
export function GymArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#7C5CFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-plate`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="48%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#261066" />
        </linearGradient>
        <linearGradient id={`${uid}-bar`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56.5" rx="18" ry="3.2" fill={INK} opacity="0.16" />

      <g transform="rotate(-32 32 33)">
        {/* Gleaming golden handle bar */}
        <rect x="20" y="29" width="24" height="8" rx="3" fill={`url(#${uid}-bar)`} stroke={INK} strokeWidth="2.3" />
        <line x1="26" y1="31.8" x2="38" y2="31.8" stroke="#FFFDF0" strokeWidth="1.7" strokeLinecap="round" opacity="0.85" />

        {/* Left double weight plates */}
        <rect x="13" y="18" width="9" height="30" rx="4.5" fill={`url(#${uid}-plate)`} stroke={INK} strokeWidth="2.4" />
        <rect x="6" y="22" width="7.5" height="22" rx="3.7" fill="#38BDF8" stroke={INK} strokeWidth="2.2" />
        <line x1="16.5" y1="22.5" x2="16.5" y2="36" stroke="#DDD6FE" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />

        {/* Right double weight plates */}
        <rect x="42" y="18" width="9" height="30" rx="4.5" fill={`url(#${uid}-plate)`} stroke={INK} strokeWidth="2.4" />
        <rect x="50.5" y="22" width="7.5" height="22" rx="3.7" fill="#38BDF8" stroke={INK} strokeWidth="2.2" />
        <line x1="45.5" y1="22.5" x2="45.5" y2="36" stroke="#DDD6FE" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
      </g>

      <CharmStar cx={15} cy={15} r={5} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={51} cy={49} r={4.2} fill="#38BDF8" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <CharmStar cx={52} cy={17} r={3.4} fill="#FEF08A" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

/** 09. Yoga — Radiant serene lotus-pose silhouette with emerald-mint & lavender chakra aura */
export function YogaArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-body`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={`${uid}-mat`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C5CFF" />
          <stop offset="50%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="33" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="20" ry="3.2" fill={INK} opacity="0.16" />

      {/* Rolled pastel-violet yoga cushion/mat base */}
      <ellipse cx="32" cy="50.5" rx="22" ry="6.2" fill={`url(#${uid}-mat)`} stroke={INK} strokeWidth="2.3" />
      <ellipse cx="32" cy="49.5" rx="15.5" ry="3.2" fill="#DDD6FE" opacity="0.55" />

      {/* Floating serene golden halo ring behind head */}
      <circle cx="32" cy="19" r="10.5" fill="none" stroke="#FFD426" strokeWidth="2.4" strokeDasharray="6 4" opacity="0.9" />

      {/* Cute stylized meditating lotus figure */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="32" cy="19" r="6.8" fill="#FEF08A" stroke={INK} strokeWidth="2.3" />
        <circle cx="29.8" cy="17" r="1.7" fill="#FFFFFF" opacity="0.9" />

        {/* Cross-legged flowing emerald silhouette */}
        <path
          d="M 32 28 C 24 28 20 34 15 39 C 12.5 41.5 14.5 45.5 18.5 45.5 L 45.5 45.5 C 49.5 45.5 51.5 41.5 49 39 C 44 34 40 28 32 28 Z"
          fill={`url(#${uid}-body)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Graceful meditative knees & hands arc */}
        <path d="M 19 42.5 Q 32 37 45 42.5" fill="none" stroke="#ECFDF5" strokeWidth="2.2" strokeLinecap="round" opacity="0.82" />
        <CharmStar cx={32} cy={35.5} r={3.8} fill="#FFD426" stroke={INK} strokeWidth={1.1} />
      </g>

      <CharmStar cx={12} cy={22} r={4.4} fill="#34D399" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={52} cy={22} r={4.4} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 10. Bersepeda — Adorable vibrant aqua-cyan & citrine magic bicycle with glowing wheel hubs */
export function SepedaArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-frame`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#5227CC" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="22" ry="3" fill={INK} opacity="0.16" />

      {/* Twin glossy rubber tires & bright crystal rims */}
      <circle cx="16.5" cy="43" r="10.5" fill="#E0F2FE" stroke={INK} strokeWidth="3.2" />
      <circle cx="16.5" cy="43" r="6.5" fill="none" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="16.5" cy="43" r="3" fill="#FFD426" stroke={INK} strokeWidth="1.5" />

      <circle cx="47.5" cy="43" r="10.5" fill="#E0F2FE" stroke={INK} strokeWidth="3.2" />
      <circle cx="47.5" cy="43" r="6.5" fill="none" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="47.5" cy="43" r="3" fill="#FFD426" stroke={INK} strokeWidth="1.5" />

      {/* Chunky stylized geometric bike frame */}
      <path
        d="M 16.5 43 L 26.5 26 L 42 26 L 31.5 43 Z M 42 26 L 47.5 43 M 26.5 26 L 23.5 20 M 42 26 L 43.5 19 L 49.5 19"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 16.5 43 L 26.5 26 L 42 26 L 31.5 43 Z M 42 26 L 47.5 43 M 26.5 26 L 23.5 20 M 42 26 L 43.5 19 L 49.5 19"
        fill="none"
        stroke={`url(#${uid}-frame)`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cute golden saddle & pedal gear */}
      <rect x="18" y="17.5" width="11" height="4.4" rx="2.2" fill="#FFD426" stroke={INK} strokeWidth="2" />
      <circle cx="31.5" cy="43" r="4" fill="#F59E0B" stroke={INK} strokeWidth="1.9" />

      {/* Breeze curl & sparkles */}
      <path d="M 7 25 Q 13 21 17 25" fill="none" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
      <CharmStar cx={34} cy={14} r={4.6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={54} cy={27} r={3.6} fill="#38BDF8" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 11. Renang — Glossy sapphire-aqua swim goggles riding a curling crystal wave splash */
export function RenangArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-lens`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="48%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-wave`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="20" ry="3" fill={INK} opacity="0.16" />

      {/* Swim goggles strap & playful glossy frames */}
      <path d="M 10 28 C 8 20 14 14 32 14 C 50 14 56 20 54 28" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
      <path d="M 10 28 C 8 20 14 14 32 14 C 50 14 56 20 54 28" fill="none" stroke="#FFD426" strokeWidth="2.2" strokeLinecap="round" />

      {/* Goggles bridge & twin plump oval lenses */}
      <path d="M 28 29 Q 32 26.5 36 29" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <rect x="9.5" y="21" width="20.5" height="16" rx="8" fill="#5227CC" stroke={INK} strokeWidth="2.3" />
      <rect x="34" y="21" width="20.5" height="16" rx="8" fill="#5227CC" stroke={INK} strokeWidth="2.3" />
      <rect x="12.5" y="24" width="14.5" height="10" rx="5" fill={`url(#${uid}-lens)`} stroke={INK} strokeWidth="1.6" />
      <rect x="37" y="24" width="14.5" height="10" rx="5" fill={`url(#${uid}-lens)`} stroke={INK} strokeWidth="1.6" />

      {/* Crisp diagonal lens gleam */}
      <line x1="16" y1="26.5" x2="21" y2="31.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
      <line x1="40.5" y1="26.5" x2="45.5" y2="31.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />

      {/* Lush turquoise-sapphire swimming wave crest beneath */}
      <path
        d="M 8 44 Q 16 38 24 44 T 40 44 T 56 44 C 55 51 47 54.5 32 54.5 C 17 54.5 9 51 8 44 Z"
        fill={`url(#${uid}-wave)`}
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 14 48 Q 23 45.5 32 48 T 50 48" fill="none" stroke="#E0F2FE" strokeWidth="2" strokeLinecap="round" opacity="0.88" />

      <CharmStar cx={14} cy={13} r={4.4} fill="#7DD3FC" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={50} cy={13} r={4.2} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 12. Jalan Kaki — Cute pair of glossy emerald-mint & citrine active footsteps with starlight trail */
export function JalanKakiArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#22C55E" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-step1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="52%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={`${uid}-step2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57" rx="18" ry="3" fill={INK} opacity="0.16" />

      {/* Left emerald-mint sneaker print (slightly lower) */}
      <g transform="rotate(-12 22 36)">
        <path
          d="M 15 35 C 14 25 22 20 27 25 C 30 29 29 36 26.5 41 C 23 42.5 16.5 41 15 35 Z"
          fill={`url(#${uid}-step1)`}
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <ellipse cx="22.5" cy="48.5" rx="5.5" ry="4.5" fill={`url(#${uid}-step1)`} stroke={INK} strokeWidth="2.2" />
        <path d="M 19 29 C 19.5 26.5 21.5 25 23.5 25.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
      </g>

      {/* Right golden-amber sneaker print (stepping forward) */}
      <g transform="rotate(12 43 29)">
        <g className={animated ? 'orias-avframe-float' : undefined}>
          <path
            d="M 36.5 25 C 36 15 44 10.5 49 15.5 C 52 19.5 50.5 27 48 31.5 C 44.5 33 38 31.5 36.5 25 Z"
            fill={`url(#${uid}-step2)`}
            stroke={INK}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse cx="43.5" cy="39" rx="5.5" ry="4.5" fill={`url(#${uid}-step2)`} stroke={INK} strokeWidth="2.2" />
          <path d="M 41 19 C 41.5 16.5 43.5 15 45.5 15.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
        </g>
      </g>

      <CharmStar cx={14} cy={17} r={4.6} fill="#34D399" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={50} cy={50} r={4.2} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
