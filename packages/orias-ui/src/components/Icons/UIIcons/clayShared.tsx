import type { ReactNode } from 'react';
import type { IconStyleVariant } from './OriasIcon';

export interface ClayIconCtx {
  uid: string;
  active: boolean;
  variant: IconStyleVariant;
  animKey: string;
}

export type ClayIconFn = (ctx: ClayIconCtx) => ReactNode;

interface ClayStopSet {
  hi: string;
  mid: string;
  lo: string;
  bounce: string;
  base: string;
}

interface ClayMaterialSet {
  /** Primary signature Orias material (Idle: Amethyst Purple, Active: Glacial Ice Sapphire) */
  primary: ClayStopSet;
  /** Secondary complementary material (Idle: Glacial Ice, Active: Amethyst Purple) */
  secondary: ClayStopSet;
  /** Warm radiant Citrine Gold accent clay */
  gold: ClayStopSet;
  /** Soft rose-coral clay for warm semantic highlights */
  coral: ClayStopSet;
  /** Fresh mint-emerald clay */
  mint: ClayStopSet;
  /** Warm apricot-amber clay */
  amber: ClayStopSet;
  /** Sculpted porcelain-cream 3D clay */
  cream: ClayStopSet;
  /** Soft lilac-lavender 3D clay */
  lavender: ClayStopSet;
  /** Ambient occlusion shadow tint */
  shadow: string;
  /** Cast shadow between overlapping clay parts */
  cast: string;
  /** Active luminous aura bloom tint */
  glow: string;
}

const AMETHYST_CLAY: ClayStopSet = {
  hi: '#E5D4FF',
  mid: '#844BFF',
  lo: '#4A18B8',
  bounce: '#C084FC',
  base: '#381094',
};

const ICE_CLAY: ClayStopSet = {
  hi: '#DFF6FF',
  mid: '#38AEFF',
  lo: '#0B5EC2',
  bounce: '#7DD3FC',
  base: '#07408F',
};

const GOLD_CLAY: ClayStopSet = {
  hi: '#FFF8C4',
  mid: '#FFD426',
  lo: '#D97706',
  bounce: '#FEF08A',
  base: '#B45309',
};

const CORAL_CLAY: ClayStopSet = {
  hi: '#FFD6E0',
  mid: '#FF5C8A',
  lo: '#BE1248',
  bounce: '#FDA4AF',
  base: '#8F0C36',
};

const MINT_CLAY: ClayStopSet = {
  hi: '#D1FAE5',
  mid: '#2DD49F',
  lo: '#047857',
  bounce: '#6EE7B7',
  base: '#065F46',
};

const AMBER_CLAY: ClayStopSet = {
  hi: '#FFEDD5',
  mid: '#FF9838',
  lo: '#C2410C',
  bounce: '#FDBA74',
  base: '#9A3412',
};

const CREAM_CLAY: ClayStopSet = {
  hi: '#FFFFFF',
  mid: '#EEF1FF',
  lo: '#BFC9EB',
  bounce: '#F5F7FF',
  base: '#9BA8D6',
};

const LAVENDER_CLAY: ClayStopSet = {
  hi: '#FAF7FF',
  mid: '#DCD0FF',
  lo: '#9F80F2',
  bounce: '#EDE6FF',
  base: '#7B58D8',
};

const ORIAS_PURPLE_IDLE_CLAY: ClayMaterialSet = {
  primary: AMETHYST_CLAY,
  secondary: ICE_CLAY,
  gold: GOLD_CLAY,
  coral: CORAL_CLAY,
  mint: MINT_CLAY,
  amber: AMBER_CLAY,
  cream: CREAM_CLAY,
  lavender: LAVENDER_CLAY,
  shadow: '#31157A',
  cast: '#2A106B',
  glow: '#7C3AED',
};

const ORIAS_ICE_ACTIVE_CLAY: ClayMaterialSet = {
  primary: ICE_CLAY,
  secondary: AMETHYST_CLAY,
  gold: GOLD_CLAY,
  coral: CORAL_CLAY,
  mint: MINT_CLAY,
  amber: AMBER_CLAY,
  cream: {
    hi: '#FFFFFF',
    mid: '#EAF5FF',
    lo: '#B0D4F2',
    bounce: '#F2FAFF',
    base: '#8BB8E0',
  },
  lavender: {
    hi: '#F5FAFF',
    mid: '#CBE7FF',
    lo: '#6EB5F7',
    bounce: '#E3F2FF',
    base: '#4C93DF',
  },
  shadow: '#0E3B78',
  cast: '#0B3066',
  glow: '#38BDF8',
};

