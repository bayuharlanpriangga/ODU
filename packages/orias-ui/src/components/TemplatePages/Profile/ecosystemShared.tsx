import type { ReactNode } from 'react';
import type { OriasBadgeTone } from '../../AvatarTag/Badge/OriasBadge';
import { OriasAnimatedIcon, type IconStyleVariant } from '../../Icons/UIIcons/OriasIcon';
import type {
  OriasProfileAccountingStats,
  OriasProfileCadenceStat,
  OriasProfileMetaphysicsStats,
  OriasProfileProgrammingStats,
  OriasProfileQuest,
} from '../../../lib/utils/TemplatePages/profileEcosystem';

export type OriasProfileEcosystemAccent = 'amethyst' | 'ice' | 'citrine' | 'emerald';
export type OriasProfileEcosystemKind = 'habit-tracker' | 'programming' | 'akuntansi' | 'metafisika';

export interface OriasProfileEcosystemMetric {
  label: string;
  value: string;
}

export interface OriasProfileEcosystemApp {
  id: string;
  /** Optional explicit ecosystem card kind (auto-detected from structured stats or `id` when omitted) */
  kind?: OriasProfileEcosystemKind;
  /** Short app name shown in tooltip on hover and on the Arcane Tablet header */
  name: string;
  /** Orias icon ID (used when no custom `logo` or `logoSrc` is provided) */
  iconId?: string;
  /** Optional custom React logo node (e.g. inline SVG web logo) */
  logo?: ReactNode;
  /** Optional image URL for the web app logo */
  logoSrc?: string;
  /** Optional signature aura color for this ecosystem */
  accent?: OriasProfileEcosystemAccent;
  /** Total EXP contributed by this web app toward the user's unified account Level */
  exp?: number;
  /** Optional short header badge (e.g. '148 Quest Selesai') */
  badge?: string;
  /** Optional URL to visit the web app */
  href?: string;
  /**
   * Optional Daily / Weekly / Monthly cadence streak cards (ideal for Habit Tracker).
   * Each card shows total habits created, current streak, and all-time best record.
   */
  cadenceStats?: readonly OriasProfileCadenceStat[];
  /** Optional structured Programming ecosystem stats (Topics, Modules, Tracks, Streaks) */
  programming?: OriasProfileProgrammingStats;
  /** Optional structured Accounting ecosystem stats (Months Logged, Discipline, Ledger Health, Streaks) */
  accounting?: OriasProfileAccountingStats;
  /** Key numeric metrics (fallback or summary metrics used across ecosystems) */
  metrics?: readonly OriasProfileEcosystemMetric[];
  /**
   * Optional unified 6-system Metaphysics blueprint stats
   * (Astrology Inner + AC, Human Design Type/Profile/Channels, Numerology Self Number,
   * BaZi Four Pillars + Ten Gods, Zi Wei Dou Shu 12 Palaces, and Tzolkin Kin).
   */
  metaphysics?: OriasProfileMetaphysicsStats;
  /** Optional active quests currently taken (expired quests vanish automatically; section hides if empty) */
  quests?: readonly OriasProfileQuest[];
  /** Optional label above the active quests block (default `'Quest Aktif'`) */
  questsHeading?: string;
  /** Optional app-specific milestone tags */
  tags?: readonly string[];
}

export interface AuraPalette {
  primary: string;
  secondary: string;
  softGlow: string;
  frameOuter: string;
  frameInner: string;
  cornerStroke: string;
  barGradient: string;
  badgeTone: OriasBadgeTone;
  iconVariant: IconStyleVariant;
  leadText: string;
}

export const ACCENT_CYCLE: readonly OriasProfileEcosystemAccent[] = [
  'amethyst',
  'ice',
  'citrine',
  'emerald',
];

