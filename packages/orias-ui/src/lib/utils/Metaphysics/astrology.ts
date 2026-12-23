// ============================================================================
// Orias Birth Chart Astrology Math & Aspect Engine (Pure Utilities)
// Counter-clockwise ecliptic coordinates (AC at 9 o'clock), collision avoidance,
// 12-house cusp resolver & classical Ptolemaic aspect detector.
// ============================================================================

import {
  ORIAS_ASTROLOGY_SIGNS,
  type OriasAstrologyPlanetId,
  type OriasAstrologySignId,
} from '../../catalogs/Metaphysics/astrology';

export interface OriasBirthChartPlacement {
  /** Planet or celestial point ID from OriasAstrologyPlanetId */
  id: OriasAstrologyPlanetId;
  /** Ecliptic longitude in degrees [0, 360) where 0° = 0° Aries */
  longitude: number;
  /** Optional explicit house number (1-12); auto-computed from cusps if omitted */
  house?: number;
  /** Retrograde motion indicator */
  retrograde?: boolean;
}

export type OriasBirthChartAspectType =
  | 'conjunction'
  | 'sextile'
  | 'square'
  | 'trine'
  | 'opposition';

export interface OriasBirthChartAspect {
  id: string;
  from: OriasAstrologyPlanetId;
  to: OriasAstrologyPlanetId;
  type: OriasBirthChartAspectType;
  label: string;
  symbol: string;
  angle: number;
  orb: number;
  color: string;
  dashed: boolean;
}

export interface SignDegreePosition {
  signId: OriasAstrologySignId;
  signName: string;
  signIndex: number;
  degree: number;
  minutes: number;
  formatted: string;
}

export interface AspectDefinition {
  type: OriasBirthChartAspectType;
  label: string;
  symbol: string;
  targetAngle: number;
  maxOrb: number;
  color: string;
  dashed: boolean;
}

export const BIRTH_CHART_ASPECT_DEFINITIONS: readonly AspectDefinition[] = [
  {
    type: 'conjunction',
    label: 'Conjunction',
    symbol: '☌',
    targetAngle: 0,
    maxOrb: 7,
    color: '#E5B800',
    dashed: false,
  },
  {
    type: 'sextile',
    label: 'Sextile',
    symbol: '⚹',
    targetAngle: 60,
    maxOrb: 5,
    color: '#49A6F2',
    dashed: false,
  },
  {
    type: 'square',
    label: 'Square',
    symbol: '□',
    targetAngle: 90,
    maxOrb: 6,
    color: '#D94826',
    dashed: true,
  },
  {
    type: 'trine',
    label: 'Trine',
    symbol: '△',
    targetAngle: 120,
    maxOrb: 6,
    color: '#0F766E',
    dashed: false,
  },
  {
    type: 'opposition',
    label: 'Opposition',
    symbol: '☍',
    targetAngle: 180,
    maxOrb: 7,
    color: '#5227CC',
    dashed: true,
  },
] as const;

export function normalizeLongitude(deg: number): number {
  const mod = deg % 360;
  return mod < 0 ? mod + 360 : mod;
}

export function angularDistance(degA: number, degB: number): number {
  const diff = Math.abs(normalizeLongitude(degA) - normalizeLongitude(degB));
  return diff > 180 ? 360 - diff : diff;
}

/**
 * Converts an absolute ecliptic longitude [0, 360) into zodiac sign + degree/minutes.
 */
export function longitudeToSignDegree(longitude: number): SignDegreePosition {
  const norm = normalizeLongitude(longitude);
  const signIndex = Math.floor(norm / 30) % 12;
  const sign = ORIAS_ASTROLOGY_SIGNS[signIndex];
  const withinSign = norm - signIndex * 30;
  const degree = Math.floor(withinSign);
  const minutes = Math.round((withinSign - degree) * 60) % 60;
  const minPad = String(minutes).padStart(2, '0');

  return {
    signId: sign.id as OriasAstrologySignId,
    signName: sign.name,
    signIndex,
    degree,
    minutes,
    formatted: `${degree}°${minPad}' ${sign.name}`,
  };
}

/**
 * Converts an ecliptic longitude to Cartesian SVG point on a counter-clockwise wheel
 * where `ascendant` sits precisely at 9 o'clock (180° SVG angle).
 */
export function eclipticToWheelPoint(
  longitude: number,
  ascendant: number,
  cx: number,
  cy: number,
  radius: number
): { x: number; y: number; svgAngleDeg: number } {
  const svgAngleDeg = 180 - (normalizeLongitude(longitude) - normalizeLongitude(ascendant));
  const rad = (svgAngleDeg * Math.PI) / 180;
  return {
    x: cx + Math.cos(rad) * radius,
    y: cy + Math.sin(rad) * radius,
    svgAngleDeg,
  };
}

