import { useId, useMemo, useState } from 'react';
import {
  ASTROLOGY_ELEMENT_META,
  ORIAS_ASTROLOGY_SIGNS,
  getAstrologyIconById,
  type OriasAstrologyPlanetId,
} from '../../lib/catalogs/Icons/astrology';
import {
  BIRTH_CHART_ASPECT_DEFINITIONS,
  buildEqualHouseCusps,
  buildWedgePath,
  computeBirthChartAspects,
  eclipticToWheelPoint,
  longitudeToSignDegree,
  normalizeLongitude,
  resolvePlanetLayouts,
  type OriasBirthChartAspect,
  type OriasBirthChartPlacement,
} from '../../lib/utils/Charts/astrology';
import { OriasAstrologyIcon } from '../Icons/Astrology/OriasAstrologyIcon';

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

const ELEMENT_WEDGE_BG: Record<'api' | 'bumi' | 'udara' | 'air', string> = {
  api: '#FFF3E4',
  bumi: '#E9FCF4',
  udara: '#E8F6FF',
  air: '#F3EDFF',
};

const CX = 276;
const CY = 276;
const R_OUTER_FRAME = 238;
const R_ZODIAC_OUTER = 231;
const R_ZODIAC_INNER = 188;
const R_TICK_INNER = 180;
const R_PLANET_ORBIT = 152;
const R_HOUSE_OUTER = 125;
const R_HOUSE_INNER = 98;
const R_ASPECT = 96;

/** Decorative outer celestial stardust sparkles around the astrolabe perimeter */
const OUTER_SPARKLES = [
  { angleDeg: 28, r: 254, size: 6.5, color: '#FFD426', delay: '0s' },
  { angleDeg: 74, r: 258, size: 5, color: '#49A6F2', delay: '0.7s' },
  { angleDeg: 118, r: 255, size: 6, color: '#7C5AF0', delay: '1.3s' },
  { angleDeg: 158, r: 256, size: 4.8, color: '#FFD426', delay: '1.9s' },
  { angleDeg: 204, r: 255, size: 6.2, color: '#49A6F2', delay: '0.4s' },
  { angleDeg: 248, r: 257, size: 5.2, color: '#FFD426', delay: '1.1s' },
  { angleDeg: 296, r: 254, size: 6, color: '#7C5AF0', delay: '1.6s' },
  { angleDeg: 336, r: 256, size: 4.8, color: '#49A6F2', delay: '2.2s' },
] as const;

/** Delicate stardust pinpoints inside the inner celestial sky dome */
const CORE_STARDUST = [
  { dx: -54, dy: -36, r: 1.4, color: '#7C5AF0', delay: '0.2s' },
  { dx: 46, dy: -48, r: 1.6, color: '#FFD426', delay: '0.9s' },
  { dx: 64, dy: 14, r: 1.3, color: '#49A6F2', delay: '1.5s' },
  { dx: -62, dy: 28, r: 1.5, color: '#FFD426', delay: '0.6s' },
  { dx: -18, dy: 64, r: 1.4, color: '#49A6F2', delay: '1.8s' },
  { dx: 34, dy: 56, r: 1.3, color: '#7C5AF0', delay: '1.2s' },
  { dx: 12, dy: -66, r: 1.3, color: '#49A6F2', delay: '2.1s' },
  { dx: -36, dy: -6, r: 1.1, color: '#7C5AF0', delay: '2.5s' },
] as const;

function fourPointStarPath(cx: number, cy: number, r: number): string {
  const ir = r * 0.28;
  return `M ${cx} ${cy - r} Q ${cx + ir * 0.4} ${cy - ir * 0.4} ${cx + r} ${cy} Q ${cx + ir * 0.4} ${cy + ir * 0.4} ${cx} ${cy + r} Q ${cx - ir * 0.4} ${cy + ir * 0.4} ${cx - r} ${cy} Q ${cx - ir * 0.4} ${cy - ir * 0.4} ${cx} ${cy - r} Z`;
}

