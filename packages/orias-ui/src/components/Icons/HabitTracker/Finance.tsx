import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 1. Menabung — Adorable chubby glossy rose-pink piggy bank catching a gleaming gold star coin */
export function MenabungArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F9A8D4" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-pig`} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="50%" stopColor="#F472B6" />
          <stop offset="100%" stopColor="#DB2777" />
        </radialGradient>
        <linearGradient id={`${uid}-coin`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="19" ry="3.3" fill={INK} opacity="0.16" />

      {/* Dropping golden star coin */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="33" cy="14.5" r="7" fill={`url(#${uid}-coin)`} stroke={INK} strokeWidth="2.1" />
        <CharmStar cx="33" cy="14.5" r="3.6" fill="#FFFDF5" stroke={INK} strokeWidth="0.9" />
      </g>

      {/* Curled tail */}
      <path d="M 50.5 34 C 55 32 56.5 36.5 53 38" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

      {/* Cute stubby legs */}
      <rect x="19" y="46.5" width="7.5" height="7.5" rx="3" fill="#DB2777" stroke={INK} strokeWidth="2.2" />
      <rect x="38" y="46.5" width="7.5" height="7.5" rx="3" fill="#DB2777" stroke={INK} strokeWidth="2.2" />

      {/* Piggy ear */}
      <path d="M 19 26 L 16 18.5 L 25 22 Z" fill="#F472B6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Plump glossy piggy body */}
      <ellipse cx="33" cy="37.5" rx="18.5" ry="14" fill={`url(#${uid}-pig)`} stroke={INK} strokeWidth="2.4" />

      {/* Coin slot */}
      <rect x="28" y="25.5" width="10" height="2.8" rx="1.4" fill={INK} />

      {/* Snout */}
      <ellipse cx="13.5" cy="37" rx="5.2" ry="6.2" fill="#F9A8D4" stroke={INK} strokeWidth="2.3" />
      <circle cx="12.2" cy="36" r="1.2" fill={INK} />
      <circle cx="15" cy="36" r="1.2" fill={INK} />

      {/* Happy eye & rosy cheek */}
      <circle cx="22.5" cy="33.5" r="1.9" fill={INK} />
      <circle cx="22" cy="32.8" r="0.7" fill="#FFFFFF" />
      <ellipse cx="25.5" cy="38.5" rx="2.8" ry="1.6" fill="#FDA4AF" opacity="0.85" />

      {/* Glossy jelly highlight */}
      <path d="M 38 28.5 Q 44.5 29.5 47 34" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />

      <CharmStar cx="11" cy="15" r="3.8" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="18" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 2. Catat Belanja — Rich emerald ledger book with golden coin badge & tidy expense lines */
export function CatatKeuanganArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cover`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="52%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="17" ry="3.3" fill={INK} opacity="0.16" />

      {/* Ledger book back pages */}
      <rect x="14" y="11" width="37" height="42" rx="6.5" fill="#FFFDF5" stroke={INK} strokeWidth="2.3" />
      {/* Emerald front hardcover */}
      <rect x="11" y="13" width="36" height="40" rx="6" fill={`url(#${uid}-cover)`} stroke={INK} strokeWidth="2.4" />
      {/* Book spine strip */}
      <path d="M 17 13.5 V 52.5" stroke={INK} strokeWidth="2" opacity="0.5" />
      <path d="M 14 17 V 33" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.65" />

      {/* Golden emblem badge */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="32" cy="29" r="9" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.1" />
        <path
          d="M 32 23.5 V 34.5 M 35 26 C 34 24.8 29.5 24.8 29.5 27.3 C 29.5 29.4 34.8 28.8 34.8 31.3 C 34.8 33.6 30.2 33.8 29 32.2"
          fill="none"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Bottom ledger label strip */}
      <rect x="22" y="42.5" width="19" height="5" rx="2.5" fill="#ECFDF5" stroke={INK} strokeWidth="1.6" />

      <CharmStar cx="53" cy="14" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="10" cy="49" r="3.3" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 3. Investasi — Gleaming golden coin pot sprouting an emerald compound-growth shoot */
export function InvestasiArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Sprouting emerald growth plant */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path d="M 32 39 V 18" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        <path
          d="M 32 30 C 21 30 13 23 14 15 C 22 14.5 30 20 32 28 Z"
          fill={`url(#${uid}-leaf)`}
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M 32 25 C 43 25 51 18 50 10 C 42 9.5 34 15 32 23 Z"
          fill={`url(#${uid}-leaf)`}
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Upward golden sparkle tip */}
        <CharmStar cx="32" cy="14" r="5" fill="#FFE047" stroke={INK} strokeWidth="1.4" />
      </g>

      {/* Stacked glossy gold coins base */}
      <ellipse cx="32" cy="50" rx="15" ry="4.8" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.2" />
      <ellipse cx="32" cy="45" rx="15" ry="4.8" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.2" />
      <ellipse cx="32" cy="40" rx="15" ry="4.8" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
      <path d="M 21 39.5 Q 27 37.2 35 37.8" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />

      <CharmStar cx="11" cy="34" r="3.4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="30" r="3.6" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 4. Hemat Jajan (Tanpa Impulsif) — Gleaming Orias indigo crystal ward shield with emerald check */
export function TanpaImpulsifArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-shield`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="55%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#2E1065" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="60%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56.5" rx="14" ry="3" fill={INK} opacity="0.16" />

      <g className={animated ? 'orias-avframe-float' : undefined}>
        {/* Outer gold-rimmed magical shield */}
        <path
          d="M 32 9 L 51 16.5 V 32 C 51 44 42.5 51.5 32 55.5 C 21.5 51.5 13 44 13 32 V 16.5 Z"
          fill={`url(#${uid}-rim)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Inner deep violet shield core */}
        <path
          d="M 32 13.5 L 46.8 19.4 V 31.8 C 46.8 41.2 40.2 47.4 32 50.8 C 23.8 47.4 17.2 41.2 17.2 31.8 V 19.4 Z"
          fill={`url(#${uid}-shield)`}
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Luminous emerald checkmark ward */}
        <path
          d="M 24.5 32.5 L 30 38 L 40.5 26"
          fill="none"
          stroke="#4ADE80"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Glossy bevel highlight */}
        <path d="M 20.5 21.5 L 28.5 18" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      </g>

      <CharmStar cx="10" cy="14" r="4.1" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="54" cy="43" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 5. Cek Budget — Glossy 3D pie-chart jewel coin with gold, emerald & violet-magenta slices */
export function BudgetArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-s1`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={`${uid}-s2`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id={`${uid}-s3`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Main circle base (violet bottom-right slice) */}
      <circle cx="30.5" cy="34.5" r="19" fill={`url(#${uid}-s2)`} stroke={INK} strokeWidth="2.4" />
      {/* Emerald left half slice */}
      <path
        d="M 30.5 34.5 L 30.5 15.5 A 19 19 0 0 0 15.5 46.2 Z"
        fill={`url(#${uid}-s1)`}
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Popped-out glowing golden top-right slice */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 34.5 30.5 L 34.5 11.5 A 19 19 0 0 1 53.5 30.5 Z"
          fill={`url(#${uid}-s3)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 39 16.5 Q 45 18 48.5 23.5" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.9" />
      </g>

      {/* Center crisp white hub */}
      <circle cx="30.5" cy="34.5" r="5" fill="#FFFDF5" stroke={INK} strokeWidth="2" />
      {/* Glossy highlight on emerald slice */}
      <path d="M 16.5 27.5 Q 19 22 25 19.5" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.82" />

      <CharmStar cx="11" cy="15" r="4" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="54" cy="44" r="3.4" fill="#F472B6" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 6. Dana Darurat — Chubby sky-blue enchanted treasure safe vault with golden dial wheel */
export function DanaDaruratArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-vault`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="52%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${uid}-door`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={`${uid}-wheel`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="19" ry="3.4" fill={INK} opacity="0.16" />

      {/* Vault feet */}
      <rect x="16" y="48.5" width="7" height="6" rx="2.5" fill="#1E3A8A" stroke={INK} strokeWidth="2.1" />
      <rect x="41" y="48.5" width="7" height="6" rx="2.5" fill="#1E3A8A" stroke={INK} strokeWidth="2.1" />

      {/* Outer safe box */}
      <rect x="10" y="13" width="44" height="38" rx="8" fill={`url(#${uid}-vault)`} stroke={INK} strokeWidth="2.4" />
      {/* Inner door plate */}
      <rect x="15.5" y="18.5" width="33" height="27" rx="4.5" fill={`url(#${uid}-door)`} stroke={INK} strokeWidth="2" />

      {/* Hinges */}
      <rect x="12" y="22.5" width="5" height="6" rx="2" fill="#FDE047" stroke={INK} strokeWidth="1.7" />
      <rect x="12" y="35.5" width="5" height="6" rx="2" fill="#FDE047" stroke={INK} strokeWidth="1.7" />

      {/* Gleaming golden vault wheel */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="33.5" cy="32" r="9.2" fill={`url(#${uid}-wheel)`} stroke={INK} strokeWidth="2.2" />
        <line x1="33.5" y1="22.8" x2="33.5" y2="41.2" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <line x1="24.3" y1="32" x2="42.7" y2="32" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <circle cx="33.5" cy="32" r="4" fill="#FFFDF5" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* Glossy rim shine */}
      <path d="M 16 16 H 32" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.75" />

      <CharmStar cx="53" cy="12" r="4.3" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="10" cy="13" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}