/**
 * Generates 12 Equal House cusps starting from the Ascendant.
 */
export function buildEqualHouseCusps(ascendant: number): number[] {
  const base = normalizeLongitude(ascendant);
  return Array.from({ length: 12 }, (_, idx) => normalizeLongitude(base + idx * 30));
}

/**
 * Resolves which house (1-12) a given longitude falls into.
 */
export function resolveHouseNumber(
  longitude: number,
  houseCusps: readonly number[]
): number {
  const lon = normalizeLongitude(longitude);
  for (let i = 0; i < 12; i++) {
    const start = normalizeLongitude(houseCusps[i] ?? i * 30);
    const end = normalizeLongitude(houseCusps[(i + 1) % 12] ?? ((i + 1) % 12) * 30);
    if (start < end) {
      if (lon >= start && lon < end) return i + 1;
    } else {
      // Wraps around 360° -> 0°
      if (lon >= start || lon < end) return i + 1;
    }
  }
  return 1;
}

export interface ResolvedPlanetLayout {
  placement: OriasBirthChartPlacement;
  trueLongitude: number;
  displayLongitude: number;
  house: number;
  signPos: SignDegreePosition;
}

/**
 * Gently separates tightly clustered planets so icons never overlap on the wheel
 * while preserving each planet's exact trueLongitude for its tick mark & aspect lines.
 */
export function resolvePlanetLayouts(
  placements: readonly OriasBirthChartPlacement[],
  houseCusps: readonly number[],
  minSeparationDeg = 10.5
): ResolvedPlanetLayout[] {
  const items = placements.map((p) => {
    const trueLon = normalizeLongitude(p.longitude);
    return {
      placement: p,
      trueLongitude: trueLon,
      displayLongitude: trueLon,
      house: p.house ?? resolveHouseNumber(trueLon, houseCusps),
      signPos: longitudeToSignDegree(trueLon),
    };
  });

  if (items.length <= 1) return items;

  const sorted = [...items].sort((a, b) => a.displayLongitude - b.displayLongitude);

  // Iterative gentle angular repulsion on the circle
  for (let iter = 0; iter < 18; iter++) {
    let moved = false;
    for (let i = 0; i < sorted.length; i++) {
      const curr = sorted[i];
      const next = sorted[(i + 1) % sorted.length];
      let gap = next.displayLongitude - curr.displayLongitude;
      if (i === sorted.length - 1) gap += 360;

      if (gap < minSeparationDeg) {
        const push = (minSeparationDeg - gap) * 0.52;
        curr.displayLongitude = normalizeLongitude(curr.displayLongitude - push);
        next.displayLongitude = normalizeLongitude(next.displayLongitude + push);
        moved = true;
      }
    }
    if (!moved) break;
  }

  return items;
}

/**
 * Computes classical Ptolemaic aspects (Conjunction, Sextile, Square, Trine, Opposition)
 * between all planet pairs.
 */
export function computeBirthChartAspects(
  placements: readonly OriasBirthChartPlacement[]
): OriasBirthChartAspect[] {
  const aspects: OriasBirthChartAspect[] = [];

  for (let i = 0; i < placements.length; i++) {
    for (let j = i + 1; j < placements.length; j++) {
      const a = placements[i];
      const b = placements[j];
      // Skip opposite lunar nodes (always 180° by definition) to reduce aspect noise
      if (
        (a.id === 'north-node' && b.id === 'south-node') ||
        (a.id === 'south-node' && b.id === 'north-node')
      ) {
        continue;
      }

      const dist = angularDistance(a.longitude, b.longitude);
      for (const def of BIRTH_CHART_ASPECT_DEFINITIONS) {
        const orb = Math.abs(dist - def.targetAngle);
        if (orb <= def.maxOrb) {
          aspects.push({
            id: `${a.id}-${b.id}-${def.type}`,
            from: a.id,
            to: b.id,
            type: def.type,
            label: def.label,
            symbol: def.symbol,
            angle: Math.round(dist * 10) / 10,
            orb: Math.round(orb * 10) / 10,
            color: def.color,
            dashed: def.dashed,
          });
          break;
        }
      }
    }
  }

  return aspects;
}

/**
 * Builds an SVG annular wedge path between innerR and outerR across two SVG angles (degrees).
 */
