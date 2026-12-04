import type { ReactNode } from 'react';
import { CharmStar, type HabitArtProps } from './shared';

const INK = '#1E1148';

/** 19. Tidur Awal — Radiant golden crescent moon nestled on a fluffy periwinkle cloud with Zzz stars */
export function TidurAwalArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-moon`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="52%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${uid}-cloud`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E0E7FF" />
          <stop offset="100%" stopColor="#A5B4FC" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="56" rx="19" ry="3" fill={INK} opacity="0.16" />

      {/* Radiant golden crescent moon */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 33 10 C 21.5 10.5 13 19.5 13.5 31 C 14 42.5 23.5 51 35 50.5 C 42 50.2 48 46.5 51.5 41 C 42.5 43.2 33 37.5 31.5 28.5 C 30.2 21 34 14 39.5 11 C 37.5 10.2 35.2 9.9 33 10 Z"
          fill={`url(#${uid}-moon)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 19.5 24 C 20 19.5 23 16 26.5 15" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
      </g>

      {/* Fluffy dreamy pillow cloud cradling bottom */}
      <path
        d="M 18 52 C 13 52 10 48.5 11.5 44 C 12.5 40.5 16 38.8 19.5 39.8 C 22 35.5 28.5 35 32 38.5 C 35.5 35.2 42 36.2 44 40.8 C 47.8 40.2 51.5 43.2 51 47.2 C 50.5 50.5 47.5 52 43.5 52 Z"
        fill={`url(#${uid}-cloud)`}
        stroke={INK}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M 20 47.8 Q 31 45.8 43 47.8" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.9" />

      {/* Twinkling bedtime stars */}
      <CharmStar cx={47} cy={17} r={5} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={53} cy={29} r={3.6} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 20. Bangun Pagi — Cute chubby sunrise-coral & gold twin-bell alarm clock with dawn rays */
export function BangunPagiArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-body`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="52%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#BE123C" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57" rx="16" ry="3" fill={INK} opacity="0.16" />

      {/* Little feet */}
      <path d="M 20 50 L 16 55.5 M 44 50 L 48 55.5" stroke={INK} strokeWidth="4" strokeLinecap="round" />

      {/* Twin golden alarm bells */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <circle cx="17" cy="18.5" r="7" fill="#FFD426" stroke={INK} strokeWidth="2.3" />
        <circle cx="47" cy="18.5" r="7" fill="#FFD426" stroke={INK} strokeWidth="2.3" />
        <path d="M 10 13 Q 13 9 18 9 M 54 13 Q 51 9 46 9" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Plump sunrise-coral clock body */}
      <circle cx="32" cy="35.5" r="18.5" fill={`url(#${uid}-body)`} stroke={INK} strokeWidth="2.5" />
      <circle cx="32" cy="35.5" r="13.5" fill="#FFFDF5" stroke={INK} strokeWidth="2" />

      {/* Clock hands pointing to crisp morning 6:00 / 7:00 */}
      <path d="M 32 26.5 L 32 35.5 L 38.5 39" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="35.5" r="2.4" fill="#F43F5E" stroke={INK} strokeWidth="1.4" />
      <circle cx="32" cy="24.5" r="1.2" fill="#F59E0B" />
      <circle cx="43" cy="35.5" r="1.2" fill="#F59E0B" />
      <circle cx="21" cy="35.5" r="1.2" fill="#F59E0B" />
      <circle cx="32" cy="46.5" r="1.2" fill="#F59E0B" />

      <CharmStar cx={32} cy={10} r={4.6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={54} cy={46} r={3.6} fill="#FEF08A" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 21. Tidur Siang — Fluffy dreamy lavender cloud pillow with golden nightcap & calm stars */
export function TidurSiangArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-pillow`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EDE9FE" />
          <stop offset="52%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="55.5" rx="20" ry="3.2" fill={INK} opacity="0.16" />

      {/* Plump puffy marshmallow pillow */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path
          d="M 11 26 C 18 22 46 22 53 26 C 56 32 56 42 53 48 C 46 52 18 52 11 48 C 8 42 8 32 11 26 Z"
          fill={`url(#${uid}-pillow)`}
          stroke={INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M 16 28.5 Q 32 26 47 28.5" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.82" />

        {/* Cute golden stitched crescent & dimples on pillow */}
        <path d="M 27 33.5 A 5.5 5.5 0 1 0 34 40.5 A 4.2 4.2 0 1 1 27 33.5 Z" fill="#FFD426" stroke={INK} strokeWidth="1.5" />
        <circle cx="42" cy="36" r="2.2" fill="#FEF08A" />
      </g>

      {/* Floating playful golden Zzz sparkles */}
      <path d="M 38 11 L 46 11 L 38 18 L 46 18" fill="none" stroke="#FFD426" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <CharmStar cx={15} cy={15} r={4.6} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={53} cy={16} r={3.6} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 22. Tanpa HP — Midnight-indigo smartphone peacefully tucked in a glowing moon sleep-mode aura */
export function TanpaHpArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-phone`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#312E81" />
          <stop offset="55%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="34" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57" rx="14" ry="3" fill={INK} opacity="0.16" />

      {/* Sleek midnight smartphone in sleep mode */}
      <rect x="17.5" y="11" width="29" height="44" rx="7" fill={`url(#${uid}-phone)`} stroke={INK} strokeWidth="2.4" />
      <rect x="21" y="16.5" width="22" height="31" rx="3.5" fill="#1E293B" stroke="#6366F1" strokeWidth="1.4" />
      {/* Speaker pill & bottom indicator */}
      <line x1="28" y1="13.8" x2="36" y2="13.8" stroke="#93D2FF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="32" cy="51.2" r="1.6" fill="#93D2FF" />

      {/* Glowing golden Do-Not-Disturb crescent moon right on screen */}
      <path
        d="M 31 24.5 A 7.5 7.5 0 1 0 38.5 35 A 5.8 5.8 0 1 1 31 24.5 Z"
        fill="#FFD426"
        stroke={INK}
        strokeWidth="1.6"
        className={animated ? 'orias-avframe-twinkle' : undefined}
      />

      {/* Glowing emerald-blue peaceful shield badge on corner */}
      <circle cx="46.5" cy="18" r="7.5" fill="#38BDF8" stroke={INK} strokeWidth="2.1" />
      <path d="M 43.2 15.5 L 49.5 15.5 L 43.2 20.5 L 49.5 20.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <CharmStar cx={11} cy={22} r={4.4} fill="#FFD426" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}

/** 23. Tidur Nyenyak — Enchanted indigo-gold starlight dreamcatcher with hanging cyan & gold feathers */
export function KualitasTidurArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-hoop`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="32" r="26" fill={`url(#${uid}-aura)`} />

      {/* Enchanted web & golden dreamcatcher ring */}
      <circle cx="32" cy="24" r="15.5" fill="#1E1B4B" fillOpacity="0.22" stroke={`url(#${uid}-hoop)`} strokeWidth="4.2" />
      <circle cx="32" cy="24" r="15.5" fill="none" stroke={INK} strokeWidth="2" />
      <polygon points="32,11 43,24 32,37 21,24" fill="none" stroke="#93D2FF" strokeWidth="1.6" />
      <polygon points="22.5,14.5 41.5,14.5 41.5,33.5 22.5,33.5" fill="none" stroke="#C4B5FD" strokeWidth="1.4" opacity="0.8" />
      <CharmStar cx={32} cy={24} r={5.4} fill="#FFD426" stroke={INK} strokeWidth={1.3} className={animated ? 'orias-avframe-twinkle' : undefined} />

      {/* Hanging glowing feathers */}
      <g className={animated ? 'orias-avframe-float' : undefined}>
        <path d="M 21 37 C 17 44 16 49 19.5 53 C 22.5 49 23 44 21 37 Z" fill="#38BDF8" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M 32 39.5 C 28 47 28 53 32 57 C 36 53 36 47 32 39.5 Z" fill="#FFD426" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d="M 43 37 C 41 44 41.5 49 44.5 53 C 48 49 47 44 43 37 Z" fill="#A78BFA" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      </g>

      <CharmStar cx={12} cy={14} r={4} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
      <CharmStar cx={52} cy={15} r={4} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
    </>
  );
}

/** 24. Jadwal Tidur — Ornate royal-violet & gold celestial pocket watch with moon-star dial */
export function JadwalTidurArt({ uid, animated }: HabitArtProps): ReactNode {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id={`${uid}-dial`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#3B159E" />
          <stop offset="100%" stopColor="#140933" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="35" r="26" fill={`url(#${uid}-aura)`} />
      <ellipse cx="32" cy="57" rx="16" ry="3" fill={INK} opacity="0.16" />

      {/* Top pocket watch crown & loop */}
      <circle cx="32" cy="11.5" r="4.5" fill="none" stroke="#FFD426" strokeWidth="3.2" />
      <circle cx="32" cy="11.5" r="4.5" fill="none" stroke={INK} strokeWidth="1.6" />
      <rect x="28" y="13.5" width="8" height="5" rx="2" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2" />

      {/* Golden pocket watch case + midnight starry face */}
      <circle cx="32" cy="36.5" r="19" fill={`url(#${uid}-gold)`} stroke={INK} strokeWidth="2.5" />
      <circle cx="32" cy="36.5" r="14.2" fill={`url(#${uid}-dial)`} stroke={INK} strokeWidth="2" />

      {/* Mini crescent moon + golden hands showing 10:00 PM bedtime */}
      <path d="M 34 27.5 A 4 4 0 1 0 38.5 32 A 3 3 0 1 1 34 27.5 Z" fill="#93D2FF" />
      <path d="M 26 32 L 32 36.5 L 32 27.5" fill="none" stroke="#FFD426" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="36.5" r="2.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />

      <CharmStar cx={13} cy={18} r={4.4} fill="#FFD426" className={animated ? 'orias-avframe-twinkle' : undefined} />
      <CharmStar cx={52} cy={49} r={3.8} fill="#93D2FF" className={animated ? 'orias-avframe-twinkle-alt' : undefined} />
    </>
  );
}