/**
 * OriasAstrologyChart — Magical & Playful Circular Astrology Chart Wheel
 * Built with Orias 4-color crystal astrolabe aesthetics, luminous elemental zodiac wedges,
 * bare floating planet glyphs in idle view, and on-click precision celestial sightlines
 * revealing exact zodiac degree, house sector, and glowing aspect geometry.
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
  showLegend = true,
  selectedPlanetId,
  onSelectPlanet,
  size = 470,
  ariaLabel = 'Diagram Astrology Chart Orias',
  className = '',
  testId = 'orias-astrology-chart',
}: OriasAstrologyChartProps) {
  const uid = useId().replace(/:/g, '');
  const prismRingGradId = `orias-bc-prism-${uid}`;
  const outerAuraGradId = `orias-bc-aura-${uid}`;
  const planetBandGradId = `orias-bc-band-${uid}`;
  const centerDomeGradId = `orias-bc-dome-${uid}`;
  const houseHighlightGradId = `orias-bc-house-hi-${uid}`;
  const glyphHaloFilterId = `orias-bc-glyph-halo-${uid}`;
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

  const ascSign = longitudeToSignDegree(normAsc);
  const mcSign = longitudeToSignDegree(normMc);

  // Cardinal axis points
  const acOuter = eclipticToWheelPoint(normAsc, normAsc, CX, CY, R_OUTER_FRAME + 4);
  const dcOuter = eclipticToWheelPoint(normAsc + 180, normAsc, CX, CY, R_OUTER_FRAME + 4);
  const mcOuter = eclipticToWheelPoint(normMc, normAsc, CX, CY, R_OUTER_FRAME + 4);
  const icOuter = eclipticToWheelPoint(normMc + 180, normAsc, CX, CY, R_OUTER_FRAME + 4);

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
    // Place the floating degree pill cleanly outside the outer prism bezel
    // (sidestepping AC/DC/MC/IC badges if within 14°) so it NEVER overlaps planets or zodiac icons.
    const cardinals = [normAsc, normAsc + 180, normMc, normMc + 180];
    let badgeLon = selectedLayout.trueLongitude;
    for (const c of cardinals) {
      const signedDiff = normalizeLongitude(badgeLon - c + 180) - 180;
      if (Math.abs(signedDiff) < 14) {
        badgeLon = normalizeLongitude(c + (signedDiff >= 0 ? 14 : -14));
      }
    }
    const badgeSvgRad = ((180 - (badgeLon - normAsc)) * Math.PI) / 180;
    const radialHalf =
      14.5 * Math.abs(Math.cos(badgeSvgRad)) + 8.5 * Math.abs(Math.sin(badgeSvgRad));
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
      R_OUTER_FRAME + 5 + radialHalf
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
      degText: `${selectedLayout.signPos.degree}°`,
      color: selectedMeta.palette.stroke,
      badgeBg: selectedMeta.palette.badgeBg,
    };
  }, [selectedLayout, selectedMeta, normAsc, normMc]);

  return (
    <div
      data-testid={testId}
      className={`flex flex-col items-center gap-4 ${className}`}
    >
      {/* Main Circular Magical Orias Astrolabe Wheel */}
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
              <stop offset="84%" stopColor="#7C5AF0" stopOpacity="0.12" />
              <stop offset="93%" stopColor="#FFD426" stopOpacity="0.09" />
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
              <stop offset="34%" stopColor="#49A6F2" />
              <stop offset="68%" stopColor="#93D2FF" />
              <stop offset="100%" stopColor="#FFD426" />
            </linearGradient>

            {/* Pearlescent Planetary Band */}
            <radialGradient id={planetBandGradId} cx="50%" cy="50%" r="50%">
              <stop offset="52%" stopColor="#FAFBFD" />
              <stop offset="82%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F5F8FF" />
            </radialGradient>

            {/* Luminous Celestial Sky Dome (Aspect Core) */}
            <radialGradient id={centerDomeGradId} cx="46%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="56%" stopColor="#F6F9FF" />
              <stop offset="86%" stopColor="#ECE9FF" />
              <stop offset="100%" stopColor="#E1ECFF" />
            </radialGradient>

            {/* Clicked House Sector Luminous Wash */}
            <radialGradient id={houseHighlightGradId} cx="50%" cy="50%" r="50%">
              <stop offset="48%" stopColor="#5227CC" stopOpacity="0.14" />
              <stop offset="78%" stopColor="#49A6F2" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FFD426" stopOpacity="0.15" />
            </radialGradient>

            {/* Dreamy Elemental Zodiac Gradients */}
            <radialGradient id={elemGradIds.api} cx="50%" cy="50%" r="52%">
              <stop offset="76%" stopColor="#FFF7ED" />
              <stop offset="100%" stopColor="#FFE9D0" />
            </radialGradient>
            <radialGradient id={elemGradIds.bumi} cx="50%" cy="50%" r="52%">
              <stop offset="76%" stopColor="#EFFDF7" />
              <stop offset="100%" stopColor="#D6F8E8" />
            </radialGradient>
            <radialGradient id={elemGradIds.udara} cx="50%" cy="50%" r="52%">
              <stop offset="76%" stopColor="#EFF8FF" />
              <stop offset="100%" stopColor="#D6EEFF" />
            </radialGradient>
            <radialGradient id={elemGradIds.air} cx="50%" cy="50%" r="52%">
              <stop offset="76%" stopColor="#F6F1FF" />
              <stop offset="100%" stopColor="#E7DCFF" />
            </radialGradient>

            <radialGradient id={elemActiveGradIds.api} cx="50%" cy="50%" r="52%">
              <stop offset="74%" stopColor="#FFE8CC" />
              <stop offset="100%" stopColor="#FFD4A3" />
            </radialGradient>
            <radialGradient id={elemActiveGradIds.bumi} cx="50%" cy="50%" r="52%">
              <stop offset="74%" stopColor="#D1FAE8" />
              <stop offset="100%" stopColor="#A7F3D3" />
            </radialGradient>
            <radialGradient id={elemActiveGradIds.udara} cx="50%" cy="50%" r="52%">
              <stop offset="74%" stopColor="#D4EEFF" />
              <stop offset="100%" stopColor="#A9DCFF" />
            </radialGradient>
            <radialGradient id={elemActiveGradIds.air} cx="50%" cy="50%" r="52%">
              <stop offset="74%" stopColor="#E6DAFF" />
              <stop offset="100%" stopColor="#CFB9FF" />
            </radialGradient>

            {/* Soft Pearl Halo Behind Bare Planet Glyphs (keeps them super legible without circles!) */}
            <filter id={glyphHaloFilterId} x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="0" stdDeviation="2.2" floodColor="#FFFFFF" floodOpacity="0.96" />
              <feDropShadow dx="0" dy="1.2" stdDeviation="1.4" floodColor="#5227CC" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* 0. ATMOSPHERIC PRISM AURA & TWINKLING OUTER CELESTIAL ORBIT */}
          <g aria-hidden="true">
            <circle cx={CX} cy={CY} r={R_OUTER_FRAME + 32} fill={`url(#${outerAuraGradId})`} />

            {/* Delicate Slow-Rotating Outer Astrolabe Dotted Track */}
            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER_FRAME + 10}
              fill="none"
              stroke={`url(#${prismRingGradId})`}
              strokeWidth="1"
              strokeDasharray="2 7"
              strokeOpacity="0.45"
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
                  strokeWidth="0.6"
                  strokeLinejoin="round"
                  className="orias-bc-twinkle"
                  style={{ animationDelay: sp.delay }}
                />
              );
            })}

            {/* Tactile 3D Pearl-White Outer Bezel + 4-Color Iridescent Prism Frame */}
            <circle
              cx={CX}
              cy={CY + 3}
              r={R_OUTER_FRAME}
              fill="rgba(82, 39, 204, 0.1)"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER_FRAME}
              fill="#FFFFFF"
              stroke={`url(#${prismRingGradId})`}
              strokeWidth="3.2"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER_FRAME - 3.6}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeOpacity="0.9"
            />
          </g>

          {/* 1. ZODIAC SIGN RING (12 Luminous Elemental Wedges + Cusp Star Gems) */}
          <g data-testid={`${testId}-zodiac-ring`}>
            {ORIAS_ASTROLOGY_SIGNS.map((sign, signIdx) => {
              const startLon = signIdx * 30;
              const endLon = startLon + 30;
              const startSvg = 180 - (startLon - normAsc);
              const endSvg = 180 - (endLon - normAsc);
              const element = sign.element ?? 'api';
              const isSignActive = selectedLayout?.signPos.signId === sign.id;
              const midPt = eclipticToWheelPoint(
                startLon + 15,
                normAsc,
                CX,
                CY,
                (R_ZODIAC_OUTER + R_ZODIAC_INNER) / 2
              );
              const cuspGemPt = eclipticToWheelPoint(startLon, normAsc, CX, CY, R_ZODIAC_OUTER);

              return (
                <g key={sign.id}>
                  <path
                    d={buildWedgePath(CX, CY, R_ZODIAC_INNER, R_ZODIAC_OUTER, startSvg, endSvg)}
                    fill={
                      isSignActive
                        ? `url(#${elemActiveGradIds[element]})`
                        : `url(#${elemGradIds[element]})`
                    }
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    className="transition-all duration-200"
                  />
                  {/* Subtle Crisp Sign Divider */}
                  <path
                    d={buildWedgePath(CX, CY, R_ZODIAC_INNER, R_ZODIAC_OUTER, startSvg, endSvg)}
                    fill="none"
                    stroke={isSignActive ? '#5227CC' : '#D5E0F2'}
                    strokeWidth={isSignActive ? '1.35' : '0.85'}
                    strokeOpacity={isSignActive ? 0.65 : 0.8}
                  />
                  {/* Tiny Diamond Cusp Gem on Outer Zodiac Rim */}
                  <path
                    d={fourPointStarPath(cuspGemPt.x, cuspGemPt.y, signIdx % 3 === 0 ? 4.4 : 2.8)}
                    fill={signIdx % 3 === 0 ? '#FFD426' : '#FFFFFF'}
                    stroke={signIdx % 3 === 0 ? '#5227CC' : '#93B4E8'}
                    strokeWidth="0.8"
                  />
                  {/* Element-Colored Crisp Zodiac Icon */}
                  <g
                    transform={`translate(${(midPt.x - 10.5).toFixed(2)}, ${(midPt.y - 10.5).toFixed(2)})`}
                  >
                    <OriasAstrologyIcon
                      id={sign.id}
                      size={21}
                      strokeWidth={1.8}
                      active={isSignActive}
                      showSpark={isSignActive}
                    />
                  </g>
                </g>
              );
            })}
          </g>

          {/* 2. PEARLESCENT PLANETARY BAND & DEGREE TICK RING */}
          <circle
            cx={CX}
            cy={CY}
            r={R_ZODIAC_INNER}
            fill={`url(#${planetBandGradId})`}
            stroke="#C9D7EE"
            strokeWidth="1.4"
          />

          {/* Subtle Starry Planetary Orbit Guide */}
          <circle
            cx={CX}
            cy={CY}
            r={R_PLANET_ORBIT}
            fill="none"
            stroke="#D7E3F5"
            strokeWidth="0.9"
            strokeDasharray="2 5"
            strokeOpacity="0.85"
            aria-hidden="true"
          />

          {showDegreeTicks && (
            <g aria-hidden="true">
              {Array.from({ length: 72 }).map((_, i) => {
                const lon = i * 5;
                const isSignBoundary = lon % 30 === 0;
                const isDecan = lon % 10 === 0;
                const inner = isSignBoundary
                  ? R_TICK_INNER - 2.5
                  : isDecan
                  ? R_TICK_INNER + 1
                  : R_TICK_INNER + 3.5;
                const p1 = eclipticToWheelPoint(lon, normAsc, CX, CY, R_ZODIAC_INNER);
                const p2 = eclipticToWheelPoint(lon, normAsc, CX, CY, inner);
                return (
                  <line
                    key={lon}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isSignBoundary ? '#6D44EA' : isDecan ? '#93A8C8' : '#CFD9EA'}
                    strokeWidth={isSignBoundary ? 1.5 : 0.85}
                    strokeLinecap="round"
                  />
                );
              })}
              <circle cx={CX} cy={CY} r={R_TICK_INNER} fill="none" stroke="#E4ECF8" strokeWidth="0.9" />
            </g>
          )}

          {/* 3. CLICKED HOUSE SECTOR LUMINOUS HIGHLIGHT (Shown ONLY on planet click!) */}
          {selectedHouseWedge && (
            <path
              d={selectedHouseWedge}
              fill={`url(#${houseHighlightGradId})`}
              stroke="#7C5AF0"
              strokeWidth="1.15"
              strokeOpacity="0.4"
              aria-hidden="true"
            />
          )}

          {/* 4. 12 HOUSES RING, CUSPS & TACTILE 3D CARDINAL EMBLEMS (AC/DC · MC/IC) */}
          <circle
            cx={CX}
            cy={CY}
            r={R_HOUSE_OUTER}
            fill="rgba(255,255,255,0.68)"
            stroke="#D6E1F2"
            strokeWidth="1.1"
          />
          <circle
            cx={CX}
            cy={CY}
            r={R_HOUSE_INNER}
            fill={`url(#${centerDomeGradId})`}
            stroke="#C6D5EE"
            strokeWidth="1.35"
          />

          {/* Subtle Concentric Celestial Circles + Twinkling Micro-Stars inside Core */}
          <g aria-hidden="true">
            <circle
              cx={CX}
              cy={CY}
              r={R_ASPECT * 0.68}
              fill="none"
              stroke="#C9D8F2"
              strokeWidth="0.75"
              strokeDasharray="2 4"
              strokeOpacity="0.55"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_ASPECT * 0.36}
              fill="none"
              stroke="#D8CEFA"
              strokeWidth="0.75"
              strokeOpacity="0.5"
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

                // Midpoint for house numeral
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

                return (
                  <g key={houseNum}>
                    <line
                      x1={pInner.x}
                      y1={pInner.y}
                      x2={pOuter.x}
                      y2={pOuter.y}
                      stroke={isCardinal ? '#5227CC' : '#D9E3F3'}
                      strokeWidth={isCardinal ? 1.65 : 0.95}
                      strokeDasharray={isCardinal ? undefined : '2.5 3.5'}
                      strokeOpacity={isCardinal ? 0.68 : 0.9}
                    />
                    {isHouseSelected && (
                      <circle
                        cx={numPt.x}
                        cy={numPt.y}
                        r="9.5"
                        fill="#EFE9FF"
                        stroke="#5227CC"
                        strokeWidth="1.2"
                      />
                    )}
                    <text
                      x={numPt.x}
                      y={numPt.y + 3.5}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="var(--font-mono, monospace)"
                      fontWeight={isHouseSelected ? '800' : '600'}
                      fill={isHouseSelected ? '#5227CC' : '#6A738C'}
                    >
                      {houseNum}
                    </text>
                  </g>
                );
              })}

              {/* Tactile 3D Orias Crystal Cardinal Angle Badges: AC, DC, MC, IC */}
              {[
                {
                  label: 'AC',
                  pt: acOuter,
                  bg: '#5227CC',
                  shadow: '#2F1184',
                  fg: '#FFFFFF',
                  spark: '#FFD426',
                  dx: -19,
                  dy: 0,
                },
                {
                  label: 'DC',
                  pt: dcOuter,
                  bg: '#0A549E',
                  shadow: '#073566',
                  fg: '#FFFFFF',
                  spark: '#93D2FF',
                  dx: 19,
                  dy: 0,
                },
                {
                  label: 'MC',
                  pt: mcOuter,
                  bg: '#FFD426',
                  shadow: '#C79B00',
                  fg: '#1A1429',
                  spark: '#5227CC',
                  dx: 0,
                  dy: -17,
                },
                {
                  label: 'IC',
                  pt: icOuter,
                  bg: '#E8F5FF',
                  shadow: '#7BBCEB',
                  fg: '#0A549E',
                  spark: '#49A6F2',
                  dx: 0,
                  dy: 17,
                },
              ].map((ang) => {
                const bx = ang.pt.x + ang.dx;
                const by = ang.pt.y + ang.dy;
                return (
                  <g
                    key={ang.label}
                    transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)})`}
                    aria-hidden="true"
                  >
                    {/* Tactile 3D Lip */}
                    <rect
                      x="-15"
                      y="-7.5"
                      width="30"
                      height="18"
                      rx="9"
                      fill={ang.shadow}
                    />
                    {/* Badge Face */}
                    <rect
                      x="-15"
                      y="-9.5"
                      width="30"
                      height="18"
                      rx="9"
                      fill={ang.bg}
                      stroke="#1A1429"
                      strokeWidth="1.25"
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
                    {/* Mini Corner Sparkle */}
                    <path
                      d={fourPointStarPath(12.5, -8, 3.2)}
                      fill={ang.spark}
                      stroke="#1A1429"
                      strokeWidth="0.55"
                    />
                  </g>
                );
              })}
            </g>
          )}

          {/* 5. INNER ASPECT WEB */}
          {showAspects && (
            <g data-testid={`${testId}-aspects`}>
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

                return (
                  <g key={asp.id}>
                    {isConnected && (
                      <line
                        x1={pA.x}
                        y1={pA.y}
                        x2={pB.x}
                        y2={pB.y}
                        stroke={asp.color}
                        strokeWidth="5"
                        strokeOpacity="0.18"
                        strokeLinecap="round"
                      />
                    )}
                    <line
                      x1={pA.x}
                      y1={pA.y}
                      x2={pB.x}
                      y2={pB.y}
                      stroke={asp.color}
                      strokeWidth={isConnected ? 2.2 : 1.15}
                      strokeDasharray={asp.dashed ? '4 3' : isConnected ? '8 4' : undefined}
                      strokeOpacity={isDimmed ? 0.13 : isConnected ? 0.96 : 0.54}
                      strokeLinecap="round"
                      className={
                        isConnected
                          ? 'orias-bc-aspect-flow transition-opacity duration-200'
                          : 'transition-opacity duration-200'
                      }
                    />
                  </g>
                );
              })}

              {/* Delicate Pearlescent Aspect Vertices on Inner Circle */}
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
                    r={isSelected ? 4 : isPartner ? 2.8 : 2}
                    fill={isSelected ? '#FFD426' : meta.palette.stroke}
                    stroke={isSelected ? '#1A1429' : '#FFFFFF'}
                    strokeWidth={isSelected ? 1.2 : 0.7}
                    fillOpacity={isDimmed ? 0.2 : 0.92}
                    aria-hidden="true"
                  />
                );
              })}
            </g>
          )}

          {/* 6. PLAYFUL BREATHING ORIAS COMPASS STAR AT CENTER */}
          <g aria-hidden="true" className="orias-bc-star-pulse">
            <circle
              cx={CX}
              cy={CY}
              r="14"
              fill="rgba(255, 255, 255, 0.88)"
              stroke={`url(#${prismRingGradId})`}
              strokeWidth="1.25"
            />
            {/* Secondary Diagonal Lavender Rays */}
            <path
              d={`M ${CX - 5.2} ${CY - 5.2} L ${CX + 5.2} ${CY + 5.2} M ${CX + 5.2} ${CY - 5.2} L ${CX - 5.2} ${CY + 5.2}`}
              stroke="#7C5AF0"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.65"
            />
            {/* Crisp Primary 4-Point Citrine Star */}
            <path
              d={fourPointStarPath(CX, CY, 8.5)}
              fill="#FFD426"
              stroke="#1A1429"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <circle cx={CX} cy={CY} r="2" fill="#FFFFFF" />
          </g>

          {/* 7. CLICK-ONLY PRECISION SIGHTLINE (Accurate Zodiac Degree + House Drop Point!) */}
          {selectedSightline && (
            <g
              aria-hidden="true"
              data-testid={`${testId}-precision-sightline`}
              className="pointer-events-none"
            >
              {/* Soft Luminous Glow Along Exact True-Longitude Ray (Zodiac -> House/Aspect Core) */}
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

              {/* Crisp Exact True-Longitude Sightline Straight From Zodiac Degree Into House */}
              <line
                x1={selectedSightline.exactTickOuter.x}
                y1={selectedSightline.exactTickOuter.y}
                x2={selectedSightline.aspectDotPt.x}
                y2={selectedSightline.aspectDotPt.y}
                stroke={selectedSightline.color}
                strokeWidth="1.75"
                strokeDasharray={selectedSightline.isOffset ? '4 3' : undefined}
                strokeLinecap="round"
              />

              {/* If the Planet Icon Was Nudged for Anti-Collision, Connect Icon to Its Exact Tick */}
              {selectedSightline.isOffset && (
                <line
                  x1={selectedSightline.exactTickInner.x}
                  y1={selectedSightline.exactTickInner.y}
                  x2={selectedSightline.nodePt.x}
                  y2={selectedSightline.nodePt.y}
                  stroke={selectedSightline.color}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              )}

              {/* Pulsing Halo & Jeweled Pin-Dot at Exact Zodiac Degree */}
              <circle
                cx={selectedSightline.exactTickOuter.x}
                cy={selectedSightline.exactTickOuter.y}
                r="5.5"
                fill="none"
                stroke={selectedSightline.color}
                strokeWidth="1.4"
                className="orias-bc-pin-pulse"
              />
              <circle
                cx={selectedSightline.exactTickOuter.x}
                cy={selectedSightline.exactTickOuter.y}
                r="4.2"
                fill="#FFD426"
                stroke="#1A1429"
                strokeWidth="1.25"
              />
            </g>
          )}

          {/* 8. BARE FLOATING PLANET GLYPHS (Enclosing Crystal Ring Appears ONLY When Clicked!) */}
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
                  style={{ opacity: isDimmed ? 0.34 : 1 }}
                  className="orias-bc-planet-node cursor-pointer transition-opacity duration-200 focus:outline-none"
                >
                  {/* Invisible Generous Hit Target so Bare Glyphs Are Effortless to Click */}
                  <circle cx={nodePt.x} cy={nodePt.y} r="17" fill="transparent" />

                  {/* CLICKED STATE ONLY: Enchanted Crystal Selection Ring + Orbiting Sparkles */}
                  {isSelected && (
                    <g aria-hidden="true">
                      {/* Soft Outer Aura */}
                      <circle
                        cx={nodePt.x}
                        cy={nodePt.y}
                        r="21"
                        fill={meta.palette.stroke}
                        fillOpacity="0.12"
                      />
                      {/* Rotating Dashed Astral Ring */}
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
                      {/* Crisp Glowing Medallion Backing Behind Clicked Planet */}
                      <circle
                        cx={nodePt.x}
                        cy={nodePt.y}
                        r="15"
                        fill={meta.palette.badgeBg}
                        stroke={meta.palette.stroke}
                        strokeWidth="1.8"
                      />
                      {/* Tiny Playful Corner Sparkles on Selected Ring */}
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

                  {/* Subtle Soft Aura Behind Aspected Partner Planets (No Enclosing Circle!) */}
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
                      transform={`translate(${(nodePt.x + 11.5).toFixed(1)}, ${(nodePt.y + 9.5).toFixed(1)})`}
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r="5.2"
                        fill="#FFF3E8"
                        stroke="#D94826"
                        strokeWidth="1.05"
                      />
                      <text
                        x="0"
                        y="2.6"
                        textAnchor="middle"
                        fontSize="6.8"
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

          {/* 9. TOPMOST FLOATING DEGREE PILL (Perched Outside Rim — Never Overlapped by Planets!) */}
          {selectedSightline && (
            <g aria-hidden="true" className="pointer-events-none">
              <line
                x1={selectedSightline.rimAnchorPt.x}
                y1={selectedSightline.rimAnchorPt.y}
                x2={selectedSightline.badgePt.x}
                y2={selectedSightline.badgePt.y}
                stroke={selectedSightline.color}
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeOpacity="0.8"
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
                {/* Soft 3D Crystal Lip */}
                <rect
                  x="-14.5"
                  y="-7"
                  width="29"
                  height="17"
                  rx="8.5"
                  fill={selectedSightline.color}
                  fillOpacity="0.28"
                />
                {/* Crisp Badge Face */}
                <rect
                  x="-14.5"
                  y="-8.5"
                  width="29"
                  height="17"
                  rx="8.5"
                  fill="#FFFFFF"
                  stroke={selectedSightline.color}
                  strokeWidth="1.45"
                />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  fontSize="8.8"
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

      {/* Live Clicked Planet / Chart Summary Strip */}
      <div
        data-testid={`${testId}-readout`}
        className="w-full max-w-[490px] rounded-[16px] bg-gradient-to-r from-[#FAF8FF] via-[#F7FBFF] to-[#FFFDF4] border border-[#D8E2F4] px-4 py-3 text-xs shadow-[0_6px_18px_-14px_rgba(82,39,204,0.28)]"
      >
        {selectedLayout && selectedMeta ? (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 min-w-0">
                <OriasAstrologyIcon id={selectedMeta.id} size={20} active />
                <span className="font-display font-bold text-[#1A1429]">
                  {selectedMeta.label} ({selectedMeta.name})
                </span>
                {selectedLayout.placement.retrograde && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#FFF3E8] border border-[#FBC28A] font-mono text-[10px] font-bold text-[#B43414]">
                    Retrograde
                  </span>
                )}
              </div>

              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#5227CC]">
                <OriasAstrologyIcon
                  id={selectedLayout.signPos.signId}
                  size={16}
                  active
                  showSpark={false}
                />
                <span>{selectedLayout.signPos.formatted}</span>
                <span className="text-[#94A3B8]">·</span>
                <span>Rumah {selectedLayout.house}</span>
              </div>
            </div>

            {selectedAspects.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1.5 border-t border-[#E3EAF6]">
                {selectedAspects.map((asp) => {
                  const otherId = asp.from === selectedMeta.id ? asp.to : asp.from;
                  const otherMeta = getAstrologyIconById(otherId);
                  return (
                    <span
                      key={asp.id}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#DCE4F2] font-mono text-[10px] text-[#1A1429]"
                    >
                      <span style={{ color: asp.color }} className="font-bold">
                        {asp.symbol}
                      </span>
                      <span>{asp.label}</span>
                      <span className="font-semibold">{otherMeta?.label ?? otherId}</span>
                      <span className="text-[#64748B]">({asp.orb}°)</span>
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[#545A6E]">
            <div className="inline-flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#5227CC] text-white">
                AC
              </span>
              <OriasAstrologyIcon id={ascSign.signId} size={16} showSpark={false} />
              <span className="font-semibold text-[#1A1429]">{ascSign.formatted}</span>
            </div>
            <div className="inline-flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFD426] text-[#1A1429]">
                MC
              </span>
              <OriasAstrologyIcon id={mcSign.signId} size={16} showSpark={false} />
              <span className="font-semibold text-[#1A1429]">{mcSign.formatted}</span>
            </div>
            <span className="text-[11px] text-[#64748B] w-full sm:w-auto">
              Klik planet untuk melihat garis titik akurat di zodiak, rumah &amp; aspeknya.
            </span>
          </div>
        )}
      </div>

      {/* Aspect Legend */}
      {showLegend && showAspects && (
        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px]">
          {BIRTH_CHART_ASPECT_DEFINITIONS.map((def) => (
            <span
              key={def.type}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#DCE4F2] text-[#545A6E] shadow-[0_1.5px_0_rgba(212,219,230,0.65)]"
            >
              <span
                aria-hidden="true"
                className="w-3.5 h-0.5 rounded-full"
                style={{
                  backgroundColor: def.dashed ? 'transparent' : def.color,
                  borderTop: def.dashed ? `2px dashed ${def.color}` : undefined,
                }}
              />
              <span className="font-mono font-bold" style={{ color: def.color }}>
                {def.symbol}
              </span>
              <span className="font-medium text-[#1A1429]">{def.label}</span>
            </span>
          ))}
        </div>
      )}

      {/* Element Color Micro-Reference */}
      {showLegend && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-[10.5px] font-mono text-[#545A6E]">
          {(['api', 'bumi', 'udara', 'air'] as const).map((el) => {
            const meta = ASTROLOGY_ELEMENT_META[el];
            return (
              <span key={el} className="inline-flex items-center gap-1">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full border"
                  style={{
                    backgroundColor: ELEMENT_WEDGE_BG[el],
                    borderColor: meta.palette.stroke,
                  }}
                />
                <span>{meta.label}</span>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Backwards-compatible aliases */
export type OriasBirthChartProps = OriasAstrologyChartProps;
export const OriasBirthChart = OriasAstrologyChart;

