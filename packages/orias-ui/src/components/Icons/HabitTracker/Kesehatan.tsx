import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 13. Skincare — Adorable glossy rose-pink crystal serum dropper bottle with glowing pearl essence */
export function SkincareArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#F472B6" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-serum`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="48%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#9D174D" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57" rx="15" ry="3.2" fill={INK} opacity="0.16" />

      {/* Plump glass serum bottle body */}
      <rect x="17" y="26" width="30" height="29.5" rx="10" fill={`url(#${uid}-serum)`} stroke={INK} strokeWidth="2.4" />
      {/* Inner cream label badge with Orias star */}
      <rect x="22" y="34" width="20" height="14" rx="4.5" fill="#FFFDF7" stroke={INK} strokeWidth="1.9" />
      <CharmStar cx={32} cy={41} r={4.2} fill="#FFD426" stroke={INK} strokeWidth={1.1} />

      {/* Glossy diagonal glass shine */}
      <path d="M 21.5 31 L 21.5 48" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />

      {/* Golden collar + cute pastel pipette dropper bulb */}
      <rect x="23" y="21" width="18" height="6" rx="2.5" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.2" />
      <path
        d="M 27.5 21 L 27.5 13 C 27.5 9.5 36.5 9.5 36.5 13 L 36.5 21 Z"
        fill="#A78BFA"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <line x1="30.5" y1="13" x2="30.5" y2="17.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />

      {/* Floating luminous skincare droplet & glow stars */}
      <path
        d="M 52.5 20 C 55 24 56 26 56 27.8 A 3.5 3.5 0 0 1 49 27.8 C 49 26 50 24 52.5 20 Z"
        fill="#FBCFE8"
        stroke={INK}
        strokeWidth="1.7"
        className={animated ? 'orias-avframe-float' : undefined}
      />
      <CharmStar cx={12} cy={19} r={4.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={53} cy={46} r={3.8} fill="#F472B6" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 14. Sikat Gigi — Cute sparkling pearly tooth with mint-aqua toothbrush & fresh shine stars */
export function SikatGigiArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-tooth`} x1="20%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id={`${uid}-brush`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="30" cy="56.5" rx="16" ry="3.2" fill={INK} opacity="0.16" />

      {/* Plump sparkling pearl-white cute tooth */}
      <path
        d="M 29 19 C 22 14 12 18 13.5 30 C 14.5 38 17 53 23 53 C 26 53 27 45 29.5 45 C 32 45 33 53 36 53 C 42 53 44.5 38 45.5 30 C 47 18 37 14 29 19 Z"
        fill={`url(#${uid}-tooth)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Cute glossy tooth highlight & tiny smile */}
      <path d="M 19.5 26 C 20 22.5 22.5 20.5 25 20.5" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 25.5 33.5 Q 29.5 36.8 33.5 33.5" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="24" cy="29.5" r="1.5" fill={INK} />
      <circle cx="35" cy="29.5" r="1.5" fill={INK} />

      {/* Mint-cyan magic toothbrush diagonal on right */}
      <g transform="rotate(-38 46 39)">
        <rect x="43" y="23" width="6" height="31" rx="3" fill={`url(#${uid}-brush)`} stroke={INK} strokeWidth="2.1" />
        <rect x="38.5" y="23.5" width="5.5" height="10" rx="2.4" fill="#FFFFFF" stroke={INK} strokeWidth="1.9" />
      </g>

      {/* Sparkling clean mint bubbles & stars */}
      <circle cx="51" cy="20" r="3" fill="#A7F3D0" stroke={INK} strokeWidth="1.4" />
      <CharmStar cx={12} cy={14} r={4.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={47} cy={14} r={4.4} fill="#38BDF8" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 15. Vitamin — Plump dual-tone glossy citrine-gold & vibrant-coral vitality capsule bursting with stars */
export function VitaminArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-top`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id={`${uid}-bot`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="52%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#9F1239" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56.5" rx="16" ry="3.2" fill={INK} opacity="0.16" />

      <g transform="rotate(38 32 33)">
        <g className={animated ? 'orias-avframe-float' : undefined}>
          {/* Upper golden vitamin half */}
          <path
            d="M 20.5 33 L 20.5 21 C 20.5 14.6 25.6 9.5 32 9.5 C 38.4 9.5 43.5 14.6 43.5 21 L 43.5 33 Z"
            fill={`url(#${uid}-top)`}
            stroke={INK}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Lower coral-ruby vitamin half */}
          <path
            d="M 20.5 33 L 43.5 33 L 43.5 45 C 43.5 51.4 38.4 56.5 32 56.5 C 25.6 56.5 20.5 51.4 20.5 45 Z"
            fill={`url(#${uid}-bot)`}
            stroke={INK}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Glossy curved jelly capsule reflection */}
          <path d="M 25.5 19 L 25.5 43" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.86" />
          <circle cx="25.5" cy="48" r="1.6" fill="#FFFFFF" opacity="0.9" />
        </g>
      </g>

      <CharmStar cx={14} cy={17} r={5} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={51} cy={47} r={4.4} fill="#FB7185" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <CharmStar cx={50} cy={16} r={3.4} fill="#FEF08A" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

/** 16. Minum Obat — Enchanted ruby-crimson healing potion flask with cork stopper & golden cross charm */
export function MinumObatArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="55%" r="48%">
          <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-elixir`} cx="36%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="45%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#9F1239" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57" rx="16" ry="3.2" fill={INK} opacity="0.16" />

      {/* Warm cork stopper */}
      <path d="M 26.5 9.5 L 37.5 9.5 L 36 17.5 L 28 17.5 Z" fill="#D97706" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="23" y="16" width="18" height="4.8" rx="2.4" fill="#E0F2FE" stroke={INK} strokeWidth="2.2" />

      {/* Plump round alchemy healing bottle */}
      <path
        d="M 26.5 21 L 37.5 21 L 37.5 25 C 45.5 27.5 50 34 50 41.5 C 50 50.5 42.2 55.5 32 55.5 C 21.8 55.5 14 50.5 14 41.5 C 14 34 18.5 27.5 26.5 25 Z"
        fill="#F0F9FF"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Glowing crimson-rose healing potion inside */}
      <path
        d="M 16.5 39.5 Q 24 36.5 32 39.5 T 47.5 39.5 C 47.5 47.8 41 53 32 53 C 23 53 16.5 47.8 16.5 39.5 Z"
        fill={`url(#${uid}-elixir)`}
      />

      {/* Gleaming golden healing cross emblem */}
      <rect x="29.6" y="34" width="4.8" height="14" rx="1.8" fill="#FFD426" stroke={INK} strokeWidth="1.7" />
      <rect x="25" y="38.6" width="14" height="4.8" rx="1.8" fill="#FFD426" stroke={INK} strokeWidth="1.7" />

      {/* Glass highlight & healing sparkles */}
      <path d="M 19.5 34.5 C 18 37.5 18 42 19.5 45.5" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.88" />
      <CharmStar cx={13} cy={19} r={4.6} fill="#34D399" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={52} cy={22} r={4.4} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 17. Berjemur — Adorable radiant golden morning sun charm with plump rays & warm glow */
export function BerjemurArt({ uid, animated }: HabitArtProps): ReactNode {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FACC15" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-sun`} cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="48%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="32" r="28" fill={`url(#${uid}-aura)`} />

      {/* Plump cheerful solar rays */}
      <g>
        {angles.map((deg) => (
          <path
            key={deg}
            d="M 32 5 L 35.6 13.5 L 28.4 13.5 Z"
            fill="#FFD426"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
            transform={`rotate(${deg} 32 32)`}
          />
        ))}
      </g>

      {/* Plump beaming golden sun core */}
      <circle cx="32" cy="32" r="15.5" fill={`url(#${uid}-sun)`} stroke={INK} strokeWidth="2.5" />
      <path d="M 22.5 26 C 24 22 27.5 20.5 31 20.5" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />

      {/* Cute happy beaming sun face */}
      <circle cx="27" cy="31" r="1.7" fill={INK} />
      <circle cx="37" cy="31" r="1.7" fill={INK} />
      <ellipse cx="24" cy="34" rx="2.2" ry="1.3" fill="#FB7185" opacity="0.7" />
      <ellipse cx="40" cy="34" rx="2.2" ry="1.3" fill="#FB7185" opacity="0.7" />
      <path d="M 28.5 34.5 Q 32 38 35.5 34.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />

      <CharmStar cx={11} cy={12} r={4} fill="#FEF08A" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={53} cy={52} r={3.8} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 18. Istirahat Mata — Cozy lavender-indigo silk sleep mask with cute closed lashes & soothing stars */
export function IstirahatMataArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-mask`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="48%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#431BA8" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="54" rx="19" ry="3.2" fill={INK} opacity="0.16" />

      {/* Soft elastic strap loop behind mask */}
      <path d="M 10 31 C 10 18 54 18 54 31" fill="none" stroke="#93D2FF" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M 10 31 C 10 18 54 18 54 31" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

      {/* Plump silk eye mask silhouette */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 8.5 32 C 8.5 23.5 16.5 21 25 22.5 C 29 23.2 35 23.2 39 22.5 C 47.5 21 55.5 23.5 55.5 32 C 55.5 41 48 46.5 40 45.5 C 35.8 45 34 42 32 42 C 30 42 28.2 45 24 45.5 C 16 46.5 8.5 41 8.5 32 Z"
          fill={`url(#${uid}-mask)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Silk top sheen */}
        <path d="M 15 26.5 C 20 25 25 25.2 28.5 26" fill="none" stroke="#EDE9FE" strokeWidth="2.2" strokeLinecap="round" opacity="0.82" />
        {/* Peaceful golden closed-eye crescent lashes */}
        <path d="M 16.5 33 Q 21.5 37.5 26.5 33" fill="none" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 37.5 33 Q 42.5 37.5 47.5 33" fill="none" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
        <CharmStar cx={32} cy={31} r={3.6} fill="#FFD426" stroke={INK} strokeWidth={1.1} />
      </g>

      <CharmStar cx={13} cy={14} r={4.4} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={52} cy={15} r={4.2} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
