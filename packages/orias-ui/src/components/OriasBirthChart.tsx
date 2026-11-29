import { useId, useMemo, useState } from 'react';
import {
  ASTROLOGY_ELEMENT_META,
  ORIAS_ASTROLOGY_SIGNS,
  getAstrologyIconById,
  type OriasAstrologyPlanetId,
} from '../tokens/astrologyIcons';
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
} from '../tokens/birthChartUtils';
import { OriasAstrologyIcon } from './OriasAstrologyIcon';

export interface OriasBirthChartProps {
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
  /** Callback when a planet medallion is clicked or deselected */
  onSelectPlanet?: (placement: OriasBirthChartPlacement | null) => void;
  /** Max visual width of the circular chart in px (default 470) */
  size?: number;
  ariaLabel?: string;
  className?: string;
  testId?: string;
}

const ELEMENT_WEDGE_BG: Record<'api' | 'bumi' | 'udara' | 'air', string> = {
  api: '#FFF5EB',
  bumi: '#ECFCF6',
  udara: '#ECF7FF',
  air: '#F4F0FF',
};

const ELEMENT_WEDGE_BG_ACTIVE: Record<'api' | 'bumi' | 'udara' | 'air', string> = {
  api: '#FFE6CE',
  bumi: '#D1FAE9',
  udara: '#D6EEFF',
  air: '#E6DCFF',
};

const CX = 260;
const CY = 260;
const R_OUTER_FRAME = 244;
const R_ZODIAC_OUTER = 238;
const R_ZODIAC_INNER = 194;
const R_TICK_INNER = 186;
const R_PLANET_ORBIT = 158;
const R_HOUSE_OUTER = 130;
const R_HOUSE_INNER = 102;
const R_ASPECT = 100;

/**
 * OriasBirthChart — Interactive Circular Astrology Birth Chart Wheel
 * Built with Orias 4-color crystal aesthetics, element-colored zodiac wedges,
 * clean OriasAstrologyIcon symbols, 12 houses, cardinal axes (AC/DC/MC/IC),
 * collision-free planet placement, and dynamic aspect web highlighting.
 */