export function buildWedgePath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number
): string {
  const sRad = (startDeg * Math.PI) / 180;
  const eRad = (endDeg * Math.PI) / 180;

  const x1 = cx + Math.cos(sRad) * outerR;
  const y1 = cy + Math.sin(sRad) * outerR;
  const x2 = cx + Math.cos(eRad) * outerR;
  const y2 = cy + Math.sin(eRad) * outerR;
  const x3 = cx + Math.cos(eRad) * innerR;
  const y3 = cy + Math.sin(eRad) * innerR;
  const x4 = cx + Math.cos(sRad) * innerR;
  const y4 = cy + Math.sin(sRad) * innerR;

  const sweep = endDeg > startDeg ? 1 : 0;
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;

  return [
    `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} ${sweep} ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} ${sweep ? 0 : 1} ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    'Z',
  ].join(' ');
}

// ============================================================================
// Synastry (Bi-Wheel) Cross-Chart Math Engine
// ============================================================================

export type OriasSynastryAspectNature = 'fusion' | 'harmonious' | 'challenging';

export interface OriasSynastryPerson {
  /** Display name of this chart owner (e.g., "Bayu", "Rina") */
  name: string;
  /** Optional subtitle (e.g., "Leo Rising · Matahari Pisces") */
  subtitle?: string;
  /** Planet & celestial point placements */
  placements: readonly OriasBirthChartPlacement[];
  /** Ascendant (AC) ecliptic longitude in degrees [0, 360) */
  ascendant?: number;
  /** Optional Midheaven (MC) ecliptic longitude */
  midheaven?: number;
  /** Optional custom 12 house cusp longitudes; defaults to Equal Houses from ascendant */
  houseCusps?: readonly number[];
}

export interface OriasSynastryAspect {
  id: string;
  /** Planet belonging to the inner wheel (Person A) */
  fromA: OriasAstrologyPlanetId;
  /** Planet belonging to the outer wheel (Person B) */
  toB: OriasAstrologyPlanetId;
  type: OriasBirthChartAspectType;
  nature: OriasSynastryAspectNature;
  label: string;
  symbol: string;
  angle: number;
  orb: number;
  color: string;
  dashed: boolean;
}

export interface OriasSynastryHouseOverlay {
  planetId: OriasAstrologyPlanetId;
  longitude: number;
  houseInPartner: number;
  signPos: SignDegreePosition;
}

function classifyAspectNature(type: OriasBirthChartAspectType): OriasSynastryAspectNature {
  if (type === 'conjunction') return 'fusion';
  if (type === 'trine' || type === 'sextile') return 'harmonious';
  return 'challenging';
}

/**
 * Computes classical Ptolemaic cross-aspects strictly between Person A (inner wheel)
 * and Person B (outer wheel), sorted from tightest orb to widest orb.
 */
export function computeSynastryAspects(
  placementsA: readonly OriasBirthChartPlacement[],
  placementsB: readonly OriasBirthChartPlacement[],
  orbScale = 0.85
): OriasSynastryAspect[] {
  const aspects: OriasSynastryAspect[] = [];
  const scale = Math.max(0.25, Math.min(1.5, orbScale));

  for (const a of placementsA) {
    for (const b of placementsB) {
      const dist = angularDistance(a.longitude, b.longitude);
      for (const def of BIRTH_CHART_ASPECT_DEFINITIONS) {
        const maxOrb = def.maxOrb * scale;
        const orb = Math.abs(dist - def.targetAngle);
        if (orb <= maxOrb) {
          aspects.push({
            id: `A:${a.id}-B:${b.id}-${def.type}`,
            fromA: a.id,
            toB: b.id,
            type: def.type,
            nature: classifyAspectNature(def.type),
            label: def.label,
            symbol: def.symbol,
            angle: Math.round(dist * 10) / 10,
            orb: Math.round(orb * 10) / 10,
            color: def.color,
            dashed: def.dashed,
          });
          break;
        }
      }
    }
  }

  return aspects.sort((x, y) => x.orb - y.orb);
}

/**
 * Resolves which house (1–12) of the inner wheel each outer partner planet falls into.
 */
export function computeSynastryHouseOverlays(
  outerPlacements: readonly OriasBirthChartPlacement[],
  innerHouseCusps: readonly number[]
): OriasSynastryHouseOverlay[] {
  return outerPlacements.map((p) => {
    const lon = normalizeLongitude(p.longitude);
    return {
      planetId: p.id,
      longitude: lon,
      houseInPartner: resolveHouseNumber(lon, innerHouseCusps),
      signPos: longitudeToSignDegree(lon),
    };
  });
}
