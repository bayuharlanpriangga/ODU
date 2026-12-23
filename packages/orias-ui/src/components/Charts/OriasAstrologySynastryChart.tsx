import { useId, useMemo, useState } from 'react';
import {
  ORIAS_ASTROLOGY_SIGNS,
  getAstrologyIconById,
  type OriasAstrologyPlanetId,
} from '../../lib/catalogs/Icons/astrology';
import {
  BIRTH_CHART_ASPECT_DEFINITIONS,
  buildEqualHouseCusps,
  buildWedgePath,
  computeSynastryAspects,
  eclipticToWheelPoint,
  longitudeToSignDegree,
  normalizeLongitude,
  resolvePlanetLayouts,
  type OriasBirthChartAspectType,
  type OriasBirthChartPlacement,
  type OriasSynastryAspect,
  type OriasSynastryPerson,
} from '../../lib/utils/Charts/astrology';
import { OriasBadge } from '../AvatarTag/Badge/OriasBadge';
import { OriasButton } from '../Buttons/OriasButton';
import { OriasAstrologyIcon } from '../Icons/Astrology/OriasAstrologyIcon';
import { OriasTabs } from '../Tabs/OriasTabs';

export type OriasSynastryOwner = 'inner' | 'outer';

export interface OriasSynastrySelection {
  owner: OriasSynastryOwner;
  planetId: OriasAstrologyPlanetId;
}

export type OriasSynastryAspectFilter = 'all' | 'harmonious' | 'challenging';

