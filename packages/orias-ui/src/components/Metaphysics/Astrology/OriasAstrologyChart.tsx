import { useId, useMemo, useState } from 'react';
import {
  ORIAS_ASTROLOGY_SIGNS,
  getAstrologyIconById,
  type OriasAstrologyElement,
  type OriasAstrologyPlanetId,
  type OriasAstrologySignId,
} from '../../../lib/catalogs/Metaphysics/astrology';
import {
  buildEqualHouseCusps,
  buildWedgePath,
  computeBirthChartAspects,
  eclipticToWheelPoint,
  normalizeLongitude,
  resolvePlanetLayouts,
  type OriasBirthChartAspect,
  type OriasBirthChartPlacement,
} from '../../../lib/utils/Metaphysics/astrology';
import { OriasAstrologyIcon } from './Icons/OriasAstrologyIcon';

export interface OriasAstrologyChartProps {
  /** Planet & celestial point placements (Sun–Pluto, North/South Node, Chiron, Lilith, Fortune) */
  placements: readonly OriasBirthChartPlacement[];
  /** Ascendant (AC) ecliptic longitude in degrees [0, 360) — anchored at 9 o'clock */
  ascendant?: number;
  /** Optional Midheaven (MC) ecliptic longitude; defaults to ascendant + 270° */
  midheaven?: number;
  /** Optional custom 12 house cusp longitudes; defaults to Equal Houses from ascendant */
  houseCusps?: readonly number[];
  /** Optional explicit aspects; auto-calculated via Ptolemaic orbs when omitted */
  aspects?: readonly OriasBirthChartAspect[];
  /** Render the inner aspect web lines (default true) */
  showAspects?: boolean;
  /** Render 12 house cusp rays & house numbers (default true) */
  showHouses?: boolean;
  /** Render outer degree tick ring (default true) */
  showDegreeTicks?: boolean;
  /** Render interactive aspect legend pills below the wheel (default true) */
  showLegend?: boolean;
  /** Controlled selected planet ID */
  selectedPlanetId?: OriasAstrologyPlanetId | null;
  /** Callback when a planet is clicked or deselected */
  onSelectPlanet?: (placement: OriasBirthChartPlacement | null) => void;
  /** Max visual width of the circular chart in px (default 470) */
  size?: number;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const CX = 276;
const CY = 276;

// Precision horological concentric radial zones (zero overlap guarantee)
const R_OUTER_FRAME = 240;
const R_ZODIAC_OUTER = 231.5;
const R_ZODIAC_INNER = 188;
const R_TICK_INNER = 177;
const R_PLANET_ORBIT = 153;
const R_DEGREE_LABEL = 134.5;
const R_HOUSE_OUTER = 122;
const R_HOUSE_INNER = 96;
const R_ASPECT = 94;

const ELEMENT_ACCENT: Record<OriasAstrologyElement, string> = {
  api: '#F27D3D',
  bumi: '#10B981',
  udara: '#38A3F1',
  air: '#8B5CF6',
};

const ELEMENT_FILIGREE: Record<OriasAstrologyElement, string> = {
  api: '#C2591E',
  bumi: '#0D7A56',
  udara: '#1668B2',
  air: '#5D35BE',
};

/** Decorative outer celestial stardust sparkles around the astrolabe perimeter */
const OUTER_SPARKLES = [
  { angleDeg: 28, r: 256, size: 6.4, color: '#FFD426', delay: '0s' },
  { angleDeg: 74, r: 260, size: 4.8, color: '#49A6F2', delay: '0.7s' },
  { angleDeg: 118, r: 257, size: 5.8, color: '#7C5AF0', delay: '1.3s' },
  { angleDeg: 158, r: 258, size: 4.6, color: '#FFD426', delay: '1.9s' },
  { angleDeg: 204, r: 257, size: 6.0, color: '#49A6F2', delay: '0.4s' },
  { angleDeg: 248, r: 259, size: 5.0, color: '#FFD426', delay: '1.1s' },
  { angleDeg: 296, r: 256, size: 5.8, color: '#7C5AF0', delay: '1.6s' },
  { angleDeg: 336, r: 258, size: 4.6, color: '#49A6F2', delay: '2.2s' },
] as const;

/** Delicate stardust pinpoints inside the inner celestial sky dome */
const CORE_STARDUST = [
  { dx: -56, dy: -38, r: 1.3, color: '#7C5AF0', delay: '0.2s' },
  { dx: 48, dy: -50, r: 1.5, color: '#FFD426', delay: '0.9s' },
  { dx: 64, dy: 14, r: 1.2, color: '#49A6F2', delay: '1.5s' },
  { dx: -62, dy: 28, r: 1.4, color: '#FFD426', delay: '0.6s' },
  { dx: -18, dy: 64, r: 1.3, color: '#49A6F2', delay: '1.8s' },
  { dx: 34, dy: 56, r: 1.2, color: '#7C5AF0', delay: '1.2s' },
  { dx: 12, dy: -66, r: 1.2, color: '#49A6F2', delay: '2.1s' },
  { dx: -38, dy: -12, r: 1.0, color: '#7C5AF0', delay: '2.5s' },
  { dx: 42, dy: 22, r: 1.0, color: '#FFD426', delay: '1.7s' },
] as const;

/** Stylized minimal star-line constellations (normalized in local wedge coordinates) */
const ZODIAC_CONSTELLATIONS: Record<
  OriasAstrologySignId,
  { pts: readonly (readonly [number, number])[]; edges: readonly (readonly [number, number])[] }
> = {
  aries: {
    pts: [[-22, -6], [-10, -2], [12, 1], [22, 6]],
    edges: [[0, 1], [1, 2], [2, 3]],
  },
  taurus: {
    pts: [[-22, -7], [-12, -1], [-18, 6], [12, -4], [20, 4], [15, 8]],
    edges: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5]],
  },
  gemini: {
    pts: [[-20, -7], [-12, -6], [-14, 6], [14, -6], [22, -3], [16, 7]],
    edges: [[0, 1], [1, 2], [3, 4], [4, 5], [1, 3]],
  },
  cancer: {
    pts: [[-18, -7], [-14, 0], [-20, 7], [14, -2], [22, -7], [20, 7]],
    edges: [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5]],
  },
  leo: {
    pts: [[-22, 5], [-16, -5], [-10, -7], [-12, 1], [14, -2], [22, 6]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
  },
  virgo: {
    pts: [[-22, -5], [-14, 2], [-18, 8], [12, -5], [18, 1], [24, 6]],
    edges: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5]],
  },
  libra: {
    pts: [[-20, 2], [-12, -6], [12, -6], [20, 2], [14, 8]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  scorpio: {
    pts: [[-22, -7], [-16, -2], [-18, 5], [12, -2], [16, 6], [22, 5], [22, 1]],
    edges: [[0, 1], [1, 2], [3, 4], [4, 5], [5, 6]],
  },
  sagittarius: {
    pts: [[-22, 4], [-14, -4], [-10, 5], [12, -6], [20, 0], [16, 7]],
    edges: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5]],
  },
  capricorn: {
    pts: [[-22, -4], [-12, 4], [12, 6], [22, -3], [16, -7]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
  },
  aquarius: {
    pts: [[-22, -3], [-16, -7], [-10, -2], [12, 2], [18, -3], [24, 4]],
    edges: [[0, 1], [1, 2], [3, 4], [4, 5]],
  },
  pisces: {
    pts: [[-22, 5], [-16, -5], [-12, 2], [12, 6], [18, -2], [22, 3]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
  },
};

function fourPointStarPath(cx: number, cy: number, r: number): string {
  const ir = r * 0.28;
  return `M ${cx} ${cy - r} Q ${cx + ir * 0.4} ${cy - ir * 0.4} ${cx + r} ${cy} Q ${cx + ir * 0.4} ${cy + ir * 0.4} ${cx} ${cy + r} Q ${cx - ir * 0.4} ${cy + ir * 0.4} ${cx - r} ${cy} Q ${cx - ir * 0.4} ${cy - ir * 0.4} ${cx} ${cy - r} Z`;
}

/** Generate a mathematically seamless parametric guilloché rose ring */
function buildGuillochePath(
  cx: number,
  cy: number,
  baseR: number,
  amp: number,
  lobes: number,
  phase = 0,
  steps = 240
): string {
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = baseR + amp * Math.cos(lobes * t + phase);
    const x = cx + r * Math.cos(t);
    const y = cy + r * Math.sin(t);
    parts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${parts.join(' ')} Z`;
}

/** Build an arc SVG path strictly on a circle (counter-clockwise ecliptic degrees) */
function buildArcPath(
  cx: number,
  cy: number,
  r: number,
  startSvgDeg: number,
  endSvgDeg: number
): string {
  const rad1 = (startSvgDeg * Math.PI) / 180;
  const rad2 = (endSvgDeg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(rad1);
  const y1 = cy + r * Math.sin(rad1);
  const x2 = cx + r * Math.cos(rad2);
  const y2 = cy + r * Math.sin(rad2);
  const sweep = Math.abs(endSvgDeg - startSvgDeg) > 180 ? 1 : 0;
  const dir = endSvgDeg < startSvgDeg ? 0 : 1;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${sweep} ${dir} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

interface DetectedAspectPattern {
  id: string;
  type: 'grand-trine' | 't-square';
  planets: readonly [OriasAstrologyPlanetId, OriasAstrologyPlanetId, OriasAstrologyPlanetId];
  avgOrb: number;
  fill: string;
  stroke: string;
}

/** Auto-detect Grand Trines & T-Squares to render soft stained-glass geometry inside the dome */
function detectAspectPatterns(aspects: readonly OriasBirthChartAspect[]): DetectedAspectPattern[] {
  const edgeMap = new Map<string, OriasBirthChartAspect>();
  const planetsSet = new Set<OriasAstrologyPlanetId>();

  for (const asp of aspects) {
    const key = [asp.from, asp.to].sort().join('|');
    edgeMap.set(key, asp);
    planetsSet.add(asp.from);
    planetsSet.add(asp.to);
  }

  const getEdge = (a: OriasAstrologyPlanetId, b: OriasAstrologyPlanetId) =>
    edgeMap.get([a, b].sort().join('|'));

  const planets = Array.from(planetsSet);
  const patterns: DetectedAspectPattern[] = [];

  for (let i = 0; i < planets.length; i++) {
    for (let j = i + 1; j < planets.length; j++) {
      for (let k = j + 1; k < planets.length; k++) {
        const a = planets[i];
        const b = planets[j];
        const c = planets[k];
        const ab = getEdge(a, b);
        const bc = getEdge(b, c);
        const ac = getEdge(a, c);
        if (!ab || !bc || !ac) continue;

        if (ab.type === 'trine' && bc.type === 'trine' && ac.type === 'trine') {
          patterns.push({
            id: `gt-${a}-${b}-${c}`,
            type: 'grand-trine',
            planets: [a, b, c],
            avgOrb: (ab.orb + bc.orb + ac.orb) / 3,
            fill: '#0F766E',
            stroke: '#0F766E',
          });
        } else if (
          (ab.type === 'opposition' && ac.type === 'square' && bc.type === 'square') ||
          (ac.type === 'opposition' && ab.type === 'square' && bc.type === 'square') ||
          (bc.type === 'opposition' && ab.type === 'square' && ac.type === 'square')
        ) {
          patterns.push({
            id: `ts-${a}-${b}-${c}`,
            type: 't-square',
            planets: [a, b, c],
            avgOrb: (ab.orb + bc.orb + ac.orb) / 3,
            fill: '#D94826',
            stroke: '#D94826',
          });
        }
      }
    }
  }

  return patterns.sort((x, y) => x.avgOrb - y.avgOrb).slice(0, 3);
}

/**
 * OriasAstrologyChart — Heirloom Horological & Magical-Playful Circular Chart Wheel
 * Layers: 4-tier iridescent prism bezel, 12 zodiac wedges with constellation watermarks & decan arcs,
 * 360° 3-tier vernier degree ruler, algorithmic chart-seeded guilloché engraving,
 * tethered planet degree ticks + micro degree labels, stained-glass aspect pattern fills,
 * orb-weighted aspect web, spearhead cardinal axes (AC/DC/MC/IC), and 12-point compass rose.
 */
export function OriasAstrologyChart({
  placements,
  ascendant = 0,
  midheaven,
  houseCusps,
  aspects,
  showAspects = true,
  showHouses = true,
  showDegreeTicks = true,
  selectedPlanetId,
  onSelectPlanet,
  size = 470,
  ariaLabel = 'Diagram Astrology Chart Orias',
  className = '',
  testId = 'orias-astrology-chart',
}: OriasAstrologyChartProps) {
  const uid = useId().replace(/:/g, '');
  const prismRingGradId = `orias-bc-prism-${uid}`;
  const bevelRingGradId = `orias-bc-bevel-${uid}`;
  const outerAuraGradId = `orias-bc-aura-${uid}`;
  const planetBandGradId = `orias-bc-band-${uid}`;
  const centerDomeGradId = `orias-bc-dome-${uid}`;
  const houseHighlightGradId = `orias-bc-house-hi-${uid}`;
  const glyphHaloFilterId = `orias-bc-glyph-halo-${uid}`;
  const microLabelHaloFilterId = `orias-bc-deg-halo-${uid}`;
  const aspectCenterMaskId = `orias-bc-asp-mask-${uid}`;
  const elemGradIds = {
    api: `orias-bc-el-api-${uid}`,
    bumi: `orias-bc-el-bumi-${uid}`,
    udara: `orias-bc-el-udara-${uid}`,
    air: `orias-bc-el-air-${uid}`,
  };
  const elemActiveGradIds = {
    api: `orias-bc-el-api-act-${uid}`,
    bumi: `orias-bc-el-bumi-act-${uid}`,
    udara: `orias-bc-el-udara-act-${uid}`,
    air: `orias-bc-el-air-act-${uid}`,
  };

  const [internalSelected, setInternalSelected] = useState<OriasAstrologyPlanetId | null>(null);

  const isControlled = selectedPlanetId !== undefined;
  const activeSelected = isControlled ? selectedPlanetId : internalSelected;

  const normAsc = normalizeLongitude(ascendant);
  const normMc = normalizeLongitude(midheaven ?? normAsc + 270);
  const resolvedCusps = useMemo(
    () => (houseCusps && houseCusps.length === 12 ? houseCusps : buildEqualHouseCusps(normAsc)),
    [houseCusps, normAsc]
  );

  const planetLayouts = useMemo(
    () => resolvePlanetLayouts(placements, resolvedCusps, 11.5),
    [placements, resolvedCusps]
  );

  const layoutById = useMemo(
    () => new Map(planetLayouts.map((item) => [item.placement.id, item])),
    [planetLayouts]
  );

  const resolvedAspects = useMemo(
    () => (aspects ? [...aspects] : computeBirthChartAspects(placements)),
    [aspects, placements]
  );

  const aspectPatterns = useMemo(
    () => (showAspects ? detectAspectPatterns(resolvedAspects) : []),
    [showAspects, resolvedAspects]
  );

  // Algorithmic guilloché seed derived uniquely from the birth chart's Sun/Moon/Ascendant signature
  const guillochePaths = useMemo(() => {
    const sunLon = placements.find((p) => p.id === 'sun')?.longitude ?? 0;
    const moonLon = placements.find((p) => p.id === 'moon')?.longitude ?? 0;
    const seedPhase = ((sunLon + moonLon + normAsc) % 360) * (Math.PI / 180);
    const domeLobes = 12 + (Math.round(sunLon / 30 + moonLon / 30) % 3) * 6; // 12, 18, or 24 lobes
    return {
      domeOuterA: buildGuillochePath(CX, CY, 74, 5.2, domeLobes, seedPhase, 260),
      domeOuterB: buildGuillochePath(CX, CY, 74, 5.2, domeLobes, seedPhase + Math.PI / domeLobes, 260),
      domeInnerA: buildGuillochePath(CX, CY, 48, 3.6, 12, -seedPhase * 0.5, 180),
      domeInnerB: buildGuillochePath(CX, CY, 48, 3.6, 12, -seedPhase * 0.5 + Math.PI / 12, 180),
      bandBraidA: buildGuillochePath(CX, CY, 125.5, 1.85, 36, seedPhase, 300),
      bandBraidB: buildGuillochePath(CX, CY, 125.5, 1.85, 36, seedPhase + Math.PI / 36, 300),
    };
  }, [placements, normAsc]);

  const selectedLayout = activeSelected ? layoutById.get(activeSelected) ?? null : null;
  const selectedMeta = activeSelected ? getAstrologyIconById(activeSelected) ?? null : null;
  const selectedAspects = useMemo(() => {
    if (!activeSelected) return [];
    return resolvedAspects.filter((a) => a.from === activeSelected || a.to === activeSelected);
  }, [activeSelected, resolvedAspects]);

  const connectedPlanetIds = useMemo(() => {
    const set = new Set<OriasAstrologyPlanetId>();
    if (!activeSelected) return set;
    set.add(activeSelected);
    for (const a of selectedAspects) {
      set.add(a.from);
      set.add(a.to);
    }
    return set;
  }, [activeSelected, selectedAspects]);

  const handleTogglePlanet = (placement: OriasBirthChartPlacement) => {
    const next = activeSelected === placement.id ? null : placement.id;
    if (!isControlled) setInternalSelected(next);
    onSelectPlanet?.(next ? placement : null);
  };

  const handleClearSelection = () => {
    if (!activeSelected) return;
    if (!isControlled) setInternalSelected(null);
    onSelectPlanet?.(null);
  };

  // Selected house wedge geometry (shown ONLY when a planet is clicked)
  const selectedHouseWedge = useMemo(() => {
    if (!showHouses || !selectedLayout) return null;
    const idx = selectedLayout.house - 1;
    const cuspLon = resolvedCusps[idx];
    const nextLon = resolvedCusps[(idx + 1) % 12];
    let span = normalizeLongitude(nextLon - cuspLon);
    if (span === 0) span = 30;
    const startSvg = 180 - (cuspLon - normAsc);
    const endSvg = 180 - (cuspLon + span - normAsc);
    return buildWedgePath(CX, CY, R_HOUSE_INNER, R_ZODIAC_INNER, startSvg, endSvg);
  }, [showHouses, selectedLayout, resolvedCusps, normAsc]);

  // Selected planet precision sightline geometry (shown ONLY when a planet is clicked)
  const selectedSightline = useMemo(() => {
    if (!selectedLayout || !selectedMeta) return null;
    const exactTickOuter = eclipticToWheelPoint(
      selectedLayout.trueLongitude,
      normAsc,
      CX,
      CY,
      R_ZODIAC_INNER
    );
    const exactTickInner = eclipticToWheelPoint(
      selectedLayout.trueLongitude,
      normAsc,
      CX,
      CY,
      R_TICK_INNER + 1
    );
    const nodePt = eclipticToWheelPoint(
      selectedLayout.displayLongitude,
      normAsc,
      CX,
      CY,
      R_PLANET_ORBIT
    );
    const aspectDotPt = eclipticToWheelPoint(
      selectedLayout.trueLongitude,
      normAsc,
      CX,
      CY,
      R_ASPECT
    );
    const cardinals = [normAsc, normAsc + 180, normMc, normMc + 180];
    let badgeLon = selectedLayout.trueLongitude;
    for (const c of cardinals) {
      const signedDiff = normalizeLongitude(badgeLon - c + 180) - 180;
      if (Math.abs(signedDiff) < 15) {
        badgeLon = normalizeLongitude(c + (signedDiff >= 0 ? 15 : -15));
      }
    }
    const badgeSvgRad = ((180 - (badgeLon - normAsc)) * Math.PI) / 180;
    const radialHalf =
      21 * Math.abs(Math.cos(badgeSvgRad)) + 9 * Math.abs(Math.sin(badgeSvgRad));
    const rimAnchorPt = eclipticToWheelPoint(
      selectedLayout.trueLongitude,
      normAsc,
      CX,
      CY,
      R_OUTER_FRAME + 1
    );
    const badgePt = eclipticToWheelPoint(
      badgeLon,
      normAsc,
      CX,
      CY,
      R_OUTER_FRAME + 6 + radialHalf
    );
    const angularOffset = Math.abs(
      normalizeLongitude(selectedLayout.displayLongitude - selectedLayout.trueLongitude + 180) - 180
    );

    return {
      exactTickOuter,
      exactTickInner,
      nodePt,
      aspectDotPt,
      rimAnchorPt,
      badgePt,
      isOffset: angularOffset > 1.2,
      degText: `${selectedLayout.signPos.degree}°${String(selectedLayout.signPos.minutes).padStart(2, '0')}'`,
      color: selectedMeta.palette.stroke,
      badgeBg: selectedMeta.palette.badgeBg,
    };
  }, [selectedLayout, selectedMeta, normAsc, normMc]);

  return (
    <div
      data-testid={testId}
      className={`flex flex-col items-center gap-4 ${className}`}
    >
      {/* Main Circular Heirloom Orias Astrolabe Wheel */}
      <div className="relative w-full" style={{ maxWidth: size }}>
        <svg
          viewBox="0 0 552 552"
          role="img"
          aria-label={ariaLabel}
          onClick={handleClearSelection}
          className="w-full h-auto block select-none overflow-visible"
        >
          <defs>
            {/* Atmospheric Outer Prism Aura */}
            <radialGradient id={outerAuraGradId} cx="50%" cy="50%" r="50%">
              <stop offset="68%" stopColor="#93D2FF" stopOpacity="0.16" />
              <stop offset="82%" stopColor="#7C5AF0" stopOpacity="0.12" />
              <stop offset="92%" stopColor="#FFD426" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            {/* 4-Color Orias Iridescent Prism Rim */}
            <linearGradient
              id={prismRingGradId}
              x1="44"
              y1="44"
              x2="508"
              y2="508"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#5227CC" />
              <stop offset="30%" stopColor="#49A6F2" />
              <stop offset="66%" stopColor="#93D2FF" />
              <stop offset="100%" stopColor="#F5B800" />
            </linearGradient>

            {/* Champagne-Pearl Horological Bevel Gradient */}
            <linearGradient
              id={bevelRingGradId}
              x1="60"
              y1="40"
              x2="492"
              y2="512"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="28%" stopColor="#EAE4FA" />
              <stop offset="56%" stopColor="#FFFFFF" />
              <stop offset="82%" stopColor="#FFF7D6" />
              <stop offset="100%" stopColor="#E1F0FF" />
            </linearGradient>

            {/* Pearlescent Planetary Band */}
            <radialGradient id={planetBandGradId} cx="50%" cy="50%" r="50%">
              <stop offset="48%" stopColor="#FAF9FF" />
              <stop offset="76%" stopColor="#FFFFFF" />
              <stop offset="94%" stopColor="#F7FAFF" />
              <stop offset="100%" stopColor="#EEF3FC" />
            </radialGradient>

            {/* Luminous Celestial Sky Dome (Aspect Core) */}
            <radialGradient id={centerDomeGradId} cx="46%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="46%" stopColor="#F7F9FF" />
              <stop offset="82%" stopColor="#EFEAFF" />
              <stop offset="100%" stopColor="#E2ECFF" />
            </radialGradient>

            {/* Clicked House Sector Luminous Wash */}
            <radialGradient id={houseHighlightGradId} cx="50%" cy="50%" r="50%">
              <stop offset="44%" stopColor="#5227CC" stopOpacity="0.16" />
              <stop offset="76%" stopColor="#49A6F2" stopOpacity="0.13" />
              <stop offset="100%" stopColor="#FFD426" stopOpacity="0.16" />
            </radialGradient>

            {/* Dreamy Elemental Zodiac Gradients */}
            <radialGradient id={elemGradIds.api} cx="50%" cy="50%" r="52%">
              <stop offset="76%" stopColor="#FFF8EE" />
              <stop offset="100%" stopColor="#FFE6CA" />
            </radialGradient>
            <radialGradient id={elemGradIds.bumi} cx="50%" cy="50%" r="52%">
              <stop offset="76%" stopColor="#F0FDF7" />
              <stop offset="100%" stopColor="#D3F6E5" />
            </radialGradient>
            <radialGradient id={elemGradIds.udara} cx="50%" cy="50%" r="52%">
              <stop offset="76%" stopColor="#F0F8FF" />
              <stop offset="100%" stopColor="#D3ECFF" />
            </radialGradient>
            <radialGradient id={elemGradIds.air} cx="50%" cy="50%" r="52%">
              <stop offset="76%" stopColor="#F7F2FF" />
              <stop offset="100%" stopColor="#E4D7FF" />
            </radialGradient>

            <radialGradient id={elemActiveGradIds.api} cx="50%" cy="50%" r="52%">
              <stop offset="74%" stopColor="#FFE7C7" />
              <stop offset="100%" stopColor="#FFD09B" />
            </radialGradient>
            <radialGradient id={elemActiveGradIds.bumi} cx="50%" cy="50%" r="52%">
              <stop offset="74%" stopColor="#CCF8E4" />
              <stop offset="100%" stopColor="#9DF0CE" />
            </radialGradient>
            <radialGradient id={elemActiveGradIds.udara} cx="50%" cy="50%" r="52%">
              <stop offset="74%" stopColor="#D0ECFF" />
              <stop offset="100%" stopColor="#A2DAFF" />
            </radialGradient>
            <radialGradient id={elemActiveGradIds.air} cx="50%" cy="50%" r="52%">
              <stop offset="74%" stopColor="#E3D4FF" />
              <stop offset="100%" stopColor="#CAAEFF" />
            </radialGradient>

            {/* Clean Center Cutout Mask so Aspect Lines Frame the Compass Rose Without Muddy Overlap */}
            <mask id={aspectCenterMaskId}>
              <rect x="0" y="0" width="552" height="552" fill="white" />
              <circle cx={CX} cy={CY} r="19" fill="black" />
            </mask>

            {/* Soft Pearl Halo Behind Bare Planet Glyphs */}
            <filter id={glyphHaloFilterId} x="-45%" y="-45%" width="190%" height="190%">
              <feDropShadow dx="0" dy="0" stdDeviation="2.1" floodColor="#FFFFFF" floodOpacity="0.98" />
              <feDropShadow dx="0" dy="1.1" stdDeviation="1.3" floodColor="#5227CC" floodOpacity="0.16" />
            </filter>

            {/* Crisp Pearl Cushion Behind Micro Degree Labels */}
            <filter id={microLabelHaloFilterId} x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="0" stdDeviation="1.3" floodColor="#FFFFFF" floodOpacity="0.98" />
            </filter>
          </defs>

          {/* 0. ATMOSPHERIC PRISM AURA, DUAL COUNTER-ROTATING SIDEREAL TRACKS & 4-LAYER MULTI-BEZEL RIM */}
          <g aria-hidden="true">
            <circle cx={CX} cy={CY} r={R_OUTER_FRAME + 32} fill={`url(#${outerAuraGradId})`} />

            {/* Outer Counter-Rotating Ultra-Fine Sidereal Hairline */}
            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER_FRAME + 17}
              fill="none"
              stroke="#7C5AF0"
              strokeWidth="0.6"
              strokeDasharray="1.5 9"
              strokeOpacity="0.32"
              className="orias-bc-orbit-spin-reverse-slow"
            />

            {/* Primary Slow-Rotating Astrolabe Dotted Track */}
            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER_FRAME + 9.5}
              fill="none"
              stroke={`url(#${prismRingGradId})`}
              strokeWidth="1.05"
              strokeDasharray="2.2 6.5"
              strokeOpacity="0.52"
              className="orias-bc-orbit-spin-slow"
            />

            {/* Twinkling 4-Point Orias Stardust Around Rim */}
            {OUTER_SPARKLES.map((sp, i) => {
              const rad = (sp.angleDeg * Math.PI) / 180;
              const sx = CX + sp.r * Math.cos(rad);
              const sy = CY + sp.r * Math.sin(rad);
              return (
                <path
                  key={i}
                  d={fourPointStarPath(sx, sy, sp.size)}
                  fill={sp.color}
                  stroke="#1A1429"
                  strokeWidth="0.55"
                  strokeLinejoin="round"
                  className="orias-bc-twinkle"
                  style={{ animationDelay: sp.delay }}
                />
              );
            })}

            {/* Layer 1: Tactile 3D Offset Ledge Shadow */}
            <circle cx={CX} cy={CY + 3.2} r={R_OUTER_FRAME + 1} fill="rgba(82, 39, 204, 0.12)" />

            {/* Layer 2: Crisp Ink Outer Contour + 4-Color Iridescent Prism Rim */}
            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER_FRAME + 0.5}
              fill="#FFFFFF"
              stroke="#1A1429"
              strokeWidth="0.85"
              strokeOpacity="0.18"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER_FRAME - 1}
              fill={`url(#${bevelRingGradId})`}
              stroke={`url(#${prismRingGradId})`}
              strokeWidth="2.8"
            />

            {/* Layer 3: Inner Engraved Micro-Dash Horology Channel */}
            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER_FRAME - 4.4}
              fill="none"
              stroke="#5227CC"
              strokeWidth="0.55"
              strokeDasharray="1.2 4.2"
              strokeOpacity="0.32"
            />

            {/* Layer 4: Pearl Recessed Rim Lip */}
            <circle
              cx={CX}
              cy={CY}
              r={R_ZODIAC_OUTER + 1}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeOpacity="0.92"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_ZODIAC_OUTER}
              fill="none"
              stroke="#C5D4EC"
              strokeWidth="0.7"
            />
          </g>

          {/* 1. ZODIAC SIGN RING (Elemental Wedges + Constellation Dot-Lines + Decan Dividers + Inner Filigree Arch) */}
          <g data-testid={`${testId}-zodiac-ring`}>
            {ORIAS_ASTROLOGY_SIGNS.map((sign, signIdx) => {
              const startLon = signIdx * 30;
              const endLon = startLon + 30;
              const startSvg = 180 - (startLon - normAsc);
              const endSvg = 180 - (endLon - normAsc);
              const midLon = startLon + 15;
              const midSvg = 180 - (midLon - normAsc);
              const element = sign.element ?? 'api';
              const isSignActive = selectedLayout?.signPos.signId === sign.id;
              const midPt = eclipticToWheelPoint(
                midLon,
                normAsc,
                CX,
                CY,
                (R_ZODIAC_OUTER + R_ZODIAC_INNER) / 2 + 1
              );
              const cuspGemPt = eclipticToWheelPoint(startLon, normAsc, CX, CY, R_ZODIAC_OUTER + 4);
              const decan1Inner = eclipticToWheelPoint(startLon + 10, normAsc, CX, CY, R_ZODIAC_INNER + 2.2);
              const decan1Outer = eclipticToWheelPoint(startLon + 10, normAsc, CX, CY, R_ZODIAC_INNER + 10);
              const decan2Inner = eclipticToWheelPoint(startLon + 20, normAsc, CX, CY, R_ZODIAC_INNER + 2.2);
              const decan2Outer = eclipticToWheelPoint(startLon + 20, normAsc, CX, CY, R_ZODIAC_INNER + 10);
              const constellation = ZODIAC_CONSTELLATIONS[sign.id as OriasAstrologySignId];
              const rotAngle = midSvg + 90;

              return (
                <g key={sign.id}>
                  {/* Elemental Luminous Wedge */}
                  <path
                    d={buildWedgePath(CX, CY, R_ZODIAC_INNER, R_ZODIAC_OUTER, startSvg, endSvg)}
                    fill={
                      isSignActive
                        ? `url(#${elemActiveGradIds[element]})`
                        : `url(#${elemGradIds[element]})`
                    }
                    stroke="#FFFFFF"
                    strokeWidth="1.45"
                    className="transition-all duration-200"
                  />

                  {/* Subtle Inner Filigree Arch Framing Each Sign */}
                  <path
                    d={buildArcPath(CX, CY, R_ZODIAC_OUTER - 4.2, startSvg - 2.2, endSvg + 2.2)}
                    fill="none"
                    stroke={ELEMENT_FILIGREE[element]}
                    strokeWidth="0.5"
                    strokeOpacity={isSignActive ? 0.36 : 0.16}
                    strokeLinecap="round"
                  />

                  {/* Element-Coded Inner Rim Micro-Stripe (2.2px Precision Color Track) */}
                  <path
                    d={buildArcPath(CX, CY, R_ZODIAC_INNER + 1.1, startSvg, endSvg)}
                    fill="none"
                    stroke={ELEMENT_ACCENT[element]}
                    strokeWidth="2.1"
                    strokeOpacity={isSignActive ? 0.85 : 0.42}
                  />

                  {/* 10° Decan Hairline Dividers */}
                  <g stroke={ELEMENT_FILIGREE[element]} strokeWidth="0.55" strokeOpacity="0.28" strokeLinecap="round">
                    <line x1={decan1Inner.x} y1={decan1Inner.y} x2={decan1Outer.x} y2={decan1Outer.y} />
                    <line x1={decan2Inner.x} y1={decan2Inner.y} x2={decan2Outer.x} y2={decan2Outer.y} />
                  </g>

                  {/* Whisper-Quiet Zodiac Constellation Dot-Line Watermark */}
                  <g
                    aria-hidden="true"
                    transform={`translate(${midPt.x.toFixed(2)}, ${midPt.y.toFixed(2)}) rotate(${rotAngle.toFixed(2)})`}
                    opacity={isSignActive ? 0.36 : 0.17}
                  >
                    {constellation.edges.map(([aIdx, bIdx], eIdx) => {
                      const pA = constellation.pts[aIdx];
                      const pB = constellation.pts[bIdx];
                      return (
                        <line
                          key={eIdx}
                          x1={pA[0]}
                          y1={pA[1]}
                          x2={pB[0]}
                          y2={pB[1]}
                          stroke={ELEMENT_FILIGREE[element]}
                          strokeWidth="0.55"
                          strokeLinecap="round"
                        />
                      );
                    })}
                    {constellation.pts.map(([px, py], pIdx) => (
                      <circle
                        key={pIdx}
                        cx={px}
                        cy={py}
                        r={pIdx === 0 || pIdx === constellation.pts.length - 1 ? 1.1 : 0.78}
                        fill={ELEMENT_FILIGREE[element]}
                      />
                    ))}
                  </g>

                  {/* Crisp Wedge Divider Outline */}
                  <path
                    d={buildWedgePath(CX, CY, R_ZODIAC_INNER, R_ZODIAC_OUTER, startSvg, endSvg)}
                    fill="none"
                    stroke={isSignActive ? '#5227CC' : '#C9D6EC'}
                    strokeWidth={isSignActive ? '1.35' : '0.75'}
                    strokeOpacity={isSignActive ? 0.7 : 0.85}
                  />

                  {/* Jewel Cusp Diamond on Outer Bezel */}
                  <path
                    d={fourPointStarPath(cuspGemPt.x, cuspGemPt.y, signIdx % 3 === 0 ? 4.3 : 2.6)}
                    fill={signIdx % 3 === 0 ? '#FFD426' : '#FFFFFF'}
                    stroke={signIdx % 3 === 0 ? '#5227CC' : '#8EAEE0'}
                    strokeWidth="0.72"
                  />

                  {/* Element-Colored Crisp Zodiac Icon */}
                  <g
                    transform={`translate(${(midPt.x - 10.5).toFixed(2)}, ${(midPt.y - 10.5).toFixed(2)})`}
                  >
                    <OriasAstrologyIcon
                      id={sign.id}
                      size={21}
                      strokeWidth={1.85}
                      active={isSignActive}
                      showSpark={isSignActive}
                    />
                  </g>
                </g>
              );
            })}
          </g>

          {/* 2. PEARLESCENT PLANETARY BAND & 360° 3-TIER VERNIER DEGREE RULER */}
          <circle
            cx={CX}
            cy={CY}
            r={R_ZODIAC_INNER}
            fill={`url(#${planetBandGradId})`}
            stroke="#BDCEE8"
            strokeWidth="1.25"
          />

          {/* 3-Tier 360° Engraved Vernier Scale (1° micro, 5° mid, 10° decan + 10°/20° numerals) */}
          {showDegreeTicks && (
            <g aria-hidden="true">
              {Array.from({ length: 360 }).map((_, lon) => {
                const isSignBoundary = lon % 30 === 0;
                const isDecan = lon % 10 === 0;
                const isMid5 = lon % 5 === 0;
                if (!isSignBoundary && !isDecan && !isMid5) {
                  // 1° razor-fine vernier micro-tick
                  const p1 = eclipticToWheelPoint(lon, normAsc, CX, CY, R_ZODIAC_INNER);
                  const p2 = eclipticToWheelPoint(lon, normAsc, CX, CY, R_ZODIAC_INNER - 3.6);
                  return (
                    <line
                      key={lon}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke="#9DB0CD"
                      strokeWidth="0.4"
                      strokeOpacity="0.42"
                    />
                  );
                }
                const inner = isSignBoundary
                  ? R_TICK_INNER - 1.5
                  : isDecan
                    ? R_TICK_INNER + 0.5
                    : R_TICK_INNER + 4;
                const p1 = eclipticToWheelPoint(lon, normAsc, CX, CY, R_ZODIAC_INNER);
                const p2 = eclipticToWheelPoint(lon, normAsc, CX, CY, inner);
                return (
                  <line
                    key={lon}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isSignBoundary ? '#5B34DC' : isDecan ? '#6F86AA' : '#A9BBD6'}
                    strokeWidth={isSignBoundary ? 1.35 : isDecan ? 0.82 : 0.58}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Engraved Inner Ruler Track */}
              <circle cx={CX} cy={CY} r={R_TICK_INNER} fill="none" stroke="#D5E0F0" strokeWidth="0.85" />
              <circle cx={CX} cy={CY} r={R_ZODIAC_INNER - 3.6} fill="none" stroke="#E4ECF8" strokeWidth="0.45" />

              {/* Subtle 10° / 20° Decan Numerals Inside Each Sign */}
              {Array.from({ length: 12 }).flatMap((_, sIdx) =>
                [10, 20].map((d) => {
                  const lon = sIdx * 30 + d;
                  const pt = eclipticToWheelPoint(lon, normAsc, CX, CY, R_TICK_INNER - 5.2);
                  return (
                    <text
                      key={`dec-${lon}`}
                      x={pt.x}
                      y={pt.y + 1.6}
                      textAnchor="middle"
                      fontSize="4.6"
                      fontFamily="var(--font-mono, monospace)"
                      fontWeight="700"
                      fill="#8B9BB6"
                      opacity="0.72"
                    >
                      {d}
                    </text>
                  );
                })
              )}
            </g>
          )}

          {/* Algorithmic Braided Guilloché Track Framing the Planetary Band */}
          <g aria-hidden="true" fill="none" opacity="0.26">
            <path d={guillochePaths.bandBraidA} stroke="#7C5AF0" strokeWidth="0.4" />
            <path d={guillochePaths.bandBraidB} stroke="#49A6F2" strokeWidth="0.38" />
          </g>

          {/* Subtle Starry Planetary Orbit Guide */}
          <circle
            cx={CX}
            cy={CY}
            r={R_PLANET_ORBIT}
            fill="none"
            stroke="#CBD8EC"
            strokeWidth="0.72"
            strokeDasharray="1.8 4.8"
            strokeOpacity="0.85"
            aria-hidden="true"
          />

          {/* 3. CLICKED HOUSE SECTOR LUMINOUS HIGHLIGHT (Shown ONLY on planet click!) */}
          {selectedHouseWedge && (
            <path
              d={selectedHouseWedge}
              fill={`url(#${houseHighlightGradId})`}
              stroke="#7C5AF0"
              strokeWidth="1.15"
              strokeOpacity="0.42"
              aria-hidden="true"
            />
          )}

          {/* 4. 12 HOUSES RING, DUAL-LINE CARDINAL AXES & CARTOUCHE NUMERALS */}
          <circle
            cx={CX}
            cy={CY}
            r={R_HOUSE_OUTER}
            fill="rgba(255,255,255,0.74)"
            stroke="#C7D5EC"
            strokeWidth="1.1"
          />
          <circle
            cx={CX}
            cy={CY}
            r={R_HOUSE_INNER}
            fill={`url(#${centerDomeGradId})`}
            stroke="#BACCE8"
            strokeWidth="1.35"
          />

          {/* Algorithmic Parametric Rose-Guilloché Inside Celestial Sky Dome */}
          <g aria-hidden="true">
            <circle
              cx={CX}
              cy={CY}
              r={R_ASPECT - 1.5}
              fill="none"
              stroke="#B8C9E8"
              strokeWidth="0.55"
              strokeDasharray="1.5 3.5"
              strokeOpacity="0.65"
            />
            <path
              d={guillochePaths.domeOuterA}
              fill="none"
              stroke="#7C5AF0"
              strokeWidth="0.46"
              strokeOpacity="0.16"
            />
            <path
              d={guillochePaths.domeOuterB}
              fill="none"
              stroke="#49A6F2"
              strokeWidth="0.42"
              strokeOpacity="0.14"
            />
            <path
              d={guillochePaths.domeInnerA}
              fill="none"
              stroke="#C99A00"
              strokeWidth="0.42"
              strokeOpacity="0.16"
            />
            <path
              d={guillochePaths.domeInnerB}
              fill="none"
              stroke="#5227CC"
              strokeWidth="0.4"
              strokeOpacity="0.14"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_ASPECT * 0.66}
              fill="none"
              stroke="#C4D5F0"
              strokeWidth="0.55"
              strokeDasharray="1.8 4"
              strokeOpacity="0.55"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_ASPECT * 0.36}
              fill="none"
              stroke="#D2C6FA"
              strokeWidth="0.6"
              strokeOpacity="0.55"
            />
            {CORE_STARDUST.map((st, idx) => (
              <circle
                key={idx}
                cx={CX + st.dx}
                cy={CY + st.dy}
                r={st.r}
                fill={st.color}
                className="orias-bc-twinkle"
                style={{ animationDelay: st.delay }}
              />
            ))}
          </g>

          {showHouses && (
            <g data-testid={`${testId}-houses`}>
              {resolvedCusps.map((cuspLon, idx) => {
                const houseNum = idx + 1;
                const isCardinal =
                  houseNum === 1 || houseNum === 4 || houseNum === 7 || houseNum === 10;
                const pInner = eclipticToWheelPoint(cuspLon, normAsc, CX, CY, R_HOUSE_INNER);
                const pOuter = eclipticToWheelPoint(cuspLon, normAsc, CX, CY, R_ZODIAC_INNER);

                // Dual-line parallel engraving for cardinal axes (AC-DC, MC-IC)
                const perpRad = ((180 - (cuspLon - normAsc) + 90) * Math.PI) / 180;
                const ox = Math.cos(perpRad) * 1.15;
                const oy = Math.sin(perpRad) * 1.15;

                // Midpoint for house numeral cartouche
                const nextLon = resolvedCusps[(idx + 1) % 12];
                let span = normalizeLongitude(nextLon - cuspLon);
                if (span === 0) span = 30;
                const midLon = normalizeLongitude(cuspLon + span / 2);
                const numPt = eclipticToWheelPoint(
                  midLon,
                  normAsc,
                  CX,
                  CY,
                  (R_HOUSE_OUTER + R_HOUSE_INNER) / 2
                );
                const isHouseSelected = selectedLayout?.house === houseNum;
                const cuspDiamondPt = eclipticToWheelPoint(cuspLon, normAsc, CX, CY, R_HOUSE_OUTER);

                return (
                  <g key={houseNum}>
                    {isCardinal ? (
                      <g strokeOpacity="0.62">
                        <line
                          x1={pInner.x + ox}
                          y1={pInner.y + oy}
                          x2={pOuter.x + ox}
                          y2={pOuter.y + oy}
                          stroke="#5227CC"
                          strokeWidth="0.65"
                        />
                        <line
                          x1={pInner.x - ox}
                          y1={pInner.y - oy}
                          x2={pOuter.x - ox}
                          y2={pOuter.y - oy}
                          stroke="#5227CC"
                          strokeWidth="0.65"
                        />
                        <path
                          d={fourPointStarPath(cuspDiamondPt.x, cuspDiamondPt.y, 3.2)}
                          fill="#FFD426"
                          stroke="#5227CC"
                          strokeWidth="0.6"
                        />
                      </g>
                    ) : (
                      <line
                        x1={pInner.x}
                        y1={pInner.y}
                        x2={pOuter.x}
                        y2={pOuter.y}
                        stroke="#D3DEF0"
                        strokeWidth="0.82"
                        strokeDasharray="2.2 3.2"
                        strokeOpacity="0.88"
                      />
                    )}

                    {/* Delicate House Numeral Cartouche */}
                    <circle
                      cx={numPt.x}
                      cy={numPt.y}
                      r={isHouseSelected ? 9.5 : 7.8}
                      fill={isHouseSelected ? '#EFE9FF' : isCardinal ? '#F9F6FF' : 'transparent'}
                      stroke={isHouseSelected ? '#5227CC' : isCardinal ? '#CFC0F6' : 'transparent'}
                      strokeWidth={isHouseSelected ? 1.2 : 0.7}
                    />
                    <text
                      x={numPt.x}
                      y={numPt.y + 3.2}
                      textAnchor="middle"
                      fontSize="9.2"
                      fontFamily="var(--font-mono, monospace)"
                      fontWeight={isHouseSelected || isCardinal ? '800' : '600'}
                      fill={isHouseSelected ? '#5227CC' : isCardinal ? '#432B90' : '#6F7891'}
                    >
                      {houseNum}
                    </text>
                  </g>
                );
              })}

              {/* Connected Compass Spearhead Cardinal Angle Emblems: AC, DC, MC, IC */}
              {[
                {
                  label: 'AC',
                  lon: normAsc,
                  bg: '#5227CC',
                  shadow: '#2F1184',
                  fg: '#FFFFFF',
                  spark: '#FFD426',
                  tipBg: '#5227CC',
                },
                {
                  label: 'DC',
                  lon: normAsc + 180,
                  bg: '#0A549E',
                  shadow: '#073566',
                  fg: '#FFFFFF',
                  spark: '#93D2FF',
                  tipBg: '#0A549E',
                },
                {
                  label: 'MC',
                  lon: normMc,
                  bg: '#FFD426',
                  shadow: '#C79B00',
                  fg: '#1A1429',
                  spark: '#5227CC',
                  tipBg: '#F5B800',
                },
                {
                  label: 'IC',
                  lon: normMc + 180,
                  bg: '#EAF5FF',
                  shadow: '#7BBCEB',
                  fg: '#0A549E',
                  spark: '#49A6F2',
                  tipBg: '#49A6F2',
                },
              ].map((ang) => {
                const svgDeg = 180 - (ang.lon - normAsc);
                const rad = (svgDeg * Math.PI) / 180;
                // Anchor spearhead cleanly onto outer bezel edge and connect directly to badge
                const rimPt = eclipticToWheelPoint(ang.lon, normAsc, CX, CY, R_OUTER_FRAME - 1);
                const stemPt = eclipticToWheelPoint(ang.lon, normAsc, CX, CY, R_OUTER_FRAME + 7);
                const radialHalf =
                  15 * Math.abs(Math.cos(rad)) + 9 * Math.abs(Math.sin(rad));
                const badgePt = eclipticToWheelPoint(
                  ang.lon,
                  normAsc,
                  CX,
                  CY,
                  R_OUTER_FRAME + 6.5 + radialHalf
                );
                // Small triangular astrolabe spearhead pointing onto the exact cusp longitude
                const inwardX = rimPt.x - Math.cos(rad) * 6;
                const inwardY = rimPt.y - Math.sin(rad) * 6;
                const sideX = -Math.sin(rad) * 3.6;
                const sideY = Math.cos(rad) * 3.6;

                return (
                  <g key={ang.label} aria-hidden="true">
                    {/* Stem Connector Linking Rim Spearhead Directly to Badge */}
                    <line
                      x1={rimPt.x}
                      y1={rimPt.y}
                      x2={badgePt.x}
                      y2={badgePt.y}
                      stroke="#1A1429"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    {/* Crisp Astrolabe Spearhead Pointer */}
                    <polygon
                      points={`${inwardX.toFixed(1)},${inwardY.toFixed(1)} ${(stemPt.x + sideX).toFixed(1)},${(stemPt.y + sideY).toFixed(1)} ${(stemPt.x - sideX).toFixed(1)},${(stemPt.y - sideY).toFixed(1)}`}
                      fill={ang.tipBg}
                      stroke="#1A1429"
                      strokeWidth="0.9"
                      strokeLinejoin="round"
                    />
                    {/* Sculpted 3D Badge */}
                    <g transform={`translate(${badgePt.x.toFixed(1)}, ${badgePt.y.toFixed(1)})`}>
                      <rect x="-15" y="-7.5" width="30" height="18" rx="9" fill={ang.shadow} />
                      <rect
                        x="-15"
                        y="-9.5"
                        width="30"
                        height="18"
                        rx="9"
                        fill={ang.bg}
                        stroke="#1A1429"
                        strokeWidth="1.2"
                      />
                      <rect
                        x="-13"
                        y="-7.6"
                        width="26"
                        height="6"
                        rx="3"
                        fill="#FFFFFF"
                        fillOpacity="0.22"
                      />
                      <text
                        x="0"
                        y="2.7"
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="800"
                        fontFamily="var(--font-mono, monospace)"
                        fill={ang.fg}
                      >
                        {ang.label}
                      </text>
                      <path
                        d={fourPointStarPath(12.6, -8, 3.1)}
                        fill={ang.spark}
                        stroke="#1A1429"
                        strokeWidth="0.52"
                      />
                    </g>
                  </g>
                );
              })}
            </g>
          )}

          {/* 5. STAINED-GLASS ASPECT PATTERNS & ORB-WEIGHTED INNER ASPECT WEB */}
          {showAspects && (
            <g data-testid={`${testId}-aspects`} mask={`url(#${aspectCenterMaskId})`}>
              {/* Translucent Stained-Glass Grand Trine / T-Square Polygons */}
              {aspectPatterns.map((pat) => {
                const pts = pat.planets
                  .map((id) => layoutById.get(id))
                  .filter((x): x is NonNullable<typeof x> => Boolean(x))
                  .map((l) => eclipticToWheelPoint(l.trueLongitude, normAsc, CX, CY, R_ASPECT));
                if (pts.length !== 3) return null;
                const d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} L ${pts[1].x.toFixed(1)} ${pts[1].y.toFixed(1)} L ${pts[2].x.toFixed(1)} ${pts[2].y.toFixed(1)} Z`;
                const isPatternHighlighted =
                  activeSelected !== null && pat.planets.includes(activeSelected);
                const isPatternDimmed = activeSelected !== null && !isPatternHighlighted;

                return (
                  <path
                    key={pat.id}
                    d={d}
                    fill={pat.fill}
                    fillOpacity={isPatternDimmed ? 0.015 : isPatternHighlighted ? 0.13 : 0.065}
                    stroke={pat.stroke}
                    strokeWidth={isPatternHighlighted ? 1.1 : 0.55}
                    strokeOpacity={isPatternDimmed ? 0.05 : isPatternHighlighted ? 0.45 : 0.18}
                    className="transition-opacity duration-200"
                  />
                );
              })}

              {/* Orb-Weighted Aspect Chords (Tighter orb = crisper, thicker & brighter!) */}
              {resolvedAspects.map((asp) => {
                const fromLayout = layoutById.get(asp.from);
                const toLayout = layoutById.get(asp.to);
                if (!fromLayout || !toLayout) return null;

                const pA = eclipticToWheelPoint(fromLayout.trueLongitude, normAsc, CX, CY, R_ASPECT);
                const pB = eclipticToWheelPoint(toLayout.trueLongitude, normAsc, CX, CY, R_ASPECT);
                const isConnected =
                  activeSelected !== null &&
                  (asp.from === activeSelected || asp.to === activeSelected);
                const isDimmed = activeSelected !== null && !isConnected;
                const isExact = asp.orb <= 1.5;
                // Orb strength normalized [0..1] where 0° orb = 1.0 (strongest)
                const strength = Math.max(0.15, Math.min(1, 1 - asp.orb / 7.5));
                const baseWidth = 0.65 + strength * 0.85;
                const baseOpacity = 0.24 + strength * 0.48;
                const midX = (pA.x + pB.x) / 2;
                const midY = (pA.y + pB.y) / 2;

                return (
                  <g key={asp.id}>
                    {(isConnected || (isExact && !isDimmed)) && (
                      <line
                        x1={pA.x}
                        y1={pA.y}
                        x2={pB.x}
                        y2={pB.y}
                        stroke={asp.color}
                        strokeWidth={isConnected ? 4.8 : 3.2}
                        strokeOpacity={isConnected ? 0.2 : 0.1}
                        strokeLinecap="round"
                      />
                    )}
                    <line
                      x1={pA.x}
                      y1={pA.y}
                      x2={pB.x}
                      y2={pB.y}
                      stroke={asp.color}
                      strokeWidth={isConnected ? Math.max(1.9, baseWidth + 0.85) : baseWidth}
                      strokeDasharray={asp.dashed ? '3.5 2.8' : isConnected ? '8 3.5' : undefined}
                      strokeOpacity={isDimmed ? 0.09 : isConnected ? 0.96 : baseOpacity}
                      strokeLinecap="round"
                      className={
                        isConnected
                          ? 'orias-bc-aspect-flow transition-opacity duration-200'
                          : 'transition-opacity duration-200'
                      }
                    />
                    {/* Tiny Aspect Node Gem on Exact (<1.5°) Aspects */}
                    {isExact && !isDimmed && Math.hypot(midX - CX, midY - CY) > 22 && (
                      <circle
                        cx={midX}
                        cy={midY}
                        r={isConnected ? 2.8 : 1.9}
                        fill="#FFFFFF"
                        stroke={asp.color}
                        strokeWidth="1.05"
                      />
                    )}
                  </g>
                );
              })}

              {/* Delicate Jeweled Aspect Vertices on Inner Circle */}
              {planetLayouts.map((item) => {
                const meta = getAstrologyIconById(item.placement.id);
                if (!meta) return null;
                const aspectDotPt = eclipticToWheelPoint(
                  item.trueLongitude,
                  normAsc,
                  CX,
                  CY,
                  R_ASPECT
                );
                const isSelected = activeSelected === item.placement.id;
                const isPartner = activeSelected !== null && connectedPlanetIds.has(item.placement.id);
                const isDimmed = activeSelected !== null && !isPartner;

                return (
                  <circle
                    key={`asp-dot-${item.placement.id}`}
                    cx={aspectDotPt.x}
                    cy={aspectDotPt.y}
                    r={isSelected ? 4.2 : isPartner ? 3 : 2.1}
                    fill={isSelected ? '#FFD426' : meta.palette.stroke}
                    stroke={isSelected ? '#1A1429' : '#FFFFFF'}
                    strokeWidth={isSelected ? 1.2 : 0.75}
                    fillOpacity={isDimmed ? 0.2 : 0.95}
                    aria-hidden="true"
                  />
                );
              })}
            </g>
          )}

          {/* 6. HEIRLOOM 12-POINT COMPASS ROSE CENTERPIECE */}
          <g aria-hidden="true" className="orias-bc-star-pulse">
            <circle
              cx={CX}
              cy={CY}
              r="18"
              fill="rgba(255, 255, 255, 0.92)"
              stroke={`url(#${prismRingGradId})`}
              strokeWidth="1.15"
            />
            <circle
              cx={CX}
              cy={CY}
              r="14.5"
              fill="none"
              stroke="#C6B5F6"
              strokeWidth="0.6"
              strokeDasharray="1.5 2.4"
            />
            {/* 8 Fine Micro Compass Ticks */}
            {Array.from({ length: 8 }).map((_, idx) => {
              const deg = idx * 45;
              const rad = (deg * Math.PI) / 180;
              const isDiag = deg % 90 !== 0;
              return (
                <line
                  key={deg}
                  x1={CX + Math.cos(rad) * (isDiag ? 5 : 9.5)}
                  y1={CY + Math.sin(rad) * (isDiag ? 5 : 9.5)}
                  x2={CX + Math.cos(rad) * (isDiag ? 11.5 : 13.5)}
                  y2={CY + Math.sin(rad) * (isDiag ? 11.5 : 13.5)}
                  stroke={isDiag ? '#7C5AF0' : '#49A6F2'}
                  strokeWidth={isDiag ? 0.95 : 0.75}
                  strokeLinecap="round"
                  opacity={isDiag ? 0.65 : 0.55}
                />
              );
            })}
            {/* Primary 4-Point Citrine Star */}
            <path
              d={fourPointStarPath(CX, CY, 10)}
              fill="#FFD426"
              stroke="#1A1429"
              strokeWidth="0.95"
              strokeLinejoin="round"
            />
            <circle cx={CX} cy={CY} r="2.2" fill="#FFFFFF" stroke="#5227CC" strokeWidth="0.5" />
          </g>

          {/* 7. CLICK-ONLY PRECISION SIGHTLINE (Accurate Zodiac Degree + House Drop Point) */}
          {selectedSightline && (
            <g
              aria-hidden="true"
              data-testid={`${testId}-precision-sightline`}
              className="pointer-events-none"
            >
              <line
                x1={selectedSightline.exactTickOuter.x}
                y1={selectedSightline.exactTickOuter.y}
                x2={selectedSightline.aspectDotPt.x}
                y2={selectedSightline.aspectDotPt.y}
                stroke={selectedSightline.color}
                strokeWidth="5"
                strokeOpacity="0.14"
                strokeLinecap="round"
              />
              <line
                x1={selectedSightline.exactTickOuter.x}
                y1={selectedSightline.exactTickOuter.y}
                x2={selectedSightline.aspectDotPt.x}
                y2={selectedSightline.aspectDotPt.y}
                stroke={selectedSightline.color}
                strokeWidth="1.7"
                strokeDasharray={selectedSightline.isOffset ? '4 3' : undefined}
                strokeLinecap="round"
              />
              {selectedSightline.isOffset && (
                <line
                  x1={selectedSightline.exactTickInner.x}
                  y1={selectedSightline.exactTickInner.y}
                  x2={selectedSightline.nodePt.x}
                  y2={selectedSightline.nodePt.y}
                  stroke={selectedSightline.color}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              )}
              <circle
                cx={selectedSightline.exactTickOuter.x}
                cy={selectedSightline.exactTickOuter.y}
                r="5.5"
                fill="none"
                stroke={selectedSightline.color}
                strokeWidth="1.35"
                className="orias-bc-pin-pulse"
              />
              <circle
                cx={selectedSightline.exactTickOuter.x}
                cy={selectedSightline.exactTickOuter.y}
                r="4"
                fill="#FFD426"
                stroke="#1A1429"
                strokeWidth="1.2"
              />
            </g>
          )}

          {/* 8. TETHERED BARE FLOATING PLANET GLYPHS + DEGREE MICRO-LABELS & PRECISION LEADER TICKS */}
          <g data-testid={`${testId}-planets`}>
            {planetLayouts.map((item) => {
              const meta = getAstrologyIconById(item.placement.id);
              if (!meta) return null;

              const nodePt = eclipticToWheelPoint(
                item.displayLongitude,
                normAsc,
                CX,
                CY,
                R_PLANET_ORBIT
              );
              const degLabelPt = eclipticToWheelPoint(
                item.displayLongitude,
                normAsc,
                CX,
                CY,
                R_DEGREE_LABEL
              );
              const trueTickPt = eclipticToWheelPoint(
                item.trueLongitude,
                normAsc,
                CX,
                CY,
                R_TICK_INNER
              );
              const leaderEndPt = eclipticToWheelPoint(
                item.displayLongitude,
                normAsc,
                CX,
                CY,
                R_PLANET_ORBIT + 11.5
              );

              const isSelected = activeSelected === item.placement.id;
              const isPartner = activeSelected !== null && connectedPlanetIds.has(item.placement.id);
              const isDimmed = activeSelected !== null && !isPartner;

              return (
                <g
                  key={item.placement.id}
                  role="button"
                  tabIndex={0}
                  data-testid={`${testId}-planet-${item.placement.id}`}
                  aria-pressed={isSelected}
                  aria-label={`${meta.label} (${meta.name}) di ${item.signPos.formatted}, Rumah ${item.house}${
                    item.placement.retrograde ? ', Retrograde' : ''
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTogglePlanet(item.placement);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      handleTogglePlanet(item.placement);
                    }
                  }}
                  style={{ opacity: isDimmed ? 0.32 : 1 }}
                  className="orias-bc-planet-node cursor-pointer transition-opacity duration-200 focus:outline-none"
                >
                  {/* Whisper-Thin Precision Leader Tether Connecting Glyph to Exact Sky Degree */}
                  {!isSelected && (
                    <g aria-hidden="true" className="pointer-events-none">
                      <line
                        x1={trueTickPt.x}
                        y1={trueTickPt.y}
                        x2={leaderEndPt.x}
                        y2={leaderEndPt.y}
                        stroke={meta.palette.stroke}
                        strokeWidth="0.65"
                        strokeOpacity="0.45"
                        strokeLinecap="round"
                      />
                      <circle
                        cx={trueTickPt.x}
                        cy={trueTickPt.y}
                        r="1.7"
                        fill={meta.palette.stroke}
                        stroke="#FFFFFF"
                        strokeWidth="0.6"
                      />
                    </g>
                  )}

                  {/* Subtle Micro Degree Tag (Clean Tabular Coordinate Nestled Inside Orbit) */}
                  <text
                    x={degLabelPt.x}
                    y={degLabelPt.y + 2.2}
                    textAnchor="middle"
                    fontSize="6.1"
                    fontFamily="var(--font-mono, monospace)"
                    fontWeight={isSelected ? '800' : '700'}
                    fill={isSelected ? '#5227CC' : '#64708C'}
                    opacity={isSelected ? 1 : 0.78}
                    filter={`url(#${microLabelHaloFilterId})`}
                    aria-hidden="true"
                  >
                    {item.signPos.degree}°
                  </text>

                  {/* Invisible Generous Hit Target */}
                  <circle cx={nodePt.x} cy={nodePt.y} r="16.5" fill="transparent" />

                  {/* CLICKED STATE ONLY: Enchanted Crystal Selection Ring + Orbiting Sparkles */}
                  {isSelected && (
                    <g aria-hidden="true">
                      <circle
                        cx={nodePt.x}
                        cy={nodePt.y}
                        r="21"
                        fill={meta.palette.stroke}
                        fillOpacity="0.12"
                      />
                      <circle
                        cx={nodePt.x}
                        cy={nodePt.y}
                        r="19"
                        fill="none"
                        stroke={`url(#${prismRingGradId})`}
                        strokeWidth="1.5"
                        strokeDasharray="4 3.5"
                        className="orias-bc-orbit-spin"
                      />
                      <circle
                        cx={nodePt.x}
                        cy={nodePt.y}
                        r="15"
                        fill={meta.palette.badgeBg}
                        stroke={meta.palette.stroke}
                        strokeWidth="1.8"
                      />
                      <path
                        d={fourPointStarPath(nodePt.x + 13.5, nodePt.y - 13, 4.2)}
                        fill="#FFD426"
                        stroke="#1A1429"
                        strokeWidth="0.7"
                        className="orias-bc-twinkle"
                      />
                      <path
                        d={fourPointStarPath(nodePt.x - 14, nodePt.y + 12, 3)}
                        fill="#49A6F2"
                        stroke="#1A1429"
                        strokeWidth="0.6"
                        className="orias-bc-twinkle"
                        style={{ animationDelay: '0.8s' }}
                      />
                    </g>
                  )}

                  {/* Subtle Soft Aura Behind Aspected Partner Planets */}
                  {!isSelected && isPartner && (
                    <circle
                      cx={nodePt.x}
                      cy={nodePt.y}
                      r="13.5"
                      fill={meta.palette.badgeBg}
                      fillOpacity="0.75"
                      aria-hidden="true"
                    />
                  )}

                  {/* Bare Floating Orias Astrology Planet Icon */}
                  <g
                    className="orias-bc-planet-glyph"
                    filter={isSelected ? undefined : `url(#${glyphHaloFilterId})`}
                  >
                    <g
                      transform={`translate(${(nodePt.x - 10.5).toFixed(2)}, ${(nodePt.y - 10.5).toFixed(2)})`}
                    >
                      <OriasAstrologyIcon
                        id={item.placement.id}
                        size={21}
                        strokeWidth={1.9}
                        active={isSelected}
                        showSpark={false}
                      />
                    </g>
                  </g>

                  {/* Tiny Crisp Retrograde 'R' Micro-Badge */}
                  {item.placement.retrograde && (
                    <g
                      transform={`translate(${(nodePt.x + 11.2).toFixed(1)}, ${(nodePt.y + 9.2).toFixed(1)})`}
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r="5"
                        fill="#FFF3E8"
                        stroke="#D94826"
                        strokeWidth="1.05"
                      />
                      <text
                        x="0"
                        y="2.5"
                        textAnchor="middle"
                        fontSize="6.6"
                        fontWeight="800"
                        fontFamily="var(--font-mono, monospace)"
                        fill="#B43414"
                      >
                        R
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          {/* 9. TOPMOST FLOATING DEGREE PILL (Perched Outside Rim — Full Degree & Minute!) */}
          {selectedSightline && (
            <g aria-hidden="true" className="pointer-events-none">
              <line
                x1={selectedSightline.rimAnchorPt.x}
                y1={selectedSightline.rimAnchorPt.y}
                x2={selectedSightline.badgePt.x}
                y2={selectedSightline.badgePt.y}
                stroke={selectedSightline.color}
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeOpacity="0.82"
              />
              <circle
                cx={selectedSightline.rimAnchorPt.x}
                cy={selectedSightline.rimAnchorPt.y}
                r="2.4"
                fill="#FFD426"
                stroke="#1A1429"
                strokeWidth="0.9"
              />
              <g
                transform={`translate(${selectedSightline.badgePt.x.toFixed(1)}, ${selectedSightline.badgePt.y.toFixed(1)})`}
              >
                <rect
                  x="-21"
                  y="-7.5"
                  width="42"
                  height="17"
                  rx="8.5"
                  fill={selectedSightline.color}
                  fillOpacity="0.28"
                />
                <rect
                  x="-21"
                  y="-9"
                  width="42"
                  height="17"
                  rx="8.5"
                  fill="#FFFFFF"
                  stroke={selectedSightline.color}
                  strokeWidth="1.4"
                />
                <text
                  x="0"
                  y="2.5"
                  textAnchor="middle"
                  fontSize="8.2"
                  fontWeight="800"
                  fontFamily="var(--font-mono, monospace)"
                  fill="#1A1429"
                >
                  {selectedSightline.degText}
                </text>
              </g>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}

/** Backwards-compatible aliases */
export type OriasBirthChartProps = OriasAstrologyChartProps;
export const OriasBirthChart = OriasAstrologyChart;