export const AURA_MAP: Record<OriasProfileEcosystemAccent, AuraPalette> = {
  amethyst: {
    primary: '#6F44EB',
    secondary: '#93D2FF',
    softGlow: 'rgba(111, 68, 235, 0.34)',
    frameOuter: 'rgba(111, 68, 235, 0.34)',
    frameInner: 'rgba(111, 68, 235, 0.22)',
    cornerStroke: '#6F44EB',
    barGradient: 'linear-gradient(90deg, #5227CC 0%, #49A6F2 65%, #FFD426 100%)',
    badgeTone: 'amethyst',
    iconVariant: 'duotone-purple',
    leadText: '#5227CC',
  },
  ice: {
    primary: '#1E88E5',
    secondary: '#93D2FF',
    softGlow: 'rgba(73, 166, 242, 0.38)',
    frameOuter: 'rgba(47, 149, 232, 0.36)',
    frameInner: 'rgba(47, 149, 232, 0.22)',
    cornerStroke: '#1E88E5',
    barGradient: 'linear-gradient(90deg, #1E88E5 0%, #7C5CFF 65%, #FFD426 100%)',
    badgeTone: 'ice',
    iconVariant: 'duotone-ice',
    leadText: '#0B63B8',
  },
  citrine: {
    primary: '#D97706',
    secondary: '#FFD426',
    softGlow: 'rgba(255, 212, 38, 0.44)',
    frameOuter: 'rgba(217, 119, 6, 0.34)',
    frameInner: 'rgba(234, 179, 8, 0.26)',
    cornerStroke: '#D97706',
    barGradient: 'linear-gradient(90deg, #D97706 0%, #FFD426 52%, #6F44EB 100%)',
    badgeTone: 'citrine',
    iconVariant: 'citrine-accent',
    leadText: '#B45309',
  },
  emerald: {
    primary: '#059669',
    secondary: '#6EE7B7',
    softGlow: 'rgba(16, 185, 129, 0.36)',
    frameOuter: 'rgba(5, 150, 105, 0.34)',
    frameInner: 'rgba(16, 185, 129, 0.24)',
    cornerStroke: '#059669',
    barGradient: 'linear-gradient(90deg, #059669 0%, #49A6F2 65%, #FFD426 100%)',
    badgeTone: 'emerald',
    iconVariant: 'duotone-ice',
    leadText: '#047857',
  },
};

export function Star4Svg({
  size = 12,
  color = '#FFD426',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8 0.6L9.75 6.25L15.4 8L9.75 9.75L8 15.4L6.25 9.75L0.6 8L6.25 6.25L8 0.6Z"
        fill={color}
      />
    </svg>
  );
}

export function ArcaneCornerBracket({
  position,
  stroke,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  stroke: string;
}) {
  const posClass =
    position === 'tl'
      ? 'top-2 left-2'
      : position === 'tr'
        ? 'top-2 right-2 -scale-x-100'
        : position === 'bl'
          ? 'bottom-2 left-2 -scale-y-100'
          : 'bottom-2 right-2 -scale-x-100 -scale-y-100';

  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posClass} z-10`}
    >
      <path d="M2 24V12C2 6.477 6.477 2 12 2H24" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.5 19V11.5C6.5 8.739 8.739 6.5 11.5 6.5H19" stroke={stroke} strokeOpacity="0.32" strokeWidth="1" strokeLinecap="round" />
      <path d="M8.5 4.2L9.4 7.1L12.3 8L9.4 8.9L8.5 11.8L7.6 8.9L4.7 8L7.6 7.1L8.5 4.2Z" fill="#FFD426" stroke={stroke} strokeOpacity="0.45" strokeWidth="0.5" />
      <circle cx="27.5" cy="2" r="1.4" fill={stroke} fillOpacity="0.55" />
      <circle cx="2" cy="27.5" r="1.4" fill={stroke} fillOpacity="0.55" />
    </svg>
  );
}

export function renderBorderlessAppLogo(
  app: OriasProfileEcosystemApp,
  aura: AuraPalette,
  size: 'dock' | 'header'
): ReactNode {
  if (app.logo) {
    return (
      <span className={size === 'dock' ? 'inline-flex items-center justify-center w-9 h-9' : 'inline-flex items-center justify-center w-6 h-6'}>
        {app.logo}
      </span>
    );
  }
  if (app.logoSrc) {
    return (
      <img
        src={app.logoSrc}
        alt={app.name}
        className={
          size === 'dock'
            ? 'w-9 h-9 rounded-[10px] object-contain drop-shadow-xs'
            : 'w-6 h-6 rounded-[6px] object-contain'
        }
      />
    );
  }
  return (
    <OriasAnimatedIcon
      iconId={app.iconId ?? 'spark-prism'}
      size={size === 'dock' ? 29 : 21}
      variant={aura.iconVariant}
      compact
    />
  );
}