export interface OriasAstrologySynastryChartProps {
  /** Person A — defaults to the inner wheel (houses & AC/MC anchor) */
  personA: OriasSynastryPerson;
  /** Person B — defaults to the outer planetary orbit */
  personB: OriasSynastryPerson;
  /** Optional explicit cross-aspects; auto-calculated via tight synastry orbs when omitted */
  aspects?: readonly OriasSynastryAspect[];
  /** Orb tightening factor for auto-computed synastry aspects (default 0.85 to keep wheel clean) */
  orbScale?: number;
  /** Render the cross-aspect web lines between A & B (default true) */
  showAspects?: boolean;
  /** Render 12 house cusp rays & house numbers of the inner person (default true) */
  showHouses?: boolean;
  /** Render outer degree tick ring (default true) */
  showDegreeTicks?: boolean;
  /** Render top person pair & aspect filter bar (default true) */
  showControls?: boolean;
  /** Render interactive aspect type legend pills below the wheel (default true) */
  showLegend?: boolean;
  /** Controlled swap state (when true, Person B becomes inner wheel & Person A becomes outer wheel) */
  swapped?: boolean;
  /** Callback when user toggles inner/outer perspective */
  onSwapChange?: (swapped: boolean) => void;
  /** Controlled selected planet (owner + planetId) */
  selection?: OriasSynastrySelection | null;
  /** Callback when a planet is selected or deselected */
  onSelectionChange?: (next: OriasSynastrySelection | null) => void;
  /** Max visual width of the circular Bi-Wheel in px (default 520) */
  size?: number;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

// Distinct, high-contrast Orias colors for Inner (A) vs Outer (B) orbits
const INNER_ACCENT = '#5227CC'; // Royal Amethyst
const INNER_SOFT = '#EFEAFE';
const OUTER_ACCENT = '#E11D48'; // Ruby Rose
const OUTER_SOFT = '#FFE4EE';

// Generous Bi-Wheel radial geometry on 620x620 viewBox
const CX = 310;
const CY = 310;
const R_OUTER_FRAME = 278;
const R_ZODIAC_OUTER = 271;
const R_ZODIAC_INNER = 230;
const R_TICK_INNER = 223;
const R_PLANET_OUTER_ORBIT = 202; // Person B (outer ring)
const R_ORBIT_DIVIDER = 181;
const R_PLANET_INNER_ORBIT = 160; // Person A (inner ring)
const R_HOUSE_OUTER = 138;
const R_HOUSE_INNER = 114;
const R_ASPECT = 112;

const OUTER_SPARKLES = [
  { angleDeg: 26, r: 294, size: 6.5, color: '#FFD426', delay: '0s' },
  { angleDeg: 72, r: 298, size: 5, color: '#49A6F2', delay: '0.7s' },
  { angleDeg: 118, r: 295, size: 6, color: '#E11D48', delay: '1.3s' },
  { angleDeg: 160, r: 296, size: 4.8, color: '#FFD426', delay: '1.9s' },
  { angleDeg: 206, r: 295, size: 6.2, color: '#7C5AF0', delay: '0.4s' },
  { angleDeg: 250, r: 297, size: 5.2, color: '#FFD426', delay: '1.1s' },
  { angleDeg: 298, r: 294, size: 6, color: '#49A6F2', delay: '1.6s' },
  { angleDeg: 338, r: 296, size: 4.8, color: '#E11D48', delay: '2.2s' },
] as const;

const CORE_STARDUST = [
  { dx: -62, dy: -40, r: 1.4, color: '#7C5AF0', delay: '0.2s' },
  { dx: 54, dy: -52, r: 1.6, color: '#FFD426', delay: '0.9s' },
  { dx: 72, dy: 16, r: 1.3, color: '#E11D48', delay: '1.5s' },
  { dx: -70, dy: 30, r: 1.5, color: '#FFD426', delay: '0.6s' },
  { dx: -20, dy: 74, r: 1.4, color: '#49A6F2', delay: '1.8s' },
  { dx: 38, dy: 64, r: 1.3, color: '#7C5AF0', delay: '1.2s' },
  { dx: 14, dy: -76, r: 1.3, color: '#49A6F2', delay: '2.1s' },
  { dx: -40, dy: -8, r: 1.1, color: '#E11D48', delay: '2.5s' },
] as const;

function fourPointStarPath(cx: number, cy: number, r: number): string {
  const ir = r * 0.28;
  return `M ${cx} ${cy - r} Q ${cx + ir * 0.4} ${cy - ir * 0.4} ${cx + r} ${cy} Q ${cx + ir * 0.4} ${cy + ir * 0.4} ${cx} ${cy + r} Q ${cx - ir * 0.4} ${cy + ir * 0.4} ${cx - r} ${cy} Q ${cx - ir * 0.4} ${cy - ir * 0.4} ${cx} ${cy - r} Z`;
}

/**
 * OriasAstrologySynastryChart — Dedicated Dual-Orbit Bi-Wheel Synastry Astrolabe
 * Strictly separated from single Natal Charts (`OriasAstrologyChart`) so single charts
 * stay pure while Synastry gets two collision-free planetary orbits (Inner Amethyst vs
 * Outer Ruby-Rose), clean A↔B cross-aspect filtering, House Overlays, and perspective swap.
 */
export function OriasAstrologySynastryChart({
  personA,
  personB,
  aspects,
  orbScale = 0.85,
  showAspects = true,
  showHouses = true,
  showDegreeTicks = true,
  showControls = true,
  showLegend = true,
  swapped: controlledSwapped,
  onSwapChange,
  selection: controlledSelection,
  onSelectionChange,
  size = 520,
  ariaLabel = 'Diagram Synastry Astrology Bi-Wheel Orias',
  className = '',
  testId = 'orias-astrology-synastry-chart',
}: OriasAstrologySynastryChartProps) {
  const uid = useId().replace(/:/g, '');
  const prismRingGradId = `orias-syn-prism-${uid}`;
  const outerAuraGradId = `orias-syn-aura-${uid}`;
  const outerOrbitGradId = `orias-syn-band-out-${uid}`;
  const innerOrbitGradId = `orias-syn-band-in-${uid}`;
  const centerDomeGradId = `orias-syn-dome-${uid}`;
  const houseHighlightGradId = `orias-syn-house-hi-${uid}`;
  const glyphHaloFilterId = `orias-syn-glyph-halo-${uid}`;
  const elemGradIds = {
    api: `orias-syn-el-api-${uid}`,
    bumi: `orias-syn-el-bumi-${uid}`,
    udara: `orias-syn-el-udara-${uid}`,
    air: `orias-syn-el-air-${uid}`,
  };
  const elemActiveGradIds = {
    api: `orias-syn-el-api-act-${uid}`,
    bumi: `orias-syn-el-bumi-act-${uid}`,
    udara: `orias-syn-el-udara-act-${uid}`,
    air: `orias-syn-el-air-act-${uid}`,
  };

  const [internalSwapped, setInternalSwapped] = useState(false);
  const [internalSelection, setInternalSelection] = useState<OriasSynastrySelection | null>(null);
  const [aspectFilter, setAspectFilter] = useState<OriasSynastryAspectFilter>('all');
  const [activeAspectType, setActiveAspectType] = useState<OriasBirthChartAspectType | null>(null);

  const isSwapped = controlledSwapped !== undefined ? controlledSwapped : internalSwapped;
  const activeSelection =
    controlledSelection !== undefined ? controlledSelection : internalSelection;

  const innerPerson = isSwapped ? personB : personA;
  const outerPerson = isSwapped ? personA : personB;

  const normAsc = normalizeLongitude(innerPerson.ascendant ?? 0);
  const normMc = normalizeLongitude(innerPerson.midheaven ?? normAsc + 270);
  const resolvedCusps = useMemo(
    () =>
      innerPerson.houseCusps && innerPerson.houseCusps.length === 12
        ? innerPerson.houseCusps
        : buildEqualHouseCusps(normAsc),
    [innerPerson.houseCusps, normAsc]
  );

  // Resolve each planetary orbit independently so A and B never collide
  const innerLayouts = useMemo(
    () => resolvePlanetLayouts(innerPerson.placements, resolvedCusps, 12),
    [innerPerson.placements, resolvedCusps]
  );
  const outerLayouts = useMemo(
    () => resolvePlanetLayouts(outerPerson.placements, resolvedCusps, 10.5),
    [outerPerson.placements, resolvedCusps]
  );

  const innerById = useMemo(
    () => new Map(innerLayouts.map((item) => [item.placement.id, item])),
    [innerLayouts]
  );
  const outerById = useMemo(
    () => new Map(outerLayouts.map((item) => [item.placement.id, item])),
    [outerLayouts]
  );

  const allCrossAspects = useMemo(() => {
    if (aspects) {
      if (!isSwapped) return [...aspects];
      return aspects.map((a) => ({
        ...a,
        id: `A:${a.toB}-B:${a.fromA}-${a.type}`,
        fromA: a.toB,
        toB: a.fromA,
      }));
    }
    return computeSynastryAspects(innerPerson.placements, outerPerson.placements, orbScale);
  }, [aspects, isSwapped, innerPerson.placements, outerPerson.placements, orbScale]);

  const visibleAspects = useMemo(() => {
    return allCrossAspects.filter((a) => {
      if (activeAspectType && a.type !== activeAspectType) return false;
      if (aspectFilter === 'harmonious') return a.nature !== 'challenging';
      if (aspectFilter === 'challenging') return a.nature === 'challenging';
      return true;
    });
  }, [allCrossAspects, aspectFilter, activeAspectType]);

  const setSelection = (next: OriasSynastrySelection | null) => {
    if (controlledSelection === undefined) setInternalSelection(next);
    onSelectionChange?.(next);
  };

  const handleToggleSwap = () => {
    const next = !isSwapped;
    if (controlledSwapped === undefined) setInternalSwapped(next);
    onSwapChange?.(next);
    // Keep selected planet anchored to the same physical person after swapping
    if (activeSelection) {
      setSelection({
        owner: activeSelection.owner === 'inner' ? 'outer' : 'inner',
        planetId: activeSelection.planetId,
      });
    }
  };

  const handleTogglePlanet = (owner: OriasSynastryOwner, placement: OriasBirthChartPlacement) => {
    if (activeSelection?.owner === owner && activeSelection.planetId === placement.id) {
      setSelection(null);
      return;
    }
    setSelection({ owner, planetId: placement.id });
  };

  const selectedLayout = useMemo(() => {
    if (!activeSelection) return null;
    return activeSelection.owner === 'inner'
      ? innerById.get(activeSelection.planetId) ?? null
      : outerById.get(activeSelection.planetId) ?? null;
  }, [activeSelection, innerById, outerById]);

  const selectedMeta = activeSelection
    ? getAstrologyIconById(activeSelection.planetId) ?? null
    : null;

  const selectedAspects = useMemo(() => {
    if (!activeSelection) return [];
    return visibleAspects.filter((a) =>
      activeSelection.owner === 'inner'
        ? a.fromA === activeSelection.planetId
        : a.toB === activeSelection.planetId
    );
  }, [activeSelection, visibleAspects]);

  const connectedOuterIds = useMemo(() => {
    const set = new Set<OriasAstrologyPlanetId>();
    if (!activeSelection) return set;
    if (activeSelection.owner === 'outer') {
      set.add(activeSelection.planetId);
    } else {
      for (const a of selectedAspects) set.add(a.toB);
    }
    return set;
  }, [activeSelection, selectedAspects]);

  const connectedInnerIds = useMemo(() => {
    const set = new Set<OriasAstrologyPlanetId>();
    if (!activeSelection) return set;
    if (activeSelection.owner === 'inner') {
      set.add(activeSelection.planetId);
    } else {
      for (const a of selectedAspects) set.add(a.fromA);
    }
    return set;
  }, [activeSelection, selectedAspects]);

  const acOuter = eclipticToWheelPoint(normAsc, normAsc, CX, CY, R_OUTER_FRAME + 4);
  const dcOuter = eclipticToWheelPoint(normAsc + 180, normAsc, CX, CY, R_OUTER_FRAME + 4);
  const mcOuter = eclipticToWheelPoint(normMc, normAsc, CX, CY, R_OUTER_FRAME + 4);
  const icOuter = eclipticToWheelPoint(normMc + 180, normAsc, CX, CY, R_OUTER_FRAME + 4);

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

  const selectedSightline = useMemo(() => {
    if (!activeSelection || !selectedLayout) return null;
    const isInner = activeSelection.owner === 'inner';
    const orbitR = isInner ? R_PLANET_INNER_ORBIT : R_PLANET_OUTER_ORBIT;
    const accent = isInner ? INNER_ACCENT : OUTER_ACCENT;
    const badgeBg = isInner ? INNER_SOFT : OUTER_SOFT;

    const exactTickOuter = eclipticToWheelPoint(
      selectedLayout.trueLongitude,
      normAsc,
      CX,
      CY,
      R_ZODIAC_INNER
    );
    const nodePt = eclipticToWheelPoint(selectedLayout.displayLongitude, normAsc, CX, CY, orbitR);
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
      if (Math.abs(signedDiff) < 14) {
        badgeLon = normalizeLongitude(c + (signedDiff >= 0 ? 14 : -14));
      }
    }
    const badgeSvgRad = ((180 - (badgeLon - normAsc)) * Math.PI) / 180;
    const radialHalf =
      15 * Math.abs(Math.cos(badgeSvgRad)) + 8.5 * Math.abs(Math.sin(badgeSvgRad));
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

    return {
      exactTickOuter,
      nodePt,
      aspectDotPt,
      rimAnchorPt,
      badgePt,
      degText: `${selectedLayout.signPos.degree}°`,
      color: accent,
      badgeBg,
    };
  }, [activeSelection, selectedLayout, normAsc, normMc]);

