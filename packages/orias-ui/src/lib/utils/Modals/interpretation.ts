import { type ReactNode } from 'react';

export type OriasInterpretationTone =
  | 'prism'
  | 'gold'
  | 'emerald'
  | 'rose'
  | 'indigo'
  | 'sky';

export interface OriasInterpretationTonePalette {
  /** Primary accent ink / stroke */
  accent: string;
  /** Secondary highlight color for dual-tone energy arcs */
  secondary: string;
  /** Luminous bolt core color */
  boltCore: string;
  /** Soft pastel halo glow */
  glow: string;
  /** Outer glass frame border */
  border: string;
  /** Inner arched pane tint wash */
  wash: string;
  /** Soft badge background */
  badgeBg: string;
  /** Soft badge border */
  badgeBorder: string;
  /** Badge text color */
  badgeText: string;
  /** Screen-edge aura gradient stop */
  edgeA: string;
  edgeB: string;
}

export const INTERPRETATION_TONE_PALETTES: Record<
  OriasInterpretationTone,
  OriasInterpretationTonePalette
> = {
  prism: {
    accent: '#5227CC',
    secondary: '#49A6F2',
    boltCore: '#FFF8CC',
    glow: 'rgba(124, 90, 240, 0.32)',
    border: '#CFC0F8',
    wash: 'linear-gradient(165deg, rgba(255,255,255,0.97) 0%, rgba(247,243,255,0.95) 48%, rgba(238,248,255,0.95) 100%)',
    badgeBg: '#F4F0FF',
    badgeBorder: '#DDD1FA',
    badgeText: '#5227CC',
    edgeA: 'rgba(124, 90, 240, 0.42)',
    edgeB: 'rgba(73, 166, 242, 0.38)',
  },
  gold: {
    accent: '#B45309',
    secondary: '#FFD426',
    boltCore: '#FFFDF0',
    glow: 'rgba(245, 184, 0, 0.34)',
    border: '#F2D584',
    wash: 'linear-gradient(165deg, rgba(255,255,255,0.97) 0%, rgba(255,251,235,0.95) 52%, rgba(254,243,199,0.78) 100%)',
    badgeBg: '#FFFBEB',
    badgeBorder: '#FDE68A',
    badgeText: '#92400E',
    edgeA: 'rgba(255, 212, 38, 0.46)',
    edgeB: 'rgba(245, 158, 11, 0.34)',
  },
  emerald: {
    accent: '#0F766E',
    secondary: '#34D399',
    boltCore: '#F0FDF9',
    glow: 'rgba(16, 185, 129, 0.30)',
    border: '#A7E8D6',
    wash: 'linear-gradient(165deg, rgba(255,255,255,0.97) 0%, rgba(236,253,245,0.94) 54%, rgba(224,247,242,0.90) 100%)',
    badgeBg: '#ECFDF5',
    badgeBorder: '#A7F3D0',
    badgeText: '#065F46',
    edgeA: 'rgba(52, 211, 153, 0.42)',
    edgeB: 'rgba(14, 165, 233, 0.32)',
  },
  rose: {
    accent: '#BE185D',
    secondary: '#FB7185',
    boltCore: '#FFF5F7',
    glow: 'rgba(225, 29, 72, 0.28)',
    border: '#F6BDD0',
    wash: 'linear-gradient(165deg, rgba(255,255,255,0.97) 0%, rgba(255,241,245,0.95) 52%, rgba(254,226,232,0.82) 100%)',
    badgeBg: '#FFF1F2',
    badgeBorder: '#FECDD3',
    badgeText: '#9F1239',
    edgeA: 'rgba(244, 63, 94, 0.38)',
    edgeB: 'rgba(168, 85, 247, 0.32)',
  },
  indigo: {
    accent: '#3730A3',
    secondary: '#818CF8',
    boltCore: '#F5F7FF',
    glow: 'rgba(79, 70, 229, 0.32)',
    border: '#C7CDF9',
    wash: 'linear-gradient(165deg, rgba(255,255,255,0.97) 0%, rgba(238,242,255,0.95) 52%, rgba(243,238,255,0.92) 100%)',
    badgeBg: '#EEF2FF',
    badgeBorder: '#C7D2FE',
    badgeText: '#3730A3',
    edgeA: 'rgba(99, 102, 241, 0.42)',
    edgeB: 'rgba(147, 51, 234, 0.34)',
  },
  sky: {
    accent: '#0369A1',
    secondary: '#38BDF8',
    boltCore: '#F0F9FF',
    glow: 'rgba(56, 189, 248, 0.32)',
    border: '#BAE0FA',
    wash: 'linear-gradient(165deg, rgba(255,255,255,0.97) 0%, rgba(240,249,255,0.95) 52%, rgba(224,242,254,0.88) 100%)',
    badgeBg: '#F0F9FF',
    badgeBorder: '#BAE6FD',
    badgeText: '#075985',
    edgeA: 'rgba(56, 189, 248, 0.44)',
    edgeB: 'rgba(124, 90, 240, 0.32)',
  },
};