export function OriasBirthChart({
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
  ariaLabel = 'Diagram Birth Chart Astrologi Orias',
  className = '',
  testId = 'orias-birth-chart',
}: OriasBirthChartProps) {
  const uid = useId().replace(/:/g, '');
  const prismRingGradId = `orias-bc-prism-${uid}`;
  const centerGlowId = `orias-bc-glow-${uid}`;

  const [internalSelected, setInternalSelected] = useState<OriasAstrologyPlanetId | null>(null);
  const [hoveredPlanet, setHoveredPlanet] = useState<OriasAstrologyPlanetId | null>(null);

  const isControlled = selectedPlanetId !== undefined;
  const activeSelected = isControlled ? selectedPlanetId : internalSelected;
  const focusedPlanet = hoveredPlanet ?? activeSelected;

  const normAsc = normalizeLongitude(ascendant);
  const normMc = normalizeLongitude(midheaven ?? normAsc + 270);
  const resolvedCusps = useMemo(
    () => (houseCusps && houseCusps.length === 12 ? houseCusps : buildEqualHouseCusps(normAsc)),
    [houseCusps, normAsc]
  );

  const planetLayouts = useMemo(
    () => resolvePlanetLayouts(placements, resolvedCusps, 11),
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

  const focusedLayout = focusedPlanet ? layoutById.get(focusedPlanet) ?? null : null;
  const focusedMeta = focusedPlanet ? getAstrologyIconById(focusedPlanet) ?? null : null;
  const focusedAspects = useMemo(() => {
    if (!focusedPlanet) return [];
    return resolvedAspects.filter((a) => a.from === focusedPlanet || a.to === focusedPlanet);
  }, [focusedPlanet, resolvedAspects]);

  const connectedPlanetIds = useMemo(() => {
    const set = new Set<OriasAstrologyPlanetId>();
    if (!focusedPlanet) return set;
    set.add(focusedPlanet);
    for (const a of focusedAspects) {
      set.add(a.from);
      set.add(a.to);
    }
    return set;
  }, [focusedPlanet, focusedAspects]);

  const handleTogglePlanet = (placement: OriasBirthChartPlacement) => {
    const next = activeSelected === placement.id ? null : placement.id;
    if (!isControlled) setInternalSelected(next);
    onSelectPlanet?.(next ? placement : null);
  };

  const ascSign = longitudeToSignDegree(normAsc);
  const mcSign = longitudeToSignDegree(normMc);

  // Cardinal axis points
  const acOuter = eclipticToWheelPoint(normAsc, normAsc, CX, CY, R_OUTER_FRAME + 2);
  const dcOuter = eclipticToWheelPoint(normAsc + 180, normAsc, CX, CY, R_OUTER_FRAME + 2);
  const mcOuter = eclipticToWheelPoint(normMc, normAsc, CX, CY, R_OUTER_FRAME + 2);
  const icOuter = eclipticToWheelPoint(normMc + 180, normAsc, CX, CY, R_OUTER_FRAME + 2);

  return (
    <div
      data-testid={testId}
      className={`flex flex-col items-center gap-4 ${className}`}
    >
      {/* Main Circular Celestial Wheel */}
      <div className="relative w-full" style={{ maxWidth: size }}>
        <svg
          viewBox="0 0 520 520"
          role="img"
          aria-label={ariaLabel}
          className="w-full h-auto block select-none overflow-visible"
        >
          <defs>
            <linearGradient id={prismRingGradId} x1="40" y1="40" x2="480" y2="480" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5227CC" />
              <stop offset="38%" stopColor="#49A6F2" />
              <stop offset="72%" stopColor="#93D2FF" />
              <stop offset="100%" stopColor="#FFD426" />
            </linearGradient>
            <radialGradient id={centerGlowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="72%" stopColor="#F8FAFF" />
              <stop offset="100%" stopColor="#EEF3FC" />
            </radialGradient>
          </defs>

          {/* Outer Soft Halo & 4-Color Orias Crystal Rim */}
          <circle cx={CX} cy={CY} r={R_OUTER_FRAME + 6} fill="#F7F9FE" />
          <circle
            cx={CX}
            cy={CY}
            r={R_OUTER_FRAME}
            fill="#FFFFFF"
            stroke={`url(#${prismRingGradId})`}
            strokeWidth="2.4"
          />

          {/* 1. ZODIAC SIGN RING (12 Elemental Wedges + Clean OriasAstrologyIcon) */}
          <g data-testid={`${testId}-zodiac-ring`}>
            {ORIAS_ASTROLOGY_SIGNS.map((sign, signIdx) => {
              const startLon = signIdx * 30;
              const endLon = startLon + 30;
              const startSvg = 180 - (startLon - normAsc);
              const endSvg = 180 - (endLon - normAsc);
              const element = sign.element ?? 'api';
              const isSignActive = focusedLayout?.signPos.signId === sign.id;
              const midPt = eclipticToWheelPoint(
                startLon + 15,
                normAsc,
                CX,
                CY,
                (R_ZODIAC_OUTER + R_ZODIAC_INNER) / 2
              );

              return (
                <g key={sign.id}>
                  <path
                    d={buildWedgePath(CX, CY, R_ZODIAC_INNER, R_ZODIAC_OUTER, startSvg, endSvg)}
                    fill={isSignActive ? ELEMENT_WEDGE_BG_ACTIVE[element] : ELEMENT_WEDGE_BG[element]}
                    stroke="#D6DFEE"
                    strokeWidth="1"
                    className="transition-colors duration-200"
                  />
                  {/* Element-Colored Clean Zodiac Icon */}
                  <g transform={`translate(${(midPt.x - 10).toFixed(2)}, ${(midPt.y - 10).toFixed(2)})`}>
                    <OriasAstrologyIcon
                      id={sign.id}
                      size={20}
                      strokeWidth={1.7}
                      active={isSignActive}
                      showSpark={false}
                    />
                  </g>
                </g>
              );
            })}
          </g>

          {/* 2. DEGREE TICK RING (Every 5° crisp ticks + 10° medium ticks) */}
          {showDegreeTicks && (
            <g aria-hidden="true">
              <circle cx={CX} cy={CY} r={R_ZODIAC_INNER} fill="#FFFFFF" stroke="#C9D5E8" strokeWidth="1.2" />
              {Array.from({ length: 72 }).map((_, i) => {
                const lon = i * 5;
                const isSignBoundary = lon % 30 === 0;
                const isDecan = lon % 10 === 0;
                const inner = isSignBoundary ? R_TICK_INNER - 2 : isDecan ? R_TICK_INNER + 1 : R_TICK_INNER + 3.5;
                const p1 = eclipticToWheelPoint(lon, normAsc, CX, CY, R_ZODIAC_INNER);
                const p2 = eclipticToWheelPoint(lon, normAsc, CX, CY, inner);
                return (
                  <line
                    key={lon}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isSignBoundary ? '#7C5AF0' : isDecan ? '#94A3B8' : '#CBD5E1'}
                    strokeWidth={isSignBoundary ? 1.4 : 0.9}
                  />
                );
              })}
              <circle cx={CX} cy={CY} r={R_TICK_INNER} fill="none" stroke="#E2E8F4" strokeWidth="0.9" />
            </g>
          )}

          {/* 3. 12 HOUSES RING, CUSPS & CARDINAL AXES (AC/DC · MC/IC) */}
          <circle cx={CX} cy={CY} r={R_HOUSE_OUTER} fill="#FAFBFD" stroke="#D8E1F0" strokeWidth="1.1" />
          <circle cx={CX} cy={CY} r={R_HOUSE_INNER} fill={`url(#${centerGlowId})`} stroke="#CBD7EC" strokeWidth="1.2" />

          {showHouses && (
            <g data-testid={`${testId}-houses`}>
              {resolvedCusps.map((cuspLon, idx) => {
                const houseNum = idx + 1;
                const isCardinal = houseNum === 1 || houseNum === 4 || houseNum === 7 || houseNum === 10;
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
                const isHouseFocused = focusedLayout?.house === houseNum;

                return (
                  <g key={houseNum}>
                    <line
                      x1={pInner.x}
                      y1={pInner.y}
                      x2={pOuter.x}
                      y2={pOuter.y}
                      stroke={isCardinal ? '#5227CC' : '#DCE4F2'}
                      strokeWidth={isCardinal ? 1.5 : 0.95}
                      strokeDasharray={isCardinal ? undefined : '3 3'}
                      strokeOpacity={isCardinal ? 0.72 : 0.9}
                    />
                    <text
                      x={numPt.x}
                      y={numPt.y + 3.5}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="var(--font-mono, monospace)"
                      fontWeight={isHouseFocused ? '700' : '600'}
                      fill={isHouseFocused ? '#5227CC' : '#64748B'}
                    >
                      {houseNum}
                    </text>
                  </g>
                );
              })}

              {/* Cardinal Angle Pills: AC, DC, MC, IC */}
              {[
                { label: 'AC', pt: acOuter, bg: '#5227CC', fg: '#FFFFFF', dx: -16, dy: 0 },
                { label: 'DC', pt: dcOuter, bg: '#0A549E', fg: '#FFFFFF', dx: 16, dy: 0 },
                { label: 'MC', pt: mcOuter, bg: '#FFD426', fg: '#1A1429', dx: 0, dy: -14 },
                { label: 'IC', pt: icOuter, bg: '#E5F4FF', fg: '#0A549E', dx: 0, dy: 14 },
              ].map((ang) => {
                const bx = ang.pt.x + ang.dx;
                const by = ang.pt.y + ang.dy;
                return (
                  <g key={ang.label} transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)})`}>
                    <rect
                      x="-13"
                      y="-8.5"
                      width="26"
                      height="17"
                      rx="8.5"
                      fill={ang.bg}
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                    />
                    <text
                      x="0"
                      y="3.4"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="var(--font-mono, monospace)"
                      fill={ang.fg}
                    >
                      {ang.label}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* 4. INNER ASPECT WEB */}
          {showAspects && (
            <g data-testid={`${testId}-aspects`}>
              {resolvedAspects.map((asp) => {
                const fromLayout = layoutById.get(asp.from);
                const toLayout = layoutById.get(asp.to);
                if (!fromLayout || !toLayout) return null;

                const pA = eclipticToWheelPoint(fromLayout.trueLongitude, normAsc, CX, CY, R_ASPECT);
                const pB = eclipticToWheelPoint(toLayout.trueLongitude, normAsc, CX, CY, R_ASPECT);
                const isConnected =
                  focusedPlanet !== null &&
                  (asp.from === focusedPlanet || asp.to === focusedPlanet);
                const isDimmed = focusedPlanet !== null && !isConnected;

                return (
                  <line
                    key={asp.id}
                    x1={pA.x}
                    y1={pA.y}
                    x2={pB.x}
                    y2={pB.y}
                    stroke={asp.color}
                    strokeWidth={isConnected ? 2.1 : 1.15}
                    strokeDasharray={asp.dashed ? '4 3' : undefined}
                    strokeOpacity={isDimmed ? 0.12 : isConnected ? 0.95 : 0.56}
                    strokeLinecap="round"
                    className="transition-opacity duration-200"
                  />
                );
              })}
            </g>
          )}

          {/* Delicate Orias 4-Point Astral Center Star */}
          <g aria-hidden="true" opacity="0.65">
            <circle cx={CX} cy={CY} r="10" fill="#FFFFFF" stroke="#DCE5F5" strokeWidth="1" />
            <path
              d={`M ${CX} ${CY - 5.5} Q ${CX} ${CY} ${CX + 5.5} ${CY} Q ${CX} ${CY} ${CX} ${CY + 5.5} Q ${CX} ${CY} ${CX - 5.5} ${CY} Q ${CX} ${CY} ${CX} ${CY - 5.5} Z`}
              fill="#FFD426"
              stroke="#5227CC"
              strokeWidth="0.6"
            />
          </g>

          {/* 5. INTERACTIVE PLANET MEDALLIONS (Clean OriasAstrologyIcon) */}
          <g data-testid={`${testId}-planets`}>
            {planetLayouts.map((item) => {
              const meta = getAstrologyIconById(item.placement.id);
              if (!meta) return null;

              const tickPt = eclipticToWheelPoint(item.trueLongitude, normAsc, CX, CY, R_TICK_INNER + 2);
              const aspectDotPt = eclipticToWheelPoint(item.trueLongitude, normAsc, CX, CY, R_ASPECT);
              const nodePt = eclipticToWheelPoint(item.displayLongitude, normAsc, CX, CY, R_PLANET_ORBIT);

              const isFocused = focusedPlanet === item.placement.id;
              const isPartner = focusedPlanet !== null && connectedPlanetIds.has(item.placement.id);
              const isDimmed = focusedPlanet !== null && !isPartner;

              return (
                <g
                  key={item.placement.id}
                  role="button"
                  tabIndex={0}
                  data-testid={`${testId}-planet-${item.placement.id}`}
                  aria-label={`${meta.label} (${meta.name}) di ${item.signPos.formatted}, Rumah ${item.house}${
                    item.placement.retrograde ? ', Retrograde' : ''
                  }`}
                  onMouseEnter={() => setHoveredPlanet(item.placement.id)}
                  onMouseLeave={() => setHoveredPlanet(null)}
                  onClick={() => handleTogglePlanet(item.placement)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleTogglePlanet(item.placement);
                    }
                  }}
                  style={{ opacity: isDimmed ? 0.42 : 1 }}
                  className="cursor-pointer transition-opacity duration-200 focus:outline-none"
                >
                  {/* Exact Degree Pointer Line & Ecliptic Anchor Dot */}
                  <line
                    x1={tickPt.x}
                    y1={tickPt.y}
                    x2={nodePt.x}
                    y2={nodePt.y}
                    stroke={isFocused ? meta.palette.stroke : '#CBD5E1'}
                    strokeWidth={isFocused ? 1.5 : 0.9}
                  />
                  <circle
                    cx={tickPt.x}
                    cy={tickPt.y}
                    r={isFocused ? 3.2 : 2.2}
                    fill={meta.palette.stroke}
                  />
                  {showAspects && (
                    <circle
                      cx={aspectDotPt.x}
                      cy={aspectDotPt.y}
                      r={isFocused ? 3.4 : 2.1}
                      fill={meta.palette.stroke}
                      fillOpacity={isFocused ? 1 : 0.72}
                    />
                  )}

                  {/* Circular Crystal Medallion */}
                  <circle
                    cx={nodePt.x}
                    cy={nodePt.y}
                    r={isFocused ? 16.5 : 14.5}
                    fill={isFocused ? meta.palette.badgeBg : '#FFFFFF'}
                    stroke={isFocused ? meta.palette.stroke : '#D4DBE6'}
                    strokeWidth={isFocused ? 2 : 1.25}
                  />

                  {/* Clean Orias Astrology Planet Icon */}
                  <g transform={`translate(${(nodePt.x - 9.5).toFixed(2)}, ${(nodePt.y - 9.5).toFixed(2)})`}>
                    <OriasAstrologyIcon
                      id={item.placement.id}
                      size={19}
                      strokeWidth={1.75}
                      active={isFocused}
                      showSpark={false}
                    />
                  </g>

                  {/* Tiny Retrograde 'R' Micro-Badge */}
                  {item.placement.retrograde && (
                    <g transform={`translate(${(nodePt.x + 11).toFixed(1)}, ${(nodePt.y + 10).toFixed(1)})`}>
                      <circle cx="0" cy="0" r="5.2" fill="#FFF3E8" stroke="#D94826" strokeWidth="1" />
                      <text
                        x="0"
                        y="2.7"
                        textAnchor="middle"
                        fontSize="7"
                        fontWeight="700"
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
        </svg>
      </div>

      {/* Live Focused Planet / Chart Summary Strip */}
      <div
        data-testid={`${testId}-readout`}
        className="w-full max-w-[490px] rounded-[14px] bg-[#F7F9FE] border border-[#DCE5F4] px-4 py-3 text-xs"
      >
        {focusedLayout && focusedMeta ? (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 min-w-0">
                <OriasAstrologyIcon id={focusedMeta.id} size={20} active />
                <span className="font-display font-bold text-[#1A1429]">
                  {focusedMeta.label} ({focusedMeta.name})
                </span>
                {focusedLayout.placement.retrograde && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#FFF3E8] border border-[#FBC28A] font-mono text-[10px] font-bold text-[#B43414]">
                    Retrograde
                  </span>
                )}
              </div>

              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#5227CC]">
                <OriasAstrologyIcon id={focusedLayout.signPos.signId} size={16} active showSpark={false} />
                <span>{focusedLayout.signPos.formatted}</span>
                <span className="text-[#94A3B8]">·</span>
                <span>Rumah {focusedLayout.house}</span>
              </div>
            </div>

            {focusedAspects.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[#E3EAF6]">
                {focusedAspects.map((asp) => {
                  const otherId = asp.from === focusedMeta.id ? asp.to : asp.from;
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
              Arahkan atau klik planet pada roda untuk menyorot aspeknya.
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
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#DCE4F2] text-[#545A6E]"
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
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10.5px] font-mono text-[#545A6E]">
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