  return (
    <div data-testid={testId} className={`flex flex-col items-center gap-4 ${className}`}>
      {/* Dedicated Synastry Pair & Aspect Filter Controls (Built with OriasBadge, OriasButton & OriasTabs) */}
      {showControls && (
        <div className="w-full max-w-[540px] flex flex-col items-center gap-2.5">
          {/* Dual Orbit Identity Cloud Badges + Tactile Swap Button */}
          <div className="flex items-center justify-center gap-2.5 flex-wrap">
            <OriasBadge shape="cloud" tone="amethyst" size="sm" sparkle>
              <span>{innerPerson.name}</span>
              <span className="font-mono text-[9.5px] opacity-75">· Dalam</span>
            </OriasBadge>

            <OriasButton
              variant="citrine"
              size="sm"
              aria-label="Tukar orbit dalam dan luar"
              title="Tukar siapa yang di orbit dalam (Rumah & AC/MC)"
              data-testid={`${testId}-swap-btn`}
              onClick={handleToggleSwap}
              className="!px-2.5 !py-1.5"
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 5.5H13M13 5.5L10.5 3M13 5.5L10.5 8M13 10.5H3M3 10.5L5.5 8M3 10.5L5.5 13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </OriasButton>

            <OriasBadge shape="cloud" tone="rose" size="sm" sparkle>
              <span>{outerPerson.name}</span>
              <span className="font-mono text-[9.5px] opacity-75">· Luar</span>
            </OriasBadge>
          </div>

          {/* Native OriasTabs (Trackless Chromatic Prism Slingshot) */}
          <OriasTabs<OriasSynastryAspectFilter>
            ariaLabel="Filter jenis aspek synastry"
            track="none"
            size="xs"
            value={aspectFilter}
            onChange={(next) => {
              setAspectFilter(next);
              setActiveAspectType(null);
            }}
            tabs={[
              { id: 'all', label: 'Semua' },
              { id: 'harmonious', label: 'Harmonis' },
              { id: 'challenging', label: 'Dinamis' },
            ]}
          />
        </div>
      )}

      {/* Main Circular Dual-Orbit Bi-Wheel SVG */}
      <div className="relative w-full" style={{ maxWidth: size }}>
        <svg
          viewBox="0 0 620 620"
          role="img"
          aria-label={ariaLabel}
          onClick={() => activeSelection && setSelection(null)}
          className="w-full h-auto block select-none overflow-visible"
        >
          <defs>
            <radialGradient id={outerAuraGradId} cx="50%" cy="50%" r="50%">
              <stop offset="68%" stopColor="#93D2FF" stopOpacity="0.16" />
              <stop offset="82%" stopColor="#E11D48" stopOpacity="0.08" />
              <stop offset="92%" stopColor="#FFD426" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            <linearGradient
              id={prismRingGradId}
              x1="44"
              y1="44"
              x2="576"
              y2="576"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#5227CC" />
              <stop offset="32%" stopColor="#49A6F2" />
              <stop offset="66%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#FFD426" />
            </linearGradient>

            {/* Outer Orbit Soft Ruby-Pearl Tint (Person B) */}
            <radialGradient id={outerOrbitGradId} cx="50%" cy="50%" r="50%">
              <stop offset="76%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FFF5F8" />
            </radialGradient>

            {/* Inner Orbit Soft Amethyst-Pearl Tint (Person A) */}
            <radialGradient id={innerOrbitGradId} cx="50%" cy="50%" r="50%">
              <stop offset="62%" stopColor="#FAF9FF" />
              <stop offset="100%" stopColor="#F5F2FF" />
            </radialGradient>

            <radialGradient id={centerDomeGradId} cx="46%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="56%" stopColor="#F8FAFF" />
              <stop offset="86%" stopColor="#EFEAFF" />
              <stop offset="100%" stopColor="#FBEAF2" />
            </radialGradient>

            <radialGradient id={houseHighlightGradId} cx="50%" cy="50%" r="50%">
              <stop offset="42%" stopColor="#5227CC" stopOpacity="0.12" />
              <stop offset="75%" stopColor="#E11D48" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#FFD426" stopOpacity="0.14" />
            </radialGradient>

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

            <filter id={glyphHaloFilterId} x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="0" stdDeviation="2.1" floodColor="#FFFFFF" floodOpacity="0.96" />
              <feDropShadow dx="0" dy="1.1" stdDeviation="1.3" floodColor="#5227CC" floodOpacity="0.16" />
            </filter>
          </defs>

          {/* 0. OUTER AURA & DUAL-HARMONY PRISM FRAME */}
          <g aria-hidden="true">
            <circle cx={CX} cy={CY} r={R_OUTER_FRAME + 32} fill={`url(#${outerAuraGradId})`} />
            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER_FRAME + 10}
              fill="none"
              stroke={`url(#${prismRingGradId})`}
              strokeWidth="1.1"
              strokeDasharray="2 7"
              strokeOpacity="0.45"
              className="orias-bc-orbit-spin-slow"
            />
            {OUTER_SPARKLES.map((sp, i) => {
              const rad = (sp.angleDeg * Math.PI) / 180;
              return (
                <path
                  key={i}
                  d={fourPointStarPath(CX + sp.r * Math.cos(rad), CY + sp.r * Math.sin(rad), sp.size)}
                  fill={sp.color}
                  stroke="#1A1429"
                  strokeWidth="0.6"
                  strokeLinejoin="round"
                  className="orias-bc-twinkle"
                  style={{ animationDelay: sp.delay }}
                />
              );
            })}
            <circle cx={CX} cy={CY + 3} r={R_OUTER_FRAME} fill="rgba(82, 39, 204, 0.1)" />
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