export interface OriasInterpretationSection {
  /** Short section eyebrow label, e.g. `'Esensi'`, `'Cahaya & Potensi'`, `'Tantangan & Saran'` */
  label: string;
  content: ReactNode;
}

export interface OriasInterpretationItem {
  id: string;
  /** Main title shown on the Scrying Prism pane, e.g. `'Sun Conjunction Venus'` */
  title: string;
  /** Optional subtitle / placement detail, e.g. `'Aries 28° · House 10 · Orb 1.4°'` */
  subtitle?: string;
  /** Optional tiny mono eyebrow above the title, e.g. `'Major Aspect · Harmonious'` */
  eyebrow?: string;
  /** Optional trailing pill badge, e.g. `'Orb 1.4°'` */
  badge?: string;
  /** Optional custom icon / sigil rendered in the top prism medallion */
  icon?: ReactNode;
  /** Palette tint for the energy bolt, screen aura, and prism glass (default `'prism'`) */
  tone?: OriasInterpretationTone;
  /** Optional short scannable keyword chips */
  keywords?: readonly string[];
  /** Optional concise lead summary paragraph */
  summary?: ReactNode;
  /** Optional structured reading sections (e.g. Esensi / Potensi / Saran) */
  sections?: readonly OriasInterpretationSection[];
  /** Optional custom freeform body content */
  content?: ReactNode;
  /** Optional subtle takeaway / tip note at the bottom of the pane */
  note?: ReactNode;
}

export interface OriasInterpretationPoint {
  x: number;
  y: number;
}

export interface OriasEnergyBoltGeometry {
  /** Main jagged-curved magical lightning ribbon SVG path */
  mainPath: string;
  /** Secondary delicate branching filament SVG path */
  branchPath: string;
  /** Impact starburst spark coordinates around the target point */
  sparks: readonly {
    x: number;
    y: number;
    angleDeg: number;
    size: number;
    delayMs: number;
  }[];
}

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Generates a deterministic curved energy bolt + branching filament
 * between the lantern trigger point and the clicked target point.
 */
export function buildEnergyBoltGeometry(
  from: OriasInterpretationPoint,
  to: OriasInterpretationPoint,
  seed = 1
): OriasEnergyBoltGeometry {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);

  const safeDist = dist < 1 ? 1 : dist;
  const nx = -dy / safeDist;
  const ny = dx / safeDist;

  // Bow outward gently so even vertical/horizontal bolts feel like living arcs
  const bowSide = pseudoRandom(seed + 0.3) > 0.5 ? 1 : -1;
  const bowAmp = Math.min(68, Math.max(18, safeDist * 0.14)) * bowSide;
  const segments = Math.min(9, Math.max(5, Math.round(safeDist / 85)));

  const pts: OriasInterpretationPoint[] = [{ x: from.x, y: from.y }];
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const envelope = Math.sin(t * Math.PI);
    const jitter = (pseudoRandom(seed + i * 3.17) - 0.5) * Math.min(46, Math.max(14, safeDist * 0.08));
    const offset = bowAmp * envelope + jitter * envelope;
    pts.push({
      x: from.x + dx * t + nx * offset,
      y: from.y + dy * t + ny * offset,
    });
  }
  pts.push({ x: to.x, y: to.y });

  const mainPath = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  // Secondary delicate crystal branch diverging near mid-bolt
  const forkIdx = Math.max(1, Math.min(pts.length - 2, Math.floor(pts.length * 0.55)));
  const forkStart = pts[forkIdx];
  const branchDir = bowSide * -1;
  const branchMid: OriasInterpretationPoint = {
    x: forkStart.x + dx * 0.14 + nx * branchDir * (22 + pseudoRandom(seed + 19) * 18),
    y: forkStart.y + dy * 0.14 + ny * branchDir * (22 + pseudoRandom(seed + 23) * 18),
  };
  const branchEnd: OriasInterpretationPoint = {
    x: branchMid.x + dx * 0.16 + nx * branchDir * (14 + pseudoRandom(seed + 29) * 20),
    y: branchMid.y + dy * 0.16 + ny * branchDir * (14 + pseudoRandom(seed + 31) * 20),
  };
  const branchPath = `M ${forkStart.x.toFixed(1)} ${forkStart.y.toFixed(1)} L ${branchMid.x.toFixed(1)} ${branchMid.y.toFixed(1)} L ${branchEnd.x.toFixed(1)} ${branchEnd.y.toFixed(1)}`;

  const sparkCount = 8;
  const sparks = Array.from({ length: sparkCount }, (_, idx) => {
    const angleDeg = idx * (360 / sparkCount) + (pseudoRandom(seed + idx * 7.1) - 0.5) * 18;
    const rad = (angleDeg * Math.PI) / 180;
    const radius = 26 + pseudoRandom(seed + idx * 11.3) * 28;
    return {
      x: to.x + Math.cos(rad) * radius,
      y: to.y + Math.sin(rad) * radius,
      angleDeg,
      size: 4 + pseudoRandom(seed + idx * 5.7) * 4.2,
      delayMs: Math.round(idx * 16),
    };
  });

  return { mainPath, branchPath, sparks };
}

