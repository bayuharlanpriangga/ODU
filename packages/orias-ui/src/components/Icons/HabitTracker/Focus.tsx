import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 1. Deep Work — Glossy ruby-coral enchanted pomodoro timer with emerald crown & golden dial */
export function DeepWorkArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FB7185" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-body`} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FF8FA3" />
          <stop offset="45%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#991B1B" />
        </radialGradient>
        <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="17" ry="3.3" fill={INK} opacity="0.16" />

      {/* Stem & emerald tomato leaves */}
      <path d="M 32 10 V 18" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M 32 17 C 27 11 19 12 18 17.5 C 23 17.5 28 19.5 32 20 C 36 19.5 41 17.5 46 17.5 C 45 12 37 11 32 17 Z"
        fill={`url(#${uid}-leaf)`}
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Plump glossy ruby tomato body */}
      <path
        d="M 32 19 C 45.5 19 54 27 54 37.5 C 54 48 45 54.5 32 54.5 C 19 54.5 10 48 10 37.5 C 10 27 18.5 19 32 19 Z"
        fill={`url(#${uid}-body)`}
        stroke={INK}
        strokeWidth="2.4"
      />
      {/* Inner cream clock dial */}
      <circle cx="32" cy="38.5" r="12.5" fill="#FFFDF5" stroke={INK} strokeWidth="2.1" />
      {/* Active focus pie arc */}
      <path d="M 32 38.5 L 32 28 A 10.5 10.5 0 0 1 41.2 43.5 Z" fill="#FDE047" opacity="0.85" />
      {/* Dial ticks */}
      <line x1="32" y1="28.2" x2="32" y2="30.2" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <line x1="42.2" y1="38.5" x2="40.2" y2="38.5" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <line x1="32" y1="48.8" x2="32" y2="46.8" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <line x1="21.8" y1="38.5" x2="23.8" y2="38.5" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      {/* Clock hands */}
      <path d="M 32 38.5 L 32 31.5 M 32 38.5 L 38 41.8" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
      <circle cx="32" cy="38.5" r="2.2" fill="#EF4444" stroke={INK} strokeWidth="1.4" />

      {/* Glossy red jelly highlight */}
      <path d="M 15.5 30 Q 17 24.5 22.5 22.8" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.88" />

      <CharmStar cx="53" cy="17" r="4.3" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="11" cy="19" r="3.2" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 2. Ngoding — Chubby violet magical laptop with neon cyan-emerald </> rune glow */