          {/* 1. ZODIAC SIGN RING (12 Luminous Elemental Wedges) */}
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
                    strokeWidth="1.5"
                    className="transition-all duration-300"
                  />
                  {isSignActive && (
                    <path
                      d={buildWedgePath(CX, CY, R_ZODIAC_INNER, R_ZODIAC_OUTER, startSvg, endSvg)}
                      fill="none"
                      stroke={selectedSightline?.color ?? INNER_ACCENT}
                      strokeWidth="1.8"
                      strokeOpacity="0.65"
                    />
                  )}
                  <path
                    d={fourPointStarPath(cuspGemPt.x, cuspGemPt.y, signIdx % 3 === 0 ? 4.4 : 2.8)}
                    fill={signIdx % 3 === 0 ? '#FFD426' : '#FFFFFF'}
                    stroke={signIdx % 3 === 0 ? '#5227CC' : '#93B4E8'}
                    strokeWidth="0.8"
                  />
                  <g transform={`translate(${(midPt.x - 11.5).toFixed(2)}, ${(midPt.y - 11.5).toFixed(2)})`}>
                    <OriasAstrologyIcon
                      id={sign.id}
                      size={23}
                      strokeWidth={1.8}
                      active={isSignActive}
                      showSpark={isSignActive}
                    />
                  </g>
                </g>
              );
            })}
            <circle
              cx={CX}
              cy={CY}
              r={R_ZODIAC_INNER}
              fill="none"
              stroke="#C5D4EE"
              strokeWidth="1.4"
            />
          </g>

          {/* 2. DUAL PLANETARY ORBIT BANDS (Outer = Person B, Inner = Person A) */}
          <circle cx={CX} cy={CY} r={R_ZODIAC_INNER - 0.8} fill={`url(#${outerOrbitGradId})`} />
          <circle
            cx={CX}
            cy={CY}
            r={R_ORBIT_DIVIDER}
            fill={`url(#${innerOrbitGradId})`}
            stroke="#DFD5FA"
            strokeWidth="1.4"
          />

          {/* Subtle Dashed Orbital Guide Tracks for Visual Orientation */}
          <circle
            cx={CX}
            cy={CY}
            r={R_PLANET_OUTER_ORBIT}
            fill="none"
            stroke={OUTER_ACCENT}
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
          <circle
            cx={CX}
            cy={CY}
            r={R_PLANET_INNER_ORBIT}
            fill="none"
            stroke={INNER_ACCENT}
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="2 5"
          />

          {/* 3. DEGREE TICK RING */}
          {showDegreeTicks && (
            <g aria-hidden="true">
              {Array.from({ length: 72 }, (_, idx) => {
                const deg = idx * 5;
                const isMajor = deg % 30 === 0;
                const isMid = deg % 10 === 0;
                const p1 = eclipticToWheelPoint(deg, normAsc, CX, CY, R_ZODIAC_INNER);
                const p2 = eclipticToWheelPoint(
                  deg,
                  normAsc,
                  CX,
                  CY,
                  isMajor ? R_TICK_INNER - 2 : isMid ? R_TICK_INNER : R_TICK_INNER + 3
                );
                return (
                  <line
                    key={deg}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isMajor ? '#5227CC' : '#94A3B8'}
                    strokeWidth={isMajor ? 1.4 : isMid ? 0.9 : 0.6}
                    strokeOpacity={isMajor ? 0.55 : isMid ? 0.45 : 0.3}
                  />
                );
              })}
            </g>
          )}

          {/* 4. SELECTED HOUSE OVERLAY SECTOR HIGHLIGHT */}
          {selectedHouseWedge && (
            <path
              d={selectedHouseWedge}
              fill={`url(#${houseHighlightGradId})`}
              className="pointer-events-none transition-all duration-300"
            />
          )}

          {/* 5. 12 HOUSES OF INNER PERSON (Shows House Overlays for Both A & B) */}
          {showHouses && (
            <g data-testid={`${testId}-houses`}>
              <circle
                cx={CX}
                cy={CY}
                r={R_HOUSE_OUTER}
                fill="#FFFFFF"
                fillOpacity="0.72"
                stroke="#D4DBE6"
                strokeWidth="1.2"
              />
              {resolvedCusps.map((cuspLon, idx) => {
                const isAxis = idx === 0 || idx === 3 || idx === 6 || idx === 9;
                const pOuter = eclipticToWheelPoint(cuspLon, normAsc, CX, CY, R_ZODIAC_INNER);
                const pInner = eclipticToWheelPoint(cuspLon, normAsc, CX, CY, R_HOUSE_INNER);
                const nextCusp = resolvedCusps[(idx + 1) % 12];
                let span = normalizeLongitude(nextCusp - cuspLon);
                if (span === 0) span = 30;
                const labelPt = eclipticToWheelPoint(
                  cuspLon + span / 2,
                  normAsc,
                  CX,
                  CY,
                  (R_HOUSE_OUTER + R_HOUSE_INNER) / 2
                );
                const isSelectedHouse = selectedLayout?.house === idx + 1;

                return (
                  <g key={idx}>
                    <line
                      x1={pOuter.x}
                      y1={pOuter.y}
                      x2={pInner.x}
                      y2={pInner.y}
                      stroke={isAxis ? '#5227CC' : '#CBD5E1'}
                      strokeWidth={isAxis ? 1.45 : 0.8}
                      strokeOpacity={isAxis ? 0.5 : 0.6}
                      strokeDasharray={isAxis ? undefined : '2 3'}
                    />
                    <text
                      x={labelPt.x}
                      y={labelPt.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={isSelectedHouse ? '11' : '9.5'}
                      fontWeight={isSelectedHouse ? '800' : '700'}
                      fontFamily="var(--font-mono, monospace)"
                      fill={isSelectedHouse ? '#5227CC' : '#64748B'}
                    >
                      {idx + 1}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* 6. INNER CELESTIAL SKY DOME + CROSS-ASPECT WEB (STRICTLY A ↔ B) */}
          <g data-testid={`${testId}-aspects`}>
            <circle
              cx={CX}
              cy={CY}
              r={R_HOUSE_INNER}
              fill={`url(#${centerDomeGradId})`}
              stroke={`url(#${prismRingGradId})`}
              strokeWidth="1.6"
              strokeOpacity="0.7"
            />
            {CORE_STARDUST.map((d, i) => (
              <circle
                key={i}
                cx={CX + d.dx}
                cy={CY + d.dy}
                r={d.r}
                fill={d.color}
                opacity="0.45"
                className="orias-bc-twinkle"
                style={{ animationDelay: d.delay }}
              />
            ))}

            {showAspects &&
              visibleAspects.map((asp) => {
                const aLayout = innerById.get(asp.fromA);
                const bLayout = outerById.get(asp.toB);
                if (!aLayout || !bLayout) return null;

                const pA = eclipticToWheelPoint(aLayout.trueLongitude, normAsc, CX, CY, R_ASPECT);
                const pB = eclipticToWheelPoint(bLayout.trueLongitude, normAsc, CX, CY, R_ASPECT);

                const isHighlighted =
                  activeSelection !== null &&
                  ((activeSelection.owner === 'inner' && activeSelection.planetId === asp.fromA) ||
                    (activeSelection.owner === 'outer' && activeSelection.planetId === asp.toB));
                const isDimmed = activeSelection !== null && !isHighlighted;
                const isTightOrb = asp.orb <= 2.2;

                const strokeOpacity = isDimmed
                  ? 0.08
                  : isHighlighted
                    ? 0.96
                    : isTightOrb
                      ? 0.68
                      : 0.34;
                const strokeWidth = isHighlighted ? 2.3 : isTightOrb ? 1.45 : 1.05;

                // Gentle curvature toward center keeps overlapping chords readable
                const midX = (pA.x + pB.x) / 2;
                const midY = (pA.y + pB.y) / 2;
                const ctrlX = CX + (midX - CX) * 0.72;
                const ctrlY = CY + (midY - CY) * 0.72;

                return (
                  <g key={asp.id}>
                    <path
                      d={`M ${pA.x.toFixed(2)} ${pA.y.toFixed(2)} Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${pB.x.toFixed(2)} ${pB.y.toFixed(2)}`}
                      fill="none"
                      stroke={asp.color}
                      strokeWidth={strokeWidth}
                      strokeOpacity={strokeOpacity}
                      strokeDasharray={asp.dashed ? '4 3' : undefined}
                      strokeLinecap="round"
                      className="transition-all duration-300"
                    />
                    {isHighlighted && (
                      <>
                        <circle
                          cx={pA.x}
                          cy={pA.y}
                          r="3.2"
                          fill={INNER_ACCENT}
                          stroke="#FFFFFF"
                          strokeWidth="1.1"
                        />
                        <circle
                          cx={pB.x}
                          cy={pB.y}
                          r="3.2"
                          fill={OUTER_ACCENT}
                          stroke="#FFFFFF"
                          strokeWidth="1.1"
                        />
                      </>
                    )}
                  </g>
                );
              })}

            {/* Center Twin-Star Emblem (subtle when idle) */}
            <path
              d={fourPointStarPath(CX, CY, activeSelection ? 5 : 7)}
              fill="#FFD426"
              fillOpacity={activeSelection ? 0.35 : 0.6}
              stroke="#5227CC"
              strokeWidth="0.7"
              strokeOpacity="0.4"
              aria-hidden="true"
            />
          </g>

          {/* 7. PRECISION SIGHTLINE FOR SELECTED PLANET */}
          {selectedSightline && (
            <g className="pointer-events-none" aria-hidden="true">
              <line
                x1={selectedSightline.exactTickOuter.x}
                y1={selectedSightline.exactTickOuter.y}
                x2={selectedSightline.nodePt.x}
                y2={selectedSightline.nodePt.y}
                stroke={selectedSightline.color}
                strokeWidth="1.5"
                strokeDasharray="3 2.5"
                strokeOpacity="0.85"
              />
              <line
                x1={selectedSightline.nodePt.x}
                y1={selectedSightline.nodePt.y}
                x2={selectedSightline.aspectDotPt.x}
                y2={selectedSightline.aspectDotPt.y}
                stroke={selectedSightline.color}
                strokeWidth="1.2"
                strokeDasharray="2 3"
                strokeOpacity="0.5"
              />
              <line
                x1={selectedSightline.rimAnchorPt.x}
                y1={selectedSightline.rimAnchorPt.y}
                x2={selectedSightline.badgePt.x}
                y2={selectedSightline.badgePt.y}
                stroke={selectedSightline.color}
                strokeWidth="1.2"
                strokeOpacity="0.55"
              />
              <g
                transform={`translate(${selectedSightline.badgePt.x.toFixed(2)}, ${selectedSightline.badgePt.y.toFixed(2)})`}
              >
                <rect
                  x="-16"
                  y="-9"
                  width="32"
                  height="18"
                  rx="9"
                  fill={selectedSightline.badgeBg}
                  stroke={selectedSightline.color}
                  strokeWidth="1.4"
                />
                <text
                  x="0"
                  y="0.5"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="var(--font-mono, monospace)"
                  fill={selectedSightline.color}
                >
                  {selectedSightline.degText}
                </text>
              </g>
            </g>
          )}

          {/* 8. CARDINAL AXIS LABELS (AC / DC / MC / IC of Inner Person) */}
          <g aria-hidden="true">
            {[
              { label: 'AC', pt: acOuter, color: '#5227CC' },
              { label: 'DC', pt: dcOuter, color: '#49A6F2' },
              { label: 'MC', pt: mcOuter, color: '#E5B800' },
              { label: 'IC', pt: icOuter, color: '#7C5AF0' },
            ].map((axis) => (
              <g
                key={axis.label}
                transform={`translate(${axis.pt.x.toFixed(2)}, ${axis.pt.y.toFixed(2)})`}
              >
                <rect
                  x="-12.5"
                  y="-8.5"
                  width="25"
                  height="17"
                  rx="8.5"
                  fill="#FFFFFF"
                  stroke={axis.color}
                  strokeWidth="1.4"
                />
                <text
                  x="0"
                  y="0.5"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="8.8"
                  fontWeight="800"
                  fontFamily="var(--font-mono, monospace)"
                  fill={axis.color}
                >
                  {axis.label}
                </text>
              </g>
            ))}
          </g>

          {/* 9. OUTER PLANET ORBIT (PERSON B — RUBY ROSE ACCENT) */}
          <g data-testid={`${testId}-outer-planets`}>
            {outerLayouts.map((item) => {
              const pt = eclipticToWheelPoint(
                item.displayLongitude,
                normAsc,
                CX,
                CY,
                R_PLANET_OUTER_ORBIT
              );
              const tickOuter = eclipticToWheelPoint(
                item.trueLongitude,
                normAsc,
                CX,
                CY,
                R_ZODIAC_INNER
              );
              const tickInner = eclipticToWheelPoint(
                item.trueLongitude,
                normAsc,
                CX,
                CY,
                R_ZODIAC_INNER - 7
              );

              const isSelected =
                activeSelection?.owner === 'outer' &&
                activeSelection.planetId === item.placement.id;
              const isConnected = connectedOuterIds.has(item.placement.id);
              const isDimmed = activeSelection !== null && !isConnected;
              const meta = getAstrologyIconById(item.placement.id);

              return (
                <g
                  key={`outer-${item.placement.id}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${meta?.name ?? item.placement.id} (${outerPerson.name}) di ${item.signPos.formatted}, Rumah ${item.house} ${innerPerson.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTogglePlanet('outer', item.placement);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      handleTogglePlanet('outer', item.placement);
                    }
                  }}
                  className="cursor-pointer focus:outline-none transition-opacity duration-250"
                  style={{ opacity: isDimmed ? 0.28 : 1 }}
                >
                  {/* Precision Ruby-Rose rim tick */}
                  <line
                    x1={tickOuter.x}
                    y1={tickOuter.y}
                    x2={tickInner.x}
                    y2={tickInner.y}
                    stroke={OUTER_ACCENT}
                    strokeWidth={isSelected ? 2.2 : 1.4}
                    strokeLinecap="round"
                  />

                  {/* Glowing Ruby-Rose halo badge keeping Person B unmistakably distinct */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 14 : 11.5}
                    fill={isSelected ? OUTER_SOFT : '#FFFFFF'}
                    fillOpacity={isSelected ? 0.98 : 0.88}
                    stroke={OUTER_ACCENT}
                    strokeWidth={isSelected ? 2 : 1.2}
                    strokeOpacity={isSelected ? 1 : 0.55}
                  />

                  <g
                    transform={`translate(${(pt.x - 10).toFixed(2)}, ${(pt.y - 10).toFixed(2)})`}
                    filter={`url(#${glyphHaloFilterId})`}
                  >
                    <OriasAstrologyIcon
                      id={item.placement.id}
                      size={20}
                      active={isSelected}
                      showSpark={false}
                    />
                  </g>

                  {item.placement.retrograde && (
                    <text
                      x={pt.x + 11}
                      y={pt.y - 8}
                      fontSize="7.5"
                      fontWeight="800"
                      fontFamily="var(--font-mono, monospace)"
                      fill={OUTER_ACCENT}
                    >
                      R
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* 10. INNER PLANET ORBIT (PERSON A — ROYAL AMETHYST ACCENT) */}
          <g data-testid={`${testId}-inner-planets`}>
            {innerLayouts.map((item) => {
              const pt = eclipticToWheelPoint(
                item.displayLongitude,
                normAsc,
                CX,
                CY,
                R_PLANET_INNER_ORBIT
              );
              const tickOuter = eclipticToWheelPoint(
                item.trueLongitude,
                normAsc,
                CX,
                CY,
                R_ORBIT_DIVIDER
              );
              const tickInner = eclipticToWheelPoint(
                item.trueLongitude,
                normAsc,
                CX,
                CY,
                R_ORBIT_DIVIDER - 6
              );

              const isSelected =
                activeSelection?.owner === 'inner' &&
                activeSelection.planetId === item.placement.id;
              const isConnected = connectedInnerIds.has(item.placement.id);
              const isDimmed = activeSelection !== null && !isConnected;
              const meta = getAstrologyIconById(item.placement.id);

              return (
                <g
                  key={`inner-${item.placement.id}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${meta?.name ?? item.placement.id} (${innerPerson.name}) di ${item.signPos.formatted}, Rumah ${item.house}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTogglePlanet('inner', item.placement);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      handleTogglePlanet('inner', item.placement);
                    }
                  }}
                  className="cursor-pointer focus:outline-none transition-opacity duration-250"
                  style={{ opacity: isDimmed ? 0.28 : 1 }}
                >
                  {/* Precision Royal-Amethyst divider tick */}
                  <line
                    x1={tickOuter.x}
                    y1={tickOuter.y}
                    x2={tickInner.x}
                    y2={tickInner.y}
                    stroke={INNER_ACCENT}
                    strokeWidth={isSelected ? 2.2 : 1.4}
                    strokeLinecap="round"
                  />

                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 13.5 : 11}
                    fill={isSelected ? INNER_SOFT : '#FFFFFF'}
                    fillOpacity={isSelected ? 0.98 : 0.88}
                    stroke={INNER_ACCENT}
                    strokeWidth={isSelected ? 2 : 1.2}
                    strokeOpacity={isSelected ? 1 : 0.55}
                  />

                  <g
                    transform={`translate(${(pt.x - 9.5).toFixed(2)}, ${(pt.y - 9.5).toFixed(2)})`}
                    filter={`url(#${glyphHaloFilterId})`}
                  >
                    <OriasAstrologyIcon
                      id={item.placement.id}
                      size={19}
                      active={isSelected}
                      showSpark={false}
                    />
                  </g>

                  {item.placement.retrograde && (
                    <text
                      x={pt.x + 10.5}
                      y={pt.y - 7.5}
                      fontSize="7.5"
                      fontWeight="800"
                      fontFamily="var(--font-mono, monospace)"
                      fill={INNER_ACCENT}
                    >
                      R
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Interactive Cross-Aspect Inspector Card (Appears cleanly when any planet is clicked) */}
      {activeSelection && selectedLayout && selectedMeta && (
        <div
          data-testid={`${testId}-inspector`}
          className="w-full max-w-[540px] rounded-[20px] bg-white border border-[#D4DBE6] p-3.5 shadow-[0_12px_28px_-18px_rgba(82,39,204,0.3)] space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-9 h-9 rounded-[12px] inline-flex items-center justify-center shrink-0 border"
                style={{
                  backgroundColor: activeSelection.owner === 'inner' ? INNER_SOFT : OUTER_SOFT,
                  borderColor:
                    activeSelection.owner === 'inner'
                      ? 'rgba(82, 39, 204, 0.25)'
                      : 'rgba(225, 29, 72, 0.25)',
                }}
              >
                <OriasAstrologyIcon id={selectedMeta.id} size={22} active showSpark={false} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-display text-sm font-extrabold text-[#1A1429]">
                    {selectedMeta.name}
                  </span>
                  <OriasBadge
                    shape="cloud"
                    tone={activeSelection.owner === 'inner' ? 'amethyst' : 'rose'}
                    size="sm"
                  >
                    {activeSelection.owner === 'inner' ? innerPerson.name : outerPerson.name}
                  </OriasBadge>
                </div>
                <p className="font-mono text-[11px] text-[#545A6E] mt-0.5">
                  {selectedLayout.signPos.formatted}
                  {selectedLayout.placement.retrograde ? ' · Retrograde' : ''} ·{' '}
                  <strong className="text-[#1A1429]">
                    Rumah {selectedLayout.house}
                    {activeSelection.owner === 'outer' ? ` milik ${innerPerson.name}` : ''}
                  </strong>
                </p>
              </div>
            </div>

            <OriasButton
              variant="outline"
              size="sm"
              onClick={() => setSelection(null)}
            >
              Tutup
            </OriasButton>
          </div>

          {selectedAspects.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[#EEF2F8]">
              {selectedAspects.map((asp) => {
                const partnerOwner: OriasSynastryOwner =
                  activeSelection.owner === 'inner' ? 'outer' : 'inner';
                const partnerPlanetId =
                  activeSelection.owner === 'inner' ? asp.toB : asp.fromA;
                const partnerMeta = getAstrologyIconById(partnerPlanetId);
                const partnerName =
                  partnerOwner === 'inner' ? innerPerson.name : outerPerson.name;

                return (
                  <button
                    key={asp.id}
                    type="button"
                    onClick={() => setSelection({ owner: partnerOwner, planetId: partnerPlanetId })}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAFBFD] hover:bg-[#F3EEFF] border border-[#E2E8F0] hover:border-[#7C5AF0] text-[11px] transition-all cursor-pointer"
                  >
                    <span className="font-bold" style={{ color: asp.color }}>
                      {asp.symbol} {asp.label}
                    </span>
                    <span className="font-semibold text-[#1A1429]">
                      {partnerMeta?.name ?? partnerPlanetId}
                    </span>
                    <span className="font-mono text-[9.5px] text-[#64748B]">
                      ({partnerName}) · {asp.orb}°
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-[11.5px] font-mono text-[#64748B] pt-1 border-t border-[#EEF2F8]">
              Tidak ada aspek lintas aktif pada filter ini untuk planet tersebut.
            </p>
          )}
        </div>
      )}

      {/* Interactive Aspect Type Legend (Matches OriasAstrologyChart crystal chips + click filter) */}
      {showLegend && (
        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px]">
          {BIRTH_CHART_ASPECT_DEFINITIONS.map((def) => {
            const isActive = activeAspectType === def.type;
            return (
              <button
                key={def.type}
                type="button"
                onClick={() => {
                  setAspectFilter('all');
                  setActiveAspectType((cur) => (cur === def.type ? null : def.type));
                }}
                className={`orias-hover-enchant inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] border font-mono text-[11px] font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#1A1429] text-white border-[#5227CC] shadow-[0_3px_0_rgba(82,39,204,0.35)]'
                    : 'bg-white text-[#1A1429] border-[#DCE4F2] shadow-[0_2px_0_rgba(212,219,230,0.65)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-3 h-0.5 rounded-full"
                  style={{
                    backgroundColor: def.dashed ? 'transparent' : isActive ? '#FFD426' : def.color,
                    borderTop: def.dashed
                      ? `2px dashed ${isActive ? '#FFD426' : def.color}`
                      : undefined,
                  }}
                />
                <span style={{ color: isActive ? '#FFD426' : def.color }}>{def.symbol}</span>
                <span>{def.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