const ORIAS_CITRINE_CLAY: ClayMaterialSet = {
  ...ORIAS_PURPLE_IDLE_CLAY,
  primary: GOLD_CLAY,
  secondary: AMETHYST_CLAY,
  gold: AMETHYST_CLAY,
  shadow: '#78350F',
  cast: '#6B2C0A',
  glow: '#FACC15',
};

const MONO_CLAY: ClayMaterialSet = {
  primary: { hi: '#E2E8F0', mid: '#64748B', lo: '#334155', bounce: '#94A3B8', base: '#1E293B' },
  secondary: { hi: '#F1F5F9', mid: '#94A3B8', lo: '#475569', bounce: '#CBD5E1', base: '#334155' },
  gold: { hi: '#FFFFFF', mid: '#CBD5E1', lo: '#64748B', bounce: '#E2E8F0', base: '#475569' },
  coral: { hi: '#E2E8F0', mid: '#78859A', lo: '#3B4558', bounce: '#B4C0D2', base: '#273040' },
  mint: { hi: '#E2E8F0', mid: '#8494A7', lo: '#475569', bounce: '#C4D0DF', base: '#334155' },
  amber: { hi: '#F1F5F9', mid: '#94A3B8', lo: '#475569', bounce: '#CBD5E1', base: '#334155' },
  cream: { hi: '#FFFFFF', mid: '#F1F5F9', lo: '#CBD5E1', bounce: '#F8FAFC', base: '#94A3B8' },
  lavender: { hi: '#F8FAFC', mid: '#E2E8F0', lo: '#94A3B8', bounce: '#F1F5F9', base: '#64748B' },
  shadow: '#1E293B',
  cast: '#0F172A',
  glow: '#94A3B8',
};

function getClayMaterials(
  variant: IconStyleVariant,
  active: boolean
): ClayMaterialSet {
  if (variant === 'mono') return MONO_CLAY;
  if (variant === 'citrine-accent') return ORIAS_CITRINE_CLAY;
  if (variant === 'duotone-ice') {
    // Explicit ice variant (used for active items in OriasSideNavigation / controls)
    return ORIAS_ICE_ACTIVE_CLAY;
  }
  // Default ('duotone-purple' / 'inverse'):
  // Idle = signature Orias Amethyst Purple clay; Active = luminous Glacial Ice + Gold clay!
  return active ? ORIAS_ICE_ACTIVE_CLAY : ORIAS_PURPLE_IDLE_CLAY;
}