export function NgodingArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0891B2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-shell`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="55%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
        <linearGradient id={`${uid}-screen`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`${uid}-base`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="54.5" rx="22" ry="3.5" fill={INK} opacity="0.16" />

      {/* Laptop screen lid */}
      <rect x="11" y="14" width="42" height="29" rx="5.5" fill={`url(#${uid}-shell)`} stroke={INK} strokeWidth="2.4" />
      <rect x="15" y="18" width="34" height="21" rx="3" fill={`url(#${uid}-screen)`} stroke={INK} strokeWidth="1.6" />

      {/* Glowing </> code runes */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 24.5 24 L 19.5 28.5 L 24.5 33"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 39.5 24 L 44.5 28.5 L 39.5 33"
          fill="none"
          stroke="#F472B6"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="34.2" y1="22.5" x2="29.8" y2="34.5" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Screen diagonal sheen */}
      <path d="M 18 20.5 L 23 20.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />

      {/* Laptop keyboard deck */}
      <path
        d="M 6 44 C 6 42.5 7.5 42 9.5 42 H 54.5 C 56.5 42 58 42.5 58 44 L 55.5 49.5 C 54.8 51 53.5 51.5 51.5 51.5 H 12.5 C 10.5 51.5 9.2 51 8.5 49.5 Z"
        fill={`url(#${uid}-base)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="26" y="44.2" width="12" height="2.6" rx="1.3" fill="#EDE9FE" opacity="0.9" />

      <CharmStar cx="53" cy="11" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="10" cy="12" r="3.4" fill="#34D399" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 3. To-Do List — Glossy emerald-mint enchanted clipboard with gleaming gold clip & 3 checkmarks */
export function TodoListArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-board`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#059669" />
          <stop offset="100%" stopColor="#065F46" />
        </linearGradient>
        <linearGradient id={`${uid}-clip`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56.5" rx="16" ry="3.2" fill={INK} opacity="0.16" />

      {/* Outer emerald clipboard */}
      <rect x="13" y="13" width="38" height="41" rx="7" fill={`url(#${uid}-board)`} stroke={INK} strokeWidth="2.4" />
      {/* Inner crisp paper sheet */}
      <rect x="17.5" y="17.5" width="29" height="32" rx="4" fill="#FFFDF5" stroke={INK} strokeWidth="1.8" />

      {/* Golden top binder clip */}
      <rect x="23" y="9" width="18" height="8.5" rx="3.5" fill={`url(#${uid}-clip)`} stroke={INK} strokeWidth="2.2" />
      <circle cx="32" cy="12.5" r="1.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" />

      {/* Row 1 checked */}
      <path d="M 21 25 L 23.2 27.4 L 27.2 22.8" fill="none" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="30.5" y1="25.2" x2="42.5" y2="25.2" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />

      {/* Row 2 checked */}
      <path d="M 21 33.5 L 23.2 35.9 L 27.2 31.3" fill="none" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="30.5" y1="33.7" x2="42.5" y2="33.7" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />

      {/* Row 3 golden highlight check */}
      <path d="M 21 42 L 23.2 44.4 L 27.2 39.8" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="30.5" y1="42.2" x2="39" y2="42.2" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />

      {/* Floating completion star badge */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="48" cy="46" r="7.5" fill="#FFE047" stroke={INK} strokeWidth="2" />
        <path d="M 44.8 46 L 47 48.3 L 51.4 43.8" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <CharmStar cx="11" cy="16" r="3.8" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="14" r="3.4" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 4. Rencana Hari — Orias violet calendar planner with golden rings & glowing priority star */
export function RencanaArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-top`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="55%" stopColor="#5227CC" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
        <linearGradient id={`${uid}-card`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EDE9FE" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="19" ry="3.4" fill={INK} opacity="0.16" />

      {/* Calendar frame */}
      <rect x="10" y="14" width="44" height="39" rx="7.5" fill={`url(#${uid}-card)`} stroke={INK} strokeWidth="2.4" />
      {/* Violet header banner */}
      <path
        d="M 10 21.5 C 10 17.2 13.2 14 17.5 14 H 46.5 C 50.8 14 54 17.2 54 21.5 V 25.5 H 10 Z"
        fill={`url(#${uid}-top)`}
        stroke={INK}
        strokeWidth="2.3"
      />
      {/* Top glossy streak */}
      <path d="M 16 17.5 H 32" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" opacity="0.65" />

      {/* Golden calendar rings */}
      <rect x="19" y="9" width="5.5" height="9.5" rx="2.7" fill="#FFE047" stroke={INK} strokeWidth="2" />
      <rect x="39.5" y="9" width="5.5" height="9.5" rx="2.7" fill="#FFE047" stroke={INK} strokeWidth="2" />

      {/* Grid pills */}
      <rect x="16" y="30" width="7" height="6.5" rx="2" fill="#DDD6FE" stroke={INK} strokeWidth="1.4" />
      <rect x="26.5" y="30" width="7" height="6.5" rx="2" fill="#DDD6FE" stroke={INK} strokeWidth="1.4" />
      <rect x="37" y="30" width="10" height="6.5" rx="2" fill="#67E8F9" stroke={INK} strokeWidth="1.4" />
      <rect x="16" y="40" width="7" height="6.5" rx="2" fill="#FDE68A" stroke={INK} strokeWidth="1.4" />

      {/* Highlighted golden priority star date */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <CharmStar cx="37" cy="43" r="8.2" fill="#FFE047" stroke={INK} strokeWidth="1.8" />
      </g>

      <CharmStar cx="10" cy="11" r="3.6" fill="#F472B6" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="54" cy="12" r="3.8" fill="#67E8F9" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 5. Review Progres — Crystal magnifying lens over glowing rising progress bars */
export function ReviewArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-lens`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="18" ry="3.3" fill={INK} opacity="0.16" />

      {/* Background rising bars */}
      <rect x="13" y="34" width="7.5" height="16" rx="2.8" fill="#A78BFA" stroke={INK} strokeWidth="2.1" />
      <rect x="24" y="26" width="7.5" height="24" rx="2.8" fill="#38BDF8" stroke={INK} strokeWidth="2.1" />
      <rect x="35" y="18" width="7.5" height="32" rx="2.8" fill="#34D399" stroke={INK} strokeWidth="2.1" />

      {/* Glowing golden magnifying glass */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        {/* Handle */}
        <path d="M 41.5 39.5 L 52.5 50.5" stroke={INK} strokeWidth="7.5" strokeLinecap="round" />
        <path d="M 41.5 39.5 L 52.5 50.5" stroke={`url(#${uid}-rim)`} strokeWidth="3.6" strokeLinecap="round" />
        {/* Rim & glass */}
        <circle cx="33" cy="30" r="14" fill={`url(#${uid}-lens)`} stroke={INK} strokeWidth="2.6" />
        <circle cx="33" cy="30" r="14" fill="none" stroke={`url(#${uid}-rim)`} strokeWidth="3.8" />
        <circle cx="33" cy="30" r="15.8" fill="none" stroke={INK} strokeWidth="1.9" />
        {/* Upward glowing trend arrow inside glass */}
        <path
          d="M 24.5 34 L 30 28.5 L 33.5 31.5 L 40.5 24.5 M 35.8 24.5 H 40.5 V 29.2"
          fill="none"
          stroke="#059669"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Specular curved highlight */}
        <path d="M 23.5 24.5 Q 26.5 20.2 32 19.5" fill="none" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" opacity="0.9" />
      </g>

      <CharmStar cx="13" cy="14" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="18" r="3.4" fill="#F472B6" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}

/** 6. Inbox Zero — Joyful sky-blue magical envelope with golden seal & emerald check wing */
export function InboxZeroArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-env`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="55%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-flap`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DBEAFE" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
        <linearGradient id={`${uid}-badge`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="54.5" rx="20" ry="3.5" fill={INK} opacity="0.16" />

      {/* Crisp cream letter peeking up */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <rect x="16" y="13" width="32" height="24" rx="4" fill="#FFFDF5" stroke={INK} strokeWidth="2.2" />
        <path
          d="M 25.5 23.5 L 30 28 L 39 18.5"
          fill="none"
          stroke="#10B981"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Main glossy sky envelope pocket */}
      <path
        d="M 9 25 L 32 39 L 55 25 L 55 48 C 55 50.8 52.8 53 50 53 H 14 C 11.2 53 9 50.8 9 48 Z"
        fill={`url(#${uid}-env)`}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Bottom folded triangle accent */}
      <path
        d="M 10.5 51.5 L 26 37.5 M 53.5 51.5 L 38 37.5"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Glossy rim shine */}
      <path d="M 13 28.5 L 22 34" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Golden star wax seal */}
      <circle cx="32" cy="40.5" r="5.8" fill={`url(#${uid}-badge)`} stroke={INK} strokeWidth="2" />
      <CharmStar cx="32" cy="40.5" r="3.4" fill="#FFE047" stroke={INK} strokeWidth="1" />

      <CharmStar cx="11" cy="14" r="4.2" fill="#FFE047" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx="53" cy="15" r="3.5" fill="#F9A8D4" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </g>
  );
}