export interface OriasFractalBoltSegment {
  points: readonly OriasInterpretationPoint[];
  /** 0 = primary trunk, 1 = major fork, 2 = micro crackle branch */
  depth: number;
}

/**
 * Midpoint-displacement recursive fractal lightning generator for high-intensity
 * multi-branch energy bolts on Canvas. Deterministic per `seed`.
 */
export function buildFractalLightningSegments(
  from: OriasInterpretationPoint,
  to: OriasInterpretationPoint,
  seed: number,
  options?: {
    generations?: number;
    displaceRatio?: number;
    branchChance?: number;
  }
): OriasFractalBoltSegment[] {
  const generations = options?.generations ?? 4;
  const displaceRatio = options?.displaceRatio ?? 0.22;
  const branchChance = options?.branchChance ?? 0.55;

  const totalDist = Math.max(1, Math.hypot(to.x - from.x, to.y - from.y));
  let rngTick = seed * 13.37 + 1.1;
  const nextRand = () => {
    rngTick += 1.6180339;
    return pseudoRandom(rngTick);
  };

  const subdivide = (
    a: OriasInterpretationPoint,
    b: OriasInterpretationPoint,
    maxDisp: number,
    gen: number
  ): OriasInterpretationPoint[] => {
    if (gen <= 0) return [a, b];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.max(1, Math.hypot(dx, dy));
    const nx = -dy / len;
    const ny = dx / len;
    const offset = (nextRand() - 0.5) * 2 * maxDisp;
    const mid: OriasInterpretationPoint = {
      x: (a.x + b.x) * 0.5 + nx * offset,
      y: (a.y + b.y) * 0.5 + ny * offset,
    };
    const left = subdivide(a, mid, maxDisp * 0.54, gen - 1);
    const right = subdivide(mid, b, maxDisp * 0.54, gen - 1);
    return [...left.slice(0, -1), ...right];
  };

  const trunkPts = subdivide(from, to, Math.min(92, totalDist * displaceRatio), generations);
  const segments: OriasFractalBoltSegment[] = [{ points: trunkPts, depth: 0 }];

  const baseAngle = Math.atan2(to.y - from.y, to.x - from.x);

  // Spawn jagged major forks along the middle 70% of the trunk
  for (let i = 2; i < trunkPts.length - 2; i += 2) {
    if (nextRand() > branchChance) continue;
    const start = trunkPts[i];
    const side = nextRand() > 0.5 ? 1 : -1;
    const forkAngle = baseAngle + side * (0.34 + nextRand() * 0.58);
    const forkLen = totalDist * (0.14 + nextRand() * 0.18);
    const forkEnd: OriasInterpretationPoint = {
      x: start.x + Math.cos(forkAngle) * forkLen,
      y: start.y + Math.sin(forkAngle) * forkLen,
    };
    const forkPts = subdivide(start, forkEnd, forkLen * 0.24, Math.max(2, generations - 2));
    segments.push({ points: forkPts, depth: 1 });

    // Recursive micro-branch off the fork
    if (forkPts.length >= 3 && nextRand() < 0.65) {
      const subStart = forkPts[Math.floor(forkPts.length / 2)];
      const subAngle = forkAngle + (nextRand() > 0.5 ? 1 : -1) * (0.38 + nextRand() * 0.45);
      const subLen = forkLen * (0.42 + nextRand() * 0.25);
      const subEnd: OriasInterpretationPoint = {
        x: subStart.x + Math.cos(subAngle) * subLen,
        y: subStart.y + Math.sin(subAngle) * subLen,
      };
      const subPts = subdivide(subStart, subEnd, subLen * 0.22, 2);
      segments.push({ points: subPts, depth: 2 });
    }
  }

  return segments;
}

/**
 * Safely wraps Prev / Next interpretation index navigation.
 */
export function resolveNextInterpretationIndex(
  currentIndex: number,
  total: number,
  delta: number
): number {
  if (total <= 0) return -1;
  if (currentIndex < 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}