function ClayVolumeGrad({ id, s }: { id: string; s: ClayStopSet }) {
  return (
    <>
      <radialGradient id={id} cx="28%" cy="20%" r="82%" fx="24%" fy="16%">
        <stop offset="0%" stopColor={s.hi} />
        <stop offset="44%" stopColor={s.mid} />
        <stop offset="84%" stopColor={s.lo} />
        <stop offset="100%" stopColor={s.bounce} />
      </radialGradient>
      <linearGradient id={`${id}-base`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={s.lo} />
        <stop offset="100%" stopColor={s.base} />
      </linearGradient>
    </>
  );
}

/**
 * Orias 3.5 Ultra-HD Tactile Clay + Frosted Glass 3D Material Studio.
 * Provides volumetric clay gradients, deeper 3D extruded base gradients (`-base`),
 * directional satin bevel rim strokes (`-rim`), frosted acrylic glass (`-glass`),
 * and dual-layer studio ambient occlusion shadows.
 */
export function ClayDefs({
  uid,
  variant,
  active,
}: {
  uid: string;
  variant: IconStyleVariant;
  active: boolean;
}): ReactNode {
  const m = getClayMaterials(variant, active);

  return (
    <defs>
      {/* Semantic material aliases: primary (amethyst idle / ice active) & secondary */}
      <ClayVolumeGrad id={`${uid}-amethyst`} s={m.primary} />
      <ClayVolumeGrad id={`${uid}-ice`} s={m.secondary} />
      <ClayVolumeGrad id={`${uid}-gold`} s={m.gold} />
      <ClayVolumeGrad id={`${uid}-coral`} s={m.coral} />
      <ClayVolumeGrad id={`${uid}-mint`} s={m.mint} />
      <ClayVolumeGrad id={`${uid}-amber`} s={m.amber} />
      <ClayVolumeGrad id={`${uid}-cream`} s={m.cream} />
      <ClayVolumeGrad id={`${uid}-lavender`} s={m.lavender} />

      {/* Satin-gloss directional top-left bevel rim stroke */}
      <linearGradient id={`${uid}-rim`} x1="10%" y1="4%" x2="88%" y2="92%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
        <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
      </linearGradient>

      {/* Translucent frosted acrylic glass overlay (for pockets, lenses, windows) */}
      <linearGradient id={`${uid}-glass`} x1="8%" y1="4%" x2="92%" y2="96%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.86" />
        <stop offset="42%" stopColor="#F5F3FF" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.22" />
      </linearGradient>

      {/* Subtle violet-tinted frosted glass pocket */}
      <linearGradient id={`${uid}-glass-tint`} x1="12%" y1="6%" x2="88%" y2="94%">
        <stop offset="0%" stopColor={m.primary.hi} stopOpacity="0.84" />
        <stop offset="52%" stopColor={m.primary.mid} stopOpacity="0.72" />
        <stop offset="100%" stopColor={m.primary.lo} stopOpacity="0.82" />
      </linearGradient>

      {/* Glossy diagonal dome reflection */}
      <linearGradient id={`${uid}-dome`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>

      {/* Studio dual-tone ambient occlusion contact shadow */}
      <radialGradient id={`${uid}-ao`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={m.shadow} stopOpacity="0.28" />
        <stop offset="52%" stopColor={m.shadow} stopOpacity="0.13" />
        <stop offset="100%" stopColor={m.shadow} stopOpacity="0" />
      </radialGradient>

      {/* Radiant active halo bloom */}
      <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={m.glow} stopOpacity="0.38" />
        <stop offset="58%" stopColor={m.glow} stopOpacity="0.12" />
        <stop offset="100%" stopColor={m.glow} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** Dual-layer soft studio contact shadow grounding floating 3D clay icons */
export function ClayShadow({
  uid,
  cx = 32,
  cy = 57.5,
  rx = 20,
  ry = 4.2,
}: {
  uid: string;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
}): ReactNode {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${uid}-ao)`} />
      <ellipse
        cx={cx}
        cy={cy - 0.3}
        rx={rx * 0.56}
        ry={ry * 0.52}
        fill={`url(#${uid}-ao)`}
        opacity="0.75"
      />
    </g>
  );
}

/** Luminous halo bloom behind active Tactile Clay 3D icons */
export function ClayActiveAura({
  uid,
  active,
  cx = 32,
  cy = 32,
  r = 28.5,
}: {
  uid: string;
  active: boolean;
  cx?: number;
  cy?: number;
  r?: number;
}): ReactNode {
  if (!active) return null;
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill={`url(#${uid}-glow)`}
      className="orias-clay-aura-in"
    />
  );
}

/** Plump glossy 3D clay 4-point star sparkle (zero dark outline) */
export function ClaySpark({
  uid,
  cx,
  cy,
  r = 5.4,
  className,
}: {
  uid: string;
  cx: number;
  cy: number;
  r?: number;
  className?: string;
}): ReactNode {
  const inner = r * 0.36;
  const d = [
    `M ${cx} ${cy - r}`,
    `Q ${cx + inner * 0.45} ${cy - inner * 0.45} ${cx + r} ${cy}`,
    `Q ${cx + inner * 0.45} ${cy + inner * 0.45} ${cx} ${cy + r}`,
    `Q ${cx - inner * 0.45} ${cy + inner * 0.45} ${cx - r} ${cy}`,
    `Q ${cx - inner * 0.45} ${cy - inner * 0.45} ${cx} ${cy - r} Z`,
  ].join(' ');

  return (
    <g className={className}>
      <path d={d} fill={`url(#${uid}-gold-base)`} transform="translate(0 1)" opacity="0.45" />
      <path d={d} fill={`url(#${uid}-gold)`} stroke={`url(#${uid}-rim)`} strokeWidth="0.9" />
      <circle
        cx={cx - r * 0.14}
        cy={cy - r * 0.16}
        r={Math.max(0.9, r * 0.2)}
        fill="#FFFFFF"
        opacity="0.92"
      />
    </g>
  );
}
